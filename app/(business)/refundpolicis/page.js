import NavBarForPublicPaths from '@/components/navBars/NavBarForPublicPaths';
import React from 'react';

const RefundPolicy = () => {
    return (
        <>
            <NavBarForPublicPaths />

            <div className="max-w-4xl mx-auto p-6 py-12 font-sans ">
                {/* Header */}
                <header className="text-center mb-12">
                    <h1 className="text-4xl font-bold text-white mb-2">SoulStich Refund Policy</h1>
                    <p className="text-gray-600">Last Updated: {new Date().toLocaleDateString()}</p>
                </header>

                <div className="bg-white rounded-xl shadow-lg p-8">
                    {/* Introduction */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Our Return Policy</h2>
                        <p className="text-gray-700 leading-relaxed">
                            At SoulStich, we take pride in our custom apparel and want you to be completely satisfied.
                            If you're not happy with your purchase, please review our policies below.
                        </p>
                    </section>

                    {/* 24-hour Policy - Highlighted */}
                    <section className="mb-10 bg-blue-50 border-l-4 border-blue-500 p-6 rounded-lg">
                        <div className="flex items-center mb-3">
                            <span className="bg-blue-500 text-white text-sm font-bold px-3 py-1 rounded mr-3">IMPORTANT</span>
                            <h2 className="text-2xl font-semibold text-gray-800">24-Hour Cancellation Policy</h2>
                        </div>
                        <p className="text-gray-700 mb-3 font-medium">
                            You may cancel any order within 24 hours of placement for a full refund.
                        </p>
                        <ul className="list-disc pl-6 text-gray-700 space-y-2">
                            <li>Applies to all orders regardless of payment method</li>
                            <li>Refunds processed within 5 business days</li>
                            <li>To cancel: Contact support@soulstich.com with your order number</li>
                            <li>After 24 hours, orders enter production and cannot be canceled</li>
                        </ul>
                    </section>

                    {/* Standard Return Policy */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Standard Return Policy</h2>
                        <ul className="list-disc pl-6 text-gray-700 space-y-3">
                            <li><strong>Damaged Items:</strong> Report within 7 days of delivery for replacement</li>
                            <li><strong>Wrong Items:</strong> Contact us within 14 days for exchange</li>
                            <li><strong>Custom Products:</strong> Non-returnable unless defective</li>
                            <li><strong>Sale Items:</strong> Final sale - not eligible for return</li>
                        </ul>
                    </section>

                    {/* Refund Process */}
                    <section className="mb-10">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Refund Process</h2>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-lg mb-2">1. Request</h3>
                                <p>Contact us at support@soulstich.com with order details</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-lg mb-2">2. Approval</h3>
                                <p>We'll respond within 48 business hours</p>
                            </div>
                            <div className="bg-gray-50 p-4 rounded-lg">
                                <h3 className="font-semibold text-lg mb-2">3. Refund</h3>
                                <p>Refund issued to original payment method</p>
                            </div>
                        </div>
                    </section>

                    {/* Contact */}
                    <section className="pt-6 border-t border-gray-200">
                        <h2 className="text-2xl font-semibold text-gray-800 mb-4">Need Help?</h2>
                        <p className="text-gray-700 mb-2">
                            Email: <span className="text-blue-600">support@soulstich.com</span>
                        </p>
                        <p className="text-gray-700">
                            Hours: Monday-Friday, 9AM-6PM EST
                        </p>
                    </section>
                </div>
            </div>
        </>
    );
};

export default RefundPolicy;