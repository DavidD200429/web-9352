import { Hono } from 'hono';
import { cors } from "hono/cors";
import nodemailer from 'nodemailer';

const app = new Hono()
  .basePath('api')
  .use(cors({ origin: (origin) => origin ?? "*", credentials: true, exposeHeaders: ["set-auth-token"] }))
  .get('/ping', (c) => c.json({ message: `Pong! ${Date.now()}` }, 200))
  .get('/health', (c) => c.json({ status: 'ok' }, 200))
  .post('/contact', async (c) => {
    try {
      const { name, email, service, message } = await c.req.json();

      if (!name || !email || !message) {
        return c.json({ error: 'Faltan campos requeridos' }, 400);
      }

      const transporter = nodemailer.createTransport({
        service: 'gmail',
        auth: {
          user: 'davidduartecreatives@gmail.com',
          pass: process.env.GMAIL_APP_PASSWORD,
        },
      });

      await transporter.sendMail({
        from: `"David Duarte Creatives" <davidduartecreatives@gmail.com>`,
        to: 'davidduartecreatives@gmail.com',
        replyTo: email,
        subject: `📬 Nuevo mensaje de ${name} — ${service || 'Contacto general'}`,
        html: `
          <div style="font-family:sans-serif;max-width:600px;margin:0 auto;background:#0a0a0a;color:#fff;padding:32px;border-radius:12px;">
            <div style="background:linear-gradient(135deg,#FF6B00,#FFB830);padding:20px 24px;border-radius:8px;margin-bottom:24px;">
              <h2 style="margin:0;color:#fff;font-size:22px;">Nuevo mensaje desde tu sitio web</h2>
            </div>
            <table style="width:100%;border-collapse:collapse;">
              <tr><td style="padding:10px 0;color:#aaa;width:120px;">Nombre</td><td style="padding:10px 0;color:#fff;font-weight:600;">${name}</td></tr>
              <tr><td style="padding:10px 0;color:#aaa;">Email</td><td style="padding:10px 0;"><a href="mailto:${email}" style="color:#FF6B00;">${email}</a></td></tr>
              ${service ? `<tr><td style="padding:10px 0;color:#aaa;">Servicio</td><td style="padding:10px 0;color:#fff;">${service}</td></tr>` : ''}
              <tr><td style="padding:10px 0;color:#aaa;vertical-align:top;">Mensaje</td><td style="padding:10px 0;color:#fff;">${message.replace(/\n/g, '<br/>')}</td></tr>
            </table>
            <div style="margin-top:24px;padding-top:16px;border-top:1px solid #222;color:#555;font-size:12px;">Enviado desde davidduartecreatives.com</div>
          </div>
        `,
      });

      return c.json({ ok: true });
    } catch (err) {
      console.error('Email error:', err);
      return c.json({ error: 'Error al enviar el mensaje' }, 500);
    }
  });

export type AppType = typeof app;
export default app;
