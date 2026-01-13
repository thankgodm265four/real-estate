import React from 'react';
import { Bed, Bath, ArrowRight, MapPin } from 'lucide-react';

// Reusable Listing Card Component
const ListingCard = ({ image, title, price, address, bedrooms, bathrooms }) => {
    return (
        <div className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group">
            {/* Image with Overlay Tag */}
            <div className="relative h-64 overflow-hidden">
                <img
                    src={image}
                    alt={title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                {/* For Sale Tag */}
                <div className="absolute top-4 left-4">
                    <span className="bg-white/90 backdrop-blur-sm text-gray-800 text-xs font-semibold px-4 py-2 rounded-full shadow-md">
                        For Sale
                    </span>
                </div>
            </div>

            {/* Details Section */}
            <div className="p-6">
                {/* Amenities Row */}
                <div className="flex items-center gap-4 mb-3">
                    <div className="flex items-center gap-1.5 text-gray-600">
                        <Bed className="w-4 h-4" />
                        <span className="text-sm font-medium">{bedrooms} Bedrooms</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-gray-600">
                        <Bath className="w-4 h-4" />
                        <span className="text-sm font-medium">{bathrooms} Bathroom</span>
                    </div>
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">
                    {title}
                </h3>

                {/* Price */}
                <p className="text-2xl font-bold text-gray-900 mb-3">
                    ${price.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </p>

                {/* Address */}
                <div className="flex items-start gap-2 text-gray-500">
                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                    <p className="text-sm">{address}</p>
                </div>
            </div>
        </div>
    );
};

export default function PropertyListingGrid() {
    // Property data array with variation
    const properties = [
        {
            id: 1,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
            title: 'The Pinnacle at Highland Park',
            price: 3567998.00,
            address: '123 Maple Street, New York',
            bedrooms: 5,
            bathrooms: 2,
        },
        {
            id: 2,
            image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop',
            title: 'Modern Villa Retreat',
            price: 2490899.99,
            address: '789 Forest Lane, Denver CO',
            bedrooms: 4,
            bathrooms: 3,
        },
        {
            id: 3,
            image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=600&fit=crop',
            title: 'Luxury Estate Manor',
            price: 4567450.00,
            address: '123 Serenity Drive, Austin TX',
            bedrooms: 6,
            bathrooms: 4,
        },
        {
            id: 4,
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
            title: 'Contemporary Masterpiece',
            price: 3156788.00,
            address: '456 Oakwood Avenue, Seattle WA',
            bedrooms: 5,
            bathrooms: 3,
        },
        {
            id: 5,
            image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop',
            title: 'Craftsman Dream Home',
            price: 2840999.99,
            address: '321 Pine Ridge Road, Portland OR',
            bedrooms: 4,
            bathrooms: 2,
        },
        {
            id: 6,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
            title: 'Classic Colonial Residence',
            price: 4687450.00,
            address: '987 Elm Street, Boston MA',
            bedrooms: 5,
            bathrooms: 3,
        },
    ];

    return (
        <section className="bg-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
                    {/* Title and Subtitle */}
                    <div className="max-w-2xl">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-4">
                            Explore our premier houses
                        </h2>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            Each listing offers unique features, exceptional quality, and prime locations, ensuring an exclusive living experience.
                        </p>
                    </div>

                    {/* Button */}
                    <button className="flex items-center gap-2 bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 font-semibold text-sm md:text-base shadow-lg whitespace-nowrap">
                        See All Properties
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>

                {/* Listings Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
                    {properties.map((property) => (
                        <ListingCard key={property.id} {...property} />
                    ))}
                </div>
            </div>
        </section>
    );
}
