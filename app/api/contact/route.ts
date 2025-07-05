import { NextRequest, NextResponse } from 'next/server';
import { Resend } from 'resend';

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

    // Email to you
    const notificationEmail = {
      to: 'krishnpalchouhan@gmail.com',
      from: {
        email: 'noreply@krishnpal.com',
        name: 'Portfolio Contact Form'
      },
      replyTo: email,
      subject: `[Portfolio Contact] ${subject}`,
      text: `
Name: ${name}
Email: ${email}
Company: ${company || 'Not provided'}
Project Type: ${projectType || 'Not specified'}

Message:
${message}
      `,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Company:</strong> ${company || 'Not provided'}</p>
        <p><strong>Project Type:</strong> ${projectType || 'Not specified'}</p>
        <h3>Message:</h3>
        <p>${message.replace(/\\n/g, '<br>')}</p>
      `
    };

    // Auto-reply to the sender
    const autoReplyEmail = {
      to: email,
      from: {
        email: 'noreply@krishnpal.com',
        name: 'Krishnpal Singh Chouhan'
      },
      subject: 'Thank you for your message',
      text: `
Dear ${name},

Thank you for reaching out. I've received your message and will get back to you shortly.

Best regards,
Krishnpal Singh Chouhan
Engineering Manager & AI Expert
      `,
      html: `
        <p>Dear ${name},</p>
        <p>Thank you for reaching out. I've received your message and will get back to you shortly.</p>
        <br>
        <p>Best regards,<br>
        Krishnpal Singh Chouhan<br>
        Engineering Manager & AI Expert</p>
      `
    };

    try {
      // Send notification email to you
      await resend.emails.send({
        from: 'Contact Form <contact@krishnpal.com>',
        to: 'krishnpalchouhan@gmail.com',
        reply_to: email,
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
        from: 'Krishnpal Singh Chouhan <contact@krishnpal.com>',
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

      return NextResponse.json({ success: true });
    } catch (error) {
      console.error('Error sending email:', error);
      return NextResponse.json(
        { error: 'Failed to send message' },
        { status: 500 }
      );
    }
  } catch (error) {
    console.error('Error sending email:', error);
    return NextResponse.json(
      { error: 'Failed to send message' },
      { status: 500 }
    );
  }
}
