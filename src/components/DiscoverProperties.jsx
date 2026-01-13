import React from 'react';
import { ArrowRight, Home } from 'lucide-react';

export default function DiscoverProperties() {
    const stats = [
        { value: '100%', label: 'Satisfactions Clients' },
        { value: '500+', label: 'Property sells' },
        { value: '150+', label: 'Countries & Cities' },
        { value: '2,00+', label: 'Positive reviews' },
    ];

    return (
        <section className="bg-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Statistics Section */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center md:text-left">
                            <div className="flex items-center justify-center md:justify-start gap-4">
                                <h3 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900">
                                    {stat.value}
                                </h3>
                                {index < stats.length - 1 && (
                                    <div className="hidden md:block w-px h-16 bg-gray-200"></div>
                                )}
                            </div>
                            <p className="text-sm md:text-base text-gray-500 mt-2">
                                {stat.label}
                            </p>
                        </div>
                    ))}
                </div>

                {/* Map and Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 bg-gray-50 rounded-3xl overflow-hidden">
                    {/* Left: Map Section */}
                    <div className="relative h-[400px] lg:h-[500px]">
                        <img
                            src="/map-view.png"
                            alt="Property Location Map"
                            className="w-full h-full object-cover"
                        />

                        {/* Map Marker Overlay */}
                        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                            <div className="relative">
                                {/* Location Pin */}
                                <div className="bg-red-500 rounded-full p-4 shadow-lg">
                                    <Home className="w-6 h-6 text-white" />
                                </div>

                                {/* Property Label */}
                                <div className="absolute -bottom-12 left-1/2 transform -translate-x-1/2 whitespace-nowrap">
                                    <div className="bg-green-400 text-white px-4 py-2 rounded-full text-sm font-medium shadow-lg">
                                        Dream Home 🏡
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Additional Map Markers */}
                        <div className="absolute top-1/4 left-1/4">
                            <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-md"></div>
                        </div>
                        <div className="absolute top-2/3 right-1/3">
                            <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-md"></div>
                        </div>
                        <div className="absolute bottom-1/4 left-2/3">
                            <div className="w-3 h-3 bg-green-500 rounded-full border-2 border-white shadow-md"></div>
                        </div>
                    </div>

                    {/* Right: Content Section */}
                    <div className="flex flex-col justify-center p-8 lg:p-12">
                        <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 mb-6 leading-tight">
                            Discover Properties with the Best Value
                        </h2>

                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-8">
                            From minimalist interiors to compact solutions, small spaces inspire big ideas, proving that you don't need much room.
                        </p>

                        <button className="flex items-center justify-center gap-2 bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 font-semibold text-sm md:text-base shadow-lg self-start">
                            Find Nearest Properties
                            <ArrowRight className="w-5 h-5" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
