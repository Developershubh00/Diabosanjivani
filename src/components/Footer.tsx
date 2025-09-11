import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-indigo-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4">Diabosanjivani</h3>
          <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
            प्राकृतिक तरीके से डायबिटीज को नियंत्रित करने का सबसे भरोसेमंद समाधान। 
            हजारों लोगों का भरोसा।
          </p>
          
          <div className="border-t border-indigo-700 pt-6">
            <p className="text-gray-400 text-sm">
              © 2024 Diabosanjivani. सभी अधिकार सुरक्षित।
            </p>
            <p className="text-xs text-gray-400 mt-2">
              <strong>अस्वीकरण:</strong> यह उत्पाद किसी भी बीमारी के निदान, उपचार, इलाज या रोकथाम के लिए नहीं है। 
              परिणाम व्यक्ति के अनुसार अलग हो सकते हैं।
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;