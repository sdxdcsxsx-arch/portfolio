import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';
import { supabase } from '@/lib/supabase-admin';

// Initialize Resend with API key from environment variables
if (!process.env.RESEND_API_KEY) {
  throw new Error('RESEND_API_KEY is not set in environment variables');
}
const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { name, email, company, subject, message, projectType } = body;

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: 'Required fields are missing' },
        { status: 400 }
      );
    }

    // Send notification email to you
    await resend.emails.send({
      from: process.env.NODE_ENV === 'production' 
        ? 'Contact Form <contact@krishnpal.com>'
        : 'onboarding@resend.dev',
      to: 'krishnpalchouhan@gmail.com',
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Project Type:</strong> ${projectType || 'Not specified'}</p>
        <h3>Message:</h3>
        <p>${message.replace(/\\n/g, '<br>')}</p>
      `
    });

    // Send auto-reply email
    await resend.emails.send({
      from: process.env.NODE_ENV === 'production'
        ? 'Krishnpal Singh Chouhan <contact@krishnpal.com>'
        : 'onboarding@resend.dev',
      to: email,
      subject: 'Thank you for your message',
      html: `
        <p>Dear ${name},</p>
        <p>Thank you for reaching out. I've received your message and will get back to you shortly.</p>
        <br>
        <p>Best regards,<br>
        Krishnpal Singh Chouhan<br>
        Engineering Manager & AI Expert</p>
      `
    });

    // Store the submission in Supabase
    await supabase
      .from('contact_submissions')
      .insert([
        {
          name,
          email,
          company,
          subject,
          message,
          project_type: projectType,
          submitted_at: new Date().toISOString(),
        }
      ]);

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
