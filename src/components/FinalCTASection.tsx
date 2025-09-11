import React from 'react';
import productImage from '../assets/Diabosanjivani.png';

const FinalCTASection = () => {
  const scrollToOrder = () => {
    const element = document.querySelector('#order');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4">
            एंडोक्रिनोलॉजी में विशेषज्ञ
          </h2>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold mb-6">
              <span className="text-red-600">एकीकृत</span><br />
              <span className="text-indigo-900">के लिए समर्थन डायबिटीज</span>
            </h3>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              Diabosanjivani आपके रक्त शर्करा को नियंत्रित करने में मदद करने के लिए प्राकृतिक अर्क की शक्ति को जोड़ता है!
            </p>

            <button
              onClick={scrollToOrder}
              className="bg-red-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-red-700 transition-colors duration-300 shadow-lg"
            >
              अभी ऑर्डर करें - केवल ₹1,499
            </button>
          </div>

          {/* Right - Product & Pricing */}
          <div className="text-center">
            <div className="bg-gray-50 rounded-3xl p-8 mb-6">
              {/* Discount Badge */}
              <div className="bg-red-500 text-white px-6 py-3 rounded-full inline-block font-bold text-xl mb-6">
                छूट 79%
              </div>

              {/* Product Image Placeholder */}
              <div className="w-40 h-48 bg-gradient-to-b from-gray-300 to-gray-400 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
              <div className="w-700 h-700 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={productImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <span className="text-2xl text-gray-400 line-through">11857</span>
                  <span className="text-4xl font-bold text-red-600">1499</span>
                </div>
                <p className="text-gray-600">मुफ्त होम डिलिवरी</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;