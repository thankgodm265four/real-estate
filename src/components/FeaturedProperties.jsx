import React from 'react';
import PropertyCard from './PropertyCard';

export default function FeaturedProperties({ properties }) {
  const featured = properties.slice(0, 6);

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-5xl font-bold text-gray-900 mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600">
            Discover our handpicked selection of premium properties waiting for you
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {featured.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-16">
          <a
            href="/properties"
            className="inline-block bg-black text-white px-10 py-4 rounded-full hover:bg-gray-800 transition font-semibold text-lg"
          >
            View All Properties
          </a>
        </div>
      </div>
    </section>
  );
}
