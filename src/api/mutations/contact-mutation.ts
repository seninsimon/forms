"use client";

import { ContactFormData } from "@/types/contact.types";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

async function submitContact(data: ContactFormData) {
  try {
    const response = await axios.post("/api/contact ", data);
    return response.data;
  } catch (error) {
    console.error(error);
  }
}


export function useContactMutation() {
return useMutation ({
    mutationFn : submitContact,
})
}
