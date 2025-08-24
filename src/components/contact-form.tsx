// components/ContactForm.tsx
"use client";

import { useRouter } from "next/navigation";
import { useForm } from "@mantine/form";
import { TextInput, Textarea, Button, Box, Alert } from "@mantine/core";
import { useContactMutation } from "@/api/mutations/contact-mutation";
import { useState } from "react";
import { ContactFormData } from "@/types/contact.types";

export default function ContactForm() {
  const router = useRouter();
  const { mutate , isPending , isError} = useContactMutation();
  const [error, setError] = useState<string | null>(null);

  const form = useForm<ContactFormData>({
    initialValues: {
      name: "",
      email: "",
      message: "",
    },

    validate: {
      name: (v) => (v.trim().length > 0 ? null : "Name is required"),
      email: (v) => (/^\S+@\S+$/.test(v) ? null : "Invalid email"),
      message: (v) =>
        v.trim().length >= 5 ? null : "Message must be at least 5 characters",
    },
  });

  const handleSubmit = async (values: typeof form.values) => {
    setError(null);
      mutate(values, {
      onSuccess: () => {
        router.push("/thankyou");
      },
      onError: (err: any) => {
        setError(err.message);
      },
    });
  };

  return (
    <Box maw={400} mx="auto">
      <form onSubmit={form.onSubmit(handleSubmit)}>
        <TextInput label="Name" {...form.getInputProps("name")} mb="sm" />
        <TextInput label="Email" {...form.getInputProps("email")} mb="sm" />
        <Textarea label="Message" {...form.getInputProps("message")} mb="sm" />

        {error && (
          <Alert color="red" mb="sm">
            {error}
          </Alert>
        )}

        <Button type="submit" fullWidth loading={isPending}>
          Submit
        </Button>
      </form>
    </Box>
  );
}
