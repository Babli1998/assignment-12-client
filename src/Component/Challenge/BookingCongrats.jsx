




import React, { useEffect, useState } from 'react';
import ReactConfetti from 'react-confetti';

const BookingCongrats = () => {
  const [windowDimension, setDimension] = useState({
    width: window.innerWidth,
    height: window.innerHeight,
  });

  // Update window size on resize
  useEffect(() => {
    const detectSize = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };

    window.addEventListener('resize', detectSize);

    return () => {
      window.removeEventListener('resize', detectSize);
    };
  }, []);

  return (
    <div className="w-full h-screen">
      <ReactConfetti
        width={windowDimension.width}
        height={windowDimension.height}
        numberOfPieces={200}
        recycle={true}
      />
      <div className="text-center mt-20 animate-fade-in text-3xl font-bold text-green-600">
        {/* 🎉 Congratulations! You’ve booked more than 3 times! 🎉 */}
      </div>
    </div>
  );
};

export default BookingCongrats;






// import React, { useEffect, useState } from 'react';

// import ReactConfetti from 'react-confetti';



// const Confetti = () => {

// const [windowDimension, setDimension] = useState({width: window.innerWidth, height: window.innerHeight})


// }

// const detectSize = () => {
//   setDimension({width: window.innerWidth, height: window.innerHeight})
// }

// useEffect(() => {
// window.addEventListener('resize', detectSize);
// return () => {
//   window.removeEventListener('resize', detectSize);

// }

// }, [windowDimension]);


// const BookingCongrats = () => {


//   return (
//     <div>
//       <ReactConfetti 
//       width={100}
//       height={100}
      
      
//       />
//     </div>
//   );
// };

// export default BookingCongrats;





//3


// import { useEffect, useState } from "react";


// import Confetti from 'react-confetti';

// import { useWindowSize } from "react-use";

// import { useQuery } from "@tanstack/react-query";
// import useAuth from "../../hooks/useAuth";
// import useAxiosSecure from "../../hooks/useAxiosSecure";
// // import ReactConfetti from "react-confetti";

// const BookingCongrats = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const { width, height } = useWindowSize();
//   const [showCongrats, setShowCongrats] = useState(false);

//   const { data: bookings = [], isLoading } = useQuery({
//     queryKey: ["tours", user?.email],
//     enabled: !!user?.email,
//     queryFn: async () => {
//       // const res = await axiosSecure.get(`/tours?email=${user.email}`);
//       const res = await axiosSecure.get(`/tours?email=${user?.email}`);
//       return res.data;
//     },
//   });

//   useEffect(() => {
//     if (bookings.length >= 3) {
//       setShowCongrats(true);
//     }
//   }, [bookings]);

//   if (isLoading || !showCongrats) return null;

//   return (
//     <div className="relative z-50">
//       <ReactConfetti width={width} height={height} />


//       {/* <Confetti width={width} height={height} /> */}
//       <div className="fixed inset-0 flex items-center justify-center bg-black/60 backdrop-blur-sm">
//         <div className="bg-white p-8 rounded-xl text-center shadow-2xl animate-bounce max-w-lg mx-auto">
//           <h2 className="text-4xl font-bold text-purple-700 mb-4">
//             🎉 Congratulations!
//           </h2>
//           <p className="text-gray-700 text-lg">
//             You’ve successfully booked more than 3 tours! Thank you for trusting us with your adventures 🌍✨
//           </p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default BookingCongrats;




//2nd

// import React, { useState, useEffect } from 'react';
// import Confetti from 'react-confetti';
// import { useWindowSize } from '@react-hook/window-size';

// const BookingSuccess = () => {
//   const [bookingCount, setBookingCount] = useState(0);
//   const [showCongrats, setShowCongrats] = useState(false);
//   const [width, height] = useWindowSize();

//   useEffect(() => {
//     if (bookingCount > 3) {
//       setShowCongrats(true);
//       const timer = setTimeout(() => setShowCongrats(false), 5000);
//       return () => clearTimeout(timer);
//     }
//   }, [bookingCount]);

//   const handleBooking = () => {
//     setBookingCount(prev => prev + 1);
//   };

//   return (
//     <div className="flex flex-col items-center justify-center min-h-screen bg-gray-50">
//       <h1 className="text-3xl font-semibold mb-6">Total Bookings: {bookingCount}</h1>
//       <button
//         onClick={handleBooking}
//         className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded transition duration-300"
//       >
//         Book Now
//       </button>

//       {showCongrats && (
//         <>
//           <Confetti width={width} height={height} />
//           <div className="mt-10 text-4xl font-bold text-green-600 animate-bounce">
//             🎉 Congratulations! You’ve booked more than 3 times! 🎉
//           </div>
//         </>
//       )}
//     </div>
//   );
// };

// export default BookingSuccess;
