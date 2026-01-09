export default function Integrations() {
  return (
    <section className="py-16 px-8 text-center">
      <h2 className="text-3xl font-bold mb-6">
        Manages All Your Accounts
      </h2>

      <div className="grid md:grid-cols-5 gap-6">
        {["Google Ads","Meta","Shopify","GA4","Amazon"].map((p,i)=>(
          <div key={i} className="card bg-base-200 p-6 border border-gray-700">
            {p}
          </div>
        ))}
      </div>
    </section>
  );
}
