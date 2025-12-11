import { NextResponse } from 'next/server';

export async function POST(request: Request) {
  try {
    const body = await request.json();

    const response = await fetch("https://www.saveform.io/api/submit/99df6f56-aced-40e7-a9e6-38b20a0b4682", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(body),
    });

    if (response.ok) {
      return NextResponse.json({ message: "Form submitted successfully" }, { status: 200 });
    } else {
      return NextResponse.json({ message: "Failed to submit form" }, { status: response.status });
    }
  } catch (error) {
    return NextResponse.json({ message: "Internal Server Error" }, { status: 500 });
  }
}
