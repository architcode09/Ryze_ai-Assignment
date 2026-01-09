import { Star } from "lucide-react";
import { motion } from "framer-motion";

// Faces
import person1 from "../../assets/showcase/man_face1.avif";
import person2 from "../../assets/showcase/man-face2.avif";
import person3 from "../../assets/showcase/linkedin.avif";

export default function Testimonials() {

  const testimonials = [
    {
      name: "Motif Agency",
      text: "Ryze helped us close more retainers by turning audits into a repeatable sales asset.",
      role: "Agency Partner",
      img: person1
    },
    {
      name: "Sanar AI",
      text: "Our Google Search ROAS went from 1.9x to 4.3x in just 8 weeks. Unreal.",
      role: "Growth Lead",
      img: person2
    },
    {
      name: "Ashley Furniture",
      text: "We automated Google + Meta with Ryze and performance improved without extra workload.",
      role: "Marketing Director",
      img: person3
    },
  ];

  return (
    <section className="py-20 px-6 md:px-12">
      
      {/* Animated Heading */}
      <motion.h2
        className="text-4xl font-bold text-center mb-10"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        What Our Customers Say
      </motion.h2>

      {/* Cards Container */}
      <motion.div 
        className="grid md:grid-cols-3 gap-8"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true }}
        variants={{
          hidden: { opacity: 0 },
          show: { 
            opacity: 1,
            transition: { staggerChildren: 0.25 }
          }
        }}
      >
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            variants={{
              hidden: { opacity: 0, y: 40 },
              show: { opacity: 1, y: 0 }
            }}
            transition={{ duration: 0.6 }}
            className="bg-[#0f172a] border border-gray-700 rounded-2xl p-6 shadow-xl hover:scale-[1.02] transition-all duration-300"
          >
            
            {/* Stars */}
            <div className="flex gap-1 text-yellow-400 mb-3">
              {[1,2,3,4,5].map(s => <Star key={s} size={18} />)}
            </div>

            {/* Text */}
            <p className="text-gray-300 text-sm leading-relaxed">
              "{t.text}"
            </p>

            {/* Profile */}
            <div className="flex items-center gap-4 mt-6">
              <img 
                src={t.img} 
                className="w-12 h-12 rounded-full object-cover border border-gray-600"
              />

              <div>
                <h3 className="text-lg font-semibold">{t.name}</h3>
                <p className="text-gray-400 text-sm">{t.role}</p>
              </div>
            </div>

          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}
