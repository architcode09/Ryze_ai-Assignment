import { motion } from "framer-motion";

// Wall images
import love1 from "../../assets/showcase/walloflove1.avif";
import love2 from "../../assets/showcase/walloflove3.avif";
import love3 from "../../assets/showcase/walloflove4.avif";

// Review screenshots
import review1 from "../../assets/showcase/review1.png";
import review2 from "../../assets/showcase/review11.png";

export default function WallOfLove() {

  const cards = [
    { img: love1, size: "h-[420px]" },
    { img: review1, size: "h-[260px]" },
    { img: love2, size: "h-[420px]" },
    { img: review2, size: "h-[260px]" },
    { img: love3, size: "h-[380px]" },
  ];

  return (
    <section className="py-20 px-6 md:px-12">

      {/* Title */}
      <motion.h2
        className="text-4xl font-extrabold text-center mb-4"
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        Wall of <span className="text-red-400">Love ❤️</span>
      </motion.h2>

      <motion.p
        className="text-gray-400 text-center mb-12 max-w-2xl mx-auto"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.6 }}
        viewport={{ once: true }}
      >
        Our customers love Ryze. And we love them back 💙
      </motion.p>

      {/* MASONRY WALL */}
      <motion.div
        className="columns-1 md:columns-3 gap-6 space-y-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6 }}
        viewport={{ once: true }}
      >
        {cards.map((c, i) => (
          <div
            key={i}
            className="break-inside-avoid bg-[#0f172a] border border-gray-700 rounded-3xl shadow-xl overflow-hidden hover:scale-[1.02] transition-all duration-300"
          >
            <img
              src={c.img}
              className={`w-full object-cover ${c.size}`}
            />
          </div>
        ))}
      </motion.div>

    </section>
  );
}
