import { Link } from "react-router-dom";
import { Menu, MenuButton, MenuItem, MenuItems } from "@headlessui/react";

const Header = () => {
  const cartItemCount = 0;

  return (
    <header className="bg-white shadow-md">
      <nav className="container mx-auto px-4 py-3 flex justify-between items-center">
        <Link to="/" className="text-2xl font-bold text-gray-800">
          اکسسوری استور
        </Link>
        <div className="hidden md:flex items-center space-s-8">
          <Link to="/jewelry" className="text-gray-600 hover:text-blue-500">
            زیورآلات ژوپینگ
          </Link>
          <Link to="/sunglasses" className="text-gray-600 hover:text-blue-500">
            عینک آفتابی
          </Link>
          <Link to="/watches" className="text-gray-600 hover:text-blue-500">
            ساعت
          </Link>
          <Link to="/perfumes" className="text-gray-600 hover:text-blue-500">
            ادکلن
          </Link>
          <Link to="/digital" className="text-gray-600 hover:text-blue-500">
            لوازم جانبی
          </Link>
          <Link to="/gadgets" className="text-gray-600 hover:text-blue-500">
            گجت ها
          </Link>
        </div>
      </nav>
    </header>
  );
};
export default Header;
