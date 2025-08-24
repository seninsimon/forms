// hooks/useContactsQuery.ts
"use client";

import { useQuery } from "@tanstack/react-query";
import { ContactFormData } from "@/types/contact.types";
import axios from "axios";

export type ContactEntry = ContactFormData & { id: number };

async function fetchContacts(): Promise<ContactEntry[]> {
  const res = await axios.get("/api/info")
  console.log(res)
  return res.data
}

export function useContactsQuery() {
  return useQuery<ContactEntry[], Error>({
    queryKey: ["contacts"],
    queryFn: fetchContacts,
  });
}
