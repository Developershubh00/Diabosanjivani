import React from 'react';
import { Clock, Utensils, Shield, Phone } from 'lucide-react';
import productImage from '../assets/Diabosanjivani.png';

const UsageInstructions = () => {
  const instructions = [
    {
      icon: Utensils,
      number: '1',
      text: 'भोजन के साथ प्रतिदिन 2 बार 1 कैप्सूल लें।'
    },
    {
      icon: Clock,
      number: '2',
      text: 'प्रवेश का अनुशंसित कोर्स 30 दिन का है।'
    },
    {
      icon: Shield,
      number: '3',
      text: 'अन्य दवाओं के साथ संयुक्त उपयोग के लिए कोई मतभेद नहीं हैं।'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Instructions */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-8">
              Diabosanjivani कैसे लें
            </h2>

            <div className="space-y-6 mb-8">
              {instructions.map((instruction, index) => {
                const IconComponent = instruction.icon;
                return (
                  <div key={index} className="flex items-start gap-4">
                    <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                      <IconComponent className="text-blue-600" size={24} />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <span className="bg-blue-600 text-white w-6 h-6 rounded-full flex items-center justify-center text-sm font-bold">
                          {instruction.number}
                        </span>
                        <p className="text-lg text-gray-800 font-semibold">चरण {instruction.number}</p>
                      </div>
                      <p className="text-gray-700 leading-relaxed pl-9">
                        {instruction.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Important Note */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6 mb-8">
              <h3 className="text-xl font-bold text-yellow-800 mb-3">
                कृपया ध्यान दें!
              </h3>
              <p className="text-yellow-700 leading-relaxed mb-4">
                Diabosanjivani कोर्स, जो वांछित परिणाम प्राप्त करने के लिए आवश्यक है, 
                व्यक्तिगत रूप से निर्धारित किया जाता है और व्यक्तिगत मामलों में इसे बढ़ाया जा सकता है। 
                हमारे सलाहकार आपको सही थेरेपी ढूंढने में मदद करने में प्रसन्न होंगे।
              </p>
              
              <button className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors duration-300 flex items-center gap-2">
                <Phone size={18} />
                एक कॉल का अनुरोध करें
              </button>
            </div>
          </div>

          {/* Product Image */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-92 h-104 bg-gradient-to-b from-blue-100 to-green-100 rounded-3xl flex items-center justify-center shadow-2xl">
                <div className="text-center">
                  <div className="w-72 h-90 bg-gradient-to-b from-amber-200 to-amber-300 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-lg">
                  <div className="w-700 h-700 md:w-90 md:h-90 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={productImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
                  </div>
                  <p className="text-gray-700 font-bold text-xl mb-2">Diabosanjivani</p>
                  <p className="text-gray-600">प्राकृतिक कैप्सूल</p>
                  <p className="text-sm text-gray-500 mt-2">60 कैप्सूल</p>
                </div>
              </div>

              {/* Usage indicators */}
              <div className="absolute -top-4 -left-4 bg-green-500 text-white px-3 py-2 rounded-full font-semibold text-sm">
                दिन में 2 बार
              </div>
              <div className="absolute -bottom-4 -right-4 bg-blue-500 text-white px-3 py-2 rounded-full font-semibold text-sm">
                30 दिन कोर्स
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UsageInstructions;