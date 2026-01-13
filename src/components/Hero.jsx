import React, { useState } from 'react';

export default function Hero() {
  const [filters, setFilters] = useState({
    type: '',
    price: '',
    location: '',
    rooms: '',
  });

  const [selectedTypes, setSelectedTypes] = useState([]);

  const propertyTypes = ['House', 'Apartment', 'Residential'];

  const togglePropertyType = (type) => {
    setSelectedTypes((prev) =>
      prev.includes(type) ? prev.filter((t) => t !== type) : [...prev, type]
    );
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Handle search logic here
    console.log('Search filters:', filters, selectedTypes);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            'url(/hero-bg.png)',
        }}
      >
        {/* Gradient Overlay for text visibility */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/40 via-black/20 to-black/30"></div>
      </div>

      {/* Scrolling Text on Right Side */}
      <div className="absolute right-8 top-1/2 -translate-y-1/2 overflow-hidden h-48 w-64 opacity-80">
        <div className="animate-scroll-vertical">
          <p className="text-white text-xs font-light leading-relaxed">
            Own Your World. One Property at a Time. Own Your World. One Property at a Time. Own Your World. One Property at a Time. Own Your World. One Property at a Time.
          </p>
        </div>
      </div>

      {/* Content */}
      <div className="relative z-10 h-full flex flex-col justify-center pt-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto w-full">
          {/* Property Type Filter Pills - Centered */}
          <div className="mb-10 flex justify-start gap-3 flex-wrap">
            {propertyTypes.map((type) => (
              <button
                key={type}
                onClick={() => togglePropertyType(type)}
                className="bg-white/90 backdrop-blur-sm text-gray-800 px-6 py-2.5 rounded-full hover:bg-white hover:shadow-md transition-all duration-300 font-medium text-sm shadow-sm"
              >
                {type}
              </button>
            ))}
          </div>

          {/* Main Heading - Lighter Font Weight */}
          <h1 className="text-5xl md:text-6xl lg:text-7xl font-light text-white mb-6 leading-tight max-w-3xl tracking-tight">
            Build Your Future, One Property at a Time.
          </h1>

          {/* Search Section */}
          <div className="bg-white rounded-3xl shadow-2xl p-6 md:p-8 max-w-5xl mt-16">
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-6">
              Find the best place
            </h2>

            <form onSubmit={handleSearch} className="space-y-6">
              {/* Search Inputs Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6">
                {/* Looking For */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Looking for
                  </label>
                  <input
                    type="text"
                    placeholder="Enter type"
                    value={filters.type}
                    onChange={(e) =>
                      setFilters({ ...filters, type: e.target.value })
                    }
                    className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-100 text-gray-700 placeholder-gray-400"
                  />
                </div>

                {/* Price */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Price
                  </label>
                  <select
                    value={filters.price}
                    onChange={(e) =>
                      setFilters({ ...filters, price: e.target.value })
                    }
                    className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-100 text-gray-700 appearance-none cursor-pointer"
                  >
                    <option value="">Price</option>
                    <option value="0-300000">$0 - $300K</option>
                    <option value="300000-600000">$300K - $600K</option>
                    <option value="600000-1000000">$600K - $1M</option>
                    <option value="1000000+">$1M+</option>
                  </select>
                </div>

                {/* Location */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Locations
                  </label>
                  <select
                    value={filters.location}
                    onChange={(e) =>
                      setFilters({ ...filters, location: e.target.value })
                    }
                    className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-100 text-gray-700 appearance-none cursor-pointer"
                  >
                    <option value="">Location</option>
                    <option value="New York">New York</option>
                    <option value="Los Angeles">Los Angeles</option>
                    <option value="Miami">Miami</option>
                    <option value="Chicago">Chicago</option>
                  </select>
                </div>

                {/* Number of Rooms */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Number of rooms
                  </label>
                  <select
                    value={filters.rooms}
                    onChange={(e) =>
                      setFilters({ ...filters, rooms: e.target.value })
                    }
                    className="w-full px-4 py-3 border-0 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-400 bg-gray-100 text-gray-700 appearance-none cursor-pointer"
                  >
                    <option value="">2 Bed rooms</option>
                    <option value="1">1 Bedroom</option>
                    <option value="2">2 Bedrooms</option>
                    <option value="3">3 Bedrooms</option>
                    <option value="4">4+ Bedrooms</option>
                  </select>
                </div>
              </div>

              {/* Filter Tags and Search Button */}
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 pt-2">
                <div className="flex gap-2 flex-wrap items-center">
                  <span className="text-gray-700 font-medium text-sm">Filter:</span>
                  {['City', 'House', 'Residential', 'Apartment'].map((filter) => (
                    <button
                      key={filter}
                      type="button"
                      className="px-4 py-2 border-0 bg-gray-100 rounded-full text-sm text-gray-700 hover:bg-gray-200 transition-all duration-300 font-medium"
                    >
                      {filter}
                    </button>
                  ))}
                </div>

                <button
                  type="submit"
                  className="bg-black text-white px-8 py-3.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-semibold text-sm shadow-lg whitespace-nowrap"
                >
                  Search Properties
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* CSS for scrolling animation */}
      <style jsx>{`
        @keyframes scroll-vertical {
          0% {
            transform: translateY(0);
          }
          100% {
            transform: translateY(-50%);
          }
        }
        .animate-scroll-vertical {
          animation: scroll-vertical 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
