import { NextResponse } from "next/server";

type ContactPayload = {
  topic?: unknown;
  name?: unknown;
  replyChannel?: unknown;
  message?: unknown;
  website?: unknown;
};

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot check for automated spam bots
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true }, { status: 200 });
    }

    const topic = typeof body.topic === "string" ? body.topic.trim().slice(0, 80) : "General";
    const name = typeof body.name === "string" ? body.name.trim().slice(0, 120) : "";
    const replyChannel =
      typeof body.replyChannel === "string" ? body.replyChannel.trim().slice(0, 180) : "";
    const message = typeof body.message === "string" ? body.message.trim().slice(0, 3000) : "";

    if (name.length < 2 || replyChannel.length < 4 || message.length < 10) {
      return NextResponse.json(
        { error: "Completa tu nombre, canal de respuesta y un mensaje de al menos 10 caracteres." },
        { status: 400 }
      );
    }

    // Optional production forwarding via Resend (keeps destination email strictly server-side in env)
    const resendKey = process.env.RESEND_API_KEY;
    const targetEmail = process.env.CONTACT_TARGET_EMAIL;

    if (resendKey && targetEmail) {
      const resendResponse = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: process.env.RESEND_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>",
          to: [targetEmail],
          subject: `[Portafolio · ${topic}] Mensaje de ${name}`,
          text: `Tema: ${topic}\nNombre: ${name}\nCanal de respuesta: ${replyChannel}\n\n${message}`,
        }),
      });

      if (!resendResponse.ok) {
        return NextResponse.json(
          { error: "No se pudo entregar el correo en este momento. Intenta nuevamente más tarde." },
          { status: 502 }
        );
      }
    } else if (process.env.CONTACT_WEBHOOK_URL) {
      await fetch(process.env.CONTACT_WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic,
          name,
          replyChannel,
          message,
          receivedAt: new Date().toISOString(),
        }),
      });
    }

    return NextResponse.json({ ok: true }, { status: 200 });
  } catch {
    return NextResponse.json(
      { error: "Solicitud inválida. Por favor intenta nuevamente." },
      { status: 400 }
    );
  }
}
