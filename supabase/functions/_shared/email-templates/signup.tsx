/// <reference types="npm:@types/react@18.3.1" />

import * as React from 'npm:react@18.3.1'

import {
  Body,
  Container,
  Head,
  Heading,
  Html,
  Img,
  Preview,
  Text,
} from 'npm:@react-email/components@0.0.22'

interface SignupEmailProps {
  siteName: string
  siteUrl: string
  recipient: string
  confirmationUrl: string
  token?: string
}

export const SignupEmail = ({
  siteName,
  siteUrl,
  recipient,
  confirmationUrl,
  token,
}: SignupEmailProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>Your OTP code for Raju Samadder</Preview>
    <Body style={main}>
      <Container style={container}>
        <Img
          src="https://dbogiobzhfooftgavaac.supabase.co/storage/v1/object/public/email-assets/logo.png?v=1"
          alt="Raju Samadder"
          width="48"
          height="48"
          style={{ marginBottom: '24px' }}
        />
        <Heading style={h1}>Welcome to Raju Samadder! 🎉</Heading>
        <Text style={text}>
          আপনার অ্যাকাউন্ট ভেরিফাই করতে নিচের OTP কোডটি ব্যবহার করুন:
        </Text>
        {token ? (
          <code style={code}>{token}</code>
        ) : (
          <Text style={{ ...text, color: '#ef4444' }}>OTP কোড পাওয়া যায়নি।</Text>
        )}
        <Text style={{ ...text, fontSize: '13px', marginTop: '24px' }}>
          এই কোডটি কিছুক্ষণ পর মেয়াদ শেষ হয়ে যাবে।
        </Text>
        <Text style={footer}>
          আপনি যদি অ্যাকাউন্ট তৈরি না করে থাকেন, এই ইমেইল উপেক্ষা করুন।
        </Text>
      </Container>
    </Body>
  </Html>
)

export default SignupEmail

const main = { backgroundColor: '#ffffff', fontFamily: "'Space Grotesk', Arial, sans-serif" }
const container = { padding: '32px 28px' }
const h1 = {
  fontSize: '24px',
  fontWeight: 'bold' as const,
  color: '#0f1729',
  margin: '0 0 20px',
  fontFamily: "'Space Grotesk', Arial, sans-serif",
}
const text = {
  fontSize: '15px',
  color: '#6b7280',
  lineHeight: '1.6',
  margin: '0 0 28px',
  fontFamily: "'Space Grotesk', Arial, sans-serif",
}
const footer = { fontSize: '13px', color: '#9ca3af', margin: '32px 0 0', fontFamily: "'Space Grotesk', Arial, sans-serif" }
const code = {
  display: 'inline-block' as const,
  padding: '16px 24px',
  backgroundColor: '#f4f4f4',
  borderRadius: '8px',
  border: '1px solid #eee',
  color: '#0f1729',
  fontSize: '28px',
  fontWeight: 'bold' as const,
  letterSpacing: '6px',
  fontFamily: "'Space Grotesk', monospace",
}
