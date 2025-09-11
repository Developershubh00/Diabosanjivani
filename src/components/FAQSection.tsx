// import React, { useState } from 'react';
// import OwnerImage from '../assets/faq.jpg';

// const FAQSection = () => {
//   const [openFAQ, setOpenFAQ] = useState<number | null>(0);

//   const faqs = [
//     {
//       question: 'मैं बहुत बूढ़ा हूं, क्या Diabosanjivani मेरी उम्र में मदद करेगा?',
//       answer: 'हां, Diabosanjivani सभी उम्र के लोगों के लिए सुरक्षित और प्रभावी है। इसमें प्राकृतिक तत्व हैं जो धीरे-धीरे काम करते हैं और किसी भी उम्र में रक्त शर्करा को नियंत्रित करने में मदद करते हैं।'
//     },
//     {
//       question: 'क्या Diabosanjivani सुरक्षित है?',
//       answer: 'जी हां, Diabosanjivani पूरी तरह से प्राकृतिक तत्वों से बनाया गया है और इसके कोई हानिकारक दुष्प्रभाव नहीं हैं। यह FDA अप्रूव्ड फैसिलिटी में बनाया जाता है।'
//     },
//     {
//       question: 'परिणाम देखने के लिए मुझे इसे कितना समय लेना चाहिए?',
//       answer: 'आमतौर पर पहले सप्ताह से ही सुधार दिखने लगता है। पूरे परिणाम के लिए 30 दिन का कोर्स अनुशंसित है।'
//     },
//     {
//       question: 'मुझे कितने पैक ऑर्डर करने चाहिए?',
//       answer: 'बेहतर परिणामों के लिए कम से कम 3 महीने का कोर्स लेने की सलाह दी जाती है। इससे आपके शरीर में स्थायी सुधार होता है।'
//     },
//     {
//       question: 'Diabosanjivani लेने का सबसे अच्छा तरीका क्या है?',
//       answer: 'दिन में 2 बार, सुबह और शाम भोजन के साथ 1-1 कैप्सूल लें। पानी के साथ निगलें और नियमित समय पर लेने की कोशिश करें।'
//     },
//     {
//       question: 'मुझे यह कितनी जल्दी प्राप्त होगा?',
//       answer: 'ऑर्डर करने के 24-48 घंटे के भीतर आपका पैकेज शिप हो जाता है। आमतौर पर 3-5 दिन में डिलिवरी हो जाती है।'
//     },
//     {
//       question: 'क्या यह संभव है कि मैं खरीदारी के लिए भुगतान कर दूं, लेकिन Diabosanjivani वितरित नहीं किया जाएगा?',
//       answer: 'बिल्कुल नहीं। हम Cash on Delivery (COD) की सुविधा देते हैं, जिसका मतलब है कि आप तब भुगतान करते हैं जब प्रोडक्ट आपके घर पहुंचे।'
//     }
//   ];

//   const toggleFAQ = (index: number) => {
//     setOpenFAQ(openFAQ === index ? null : index);
//   };

//   return (
//     <section className="py-12 md:py-16 bg-gray-100">
//       <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4">
//             सामान्य प्रश्न
//           </h2>
//         </div>

//         <div className="space-y-4 mb-12">
//           {faqs.map((faq, index) => (
//             <div key={index} className="bg-white rounded-xl overflow-hidden shadow-sm">
//               <button
//                 onClick={() => toggleFAQ(index)}
//                 className="w-full p-6 text-left hover:bg-gray-50 transition-colors duration-200"
//               >
//                 <h3 className="text-lg font-semibold text-indigo-900">
//                   {faq.question}
//                 </h3>
//               </button>
              
//               {openFAQ === index && (
//                 <div className="px-6 pb-6">
//                   <p className="text-gray-700 leading-relaxed">
//                     {faq.answer}
//                   </p>
//                 </div>
//               )}
//             </div>
//           ))}
//         </div>

//         {/* Expert Info */}
//         <div className="bg-white p-8 rounded-2xl text-center shadow-sm">
//           <div className="w-20 h-20 bg-gradient-to-br from-orange-200 to-orange-300 rounded-full flex items-center justify-center mx-auto mb-4">
//           <div className="w-70 h-70 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
//                       <img 
//                          src={OwnerImage} 
//                          alt="Diabosanjivani Product" 
//                        className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
//                        />
//                      </div>
//           </div>
//           <h3 className="text-xl font-bold text-indigo-900 mb-2">
//             Raju Mahmood Khurana,
//           </h3>
//           <p className="text-gray-600">
//             एंडोक्रिनोलॉजी में विशेषज्ञ
//           </p>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FAQSection;

// import React, { useState } from 'react';
// import { Plus, Minus } from 'lucide-react';


// import ManImage from '../assets/faq.jpg';

// const FAQSection = () => {
//   const [openFAQ, setOpenFAQ] = useState<number | null>(null);

//   const faqs = [
//     {
//       question: 'मैं बहुत बूढ़ा हूं, क्या Diabosanjivani मेरी उम्र में मदद करेगा?',
//       answer: 'हां, Diabosanjivani सभी उम्र के लोगों के लिए सुरक्षित और प्रभावी है। इसमें प्राकृतिक तत्व हैं जो धीरे-धीरे काम करते हैं और किसी भी उम्र में रक्त शर्करा को नियंत्रित करने में मदद करते हैं।'
//     },
//     {
//       question: 'क्या Diabosanjivani सुरक्षित है?',
//       answer: 'जी हां, Diabosanjivani पूरी तरह से प्राकृतिक तत्वों से बनाया गया है और इसके कोई हानिकारक दुष्प्रभाव नहीं हैं। यह FDA अप्रूव्ड फैसिलिटी में बनाया जाता है।'
//     },
//     {
//       question: 'परिणाम देखने के लिए मुझे इसे कितना समय लेना चाहिए?',
//       answer: 'आमतौर पर पहले सप्ताह से ही सुधार दिखने लगता है। पूरे परिणाम के लिए 30 दिन का कोर्स अनुशंसित है।'
//     },
//     {
//       question: 'मुझे कितने पैक ऑर्डर करने चाहिए?',
//       answer: 'बेहतर परिणामों के लिए कम से कम 3 महीने का कोर्स लेने की सलाह दी जाती है। इससे आपके शरीर में स्थायी सुधार होता है।'
//     },
//     {
//       question: 'Diabosanjivani लेने का सबसे अच्छा तरीका क्या है?',
//       answer: 'दिन में 2 बार, सुबह और शाम भोजन के साथ 1-1 कैप्सूल लें। पानी के साथ निगलें और नियमित समय पर लेने की कोशिश करें।'
//     },
//     {
//       question: 'मुझे यह कितनी जल्दी प्राप्त होगा?',
//       answer: 'ऑर्डर करने के 24-48 घंटे के भीतर आपका पैकेज शिप हो जाता है। आमतौर पर 3-5 दिन में डिलिवरी हो जाती है।'
//     },
//     {
//       question: 'क्या यह संभव है कि मैं खरीदारी के लिए भुगतान कर दूं, लेकिन Diabosanjivani वितरित नहीं किया जाएगा?',
//       answer: 'बिल्कुल नहीं। हम Cash on Delivery (COD) की सुविधा देते हैं, जिसका मतलब है कि आप तब भुगतान करते हैं जब प्रोडक्ट आपके घर पहुंचे।'
//     }
//   ];

//   const toggleFAQ = (index: number) => {
//     setOpenFAQ(openFAQ === index ? null : index);
//   };

//   return (
//     <section className="min-h-screen bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 py-12 px-4 sm:px-6 lg:px-8">
//       <div className="max-w-7xl mx-auto">
//         <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
          
//           {/* FAQ Section */}
//           <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-6 sm:p-8 lg:p-10">
//             <div className="space-y-4">
//               {faqs.map((faq, index) => (
//                 <div key={index} className="border-b border-white/20 last:border-b-0">
//                   <button
//                     onClick={() => toggleFAQ(index)}
//                     className="w-full py-4 sm:py-6 text-left flex items-center justify-between group hover:opacity-80 transition-opacity duration-200"
//                   >
//                     <h3 className="text-white text-base sm:text-lg font-medium leading-relaxed pr-4">
//                       {faq.question}
//                     </h3>
//                     <div className="flex-shrink-0">
//                       {openFAQ === index ? (
//                         <Minus className="w-6 h-6 text-red-400" />
//                       ) : (
//                         <Plus className="w-6 h-6 text-red-400" />
//                       )}
//                     </div>
//                   </button>
                  
//                   {openFAQ === index && (
//                     <div className="pb-6 animate-in slide-in-from-top-2 duration-300">
//                       <p className="text-white/90 text-sm sm:text-base leading-relaxed">
//                         {faq.answer}
//                       </p>
//                     </div>
//                   )}
//                 </div>
//               ))}
//             </div>
//           </div>

//           {/* Expert Info Section */}
//           <div className="flex flex-col items-center justify-center lg:sticky lg:top-8">
//             <div className="text-center">
//               {/* Expert Image */}
//               <div className="relative mb-6">
//                 <div className="w-48 h-48 sm:w-56 sm:h-56 lg:w-64 lg:h-64 mx-auto rounded-2xl overflow-hidden shadow-2xl">
//                   {/* Replace this div with your actual image */}
//                   <div className="w-full h-full bg-gradient-to-br from-gray-300 to-gray-500 flex items-center justify-center">
                    
//                     <img 
//                       src={ManImage} 
//                       alt="Raju Mahmood Khurana" 
//                       className="w-full h-full object-cover"
//                     />
//                     <div className="w-32 h-32 bg-gray-400 rounded-full flex items-center justify-center">
//                       <svg className="w-16 h-16 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
//                         <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
//                       </svg>
//                     </div>
//                   </div>
//                 </div>
//                 {/* Professional badge/overlay */}
//                 <div className="absolute -bottom-2 -right-2 bg-white rounded-full p-2 shadow-lg">
//                   <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
//                     <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 20 20">
//                       <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
//                     </svg>
//                   </div>
//                 </div>
//               </div>
              
//               {/* Expert Details */}
//               <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 sm:p-8">
//                 <h3 className="text-white text-xl sm:text-2xl font-semibold mb-2">
//                   Raju Mahmood Khurana,
//                 </h3>
//                 <p className="text-white/80 text-sm sm:text-base mb-4">
//                   एंडोक्रिनोलॉजी में विशेषज्ञ
//                 </p>
//                 <div className="flex items-center justify-center space-x-2">
//                   <div className="flex text-yellow-400">
//                     {[...Array(5)].map((_, i) => (
//                       <svg key={i} className="w-4 h-4 fill-current" viewBox="0 0 20 20">
//                         <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
//                       </svg>
//                     ))}
//                   </div>
//                   <span className="text-white/80 text-sm">Expert Endocrinologist</span>
//                 </div>
//               </div>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default FAQSection;

import React, { useState } from 'react';

// Replace with your actual import
import ManImage from '../assets/faq.jpg';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(null);

  const faqs = [
    {
      question: 'मैं बहुत बूढ़ा हूं, क्या Diabosanjivani मेरी उम्र में मदद करेगा?',
      answer: 'हां, Diabosanjivani सभी उम्र के लोगों के लिए सुरक्षित और प्रभावी है। इसमें प्राकृतिक तत्व हैं जो धीरे-धीरे काम करते हैं और किसी भी उम्र में रक्त शर्करा को नियंत्रित करने में मदद करते हैं।'
    },
    {
      question: 'क्या Diabosanjivani सुरक्षित है?',
      answer: 'जी हां, Diabosanjivani पूरी तरह से प्राकृतिक तत्वों से बनाया गया है और इसके कोई हानिकारक दुष्प्रभाव नहीं हैं। यह FDA अप्रूव्ड फैसिलिटी में बनाया जाता है।'
    },
    {
      question: 'परिणाम देखने के लिए मुझे इसे कितना समय लेना चाहिए?',
      answer: 'आमतौर पर पहले सप्ताह से ही सुधार दिखने लगता है। पूरे परिणाम के लिए 30 दिन का कोर्स अनुशंसित है।'
    },
    {
      question: 'मुझे कितने पैक ऑर्डर करने चाहिए?',
      answer: 'बेहतर परिणामों के लिए कम से कम 3 महीने का कोर्स लेने की सलाह दी जाती है। इससे आपके शरीर में स्थायी सुधार होता है।'
    },
    {
      question: 'Diabosanjivani लेने का सबसे अच्छा तरीका क्या है?',
      answer: 'दिन में 2 बार, सुबह और शाम भोजन के साथ 1-1 कैप्सूल लें। पानी के साथ निगलें और नियमित समय पर लेने की कोशिश करें।'
    },
    {
      question: 'मुझे यह कितनी जल्दी प्राप्त होगा?',
      answer: 'ऑर्डर करने के 24-48 घंटे के भीतर आपका पैकेज शिप हो जाता है। आमतौर पर 3-5 दिन में डिलिवरी हो जाती है।'
    },
    {
      question: 'क्या यह संभव है कि मैं खरीदारी के लिए भुगतान कर दूं, लेकिन Diabosanjivani वितरित नहीं किया जाएगा?',
      answer: 'बिल्कुल नहीं। हम Cash on Delivery (COD) की सुविधा देते हैं, जिसका मतलब है कि आप तब भुगतान करते हैं जब प्रोडक्ट आपके घर पहुंचे।'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <div className="bg-indigo-900 px-4 py-8">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-8">
          
          {/* FAQ Section */}
          <div className="bg-white/20 rounded-3xl p-8">
            <div className="space-y-1">
              {faqs.map((faq, index) => (
                <div key={index}>
                  <button
                    onClick={() => toggleFAQ(index)}
                    className="w-full py-6 text-left flex justify-between items-center border-b border-white/20"
                  >
                    <span className="text-white font-medium text-lg pr-4">
                      {faq.question}
                    </span>
                    <span className="text-red-500 text-2xl font-bold">
                      +
                    </span>
                  </button>
                  
                  {openFAQ === index && (
                    <div className="py-4 text-white/90">
                      {faq.answer}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Expert Section */}
          <div className="flex items-center justify-center">
            <div className="text-center">
              <div className="w-80 h-96 bg-gray-200 rounded-2xl mb-6 overflow-hidden">
                {/* Replace this div with your actual image */}
                <div className="w-full h-full bg-gray-300 flex items-center justify-center">
                  
                  <img 
                    src={ManImage} 
                    alt="Raju Mahmood Khurana" 
                    className="w-full h-full object-cover"
                  />
                 
                  <span className="text-gray-600">Expert Image</span>
                </div>
              </div>
              
              <div className="bg-indigo-900 rounded-2xl p-4 text-center">
                <h3 className="text-white text-xl font-semibold">
                  Raju Mahmood Khurana,
                </h3>
                <p className="text-white/80 text-sm">
                  एंडोक्रिनोलॉजी में विशेषज्ञ
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQSection;