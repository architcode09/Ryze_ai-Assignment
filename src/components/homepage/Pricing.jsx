export default function Pricing() {
  const plans = [
    {
      name: "Starter",
      price: "$0",
      desc: "Perfect for beginners exploring AI ad automation",
      features: ["Basic automation", "Email support", "Single platform"]
    },
    {
      name: "Pro",
      price: "$199/mo",
      desc: "For growing businesses that want predictable ROAS",
      features: ["Full automation", "Multi-platform", "Priority support"]
    },
    {
      name: "Enterprise",
      price: "Custom",
      desc: "For large brands & agencies",
      features: ["Dedicated success team", "Advanced insights", "Unlimited scale"]
    },
  ];

  return (
    <section className="py-16 px-8 text-center">
      <h2 className="text-4xl font-bold mb-6">Simple Transparent Pricing</h2>
      <p className="text-gray-400 mb-10">
        Choose a plan that matches your growth stage
      </p>

      <div className="grid md:grid-cols-3 gap-8">
        {plans.map((p, i) => (
          <div key={i} className="card bg-base-200 p-6 border border-gray-700 shadow-xl">

            <h3 className="text-2xl font-bold mb-2">{p.name}</h3>
            <p className="text-blue-400 text-4xl font-bold">{p.price}</p>
            <p className="text-gray-400 mt-2">{p.desc}</p>

            <ul className="mt-4 text-gray-300">
              {p.features.map((f, idx) => (
                <li key={idx} className="mt-1">• {f}</li>
              ))}
            </ul>

            <button className="btn btn-primary mt-6 w-full">
              Get Started
            </button>

          </div>
        ))}
      </div>
    </section>
  );
}
