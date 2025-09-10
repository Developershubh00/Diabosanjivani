import React from 'react';
import { AlertTriangle, Heart, Brain, LucideKey as Kidney } from 'lucide-react';
import ManImage from '../assets/man.png';

const HealthInfoSection = () => {
  const complications = [
    { icon: Kidney, text: 'गुर्दे की विफलता, पॉल्यूरिया, पायलोनेफ्राइटिस' },
    { icon: Heart, text: 'दिल की विफलता, स्ट्रोक और दिल का दौरा' },
    { icon: Brain, text: 'दर्दनाक मस्तिष्क की चोट, पक्षाघात, हाइपोग्लाइसेमिक कोमा, रेटिनल डिस्ट्रोफी' },
    { icon: AlertTriangle, text: 'ऊंचा कोलेस्ट्रॉल स्तर, एथेरोस्क्लेरोसिस और थ्रोम्बोसिस' },
    { icon: AlertTriangle, text: 'संवहनी क्षति, पोलीन्यूरोपैथी, ट्रॉफिक अल्सर' },
  ];

  return (
    <section id="benefits" className="py-16 md:py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
              पूरे शरीर का स्वास्थ्य <span className="text-red-600">रक्त में शर्करा के स्तर</span> पर निर्भर करता है
            </h2>
            
            <p className="text-lg text-gray-700 mb-8 leading-relaxed">
              डायबिटीज मेलिटस एक जटिल बीमारी है जो तब होती है जब अंतः स्रावी तंत्र बाधित हो जाता है। 
              कोशिकाओं को ऊर्जा मिलना बंद हो जाता है और चयापचय संबंधी विकार उत्पन्न हो जाते हैं।
            </p>

            <div className="bg-red-50 border-l-4 border-red-500 p-6 mb-8">
              <h3 className="text-xl font-bold text-red-800 mb-4">
                शरीर के लिए डायबिटीज के परिणाम विनाशकारी हो सकते हैं:
              </h3>
              
              <div className="space-y-4">
                {complications.map((complication, index) => {
                  const IconComponent = complication.icon;
                  return (
                    <div key={index} className="flex items-start gap-3">
                      <IconComponent className="text-red-600 mt-1 flex-shrink-0" size={20} />
                      <p className="text-gray-700">{complication.text}</p>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Anatomy Illustration */}
          <div className="flex justify-center">
            <div className="relative">
            <div className="w-80 h-96 bg-gradient-to-b from-blue-100 to-blue-200 rounded-3xl flex items-center justify-center shadow-2xl">
              <div className="text-center">
                 {/* Use rectangle container instead of circle */}
               <div className="w-64 h-80 md:w-72 md:h-96 mx-auto mb-6 overflow-hidden rounded-2xl border-2 border-gray-200 shadow-lg">
                 <img 
                  src={ManImage} 
                   alt="Human Body - Diabetes Effects" 
                  className="w-full h-full object-contain rounded-2xl" 
                   />
                </div>
                <p className="text-gray-600 font-medium text-lg">मानव शरीर</p>
                <p className="text-sm text-gray-500">डायबिटीज के प्रभाव</p>
              </div>
            </div>
              
              {/* Warning indicators */}
              <div className="absolute top-4 right-4 bg-red-500 text-white p-2 rounded-full">
                <AlertTriangle size={16} />
              </div>
              <div className="absolute bottom-4 left-4 bg-orange-500 text-white p-2 rounded-full">
                <Heart size={16} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HealthInfoSection;