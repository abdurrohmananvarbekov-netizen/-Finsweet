export default function ServicesSection() {
  const services = [
    { title: "Technical support", img: "/images/Icon Div.png" },
    { title: "Testing Management", img: "/images/Icon Div (1).png" },
    { title: "Development", img: "/images/Icon Div (2).png" },
  ];

  return (
    <section className="bg-[#fff3e6] py-24 px-6 md:px-20 text-black">
      <div className="flex justify-between items-end mb-16">
        <div>
          <span className="text-xs tracking-widest text-gray-400">OUR SERVICES</span>
          <h2 className="text-4xl font-bold mt-4">We build software solutions</h2>
        </div>
        <button className="bg-indigo-600 text-white px-6 py-3 hidden md:block">Start a Project →</button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {services.map((s, i) => (
          <div key={i} className="bg-white p-8 shadow-sm hover:shadow-2xl transition-all">
            <img src={s.img} alt="" className="mb-6" />
            <h4 className="text-xl font-bold mb-4">{s.title}</h4>
            <p className="text-gray-500 text-sm mb-6">We aim to attain the greatest satisfaction for our clients.</p>
            <a href="#" className="text-indigo-600 font-bold text-sm">Read more →</a>
          </div>
        ))}
      </div>
    </section>
  );
}