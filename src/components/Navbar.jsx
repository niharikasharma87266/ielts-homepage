import { useState } from "react";
import { Menu, X } from "lucide-react"; // hamburger & close icon

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="flex justify-between items-center p-4 bg-white shadow-md relative">
      {/* Logo */}
      <h1 className="text-2xl font-bold text-indigo-600">IELTS Institute</h1>

      {/* Desktop Menu */}
      <ul className="hidden md:flex gap-6 text-gray-700 font-medium">
        <li>
          <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
            Home
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
            About
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
            Courses
          </a>
        </li>
        <li>
          <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
            Contact
          </a>
        </li>
      </ul>

      {/* Mobile Menu Button */}
      <button
        className="md:hidden text-gray-700"
        onClick={() => setIsOpen(!isOpen)}
      >
        {isOpen ? <X size={28} /> : <Menu size={28} />}
      </button>

      {/* Mobile Menu (Dropdown) */}
      {isOpen && (
        <ul className="absolute top-16 left-0 w-full bg-white shadow-md flex flex-col gap-4 p-4 text-gray-700 font-medium md:hidden">
          <li>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
              Home
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
              About
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
              Courses
            </a>
          </li>
          <li>
            <a href="#" className="hover:text-indigo-600 transition-colors duration-300">
              Contact
            </a>
          </li>
        </ul>
      )}
    </nav>
  );
}
