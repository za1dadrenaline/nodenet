export default function PrivacyPolicy() {
  return (
    <main className="px-6 py-20 max-w-2xl mx-auto">
      <h1 className="font-heading font-bold text-3xl mb-8">Privacy Policy</h1>

      <div className="flex flex-col gap-6 text-text-secondary text-sm leading-relaxed">
        <p>Last updated: July 2026</p>

        <div>
          <h2 className="font-heading font-bold text-lg text-white mb-2">
            Information We Collect
          </h2>
          <p>
            When you submit a quote request through our contact form, we
            collect your name, phone number, email address, and any project
            details you provide. This information is stored securely and
            used solely to respond to your inquiry.
          </p>
        </div>

        <div>
          <h2 className="font-heading font-bold text-lg text-white mb-2">
            How We Use Your Information
          </h2>
          <p>
            We use the information you provide to contact you about your
            project, prepare quotes, and deliver the services you request.
            We do not sell, rent, or share your information with third
            parties for marketing purposes.
          </p>
        </div>

        <div>
          <h2 className="font-heading font-bold text-lg text-white mb-2">
            Data Storage
          </h2>
          <p>
            Your submitted information is stored securely using Supabase, a
            third-party database provider. We retain this data only as long
            as necessary to respond to your inquiry and manage our client
            relationship.
          </p>
        </div>

        <div>
          <h2 className="font-heading font-bold text-lg text-white mb-2">
            Contact Us
          </h2>
          <p>
            If you have questions about this policy or wish to have your
            data removed, contact us at khan2710zaid@gmail.com.
          </p>
        </div>
      </div>
    </main>
  );
}