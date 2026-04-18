export default function Footer() {
  return (
    <footer className="bg-blue-900 pt-24 pb-10 px-6 md:px-20 text-white border-t">
      <div className="flex flex-col md:flex-row justify-between gap-10">
        <div className="md:w-1/3">
          <h2 className="text-4xl font-bold leading-tight mb-6">Let’s make something special</h2>
          <p className="text-lg mb-4">Let’s talk 🤙</p>
          <div className="text-sm space-y-2">
            <p>020 7993 2905</p>
            <p>hi@finsweet.com</p>
          </div>
        </div>
        <div className="flex gap-16">
          <div className="flex flex-col gap-4 text-sm">
            <strong className="mb-2">Home</strong>
            <a href="#">Service</a> <a href="#">Company</a> <a href="#">Blog</a>
          </div>
          <div className="flex flex-col gap-4 text-sm">
            <strong className="mb-2">Resources</strong>
            <a href="#">About Us</a> <a href="#">Testimonial</a>
          </div>
        </div>
      </div>
      <div className="mt-20 pt-8 border-t flex justify-between text-gray-400 text-sm">
        <span>© 2021 Finsweet</span>
        <div className="flex gap-4">Social links here</div>
      </div>
    </footer>
  );
}