
import React from 'react';
import { MapPin, Phone, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="animate-in fade-in duration-700">
      {/* Sub-Header */}
      <div className="bg-blue-900 text-white py-24 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h1>
          <p className="text-blue-100 text-lg max-w-2xl mx-auto">
            I look forward to discussing how together we can contribute to your company’s success!
          </p>
        </div>
        <div className="absolute top-0 right-0 w-1/4 h-full bg-yellow-400/10 blur-3xl rounded-full"></div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-12 relative z-20 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          {/* Contact Details Cards */}
          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all group text-center">
            <div className="bg-blue-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-400 transition-colors">
              <MapPin className="text-blue-900" size={24} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Location</h3>
            <p className="font-bold text-blue-900">Belmont, NH</p>
            <p className="text-sm text-gray-500">New Hampshire Office</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all group text-center">
            <div className="bg-blue-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-400 transition-colors">
              <Phone className="text-blue-900" size={24} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Call Us</h3>
            <a href="tel:+17743453764" className="text-lg font-bold text-blue-900 hover:text-blue-700 transition-colors">
              +1 (774) 345-3764
            </a>
            <p className="text-xs text-gray-500 mt-2 italic">Mon - Fri, 9am - 5pm EST</p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100 hover:shadow-2xl transition-all group text-center">
            <div className="bg-blue-50 p-3 rounded-full w-12 h-12 flex items-center justify-center mx-auto mb-6 group-hover:bg-yellow-400 transition-colors">
              <Mail className="text-blue-900" size={24} />
            </div>
            <h3 className="text-xl font-bold text-blue-900 mb-4">Email</h3>
            <a href="mailto:info@encore-accounting.com" className="block text-gray-600 hover:text-blue-900 transition-colors break-words font-medium">
              info@encore-accounting.com
            </a>
          </div>

        </div>

        <div className="mt-16 bg-blue-50 rounded-3xl p-12 text-center border border-blue-100">
           <h2 className="text-2xl font-bold text-blue-900 mb-4">Ready to reach out?</h2>
           <p className="text-gray-600 mb-8 max-w-lg mx-auto">The best way to get in touch is via email or by scheduling a free consultation directly through our booking page.</p>
           <a 
            href="mailto:info@encore-accounting.com" 
            className="inline-flex items-center gap-2 bg-blue-900 text-white px-8 py-4 rounded-xl font-bold hover:bg-blue-800 transition-all shadow-lg"
           >
             Email info@encore-accounting.com
           </a>
        </div>
      </div>
    </div>
  );
};

export default Contact;
