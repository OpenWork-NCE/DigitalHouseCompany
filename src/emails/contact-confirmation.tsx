import { Text } from "react-email";
import { EmailLayout, emailColors, textStyle } from "@/emails/email-layout";

export type ContactConfirmationEmailProps = {
  lang: string;
  logoUrl: string;
  copy: {
    subject: string;
    hello: string;
    thanks: string;
    copyIntro: string;
    signature: string;
  };
  message: string;
};

/** Sent to the visitor, in their language, with a copy of their message. */
export function ContactConfirmationEmail({
  lang,
  logoUrl,
  copy,
  message,
}: ContactConfirmationEmailProps) {
  return (
    <EmailLayout
      lang={lang}
      preview={copy.thanks}
      logoUrl={logoUrl}
      footer={copy.signature}
    >
      <Text style={textStyle}>{copy.hello}</Text>
      <Text style={textStyle}>{copy.thanks}</Text>
      <Text style={{ ...textStyle, color: emailColors.muted }}>
        {copy.copyIntro}
      </Text>
      <Text
        style={{
          ...textStyle,
          backgroundColor: emailColors.background,
          borderLeft: `3px solid ${emailColors.accent}`,
          padding: "12px 16px",
          whiteSpace: "pre-wrap",
        }}
      >
        {message}
      </Text>
      <Text style={{ ...textStyle, marginBottom: 0 }}>{copy.signature}</Text>
    </EmailLayout>
  );
}

export default function Preview() {
  return (
    <ContactConfirmationEmail
      lang="en"
      logoUrl="https://dhcompany.pro/brand/email/logo-horizontal-light-480.png"
      copy={{
        subject: "We've received your message",
        hello: "Hello Jane,",
        thanks:
          "Thank you for contacting Digital House Company. We've received your message and will reply personally.",
        copyIntro: "Here is a copy of your message:",
        signature: "The Digital House Company team",
      }}
      message="We would like to see Jurisis on our own cases."
    />
  );
}
