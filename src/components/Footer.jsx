import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="text-3xl font-bold mb-4">EverGreen</h3>
            <p className="text-gray-400 leading-relaxed">
              Your trusted partner in finding the perfect home and building your future
            </p>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="/" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Home
                </a>
              </li>
              <li>
                <a
                  href="/properties"
                  className="text-gray-400 hover:text-green-400 transition font-medium"
                >
                  Properties
                </a>
              </li>
              <li>
                <a href="/about" className="text-gray-400 hover:text-green-400 transition font-medium">
                  About Us
                </a>
              </li>
              <li>
                <a href="/contact" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Services</h4>
            <ul className="space-y-3">
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Buy Property
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Sell Property
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Rent Property
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                  Invest
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-lg mb-6">Contact Info</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <span className="text-green-400">📧</span>
                <a href="mailto:info@evergreen.com" className="text-gray-400 hover:text-green-400 transition font-medium">
                  info@evergreen.com
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">📞</span>
                <a href="tel:1800000000" className="text-gray-400 hover:text-green-400 transition font-medium">
                  1-800-000-0000
                </a>
              </li>
              <li className="flex items-center gap-2">
                <span className="text-green-400">📍</span>
                <span className="text-gray-400 font-medium">123 Main St, NY 10001</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm font-medium">
              © 2024 EverGreen. All rights reserved.
            </p>
            <div className="flex space-x-6">
              <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                Facebook
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                Twitter
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                Instagram
              </a>
              <a href="#" className="text-gray-400 hover:text-green-400 transition font-medium">
                LinkedIn
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
