

// // thik
// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';

// import { useQuery } from '@tanstack/react-query';
// import ReactConfetti from 'react-confetti';
// import useAuth from '../../../../hooks/useAuth';
// import useAxiosSecure from '../../../../hooks/useAxiosSecure';
// import useTrackingLogger from '../../../../hooks/useTrackingLogger';






// // const BookingForm = ({ selectedPackage }) => {
//   const AddPackageAdmin  = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [startDate, setStartDate] = useState(new Date());

//   const [selectedPackage, setSelectedPackage] = useState('');
//   const [selectedPrice, setSelectedPrice] = useState('');

 

//   const { register, handleSubmit, reset } = useForm();

//   //ad2
//   const { logTracking } = useTrackingLogger();
//   //ad2 end
// //ad31
// const [selectedGuide, setSelectedGuide] = useState();
// //ad31

 

//   const { data: guides = [] } = useQuery({
  
//     queryKey: ['packageform'],
//     queryFn: async () => {
//     // const res = await axiosSecure.get('/tours');
//     const res = await axiosSecure.get('/add-packageadmin');
//     console.log(res)
     
//       return res.data;
//     }
//   });

//   console.log(selectedPackage)
//   console.log(selectedPrice)

//   const handleSelected = (event) =>{
//     console.log(event.target)
//     setSelectedPackage (event.target.value)

//   }

//   //ad31
//   const handleGuide = (event) =>{
//     console.log(event.target)
//     setSelectedGuide (event.target.value)

//   }
// //end
//   // add  confetti

//     //   const [bookingCount, setBookingCount] = useState(0);
//   //   const [showCongrats, setShowCongrats] = useState(false);
//   //   const [width, height] = useWindowSize();
  
//     // useEffect(() => {
//     //   if (bookingCount > 3) {
//     //     setShowCongrats(true);
//     //     const timer = setTimeout(() => setShowCongrats(false), 5000);
//     //     return () => clearTimeout(timer);
//     //   }
//     // }, [bookingCount]);
  
//     // const handleBooking = () => {
//     //   setBookingCount(prev => prev + 1);
//     // };
    
//     // add


//   //mine
//   const handlePrice = (e) =>{
//     console.log(e.target)
//     setSelectedPrice (e.target.value)

//   }




//   const onSubmit = async (data) => {
//     console.log(data)

//     const bookingData = { 
//       packageName: selectedPackage ,
//       tourPrice: selectedPrice,

//       //add31
//       guide: selectedGuide,
//       //end
//       touristName: user?.displayName,
   
//       email: user?.email,
//       touristImage: user?.photoURL,
     
//       date: startDate,
//       status: 'pending',
//       payment_status: 'unpaid',
//       delivery_status: 'not_collected',
      
//       // add mine
//       guideEmage:data.guideEmage,
//       packageEmage:data.packageEmage,
//       // packageImage:selectedPackageImage,
//       TourType:data.TourType,

//     };



//     try {
//       const res = await axiosSecure.post('/pakage', bookingData);

//     //   const res = await axiosSecure.post('/tours', bookingData);  
//       if (res.data.insertedId) {
//           // const tracking_id = generateTrackingID()
//         Swal.fire({
//           title: 'Confirm your Booking',
//           text: 'Booking saved successfully!',
//           icon: 'success',
//           confirmButtonText: 'Go to My Bookings',
//         }).then((result) => {
//           if (result.isConfirmed) {

//         //ad2
//         // await logTracking({

//         //  logTracking({
//         // tracking_id:bookingData.tracking_id,
//         // status: "parcel_created",
//         // details: `Created by ${user.displayName}`,
//         // updated_by: user.email,
//         //                     })

//         //ad2 end

//         //    window.location.href = '/dashboard/my-bookings';
//             window.location.href = '/pakage';
//           }
//         });
//         reset();
//       }


//     } catch (error) {
//       Swal.fire('Error', error.message || 'Failed to book package', 'error');
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
//       <h2 className="text-2xl font-semibold mb-4 text-center text-orange-500">Book This Package</h2>
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">


//      {/* <div>
//           <label className="font-medium">Select guide</label>
//           <select  onChange={ handleGuide} value={selectedGuide}  className="select select-bordered w-full" required>
//             <option value=""> Choose guide Name </option>
//             {guides.map((guide) => (
//               <option key={guide._id} value={guide.guide}>
//                 {guide.guide}

     
                
//               </option>
//             ))}
//           </select>
//         </div> */}


// {/* pakagename Chat */}
//  {/* <div>
//           <label className="font-medium">Package Name</label>
//           <input
//             type="text"
          

//             value={selectedPackage?.packageName }
         
//             // {selectedPackage?.packageName}
//             // readOnly
//             className="input input-bordered w-full"
//           />
//         </div>  */}


//    {/* package upor theke mine */}
//         <div>
//           <label className="font-medium">Select packageName</label>
//           <select  onChange={ handleSelected} value={selectedPackage}  className="select select-bordered w-full" required>
//             <option value=""> Choose Package Name </option>
//             {guides.map((guide) => (
//               <option key={guide._id} value={guide.packageName}>
//                 {guide.packageName}

//               {/* <option key={guide._id} value={guide.name}>
//                 {guide.name} */}
                
//               </option>
//             ))}
//           </select>
//         </div>


//         {/* <div>
//           <label className="font-medium">Tourist Name</label>
//           <input
//             type="text"
//             value={user?.displayName || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div> */}

//         {/* <div>
//           <label className="font-medium">Tourist Email</label>
//           <input
//             type="email"
//             value={user?.email || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div> */}

//         <div>
//           <label className="font-medium">Tourist Image URL</label>
//           <input
//             type="text"
//             // value={user?.photoURL || ''}

//             value={user?.image }
//             // readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//      {/* <div>
//           <label className="font-medium">Price</label>
//           <input
//             type="number"
//             // value={selectedPackage?.price || ''}
      

//             value={selectedPackage?.tourPrice }
//             // readOnly
//             className="input input-bordered w-full"
//           />
//         </div> */}

    
//         <div>
//           <label className="font-medium">Tour Date</label>
//           <DatePicker
//             selected={startDate}
//             onChange={(date) => setStartDate(date)}
//             dateFormat="MMMM d, yyyy"
//             className="input input-bordered w-full"
//             minDate={new Date()}
//             required
//           />
//         </div>

//         {/* <div>
//           <label className="font-medium">Select Tour Guide</label>
//           <select {...register('guide')} className="select select-bordered w-full" required>

         
//             <option value=""> Choose a guide </option>
//             {guides.map((guide) => (
//            <option key={guide._id} value={guide.guide}>
//             {guide.guide}
             
//               </option>
//             ))}
//           </select>
//         </div> */}


     

//         {/* package upor theke mine */}
//         <div>
//           <label className="font-medium">Select Price</label>
//           <select  onChange={ handlePrice } value={selectedPrice}  className="select select-bordered w-full" required>
//             <option value="">--Price--</option>
//             {guides.map((guide) => (
//             //   <option key={guide._id} value={guide.tourPrice}>
//               <option key={guide._id} value={guide.price}>
//                 {guide.tourPrice}

//               {/* <option key={guide._id} value={guide.name}>
//                 {guide.name} */}
                
//               </option>
//             ))}
//           </select>
//         </div>



//         <div className="text-center">
//           <button type="submit" className="btn btn-primary">
            
//             Book Now
//           </button>
//         </div>

        

// {/* start */}
//       {/* <h1 className="text-3xl font-semibold mb-6">Total Bookings: {bookingCount}</h1>
//       <button
//         onClick={handleBooking}
//         className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded transition duration-300"
//       >
//         Book Now
//       </button>

//       {showCongrats && (
//         <>
//           <ReactConfetti/>
//           <div className="mt-10 text-4xl font-bold text-green-600 animate-bounce">
//             🎉 Congratulations! You’ve booked more than 3 times! 🎉
//           </div>
//         </>
//       )} */}


// {/* end */}

//       </form>
//     </div>
//   );
// };

// export default AddPackageAdmin;

