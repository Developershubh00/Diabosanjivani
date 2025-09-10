import React from 'react';
import { AlertCircle, Scale, Droplets, Eye, Zap } from 'lucide-react';

const SymptomsSection = () => {
  const symptoms = [
    {
      icon: Scale,
      text: 'तेजी से वजन बढ़ना या तेजी से वजन कम होना, लगातार भूख और प्यास लगना'
    },
    {
      icon: Droplets,
      text: 'सूखी, खुजलीदार त्वचा और घाव धीक से न भरना'
    },
    {
      icon: Zap,
      text: 'जल्दी पेशाब आना'
    },
    {
      icon: Eye,
      text: 'दृश्य तीक्ष्णता में कमी'
    }
  ];

  return (
    <section id="symptoms" className="py-16 md:py-20 bg-gradient-to-br from-orange-50 to-red-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <AlertCircle className="text-orange-600" size={32} />
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
                आप सावधान रहेंगे
              </h2>
            </div>
            
            <p className="text-xl text-gray-700 mb-8 font-semibold">
              यदि आपके पास कम से कम एक लक्षण है:
            </p>

            <div className="space-y-6">
              {symptoms.map((symptom, index) => {
                const IconComponent = symptom.icon;
                return (
                  <div key={index} className="bg-white p-6 rounded-xl shadow-md hover:shadow-lg transition-shadow duration-300">
                    <div className="flex items-start gap-4">
                      <div className="bg-orange-100 p-3 rounded-full flex-shrink-0">
                        <IconComponent className="text-orange-600" size={24} />
                      </div>
                      <p className="text-gray-700 text-lg leading-relaxed">
                        {symptom.text}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8 bg-orange-100 border border-orange-200 p-6 rounded-xl">
              <p className="text-orange-800 font-semibold text-center">
                ⚠️ इन लक्षणों की अनदेखी न करें - तुरंत कार्रवाई करें!
              </p>
            </div>
          </div>

          {/* Sugar Meter Illustration */}
          <div className="flex justify-center">
            <div className="relative">
              <div className="w-80 h-80 bg-gradient-to-b from-white to-gray-100 rounded-3xl flex items-center justify-center shadow-2xl border-4 border-gray-200">
                <div className="text-center">
                  <div className="text-6xl mb-4">🩸</div>
                  <div className="bg-red-500 text-white px-6 py-3 rounded-full font-bold text-2xl mb-2">
                    250 mg/dL
                  </div>
                  <p className="text-gray-600 font-medium">रक्त शर्करा</p>
                  <p className="text-sm text-red-500 font-semibold">उच्च स्तर</p>
                </div>
              </div>
              
              {/* Warning pulse animation */}
              <div className="absolute -top-2 -right-2 bg-red-500 text-white p-3 rounded-full animate-pulse">
                <AlertCircle size={20} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SymptomsSection;