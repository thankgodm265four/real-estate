import React from 'react';
import { Award, Users, Home, TrendingUp } from 'lucide-react';

export default function AboutUsSection() {
    const stats = [
        { icon: Users, value: '500+', label: 'Happy Clients' },
        { icon: Home, value: '1,200+', label: 'Properties Sold' },
        { icon: Award, value: '15+', label: 'Years Experience' },
        { icon: TrendingUp, value: '98%', label: 'Success Rate' },
    ];

    const values = [
        {
            title: 'Expert Guidance',
            description: 'Our team of seasoned real estate professionals brings decades of combined experience to guide you through every step of your property journey.',
        },
        {
            title: 'Trusted Network',
            description: 'We maintain strong relationships with trusted lenders, inspectors, and legal experts to ensure a seamless transaction process.',
        },
        {
            title: 'Client-Focused',
            description: 'Your vision and goals drive everything we do. We listen carefully and tailor our services to meet your unique needs and preferences.',
        },
    ];

    return (
        <section className="bg-white py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header */}
                <div className="text-center mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
                        About EverGreen Real Estate
                    </h2>
                    <p className="text-lg md:text-xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
                        Building futures one property at a time. We're committed to helping you find not just a house, but a place to call home.
                    </p>
                </div>

                {/* Our Story Section */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
                    {/* Left: Image */}
                    <div className="order-2 lg:order-1">
                        <img
                            src="https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800&h=600&fit=crop"
                            alt="Modern Office"
                            className="w-full h-[400px] md:h-[500px] object-cover rounded-3xl shadow-lg"
                        />
                    </div>

                    {/* Right: Content */}
                    <div className="order-1 lg:order-2">
                        <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                            Our Story
                        </h3>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4">
                            Founded with a passion for connecting people with their dream properties, EverGreen Real Estate has grown from a small local agency to a trusted name in the real estate industry.
                        </p>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-4">
                            Our journey began with a simple mission: to make the property buying and selling process transparent, efficient, and enjoyable for everyone involved.
                        </p>
                        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
                            Today, we serve hundreds of satisfied clients each year, offering a curated selection of residential, commercial, and luxury properties that cater to diverse needs and budgets.
                        </p>
                    </div>
                </div>

                {/* Statistics */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20">
                    {stats.map((stat, index) => {
                        const Icon = stat.icon;
                        return (
                            <div key={index} className="text-center">
                                <div className="inline-flex items-center justify-center w-16 h-16 bg-green-100 rounded-full mb-4">
                                    <Icon className="w-8 h-8 text-green-600" />
                                </div>
                                <h4 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
                                    {stat.value}
                                </h4>
                                <p className="text-gray-600 text-sm md:text-base">
                                    {stat.label}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* Our Values */}
                <div className="mb-20">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 text-center mb-12">
                        What Sets Us Apart
                    </h3>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        {values.map((value, index) => (
                            <div
                                key={index}
                                className="bg-gray-50 rounded-2xl p-8 hover:shadow-lg transition-all duration-300"
                            >
                                <h4 className="text-xl font-bold text-gray-900 mb-4">
                                    {value.title}
                                </h4>
                                <p className="text-gray-600 leading-relaxed">
                                    {value.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team Section */}
                <div className="bg-gradient-to-br from-green-50 to-gray-50 rounded-3xl p-8 md:p-12 text-center">
                    <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
                        Meet Our Expert Team
                    </h3>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-2xl mx-auto mb-8">
                        Our dedicated professionals are here to guide you through every step of your real estate journey with expertise, integrity, and personalized service.
                    </p>
                    <button className="bg-black text-white px-8 py-4 rounded-full hover:bg-gray-800 transition-all duration-300 font-semibold">
                        Contact Our Team
                    </button>
                </div>
            </div>
        </section>
    );
}
