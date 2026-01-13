import React, { useState } from 'react';

export default function PropertyShowcase({ properties }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const featured = properties.slice(0, 6);
  const mainProperty = featured[currentIndex];
  const otherProperties = featured.filter((_, idx) => idx !== currentIndex);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % featured.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + featured.length) % featured.length);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="mb-16">
          <h2 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight mb-4">
            Your primary home might <br />
            begin to feel left out.
          </h2>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Side - Main Property Image */}
          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-2xl h-96 lg:h-full min-h-96">
              <img
                src={mainProperty.image}
                alt={mainProperty.title}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Property Thumbnail Navigation */}
            <div className="flex gap-3 mt-6 justify-center lg:justify-start">
              {featured.slice(0, 3).map((prop, idx) => (
                <button
                  key={prop.id}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-16 h-16 rounded-full overflow-hidden border-4 transition-all ${
                    idx === currentIndex
                      ? 'border-black scale-110'
                      : 'border-gray-300 hover:border-gray-400'
                  }`}
                >
                  <img
                    src={prop.image}
                    alt={prop.title}
                    className="w-full h-full object-cover"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Right Side - Property Details */}
          <div className="space-y-8">
            {/* Top Info Card */}
            <div className="bg-green-50 rounded-2xl p-6 flex items-center gap-4">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                <img
                  src={mainProperty.image}
                  alt="feature"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex-grow">
                <p className="text-gray-700 text-sm font-medium">
                  Each listing offers unique features, exceptional quality, and prime locations
                </p>
              </div>
              <button className="text-black text-2xl flex-shrink-0">▶</button>
            </div>

            {/* Main Content */}
            <div>
              <h3 className="text-4xl font-bold text-gray-900 mb-4">
                {mainProperty.title}
              </h3>
              <p className="text-gray-600 text-lg mb-6">
                {mainProperty.description}
              </p>

              {/* Property Stats */}
              <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200 mb-6">
                <div>
                  <div className="text-2xl font-bold text-black">{mainProperty.beds}</div>
                  <div className="text-sm text-gray-600">Beds</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black">{mainProperty.baths}</div>
                  <div className="text-sm text-gray-600">Baths</div>
                </div>
                <div>
                  <div className="text-2xl font-bold text-black">
                    {(mainProperty.sqft / 1000).toFixed(1)}K
                  </div>
                  <div className="text-sm text-gray-600">Sq Ft</div>
                </div>
              </div>

              {/* Price and CTA */}
              <div className="flex items-center justify-between mb-8">
                <div>
                  <div className="text-sm text-gray-600">Pricing Start at</div>
                  <div className="text-4xl font-bold text-black">
                    ${(mainProperty.price / 1000).toFixed(0)}K
                  </div>
                </div>
              </div>

              {/* Details Link */}
              <a
                href="/properties"
                className="inline-block text-gray-600 hover:text-black transition font-medium mb-8"
              >
                Details →
              </a>

              {/* CTA Button */}
              <button className="w-full bg-black text-white py-4 rounded-full hover:bg-gray-800 transition font-semibold text-lg flex items-center justify-center gap-2">
                Explore Properties →
              </button>
            </div>
          </div>
        </div>

        {/* Other Properties Grid - Below Main Content */}
        <div className="mt-20 grid grid-cols-1 md:grid-cols-2 gap-8">
          {otherProperties.map((property) => (
            <div
              key={property.id}
              onClick={() => setCurrentIndex(featured.indexOf(property))}
              className="cursor-pointer group"
            >
              <div className="rounded-2xl overflow-hidden mb-4 h-64 relative">
                <img
                  src={property.image}
                  alt={property.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                />
              </div>
              <h4 className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition">
                {property.title}
              </h4>
              <p className="text-gray-600 text-sm mt-2">${(property.price / 1000).toFixed(0)}K</p>
            </div>
          ))}
        </div>

        {/* Navigation Arrows */}
        <div className="flex justify-center gap-4 mt-12">
          <button
            onClick={handlePrev}
            className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black transition"
          >
            ←
          </button>
          <button
            onClick={handleNext}
            className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:border-black transition"
          >
            →
          </button>
        </div>
      </div>
    </section>
  );
}
