import { HttpException, Injectable } from '@nestjs/common';
import * as nodemailer from 'nodemailer';
import { inquiryTemplate } from './mail.template';
import { CreateInquiryDto } from './dto/create-inquiry.dto/create-inquiry.dto';
import { ResponseHelper } from 'src/modules/common/response/response.helper';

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

    private getMailOptions(to: string, subject: string, replyTo: string, html: string) {
        return {
            from: `"Website" <${process.env.SMTP_USER}>`,
            to,
            subject,
            replyTo,
            html,
        };
    }

    async sendInquiryMail(data: CreateInquiryDto) {
        try {
            const html = inquiryTemplate(data);

            await this.transporter.sendMail(
                this.getMailOptions(
                    process.env.MAIL_TO!,
                    `New Inquiry from ${data.name}`,
                    `${data.name} <${data.email}>`,
                    html,
                ),
            );
            return ResponseHelper.success(
                'Inquiry email sent successfully',
                null,
            );
        } catch (error) {
            if (error instanceof HttpException) {
                throw error;
            }
            throw new Error('Failed to send email');
        }
    }
}
