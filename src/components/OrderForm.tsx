import React, { useState } from 'react';
import { Phone, MapPin, User, ShoppingCart, Award } from 'lucide-react';
import OwnerImage from '../assets/faq.jpg';

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    address: ''
  });

  const [errors, setErrors] = useState<{[key: string]: string}>({});

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
    // Clear error when user starts typing
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors: {[key: string]: string} = {};

    if (!formData.name.trim()) {
      newErrors.name = 'नाम आवश्यक है';
    }

    if (!formData.phone.trim()) {
      newErrors.phone = 'फोन नंबर आवश्यक है';
    } else if (!/^\d{10}$/.test(formData.phone.replace(/\D/g, ''))) {
      newErrors.phone = 'वैध 10 अंकों का फोन नंबर दर्ज करें';
    }

    if (!formData.address.trim()) {
      newErrors.address = 'पता आवश्यक है';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      // Handle form submission
      alert('ऑर्डर सफलतापूर्वक भेजा गया! हमारा प्रतिनिधि जल्द ही संपर्क करेगा।');
      // Reset form
      setFormData({ name: '', phone: '', address: '' });
    }
  };

  return (
    <section id="order" className="py-16 md:py-20 bg-gradient-to-br from-blue-900 to-purple-900 text-white relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-blue-600/20 to-purple-600/20 animate-gradient-x"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Urgency Header */}
        <div className="text-center mb-8">
          <div className="inline-block bg-red-600 text-white px-6 py-3 rounded-full font-bold text-lg mb-4 animate-pulse">
            🔥 सीमित समय ऑफर - केवल 24 घंटे बचे!
          </div>
          <div className="flex justify-center items-center gap-4 text-yellow-400">
            <div className="text-center">
              <div className="text-2xl font-bold animate-bounce">23</div>
              <div className="text-xs">घंटे</div>
            </div>
            <div className="text-xl animate-pulse">:</div>
            <div className="text-center">
              <div className="text-2xl font-bold animate-bounce animation-delay-200">45</div>
              <div className="text-xs">मिनट</div>
            </div>
            <div className="text-xl animate-pulse">:</div>
            <div className="text-center">
              <div className="text-2xl font-bold animate-bounce animation-delay-400">12</div>
              <div className="text-xs">सेकंड</div>
            </div>
          </div>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-8 items-center">
          {/* Doctor Section */}
          <div className="relative z-10">
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-10 hover:bg-white/15 transition-all duration-500 animate-fade-in-left">
              <div className="text-center mb-8">
              <div className="w-20 h-29 md:w-20 md:h-20 rounded-full flex items-center justify-center mx-auto mb-4 animate-pulse-slow hover:animate-spin-slow transition-all duration-500 overflow-hidden">
                      <img 
                         src={OwnerImage} 
                         alt="Diabosanjivani Product" 
                       className="w-full h-full object-cover rounded-full hover:scale-105 transition-transform duration-500" 
                       />
                     </div>
                <h3 className="text-2xl font-bold mb-2 animate-fade-in">Dr. Raju Mahmood Khurana</h3>
                <p className="text-blue-200">एंडोक्रिनोलॉजी में विशेषज्ञ</p>
              </div>

              <div className="space-y-6 text-lg">
                <div className="bg-yellow-400 text-black p-4 rounded-xl font-semibold animate-pulse">
                  रक्त शर्करा नियंत्रण के लिए №1
                </div>

                <div className="space-y-4">
                  <p className="font-semibold text-xl animate-fade-in-up">1) बस प्रयास करें</p>
                  <p>मुझसे अक्सर पूछा जाता है: यदि रक्त में शर्करा का स्तर कम न हो या बढ़ने लगे तो क्या होगा?</p>
                  
                  <p className="font-semibold text-xl animate-fade-in-up animation-delay-200">2) मैं Diabosanjivani की अनुशंसा करता हूं</p>
                  <p>जिसने हजारों लोगों को उनके शर्करा स्तर को सुरक्षित रूप से कम करने और उनके चयापचय में सुधार करने में मदद की है। तेज़, आसान, घर पर।</p>
                  
                  <p className="font-semibold text-xl animate-fade-in-up animation-delay-400">3) प्रभावी परिणाम</p>
                  <p>शुगर में सहज कमी के अलावा, यह उपाय अग्न्याशय को सहायता प्रदान करता है, रक्त वाहिकाओं को मजबूत करने में मदद करता है।</p>
                  
                  <p className="font-semibold text-xl animate-fade-in-up animation-delay-600">4) पूर्ण जीवन</p>
                  <p>Diabosanjivani आज़माएं और देखें कि यह कितना प्रभावी है। यह आपका समर्थन हो सकता है!</p>
                </div>
              </div>
            </div>
          </div>

          {/* Order Form */}
          <div className="relative z-10">
            <div className="bg-white text-gray-900 rounded-3xl p-8 md:p-10 shadow-2xl hover:shadow-3xl transition-all duration-500 animate-fade-in-right">
              <div className="text-center mb-8">
                <div className="bg-red-100 text-red-800 px-4 py-2 rounded-full inline-block font-bold mb-4 animate-pulse">
                  🚨 अंतिम मौका - स्टॉक सीमित!
                </div>
                <div className="flex items-center justify-center gap-4 mb-4">
                  <div className="text-4xl line-through text-red-500 animate-pulse">₹11,857</div>
                  <div className="text-5xl font-bold text-green-600 animate-bounce-slow">₹1,499</div>
                </div>
                <div className="bg-red-500 text-white px-4 py-2 rounded-full inline-block font-bold animate-pulse">
                  79% छूट
                </div>
              </div>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    पूरा नाम *
                  </label>
                  <div className="relative">
                    <User className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:shadow-md ${
                        errors.name ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="अपना पूरा नाम दर्ज करें"
                    />
                  </div>
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    फोन नंबर *
                  </label>
                  <div className="relative">
                    <Phone className="absolute left-3 top-3 text-gray-400" size={20} />
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleChange}
                      className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 hover:shadow-md ${
                        errors.phone ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="+91 98765 43210"
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    पूरा पता *
                  </label>
                  <div className="relative">
                    <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      rows={3}
                      className={`w-full pl-12 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-none transition-all duration-300 hover:shadow-md ${
                        errors.address ? 'border-red-500' : 'border-gray-300'
                      }`}
                      placeholder="घर का पता, शहर, राज्य, पिन कोड"
                    />
                  </div>
                  {errors.address && <p className="text-red-500 text-sm mt-1">{errors.address}</p>}
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-red-600 to-red-700 text-white py-4 rounded-lg font-bold text-lg hover:from-red-700 hover:to-red-800 transition-all duration-300 flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transform hover:scale-105 animate-pulse-slow relative overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20 transform -skew-x-12 translate-x-[-100%] hover:translate-x-[200%] transition-transform duration-1000"></div>
                  <ShoppingCart size={24} />
                  अब ऑर्डर दें
                </button>

                <p className="text-sm text-gray-600 text-center">
                  * सभी फील्ड आवश्यक हैं। हम आपकी जानकारी को सुरक्षित रखते हैं।
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default OrderForm;