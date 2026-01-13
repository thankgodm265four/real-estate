import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

// Reusable Accordion Item Component
const AccordionItem = ({ question, answer, image, isDefaultOpen = false, isFirst = false }) => {
    const [isOpen, setIsOpen] = useState(isDefaultOpen);

    const toggleAccordion = () => {
        setIsOpen(!isOpen);
    };

    // First item has special card styling when open
    if (isFirst && isOpen) {
        return (
            <div className="bg-white rounded-xl shadow-md p-6 md:p-8 mb-4 transition-all duration-300">
                <button
                    onClick={toggleAccordion}
                    className="w-full flex items-center justify-between text-left mb-6"
                >
                    <h3 className="text-lg md:text-xl font-semibold text-gray-900 pr-4">
                        {question}
                    </h3>
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                </button>

                {/* Answer Content with Image */}
                <div className="flex flex-col md:flex-row gap-6">
                    {/* Left: Answer Text */}
                    <div className="flex-1">
                        <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                            {answer}
                        </p>
                    </div>

                    {/* Right: Image */}
                    {image && (
                        <div className="flex-shrink-0">
                            <img
                                src={image}
                                alt="Property Interior"
                                className="w-full md:w-48 h-40 object-cover rounded-lg"
                            />
                        </div>
                    )}
                </div>
            </div>
        );
    }

    // Regular accordion items (closed or open but not first)
    return (
        <div className="border-b border-gray-200 transition-all duration-300">
            <button
                onClick={toggleAccordion}
                className="w-full flex items-center justify-between py-5 text-left hover:bg-gray-50 transition-colors duration-200"
            >
                <h3 className="text-base md:text-lg font-medium text-gray-700 pr-4">
                    {question}
                </h3>
                {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-gray-600 flex-shrink-0" />
                ) : (
                    <ChevronDown className="w-5 h-5 text-gray-600 flex-shrink-0" />
                )}
            </button>

            {/* Answer Content - Only show when open */}
            {isOpen && !isFirst && (
                <div className="pb-5 pr-12">
                    <p className="text-gray-600 text-sm md:text-base leading-relaxed">
                        {answer}
                    </p>
                </div>
            )}
        </div>
    );
};

export default function FAQSection() {
    const faqs = [
        {
            id: 1,
            question: 'What types of properties do you sell?',
            answer: 'We specialize in residential, commercial, and luxury properties, offering a wide range of options to suit every buyer\'s needs and preferences. We connect you with trusted lenders offering competitive mortgage options and financial advice. We arrange private showings for you to visit and evaluate properties before making a decision. Properties range across different price points, catering to various budgets and investment goals.',
            image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=400&h=300&fit=crop',
            isDefaultOpen: true,
            isFirst: true,
        },
        {
            id: 2,
            question: 'How do I know if a property is a good investment?',
            answer: 'A good investment property typically has strong rental demand, potential for appreciation, is in a desirable location, and fits within your budget. We provide comprehensive market analysis and investment insights to help you make informed decisions.',
            isDefaultOpen: false,
            isFirst: false,
        },
        {
            id: 3,
            question: 'Do I need to hire a real estate agent?',
            answer: 'While not mandatory, a real estate agent can provide valuable expertise, handle negotiations, navigate legal requirements, and save you time. Our experienced agents work to protect your interests throughout the buying or selling process.',
            isDefaultOpen: false,
            isFirst: false,
        },
        {
            id: 4,
            question: 'What\'s the process for buying a property?',
            answer: 'The process typically includes: getting pre-approved for financing, searching for properties, making an offer, conducting inspections, finalizing financing, and closing the deal. We guide you through each step to ensure a smooth transaction.',
            isDefaultOpen: false,
            isFirst: false,
        },
        {
            id: 5,
            question: 'Can I tour a property before purchasing?',
            answer: 'Absolutely! We encourage property tours and arrange private showings at your convenience. This allows you to evaluate the property in person, ask questions, and make an informed decision before committing to a purchase.',
            isDefaultOpen: false,
            isFirst: false,
        },
    ];

    return (
        <section className="bg-gray-50 py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {/* Header Section */}
                <div className="flex flex-col lg:flex-row items-start justify-between gap-8 mb-12">
                    {/* Left: Headline */}
                    <h2 className="text-4xl md:text-5xl lg:text-5xl font-bold text-gray-900 max-w-md">
                        Frequently asked questions
                    </h2>

                    {/* Right: Description */}
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed max-w-xl lg:max-w-md">
                        Our experts guide you in making informed investment decisions based on market insights. We offer residential, commercial, and luxury properties tailored to different preferences and budgets.
                    </p>
                </div>

                {/* Accordion List */}
                <div className="space-y-0">
                    {faqs.map((faq) => (
                        <AccordionItem
                            key={faq.id}
                            question={faq.question}
                            answer={faq.answer}
                            image={faq.image}
                            isDefaultOpen={faq.isDefaultOpen}
                            isFirst={faq.isFirst}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
}
