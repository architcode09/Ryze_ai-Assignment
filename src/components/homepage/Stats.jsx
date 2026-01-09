export default function Stats() {
  return (
    <section className="py-16 px-8 grid md:grid-cols-2 gap-6 text-center">
      
      <div className="stat bg-base-200 border border-gray-700 rounded-lg">
        <div className="stat-title text-gray-400">Average ROAS</div>
        <div className="stat-value text-green-400">3.1x</div>
      </div>

      <div className="stat bg-base-200 border border-gray-700 rounded-lg">
        <div className="stat-title text-gray-400">Average CPA</div>
        <div className="stat-value text-yellow-400">$23.4</div>
      </div>

    </section>
  );
}
