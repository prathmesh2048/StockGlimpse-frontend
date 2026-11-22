
import React from "react";
import Footer from "../LandingPage/Footer";
import Navbar from "../Navbar/Navbar";

const supportEmail = "tradeyeapp@gmail.com";
const updatedDate = "14 November 2026";

const LegalLayout = ({ title, subtitle, children }) => (
    <div className="min-h-screen bg-slate-50 text-slate-900">
        <Navbar />

        <main className="mx-auto max-w-4xl px-5 py-14 sm:px-8 sm:py-20">
            <div className="mb-10">
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-600">
                    Tradeye / Legal
                </p>
                <h1 className="text-3xl font-extrabold tracking-tight sm:text-5xl">
                    {title}
                </h1>
                <p className="mt-4 text-base leading-7 text-slate-600">
                    {subtitle}
                </p>
                <p className="mt-4 text-sm text-slate-400">
                    Last updated: {updatedDate}
                </p>
            </div>

            <div className="space-y-9 rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
                {children}
            </div>

            <p className="mt-8 text-center text-sm text-slate-500">
                Questions? Contact us at{" "}
                <a
                    href={`mailto:${supportEmail}`}
                    className="font-semibold text-blue-600 hover:underline"
                >
                    {supportEmail}
                </a>
            </p>
        </main>

        <Footer />
    </div>
);

const Section = ({ title, children }) => (
    <section>
        <h2 className="mb-3 text-xl font-bold text-slate-900">{title}</h2>
        <div className="space-y-3 text-[15px] leading-7 text-slate-600">
            {children}
        </div>
    </section>
);

export const PrivacyPolicy = () => (
    <LegalLayout
        title="Privacy Policy"
        subtitle="Your data matters. Here's what Tradeye collects, how it is used, and how you remain in control."
    >
        <Section title="1. Information We Collect">
            <p>When you use Tradeye, we may collect the following information:</p>
            <ul className="list-disc space-y-2 pl-6">
                <li>
                    <strong>Account information:</strong> Your name and email address
                    obtained through Google OAuth when you sign in.
                </li>
                <li>
                    <strong>Uploaded tradebooks:</strong> Broker tradebook files you
                    voluntarily upload for trade analysis.
                </li>
                <li>
                    <strong>Payment information:</strong> Subscription and payment
                    status. Payment credentials are handled by the payment provider
                    and are not intended to be stored by Tradeye.
                </li>
                <li>
                    <strong>Usage information:</strong> Google Analytics may collect
                    information such as page visits, device/browser information,
                    interactions and cookie identifiers.
                </li>
            </ul>
        </Section>

        <Section title="2. How We Use Your Information">
            <ul className="list-disc space-y-2 pl-6">
                <li>To create and manage your Tradeye account.</li>
                <li>To process your uploaded tradebooks and provide trade analysis.</li>
                <li>To manage subscriptions and resolve payment issues.</li>
                <li>To understand website usage and improve Tradeye.</li>
                <li>To respond to support requests.</li>
            </ul>
        </Section>

        <Section title="3. Storage of Uploaded Data">
            <p>
                Uploaded tradebook files are stored to provide the services you
                request. Tradeye does not intentionally collect broker passwords
                or trading account login credentials through tradebook uploads.
            </p>
            <p>
                Your Google account name and email are also used for account
                identification. We do not sell your uploaded tradebook data or
                personal information.
            </p>
        </Section>

        <Section title="4. Third-Party Services">
            <p>Tradeye uses third-party services, which may include:</p>
            <ul className="list-disc space-y-2 pl-6">
                <li>Google OAuth for account authentication.</li>
                <li>Google Analytics for website usage analysis.</li>
                <li>Payment providers for processing subscription payments.</li>
            </ul>
            <p>
                These providers may process information under their own privacy
                policies and terms. Tradeye does not control their independent
                data practices.
            </p>
        </Section>

        <Section title="5. Cookies and Analytics">
            <p>
                Tradeye uses Google Analytics to understand how visitors interact
                with the website. Analytics technologies may use cookies or
                similar identifiers to collect usage information.
            </p>
            <p>
                You can manage cookies through your browser settings. Where
                consent is legally required, optional analytics will be subject
                to the applicable consent controls.
            </p>
        </Section>

        <Section title="6. Data Retention and Deletion">
            <p>
                Uploaded tradebooks are retained while needed to provide the
                service. You can request deletion of your uploaded data and
                associated account information through the contact form on
                the Tradeye website.
            </p>
            <p>
                You can also email us at {supportEmail}. We may verify your
                identity before processing a deletion request. We will handle
                requests in accordance with applicable legal requirements.
            </p>
        </Section>

        <Section title="7. Data Security">
            <p>
                We take reasonable measures to protect information handled by
                Tradeye. However, no online service or storage system can
                guarantee absolute security.
            </p>
        </Section>

        <Section title="8. Your Rights">
            <p>
                Subject to applicable law, you may request access to, correction
                of, or deletion of your personal information. You may also
                withdraw consent where processing is based on consent.
            </p>
        </Section>

        <Section title="9. Changes to This Policy">
            <p>
                We may update this Privacy Policy as Tradeye evolves. Changes
                will be published on this page with an updated revision date.
            </p>
        </Section>

        <Section title="10. Contact">
            <p>
                For privacy-related questions or requests, contact us at{" "}
                <a className="text-blue-600 hover:underline" href={`mailto:${supportEmail}`}>
                    {supportEmail}
                </a>.
            </p>
        </Section>
    </LegalLayout>
);

export const TermsAndConditions = () => (
    <LegalLayout
        title="Terms & Conditions"
        subtitle="Please read these terms before using Tradeye."
    >
        <Section title="1. Acceptance of Terms">
            <p>
                By accessing or using Tradeye, you agree to these Terms &
                Conditions. If you do not agree, please do not use the service.
            </p>
        </Section>

        <Section title="2. About Tradeye">
            <p>
                Tradeye is a trading analysis and journaling platform that helps
                users review their trades, understand market context and evaluate
                trading decisions.
            </p>
        </Section>

        <Section title="3. No Financial or Investment Advice">
            <p>
                Tradeye is strictly an educational and analytical tool. It does
                not provide investment advice, trading recommendations, buy/sell
                calls or guarantees of financial returns.
            </p>
            <p>
                Trade scores evaluate entry setups based on available data and
                selected analysis settings. A score does not guarantee the
                outcome or profitability of a trade.
            </p>
            <p>
                All trading and investment decisions are your own responsibility.
                You should independently evaluate your decisions and associated
                risks.
            </p>
        </Section>

        <Section title="4. User Accounts">
            <ul className="list-disc space-y-2 pl-6">
                <li>You must provide accurate account information.</li>
                <li>You are responsible for maintaining access to your account.</li>
                <li>You must not misuse or attempt to disrupt the service.</li>
                <li>You must not access another user's data without permission.</li>
            </ul>
        </Section>

        <Section title="5. Tradebook Uploads">
            <p>
                You are responsible for ensuring that files uploaded to Tradeye
                are yours or that you have permission to use them.
            </p>
            <p>
                You must not upload malicious files, unlawful content or
                information belonging to another person without authorization.
            </p>
        </Section>

        <Section title="6. Subscriptions and Payments">
            <p>
                Tradeye offers free and paid subscription plans. Current prices,
                features and billing periods are displayed on the Pricing page.
            </p>
            <p>
                Paid subscriptions provide access to features according to the
                selected plan and its subscription period.
            </p>
        </Section>

        <Section title="7. Refunds">
            <p>
                Refunds are governed by our separate Refund Policy. Please review
                it before purchasing a subscription.
            </p>
        </Section>

        <Section title="8. Service Availability">
            <p>
                We aim to keep Tradeye available and functional. However, we do
                not guarantee uninterrupted access and may modify, maintain or
                temporarily suspend features when necessary.
            </p>
        </Section>

        <Section title="9. Intellectual Property">
            <p>
                Tradeye's branding, interface, software and original content
                belong to Tradeye or their respective rights holders. You may
                not copy, redistribute or commercially exploit them without
                permission.
            </p>
            <p>
                You retain your rights to the tradebook data you upload.
            </p>
        </Section>

        <Section title="10. Limitation of Liability">
            <p>
                To the extent permitted by applicable law, Tradeye is not
                responsible for financial losses, trading losses, decisions
                made using analysis outputs, or losses caused by temporary
                service interruptions or inaccurate third-party data.
            </p>
            <p>
                Nothing in these terms excludes liability that cannot legally
                be excluded under applicable law.
            </p>
        </Section>

        <Section title="11. Changes to These Terms">
            <p>
                We may update these terms as the service evolves. Continued use
                after changes take effect constitutes acceptance where
                permitted by applicable law.
            </p>
        </Section>

        <Section title="12. Contact">
            <p>
                For questions, contact {supportEmail}.
            </p>
        </Section>
    </LegalLayout>
);

export const RefundPolicy = () => (
    <LegalLayout
        title="Refund Policy"
        subtitle="A clear explanation of subscription payments, refunds and payment-related issues."
    >
        <Section title="1. General Refund Policy">
            <p>
                Successfully activated Tradeye subscriptions are generally
                non-refundable. Once a paid subscription has been activated
                and access has been provided, we do not offer refunds for
                unused time, change of mind or failure to use the service.
            </p>
            <p>
                This policy is subject to any refund or consumer rights that
                cannot legally be excluded under applicable law.
            </p>
        </Section>

        <Section title="2. Payment Deducted but Subscription Not Activated">
            <p>
                If money has been deducted from your account but your Tradeye
                subscription has not been activated, contact us with your
                payment details.
            </p>
            <p>
                We will investigate the transaction and, where possible,
                activate the subscription. If activation cannot be completed,
                we will arrange a refund.
            </p>
        </Section>

        <Section title="3. Duplicate Payments">
            <p>
                If you are charged more than once for the same subscription,
                contact us. We will verify the duplicate transaction and
                arrange a refund for the duplicate payment where confirmed.
            </p>
        </Section>

        <Section title="4. How to Report a Payment Issue">
            <p>
                Email us at{" "}
                <a className="font-semibold text-blue-600 hover:underline" href={`mailto:${supportEmail}`}>
                    {supportEmail}
                </a>{" "}
                with the following information:
            </p>
            <ul className="list-disc space-y-2 pl-6">
                <li>Your registered Tradeye email address.</li>
                <li>Payment date and amount.</li>
                <li>Transaction ID or payment reference.</li>
                <li>A brief explanation of the issue.</li>
            </ul>
        </Section>

        <Section title="5. Refund Processing">
            <p>
                Once a refund is approved, it will be initiated through the
                applicable payment provider. The time taken for the amount
                to appear in your account may depend on your bank or payment
                provider.
            </p>
        </Section>

        <Section title="6. Contact">
            <p>
                For payment-related assistance, contact {supportEmail}.
                We will review your issue and work towards a resolution.
            </p>
        </Section>
    </LegalLayout>
);
