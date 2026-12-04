import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import crypto from 'crypto';
import nodemailer from 'nodemailer';
import { contactFormSchema } from '@/lib/validations';
import { sanitizeText } from '@/lib/utils';

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = contactFormSchema.safeParse(body);

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0];
      return NextResponse.json(
        { error: firstIssue?.message || 'Invalid form submission.' },
        { status: 400 }
      );
    }

    const data = parsed.data;

    // Anti-spam timing gate (if provided)
    if (data.formStartedAt && Date.now() - data.formStartedAt < 1000) {
      return NextResponse.json(
        { error: 'Submission rejected by spam protection. Please try again.' },
        { status: 400 }
      );
    }

    const referenceId = `VK-${crypto.randomBytes(3).toString('hex').toUpperCase()}`;
    const cleanPayload = {
      referenceId,
      receivedAt: new Date().toISOString(),
      fullName: sanitizeText(data.fullName),
      email: sanitizeText(data.email),
      phone: sanitizeText(data.phone || ''),
      company: sanitizeText(data.company || ''),
      inquiryType: data.inquiryType,
      budget: sanitizeText(data.budget || 'Not specified'),
      message: sanitizeText(data.message),
    };

    let deliveryMode = 'Recorded locally';

    // Option A: SMTP via Nodemailer
    if (process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS) {
      const transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT || 587),
        secure: process.env.SMTP_SECURE === 'true',
        auth: {
          user: process.env.SMTP_USER,
          pass: process.env.SMTP_PASS,
        },
      });

      const toEmail = process.env.CONTACT_TO_EMAIL || 'vinodvk9505@gmail.com';
      await transporter.sendMail({
        from: `"Vinod Portfolio Inquiry" <${process.env.SMTP_USER}>`,
        to: toEmail,
        replyTo: cleanPayload.email,
        subject: `[${referenceId}] ${cleanPayload.inquiryType} — ${cleanPayload.fullName}`,
        text: [
          `Reference: ${referenceId}`,
          `Name: ${cleanPayload.fullName}`,
          `Email: ${cleanPayload.email}`,
          `Phone: ${cleanPayload.phone || 'N/A'}`,
          `Company: ${cleanPayload.company || 'N/A'}`,
          `Inquiry Type: ${cleanPayload.inquiryType}`,
          `Budget: ${cleanPayload.budget}`,
          '',
          'Message:',
          cleanPayload.message,
        ].join('\n'),
      });
      deliveryMode = 'Delivered via SMTP';
    } else if (process.env.RESEND_API_KEY) {
      const toEmail = process.env.CONTACT_TO_EMAIL || 'vinodvk9505@gmail.com';
      const resendRes = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: 'Portfolio <onboarding@resend.dev>',
          to: [toEmail],
          reply_to: cleanPayload.email,
          subject: `[${referenceId}] ${cleanPayload.inquiryType} — ${cleanPayload.fullName}`,
          text: `From: ${cleanPayload.fullName} (${cleanPayload.email})\nPhone: ${cleanPayload.phone}\nCompany: ${cleanPayload.company}\nBudget: ${cleanPayload.budget}\n\n${cleanPayload.message}`,
        }),
      });
      if (!resendRes.ok) {
        throw new Error('Resend API delivery failed.');
      }
      deliveryMode = 'Delivered via Resend';
    }

    // Best-effort local inquiry persistence for self-hosted / local verification
    try {
      const dir = path.join(process.cwd(), '.data');
      await fs.mkdir(dir, { recursive: true });
      await fs.appendFile(
        path.join(dir, 'inquiries.jsonl'),
        JSON.stringify({ ...cleanPayload, deliveryMode }) + '\n',
        'utf8'
      );
    } catch {
      // Ignore if running on a read-only serverless filesystem
    }

    return NextResponse.json({
      ok: true,
      referenceId,
      deliveryMode,
      message: `Thank you, ${cleanPayload.fullName}. Your ${cleanPayload.inquiryType} inquiry has been received.`,
    });
  } catch {
    return NextResponse.json(
      { error: 'Unable to process your inquiry right now. Please email vinodvk9505@gmail.com directly.' },
      { status: 500 }
    );
  }
}
