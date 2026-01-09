import footerHeroImg from "../../assets/showcase/footerhero11.webp";
import footerHeroVideo from "../../assets/showcase/footerhero11video.mp4";

export default function FooterHero() {
  return (
    <section className="py-24 bg-[#020617]">

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">

        {/* LEFT */}
        <div className="space-y-8">

          {/* Image Card */}
          <div className="
            bg-white/10 border border-white/25 
            rounded-[28px] overflow-hidden 
            shadow-[0_0_40px_rgba(255,255,255,0.05)]
            hover:scale-[1.01] transition
          ">
            <img 
              src={footerHeroImg}
              alt="Creative Optimization"
              className="w-full h-[260px] md:h-[300px] object-cover"
            />
          </div>

          {/* Video Card */}
          <div className="
            bg-white/10 border border-white/25 
            rounded-[28px] overflow-hidden
            shadow-[0_0_40px_rgba(255,255,255,0.05)]
            hover:scale-[1.01] transition
          ">
            <video
              src={footerHeroVideo}
              autoPlay
              muted
              loop
              playsInline
              className="w-full h-[260px] md:h-[300px] object-cover"
            />
          </div>

        </div>

        {/* RIGHT */}
        <div className="text-center md:text-left">

          <p className="uppercase tracking-wider text-gray-300 text-sm mb-2">
            Next Gen of Marketing
          </p>

          <h2 className="text-white text-5xl md:text-6xl font-extrabold leading-tight mb-8">
            Let AI <br />
            Run Your <br />
            Ads
          </h2>

          {/* Email Box */}
          <div className="
            bg-white rounded-full 
            flex items-center 
            p-2 w-full max-w-xl
            mx-auto md:mx-0
          ">
            <input
              type="email"
              placeholder="work@email.com"
              className="flex-1 bg-transparent outline-none px-4 text-black text-lg"
            />
            <button className="
              bg-black text-white 
              w-12 h-12 rounded-full 
              flex items-center justify-center 
              text-xl hover:scale-110 transition
            ">
              →
            </button>
          </div>

        </div>

      </div>

    </section>
  );
}
