import React from 'react';
import { Phone, Mail, MapPin, Clock, Shield } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid md:grid-cols-2 lg:grid-cols-2 gap-10 md:gap-16">
          {/* Company Info */}
          <div>
            <h3 className="text-2xl font-bold mb-4">Diabosanjivani</h3>
            <p className="text-gray-300 mb-6 leading-relaxed">
              प्राकृतिक तरीके से डायबिटीज को नियंत्रित करने का सबसे भरोसेमंद समाधान। 
              हजारों लोगों का भरोसा।
            </p>
            <div className="flex items-center gap-3 bg-green-800 px-4 py-2 rounded-lg">
              <Shield size={20} />
              <span className="text-sm font-semibold">100% प्राकृतिक व सुरक्षित</span>
            </div>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">संपर्क करें</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone size={18} className="text-blue-400" />
                <span>number</span>
              </div>
              <div className="flex items-center gap-3">
                <Mail size={18} className="text-blue-400" />
                <span>info@diabosanjivani.com</span>
              </div>
              <div className="flex items-start gap-3">
                <MapPin size={18} className="text-blue-400 mt-1" />
                <span>भारत</span>
              </div>
            </div>
          </div>

          {/* Support Hours */}
          {/* <div>
            <h4 className="text-lg font-semibold mb-4">सहायता समय</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-green-400" />
                <div>
                  <p className="font-medium">सोमवार - शनिवार</p>
                  <p className="text-gray-300 text-sm">सुबह 9:00 - रात 9:00</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Clock size={18} className="text-yellow-400" />
                <div>
                  <p className="font-medium">रविवार</p>
                  <p className="text-gray-300 text-sm">सुबह 10:00 - शाम 6:00</p>
                </div>
              </div>
            </div>
          </div> */}

          {/* Quick Links */}
          {/* <div>
            <h4 className="text-lg font-semibold mb-4">महत्वपूर्ण जानकारी</h4>
            <ul className="space-y-2">
              <li><span className="text-gray-300 hover:text-white transition-colors duration-200">प्रिवेसी पॉलिसी</span></li>
              <li><span className="text-gray-300 hover:text-white transition-colors duration-200">नियम व शर्तें</span></li>
              <li><span className="text-gray-300 hover:text-white transition-colors duration-200">रिफंड पॉलिसी</span></li>
              <li><span className="text-gray-300 hover:text-white transition-colors duration-200">शिपिंग पॉलिसी</span></li>
            </ul>
          </div> */}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 pt-8 mt-12">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm">
              © 2025 Diabosanjivani. सभी अधिकार सुरक्षित।
            </p>
            <div className="flex items-center gap-2 text-sm text-gray-400">
              <Shield size={16} />
              <span>SSL सिक्योर्ड | 100% सेफ पेमेंट</span>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-6 p-4 bg-gray-800 rounded-lg">
            <p className="text-xs text-gray-400 leading-relaxed">
              <strong>अस्वीकरण:</strong> यह उत्पाद किसी भी बीमारी के निदान, उपचार, इलाज या रोकथाम के लिए नहीं है। 
              परिणाम व्यक्ति के अनुसार अलग हो सकते हैं। कोई भी सप्लीमेंट लेने से पहले अपने डॉक्टर से सलाह लें।
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;