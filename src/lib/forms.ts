// Both site forms (contact, free audit) are delivered by Web3Forms, which forwards each
// submission to the business e-mail. Named as a processor on /ochrana-osobnich-udaju.

const WEB3FORMS_ENDPOINT = 'https://api.web3forms.com/submit';
const WEB3FORMS_ACCESS_KEY = '6a078fa5-0ded-429c-8045-e76a24796309';

/** Name of the hidden honeypot field. Web3Forms also rejects submissions where it is set. */
export const HONEYPOT_FIELD = 'botcheck';

export type SubmitResult = 'success' | 'error';

export async function submitForm(
  subject: string,
  fields: Record<string, string>,
  honeypot: boolean,
): Promise<SubmitResult> {
  // A bot filled the invisible field: pretend it worked, send nothing.
  if (honeypot) return 'success';

  try {
    const res = await fetch(WEB3FORMS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        subject,
        from_name: fields.name || 'Web smooth-development.com',
        ...fields,
      }),
    });
    const data = await res.json();
    return data.success ? 'success' : 'error';
  } catch {
    return 'error';
  }
}
