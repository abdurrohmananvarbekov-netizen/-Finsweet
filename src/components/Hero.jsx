export default function Hero() {
  return (
    <div className="flex flex-col md:flex-row items-center justify-between mt-16 gap-10">
      <div className="md:w-1/2 space-y-6">
        <h1 className="text-5xl font-bold leading-tight">
          Transform Your Idea <br /> Into Reality with Finsweet
        </h1>
        <p className="text-gray-400 max-w-md">
          The entire Finsweet team knows what's good with Webflow and you can too with 1 week and a good attitude.
        </p>
        <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 transition-all">
          Request Quote →
        </button>
      </div>
      <div className="md:w-1/2">
        <img src="../images./Header Image.png" alt="Team" className="w-full h-auto object-cover" />
      </div>
    </div>
  );
}