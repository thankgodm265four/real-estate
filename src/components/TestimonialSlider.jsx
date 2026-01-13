import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';

export default function TestimonialSlider() {
    const [activeIndex, setActiveIndex] = useState(0);

    // Testimonial data
    const testimonials = [
        {
            id: 1,
            quote: "Working with this team was a pleasure. They understood our vision and helped us find a property that exceeded our expectations. We couldn't have done it without them!",
            name: 'Sajibur Rahman',
            title: 'UI UX Designer',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=500&fit=crop',
        },
        {
            id: 2,
            quote: "Outstanding service from start to finish! The team was professional, responsive, and truly cared about finding us the perfect home. Highly recommend their expertise.",
            name: 'Sarah Johnson',
            title: 'Marketing Director',
            image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400&h=500&fit=crop',
        },
        {
            id: 3,
            quote: "They made the entire process seamless and stress-free. Their market knowledge and attention to detail helped us secure our dream property at a great price.",
            name: 'Michael Chen',
            title: 'Business Owner',
            image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=500&fit=crop',
        },
        {
            id: 4,
            quote: "Exceptional real estate professionals! They listened to our needs and presented us with options that perfectly matched our criteria. A truly memorable experience.",
            name: 'Emily Davis',
            title: 'Interior Designer',
            image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&h=500&fit=crop',
        },
    ];

    const handlePrevious = () => {
        setActiveIndex((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
    };

    const handleNext = () => {
        setActiveIndex((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
    };

    const currentTestimonial = testimonials[activeIndex];

    return (
        <section className="bg-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col md:flex-row items-start md:items-center justify-between mb-12 gap-6">
                    {/* Left: Headline */}
                    <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 max-w-md">
                        What our clients say about us
                    </h2>

                    {/* Right: Avatars + Reviews Count */}
                    <div className="flex items-center gap-3">
                        {/* Avatar Stack */}
                        <div className="flex -space-x-2">
                            {testimonials.slice(0, 4).map((testimonial, index) => (
                                <img
                                    key={testimonial.id}
                                    src={testimonial.image}
                                    alt={`Client ${index + 1}`}
                                    className="w-10 h-10 rounded-full border-2 border-white object-cover"
                                />
                            ))}
                        </div>
                        {/* Reviews Text */}
                        <div className="text-sm">
                            <span className="font-semibold text-gray-900">More than 500+</span>
                            <br />
                            <span className="text-gray-600">Client Reviews</span>
                        </div>
                    </div>
                </div>

                {/* Main Slider Content */}
                <div className="relative">
                    {/* Navigation Arrows */}
                    <button
                        onClick={handlePrevious}
                        className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-4 md:-translate-x-12 z-10 w-12 h-12 rounded-full border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center shadow-sm"
                        aria-label="Previous testimonial"
                    >
                        <ArrowLeft className="w-5 h-5 text-gray-700" />
                    </button>

                    <button
                        onClick={handleNext}
                        className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-4 md:translate-x-12 z-10 w-12 h-12 rounded-full border-2 border-gray-300 bg-white hover:bg-gray-50 hover:border-gray-400 transition-all duration-300 flex items-center justify-center shadow-sm"
                        aria-label="Next testimonial"
                    >
                        <ArrowRight className="w-5 h-5 text-gray-700" />
                    </button>

                    {/* Slide Content - 2 Column Layout */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                        {/* Left: Client Image */}
                        <div className="order-2 md:order-1">
                            <img
                                src={currentTestimonial.image}
                                alt={currentTestimonial.name}
                                className="w-full h-[400px] md:h-[500px] object-cover rounded-3xl shadow-lg"
                            />
                        </div>

                        {/* Right: Testimonial Card */}
                        <div className="order-1 md:order-2 bg-gray-50 rounded-3xl p-8 md:p-10 relative">
                            {/* Large Quote Icon */}
                            <div className="text-green-500 opacity-30 mb-4">
                                <Quote className="w-16 h-16 fill-current" />
                            </div>

                            {/* Quote Text */}
                            <p className="text-gray-700 text-lg md:text-xl leading-relaxed mb-8">
                                {currentTestimonial.quote}
                            </p>

                            {/* Attribution */}
                            <div>
                                <h4 className="text-xl font-bold text-gray-900 mb-1">
                                    {currentTestimonial.name}
                                </h4>
                                <p className="text-gray-500 text-sm">
                                    {currentTestimonial.title}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Pagination Dots */}
                <div className="flex justify-center items-center gap-2 mt-12">
                    {testimonials.map((_, index) => (
                        <button
                            key={index}
                            onClick={() => setActiveIndex(index)}
                            className={`transition-all duration-300 rounded-full ${index === activeIndex
                                    ? 'w-8 h-2 bg-green-500'
                                    : 'w-2 h-2 bg-gray-300 hover:bg-gray-400'
                                }`}
                            aria-label={`Go to testimonial ${index + 1}`}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
