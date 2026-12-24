import PageHero from '@/components/PageHero';
import { site } from '@/lib/config';

export const metadata = { title: 'Privacy Policy', description: 'How HireNest collects and uses your personal information.', alternates: { canonical: '/privacy' } };

export default function Privacy() {
  return (
    <>
      <PageHero title="Privacy Policy" />
      <section className="section"><div className="container-x max-w-3xl space-y-5 text-slate-600">
        <p className="rounded-xl bg-accent/10 p-4 text-sm text-accent-dark">Template text – please have this reviewed by a legal professional before launch.</p>
        <h2 className="text-2xl font-bold">Information we collect</h2>
        <p>When you submit an enquiry, application or feedback we collect the details you provide, such as your name, email, mobile number, qualification, experience and any message or resume link. Feedback email addresses are used to prevent multiple submissions and to send verification codes when you request to edit feedback. The browser remembers submitted feedback email addresses locally so the form stays closed for those addresses on that device.</p>
        <h2 className="text-2xl font-bold">How we use it</h2>
        <p>We use your information to evaluate your profile, contact you about suitable opportunities and provide placement assistance. We do not sell your personal information.</p>
        <h2 className="text-2xl font-bold">Sharing</h2>
        <p>With your consent, your profile may be shared with prospective employers or partners for the purpose of placement.</p>
        <h2 className="text-2xl font-bold">Your rights</h2>
        <p>You may request access to, correction of, or deletion of your data by contacting us at {site.email}.</p>
      </div></section>
    </>
  );
}
