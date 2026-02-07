import nodemailer from 'nodemailer';
import CustomErrorHandler from "./custom-error-handler.js";
const sendEmail = async (options) => {
    try {
        const transporter = nodemailer.createTransport({
            service: 'gmail',
            auth: {
                user: process.env.EMAIL_USER,
                pass: process.env.APP_KEY,
            },
        });
        const mailOptions = {
            from: `"Ro'yhatda o'tish uchun kod" <${process.env.EMAIL_USER}>`,
            to: options.to,
            subject: options.subject,
            html: options.html,
        };
        await transporter.sendMail(mailOptions);
    }
    catch (error) {
        console.error("Email Error:", error);
        throw CustomErrorHandler.BadRequest("Email yuborishda texnik xatolik yuz berdi");
    }
};
export default sendEmail;
//# sourceMappingURL=emil-sender.js.map