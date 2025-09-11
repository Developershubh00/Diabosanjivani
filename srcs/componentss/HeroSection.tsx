import React from 'react';
import { ArrowRight, CheckCircle } from 'lucide-react';
import productImage from '../assets/Diabosanjivani.png';
const HeroSection = () => {
  const scrollToOrder = () => {
    const element = document.querySelector('#order');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="pt-16 md:pt-20 bg-gradient-to-br from-blue-50 via-white to-green-50 min-h-screen flex items-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-yellow-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Content */}
          <div className="order-2 lg:order-1 relative z-10">
            <div className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full text-sm font-semibold mb-6 animate-pulse">
              प्राकृतिक समाधान
            </div>
            
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold text-gray-900 leading-tight mb-6 animate-fade-in-up">
              <span className="text-red-600 bg-gradient-to-r from-red-600 to-red-700 bg-clip-text text-transparent animate-gradient-x">एकीकृत</span><br />
              के लिए समर्थन <span className="text-blue-800 bg-gradient-to-r from-blue-800 to-blue-900 bg-clip-text text-transparent animate-gradient-x">डायबिटीज</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-700 mb-8 leading-relaxed animate-fade-in-up animation-delay-300">
              Diabosanjivani आपके रक्त शर्करा को नियंत्रित करने में मदद करने के लिए प्राकृतिक अर्क की शक्ति को जोड़ता है!
            </p>

            {/* Benefits */}
            <div className="space-y-4 mb-8 animate-fade-in-up animation-delay-500">
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0 animate-bounce" size={20} />
                <p className="text-gray-700">
                  <span className="font-semibold">रोग के लक्षणों से राहत दिलाता है</span> - प्यास, कमजोरी, उच्च रक्तचाप से निपटने में मदद करता है
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0 animate-bounce animation-delay-200" size={20} />
                <p className="text-gray-700">
                  <span className="font-semibold">कोशिकाओं को नष्ट होने से बचाता है</span> - बीमारियों और जटिलताओं के विकास को रोकता है
                </p>
              </div>
              <div className="flex items-start gap-3">
                <CheckCircle className="text-green-600 mt-1 flex-shrink-0 animate-bounce animation-delay-400" size={20} />
                <p className="text-gray-700">
                  <span className="font-semibold">इंसुलिन के प्रति कोशिका संवेदनशीलता को पुनर्स्थापित करता है</span> - रक्त शर्करा के उतार-चढ़ाव को नियंत्रित करने में मदद करता है
                </p>
              </div>
            </div>

            {/* Urgency Banner */}
            <div className="bg-red-100 border-l-4 border-red-500 p-4 mb-6 animate-pulse">
              <div className="flex items-center">
                <div className="flex-shrink-0">
                  <div className="w-3 h-3 bg-red-500 rounded-full animate-ping"></div>
                </div>
                <div className="ml-3">
                  <p className="text-red-800 font-semibold">⚡ सीमित समय ऑफर - केवल आज 79% छूट!</p>
                </div>
              </div>
            </div>

            <button
              onClick={scrollToOrder}
              className="group bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 animate-bounce-slow relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              अभी ऑर्डर करें
              <ArrowRight className="group-hover:translate-x-1 transition-transform duration-300" size={20} />
            </button>
          </div>

          {/* Product Image */}
          <div className="order-1 lg:order-2 relative z-10">
            <div className="relative">
              <div className="bg-gradient-to-r from-blue-100 to-green-100 rounded-3xl p-8 md:p-12 animate-float">
                <div className="aspect-square bg-white rounded-2xl shadow-2xl flex items-center justify-center hover:shadow-3xl transition-shadow duration-500">
                  <div className="text-center">
                    <div className="w-64 h-64 md:w-70 md:h-70 bg-gradient-to-b from-amber-100 to-amber-200 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500">
                    <div className="w-700 h-700 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={productImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
                    </div>
                    <p className="text-gray-600 font-medium animate-fade-in">Diabosanjivani</p>
                    <p className="text-sm text-gray-500">प्राकृतिक कैप्सूल</p>
                  </div>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full font-bold text-sm shadow-lg animate-bounce">
                NEW
              </div>
              <div className="absolute -bottom-4 -left-4 bg-green-500 text-white px-4 py-2 rounded-full font-semibold text-sm shadow-lg animate-pulse">
                100% प्राकृतिक
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;