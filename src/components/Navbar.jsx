export default function Navbar() {
  const menuItems = ["Home", "Service", "Company", "Career", "Blog"];
  return (
    <nav className="flex justify-between items-center py-5">
      <div className="text-2xl font-bold italic tracking-tighter">{"{Finsweet"}</div>
      <ul className="hidden md:flex gap-8 items-center text-gray-300">
        {menuItems.map((item) => (
          <li key={item} className="cursor-pointer hover:text-white transition-colors">
            {item}
          </li>
        ))}
        <li className="text-orange-400 cursor-pointer font-medium">Contact us</li>
      </ul>
    </nav>
  );
}