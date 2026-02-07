interface EmailOptions {
    to: string;
    subject: string;
    html: string;
}
declare const sendEmail: (options: EmailOptions) => Promise<void>;
export default sendEmail;
//# sourceMappingURL=emil-sender.d.ts.map