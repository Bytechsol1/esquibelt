import React from 'react';
import { MapPin, Phone, Clock, ExternalLink } from 'lucide-react';

const ContactInfo: React.FC = () => {
    return (
        <section id="contact" className="py-20 bg-stone-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">

                    {/* Info */}
                    <div>
                        <h2 className="text-4xl font-serif font-bold text-brand-dark mb-8">Visit Us</h2>

                        <div className="space-y-8">
                            <div className="flex items-start gap-4">
                                <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange shrink-0">
                                    <MapPin size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Location</h3>
                                    <p className="text-gray-600">8101 Fairwood Cir</p>
                                    <p className="text-gray-600">Anchorage, AK 99518</p>
                                    <a
                                        href="https://www.google.com/maps/search/?api=1&query=8101+Fairwood+Cir+Anchorage+AK+99518"
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="text-brand-green font-bold text-sm mt-2 inline-flex items-center gap-1 hover:underline"
                                    >
                                        Get Directions <ExternalLink size={12} />
                                    </a>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange shrink-0">
                                    <Phone size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Phone</h3>
                                    <p className="text-gray-600 text-lg">(907) 522-3385</p>
                                    <p className="text-sm text-gray-500 mt-1">Call for reservations & takeout</p>
                                </div>
                            </div>

                            <div className="flex items-start gap-4">
                                <div className="bg-brand-orange/10 p-3 rounded-full text-brand-orange shrink-0">
                                    <Clock size={28} />
                                </div>
                                <div>
                                    <h3 className="text-xl font-bold text-gray-900 mb-1">Hours</h3>
                                    <p className="text-gray-600">Mon - Sun: 11:00 AM - 10:00 PM</p>
                                    <p className="text-xs text-brand-orange mt-1 italic font-medium">Happy Hour: 4 PM - 6 PM</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Map Placeholder */}
                    <div className="h-96 bg-gray-200 rounded-2xl overflow-hidden shadow-lg relative group">
                        {/* Simulated Map */}
                        <img
                            src="https://picsum.photos/id/600/800/800" // Using a generic image as map placeholder as strictly requested not to use external unsupported libs or iframes that might break.
                            alt="Map Location"
                            className="w-full h-full object-cover grayscale opacity-60 group-hover:grayscale-0 transition-all duration-500"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                            <div className="bg-white/90 backdrop-blur px-6 py-4 rounded-xl shadow-xl text-center transform group-hover:scale-110 transition-transform">
                                <span className="text-brand-dark font-bold text-lg">Esquibel Taco</span>
                                <p className="text-xs text-gray-500">8101 Fairwood Cir</p>
                            </div>
                        </div>
                        <div className="absolute bottom-4 right-4 bg-white text-xs px-2 py-1 rounded shadow">
                            Map Data ©2024
                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default ContactInfo;