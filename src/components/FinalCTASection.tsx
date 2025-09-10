import React from 'react';
import { ShoppingCart, Award, Shield, Truck } from 'lucide-react';
import productImage from '../assets/Diabosanjivani.png';

const FinalCTASection = () => {
  const scrollToOrder = () => {
    const element = document.querySelector('#order');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section className="py-16 md:py-20 bg-gradient-to-br from-blue-900 via-purple-900 to-blue-900 text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/30 to-purple-600/30 animate-gradient-x"></div>
        <div className="absolute top-10 right-10 w-64 h-64 bg-yellow-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
        <div className="absolute bottom-10 left-10 w-64 h-64 bg-green-400/20 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Urgency Banner */}
        <div className="text-center mb-8">
          <div className="inline-block bg-red-600 text-white px-8 py-4 rounded-full font-bold text-xl mb-4 animate-pulse">
            ⚡ अंतिम चेतावनी - केवल कुछ घंटे बचे!
          </div>
          <div className="bg-yellow-400 text-black px-6 py-3 rounded-full inline-block font-bold text-lg animate-bounce">
            स्टॉक 95% समाप्त - तुरंत ऑर्डर करें!
          </div>
        </div>
        
        <div className="text-center mb-12 relative z-10">
          <div className="flex items-center justify-center gap-3 mb-6">
            <Award className="text-yellow-400 animate-pulse" size={40} />
            <h2 className="text-3xl md:text-4xl font-bold animate-fade-in-up">
              एंडोक्रिनोलॉजी में विशेषज्ञ
            </h2>
          </div>
          <p className="text-xl text-blue-200 mb-4 animate-fade-in-up animation-delay-200">
            Dr. Raju Mahmood Khurana की अनुशंसा
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
          {/* Content */}
          <div className="animate-fade-in-left">
            <h3 className="text-2xl md:text-3xl font-bold mb-6 animate-fade-in-up">
              <span className="text-red-400 bg-gradient-to-r from-red-400 to-red-500 bg-clip-text text-transparent animate-gradient-x">एकीकृत</span><br />
              के लिए समर्थन <span className="text-yellow-400 bg-gradient-to-r from-yellow-400 to-yellow-500 bg-clip-text text-transparent animate-gradient-x">डायबिटीज</span>
            </h3>
            
            <p className="text-lg mb-8 leading-relaxed text-gray-200 animate-fade-in-up animation-delay-300">
              Diabosanjivani आपके रक्त शर्करा को नियंत्रित करने में मदद करने के लिए प्राकृतिक अर्क की शक्ति को जोड़ता है!
            </p>

            {/* Features */}
            <div className="grid sm:grid-cols-2 gap-4 mb-8 animate-fade-in-up animation-delay-500">
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <Shield className="text-green-400 animate-pulse" size={20} />
                <span>100% प्राकृतिक</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <Truck className="text-blue-400 animate-pulse animation-delay-200" size={20} />
                <span>तेज डिलिवरी</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <Award className="text-yellow-400 animate-pulse animation-delay-400" size={20} />
                <span>डॉक्टर अनुशंसित</span>
              </div>
              <div className="flex items-center gap-3 bg-white/10 p-4 rounded-lg hover:bg-white/20 transition-all duration-300 transform hover:scale-105">
                <Shield className="text-green-400 animate-pulse animation-delay-600" size={20} />
                <span>साइड इफेक्ट फ्री</span>
              </div>
            </div>

            <button
              onClick={scrollToOrder}
              className="bg-gradient-to-r from-red-600 to-red-700 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 flex items-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 animate-bounce-slow relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 translate-x-[-100%] group-hover:translate-x-[200%] transition-transform duration-1000"></div>
              <ShoppingCart size={24} />
              अभी ऑर्डर करें - केवल ₹1,499
            </button>
          </div>

          {/* Product & Pricing */}
          <div className="text-center animate-fade-in-right">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 mb-6 hover:bg-white/15 transition-all duration-500 animate-float">
              {/* Discount Badge */}
              <div className="bg-red-500 text-white px-6 py-3 rounded-full inline-block font-bold text-xl mb-6 animate-pulse">
                छूट 79%
              </div>

              {/* Product Image */}
              <div className="w-40 h-48 bg-gradient-to-b from-amber-200 to-amber-300 rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl hover:shadow-2xl transition-all duration-500 animate-pulse-slow hover:animate-spin-slow">
              <div className="w-700 h-700 md:w-70 md:h-70 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={productImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
              </div>

              {/* Pricing */}
              <div className="mb-6">
                <div className="flex items-center justify-center gap-4 mb-2">
                  <span className="text-3xl text-gray-400 line-through animate-pulse">₹11,857</span>
                  <span className="text-5xl font-bold text-yellow-400 animate-bounce-slow">₹1,499</span>
                </div>
                <p className="text-gray-300">मुफ्त होम डिलिवरी</p>
              </div>

              {/* Guarantee */}
              <div className="bg-green-500 text-white px-4 py-2 rounded-full inline-block font-semibold animate-pulse">
                30 दिन मनी बैक गारंटी
              </div>
            </div>

            <p className="text-sm text-gray-300 animate-fade-in">
              * यह ऑफर सीमित समय के लिए है
            </p>
          </div>
        </div>

        {/* Testimonial Counter */}
        <div className="mt-16 text-center relative z-10">
          <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-8 max-w-2xl mx-auto hover:bg-white/15 transition-all duration-500 animate-fade-in-up">
            <h4 className="text-2xl font-bold mb-4 animate-fade-in">10,000+ संतुष्ट ग्राहक</h4>
            <div className="flex justify-center gap-2 mb-4">
              {Array(5).fill(0).map((_, i) => (
                <span key={i} className="text-yellow-400 text-2xl animate-pulse" style={{animationDelay: `${i * 100}ms`}}>⭐</span>
              ))}
            </div>
            <p className="text-gray-300">
              "मेरा ब्लड शुगर अब पूरी तरह कंट्रोल में है। बहुत अच्छा प्रोडक्ट है।" - राहुल शर्मा
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FinalCTASection;