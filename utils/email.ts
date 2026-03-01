import * as MailComposer from 'expo-mail-composer';

export async function sendEmail(options: {
  to: string[];
  subject?: string;
  body?: string;
}) {
  const isAvailable = await MailComposer.isAvailableAsync();
  if (!isAvailable) {
    throw new Error('El cliente de email no está disponible en este dispositivo.');
  }
  return MailComposer.composeAsync({
    recipients: options.to,
    subject: options.subject,
    body: options.body,
  });
}
