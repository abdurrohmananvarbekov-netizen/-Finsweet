export default function ExpertiseSection() {
  return (
    <section className="bg-[#f4faff] py-24 px-6 md:px-20 text-black">
      <div className="flex flex-col md:flex-row gap-20">
        <div className="md:w-1/2">
          <span className="text-xs tracking-widest text-gray-400 uppercase">OUR EXPERTISE</span>
          <h2 className="text-4xl font-bold my-6 leading-tight">
            We want to get local identification in every corner of the world
          </h2>
          <p className="text-gray-500 text-sm leading-relaxed max-w-md">
            Through True Rich Attended does no end it his mother since real had half every him case in packages...
          </p>
        </div>
        <div className="md:w-1/2 relative">
          <div className="bg-white p-6 mb-6 border-l-4 border-indigo-600 shadow-xl">
            <h4 className="text-lg font-bold mb-2">On Time Delivery</h4>
            <p className="text-gray-500 text-sm">Through True Rich Attended does no end it his mother.</p>
          </div>
          <div className="bg-white p-6 mb-6 border-l-4 border-transparent shadow-md hover:border-indigo-600 transition-all">
            <h4 className="text-lg font-bold mb-2">Best Quality</h4>
            <p className="text-gray-500 text-sm">Through True Rich Attended does no end it his mother.</p>
          </div>
          <div className="absolute -bottom-3 left-0 w-32 h-1 bg-gradient-to-r from-orange-500 to-indigo-600"></div>
        </div>
      </div>
    </section>
  );
}