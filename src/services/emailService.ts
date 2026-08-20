import { BrevoClient } from '@getbrevo/brevo';

// Brevo Configuration
const brevoClient = new BrevoClient({
  apiKey: import.meta.env.VITE_BREVO_API_KEY,
});

export async function sendEmailNotification(queryData: {
  name: string;
  email: string;
  contactNumber: string;
  numberOfPeople: number;
  requirements: string;
}) {
  try {
    const recipientEmail = import.meta.env.VITE_RECIPIENT_EMAIL;
    if (!recipientEmail) {
      throw new Error('RECIPIENT_EMAIL not configured');
    }

    const emailContent = `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #2c5aa0;">New Query from Serenity Haven</h2>
        
        <div style="background-color: #f5f5f5; padding: 20px; border-radius: 8px; margin: 20px 0;">
          <p><strong>Name:</strong> ${queryData.name}</p>
          <p><strong>Email:</strong> <a href="mailto:${queryData.email}">${queryData.email}</a></p>
          <p><strong>Contact Number:</strong> <a href="tel:${queryData.contactNumber}">${queryData.contactNumber}</a></p>
          <p><strong>Number of People:</strong> ${queryData.numberOfPeople}</p>
        </div>

        <div style="margin: 20px 0;">
          <h3>Requirements / Special Requests:</h3>
          <p style="white-space: pre-wrap; background-color: #f9f9f9; padding: 15px; border-left: 4px solid #2c5aa0;">
            ${queryData.requirements || 'None specified'}
          </p>
        </div>

        <hr style="border: none; border-top: 1px solid #ddd; margin: 30px 0;" />
        <p style="color: #666; font-size: 12px;">
          <em>Submitted at: ${new Date().toLocaleString()}</em>
        </p>
      </div>
    `;

    await brevoClient.transactionalEmails.sendTransacEmail({
      to: [{ email: recipientEmail }],
      replyTo: { email: queryData.email, name: queryData.name },
      sender: { name: 'Serenity Haven', email: import.meta.env.VITE_EMAIL_USER },
      subject: `New Query: ${queryData.name} - ${queryData.numberOfPeople} ${queryData.numberOfPeople === 1 ? 'person' : 'people'}`,
      htmlContent: emailContent
    });

    console.log('Email sent successfully via Brevo');
    return { success: true };
  } catch (error) {
    console.error('Email sending error:', error);
    throw new Error('Failed to send email notification');
  }
}