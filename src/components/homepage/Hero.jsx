import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section 
      initial={{opacity:0, y:30}}
      animate={{opacity:1, y:0}}
      transition={{duration:0.6}}
      className="min-h-[70vh] flex flex-col justify-center items-center text-center px-6"
    >
      <h1 className="text-5xl md:text-6xl font-extrabold leading-tight">
        Let AI <span className="text-blue-400">Run Your Ads</span>
      </h1>

      <p className="text-gray-400 text-lg max-w-2xl mt-4">
        Ryze watches your campaigns, fixes what’s broken and scales what works —
        automatically. Every day.
      </p>

      <div className="flex gap-3 mt-8">
        <input 
          type="email"
          placeholder="Enter your email"
          className="input input-bordered w-72 text-black"
        />
        <button className="btn btn-primary">
          Get Started
        </button>
      </div>
    </motion.section>
  );
}
