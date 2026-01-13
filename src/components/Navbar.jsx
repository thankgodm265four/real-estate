import React, { useState } from 'react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeItem, setActiveItem] = useState('Home');

  const menuItems = [
    { name: 'Home', href: '/' },
    { name: 'About Us', href: '/about' },
    { name: 'Property List', href: '/properties' },
    { name: 'Contact Us', href: '/contact' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-transparent">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center">
            <a href="/" className="flex items-center">
              <span className="text-2xl font-bold text-white">EverGreen</span>
            </a>
          </div>

          {/* Desktop Menu - Centered Pill Container */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-8">
            <div className="bg-white/20 backdrop-blur-md rounded-full px-6 py-2 flex items-center gap-6 shadow-lg">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => setActiveItem(item.name)}
                  className={`
                    px-6 py-2 rounded-full transition-all duration-300 text-sm font-medium
                    ${activeItem === item.name
                      ? 'bg-white text-gray-900 font-bold shadow-md'
                      : 'text-white hover:text-gray-200'
                    }
                  `}
                >
                  {item.name}
                </a>
              ))}
            </div>
          </div>

          {/* Right Side - Language & Sign Up */}
          <div className="hidden lg:flex items-center gap-4">
            {/* Language Selector */}
            <div className="flex items-center gap-2 text-white hover:text-gray-200 cursor-pointer transition">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <span className="text-sm font-medium">Eng</span>
            </div>

            {/* Sign Up Button */}
            <a
              href="#"
              className="bg-[#9FE870] hover:bg-[#8DD65C] text-gray-900 px-6 py-2.5 rounded-full transition font-semibold text-sm shadow-lg"
            >
              Sign Up
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white hover:text-gray-200 p-2"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                {isOpen ? (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                ) : (
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isOpen && (
          <div className="lg:hidden bg-white/95 backdrop-blur-md rounded-2xl mt-2 p-4 shadow-xl">
            <div className="space-y-2">
              {menuItems.map((item) => (
                <a
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    setActiveItem(item.name);
                    setIsOpen(false);
                  }}
                  className={`
                    block px-4 py-3 rounded-full transition text-sm font-medium
                    ${activeItem === item.name
                      ? 'bg-gray-900 text-white font-bold'
                      : 'text-gray-700 hover:bg-gray-100'
                    }
                  `}
                >
                  {item.name}
                </a>
              ))}

              <div className="pt-2 border-t border-gray-200 mt-2">
                <a
                  href="#"
                  className="block w-full text-center bg-[#9FE870] hover:bg-[#8DD65C] text-gray-900 px-6 py-3 rounded-full font-semibold text-sm shadow-md"
                >
                  Sign Up
                </a>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}
