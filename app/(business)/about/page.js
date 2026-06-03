"use client";
import React, { useState } from 'react';
import Footer from '@/components/Footer';
import NavBarForPublicPaths from '@/components/navBars/NavBarForPublicPaths';
import Link from 'next/link';

const AboutPage = () => {
    const [activeTab, setActiveTab] = useState('story');

    const teamMembers = [
        {
            id: 1,
            name: "Alex Morgan",
            role: "Founder & Creative Director",
            bio: "With 15 years in fashion design, Alex brings a visionary approach to sustainable fashion.",
            img: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=774&q=80"
        },
        {
            id: 2,
            name: "Jamie Chen",
            role: "Head of Design",
            bio: "Jamie's innovative designs have been featured in Vogue and Elle magazines.",
            img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
        },
        {
            id: 3,
            name: "Taylor Rodriguez",
            role: "Sustainability Lead",
            bio: "Taylor ensures every SoulStitch garment meets our ethical production standards.",
            img: "https://images.unsplash.com/photo-1580489944761-15a19d654956?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=761&q=80"
        },
        {
            id: 4,
            name: "Morgan Lee",
            role: "Customer Experience",
            bio: "Morgan leads our customer service team to provide exceptional shopping experiences.",
            img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=776&q=80"
        }
    ];

    const values = [
        {
            title: "Sustainable Fashion",
            description: "We use eco-friendly materials and ethical production methods to minimize environmental impact.",
            icon: "♻️"
        },
        {
            title: "Timeless Design",
            description: "Our collections focus on enduring style rather than fleeting trends.",
            icon: "⏳"
        },
        {
            title: "Quality Craftsmanship",
            description: "Every garment is crafted with precision and attention to detail.",
            icon: "✨"
        },
        {
            title: "Inclusive Sizing",
            description: "Fashion for every body type with our comprehensive size range.",
            icon: "🌈"
        }
    ];

    return (
        <div className="min-h-screen flex flex-col bg-[#f9f9f9]">
            <NavBarForPublicPaths />

            {/* Hero Section */}
            <div className="relative w-full h-[70vh] overflow-hidden bg-gray-200">
                <img
                    src="https://images.unsplash.com/photo-1483985988355-763728e1935b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80"
                    alt="SoulStich Fashion Studio"
                    className="absolute inset-0 w-full h-full object-cover z-0"
                    onError={(e) => {
                        e.target.style.display = 'none'; // Hide broken images
                    }}
                />
                <div className="absolute inset-0 bg-black/50 z-10"></div>
                <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
                    <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 tracking-wider">OUR STORY</h1>
                    <p className="text-xl text-white max-w-2xl">
                        Where fashion meets conscience and style transcends time
                    </p>
                </div>
            </div>

            {/* Story Tabs */}
            <div className="py-10 px-4 md:px-8 max-w-6xl mx-auto">
                <div className="flex justify-center mb-10 border-b border-gray-200">
                    <button
                        className={`px-6 py-3 font-medium text-lg ${activeTab === 'story' ? 'border-b-2 border-black text-black' : 'text-gray-500'}`}
                        onClick={() => setActiveTab('story')}
                    >
                        About Us
                    </button>
                    <button
                        className={`px-6 py-3 font-medium text-lg ${activeTab === 'mission' ? 'border-b-2 border-black text-black' : 'text-gray-500'}`}
                        onClick={() => setActiveTab('mission')}
                    >
                        Our Mission
                    </button>
                </div>

                {/* Story Content */}
                {activeTab === 'story' && (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-3xl font-bold mb-6">SoulStich</h2>
                            <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                                Welcome to SoulStich, where fashion meets self-expression. We believe that fashion is more than just clothing - it's a canvas to paint your individuality on inviduality on, and a celebration of comfort. Founded in 2025, SoulStich is born from a shared passion to create stylish, comfortable and high-quality statement pieces that empower individuals to express their own unique identity.

                                At SoulStich, we offer a curated collection of premium apparel, which we started with printed oversized t-shirts and aim to expand the collection soon - each design reflecting the statement that you determine to make. Every piece is crafted with careful precision, using high-quality fabrics to ensure durability and comfort to give a seamless experience in which your attire feels like your second skin. Our designs blend contemporary trends with timeless appeal, giving the aura of luxury for those who value both style and substance.

                                We are a brand proudly MADE IN INDIA  who believe that fashion should be inclusive and  accessible to all. Explore our ensemble today to find the perfect piece that resonates with soul.

                                Soulstich believes our motto to be -"Wear your soul on your sleeves."
                            </p>
                            {/* <p className="text-gray-700 mb-4 text-lg leading-relaxed">
                                What started as a passion project quickly grew into a movement. Today, SoulStitch
                                represents a community of conscious consumers who believe in investing in pieces
                                that tell a story and stand the test of time.
                            </p>
                            <p className="text-gray-700 text-lg leading-relaxed">
                                Every collection we create is a chapter in our ongoing story of sustainable innovation
                                and timeless design.
                            </p> */}
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div className="h-64 rounded-xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1525507119028-ed4c629a60a3?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                                    alt="Fashion design sketch"
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            </div>
                            <div className="h-80 mt-8 rounded-xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                                    alt="Sewing machine"
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            </div>
                            <div className="h-72 rounded-xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1605733513597-a8f8341084e6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                                    alt="Fabric rolls"
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            </div>
                            <div className="h-60 mt-6 rounded-xl overflow-hidden">
                                <img
                                    src="https://images.unsplash.com/photo-1605721911519-3dfeb3be25e7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=870&q=80"
                                    alt="Tailor measuring fabric"
                                    className="w-full h-full object-cover rounded-xl"
                                />
                            </div>
                        </div>
                    </div>
                )}

                {/* Mission Content */}
                {activeTab === 'mission' && (
                    <div>
                        <h2 className="text-3xl font-bold mb-8 text-center">Our Core Values</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                            {values.map((value, index) => (
                                <div key={index} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
                                    <div className="text-3xl mb-4">{value.icon}</div>
                                    <h3 className="text-xl font-semibold mb-2">{value.title}</h3>
                                    <p className="text-gray-600">{value.description}</p>
                                </div>
                            ))}
                        </div>

                        <div className="relative rounded-xl overflow-hidden mb-8 h-96">
                            <div className="absolute inset-0 bg-black bg-opacity-40 z-10"></div>
                            <img
                                src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1740&q=80"
                                alt="Sustainable fashion materials"
                                className="absolute inset-0 w-full h-full object-cover z-0"
                            />
                            <div className="relative z-20 p-8 text-white">
                                <h3 className="text-2xl font-bold mb-4">Our Commitment</h3>
                                <p className="text-lg mb-4 max-w-2xl">
                                    At SoulStitch, we're redefining what it means to be a fashion brand in the 21st century.
                                    We believe style shouldn't come at the expense of our planet or people.
                                </p>
                                <p className="text-lg max-w-2xl">
                                    By 2025, we aim to become a fully carbon-neutral company and source 100% of our materials
                                    from certified sustainable suppliers. Every garment you purchase brings us closer to this goal.
                                </p>
                            </div>
                        </div>
                    </div>
                )}

                {/* Team Content */}
                {activeTab === 'team' && (
                    <div>
                        <h2 className="text-3xl font-bold mb-8 text-center">Meet the Visionaries</h2>
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                            {teamMembers.map(member => (
                                <div key={member.id} className="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow">
                                    <div className="h-64">
                                        <img
                                            src={member.img}
                                            alt={member.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="p-5">
                                        <h3 className="text-xl font-bold">{member.name}</h3>
                                        <p className="text-gray-600 mb-3">{member.role}</p>
                                        <p className="text-gray-700">{member.bio}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>

            {/* Stats Section */}
            {/* <div className="py-16 bg-black text-white">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">50K+</div>
              <div className="text-gray-300">Happy Customers</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">100%</div>
              <div className="text-gray-300">Ethically Sourced</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">7</div>
              <div className="text-gray-300">International Awards</div>
            </div>
            <div>
              <div className="text-4xl md:text-5xl font-bold mb-2">12</div>
              <div className="text-gray-300">Countries Served</div>
            </div>
          </div>
        </div>
      </div> */}

            {/* Call to Action */}
            <div className="py-16 px-4 bg-[#f0f0f0]">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold mb-6">Join Our Fashion Revolution</h2>
                    <p className="text-gray-700 text-lg max-w-2xl mx-auto mb-8">
                        Discover collections designed with purpose and crafted with care. Your style journey begins here.
                    </p>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Link href={"/buy"} className="bg-black text-white py-3 px-8 rounded-full font-medium hover:bg-gray-800 transition-colors">
                            Shop New Arrivals
                        </Link>
                        {/* <button className="bg-white text-black border border-black py-3 px-8 rounded-full font-medium hover:bg-gray-100 transition-colors">
                            Learn About Sustainability
                        </button> */}
                    </div>
                </div>
            </div>

            <Footer />
        </div>
    );
};

export default AboutPage;
