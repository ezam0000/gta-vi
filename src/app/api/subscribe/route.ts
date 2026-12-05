import { Resend } from "resend";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MAX_BODY_BYTES = 2048;

export async function POST(request: Request) {
  if (!request.headers.get("content-type")?.startsWith("application/json")) {
    return Response.json({ ok: false }, { status: 415 });
  }
  const origin = request.headers.get("origin");
  if (origin && origin !== new URL(request.url).origin) {
    return Response.json({ ok: false }, { status: 403 });
  }
  const declaredSize = Number(request.headers.get("content-length") ?? 0);
  if (declaredSize > MAX_BODY_BYTES) {
    return Response.json({ ok: false }, { status: 413 });
  }

  const key = process.env.RESEND_API_KEY;
  const segmentId = process.env.RESEND_SEGMENT_ID;
  if (!key || !segmentId) {
    return Response.json({ ok: false }, { status: 503 });
  }

  let email = "";
  try {
    const reader = request.body?.getReader();
    if (!reader) return Response.json({ ok: false }, { status: 400 });
    const chunks: Uint8Array[] = [];
    let size = 0;
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      size += value.byteLength;
      if (size > MAX_BODY_BYTES) {
        await reader.cancel();
        return Response.json({ ok: false }, { status: 413 });
      }
      chunks.push(value);
    }
    const payload = new Uint8Array(size);
    let offset = 0;
    for (const chunk of chunks) {
      payload.set(chunk, offset);
      offset += chunk.byteLength;
    }
    const body: unknown = JSON.parse(new TextDecoder().decode(payload));
    if (!body || typeof body !== "object" || !("email" in body) || typeof body.email !== "string") {
      return Response.json({ ok: false }, { status: 400 });
    }
    email = body.email.trim().toLowerCase();
  } catch {
    return Response.json({ ok: false }, { status: 400 });
  }

  if (email.length > 254 || !EMAIL.test(email)) {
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
