// import React, { useState } from 'react';
// import productImage from '../assets/Diabosanjivani.png';
// import Baba from '../assets/baba.png';
// const OrderForm = () => {
//   const [formData, setFormData] = useState({
//     name: '',
//     phone: '',
//     address: ''
//   });

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
//     const { name, value } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: value
//     }));
//   };

//   const handleSubmit = (e: React.FormEvent) => {
//     e.preventDefault();
//     alert('ऑर्डर सफलतापूर्वक भेजा गया! हमारा प्रतिनिधि जल्द ही संपर्क करेगा।');
//     setFormData({ name: '', phone: '', address: '' });
//   };

//   return (
//     <section id="order" className="bg-white text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-2 gap-8 items-center">
//           {/* Left Content */}
//           <div className="py-12 md:py-16">
//           <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
//               {/* Product Image */}
//               <div className="w-48 h-64 md:w-56 md:h-72 flex items-center justify-center">
//                       <img 
//                          src={productImage} 
//                          alt="Diabosanjivani Product" 
//                        className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
//                        />
                    

//                      {/* Text Content */}
//                   <h2 className="text-2xl md:text-3xl text-indigo-900 font-bold text-center md:text-left">
//                      रक्त शर्करा नियंत्रण के <br />
//                      लिए <span className="text-yellow-400">№1</span>
//                   </h2>
//                 </div>
//               </div>

//             <div className="space-y-6 text-lg">
//               <div>
//                 <h3 className="font-bold indigo-100 mb-2">(1) बस प्रयास करें</h3>
//                 <p className="text-gray-200 text-indigo-900 ">
//                   मुझसे अक्सर पूछा जाता है: यदि रक्त में शर्करा का स्तर कम न हो या बढ़ने लगे तो क्या होगा?
//                 </p>
//               </div>

//               <div>
//                 <h3 className="font-bold mb-2 text-indigo-900">(2) मैं Diabosanjivani की अनुशंसा करता हूं</h3>
//                 <p className="text-gray-200 text-indigo-900">
//                   जिसने हजारों लोगों को उनके शर्करा स्तर को सुरक्षित रूप से कम करने और उनके चयापचय में सुधार करने में मदद की है। तेज़, आसान, घर पर।
//                 </p>
//               </div>

//               <div>
//                 <h3 className="font-bold mb-2 text-indigo-900">(3) प्रभावी परिणाम</h3>
//                 <p className="text-gray-200 text-indigo-900">
//                   शुगर में सहज कमी के अलावा, यह उपाय अग्न्याशय को सहायता प्रदान करता है, रक्त वाहिकाओं को मजबूत करने में मदद करता है।
//                 </p>
//               </div>

//               <div>
//                 <h3 className="font-bold mb-2 text-indigo-900">(4) पूर्ण जीवन</h3>
//                 <p className="text-gray-200 text-indigo-900 ">
//                   Diabosanjivani आज़माएं और देखें कि यह कितना प्रभावी है। यह आपका समर्थन हो सकता है!
//                 </p>
//               </div>

//               <div className="pt-4">
//                 <p className="font-bold text-xl text-indigo-900">Raju Mahmood Khurana,</p>
//                 <p className="text-gray-300 text-indigo-900">एंडोक्रिनोलॉजी में विशेषज्ञ</p>
//               </div>
//             </div>
//           </div>

//           {/* Right - Doctor Image */}
//           <div className="py-12 md:py-16 flex justify-center">
//             <div className="w-full max-w-md">
//               {/* Doctor Image Placeholder */}
//               <div className="w-full h-96 md:h-[500px]  flex items-center justify-center shadow-lg">
//               <div className="w-full h-full">
//                       <img 
//                          src={Baba} 
//                          alt="Diabosanjivani Product" 
//                        className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" 
//                        />
//                      </div>
//               </div>
//             </div>
//           </div>
//         </div>

//         {/* Bottom Form Section */}
//         <div className="pb-8">
//           <div className="bg-indigo-800 rounded-2xl p-6 md:p-8">
//             <div className="grid md:grid-cols-5 gap-4 items-center">
//               <div className="md:col-span-1 text-center">
//                 <div className="text-3xl font-bold text-yellow-400">1499 ₹</div>
//                 <div className="text-sm text-red-400 font-semibold">79% छूट</div>
//               </div>
              
//               <form onSubmit={handleSubmit} className="md:col-span-4 grid md:grid-cols-4 gap-4">
//                 <input
//                   type="text"
//                   name="name"
//                   value={formData.name}
//                   onChange={handleChange}
//                   placeholder="अप का नाम"
//                   className="px-4 py-3 rounded-full text-gray-900 placeholder-gray-500"
//                   required
//                 />
//                 <input
//                   type="tel"
//                   name="phone"
//                   value={formData.phone}
//                   onChange={handleChange}
//                   placeholder="आपका फोन नंबर"
//                   className="px-4 py-3 rounded-full text-gray-900 placeholder-gray-500"
//                   required
//                 />
//                 <input
//                   type="text"
//                   name="address"
//                   value={formData.address}
//                   onChange={handleChange}
//                   placeholder="पूरा पता"
//                   className="px-4 py-3 rounded-full text-gray-900 placeholder-gray-500"
//                   required
//                 />
//                 <button
//                   type="submit"
//                   className="bg-red-600 text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-colors duration-300"
//                 >
//                   अब ऑर्डर दें →
//                 </button>
//               </form>
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OrderForm;

import React, { useState } from 'react';

import productImage from '../assets/Diabosanjivani.png';
import Baba from '../assets/baba.png';  

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert('ऑर्डर सफलतापूर्वक भेजा गया! हमारा प्रतिनिधि जल्द ही संपर्क करेगा।');
    setFormData({ name: '', phone: '', address: '' });
  };

  return (
    <section id="order" className="bg-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Content Section */}
        <div className="grid lg:grid-cols-2 gap-12 items-start py-8 lg:py-16">
          
          {/* Left Content */}
          <div className="space-y-8">
            {/* Product Section */}
            <div className="flex flex-col md:flex-row items-start gap-6">
              {/* Product Image - Large and prominent */}
              <div className="w-48 md:w-64 lg:w-72 flex-shrink-0">
                <img 
                  src={productImage} 
                  alt="Diabosanjivani Product" 
                  className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300" 
                />
              </div>

              {/* Title */}
              <div className="flex-1 space-y-4">
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-indigo-800 leading-tight">
                  रक्त शर्करा नियंत्रण के <br />
                  लिए <span className="text-yellow-500">№1</span>
                </h2>
              </div>
            </div>

            {/* Content Points */}
            <div className="space-y-6 text-base md:text-lg">
              <div>
                <h3 className="font-bold text-indigo-900 mb-3 text-lg md:text-xl">बस प्रयास करें</h3>
                <p className="text-gray-700 leading-relaxed">
                  मुझसे अक्सर पूछा जाता है: यदि रक्त में शर्करा का स्तर कम न हो या बढ़ने लगे तो क्या होगा?
                </p>
              </div>

              <div>
                <h3 className="font-bold text-indigo-900 mb-3 text-lg md:text-xl">मैं Diabosanjivani की अनुशंसा करता हूं</h3>
                <p className="text-gray-700 leading-relaxed">
                  जिसने हजारों लोगों को उनके शर्करा स्तर को सुरक्षित रूप से कम करने और उनके चयापचय में सुधार करने में मदद की है। तेज़, आसान, घर पर।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-indigo-900 mb-3 text-lg md:text-xl">प्रभावी परिणाम</h3>
                <p className="text-gray-700 leading-relaxed">
                  शुगर में सहज कमी के अलावा, यह उपाय अग्न्याशय को सहायता प्रदान करता है, रक्त वाहिकाओं को मजबूत करने में मदद करता है।
                </p>
              </div>

              <div>
                <h3 className="font-bold text-indigo-900 mb-3 text-lg md:text-xl">पूर्ण जीवन</h3>
                <p className="text-gray-700 leading-relaxed">
                  Diabosanjivani आज़माएं और देखें कि यह कितना प्रभावी है। यह आपका समर्थन हो सकता है!
                </p>
              </div>

              <div className="pt-6 border-t border-gray-200">
                <p className="font-bold text-xl md:text-2xl text-indigo-900">Raju Mahmood Khurana,</p>
                <p className="text-gray-600 text-lg">एंडोक्रिनोलॉजी में विशेषज्ञ</p>
              </div>
            </div>
          </div>

          {/* Right - Doctor Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="w-full max-w-md lg:max-w-lg">
              <img 
                src={Baba} 
                alt="Doctor Raju Mahmood Khurana" 
                className="w-full h-auto object-contain hover:scale-105 transition-transform duration-300" 
              />
            </div>
          </div>
        </div>

        {/* Form Section - Bottom */}
        <div className="pb-8">
          <div className="bg-gradient-to-r from-indigo-800 to-indigo-900 rounded-2xl p-6 md:p-8 shadow-2xl">
            <div className="flex flex-col lg:flex-row gap-6 items-center">
              
              {/* Price Section */}
              <div className="text-center lg:text-left lg:flex-shrink-0">
                <div className="text-4xl md:text-5xl font-bold text-yellow-400 mb-1">1499 ₹</div>
                <div className="text-lg text-red-400 font-semibold bg-red-100 bg-opacity-20 px-3 py-1 rounded-full inline-block">
                  79% छूट
                </div>
              </div>
              
              {/* Form */}
              <div className="flex-1 w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="आप का नाम"
                    className="px-4 py-3 md:py-4 rounded-full text-gray-900 placeholder-gray-500 font-medium shadow-lg focus:ring-4 focus:ring-yellow-300 focus:outline-none transition-all"
                    required
                  />
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="आपका फोन नंबर"
                    className="px-4 py-3 md:py-4 rounded-full text-gray-900 placeholder-gray-500 font-medium shadow-lg focus:ring-4 focus:ring-yellow-300 focus:outline-none transition-all"
                    required
                  />
                  <input
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="पूरा पता"
                    className="px-4 py-3 md:py-4 rounded-full text-gray-900 placeholder-gray-500 font-medium shadow-lg focus:ring-4 focus:ring-yellow-300 focus:outline-none transition-all md:col-span-2 lg:col-span-1"
                    required
                  />
                  <button
                    type="submit"
                    onClick={handleSubmit}
                    className="bg-gradient-to-r from-red-600 to-red-700 text-white px-6 py-3 md:py-4 rounded-full font-bold text-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 shadow-xl hover:shadow-2xl transform hover:-translate-y-1 md:col-span-2 lg:col-span-1"
                  >
                    अब ऑर्डर दें →
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;