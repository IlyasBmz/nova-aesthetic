import { NextResponse } from "next/server";

interface ConsultationPayload {
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  treatment?: string;
  preferredDate?: string;
  message?: string;
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as ConsultationPayload | null;

  if (!body || !body.firstName || !body.lastName || !body.email || !body.phone) {
    return NextResponse.json({ error: "Missing required fields." }, { status: 400 });
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(body.email)) {
    return NextResponse.json({ error: "Invalid email address." }, { status: 400 });
  }

  // In production this would forward to an email service, CRM or booking
  // system. For now we simply acknowledge receipt of the request.
  return NextResponse.json({ success: true });
}
