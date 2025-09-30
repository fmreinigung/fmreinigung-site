import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(req: Request) {
  try {
    const { email, message } = await req.json();

    const transporter = nodemailer.createTransport({
      host: "smtp.ionos.de",
      port: 465,
      secure: true,
      auth: {
        user: "service@fmreinigung.de", // buraya IONOS email
        pass: process.env.IONOS_PASSWORD // şifrəni env faylda saxlayacaqsan
      }
    });

    await transporter.sendMail({
      from: "service@fmreinigung.de",
      to: "service@fmreinigung.de",
      replyTo: email,
      subject: "Neue Anfrage",
      text: message
    });

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("Mail error:", err);
    return NextResponse.json({ error: "Mail göndərilmədi" }, { status: 500 });
  }
}
