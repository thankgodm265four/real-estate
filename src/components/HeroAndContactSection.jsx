import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HeroAndContactSection() {
    return (
        <section>
            {/* Part 1: Hero Banner Section */}
            <div className="relative w-full h-[400px] md:h-[500px] overflow-hidden">
                {/* Background Image */}
                <div
                    className="absolute inset-0 bg-cover bg-center"
                    style={{
                        backgroundImage: 'url(https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&h=800&fit=crop)',
                    }}
                >
                    {/* Dark Overlay */}
                    <div className="absolute inset-0 bg-black/50"></div>
                </div>

                {/* Overlay Content */}
                <div className="relative z-10 h-full flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 text-center">
                    {/* Headline */}
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-4 max-w-3xl leading-tight">
                        Ready to Make Your Dream Property a Reality?
                    </h2>

                    {/* Subtitle */}
                    <p className="text-base md:text-lg text-white/90 mb-8 max-w-2xl">
                        Explore a curated selection of properties that align with your vision and goals.
                    </p>

                    {/* Button */}
                    <button className="flex items-center gap-2 bg-white text-gray-900 px-8 py-4 rounded-full hover:bg-gray-100 transition-all duration-300 font-semibold text-sm md:text-base shadow-lg">
                        Get Started
                        <ArrowRight className="w-5 h-5" />
                    </button>
                </div>
            </div>

            {/* Part 2: Contact/Footer Section */}
            <div className="bg-white py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left Column: Branding Message */}
                        <div>
                            <h3 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight">
                                Discover Nature's{' '}
                                <span className="text-green-600">Wonders</span>
                                <br />
                                with Expert{' '}
                                <span className="text-green-600">Guidance</span>
                            </h3>
                        </div>

                        {/* Right Column: Contact Details */}
                        <div className="md:text-right space-y-2">
                            <p className="text-gray-600 text-sm md:text-base">
                                12345, Gazipur, Dhaka, Road, Bangladesh.
                            </p>
                            <p className="text-gray-900 font-semibold text-base md:text-lg">
                                (+1)839-849-8483
                            </p>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
