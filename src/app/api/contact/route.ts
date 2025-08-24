import { NextResponse } from "next/server";
import { ContactFormData } from "@/types/contact.types";
import { saveContact } from "@/lib/db";

export async function POST(req: Request) {
  const data: ContactFormData = await req.json();

  if (!data.name || !data.email || !data.message) {
    return NextResponse.json({ error: "All fields are required" }, { status: 400 });
  }

  const newContact: ContactFormData = {
    ...data,
    id: Date.now().toString(), // unique ID
  };

  saveContact(newContact);
  return NextResponse.json(newContact);
}
