// import React from 'react';

// const HealthInfoSection = () => {
//   const complications = [
//     { number: '1', text: 'गुर्दे की विफलता, पॉल्यूरिया, पायलोनेफ्राइटिस' },
//     { number: '2', text: 'दिल की विफलता, स्ट्रोक और दिल का दौरा' },
//     { number: '3', text: 'दर्दनाक मस्तिष्क की चोट, पक्षाघात, हाइपोग्लाइसेमिक कोमा, रेटिनल डिस्ट्रोफी' },
//     { number: '4', text: 'ऊंचा कोलेस्ट्रॉल स्तर, एथेरोस्क्लेरोसिस और थ्रोम्बोसिस' },
//     { number: '5', text: 'संवहनी क्षति, पोलीन्यूरोपैथी, ट्रॉफिक अल्सर' },
//   ];

//   return (
//     <section id="benefits" className="py-12 md:py-16 bg-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
//           {/* Left - Anatomy Image */}
//           <div className="order-2 lg:order-1 flex justify-center">
//             <div className="w-full max-w-md">
//               {/* Human Anatomy Placeholder */}
//               <div className="w-full h-96 md:h-[500px] bg-gradient-to-b from-orange-100 to-red-100 rounded-2xl flex items-center justify-center shadow-lg">
//                 <div className="text-center text-gray-600">
//                   <div className="text-6xl mb-4">🫁</div>
//                   <p className="text-lg font-medium">Human Anatomy</p>
//                   <p className="text-sm">Circulatory System</p>
//                   <p className="text-xs mt-2">Image Placeholder</p>
//                 </div>
//               </div>
//             </div>
//           </div>

//           {/* Right - Content */}
//           <div className="order-1 lg:order-2">
//             <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-indigo-900 mb-6 leading-tight">
//               पूरे शरीर का स्वास्थ्य रक्त में शर्करा के स्तर पर निर्भर करता है
//             </h2>
            
//             <p className="text-gray-700 mb-6 leading-relaxed">
//               <strong>डायबिटीज मेलिटस</strong> एक जटिल बीमारी है जो तब होती है जब अंतः स्रावी तंत्र बाधित हो जाता है। 
//               कोशिकाओं को ऊर्जा मिलना बंद हो जाता है और चयापचय संबंधी विकार उत्पन्न हो जाते हैं।
//             </p>

//             <h3 className="text-xl font-bold text-indigo-900 mb-6">
//               शरीर के लिए डायबिटीज के परिणाम विनाशकारी हो सकते हैं:
//             </h3>
            
//             <div className="space-y-4">
//               {complications.map((complication, index) => (
//                 <div key={index} className="flex items-start gap-4">
//                   <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0">
//                     {complication.number}
//                   </div>
//                   <p className="text-gray-700 leading-relaxed pt-1">
//                     {complication.text}
//                   </p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default HealthInfoSection;

import React from 'react';

// Import your man image
import manImage from '../assets/man.png';

interface Complication {
  number: string;
  text: string;
  position: {
    top: string;
    left: string;
  };
}

interface AnatomicalPoint {
  id: number;
  top: string;
  left: string;
}

const HealthInfoSection: React.FC = () => {
  const complications: Complication[] = [
    { 
      number: '1', 
      text: 'गुर्दे की विफलता, पॉल्यूरिया, पायलोनेफ्राइटिस',
      position: { top: '15%', left: '45%' }
    },
    { 
      number: '2', 
      text: 'दिल की विफलता, स्ट्रोक और दिल का दौरा',
      position: { top: '25%', left: '45%' }
    },
    { 
      number: '3', 
      text: 'दर्दनाक मस्तिष्क की चोट, पक्षाघात, हाइपोग्लाइसेमिक कोमा, रेटिनल डिस्ट्रोफी',
      position: { top: '35%', left: '45%' }
    },
    { 
      number: '4', 
      text: 'ऊंचा कोलेस्ट्रॉल स्तर, एथेरोस्क्लेरोसिस और थ्रोम्बोसिस',
      position: { top: '45%', left: '45%' }
    },
    { 
      number: '5', 
      text: 'संवहनी क्षति, पोलीन्यूरोपैथी, ट्रॉफिक अल्सर',
      position: { top: '85%', left: '45%' }
    },
  ];

  // Anatomical points for red bouncing markers positioned on your man.png
  const anatomicalPoints: AnatomicalPoint[] = [
    { id: 1, top: '8%', left: '50%' }, // Head/Brain
    { id: 2, top: '22%', left: '50%' }, // Heart
    { id: 3, top: '32%', left: '45%' }, // Left Kidney
    { id: 4, top: '32%', left: '55%' }, // Right Kidney
    { id: 5, top: '45%', left: '48%' }, // Blood vessels center
    { id: 6, top: '60%', left: '46%' }, // Lower circulation left
    { id: 7, top: '60%', left: '54%' }, // Lower circulation right
    { id: 8, top: '85%', left: '45%' }, // Left foot
    { id: 9, top: '85%', left: '55%' }, // Right foot
  ];

  return (
    <section id="benefits" className="py-12 md:py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 md:gap-12 items-center">
          {/* Left - Your Man.png Image with Interactive Elements */}
          <div className="order-2 lg:order-1 flex justify-center">
            <div className="relative w-full max-w-md">
              {/* Main anatomy figure container */}
              <div className="relative w-full h-96 md:h-[500px]">
                {/* Your man.png image */}
                <div className="w-full h-full flex items-center justify-center">
                  <img 
                    src={manImage}
                    alt="Human anatomy diagram showing circulatory system with diabetes complications"
                    className="max-w-full max-h-full object-contain"
                    style={{ 
                      filter: 'drop-shadow(0 4px 6px rgba(0, 0, 0, 0.1))',
                      maxHeight: '480px'
                    }}
                    onError={(e: React.SyntheticEvent<HTMLImageElement, Event>) => {
                      console.log('Image failed to load, trying alternative path');
                      (e.target as HTMLImageElement).src = '/assets/man.png';
                    }}
                  />
                </div>

                {/* Animated red bouncing markers on anatomical points */}
                {anatomicalPoints.map((point: AnatomicalPoint) => (
                  <div
                    key={point.id}
                    className="absolute w-3 h-3 bg-red-600 rounded-full shadow-lg z-10"
                    style={{
                      top: point.top,
                      left: point.left,
                      transform: 'translate(-50%, -50%)',
                      animation: `customBounce 2s infinite ${point.id * 0.3}s`,
                    }}
                  >
                    <div 
                      className="absolute inset-0 bg-red-400 rounded-full opacity-60"
                      style={{
                        animation: `pulse 2s infinite ${point.id * 0.3}s`
                      }}
                    ></div>
                  </div>
                ))}

                {/* Pointer lines from complications to anatomy points - Desktop only */}
                {/* <div className="hidden lg:block"> */}
                  {/* Line 1 - To Head/Brain */}
                  {/* <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="100%" 
                      y1="15%" 
                      x2="50%" 
                      y2="8%" 
                      stroke="#dc2626" 
                      strokeWidth="2"
                      className="opacity-70"
                    />
                  </svg> */}
                  
                  {/* Line 2 - To Heart */}
                  {/* <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="100%" 
                      y1="25%" 
                      x2="50%" 
                      y2="22%" 
                      stroke="#dc2626" 
                      strokeWidth="2"
                      className="opacity-70"
                    />
                  </svg> */}
                  
                  {/* Line 3 - To Kidneys */}
                  {/* <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="100%" 
                      y1="35%" 
                      x2="50%" 
                      y2="32%" 
                      stroke="#dc2626" 
                      strokeWidth="2"
                      className="opacity-70"
                    />
                  </svg> */}
                  
                  {/* Line 4 - To Blood vessels */}
                  {/* <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="100%" 
                      y1="45%" 
                      x2="50%" 
                      y2="45%" 
                      stroke="#dc2626" 
                      strokeWidth="2"
                      className="opacity-70"
                    />
                  </svg> */}
                  
                  {/* Line 5 - To Feet */}
                  {/* <svg className="absolute inset-0 w-full h-full pointer-events-none">
                    <line 
                      x1="100%" 
                      y1="85%" 
                      x2="50%" 
                      y2="85%" 
                      stroke="#dc2626" 
                      strokeWidth="2"
                      className="opacity-70"
                    />
                  </svg> */}
                {/* </div> */}

                {/* Navigation dots on the right side - Desktop only */}
                <div className="hidden lg:flex absolute right-0 top-0 h-full flex-col justify-start pt-16 space-y-8">
                  {complications.map((complication: Complication, index: number) => (
                    <div
                      key={index}
                      className="relative flex items-center group cursor-pointer"
                      style={{ marginTop: index === 0 ? '0' : '3rem' }}
                    >
                      {/* Navigation dot */}
                      <div className="w-4 h-4 bg-red-600 rounded-full shadow-lg transform group-hover:scale-110 transition-transform duration-200">
                        <div className="w-2 h-2 bg-red-400 rounded-full absolute top-1 left-1"></div>
                      </div>
                      
                      {/* Hover tooltip */}
                      <div className="absolute right-6 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-200 z-10 shadow-lg max-w-xs">
                        {complication.text}
                        <div className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-1 w-2 h-2 bg-gray-800 rotate-45"></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right - Content */}
          <div className="order-1 lg:order-2">
            <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold text-indigo-900 mb-6 leading-tight">
              पूरे शरीर का स्वास्थ्य रक्त में शर्करा के स्तर पर निर्भर करता है
            </h2>
            
            <p className="text-gray-700 mb-6 leading-relaxed">
              <strong>डायबिटीज मेलिटस</strong> एक जटिल बीमारी है जो तब होती है जब अंतः स्रावी तंत्र बाधित हो जाता है। 
              कोशिकाओं को ऊर्जा मिलना बंद हो जाता है और चयापचय संबंधी विकार उत्पन्न हो जाते हैं।
            </p>

            <h3 className="text-xl font-bold text-indigo-900 mb-6">
              शरीर के लिए डायबिटीज के परिणाम विनाशकारी हो सकते हैं:
            </h3>
            
            <div className="space-y-4">
              {complications.map((complication: Complication, index: number) => (
                <div key={index} className="flex items-start gap-4 group cursor-pointer hover:bg-gray-50 p-3 rounded-lg transition-colors duration-200">
                  <div className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center font-bold text-sm flex-shrink-0 group-hover:bg-red-700 transition-colors duration-200 shadow-lg">
                    {complication.number}
                  </div>
                  <p className="text-gray-700 leading-relaxed pt-1 group-hover:text-gray-900 transition-colors duration-200">
                    {complication.text}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animations */}
      <style dangerouslySetInnerHTML={{
        __html: `
          @keyframes customBounce {
            0%, 20%, 53%, 80%, 100% {
              transform: translate(-50%, -50%) translateY(0px);
            }
            40%, 43% {
              transform: translate(-50%, -50%) translateY(-8px);
            }
            70% {
              transform: translate(-50%, -50%) translateY(-4px);
            }
            90% {
              transform: translate(-50%, -50%) translateY(-2px);
            }
          }
          
          @keyframes pulse {
            0%, 100% {
              transform: scale(1);
              opacity: 0.6;
            }
            50% {
              transform: scale(1.2);
              opacity: 0.3;
            }
          }
        `
      }} />
    </section>
  );
};

export default HealthInfoSection;