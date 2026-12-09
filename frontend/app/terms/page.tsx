import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Terms of Service | Waflow' };
export default function Page() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 20px', lineHeight: 1.7 }}>
      <h1>Terms of Service</h1>
      <p>By using Waflow you agree to use it lawfully and in line with WhatsApp's Business and Commerce policies, and to message only customers who have opted in.</p>
      <p>You are responsible for your account, connected Meta assets and the content you send. The service is provided as is; we may suspend accounts that violate these terms or Meta's policies.</p>
      <p>Questions: er.harpreet1988@gmail.com. See also our <a href="/privacy">Privacy Policy</a>.</p>
    </main>
  );
}
