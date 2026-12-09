import type { Metadata } from 'next';
export const metadata: Metadata = { title: 'Data Deletion Instructions | Waflow' };
export default function Page() {
  return (
    <main style={{ maxWidth: 760, margin: '0 auto', padding: '48px 20px', lineHeight: 1.7 }}>
      <h1>Data Deletion Instructions</h1>
      <p>To delete your data, email er.harpreet1988@gmail.com from your account email with the subject &quot;Delete my data&quot;. We will delete your account, workspace data and stored Meta credentials within 30 days and confirm by email.</p>
      <p>You can also remove Waflow from Facebook: Settings &amp; privacy → Settings → Business integrations → remove Waflow. This revokes our access to your Meta account.</p>
    </main>
  );
}
