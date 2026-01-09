// Showcase Images
import ad3 from "../../assets/showcase/ad3-final.png";
import audit1 from "../../assets/showcase/add_audit_1.png";
import audit4 from "../../assets/showcase/add_audit4.png";
import ag1 from "../../assets/showcase/agi1_1.png";
import meta from "../../assets/showcase/meta.avif";

// Video
import previewVideo from "../../assets/showcase/video-last-screen-2-compressed.mp4";

export default function ProductShowcase() {
  return (
    <section className="py-20 px-6 md:px-12">
      
      <h2 className="text-4xl font-extrabold text-center mb-12">
        How Ryze Improves Your Marketing
      </h2>

      <div className="flex gap-8 overflow-x-auto pb-6 no-scrollbar">
         {/* VIDEO CARD */}
        <div className="bg-[#0f172a] border border-gray-700 shadow-xl rounded-3xl p-6 min-w-[400px] hover:scale-[1.03] transition-all duration-300">
          <h3 className="text-xl font-bold mb-4 text-pink-400">
            Let AI Run & Optimize Your Marketing
          </h3>

          <div className="w-full h-[260px] rounded-2xl overflow-hidden">
            <video
              src={previewVideo}
              autoPlay
              loop
              muted
              playsInline
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* CARD TEMPLATE */}
        {[
          { 
            title: "Boost Ecommerce Performance with Smarter Ads",
            color: "text-green-400",
            img: ag1
          },
          { 
            title: "High-Performing Creatives That Convert",
            color: "text-purple-400",
            img: ad3
          },
          { 
            title: "Optimize & Scale Your Meta Campaigns",
            color: "text-blue-400",
            img: meta
          },
          { 
            title: "Audit Your Marketing Assets in Seconds",
            color: "text-orange-400",
            img: audit1
          },
          { 
            title: "Design Creatives Your Customers Love",
            color: "text-teal-400",
            img: audit4
          },
        ].map((item, i) => (
          <div
            key={i}
            className="bg-[#0f172a] border border-gray-700 shadow-xl rounded-3xl p-6 min-w-[400px] hover:scale-[1.03] transition-all duration-300"
          >
            <h3 className={`text-xl font-bold mb-4 ${item.color}`}>
              {item.title}
            </h3>

            <div className="w-full h-[260px] rounded-2xl overflow-hidden bg-black">
              <img
                src={item.img}
                alt={item.title}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        ))}

       

      </div>
    </section>
  );
}
