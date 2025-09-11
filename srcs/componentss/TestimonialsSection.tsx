// import React from 'react';
// import { Star, Quote, User } from 'lucide-react';

// const TestimonialsSection = () => {
//   const testimonials = [
//     {
//       name: 'Abhinav Raj Ghose',
//       age: 65,
//       title: 'मैं अब काफी बेहतर महसूस कर रहा हूं!',
//       review: 'मैं परिणाम से बहुत प्रसन्न हूं। मेरा ब्लड शुगर स्थिर है और मुझमें अधिक ऊर्जा है। प्रोडक्ट उत्कृष्ट है। मैं इन पौधों को खरीदता था और उन्हें अलग से उपयोग करता था, लेकिन अब मुझे एक ऐसा उत्पाद मिला है जिसमें ये सभी हैं!',
//       rating: 5
//     },
//     {
//       name: 'Ram Gopal',
//       age: 44,
//       title: 'बढ़िया कीमत और बढ़िया परिणाम',
//       review: 'मुझे वास्तव में Diabosanjivani पसंद है! मैं एक और रक्त शर्करा अनुपूरक ले रहा था। यह बहुत अधिक महंगा था, और कोर्स लंबा था। यदि आपके पास कोई पैसा नहीं है, तो यह आपके लिए बहुत अच्छा है! धन्यवाद!',
//       rating: 5
//     },
//     {
//       name: 'Maya Vivek Dalal',
//       age: 48,
//       title: 'अच्छा उत्पाद, और न केवल उच्च चीनी से',
//       review: 'Diabosanjivani के साथ, मुझे उस उच्च शर्करा से छुटकारा मिल गया जिससे मैं 5 वर्षों से पीड़ित था! और मैं अपना वजन कम करने में भी कामयाब रहा। कैप्सूल से पेट में मतली और दर्द नहीं होता है, जैसा कि अन्य एंटीडायबिटिक दवाओं से होता है।',
//       rating: 5
//     },
//     {
//       name: 'Albert Khare',
//       age: 38,
//       title: 'कोर्स ख़त्म हो गया है, लेकिन शुगर अभी भी सामान्य है!',
//       review: 'मैंने लगभग 3 महीने पहले कोर्स किया था। अभी भी नहीं बढ़ रही चीनी! यह सचमुच बहुत अच्छा है, डायबिटीज रोगी मुझे समझेंगे। पूरे शरीर में खुजली बंद हो गई, प्यास गायब हो गई, चिड़चिड़ाहट गायब हो गई। सामान्य तौर पर, मैं बिल्कुल स्वस्थ महसूस करता हूँ!',
//       rating: 5
//     }
//   ];

//   const renderStars = (rating: number) => {
//     return Array(rating).fill(0).map((_, i) => (
//       <Star key={i} className="text-yellow-400 fill-current animate-pulse" size={16} style={{animationDelay: `${i * 100}ms`}} />
//     ));
//   };

//   return (
//     <section id="reviews" className="py-16 md:py-20 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
//       {/* Animated background elements */}
//       <div className="absolute inset-0 overflow-hidden">
//         <div className="absolute top-20 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
//         <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
//       </div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-16 relative z-10">
//           <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
//             वास्तविक समीक्षाएँ
//           </h2>
//           <p className="text-xl text-gray-700 animate-fade-in-up animation-delay-200">
//             वास्तविक परिणाम जिन्होंने जीवन बदल दिया
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8 relative z-10">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up" style={{animationDelay: `${index * 200}ms`}}>
//               {/* Quote Icon */}
//               <div className="flex justify-between items-start mb-4">
//                 <Quote className="text-blue-200 animate-pulse" size={40} />
//                 <div className="flex gap-1">
//                   {renderStars(testimonial.rating)}
//                 </div>
//               </div>

//               {/* Title */}
//               <h3 className="text-xl font-bold text-gray-900 mb-4 animate-fade-in">
//                 {testimonial.title}
//               </h3>

//               {/* Review */}
//               <p className="text-gray-700 leading-relaxed mb-6">
//                 {testimonial.review}
//               </p>

//               {/* Customer Info */}
//               <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
//                 <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center animate-pulse-slow">
//                   <User className="text-white" size={20} />
//                 </div>
//                 <div>
//                   <p className="font-semibold text-gray-900">{testimonial.name}</p>
//                   <p className="text-sm text-gray-500">{testimonial.age} वर्ष</p>
//                 </div>
//               </div>
//             </div>
//           ))}
//         </div>

//         {/* Bottom Stats */}
//         <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
//           <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up">
//             <div className="text-3xl font-bold text-blue-600 mb-2 animate-bounce-slow">10,000+</div>
//             <p className="text-gray-600">संतुष्ट ग्राहक</p>
//           </div>
//           <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-200">
//             <div className="text-3xl font-bold text-green-600 mb-2 animate-bounce-slow">98%</div>
//             <p className="text-gray-600">सफलता दर</p>
//           </div>
//           <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-400">
//             <div className="text-3xl font-bold text-purple-600 mb-2 animate-bounce-slow">5⭐</div>
//             <p className="text-gray-600">औसत रेटिंग</p>
//           </div>
//           <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-600">
//             <div className="text-3xl font-bold text-orange-600 mb-2 animate-bounce-slow">24/7</div>
//             <p className="text-gray-600">सहायता</p>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;

import React from 'react';
import { Star, User } from 'lucide-react';

// Import customer images — make sure these files exist in your assets folder
import abhinavImage from '../assets/avatar-1.png';   // adjust path/extension
import ramImage from '../assets/avatar-2.png';
import mayaImage from '../assets/avatar-3.png';
import albertImage from '../assets/avatar-4.png';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Abhinav Raj Ghose',
      age: 65,
      title: 'मैं अब काफी बेहतर महसूस कर रहा हूं!',
      review: 'मैं परिणाम से बहुत प्रसन्न हूं। मेरा ब्लड शुगर स्थिर है और मुझमें अधिक ऊर्जा है। प्रोडक्ट उत्कृष्ट है। मैं इन पौधों को खरीदता था और उन्हें अलग से उपयोग करता था, लेकिन अब मुझे एक ऐसा उत्पाद मिला है जिसमें ये सभी हैं!',
      rating: 5,
      image: abhinavImage
    },
    {
      name: 'Ram Gopal',
      age: 44,
      title: 'बढ़िया कीमत और बढ़िया परिणाम',
      review: 'मुझे वास्तव में Diabosanjivani पसंद है! मैं एक और रक्त शर्करा अनुपूरक ले रहा था। यह बहुत अधिक महंगा था, और कोर्स लंबा था। यदि आपके पास कोई पैसा नहीं है, तो यह आपके लिए बहुत अच्छा है! धन्यवाद!',
      rating: 5,
      image: ramImage
    },
    {
      name: 'Maya Vivek Dalal',
      age: 48,
      title: 'अच्छा उत्पाद, और न केवल उच्च चीनी से',
      review: 'Diabosanjivani के साथ, मुझे उस उच्च शर्करा से छुटकारा मिल गया जिससे मैं 5 वर्षों से पीड़ित था! और मैं अपना वजन कम करने में भी कामयाब रहा। कैप्सूल से पेट में मतली और दर्द नहीं होता है, जैसा कि अन्य एंटीडायबिटिक दवाओं से होता है।',
      rating: 5,
      image: mayaImage
    },
    {
      name: 'Albert Khare',
      age: 38,
      title: 'कोर्स ख़त्म हो गया है, लेकिन शुगर अभी भी सामान्य है!',
      review: 'मैंने लगभग 3 महीने पहले कोर्स किया था। अभी भी नहीं बढ़ रही चीनी! यह सचमुच बहुत अच्छा है, डायबिटीज रोगी मुझे समझेंगे। पूरे शरीर में खुजली बंद हो गई, प्यास गायब हो गई, चिड़चिड़ाहट गायब हो गई। सामान्य तौर पर, मैं बिल्कुल स्वस्थ महसूस करता हूँ!',
      rating: 5,
      image: albertImage
    }
  ];

  const renderStars = (rating: number) => {
    return Array(rating).fill(0).map((_, i) => (
      <Star key={i} className="text-yellow-400 fill-current animate-pulse" size={16} style={{animationDelay: `${i * 100}ms`}} />
    ));
  };

  return (
    <section id="reviews" className="py-16 md:py-20 bg-gradient-to-br from-green-50 to-blue-50 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-32 h-32 bg-green-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-200 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16 relative z-10">
          <h2 className="text-2xl md:text-4xl font-bold text-gray-900 mb-4 animate-fade-in-up">
            वास्तविक समीक्षाएँ
          </h2>
          <p className="text-xl text-gray-700 animate-fade-in-up animation-delay-200">
            वास्तविक परिणाम जिन्होंने जीवन बदल दिया
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 relative z-10">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-white p-6 md:p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-500 transform hover:scale-105 animate-fade-in-up" style={{animationDelay: `${index * 200}ms`}}>
              
              {/* Replace Quote Icon with Customer Image */}
              <div className="flex justify-between items-start mb-4">
                <div className="w-16 h-16 md:w-20 md:h-20 rounded-full overflow-hidden border-2 border-gray-200 shadow-md hover:shadow-lg transition-shadow duration-300">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-300" 
                  />
                </div>
                <div className="flex gap-1">
                  {renderStars(testimonial.rating)}
                </div>
              </div>

              {/* Title */}
              <h3 className="text-base font-bold text-gray-900 mb-4 animate-fade-in">
                {testimonial.title}
              </h3>

              {/* Review */}
              <p className="text-sm text-gray-700 leading-relaxed mb-6">
                {testimonial.review}
              </p>

              {/* Customer Info — Optional: you can remove this if redundant */}
              <div className="flex items-center gap-3 pt-4 border-t border-gray-200">
                <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                  <User className="text-white" size={16} />
                </div>
                <div>
                  <p className="font-semibold text-gray-900">{testimonial.name}</p>
                  <p className="text-sm text-gray-500">{testimonial.age} वर्ष</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Stats */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 relative z-10">
          <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up">
            <div className="text-xl font-bold text-blue-600 mb-2 animate-bounce-slow">10,000+</div>
            <p className="text-gray-600">संतुष्ट ग्राहक</p>
          </div>
          <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-200">
            <div className="text-xl font-bold text-green-600 mb-2 animate-bounce-slow">98%</div>
            <p className="text-gray-600">सफलता दर</p>
          </div>
          <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-400">
            <div className="text-xl font-bold text-purple-600 mb-2 animate-bounce-slow">5⭐</div>
            <p className="text-gray-600">औसत रेटिंग</p>
          </div>
          <div className="bg-white p-6 rounded-xl text-center shadow-lg hover:shadow-xl transition-all duration-300 transform hover:scale-105 animate-fade-in-up animation-delay-600">
            <div className="text-xl font-bold text-orange-600 mb-2 animate-bounce-slow">24/7</div>
            <p className="text-gray-600">सहायता</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;