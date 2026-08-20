import { Resend } from "resend";

const EMAIL =
  /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (!key || !segmentId) {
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
  const created = await resend.contacts.create({
    email,
    unsubscribed: false,
    segments: [{ id: segmentId }],
  });

  if (created.error) {
    const added = await resend.contacts.segments.add({
      email,
      segmentId,
    });
    if (added.error) {
      return Response.json({ ok: false }, { status: 400 });
    }
  }

  return Response.json({ ok: true });
}
