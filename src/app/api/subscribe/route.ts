import { Resend } from "resend";

const EMAIL =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const audienceId = process.env.RESEND_AUDIENCE_ID;
  if (!key || !audienceId) {
    return Response.json({ ok: false }, { status: 503 });
  }

  let email = "";
  try {
    const body = (await request.json()) as { email?: string };
    email = String(body.email ?? "").trim().toLowerCase();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (!EMAIL.test(email)) {
    return Response.json({ ok: false }, { status: 400 });
  }

  const resend = new Resend(key);
  const { error } = await resend.contacts.create({
    email,
    unsubscribed: false,
    audienceId,
  });

  if (error) {
    return Response.json({ ok: false }, { status: 400 });
  }

  return Response.json({ ok: true });
}
