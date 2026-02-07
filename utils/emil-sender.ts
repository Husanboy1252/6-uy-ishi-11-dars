import nodemailer from 'nodemailer';
import CustomErrorHandler from "./custom-error-handler.js"; // Kommentni ochdik va yo'lni tekshiring

interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}

const sendEmail = async (options: EmailOptions): Promise<void> => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER as string, // 'as string' qo'shildi
                pass: process.env.APP_KEY as string,    // 'as string' qo'shildi
            },
        });

        const mailOptions = {
            from: `"Ro'yhatda o'tish uchun kod" <${process.env.EMAIL_USER}>`,
            to: options.to,
            subject: options.subject,
            html: options.html,
        };

        await transporter.sendMail(mailOptions);
    } catch (error) {
        console.error("Email Error:", error);
        throw CustomErrorHandler.BadRequest("Email yuborishda texnik xatolik yuz berdi");
    }
};

export default sendEmail;
