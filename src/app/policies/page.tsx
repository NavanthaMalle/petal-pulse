export default function PoliciesPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6 max-w-4xl mx-auto">
      <div className="text-center mb-16">
        <h1 className="font-playfair text-5xl font-bold text-emerald-900 mb-4">Legal & Policies</h1>
        <p className="text-emerald-900/70">Last updated: May 2026</p>
      </div>

      <div className="bg-white/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/50 shadow-sm space-y-12">
        
        {/* Delivery & Refund Policy */}
        <section className="space-y-6 text-emerald-900/80 leading-relaxed">
          <h2 className="font-playfair text-3xl font-bold text-emerald-900">Delivery & Refund Policy</h2>
          
          <h3 className="text-xl font-semibold text-emerald-900 mt-6">White-Glove Delivery</h3>
          <p>
            Petal & Pulse offers premium white-glove delivery services within the metropolitan area. All arrangements are transported in climate-controlled vehicles to ensure pristine condition upon arrival.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>Same-day delivery is available for orders placed before 1:00 PM local time.</li>
            <li>Specific delivery time windows can be requested but are subject to routing availability.</li>
            <li>In the event the recipient is unavailable, our concierge will attempt to contact the sender for instructions.</li>
          </ul>

          <h3 className="text-xl font-semibold text-emerald-900 mt-6">Refunds & Replacements</h3>
          <p>
            Due to the perishable nature of our art, we do not accept returns. However, your complete satisfaction is our highest priority.
          </p>
          <ul className="list-disc pl-6 space-y-2">
            <li>If an arrangement arrives damaged, please contact us within 12 hours with photographs of the item.</li>
            <li>Approved claims will result in a complimentary replacement of equal or greater value.</li>
            <li>Cancellations for standard orders must be made 24 hours prior to the scheduled delivery date.</li>
          </ul>
        </section>

        <hr className="border-emerald-900/10" />

        {/* Privacy Policy */}
        <section className="space-y-6 text-emerald-900/80 leading-relaxed">
          <h2 className="font-playfair text-3xl font-bold text-emerald-900">Privacy Policy</h2>
          
          <p>
            At Petal & Pulse, we respect your privacy and are committed to protecting the personal information you share with us.
          </p>

          <h3 className="text-xl font-semibold text-emerald-900 mt-6">Information Collection</h3>
          <p>
            We collect information necessary to fulfill your orders, process payments, and communicate with you about your floral arrangements. This may include your name, billing and shipping addresses, email, and phone number.
          </p>

          <h3 className="text-xl font-semibold text-emerald-900 mt-6">Data Security</h3>
          <p>
            All payment transactions are encrypted using secure socket layer (SSL) technology. We do not store your credit card information on our servers. Your personal data is never sold to third parties.
          </p>
        </section>

      </div>
    </div>
  );
}
