// app/contacts/page.tsx
"use client";

import { Container, Table, ScrollArea, Text, Loader, Title, Card, Stack } from "@mantine/core";
import { useContactsQuery } from "@/api/queries/contact-query";

export default function ContactsPage() {
  const { data, isLoading, error } = useContactsQuery();

  if (isLoading)
    return (
      <Container size="sm" py="xl" style={{ textAlign: "center" }}>
        <Loader size="lg" variant="dots" />
        <Text mt="md" size="lg">
          Loading contacts...
        </Text>
      </Container>
    );

  if (error)
    return (
      <Container size="sm" py="xl" style={{ textAlign: "center" }}>
        <Text color="red" size="lg">
          {error.message}
        </Text>
      </Container>
    );

  if (!data || data.length === 0)
    return (
      <Container size="sm" py="xl" style={{ textAlign: "center" }}>
        <Text size="lg">No contacts found.</Text>
      </Container>
    );

  return (
    <Container size="lg" py="xl">
      <Stack >
        <Title order={2}>Submitted Contacts</Title>
        <Card shadow="sm" p="md" radius="md">
          <ScrollArea>
            <Table
              striped
              highlightOnHover
              verticalSpacing="sm"
              horizontalSpacing="md"
              withColumnBorders
            >
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Message</th>
                </tr>
              </thead>
              <tbody>
                {data.map((contact) => (
                  <tr key={contact.id}>
                    <td>{contact.id}</td>
                    <td>{contact.name}</td>
                    <td>{contact.email}</td>
                    <td>{contact.message}</td>
                  </tr>
                ))}
              </tbody>
            </Table>
          </ScrollArea>
        </Card>
      </Stack>
    </Container>
  );
}
