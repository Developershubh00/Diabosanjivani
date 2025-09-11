import React from 'react';
import productImage from '../assets/Diabosanjivani.png';
import coupleImage from '../assets/Screenshot_2025-09-11_at_6.49.28_PM-removebg-preview.png';

const HeroSection = () => {
  const scrollToOrder = () => {
    const element = document.querySelector('#order');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="bg-gray-100 py-12 md:py-2 lg:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-1 order-2 lg:order-1">
            <h1 className="text-3xl md:text-4xl font-bold mb-6">
              <span className="text-red-600">एकीकृत</span><br />
              <span className="text-indigo-900">के लिए समर्थन डायबिटीज</span>
            </h1>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              Diabosanjivani आपके रक्त शर्करा को नियंत्रित करने में मदद करने के लिए प्राकृतिक अर्क की शक्ति को जोड़ता है!
            </p>

            <div className="space-y-4 mb-8">
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-indigo-900 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-indigo-900 mb-1">रोग के लक्षणों से राहत दिलाता है</p>
                  <p className="text-gray-600 text-sm">प्यास, कमजोरी, उच्च रक्तचाप से निपटने में मदद करता है</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-indigo-900 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-indigo-900 mb-1">कोशिकाओं को नष्ट होने से बचाता है</p>
                  <p className="text-gray-600 text-sm">बीमारियों और जटिलताओं के विकास को रोकता है</p>
                </div>
              </div>
              
              <div className="flex items-start gap-3">
                <div className="w-2 h-2 bg-indigo-900 rounded-full mt-2 flex-shrink-0"></div>
                <div>
                  <p className="font-semibold text-indigo-900 mb-1">इंसुलिन के प्रति कोशिका संवेदनशीलता को पुनर्स्थापित करता है</p>
                  <p className="text-gray-600 text-sm">रक्त शर्करा के उतार-चढ़ाव को नियंत्रित करने में मदद करता है</p>
                </div>
              </div>
            </div>
          </div>

          {/* Center Product Image */}
          <div className="lg:col-span-1 order-1 lg:order-2 flex justify-center relative">
            <div className="relative">
              {/* Product Bottle Placeholder */}
              <div className="w-48 h-64 md:w-56 md:h-72 flex items-center justify-center ">
                <div className="w-48 h-64 md:w-56 md:h-72 flex items-center justify-center">
                <img 
                src={productImage} 
                alt="Diabosanjivani Product" 
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" 
              />
            </div>
               </div>
                             {/* NEW Badge */}
               <div className="absolute -top-2 -right-2 bg-yellow-400 text-black px-3 py-1 rounded-full font-bold text-sm">
                 NEW
               </div>
               {/* CTA Button */}
        <div className="text-center mt-8">
          <button
            onClick={scrollToOrder}
            className="bg-red-600 text-white px-8 py-3 rounded-full font-bold text-lg hover:bg-red-700 transition-colors duration-300 shadow-lg"
          >
            अभी ऑर्डर करें →
          </button>
        </div>
             </div>
           </div>

           {/* Right Content - Happy Couple */}
           <div className="lg:col-span-1 order-3 flex justify-center">
             <div className="w-full max-w-sm">
               {/* Happy Couple Image Placeholder */}
               <div className="w-full h-64 md:h-80 bg-gradient-to-br from-blue-200 to-orange-200 rounded-2xl flex items-center justify-center shadow-lg">
                 <div className="relative">
              <img 
              src={coupleImage} 
              alt="Happy Couple enjoying life with Diabosanjivani" 
              className="w-full max-w-md h-auto object-contain" 
            />
          </div>
              </div>
            </div>
          </div>
        </div>

        {/* CTA Button */}
        
      </div>
    </section>
  );
};

export default HeroSection;
