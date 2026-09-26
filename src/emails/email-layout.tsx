import type { ReactNode } from "react";
import {
  Body,
  Container,
  Head,
  Hr,
  Html,
  Img,
  Preview,
  Section,
  Text,
} from "react-email";

export const emailColors = {
  background: "#F7F7F5",
  surface: "#FFFFFF",
  ink: "#121212",
  muted: "#5B5A62",
  line: "#E4E3E0",
  accent: "#6C3BFF",
} as const;

const font =
  "'Helvetica Neue', Helvetica, Arial, 'Segoe UI', Roboto, sans-serif";

/**
 * Plain table-based layout that holds in Gmail, Outlook and Apple Mail:
 * brand background, a white card, the PNG logo, an accent rule.
 */
export function EmailLayout({
  lang,
  preview,
  logoUrl,
  footer,
  children,
}: {
  lang: string;
  preview: string;
  logoUrl: string;
  footer: string;
  children: ReactNode;
}) {
  return (
    <Html lang={lang}>
      <Head />
      <Preview>{preview}</Preview>
      <Body
        style={{
          backgroundColor: emailColors.background,
          color: emailColors.ink,
          fontFamily: font,
          margin: 0,
          padding: "32px 12px",
        }}
      >
        <Container
          style={{
            backgroundColor: emailColors.surface,
            border: `1px solid ${emailColors.line}`,
            borderRadius: 16,
            maxWidth: 600,
            padding: "32px 32px 24px",
          }}
        >
          <Img
            src={logoUrl}
            width={160}
            height={49}
            alt="Digital House Company"
          />
          <Section
            style={{
              backgroundColor: emailColors.accent,
              height: 3,
              lineHeight: "3px",
              margin: "24px 0",
              width: 48,
            }}
          >
            &nbsp;
          </Section>
          {children}
          <Hr
            style={{ borderColor: emailColors.line, margin: "28px 0 16px" }}
          />
          <Text style={{ color: emailColors.muted, fontSize: 13, margin: 0 }}>
            {footer}
          </Text>
        </Container>
      </Body>
    </Html>
  );
}

export const textStyle = {
  color: emailColors.ink,
  fontSize: 15,
  lineHeight: "24px",
  margin: "0 0 16px",
} as const;
