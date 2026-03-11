import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company, phone, comments, configuration } = body;

    // MVP: Log to console. Replace with Salesforce API call in Phase 2.
    console.log("Lead received:", {
      name,
      email,
      company,
      phone,
      comments,
      configuration,
      timestamp: new Date().toISOString(),
    });

    return NextResponse.json({
      success: true,
      message: "Thank you. We will contact you shortly.",
    });
  } catch (error) {
    console.error("Lead submission error:", error);
    return NextResponse.json(
      { success: false, message: "Failed to submit" },
      { status: 500 }
    );
  }
}
