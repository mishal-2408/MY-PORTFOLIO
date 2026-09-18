import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { addMessage } from "@/lib/data/portfolioStore";

const contactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters").max(100),
  email: z.string().email("Invalid email address"),
  reason: z.string().min(2, "Reason is required"),
  message: z.string().min(10, "Message must be at least 10 characters").max(2500),
  website_anti_bot_field: z.string().optional(),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();

    // Honeypot spam check
    if (body.website_anti_bot_field) {
      return NextResponse.json({ success: true, message: "Message received." });
    }

    const parsed = contactSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        {
          success: false,
          message: parsed.error.issues.map((i) => i.message).join(", "),
        },
        { status: 400 }
      );
    }

    const { name, email, reason, message } = parsed.data;

    // 1. Record in database / local store inbox
    await addMessage({
      sender_name: name,
      sender_email: email,
      reason,
      message,
    });

    // 2. Dispatch email via Resend if RESEND_API_KEY is configured
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactEmail = process.env.CONTACT_EMAIL || "mishal.eng.dev@gmail.com";

    if (resendApiKey) {
      try {
        const resendRes = await fetch("https://api.resend.com/emails", {
          method: "POST",
          headers: {
            Authorization: `Bearer ${resendApiKey}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            from: "Portfolio Contact <onboarding@resend.dev>",
            to: [contactEmail],
            reply_to: email,
            subject: `[Portfolio Inquiry] ${reason} from ${name}`,
            html: `
              <h2>New Portfolio Transmission</h2>
              <p><strong>Sender Name:</strong> ${name}</p>
              <p><strong>Sender Email:</strong> ${email}</p>
              <p><strong>Category / Reason:</strong> ${reason}</p>
              <p><strong>Message:</strong></p>
              <blockquote style="background:#f4f4f5;padding:12px;border-left:4px solid #00f2fe;">
                ${message.replace(/\n/g, "<br/>")}
              </blockquote>
            `,
          }),
        });

        if (!resendRes.ok) {
          const errText = await resendRes.text();
          console.warn("Resend API warning:", errText);
        }
      } catch (emailErr) {
        console.warn("Failed to dispatch Resend email:", emailErr);
      }
    }

    return NextResponse.json({
      success: true,
      message: "Message successfully transmitted and recorded.",
    });
  } catch (err: unknown) {
    console.error("Contact API error:", err);
    return NextResponse.json(
      { success: false, message: "Internal server error occurred." },
      { status: 500 }
    );
  }
}
