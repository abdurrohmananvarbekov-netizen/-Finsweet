const StatItem = ({ num, label }) => (
  <div className="flex flex-col">
    <strong className="text-2xl font-bold">{num}</strong>
    <span className="text-gray-500 text-sm">{label}</span>
  </div>
);

export default function AboutSection() {
  return (
    <section className="bg-white py-20 px-4 md:px-20 text-black">
      <div className="flex flex-col md:flex-row justify-between mb-12">
        <div className="md:w-1/2">
          <span className="text-xs tracking-widest text-gray-400 uppercase">About Us</span>
          <h2 className="text-4xl font-bold mt-4 leading-snug">
            The company leads entire <br /> webdesign process from concept to delivery.
          </h2>
        </div>
        <div className="md:w-1/3 mt-6 md:mt-10">
          <h3 className="text-xl font-semibold mb-4 text-indigo-900">The Era Of Technology.</h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            Through True Rich Attended does no end it his mother since real had half every him case in packages...
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 my-12">
        <img src="/images/Image 1.png" className="w-full h-64 object-cover" />
        <img src="/images/Image 2.png" className="w-full h-64 object-cover" />
        <img src="/images/Image 3.png" className="w-full h-64 object-cover" />
      </div>
      <div className="flex flex-wrap items-center gap-12">
        <StatItem num="1560+" label="Project Delivered" />
        <StatItem num="100+" label="Professional" />
        <StatItem num="950+" label="Happy Client" />
        <StatItem num="10 yrs" label="Experience" />
        <a href="#" className="ml-auto text-indigo-600 font-bold">Read about us →</a>
      </div>
    </section>
  );
}