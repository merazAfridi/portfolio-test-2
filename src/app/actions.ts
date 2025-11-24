'use server';

import { z } from 'zod';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email address.'),
  message: z.string().min(10, 'Message must be at least 10 characters.'),
});

export async function submitContactForm(formData: unknown) {
  const validatedFields = contactSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      errors: validatedFields.error.flatten().fieldErrors,
    };
  }

  try {
    const { name, email, message } = validatedFields.data;

    // Option 1: Using Resend (recommended for production)
    // Uncomment and configure when you have RESEND_API_KEY in your environment
    /*
    const { Resend } = await import('resend');
    const resend = new Resend(process.env.RESEND_API_KEY);

    await resend.emails.send({
      from: 'Portfolio Contact <onboarding@resend.dev>', // Use your verified domain
      to: process.env.CONTACT_EMAIL || 'your-email@example.com',
      subject: `New Portfolio Contact from ${name}`,
      html: `
        <h2>New Contact Form Submission</h2>
        <p><strong>Name:</strong> ${name}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Message:</strong></p>
        <p>${message}</p>
        <hr />
        <p><small>Sent from your portfolio website</small></p>
      `,
      replyTo: email,
    });
    */

    // Option 2: Log to console (development only)
    console.log('Contact Form Submission:', {
      name,
      email,
      message,
      timestamp: new Date().toISOString(),
    });

    // For now, we'll simulate success
    // TODO: Uncomment the Resend code above and add RESEND_API_KEY to your environment
    return { 
      success: true, 
      message: 'Message sent successfully! I\'ll get back to you soon.' 
    };
  } catch (error) {
    console.error('Error sending message:', error);
    return { 
      success: false, 
      message: 'Failed to send message. Please try again or contact me directly.' 
    };
  }
}
