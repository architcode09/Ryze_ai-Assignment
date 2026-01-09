import Marquee from "react-fast-marquee";

// Logos
import meta from "../../assets/showcase/meta.avif";
import shopify from "../../assets/showcase/shopify_logo_1.png";
import ga4 from "../../assets/showcase/ga4.png";
import xLogo from "../../assets/showcase/X-Logo1.avif";
import g2 from "../../assets/showcase/g2-logo.png";

export default function Integrations() {

  const platforms = [
    { name: "Meta", status: "Connected", logo: meta },
    { name: "Shopify", status: "Connect", logo: shopify },
    { name: "GA4", status: "Connect", logo: ga4 },
    { name: "Amazon", status: "Connect", logo: xLogo },
    { name: "Google Ads", status: "Connected", logo: g2 },
  ];

  return (
    <section className="py-20 px-6 md:px-12 text-center">

      <h2 className="text-4xl font-bold mb-4">
        Seamless Integrations with Top Platforms
      </h2>

      <p className="text-gray-400 mb-10 max-w-2xl mx-auto">
        Ryze connects with your ad platforms, analytics tools and ecommerce stack 
        so it can monitor, optimize and scale your marketing automatically.
      </p>

      <div className="bg-black border border-gray-700 rounded-3xl py-6 px-4 shadow-lg">
        <Marquee speed={200} pauseOnHover gradient={false}>
          
          {platforms.map((p, i) => (
            <div
              key={i}
              className="flex flex-col items-center mx-12"
            >
              <img src={p.logo} className="h-16 mb-2" />

              <p className="text-lg font-semibold">{p.name}</p>

              <span
                className={`mt-1 px-4 py-1 rounded-full text-sm font-semibold ${
                  p.status === "Connected"
                    ? "bg-green-600/20 text-green-400 border border-green-500/40"
                    : "bg-yellow-600/20 text-yellow-400 border border-yellow-500/40"
                }`}
              >
                {p.status}
              </span>
            </div>
          ))}

        </Marquee>
      </div>

    </section>
  );
}
