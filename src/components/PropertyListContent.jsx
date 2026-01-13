import React, { useState } from 'react';
import { Search, SlidersHorizontal, Bed, Bath, MapPin, Heart } from 'lucide-react';

export default function PropertyListContent() {
    const [searchQuery, setSearchQuery] = useState('');
    const [selectedType, setSelectedType] = useState('All');
    const [priceRange, setPriceRange] = useState('All');

    const propertyTypes = ['All', 'House', 'Apartment', 'Villa', 'Commercial'];
    const priceRanges = ['All', 'Under $500K', '$500K - $1M', '$1M - $2M', 'Over $2M'];

    const properties = [
        {
            id: 1,
            title: 'Luxury Villa with Ocean View',
            price: 2890000,
            address: '456 Sunset Boulevard, Malibu CA',
            bedrooms: 6,
            bathrooms: 5,
            image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&h=600&fit=crop',
            type: 'Villa',
            featured: true,
        },
        {
            id: 2,
            title: 'Modern Downtown Apartment',
            price: 675000,
            address: '123 Park Avenue, New York NY',
            bedrooms: 3,
            bathrooms: 2,
            image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&h=600&fit=crop',
            type: 'Apartment',
            featured: false,
        },
        {
            id: 3,
            title: 'Charming Family Home',
            price: 1250000,
            address: '789 Maple Street, Austin TX',
            bedrooms: 5,
            bathrooms: 3,
            image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop',
            type: 'House',
            featured: true,
        },
        {
            id: 4,
            title: 'Contemporary Townhouse',
            price: 890000,
            address: '321 Oak Drive, Seattle WA',
            bedrooms: 4,
            bathrooms: 3,
            image: 'https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=800&h=600&fit=crop',
            type: 'House',
            featured: false,
        },
        {
            id: 5,
            title: 'Penthouse Suite',
            price: 3200000,
            address: '555 Skyline Tower, Miami FL',
            bedrooms: 4,
            bathrooms: 4,
            image: 'https://images.unsplash.com/photo-1605276374104-dee2a0ed3cd6?w=800&h=600&fit=crop',
            type: 'Apartment',
            featured: true,
        },
        {
            id: 6,
            title: 'Suburban Dream House',
            price: 725000,
            address: '678 Elm Street, Portland OR',
            bedrooms: 4,
            bathrooms: 2,
            image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop',
            type: 'House',
            featured: false,
        },
        {
            id: 7,
            title: 'Waterfront Estate',
            price: 4500000,
            address: '999 Beach Road, San Diego CA',
            bedrooms: 7,
            bathrooms: 6,
            image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=800&h=600&fit=crop',
            type: 'Villa',
            featured: true,
        },
        {
            id: 8,
            title: 'Urban Loft',
            price: 550000,
            address: '234 Industrial Way, Chicago IL',
            bedrooms: 2,
            bathrooms: 2,
            image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=800&h=600&fit=crop',
            type: 'Apartment',
            featured: false,
        },
        {
            id: 9,
            title: 'Mountain Retreat',
            price: 1875000,
            address: '777 Alpine Drive, Aspen CO',
            bedrooms: 5,
            bathrooms: 4,
            image: 'https://images.unsplash.com/photo-1580587771525-78b9dba3b914?w=800&h=600&fit=crop',
            type: 'Villa',
            featured: false,
        },
    ];

    return (
        <div className="bg-white py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Search and Filter Bar */}
                <div className="bg-gray-50 rounded-2xl p-6 mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        {/* Search */}
                        <div className="md:col-span-2">
                            <div className="relative">
                                <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                                <input
                                    type="text"
                                    placeholder="Search properties..."
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                    className="w-full pl-12 pr-4 py-3 border-0 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500"
                                />
                            </div>
                        </div>

                        {/* Property Type Filter */}
                        <select
                            value={selectedType}
                            onChange={(e) => setSelectedType(e.target.value)}
                            className="px-4 py-3 border-0 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
                        >
                            {propertyTypes.map((type) => (
                                <option key={type} value={type}>
                                    {type}
                                </option>
                            ))}
                        </select>

                        {/* Price Range Filter */}
                        <select
                            value={priceRange}
                            onChange={(e) => setPriceRange(e.target.value)}
                            className="px-4 py-3 border-0 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-green-500 cursor-pointer"
                        >
                            {priceRanges.map((range) => (
                                <option key={range} value={range}>
                                    {range}
                                </option>
                            ))}
                        </select>
                    </div>

                    {/* Filter Summary */}
                    <div className="mt-4 flex items-center gap-2 text-sm text-gray-600">
                        <SlidersHorizontal className="w-4 h-4" />
                        <span>Showing {properties.length} properties</span>
                    </div>
                </div>

                {/* Property Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {properties.map((property) => (
                        <div
                            key={property.id}
                            className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group"
                        >
                            {/* Image */}
                            <div className="relative h-64 overflow-hidden">
                                <img
                                    src={property.image}
                                    alt={property.title}
                                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                                />
                                {/* Featured Badge */}
                                {property.featured && (
                                    <div className="absolute top-4 left-4">
                                        <span className="bg-green-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                                            Featured
                                        </span>
                                    </div>
                                )}
                                {/* Favorite Button */}
                                <button className="absolute top-4 right-4 w-10 h-10 bg-white rounded-full flex items-center justify-center hover:bg-gray-100 transition-colors">
                                    <Heart className="w-5 h-5 text-gray-600" />
                                </button>
                            </div>

                            {/* Content */}
                            <div className="p-6">
                                {/* Title */}
                                <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-green-600 transition-colors">
                                    {property.title}
                                </h3>

                                {/* Address */}
                                <div className="flex items-start gap-2 text-gray-500 mb-4">
                                    <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                                    <p className="text-sm">{property.address}</p>
                                </div>

                                {/* Amenities */}
                                <div className="flex items-center gap-4 mb-4 text-gray-600">
                                    <div className="flex items-center gap-1.5">
                                        <Bed className="w-4 h-4" />
                                        <span className="text-sm">{property.bedrooms} Beds</span>
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        <Bath className="w-4 h-4" />
                                        <span className="text-sm">{property.bathrooms} Baths</span>
                                    </div>
                                </div>

                                {/* Price */}
                                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                                    <p className="text-2xl font-bold text-gray-900">
                                        ${(property.price / 1000).toFixed(0)}K
                                    </p>
                                    <button className="px-4 py-2 bg-black text-white rounded-full hover:bg-gray-800 transition-colors text-sm font-medium">
                                        View Details
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Load More Button */}
                <div className="text-center mt-12">
                    <button className="px-8 py-4 border-2 border-gray-300 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-all duration-300 font-semibold text-gray-700">
                        Load More Properties
                    </button>
                </div>
            </div>
        </div>
    );
}
