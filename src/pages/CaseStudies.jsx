// src/pages/CaseStudies.jsx

import casestudy1 from "../assets/showcase/casestudy1.webp";
import casestudy2 from "../assets/showcase/casestudy2.webp";
import casestudy3 from "../assets/showcase/casestudy3.webp";

export default function CaseStudies() {
  const studies = [
{
      title: "Motif used Ryze audits to win new retainers",
      description:
        "Turned audits into a repeatable sales asset—faster audits, clearer proof, and stronger sales conversations.",
      image: casestudy1,
    },
    {
      title: "Sanar AI increased Google Search ROAS to 4.3x in 8 weeks",
      description:
        "Turned category momentum into predictable growth—without adding headcount or slowing product velocity.",
      image: casestudy2,
    },
    {
      title:
        "Ashley Furniture improved ROAS by running Google + Meta on autopilot",
      description:
        "E-commerce performance across Search, Shopping/PMax, and Meta with weekly automated optimization cycles.",
      image: casestudy3,
    },
  ];

  return (
    <section className="bg-black text-white py-24 px-6 md:px-12">
      {/* HERO */}
      <div className="max-w-5xl mx-auto text-center mb-20">
        <h1 className="text-4xl md:text-6xl font-extrabold mb-6">
          Top Brands Improve <span className="text-blue-500">ROAS</span> with{" "}
          <span className="text-blue-500">Ryze</span>
        </h1>

        <p className="text-gray-400 max-w-2xl mx-auto mb-8">
          Join thousands of brands simplifying ad management with AI.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <input
            type="email"
            placeholder="Enter your email"
            className="px-5 py-3 rounded-lg bg-[#0f172a] border border-gray-700 outline-none w-full sm:w-80"
          />
          <button className="px-6 py-3 rounded-lg bg-blue-600 hover:bg-blue-700 transition font-semibold">
            Get started →
          </button>
        </div>
      </div>

      {/* CASE STUDY CARDS */}
      <div className="max-w-6xl mx-auto grid gap-8 md:grid-cols-3">
        {studies.map((item, index) => (
          <div
            key={index}
            className="bg-[#020617] border border-gray-800 rounded-3xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
          >
            {/* IMAGE */}
            <div className="h-56 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* CONTENT */}
            <div className="p-6">
              <h3 className="text-xl font-bold mb-3">{item.title}</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                {item.description}
              </p>

              <button className="mt-6 text-blue-500 font-semibold hover:underline">
                Read case study →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
