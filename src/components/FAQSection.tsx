import React, { useState } from 'react';
import { ChevronDown, ChevronUp, HelpCircle } from 'lucide-react';
import OwnerImage from '../assets/faq.jpg';

const FAQSection = () => {
  const [openFAQ, setOpenFAQ] = useState<number | null>(0);

  const faqs = [
    {
      question: 'मैं बहुत बूढ़ा हूं, क्या Diabosanjivani मेरी उम्र में मदद करेगा?',
      answer: 'हां, Diabosanjivani सभी उम्र के लोगों के लिए सुरक्षित और प्रभावी है। इसमें प्राकृतिक तत्व हैं जो धीरे-धीरे काम करते हैं और किसी भी उम्र में रक्त शर्करा को नियंत्रित करने में मदद करते हैं। बुजुर्गों में भी इसके बेहतरीन परिणाम देखे गए हैं।'
    },
    {
      question: 'क्या Diabosanjivani सुरक्षित है?',
      answer: 'जी हां, Diabosanjivani पूरी तरह से प्राकृतिक तत्वों से बनाया गया है और इसके कोई हानिकारक दुष्प्रभाव नहीं हैं। यह FDA अप्रूव्ड फैसिलिटी में बनाया जाता है और सभी गुणवत्ता मानकों को पूरा करता है। हजारों लोग इसका सफलतापूर्वक उपयोग कर चुके हैं।'
    },
    {
      question: 'परिणाम देखने के लिए मुझे इसे कितना समय लेना चाहिए?',
      answer: 'आमतौर पर पहले सप्ताह से ही सुधार दिखने लगता है। पूरे परिणाम के लिए 30 दिन का कोर्स अनुशंसित है। कुछ लोगों को 15-20 दिन में ही महत्वपूर्ण सुधार दिखता है, जबकि कुछ को पूरा कोर्स लेना पड़ता है।'
    },
    {
      question: 'मुझे कितने पैक ऑर्डर करने चाहिए?',
      answer: 'बेहतर परिणामों के लिए कम से कम 3 महीने का कोर्स लेने की सलाह दी जाती है। इससे आपके शरीर में स्थायी सुधार होता है। एक पैक में 30 दिन की दवा होती है, इसलिए 3 पैक ऑर्डर करना सबसे अच्छा विकल्प है।'
    },
    {
      question: 'Diabosanjivani लेने का सबसे अच्छा तरीका क्या है?',
      answer: 'दिन में 2 बार, सुबह और शाम भोजन के साथ 1-1 कैप्सूल लें। पानी के साथ निगलें और नियमित समय पर लेने की कोशिश करें। खाली पेट न लें और भरपूर पानी पिएं।'
    },
    {
      question: 'मुझे यह कितनी जल्दी प्राप्त होगा?',
      answer: 'ऑर्डर करने के 24-48 घंटे के भीतर आपका पैकेज शिप हो जाता है। आमतौर पर 3-5 दिन में डिलिवरी हो जाती है। कुछ दूरदराज के क्षेत्रों में 7 दिन तक का समय लग सकता है।'
    },
    {
      question: 'क्या यह संभव है कि मैं खरीदारी के लिए भुगतान कर दूं, लेकिन Diabosanjivani वितरित नहीं किया जाएगा?',
      answer: 'बिल्कुल नहीं। हम Cash on Delivery (COD) की सुविधा देते हैं, जिसका मतलब है कि आप तब भुगतान करते हैं जब प्रोडक्ट आपके घर पहुंचे। अगर आप ऑनलाइन भुगतान करते हैं तो भी हमारी 100% मनी बैक गारंटी है।'
    }
  ];

  const toggleFAQ = (index: number) => {
    setOpenFAQ(openFAQ === index ? null : index);
  };

  return (
    <section className="py-16 md:py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="flex items-center justify-center gap-3 mb-4">
            <HelpCircle className="text-blue-600" size={32} />
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
              सामान्य प्रश्न
            </h2>
          </div>
          <p className="text-lg text-gray-600">
            आपके मन में आने वाले सभी सवालों के जवाब
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div key={index} className="bg-gray-50 rounded-xl overflow-hidden">
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full p-6 text-left flex items-center justify-between hover:bg-gray-100 transition-colors duration-200"
              >
                <h3 className="text-lg font-semibold text-gray-900 pr-4">
                  {faq.question}
                </h3>
                {openFAQ === index ? (
                  <ChevronUp className="text-blue-600 flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                )}
              </button>
              
              {openFAQ === index && (
                <div className="px-6 pb-6">
                  <p className="text-gray-700 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Expert Info */}
        <div className="mt-12 bg-blue-50 p-8 rounded-2xl text-center">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
          <div className="w-70 h-70 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={OwnerImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            Dr. Raju Mahmood Khurana
          </h3>
          <p className="text-blue-600 font-semibold">
            एंडोक्रिनोलॉजी में विशेषज्ञ
          </p>
          <p className="text-gray-600 mt-2">
            20+ वर्षों का अनुभव | 10,000+ सफल उपचार
          </p>
        </div>
      </div>
    </section>
  );
};

export default FAQSection;