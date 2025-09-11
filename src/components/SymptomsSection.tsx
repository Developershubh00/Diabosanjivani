import React from 'react';
import Sugar from '../assets/suger.png';

const SymptomsSection = () => {
  const symptoms = [
    {
      icon: '⚖️',
      text: 'तेजी से वजन बढ़ना या तेजी से वजन कम होना, लगातार भूख और प्यास लगना'
    },
    {
      icon: '🚶',
      text: 'जल्दी पेशाब आना'
    },
    {
      icon: '👁️',
      text: 'सूखी, खुजलीदार त्वचा और घाव ठीक से ठीक से न भरना'
    },
    {
      icon: '👀',
      text: 'दृश्य तीक्ष्णता में कमी'
    }
  ];

  return (
    <section id="symptoms" className="py-12 md:py-16 bg-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl md:text-3xl font-bold mb-4">
            <span className="text-red-600 text-3xl">आप सावधान रहेंगे</span>
          </h2>
          <h3 className="text-2xl md:text-2xl font-bold text-indigo-900">
            यदि आपके पास कम से कम एक लक्षण है:
          </h3>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 items-center">
          {/* Left Symptoms */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-900 rounded-full flex items-center justify-center text-white text-2xl">
                {symptoms[0].icon}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {symptoms[0].text}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-900 rounded-full flex items-center justify-center text-white text-2xl">
                {symptoms[1].icon}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {symptoms[1].text}
              </p>
            </div>
          </div>

          {/* Center - Sugar Meter */}
          <div className="flex justify-center">
            <div className="relative">
              {/* Sugar Meter and Pills Placeholder */}
              <div className="w-64 h-48 md:w-128 md:h-80 flex items-center justify-center ">
              <div className="w-full h-full md:w-128 md:h-80  flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={Sugar} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full   hover:scale-105 transition-transform duration-500" 
                       />
                     </div>

              </div>
            </div>
          </div>

          {/* Right Symptoms */}
          <div className="space-y-6">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-900 rounded-full flex items-center justify-center text-white text-xl">
                {symptoms[2].icon}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {symptoms[2].text}
              </p>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 bg-indigo-900 rounded-full flex items-center justify-center text-white text-xl">
                {symptoms[3].icon}
              </div>
              <p className="text-gray-700 leading-relaxed">
                {symptoms[3].text}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SymptomsSection;