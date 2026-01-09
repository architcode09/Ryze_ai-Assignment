import { Rocket, Activity, Brain } from "lucide-react";

export default function Features() {

  const features = [
    {
      icon: <Activity className="w-10 h-10 text-blue-400" />,
      title: "24/7 Campaign Monitoring",
      desc: "Ryze constantly analyzes performance so you don’t have to."
    },
    {
      icon: <Brain className="w-10 h-10 text-green-400" />,
      title: "Automatic Optimization",
      desc: "Fixes what’s broken and scales what works — automatically."
    },
    {
      icon: <Rocket className="w-10 h-10 text-purple-400" />,
      title: "Creative Intelligence",
      desc: "Understands which creatives convert and why."
    }
  ];

  return (
    <section className="py-16 px-8">
      <h2 className="text-4xl font-bold text-center mb-10">
        Built for Modern Performance Marketing
      </h2>

      <div className="grid md:grid-cols-3 gap-8">
        {features.map((f, i) => (
          <div key={i} className="card bg-base-200 p-6 border border-gray-700">
            {f.icon}
            <h3 className="text-xl font-semibold mt-3">{f.title}</h3>
            <p className="text-gray-400 mt-2">{f.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
