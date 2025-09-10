import React from 'react';
import { Calendar, CheckCircle } from 'lucide-react';
import productImage from '../assets/Diabosanjivani.png';

const HowItWorksSection = () => {
  const weeks = [
    {
      week: 1,
      title: 'सप्ताह 1',
      description: 'रक्त को साफ करने और ग्लूकोज के स्तर को कम करने की प्रक्रिया शुरू होती है। प्यास, बार-बार पेशाब आना और नींद धीरे-धीरे सामान्य हो जाती है।',
      color: 'from-blue-500 to-blue-600'
    },
    {
      week: 2,
      title: 'सप्ताह 2',
      description: 'इंसुलिन के प्रति अग्न्याशय का चयापचय और संवेदनशीलता सामान्य हो जाती है। शरीर में उपयोगी विटामिन और सूक्ष्म तत्वों की कमी पूरी हो जाती है।',
      color: 'from-green-500 to-green-600'
    },
    {
      week: 3,
      title: 'सप्ताह 3',
      description: 'ग्लूकोज संश्लेषण में अवरोध होता है और आंत से रक्त में इसके अवशोषण में कमी आती है। यह इंसुलिन स्राव को उत्तेजित करता है और ऊतक इंसुलिन प्रतिरोध को कम करता है।',
      color: 'from-purple-500 to-purple-600'
    },
    {
      week: 4,
      title: 'सप्ताह 4',
      description: 'रक्त शर्करा का स्तर सामान्य हो जाता है, बिना किसी उछाल के स्थिर अवस्था में पहुंच जाता है। इससे भविष्य में हाइपरग्लेसेमिया का खतरा कम हो जाता है।',
      color: 'from-orange-500 to-red-500'
    }
  ];

  return (
    <section className="py-16 md:py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-6">
            Diabosanjivani कैसे काम करता है
          </h2>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto mb-8">
            डायबिटीज के लिए पारंपरिक फार्मास्युटिकल दवाओं के हालिया अध्ययनों से पता चला है कि 
            उनमें शामिल सक्रिय पदार्थ आंतरिक अंगों: यकृत, हृदय, गुर्दे को गंभीर नुकसान पहुंचा सकते हैं।
          </p>
          
          {/* Product Image Placeholder */}
          <div className="inline-block">
            <div className="w-32 h-40 bg-gradient-to-b from-amber-200 to-amber-300 rounded-2xl flex items-center justify-center shadow-lg">
            <div className="w-70 h-70 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-200 overflow-hidden">
                      <img 
                         src={productImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
            </div>
          </div>
        </div>

        {/* Timeline */}
        <div className="relative">
          {/* Connecting line - hidden on mobile */}
          <div className="hidden md:block absolute left-1/2 transform -translate-x-1/2 w-1 bg-gray-300 h-full"></div>
          
          <div className="space-y-8 md:space-y-16">
            {weeks.map((week, index) => (
              <div key={week.week} className={`flex items-center ${
                index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
              }`}>
                {/* Content */}
                <div className={`w-full md:w-5/12 ${
                  index % 2 === 0 ? 'md:pr-8' : 'md:pl-8'
                }`}>
                  <div className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-shadow duration-300">
                    <div className={`inline-block bg-gradient-to-r ${week.color} text-white px-4 py-2 rounded-full font-bold text-sm mb-4`}>
                      {week.title}
                    </div>
                    <p className="text-gray-700 leading-relaxed text-lg">
                      {week.description}
                    </p>
                  </div>
                </div>

                {/* Timeline dot */}
                <div className="hidden md:flex w-2/12 justify-center">
                  <div className={`w-12 h-12 bg-gradient-to-r ${week.color} rounded-full flex items-center justify-center shadow-lg z-10`}>
                    <CheckCircle className="text-white" size={20} />
                  </div>
                </div>

                {/* Mobile timeline indicator */}
                <div className="md:hidden absolute left-4 top-4">
                  <div className={`w-8 h-8 bg-gradient-to-r ${week.color} rounded-full flex items-center justify-center shadow-lg`}>
                    <span className="text-white font-bold text-sm">{week.week}</span>
                  </div>
                </div>

                {/* Spacer for opposite side on desktop */}
                <div className="hidden md:block w-5/12"></div>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center mt-16">
          <div className="bg-green-100 border border-green-200 p-6 rounded-xl max-w-4xl mx-auto">
            <p className="text-green-800 font-semibold text-lg">
              ✅ प्राकृतिक तरीके से 4 सप्ताह में डायबिटीज को नियंत्रित करें
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;