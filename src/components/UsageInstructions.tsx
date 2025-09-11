import React from 'react';
import productImage from '../assets/Diabosanjivani.png';  

const UsageInstructions = () => {
  const instructions = [
    'भोजन के साथ प्रतिदिन 2 बार 1 कैप्सूल लें।',
    'प्रवेश का अनुशंसित कोर्स 30 दिन का है।',
    'अन्य दवाओं के साथ संयुक्त उपयोग के लिए कोई मतभेद नहीं हैं।'
  ];

  return (
    <section className="py-12 md:py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-8">
              Diabosanjivani कैसे लें
            </h2>

            <div className="space-y-6 mb-8">
              {instructions.map((instruction, index) => (
                <div key={index} className="flex items-start gap-4">
                  <div className="w-8 h-8 bg-indigo-900 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
                    {index + 1}
                  </div>
                  <p className="text-gray-700 leading-relaxed pt-1">
                    {instruction}
                  </p>
                </div>
              ))}
            </div>

            {/* Important Note */}
            <div className="bg-yellow-50 border-l-4 border-yellow-400 p-6">
              <h3 className="text-xl font-bold text-yellow-800 mb-3">
                कृपया ध्यान दें!
              </h3>
              <p className="text-yellow-700 leading-relaxed mb-4">
                Diabosanjivani कोर्स, जो वांछित परिणाम प्राप्त करने के लिए आवश्यक है, 
                व्यक्तिगत रूप से निर्धारित किया जाता है और व्यक्तिगत मामलों में इसे बढ़ाया जा सकता है। 
                हमारे सलाहकार आपको सही थेरेपी ढूंढने में मदद करने में प्रसन्न होंगे।
              </p>
              
              <button className="bg-yellow-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-yellow-700 transition-colors duration-300">
                एक कॉल का अनुरोध करें
              </button>
            </div>
          </div>

          {/* Right - Product Image */}
          <div className="flex justify-center">
            <div className="w-full max-w-sm">
              {/* Product Bottle Placeholder */}
              <div className="w-full h-96 bg-white rounded-2xl flex items-center justify-center shadow-lg">
              <div className="w-48 h-96 md:w-56 md:h-96 flex items-center justify-center ">
                <div className="w-48 h-64 md:w-56 md:h-96 flex items-center justify-center">
                <img 
                src={productImage} 
                alt="Diabosanjivani Product" 
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-500" 
              />
            </div>
            </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UsageInstructions;