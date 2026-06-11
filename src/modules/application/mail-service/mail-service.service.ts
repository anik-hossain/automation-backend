import { Injectable } from "@nestjs/common";
import * as nodemailer from "nodemailer";
import { CreateInquiryDto } from "./dto/create-inquiry.dto/create-inquiry.dto";
import { inquiryTemplate } from "./mail.template";

@Injectable()
export class MailService {
    private transporter = nodemailer.createTransport({
        host: process.env.SMTP_HOST,
        port: Number(process.env.SMTP_PORT),
        secure: Number(process.env.SMTP_PORT) === 465,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS,
        },
    });

    async sendInquiryMail(data: CreateInquiryDto) {
        const html = inquiryTemplate(data);

        await this.transporter.sendMail({
            from: `"Website" <${process.env.SMTP_USER}>`,
            to: process.env.MAIL_TO,
            subject: `New Inquiry from ${data.name}`,
            replyTo: `${data.name} <${data.email}>`,
            html,
        });
    }
}
