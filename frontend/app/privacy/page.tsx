import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Privacy Policy | Waflow' };
export default function Page() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 20px', lineHeight: 1.7 }}>
      <h1>Privacy Policy</h1>
      <p>Waflow helps businesses manage WhatsApp conversations. We collect account details, business profile information, customer messages and phone numbers that you connect through WhatsApp Cloud API, solely to provide the service.</p>
      <p>Facebook/Meta access tokens are stored encrypted and used only to send and receive WhatsApp messages on your behalf. We do not sell personal data. Data is shared only with service providers needed to operate Waflow (such as Meta and, if you enable it, OpenAI).</p>
      <p>You can request access, correction or deletion of your data at any time; see <a href="/data-deletion">data deletion</a>. Contact: er.harpreet1988@gmail.com.</p>
    </main>
  );
}
