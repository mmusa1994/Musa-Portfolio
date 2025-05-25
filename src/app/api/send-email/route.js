import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

export async function POST(request) {
  try {
    const { name, email, subject, message } = await request.json();

    // Validate required fields
    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 }
      );
    }

    // Create transporter using Gmail SMTP
    const transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.GMAIL_USER,
        pass: process.env.GMAIL_APP_PASSWORD,
      },
    });

    // Email content for you (the recipient)
    const mailOptions = {
      from: process.env.GMAIL_USER,
      to: "muhamed.musa1994@gmail.com",
      subject: `Portfolio Contact: ${subject}`,
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
            <h1 style="color: white; margin: 0; text-align: center;">New Portfolio Contact</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <h2 style="color: #333; border-bottom: 2px solid #667eea; padding-bottom: 10px;">Contact Details</h2>
            
            <div style="margin: 20px 0;">
              <p style="margin: 10px 0;"><strong style="color: #667eea;">Name:</strong> ${name}</p>
              <p style="margin: 10px 0;"><strong style="color: #667eea;">Email:</strong> ${email}</p>
              <p style="margin: 10px 0;"><strong style="color: #667eea;">Subject:</strong> ${subject}</p>
            </div>
            
            <h3 style="color: #333; margin-top: 30px;">Message:</h3>
            <div style="background: #f8f9fa; padding: 20px; border-radius: 5px; border-left: 4px solid #667eea;">
              <p style="margin: 0; line-height: 1.6; color: #555;">${message.replace(
                /\n/g,
                "<br>"
              )}</p>
            </div>
            
            <div style="margin-top: 30px; padding: 20px; background: #e8f4f8; border-radius: 5px;">
              <p style="margin: 0; color: #666; font-size: 14px;">
                <strong>Reply to:</strong> <a href="mailto:${email}" style="color: #667eea;">${email}</a>
              </p>
              <p style="margin: 5px 0 0 0; color: #666; font-size: 12px;">
                Sent from your portfolio website at ${new Date().toLocaleString()}
              </p>
            </div>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #666; font-size: 12px;">
            <p>This email was sent from your portfolio contact form</p>
          </div>
        </div>
      `,
    };

    // Auto-reply email for the sender
    const autoReplyOptions = {
      from: process.env.GMAIL_USER,
      to: email,
      subject: "Thank you for contacting Muhamed Musa",
      html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto; padding: 20px; background-color: #f9f9f9;">
          <div style="background: linear-gradient(135deg, #00d4ff 0%, #8b5cf6 100%); padding: 30px; border-radius: 10px; margin-bottom: 20px;">
            <h1 style="color: white; margin: 0; text-align: center;">Thank You for Reaching Out!</h1>
          </div>
          
          <div style="background: white; padding: 30px; border-radius: 10px; box-shadow: 0 2px 10px rgba(0,0,0,0.1);">
            <p style="color: #333; font-size: 16px; line-height: 1.6;">Hi ${name},</p>
            
            <p style="color: #555; line-height: 1.6;">
              Thank you for contacting me through my portfolio website. I have received your message about "<strong>${subject}</strong>" and I appreciate you taking the time to reach out.
            </p>
            
            <p style="color: #555; line-height: 1.6;">
              I will review your message and get back to you as soon as possible, typically within 24-48 hours. If your inquiry is urgent, feel free to reach out to me directly at muhamed.musa1994@gmail.com.
            </p>
            
            <div style="background: #f8f9fa; padding: 20px; border-radius: 5px; border-left: 4px solid #00d4ff; margin: 20px 0;">
              <h3 style="margin: 0 0 10px 0; color: #333;">Your Message Summary:</h3>
              <p style="margin: 5px 0; color: #666;"><strong>Subject:</strong> ${subject}</p>
              <p style="margin: 5px 0; color: #666;"><strong>Sent:</strong> ${new Date().toLocaleString()}</p>
            </div>
            
            <p style="color: #555; line-height: 1.6;">
              In the meantime, feel free to check out my latest projects and connect with me on social media:
            </p>
            
            <div style="text-align: center; margin: 30px 0;">
              <a href="https://github.com/mmusa1994" style="display: inline-block; margin: 0 10px; padding: 10px 20px; background: #333; color: white; text-decoration: none; border-radius: 5px;">GitHub</a>
              <a href="https://www.linkedin.com/in/muhamed-musa-2b1521197/" style="display: inline-block; margin: 0 10px; padding: 10px 20px; background: #0A66C2; color: white; text-decoration: none; border-radius: 5px;">LinkedIn</a>
            </div>
            
            <p style="color: #555; line-height: 1.6;">
              Best regards,<br>
              <strong style="color: #00d4ff;">Muhamed Musa</strong><br>
              <span style="color: #8b5cf6;">Full-Stack Developer & Cloud Architect</span>
            </p>
          </div>
          
          <div style="text-align: center; margin-top: 20px; color: #666; font-size: 12px;">
            <p>This is an automated response. Please do not reply to this email.</p>
          </div>
        </div>
      `,
    };

    // Send both emails
    await transporter.sendMail(mailOptions);
    await transporter.sendMail(autoReplyOptions);

    return NextResponse.json(
      {
        success: true,
        message: "Email sent successfully! Thank you for your message.",
      },
      { status: 200 }
    );
  } catch (error) {
    console.error("Email sending error:", error);
    return NextResponse.json(
      {
        error: "Failed to send email. Please try again later.",
        details:
          process.env.NODE_ENV === "development" ? error.message : undefined,
      },
      { status: 500 }
    );
  }
}
