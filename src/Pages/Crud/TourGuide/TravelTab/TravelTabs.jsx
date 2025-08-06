


import React, { useState } from 'react';



import OurPakage from '../Pakage/OurPakage';
import MeetGuide from '../Guide/MeetGuide';


export default function TravelTabs() {
  const [activeTab, setActiveTab] = useState('packages');

  return (
    <div className="max-w-7xl mx-auto p-4 font-bold">
      <div className="tabs tabs-boxed mb-6 font-bold ">
        <button
          // className={`tab ${activeTab === 'packages' ? 'tab-active' : ''}`}

          className={`tab ${activeTab === 'packages' ? 'tab-active' : ''} text-4xl text-lime-500`}
          onClick={() => setActiveTab('packages')}
        >
          Our Packages
        </button>
        <button
          // className={`tab ${activeTab === 'guides' ? 'tab-active' : ''}`}

          className={`tab ${activeTab === 'guides' ? 'tab-active' : ''} text-4xl text-cyan-700`}
          onClick={() => setActiveTab('guides')}
        >
          Meet Our Tour Guides
        </button>
      </div>

      {activeTab === 'packages' && <OurPakage />}
      {activeTab === 'guides' && <MeetGuide />}


   
  
    </div>
    
  );
}



// import React from 'react';
// import OurPakage from '../Pakage/OurPakage';
// import MeetGuide from '../Guide/MeetGuide';

// const TravelTabs = () => {
//   return (
//     <div>
//       <div className="overflow-x-auto max-w-60">
//   <div className="tabs-lift tabs min-w-max">
//     <input type="radio" name="my_tabs_7" className="tab z-1" aria-label="Tab title 1" />
//     <div className="sticky start-0 tab-content max-w-60 border-base-300 bg-base-100 p-6"> our <OurPakage /></div>
//     <input type="radio" name="my_tabs_7" className="tab z-1" aria-label="Tab title 2" defaultChecked />
//     <div className="sticky start-0 tab-content max-w-60 border-base-300 bg-base-100 p-6"><MeetGuide /></div>

//     {/* <input type="radio" name="my_tabs_7" className="tab z-1" aria-label="Tab title 3" /> */}
//     {/* <div className="sticky start-0 tab-content max-w-60 border-base-300 bg-base-100 p-6">Tab content 3</div> */}
//     {/* <input type="radio" name="my_tabs_7" className="tab z-1" aria-label="Tab title 4" /> */}
//     {/* <div className="sticky start-0 tab-content max-w-60 border-base-300 bg-base-100 p-6">Tab content 4</div> */}
//   </div>
// </div>
      
//     </div>
//   );
// };

// export default TravelTabs;


//thik double

// import React, { useState } from 'react';



// import OurPakage from '../Pakage/OurPakage';
// import MeetGuide from '../Guide/MeetGuide';


// export default function TravelTabs() {
//   const [activeTab, setActiveTab] = useState('packages');

//   return (
//     <div className="max-w-7xl mx-auto p-4 font-bold">
//       <div className="tabs tabs-boxed mb-6 font-bold">
//         <button
//           className={`tab ${activeTab === 'packages' ? 'tab-active' : ''}`}
//           onClick={() => setActiveTab('packages')}
//         >
//           Our Packages
//         </button>
//         <button
//           className={`tab ${activeTab === 'guides' ? 'tab-active' : ''}`}
//           onClick={() => setActiveTab('guides')}
//         >
//           Meet Our Tour Guides
//         </button>
//       </div>

//       {activeTab === 'packages' && <OurPakage />}
//       {activeTab === 'guides' && <MeetGuide />}


   
  
//     </div>
    
//   );
// }
