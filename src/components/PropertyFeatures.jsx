import React, { useState } from 'react';

export default function PropertyFeatures() {
    const [currentSlide, setCurrentSlide] = useState(0);

    const features = [
        {
            mainImage: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&h=600&fit=crop&q=80',
            thumbnails: [
                'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=100&h=100&fit=crop&q=80',
                'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=100&h=100&fit=crop&q=80',
                'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=100&h=100&fit=crop&q=80',
            ],
            rightImage: 'https://images.unsplash.com/photo-1600607687644-c7171b42498f?w=600&h=400&fit=crop&q=80',
            price: '$256K',
        },
        {
            mainImage: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&h=600&fit=crop&q=80',
            thumbnails: [
                'https://images.unsplash.com/photo-1600585154526-990dced4db0d?w=100&h=100&fit=crop&q=80',
                'https://images.unsplash.com/photo-1600573472550-8090b5e0745e?w=100&h=100&fit=crop&q=80',
                'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=100&h=100&fit=crop&q=80',
            ],
            rightImage: 'https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=600&h=400&fit=crop&q=80',
            price: '$320K',
        },
    ];

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % features.length);
    };

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + features.length) % features.length);
    };

    return (
        <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gray-50">
            <div className="max-w-7xl mx-auto">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center mb-12 gap-6">
                    <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 max-w-2xl leading-tight">
                        Your primary home might begin to feel left out.
                    </h2>

                    {/* Video Thumbnail */}
                    <div className="flex items-center gap-4 bg-white rounded-2xl p-4 shadow-sm">
                        <div className="relative w-24 h-16 rounded-xl overflow-hidden flex-shrink-0">
                            <img
                                src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=200&h=150&fit=crop&q=80"
                                alt="Video thumbnail"
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 flex items-center justify-center bg-black bg-opacity-30">
                                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                                    <svg className="w-4 h-4 text-gray-900 ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8 5v14l11-7z" />
                                    </svg>
                                </div>
                            </div>
                        </div>
                        <p className="text-sm text-gray-600 max-w-xs">
                            Each listing offers unique features, exceptional quality, and prime locations
                        </p>
                    </div>
                </div>

                {/* Main Content Grid */}
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
                    {/* Left - Large Property Image */}
                    <div className="lg:col-span-5">
                        <div className="relative rounded-3xl overflow-hidden shadow-xl h-[400px] lg:h-[500px]">
                            <img
                                src={features[currentSlide].mainImage}
                                alt="Featured property"
                                className="w-full h-full object-cover"
                            />

                            {/* Thumbnail Navigation */}
                            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-3">
                                {features[currentSlide].thumbnails.map((thumb, idx) => (
                                    <div
                                        key={idx}
                                        className="w-14 h-14 rounded-full overflow-hidden border-3 border-white shadow-lg cursor-pointer hover:scale-110 transition"
                                    >
                                        <img src={thumb} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Center - Text Content */}
                    <div className="lg:col-span-3 flex flex-col justify-center">
                        <div className="bg-white rounded-3xl p-8 shadow-sm text-center">
                            <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6 leading-tight">
                                Big things can happen in small spaces.
                            </h3>
                            <p className="text-gray-600 text-sm leading-relaxed mb-6">
                                With thoughtful design and smart organization, you can maximize every inch, making room for creativity
                            </p>
                            <button className="text-gray-900 font-semibold text-sm hover:text-gray-600 transition">
                                Details
                            </button>
                        </div>
                    </div>

                    {/* Right - Property Card */}
                    <div className="lg:col-span-4">
                        <div className="bg-white rounded-3xl overflow-hidden shadow-xl h-full flex flex-col">
                            <div className="h-64 overflow-hidden">
                                <img
                                    src={features[currentSlide].rightImage}
                                    alt="Property showcase"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="p-8 flex-1 flex flex-col justify-between">
                                <div>
                                    <p className="text-2xl font-bold text-gray-900 mb-6">
                                        Pricing Start at {features[currentSlide].price}
                                    </p>
                                </div>
                                <button className="bg-black text-white px-6 py-3 rounded-full hover:bg-gray-800 transition font-semibold text-sm flex items-center justify-center gap-2 w-full">
                                    Explore Properties
                                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="mt-12 flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
                    <p className="text-gray-600 text-sm max-w-2xl">
                        Whether it's creating a cozy corner for relaxation or transforming a small area into a workspace
                    </p>

                    {/* Navigation Arrows */}
                    <div className="flex gap-3">
                        <button
                            onClick={prevSlide}
                            className="w-12 h-12 rounded-full border-2 border-gray-300 flex items-center justify-center hover:bg-gray-100 transition"
                            aria-label="Previous"
                        >
                            <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                            </svg>
                        </button>
                        <button
                            onClick={nextSlide}
                            className="w-12 h-12 rounded-full border-2 border-gray-900 bg-gray-900 flex items-center justify-center hover:bg-gray-800 transition"
                            aria-label="Next"
                        >
                            <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>
        </section>
    );
}
