// import React from 'react';

// const TestimonialsSection = () => {
//   const testimonials = [
//     {
//       name: 'Abhinav Raj Ghose',
//       age: 65,
//       title: 'मैं अब काफी बेहतर महसूस कर रहा हूं!',
//       review: 'मैं परिणाम से बहुत प्रसन्न हूं। मेरा ब्लड शुगर स्थिर है और मुझमें अधिक ऊर्जा है। प्रोडक्ट उत्कृष्ट है। मैं इन पौधों को खरीदता था और उन्हें अलग से उपयोग करता था, लेकिन अब मुझे एक ऐसा उत्पाद मिला है जिसमें ये सभी हैं!'
//     },
//     {
//       name: 'Ram Gopal',
//       age: 44,
//       title: 'बढ़िया कीमत और बढ़िया परिणाम',
//       review: 'मुझे वास्तव में Diabosanjivani पसंद है! मैं एक और रक्त शर्करा अनुपूरक ले रहा था। यह बहुत अधिक महंगा था, और कोर्स लंबा था। यदि आपके पास कोई पैसा नहीं है, तो यह आपके लिए बहुत अच्छा है! धन्यवाद!'
//     },
//     {
//       name: 'Maya Vivek Dalal',
//       age: 48,
//       title: 'अच्छा उत्पाद, और न केवल उच्च चीनी से',
//       review: 'Diabosanjivani के साथ, मुझे उस उच्च शर्करा से छुटकारा मिल गया जिससे मैं 5 वर्षों से पीड़ित था! और मैं अपना वजन कम करने में भी कामयाब रहा। कैप्सूल से पेट में मतली और दर्द नहीं होता है, जैसा कि अन्य एंटीडायबिटिक दवाओं से होता है।'
//     },
//     {
//       name: 'Albert Khare',
//       age: 38,
//       title: 'कोर्स ख़त्म हो गया है, लेकिन शुगर अभी भी सामान्य है!',
//       review: 'मैंने लगभग 3 महीने पहले कोर्स किया था। अभी भी नहीं बढ़ रही चीनी! यह सचमुच बहुत अच्छा है, डायबिटीज रोगी मुझे समझेंगे। पूरे शरीर में खुजली बंद हो गई, प्यास गायब हो गई, चिड़चिड़ाहट गायब हो गई। सामान्य तौर पर, मैं बिल्कुल स्वस्थ महसूस करता हूँ!'
//     }
//   ];

//   return (
//     <section id="reviews" className="py-12 md:py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="text-center mb-12">
//           <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4">
//             वास्तविक समीक्षाएँ
//           </h2>
//           <p className="text-xl text-gray-700">
//             वास्तविक परिणाम जिन्होंने जीवन बदल दिया
//           </p>
//         </div>

//         <div className="grid md:grid-cols-2 gap-8">
//           {testimonials.map((testimonial, index) => (
//             <div key={index} className="bg-gray-50 p-6 md:p-8 rounded-2xl">
//               {/* Customer Image Placeholder */}
//               <div className="flex items-start gap-4 mb-4">
//                 <div className="w-16 h-16 bg-gradient-to-br from-blue-200 to-green-200 rounded-full flex items-center justify-center flex-shrink-0">
//                   <div className="text-2xl">👤</div>
//                 </div>
//                 <div>
//                   <h3 className="text-lg font-bold text-indigo-900 mb-1">
//                     {testimonial.title}
//                   </h3>
//                   <p className="text-sm text-gray-600">
//                     {testimonial.name}, {testimonial.age} वर्ष
//                   </p>
//                 </div>
//               </div>

//               {/* Review */}
//               <p className="text-gray-700 leading-relaxed">
//                 {testimonial.review}
//               </p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default TestimonialsSection;

import React from 'react';

import AbhinavImage from '../assets/avatar-1.png';
import RamImage from '../assets/avatar-2.png';
import MayaImage from '../assets/avatar-3.png';
import AlbertImage from '../assets/avatar-4.png';

const TestimonialsSection = () => {
  const testimonials = [
    {
      name: 'Abhinav Raj Ghose',
      age: 65,
      title: 'मैं अब काफी बेहतर महसूस कर रहा हूं!',
      review: 'मैं परिणाम से बहुत प्रसन्न हूं। मेरा ब्लड शुगर स्थिर है और मुझमें अधिक ऊर्जा है। प्रोडक्ट उत्कृष्ट है। मैं इन पौधों को खरीदता था और उन्हें अलग से उपयोग करता था, लेकिन अब मुझे एक ऐसा उत्पाद मिला है जिसमें ये सभी हैं!',
      image: AbhinavImage
    },
    {
      name: 'Ram Gopal',
      age: 44,
      title: 'बढ़िया कीमत और बढ़िया परिणाम',
      review: 'मुझे वास्तव में Diabosanjivani पसंद है! मैं एक और रक्त शर्करा अनुपूरक ले रहा था। यह बहुत अधिक महंगा था, और कोर्स लंबा था। यदि आपके पास कोई पैसा नहीं है, तो यह आपके लिए बहुत अच्छा है! धन्यवाद!',
      image: RamImage
    },
    {
      name: 'Maya Vivek Dalal',
      age: 48,
      title: 'अच्छा उत्पाद, और न केवल उच्च चीनी से',
      review: 'Diabosanjivani के साथ, मुझे उस उच्च शर्करा से छुटकारा मिल गया जिससे मैं 5 वर्षों से पीड़ित था! और मैं अपना वजन कम करने में भी कामयाब रहा। कैप्सूल से पेट में मतली और दर्द नहीं होता है, जैसा कि अन्य एंटीडायबिटिक दवाओं से होता है।',
      image: MayaImage
    },
    {
      name: 'Albert Khare',
      age: 38,
      title: 'कोर्स ख़त्म हो गया है, लेकिन शुगर अभी भी सामान्य है!',
      review: 'मैंने लगभग 3 महीने पहले कोर्स किया था। अभी भी नहीं बढ़ रही चीनी! यह सचमुच बहुत अच्छा है, डायबिटीज रोगी मुझे समझेंगे। पूरे शरीर में खुजली बंद हो गई, प्यास गायब हो गई, चिड़चिड़ाहट गायब हो गई। सामान्य तौर पर, मैं बिल्कुल स्वस्थ महसूस करता हूँ!',
      image: AlbertImage
    }
  ];

  return (
    <section id="reviews" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-indigo-900 mb-4">
            वास्तविक समीक्षाएँ
          </h2>
          <p className="text-xl text-gray-700">
            वास्तविक परिणाम जिन्होंने जीवन बदल दिया
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <div key={index} className="bg-gray-50 p-6 md:p-8 rounded-2xl">
              {/* Customer Image */}
              <div className="flex items-start gap-4 mb-4">
                <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0">
                  {/* Replace this placeholder with actual images */}
                  {testimonial.image ? (
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    // Placeholder until you add actual images
                    <div className="w-full h-full bg-gradient-to-br from-blue-200 to-green-200 flex items-center justify-center">
                      <span className="text-2xl">👤</span>
                    </div>
                  )}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-indigo-900 mb-1">
                    {testimonial.title}
                  </h3>
                  <p className="text-sm text-gray-600">
                    {testimonial.name}, {testimonial.age} वर्ष
                  </p>
                </div>
              </div>

              {/* Review */}
              <p className="text-gray-700 leading-relaxed">
                {testimonial.review}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;