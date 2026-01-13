import React from 'react';
import { Play, ArrowRight, ArrowLeft, ChevronRight } from 'lucide-react';

export default function LuxuryShowcase() {
    return (
        <section className="bg-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between mb-12 gap-8">
                    {/* Left: Main Heading */}
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-semibold text-gray-900 max-w-xl leading-tight">
                        Your primary home might begin to feel left out.
                    </h2>

                    {/* Right: Video Thumbnail + Text */}
                    <div className="flex items-center gap-4">
                        {/* Video Thumbnail */}
                        <div className="relative flex-shrink-0">
                            <div className="w-32 h-20 rounded-full overflow-hidden bg-gray-200">
                                <img
                                    src="/video-thumbnail.png"
                                    alt="Property Tour"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            {/* Play Button Overlay */}
                            <button className="absolute inset-0 flex items-center justify-center">
                                <div className="bg-white/90 backdrop-blur-sm rounded-full p-3 shadow-lg hover:bg-white transition-all duration-300">
                                    <Play className="w-5 h-5 text-gray-900 fill-gray-900" />
                                </div>
                            </button>
                        </div>

                        {/* Description Text */}
                        <p className="text-sm text-gray-600 max-w-xs leading-relaxed">
                            Each listing offers unique features, exceptional quality, and prime locations
                        </p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-12">
                    {/* Left Column: Large Feature Image */}
                    <div className="relative h-[500px] lg:h-[600px]">
                        <img
                            src="/luxury-glass-home.png"
                            alt="Modern Luxury Glass Home"
                            className="w-full h-full object-cover rounded-[2.5rem]"
                        />

                        {/* Floating Avatar Overlay */}
                        <div className="absolute bottom-6 right-6 bg-white rounded-full p-2 shadow-xl">
                            <div className="flex items-center gap-1">
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop"
                                        alt="Interior 1"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=100&h=100&fit=crop"
                                        alt="Interior 2"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-white">
                                    <img
                                        src="https://images.unsplash.com/photo-1600047509358-9dc75507daeb?w=100&h=100&fit=crop"
                                        alt="Interior 3"
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Right Column: Sub-grid */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {/* Sub-column 1: Text Block */}
                        <div className="flex flex-col justify-center p-8 bg-gray-50 rounded-3xl">
                            <h3 className="text-2xl font-semibold text-gray-900 mb-4 leading-tight">
                                Big things can happen in small spaces.
                            </h3>
                            <p className="text-gray-500 text-sm leading-relaxed mb-6">
                                With thoughtful design and smart organization, you can maximize every inch, making room for creativity
                            </p>
                            <button className="self-start px-6 py-2.5 border-2 border-gray-300 rounded-full text-sm font-medium text-gray-700 hover:border-gray-400 hover:bg-gray-100 transition-all duration-300">
                                Details
                            </button>
                        </div>

                        {/* Sub-column 2: Listing Card */}
                        <div className="flex flex-col">
                            <div className="relative aspect-square rounded-2xl overflow-hidden mb-4">
                                <img
                                    src="/modern-wooden-house.png"
                                    alt="Modern Wooden House with Pool"
                                    className="w-full h-full object-cover"
                                />
                            </div>

                            <p className="text-lg font-medium text-gray-900 mb-4">
                                Pricing Start at $256K
                            </p>

                            <button className="flex items-center justify-center gap-2 bg-black text-white px-6 py-3.5 rounded-full hover:bg-gray-800 transition-all duration-300 font-medium text-sm">
                                Explore Properties
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>

                {/* Footer Section */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6 pt-8 border-t border-gray-200">
                    {/* Left: Description */}
                    <p className="text-sm text-gray-500 max-w-2xl leading-relaxed">
                        Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace
                    </p>

                    {/* Right: Navigation Buttons */}
                    <div className="flex items-center gap-3">
                        <button className="p-3 border-2 border-gray-300 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
                            <ArrowLeft className="w-5 h-5 text-gray-700" />
                        </button>
                        <button className="p-3 border-2 border-gray-300 rounded-full hover:border-gray-400 hover:bg-gray-50 transition-all duration-300">
                            <ChevronRight className="w-5 h-5 text-gray-700" />
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
