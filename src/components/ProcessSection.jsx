export default function ProcessSection() {
  const steps = ["Discover", "Designing", "Development", "Testing", "Deployment", "Maintenance"];
  return (
    <section className="py-24 px-6 md:px-20 bg-white text-black">
      <span className="text-xs tracking-widest text-gray-400">OUR PROCESS</span>
      <h2 className="text-4xl font-bold my-6">The process we are working With</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
        {steps.map((step, i) => (
          <div key={i} className="border border-orange-100 p-8 shadow-md relative overflow-hidden group">
            <span className="text-2xl font-bold text-gray-200 block mb-4 group-hover:text-orange-400 transition-colors">0{i+1}</span>
            <h4 className="text-lg font-bold mb-2">{step}</h4>
            <p className="text-gray-500 text-sm">We aim to attain the greatest satisfaction.</p>
            <div className={`absolute bottom-0 left-0 h-1 w-full bg-gray-200 ${i === 0 || i === 5 ? 'bg-gradient-to-r from-orange-400 to-indigo-600' : ''}`}></div>
          </div>
        ))}
      </div>
    </section>
  );
}