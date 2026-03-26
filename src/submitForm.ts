/**
 * Form submission handler for Majéio contact/preview requests.
 * 
 * CURRENT: mailto: — opens email client with pre-filled data.
 * 
 * TO SWAP TO N8N WEBHOOK:
 * Replace the mailto block with:
 *   await fetch('https://YOUR-N8N-INSTANCE.app.n8n.cloud/webhook/majeio-contact', {
 *     method: 'POST',
 *     headers: { 'Content-Type': 'application/json' },
 *     body: JSON.stringify(data),
 *   });
 * 
 * TO SWAP TO BREVO:
 * Replace with Brevo API call:
 *   await fetch('https://api.brevo.com/v3/smtp/email', {
 *     method: 'POST',
 *     headers: {
 *       'api-key': 'YOUR_BREVO_API_KEY',
 *       'Content-Type': 'application/json',
 *     },
 *     body: JSON.stringify({
 *       sender: { name: data.name, email: data.email },
 *       to: [{ email: 'contact@majeio.fr', name: 'Majéio' }],
 *       subject: `[Majéio] ${data.type === 'preview' ? 'Demande de preview' : 'Contact'} — ${data.company}`,
 *       htmlContent: `<p><strong>Nom:</strong> ${data.name}</p><p><strong>Activité:</strong> ${data.company}</p><p><strong>Message:</strong> ${data.message}</p>`,
 *     }),
 *   });
 */

export interface ContactFormData {
  name: string;
  email: string;
  company: string;
  message: string;
  type: 'preview' | 'contact';
}

const CONTACT_EMAIL = 'contact@majeio.fr'; // ← Change this to your real email

export function submitContactForm(data: ContactFormData): boolean {
  try {
    const subject = data.type === 'preview'
      ? `[Majéio] Demande de preview — ${data.company}`
      : `[Majéio] Prise de contact — ${data.company}`;
    
    const body = [
      `Nom : ${data.name}`,
      `Email : ${data.email}`,
      `Activité : ${data.company}`,
      ``,
      `Message :`,
      data.message,
    ].join('\n');

    const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    window.open(mailto, '_blank');
    return true;
  } catch {
    return false;
  }
}
