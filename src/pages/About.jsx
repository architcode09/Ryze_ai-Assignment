export default function About() {
  return (
    <section className="bg-black text-white overflow-hidden">

      {/* HERO */}
      <div className="max-w-6xl mx-auto px-6 pt-28 pb-20 grid md:grid-cols-2 gap-14 items-center">
        <div>
          <p className="text-blue-400 uppercase tracking-widest text-sm mb-4">
            Our Story
          </p>

          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            We built the ads manager <br /> we always wanted
          </h1>

          <p className="mt-6 text-lg text-white/70">
            Ryze is AI that manages ads across ChatGPT, Google, and Meta —
            automatically, every single day.
          </p>
        </div>

        <img
          src="/aboutusimage/aboutus.png"
          alt="Ryze founders"
          
          className="image-hover rounded-2xl"
        />
      </div>

      {/* STORY SECTIONS */}
      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <img
          src="/aboutusimage/aboutus2.png"
          alt="Team collaboration"
          className="image-hover rounded-2xl"
        />

        <div>
          <h2 className="text-3xl font-bold mb-4">Why Ryze Exists</h2>
          <p className="text-white/70 leading-relaxed">
            We've run ads at Google, DTC brands, agencies, and startups.
            Late nights. Tight budgets. Impossible targets.
            <br /><br />
            Most ads lose money — not because marketers are bad,
            but because the work is too manual, too slow, too scattered.
          </p>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-6 py-20 grid md:grid-cols-2 gap-16 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Built by operators, not hype
          </h2>
          <p className="text-white/70 leading-relaxed">
            We moved to San Francisco, worked with the best agencies,
            and learned what actually moves the needle.
            <br /><br />
            Then we built AI to do the boring stuff —
            faster and better than any human can.
          </p>
        </div>

        <img
          src="/aboutusimage/aboutus3.png"
          alt="Ryze team"
         className="image-hover rounded-2xl"
        />
      </div>

      {/* FINAL IMAGE */}
<div className="max-w-6xl mx-auto px-6 pb-32">
  <div className="relative rounded-3xl overflow-hidden">

    {/* Image */}
    <img
      src="/aboutusimage/aboutus4.png"
      alt="Ryze culture"
      className="w-full h-[420px] object-cover"
    />

    {/* Overlay */}
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

    {/* Content */}
    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
      <p className="text-blue-400 uppercase tracking-widest text-sm mb-3">
        Built for real operators
      </p>

      <h3 className="text-3xl md:text-4xl font-bold leading-tight mb-4">
        Ads that make money. <br />
        The way it should’ve always worked.
      </h3>

      <p className="max-w-2xl text-white/70 text-lg">
        Not magic. Not buzzwords. Just systems that work every day —
        watching your campaigns, fixing what’s broken, and scaling what wins.
      </p>
    </div>

  </div>
</div>


    </section>
  );
}
