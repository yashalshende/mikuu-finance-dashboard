import { NextResponse } from "next/server";

export async function GET() {
  const hasPlaidCredentials = Boolean(
    process.env.PLAID_CLIENT_ID &&
      process.env.PLAID_SECRET &&
      process.env.PLAID_ENV,
  );

  if (!hasPlaidCredentials) {
    return NextResponse.json({
      mode: "demo",
      message:
        "Plaid credentials are missing, so Mikuu Finance is returning a demo link token payload.",
      link_token: "demo-link-token-mikuu-finance",
      institution_count: 3,
    });
  }

  return NextResponse.json({
    mode: process.env.PLAID_ENV,
    message: "Plaid credentials detected. Replace this stub with a real link-token call.",
  });
}
