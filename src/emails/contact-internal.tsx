import { Heading, Section, Text } from "react-email";
import { EmailLayout, emailColors, textStyle } from "@/emails/email-layout";

export type ContactInternalEmailProps = {
  subject: string;
  logoUrl: string;
  /** Label and value, in the order shown. */
  fields: { label: string; value: string }[];
  message: string;
};

/** The request, as received: every field, the language and the origin page. */
export function ContactInternalEmail({
  subject,
  logoUrl,
  fields,
  message,
}: ContactInternalEmailProps) {
  return (
    <EmailLayout
      lang="en"
      preview={subject}
      logoUrl={logoUrl}
      footer="Sent from the contact form of dhcompany.pro. Reply to answer the visitor directly."
    >
      <Heading
        as="h1"
        style={{ fontSize: 22, lineHeight: "28px", margin: "0 0 20px" }}
      >
        {subject}
      </Heading>
      <Section>
        {fields.map((field) => (
          <Text key={field.label} style={{ ...textStyle, margin: "0 0 8px" }}>
            <span style={{ color: emailColors.muted }}>{field.label}: </span>
            {field.value}
          </Text>
        ))}
      </Section>
      <Text
        style={{
          ...textStyle,
          borderLeft: `3px solid ${emailColors.accent}`,
          marginTop: 20,
          paddingLeft: 16,
          whiteSpace: "pre-wrap",
        }}
      >
        {message}
      </Text>
    </EmailLayout>
  );
}

export default function Preview() {
  return (
    <ContactInternalEmail
      subject="New request: Product demo, Jane Doe (Acme)"
      logoUrl="https://dhcompany.pro/brand/email/logo-horizontal-light-480.png"
      fields={[
        { label: "Name", value: "Jane Doe" },
        { label: "Email", value: "jane@acme.test" },
        { label: "Company", value: "Acme" },
      ]}
      message="We would like to see Jurisis on our own cases."
    />
  );
}
