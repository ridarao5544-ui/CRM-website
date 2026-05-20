import nodemailer from 'nodemailer';


export const sendemail=async (toEmail,userName,verifyLink) => {
 
  const transport = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER,
      pass: process.env.EMAIL_PASS,
    }
  });

    await transport.sendMail({
        from: `"PropCRM" <${process.env.EMAIL_USER}>`,
        to:toEmail,
        subject:'login your verification',
         html: `
      <div style="font-family: Arial, sans-serif; max-width: 500px; margin: auto; border: 1px solid #e5e7eb; border-radius: 10px; overflow: hidden;">
        <div style="background: #2563eb; padding: 20px; text-align: center;">
          <h2 style="color: white; margin: 0;">PropCRM</h2>
        </div>
        <div style="padding: 24px;">
          <p style="font-size: 15px; color: #111827;">Hello <strong>${userName}</strong>,</p>
          <p style="color: #6b7280;">you try to login.click the butoon below an login</p>
          <div style="text-align: center; margin: 30px 0;">
            <a href="${verifyLink}" 
               style="background: #2563eb; color: white; padding: 12px 30px; border-radius: 8px; text-decoration: none; font-weight: bold; font-size: 15px;">
              verify your login
            </a>
          </div>
          <p style="color: #ef4444; font-size: 13px;"> this line will expire in 10 mins</p>
          <p style="color: #6b7280; font-size: 13px;">ifyou are not than ignore this email.</p>
        </div>
        <div style="background: #f9fafb; padding: 12px; text-align: center;">
          <p style="font-size: 12px; color: #9ca3af; margin: 0;">© 2025 PropCRM Real Estate</p>
        </div>
      </div>
      `,

    })
}

