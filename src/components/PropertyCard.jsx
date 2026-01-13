import React from 'react';

export default function PropertyCard({ property }) {
  return (
    <div className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute top-4 right-4 bg-black text-white px-4 py-2 rounded-full text-sm font-bold">
          ${(property.price / 1000000).toFixed(1)}M
        </div>
      </div>

      <div className="p-6">
        <h3 className="text-2xl font-bold text-gray-900 mb-2">{property.title}</h3>

        <p className="text-gray-600 text-sm mb-4 flex items-center">
          <svg
            className="w-4 h-4 mr-2 text-green-600"
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path d="M5.5 13a3.5 3.5 0 01-.369-6.98 4 4 0 117.753-1 4.5 4.5 0 11-4.814 6.981z" />
          </svg>
          {property.location}
        </p>

        <p className="text-gray-600 text-sm mb-4 line-clamp-2">
          {property.description}
        </p>

        <div className="grid grid-cols-3 gap-4 mb-6 py-4 border-t border-b border-gray-200">
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{property.beds}</div>
            <div className="text-xs text-gray-600 font-medium">Beds</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">{property.baths}</div>
            <div className="text-xs text-gray-600 font-medium">Baths</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-black">
              {(property.sqft / 1000).toFixed(1)}K
            </div>
            <div className="text-xs text-gray-600 font-medium">Sq Ft</div>
          </div>
        </div>

        <button className="w-full bg-black text-white py-3 rounded-lg hover:bg-gray-800 transition font-semibold">
          View Details
        </button>
      </div>
    </div>
  );
}
