import nodemailer from 'nodemailer';
import { Logger } from '../utils/logger';

const transporter = nodemailer.createTransport({
  host: process.env.SMTP_HOST,
  port: parseInt(process.env.SMTP_PORT || '587'),
  secure: false,
  auth: {
    user: process.env.SMTP_USER,
    pass: process.env.SMTP_PASS,
  },
});

export const sendEmail = async (to: string, subject: string, text: string): Promise<void> => {
  try {
    await transporter.sendMail({ from: process.env.EMAIL_FROM, to, subject, text });
    Logger.info(`Email sent to ${to}`);
  } catch (error) {
    Logger.error('Error sending email:', error);
    throw new Error('Could not send email');
  }
};
