import React from 'react';

const Navbar = () => {
  return (
    <nav className="bg-black text-white py-4 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="text-xl font-bold">
            <a href="/" className="hover:text-gray-300">Your Logo</a>
          </div>

          <div className="hidden md:flex space-x-8">
            <a href="/services" className="hover:text-gray-300">Services</a>
            <a href="/clients" className="hover:text-gray-300">Clients</a>
            <a href="/about" className="hover:text-gray-300">About Us</a>
            <a href="/contact" className="hover:text-gray-300">Contact</a>
            <a href="/works" className="hover:text-gray-300">Works</a>
          </div>

          <div className="md:hidden">
            <button className="focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16m-7 6h7"></path>
              </svg>
            </button>
          </div>
        </div>

        <div className="md:hidden hidden flex-col space-y-2 mt-4">
          <a href="/services" className="hover:text-gray-300">Services</a>
          <a href="/clients" className="hover:text-gray-300">Clients</a>
          <a href="/about" className="hover:text-gray-300">About Us</a>
          <a href="/contact" className="hover:text-gray-300">Contact</a>
          <a href="/works" className="hover:text-gray-300">Works</a>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;