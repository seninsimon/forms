// lib/db.ts
import fs from "fs";
import path from "path";
import { ContactFormData } from "@/types/contact.types";

const filePath = path.join(process.cwd(), "db.json");

// Get all contacts
export function getContacts(): ContactFormData[] {
  try {
    const data = fs.readFileSync(filePath, "utf8");
    return JSON.parse(data || "[]");
  } catch (err) {
    console.error("Error reading DB:", err);
    return [];
  }
}

// Save a new contact
export function saveContact(contact: ContactFormData) {
  try {
    const contacts = getContacts();
    contacts.push(contact);
    fs.writeFileSync(filePath, JSON.stringify(contacts, null, 2));
  } catch (err) {
    console.error("Error writing DB:", err);
  }
}