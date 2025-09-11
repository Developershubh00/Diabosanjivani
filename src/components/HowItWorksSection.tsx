// import React from 'react';
// import productImage from '../assets/Diabosanjivani.png';

// const HowItWorksSection = () => {
//   const weeks = [
//     {
//       week: 1,
//       title: 'सप्ताह 1',
//       description: 'रक्त को साफ करने और ग्लूकोज के स्तर को कम करने की प्रक्रिया शुरू होती है। प्यास, बार-बार पेशाब आना और नींद धीरे-धीरे सामान्य हो जाती है।'
//     },
//     {
//       week: 2,
//       title: 'सप्ताह 2',
//       description: 'इंसुलिन के प्रति अग्न्याशय का चयापचय और संवेदनशीलता सामान्य हो जाती है। शरीर में उपयोगी विटामिन और सूक्ष्म तत्वों की कमी पूरी हो जाती है।'
//     },
//     {
//       week: 3,
//       title: 'सप्ताह 3',
//       description: 'ग्लूकोज संश्लेषण में अवरोध होता है और आंत से रक्त में इसके अवशोषण में कमी आती है। यह इंसुलिन स्राव को उत्तेजित करता है और ऊतक इंसुलिन प्रतिरोध को कम करता है।'
//     },
//     {
//       week: 4,
//       title: 'सप्ताह 4',
//       description: 'रक्त शर्करा का स्तर सामान्य हो जाता है, बिना किसी उछाल के स्थिर अवस्था में पहुंच जाता है। इससे भविष्य में हाइपरग्लेसेमिया का खतरा कम हो जाता है।'
//     }
//   ];

//   return (
//     <section className="py-12 md:py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-6">
//             Diabosanjivani कैसे काम करता है
//           </h2>
//           <p className="text-gray-700 max-w-4xl mx-auto mb-8 leading-relaxed">
//             डायबिटीज के लिए पारंपरिक फार्मास्युटिकल दवाओं के हालिया अध्ययनों से पता चला है कि 
//             उनमें शामिल सक्रिय पदार्थ आंतरिक अंगों: यकृत, हृदय, गुर्दे को गंभीर नुकसान पहुंचा सकते हैं।
//           </p>
          
//           {/* Product Image Placeholder */}
//           <div className="inline-block">
//             <div className="w-24 h-32 bg-gradient-to-b from-gray-300 to-gray-400 rounded-xl flex items-center justify-center shadow-lg">
//               <div className="text-center text-gray-600">
//               <div className="w-70 h-70 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-200 overflow-hidden">
//                       <img 
//                          src={productImage} 
//                          alt="Diabosanjivani Product" 
//                        className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
//                        />
//                 </div>
//             </div>
//           </div>
//         </div>

//         {/* Timeline */}
//         <div className="space-y-8">
//           {weeks.map((week, index) => (
//             <div key={week.week} className="flex items-start gap-6">
//               <div className="flex-shrink-0">
//                 <div className="w-12 h-12 bg-indigo-900 text-white rounded-full flex items-center justify-center font-bold">
//                   {week.week}
//                 </div>
//               </div>
//               <div className="flex-1">
//                 <h3 className="text-xl font-bold text-indigo-900 mb-2">
//                   {week.title}:
//                 </h3>
//                 <p className="text-gray-700 leading-relaxed">
//                   {week.description}
//                 </p>
//               </div>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//     </section>
//   );
// };

// export default HowItWorksSection;

import React from 'react';
import productImage from '../assets/Diabosanjivani.png';

const HowItWorksSection = () => {
  const weeks = [
    {
      week: 1,
      title: 'सप्ताह 1:',
      description: 'रक्त को साफ करने और ग्लूकोज के स्तर को कम करने की प्रक्रिया शुरू होती है। प्यास, बार-बार पेशाब आना और नींद धीरे-धीरे सामान्य हो जाती है।',
      color: 'text-red-500'
    },
    {
      week: 2,
      title: 'सप्ताह 2:',
      description: 'इंसुलिन के प्रति अग्न्याशय का चयापचय और संवेदनशीलता सामान्य हो जाती है। शरीर में उपयोगी विटामिन और सूक्ष्म तत्वों की कमी पूरी हो जाती है।',
      color: 'text-orange-500'
    },
    {
      week: 3,
      title: 'सप्ताह 3:',
      description: 'ग्लूकोज संश्लेषण में अवरोध होता है और आंत से रक्त में इसके अवशोषण में कमी आती है। यह इंसुलिन स्राव को उत्तेजित करता है और ऊतक इंसुलिन प्रतिरोध को कम करता है।',
      color: 'text-yellow-500'
    },
    {
      week: 4,
      title: 'सप्ताह 4:',
      description: 'रक्त शर्करा का स्तर सामान्य हो जाता है, बिना किसी उछाल के स्थिर अवस्था में पहुंच जाता है। इससे भविष्य में हाइपरग्लेसेमिया का खतरा कम हो जाता है।',
      color: 'text-green-500'
    }
  ];

  return (
    <section className="py-12 md:py-16 bg-gradient-to-br from-purple-900 to-indigo-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-white mb-6">
            Diabosanjivani कैसे काम करता है
          </h2>
          <p className="text-white/80 max-w-4xl mx-auto mb-8 leading-relaxed">
            डायबिटीज के लिए पारंपरिक फार्मास्युटिकल दवाओं के हालिया अध्ययनों से पता चला है कि 
            उनमें शामिल सक्रिय पदार्थ आंतरिक अंगों: यकृत, हृदय, गुर्दे को गंभीर नुकसान पहुंचा सकते हैं।
          </p>
          
          {/* Product Image - Big without background */}
          <div className="inline-block mb-8">
            <div className="w-48 h-48 md:w-64 md:h-64 flex items-center justify-center">
              <img 
                src={productImage} 
                alt="Diabosanjivani Product" 
                className="w-full h-full object-contain" 
              />
            </div>
          </div>
        </div>

        {/* Timeline with Arrow */}
        <div className="relative max-w-2xl mx-auto">
          {/* Vertical Line */}
          <div className="absolute left-8 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 via-orange-500 via-yellow-500 to-green-500"></div>
          
          {weeks.map((week, index) => (
            <div key={week.week} className="relative flex items-start mb-12">
              {/* Circle on the line */}
              <div className="absolute left-6 w-6 h-6 rounded-full bg-indigo-900 border-4 border-white z-10 flex items-center justify-center">
        <div className={`w-4 h-4 rounded-full ${week.color.replace('text-', 'bg-')}`}></div>
      </div>
              
              {/* Content */}
              <div className="ml-20 text-left">
                <h3 className={`text-2xl font-bold mb-3 ${week.color}`}>
                  {week.title}
                </h3>
                <p className="text-white/90 leading-relaxed text-lg">
                  {week.description}
                </p>
              </div>
            </div>
          ))}
          
          {/* Down Arrow at the end */}
          {/* <div className="absolute left-4 -bottom-6 w-8 h-8 flex items-center justify-center">
            <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
            </svg>
          </div>
          
          <div className="absolute left-2 -bottom-2 w-12 h-12 flex items-center justify-center">
            <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
            </svg>
          </div> */}
          <div className="absolute left-4 -bottom-6 w-8 h-8 flex items-center justify-center">
    <svg className="w-8 h-8 text-green-500" fill="currentColor" viewBox="0 0 24 24">
      <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/>
    </svg>
  </div>

  <div className="absolute left-2 -bottom-2 w-12 h-12 flex items-center justify-center">
    <svg className="w-12 h-12 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M19 14l-7 7m0 0l-7-7m7 7V3"/>
    </svg>
  </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;

