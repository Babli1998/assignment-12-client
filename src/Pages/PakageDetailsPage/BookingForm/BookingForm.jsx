



// thik
import React, { useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import DatePicker from 'react-datepicker';
import 'react-datepicker/dist/react-datepicker.css';
import Swal from 'sweetalert2';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useQuery } from '@tanstack/react-query';
import ReactConfetti from 'react-confetti';
import useTrackingLogger from '../../../hooks/useTrackingLogger';


//ad2
// const generateTrackingID = () => {
//     const date = new Date();
//     const datePart = date.toISOString().split("T")[0].replace(/-/g, "");
//     const rand = Math.random().toString(36).substring(2, 7).toUpperCase();
//     return `PCL-${datePart}-${rand}`;
// };
//ad2 end


// const BookingForm = ({ selectedPackage }) => {
  const BookingForm = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [startDate, setStartDate] = useState(new Date());

  const [selectedPackage, setSelectedPackage] = useState('');
  const [selectedPrice, setSelectedPrice] = useState('');

  // const [selectedPackageImage, setSelectedPackageImage] = useState('');

  const { register, handleSubmit, reset } = useForm();

  //ad2
  const { logTracking } = useTrackingLogger();
  //ad2 end
//ad31
const [selectedGuide, setSelectedGuide] = useState();
//ad31

  // add confetti
    //  const [bookingCount, setBookingCount] = useState(0);
    // const [showCongrats, setShowCongrats] = useState(false);
    // const [width, height] = useWindowSize();
  // add

  const { data: guides = [] } = useQuery({
  
    queryKey: ['bookingform'],
    queryFn: async () => {
    const res = await axiosSecure.get('/tours');
    console.log(res)
     
      return res.data;
    }
  });

  console.log(selectedPackage)
  console.log(selectedPrice)

  const handleSelected = (event) =>{
    console.log(event.target)
    setSelectedPackage (event.target.value)

  }

  //ad31
  const handleGuide = (event) =>{
    console.log(event.target)
    setSelectedGuide (event.target.value)

  }
//end
  // add  confetti

    //   const [bookingCount, setBookingCount] = useState(0);
  //   const [showCongrats, setShowCongrats] = useState(false);
  //   const [width, height] = useWindowSize();
  
    // useEffect(() => {
    //   if (bookingCount > 3) {
    //     setShowCongrats(true);
    //     const timer = setTimeout(() => setShowCongrats(false), 5000);
    //     return () => clearTimeout(timer);
    //   }
    // }, [bookingCount]);
  
    // const handleBooking = () => {
    //   setBookingCount(prev => prev + 1);
    // };
    
    // add


  //mine
  const handlePrice = (e) =>{
    console.log(e.target)
    setSelectedPrice (e.target.value)

  }




  const onSubmit = async (data) => {
    console.log(data)

    const bookingData = { 
      packageName: selectedPackage ,
      tourPrice: selectedPrice,

      //add31
      guide: selectedGuide,
      //end
      touristName: user?.displayName,
   
      email: user?.email,
      // touristImage: user?.photoURL,
     photo: user?.photoURL,
     
      date: startDate,
      status: 'pending',
      payment_status: 'unpaid',
      delivery_status: 'not_collected',
      
      // add mine
      guideEmage:data.guideEmage,
      packageEmage:data.packageEmage,
      // packageImage:selectedPackageImage,
      TourType:data.TourType,

    };



    try {
      // const res = await axiosSecure.post('/bookings', bookingData);

      const res = await axiosSecure.post('/tours', bookingData);  
      if (res.data.insertedId) {
          // const tracking_id = generateTrackingID()
        Swal.fire({
          title: 'Confirm your Booking',
          text: 'Booking saved successfully!',
          icon: 'success',
          confirmButtonText: 'Go to My Bookings',
        }).then((result) => {
          if (result.isConfirmed) {

        //ad2
        // await logTracking({

        //  logTracking({
        // tracking_id:bookingData.tracking_id,
        // status: "parcel_created",
        // details: `Created by ${user.displayName}`,
        // updated_by: user.email,
        //                     })

        //ad2 end

           window.location.href = '/dashboard/my-bookings';
            // window.location.href = '/my-bookings';
          }
        });
        reset();
      }


    } catch (error) {
      Swal.fire('Error', error.message || 'Failed to book package', 'error');
    }
  };

  return (
    <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-semibold mb-4 text-center text-orange-500">Book This Package</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">


     <div>
          <label className="font-medium">Select guide</label>
          <select  onChange={ handleGuide} value={selectedGuide}  className="select select-bordered w-full" required>
            <option value=""> Choose guide Name </option>
            {guides.map((guide) => (
              <option key={guide._id} value={guide.guide}>
                {guide.guide}

              {/* <option key={guide._id} value={guide.name}>
                {guide.name} */}
                
              </option>
            ))}
          </select>
        </div>


{/* pakagename Chat */}
 {/* <div>
          <label className="font-medium">Package Name</label>
          <input
            type="text"
          

            value={selectedPackage?.packageName }
         
            // {selectedPackage?.packageName}
            // readOnly
            className="input input-bordered w-full"
          />
        </div>  */}


   {/* package upor theke mine */}
        <div>
          <label className="font-medium">Select packageName</label>
          <select  onChange={ handleSelected} value={selectedPackage}  className="select select-bordered w-full" required>
            <option value=""> Choose Package Name </option>
            {guides.map((guide) => (
              <option key={guide._id} value={guide.packageName}>
                {guide.packageName}

              {/* <option key={guide._id} value={guide.name}>
                {guide.name} */}
                
              </option>
            ))}
          </select>
        </div>


        <div>
          <label className="font-medium">Tourist Name</label>
          <input
            type="text"
            value={user?.displayName || ''}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="font-medium">Tourist Email</label>
          <input
            type="email"
            value={user?.email || ''}
            readOnly
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="font-medium">Tourist Image URL</label>
          <input
            type="text"
            value={user?.photoURL || ''}

            // value={user?.image }
            // readOnly
            className="input input-bordered w-full"
          />
        </div>

     {/* <div>
          <label className="font-medium">Price</label>
          <input
            type="number"
            // value={selectedPackage?.price || ''}
      

            value={selectedPackage?.tourPrice }
            // readOnly
            className="input input-bordered w-full"
          />
        </div> */}

    
        <div>
          <label className="font-medium">Tour Date</label>
          <DatePicker
            selected={startDate}
            onChange={(date) => setStartDate(date)}
            dateFormat="MMMM d, yyyy"
            className="input input-bordered w-full"
            minDate={new Date()}
            required
          />
        </div>

        {/* <div>
          <label className="font-medium">Select Tour Guide</label>
          <select {...register('guide')} className="select select-bordered w-full" required>

         
            <option value=""> Choose a guide </option>
            {guides.map((guide) => (
           <option key={guide._id} value={guide.guide}>
            {guide.guide}
             
              </option>
            ))}
          </select>
        </div> */}


     

        {/* package upor theke mine */}
        <div>
          <label className="font-medium">Select Price</label>
          <select  onChange={ handlePrice } value={selectedPrice}  className="select select-bordered w-full" required>
            <option value="">--Price--</option>
            {guides.map((guide) => (
              <option key={guide._id} value={guide.tourPrice}>
                {guide.tourPrice}

              {/* <option key={guide._id} value={guide.name}>
                {guide.name} */}
                
              </option>
            ))}
          </select>
        </div>



        <div className="text-center">
          <button type="submit" className="btn btn-primary">
            
            Book Now
          </button>
        </div>

        

{/* start */}
      {/* <h1 className="text-3xl font-semibold mb-6">Total Bookings: {bookingCount}</h1>
      <button
        onClick={handleBooking}
        className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded transition duration-300"
      >
        Book Now
      </button>

      {showCongrats && (
        <>
          <ReactConfetti/>
          <div className="mt-10 text-4xl font-bold text-green-600 animate-bounce">
            🎉 Congratulations! You’ve booked more than 3 times! 🎉
          </div>
        </>
      )} */}


{/* end */}

      </form>
    </div>
  );
};

export default BookingForm;








// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useQuery } from '@tanstack/react-query';
// import ReactConfetti from 'react-confetti';


// // const BookingForm = ({ selectedPackage }) => {

// const BookingForm = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [startDate, setStartDate] = useState(new Date());

//   const [selectedPackage, setSelectedPackage] = useState('');
//   const [selectedPrice, setSelectedPrice] = useState('');
//   const [selectedGuide ,setSelectedGuide] = useState('');

//   const { register, handleSubmit, reset } = useForm();



//   // add confetti
//     //  const [bookingCount, setBookingCount] = useState(0);
//     // const [showCongrats, setShowCongrats] = useState(false);
//     // const [width, height] = useWindowSize();
//   // add

//   const { data: guides = [] } = useQuery({
//     // queryKey: ['tour-guides'],
//     queryKey: ['bookingform'],
//     queryFn: async () => {
      

//       const res = await axiosSecure.get('/tours');

     
//       return res.data;
//     }
//   });

//   console.log(selectedPackage)
//   console.log(selectedPrice)
//   console.log(selectedGuide)

//   const handleSelected = (event) =>{
//     console.log(event.target)
//     setSelectedPackage (event.target.value)

//   }



//     // add  confetti
    
  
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

//    console.log(e.target)
//     setSelectedPrice (e.target.value)

//   }
//   const handleGuide = (e) =>{

//    console.log(e.target)
//     setSelectedGuide (e.target.value)

//   }

//   const onSubmit = async (data) => {

//     console.log(data)

//     const bookingData = {
   
//       packageName: selectedPackage ,
//       tourPrice: selectedPrice,
//       touristName: user?.displayName,
//       touristEmail: user?.email,

//       touristImage: user?.photoURL,
//       guide: data.guide,

//       // guide: selectedGuide,
//       date: startDate,
//       status: 'pending',
//       payment_status: 'unpaid',

//       // add mine
//       guideEmage:data.guideEmage,
//       packageEmage:data.packageEmage,
//       TourType:data.TourType,

//     };



//     try {
//       // const res = await axiosSecure.post('/bookings', bookingData);

//       const res = await axiosSecure.post('/tours', bookingData);

     
//       if (res.data.insertedId) {
//         Swal.fire({
//           title: 'Confirm your Booking',
//           text: 'Booking saved successfully!',
//           icon: 'success',
//           confirmButtonText: 'Go to My Bookings',
//         }).then((result) => {
//           if (result.isConfirmed) {
//             // window.location.href = '/dashboard/my-bookings';
//             window.location.href = '/my-bookings';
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

//         <div>
//           <label className="font-medium">Select packageName</label>
//           <select  onChange={ handleGuide} value={selectedGuide}  className="select select-bordered w-full" required>
//             <option value=""> Guide </option>
//             {guides.map((guide) => (
//               <option key={guide._id} value={guide.guide}>
//                 {guide.guide}

//               {/* <option key={guide._id} value={guide.name}>
//                 {guide.name} */}
                
//               </option>
//             ))}
//           </select>
//         </div>


//         <div>
//           <label className="font-medium">Tourist Name</label>
//           <input
//             type="text"
//             value={user?.displayName || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Email</label>
//           <input
//             type="email"
//             value={user?.email || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Image URL</label>
//           <input
//             type="text"
//             value={user?.photoURL || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Price</label>
//           <input
//             type="number"
           
      

//             value={selectedPackage?.tourPrice }
    
//             className="input input-bordered w-full"
//           />
//         </div>
      

    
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

    

     

//         {/* package upor theke mine */}
//         <div>
//           <label className="font-medium">Select Price</label>
//           <select  onChange={ handlePrice } value={selectedPrice}  className="select select-bordered w-full" required>
//             <option value="">--Price--</option>
//             {guides.map((guide) => (
//               <option key={guide._id} value={guide.tourPrice}>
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

// export default BookingForm;
















// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useQuery } from '@tanstack/react-query';
// import ReactConfetti from 'react-confetti';


// // const BookingForm = ({ selectedPackage }) => {

// const BookingForm = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [startDate, setStartDate] = useState(new Date());

//   const [selectedPackage, setSelectedPackage] = useState('');
//   const [selectedPrice, setSelectedPrice] = useState('');

//   const { register, handleSubmit, reset } = useForm();



//   // add confetti
//     //  const [bookingCount, setBookingCount] = useState(0);
//     // const [showCongrats, setShowCongrats] = useState(false);
//     // const [width, height] = useWindowSize();
//   // add

//   const { data: guides = [] } = useQuery({
//     // queryKey: ['tour-guides'],
//     queryKey: ['bookingform'],
//     queryFn: async () => {
      

//       const res = await axiosSecure.get('/tours');

     
//       return res.data;
//     }
//   });

//   console.log(selectedPackage)
//   console.log(selectedPrice)

//   const handleSelected = (event) =>{
//     console.log(event.target)
//     setSelectedPackage (event.target.value)

//   }



//     // add  confetti
    
  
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

//    console.log(e.target)
//     setSelectedPrice (e.target.value)

//   }

//   const onSubmit = async (data) => {

//     console.log(data)

//     const bookingData = {
//       // package: selectedPackage?.name,    
//     // package: selectedPackage ,

   
//       packageName: selectedPackage ,
//       price: selectedPrice,

//       // price: selectedPackage,
//       // price: selectedPackage?.price,

//     //   touristName: user?.displayName,
//     //   touristEmail: user?.email,
//     //   touristImage: user?.photoURL,
//     //   guide: data.guide,
//     //   date: startDate,
//     //   status: 'pending',
//     //   payment_status: 'unpaid',

//       touristName: user?.displayName,
//       created_by: user?.email,
//       touristImage: user?.photoURL,
      
//       guide: data.guide,
      
//       date: startDate,
//       status: 'pending',
//       payment_status: 'unpaid',

//       // add mine
//       guideEmage:data.guideEmage,
//       packageEmage:data.packageEmage,
//       TourType:data.TourType,
    
//     };



//     try {
//       // const res = await axiosSecure.post('/bookings', bookingData);

//       const res = await axiosSecure.post('/tours', bookingData);

     
//       if (res.data.insertedId) {
//         Swal.fire({
//           title: 'Confirm your Booking',
//           text: 'Booking saved successfully!',
//           icon: 'success',
//           confirmButtonText: 'Go to My Bookings',
//         }).then((result) => {
//           if (result.isConfirmed) {
//             // window.location.href = '/dashboard/my-bookings';
//             window.location.href = '/my-bookings';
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


//         <div>
//           <label className="font-medium">Tourist Name</label>
//           <input
//             type="text"
//             value={user?.displayName || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Email</label>
//           <input
//             type="email"
//             value={user?.email || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Image URL</label>
//           <input
//             type="text"
//             value={user?.photoURL || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Price</label>
//           <input
//             type="number"
//             // value={selectedPackage?.price || ''}
      

//             value={selectedPackage?.tourPrice }
//             // readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

    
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

      

//    {/* <div>
//           <label className="font-medium">Select packageName</label>
//           <select  onChange={ handleSelected} value={selectedPackage}  className="select select-bordered w-full" required>
//             <option value=""> Choose Package Name </option>
//             {guides.map((guide) => (
           

//                <option key={guide._id} value={guide.guide}>
//                 {guide.guide} 
             
                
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
//               <option key={guide._id} value={guide.tourPrice}>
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

// export default BookingForm;






// import React, { useState } from 'react';
// import { useForm } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const BookingForm = () => {
//   const { user } = useAuth(); // Get logged-in user info
//   const axiosSecure = useAxiosSecure(); // Secure Axios instance
//   const { register, handleSubmit, reset } = useForm();
//   const [startDate, setStartDate] = useState(new Date());

//   const [selectedPackage, setSelectedPackage] = useState('');
//   const [selectedPrice, setSelectedPrice] = useState('');

//   const handlePackageChange = (e) => {
//     setSelectedPackage(e.target.value);
//   };

//   const handlePriceChange = (e) => {
//     setSelectedPrice(e.target.value);
//   };

//   const onSubmit = async (data) => {
//     if (!user) {
//       Swal.fire('Please login first to book a package.');
//       return;
//     }

//     const bookingData = {
//       packageName: selectedPackage,
//       tourPrice: selectedPrice,
//       touristName: user?.displayName,
//       touristEmail: user?.email,
//       touristImage: user?.photoURL,
//       tourDate: startDate,
//       tourGuideName: data.tourGuideName,
//       status: 'pending',
//       payment_status: 'unpaid',
//       cost:totalcost;
//     };

//     try {
//       const res = await axiosSecure.post('/tours', bookingData);
//       if (res.data.insertedId) {
//         Swal.fire({
//           title: 'Confirm your Booking',
//           text: 'Booking saved successfully!',
//           icon: 'success',
//           confirmButtonText: 'Go to My Bookings',
//         }).then((result) => {
//           if (result.isConfirmed) {
//             window.location.href = '/my-bookings';
//           }
//         });
//         reset();
//       }
//     } catch (err) {
//       Swal.fire('Error', err.message || 'Booking failed', 'error');
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto bg-white p-6 rounded-lg shadow-md">
//       <h2 className="text-2xl font-semibold mb-6 text-center text-orange-500">Book This Package</h2>

//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
//         {/* Package Name */}
//         <div>
//           <label className="font-medium">Package Name</label>
//           <select
//             value={selectedPackage}
//             onChange={handlePackageChange}
//             className="select select-bordered w-full"
//             required
//           >
//             <option value="">Select Package</option>
//             <option value="Cox's Bazar Tour">Cox's Bazar Tour</option>
//             <option value="Sundarban Adventure">Sundarban Adventure</option>
//             <option value="Sylhet Nature Trip">Sylhet Nature Trip</option>
//           </select>
//         </div>

//         {/* Tourist Name */}
//         <div>
//           <label className="font-medium">Tourist Name</label>
//           <input
//             type="text"
//             value={user?.displayName || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         {/* Tourist Email */}
//         <div>
//           <label className="font-medium">Tourist Email</label>
//           <input
//             type="email"
//             value={user?.email || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         {/* Tourist Image URL */}
//         <div>
//           <label className="font-medium">Tourist Image URL</label>
//           <input
//             type="text"
//             value={user?.photoURL || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         {/* Price */}
//         <div>
//           <label className="font-medium">Price</label>
//           <select
//             value={selectedPrice}
//             onChange={handlePriceChange}
//             className="select select-bordered w-full"
//             required
//           >
//             <option value="">Select Price</option>
//             <option value="5000">৳5000</option>
//             <option value="7000">৳7000</option>
//             <option value="10000">৳10000</option>
//           </select>
//         </div>

//         {/* Tour Date */}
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

//         {/* Tour Guide Name */}
//         <div>
//           <label className="font-medium">Tour Guide</label>
//           <select
//             {...register('tourGuideName')}
//             className="select select-bordered w-full"
//             required
//           >
//             <option value="">Select Guide</option>
//             <option value="Anika Rahman">Anika Rahman</option>
//             <option value="Hasan Mahmud">Hasan Mahmud</option>
//             <option value="Jamal Hossain">Jamal Hossain</option>
//           </select>
//         </div>

//         {/* Submit Button */}
//         <div className="text-center">
//           <button type="submit" className="btn btn-primary">
//             Book Now
//           </button>
//         </div>
//       </form>
//     </div>
//   );
// };

// export default BookingForm;









//ad29
// import React, { useEffect, useState } from 'react';
// import { useForm } from 'react-hook-form';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useQuery } from '@tanstack/react-query';
// import ReactConfetti from 'react-confetti';


// // const BookingForm = ({ selectedPackage }) => {

// const BookingForm = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [startDate, setStartDate] = useState(new Date());

//   const [selectedPackage, setSelectedPackage] = useState('');
//   const [selectedPrice, setSelectedPrice] = useState('');

//   const { register, handleSubmit, reset } = useForm();



//   // add confetti
//     //  const [bookingCount, setBookingCount] = useState(0);
//     // const [showCongrats, setShowCongrats] = useState(false);
//     // const [width, height] = useWindowSize();
//   // add

//   const { data: guides = [] } = useQuery({
//     // queryKey: ['tour-guides'],
//     queryKey: ['bookingform'],
//     queryFn: async () => {
      

//       const res = await axiosSecure.get('/tours');

     
//       return res.data;
//     }
//   });

//   console.log(selectedPackage)
//   console.log(selectedPrice)

//   const handleSelected = (event) =>{
//     console.log(event.target)
//     setSelectedPackage (event.target.value)

//   }



//     // add  confetti
    
  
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

//    console.log(e.target)
//     setSelectedPrice (e.target.value)

//   }

//   const onSubmit = async (data) => {

//     console.log(data)

//     const bookingData = {
//       // package: selectedPackage?.name,    
//     // package: selectedPackage ,

   
//       packageName: selectedPackage ,
//       tourPrice: selectedPrice,

//       // price: selectedPackage,
//       // price: selectedPackage?.price,

//       touristName: user?.displayName,
//       touristEmail: user?.email,
//       touristImage: user?.photoURL,
//       guide: data.guide,
//       date: startDate,
//       status: 'pending',
//       payment_status: 'unpaid',

//       // add mine
//       guideEmage:data.guideEmage,
//       packageEmage:data.packageEmage,
//       TourType:data.TourType,

//     };



//     try {
//       // const res = await axiosSecure.post('/bookings', bookingData);

//       const res = await axiosSecure.post('/tours', bookingData);

     
//       if (res.data.insertedId) {
//         Swal.fire({
//           title: 'Confirm your Booking',
//           text: 'Booking saved successfully!',
//           icon: 'success',
//           confirmButtonText: 'Go to My Bookings',
//         }).then((result) => {
//           if (result.isConfirmed) {
//             // window.location.href = '/dashboard/my-bookings';
//             window.location.href = '/my-bookings';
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


//         <div>
//           <label className="font-medium">Tourist Name</label>
//           <input
//             type="text"
//             value={user?.displayName || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Email</label>
//           <input
//             type="email"
//             value={user?.email || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Tourist Image URL</label>
//           <input
//             type="text"
//             value={user?.photoURL || ''}
//             readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

//         <div>
//           <label className="font-medium">Price</label>
//           <input
//             type="number"
//             // value={selectedPackage?.price || ''}
      

//             value={selectedPackage?.tourPrice }
//             // readOnly
//             className="input input-bordered w-full"
//           />
//         </div>

    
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

//         <div>
//           <label className="font-medium">Select Tour Guide</label>
//           <select {...register('guide')} className="select select-bordered w-full" required>

//           {/* <select  className="select select-bordered w-full" > */}
//             <option value=""> Choose a guide </option>
//             {guides.map((guide) => (
//               // <option key={guide._id} value={guide.tourGuideName}>

//               <option key={guide._id} value={guide.guide}>
//                 {/* {guide.tourGuideName} */}
//                 {guide.guide}
//               {/* <option key={guide._id} value={guide.name}>
//                 {guide.name} */}
//               </option>
//             ))}
//           </select>
//         </div>


     

//         {/* package upor theke mine */}
//         <div>
//           <label className="font-medium">Select Price</label>
//           <select  onChange={ handlePrice } value={selectedPrice}  className="select select-bordered w-full" required>
//             <option value="">--Price--</option>
//             {guides.map((guide) => (
//               <option key={guide._id} value={guide.tourPrice}>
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

// export default BookingForm;




//thik module

// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
// import useAuth from '../../../hooks/useAuth';
// import { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { Link } from "react-router";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const BookingForm = ({ packageId, packageTitle, price }) => {

// // const BookingForm = ({ packageId, packageTitle, price, tourGuides }) => {

//   // const { register, handleSubmit, reset } = useForm();

//   //add mine modul
//   const { register, handleSubmit, reset , formState: {errors},
// } = useForm();

//   const { user } = useAuth() || {};

//   const axiosSecure = useAxiosSecure()

//   //add mine end

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(null);

//   const onSubmit = async (data) => {
//     if (!user || !user.email) {
//       Swal.fire("Error", "You must be logged in to book a package", "error");
//       return;
//     }

//     const bookingData = {
//       ...data,
//       email: user?.email,

//       // email: user.email,
//       // name: user.displayName,
//       name: user?.displayName || "",
//       // image: user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg",

//       //imgbb copy korte hobe
//       image: user?.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg",
//       packageId,
//       packageTitle,
//       price,
//       status: "Pending",
//       //addmine
//       payment_status:'unpaid',

//       // payment_status: user?.email,
//       //addmine end

//       date: selectedDate?.toISOString() || new Date().toISOString(),
//     };
//       //addmine modul
//         //  console.log(bookingData)
//         //  axiosSecure.post('/tours', bookingData)
//         //      .then(res => {
//         //       console.log(res.data)
//         // if(res.data.insertedId){

//         //   Swal.fire({
//         //   title: "Confirm your Booking",
//         //   text: "Your booking is placed successfully!",
//         //   icon: "success",
//         //   confirmButtonText: "Go to My Bookings",
//         //   showCancelButton: true
//         // })

//         //      })
//       //addmine end

//     try {
//       // const res = await fetch("https://server-tour.vercel.app/tours", {

//       const res = await fetch("https://server-tour.vercel.app/tours", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(bookingData)
//       });

//       const result = await res.json();

//       if (result.insertedId) {
//         Swal.fire({
//           title: "Confirm your Booking",
//           text: "Your booking is placed successfully!",
//           icon: "success",
//           confirmButtonText: "Go to My Bookings",
//           showCancelButton: true
//         }).then((res) => {
//           if (res.isConfirmed) {
//             window.location.href = "/my-bookings";
//           }
//         });

//         reset();
//         setSelectedDate(null);
//         setIsModalOpen(false);
//       } else {
//         Swal.fire("Error", "Failed to book the package.", "error");
//       }
//     } catch (error) {
//       console.error("Booking Error:", error);
//       Swal.fire("Error", "Something went wrong!", "error");
//     }
//   };

//   if (!user || !user.email) {
//     return (
//       <div className="text-center text-red-500 mt-10">
//         Please log in to book a package.
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Button to open modal */}
//       <h1 className="text-red-700 text-5xl">Booking Form</h1>
//       <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
//         Book Now
//       </button>

//       {/* Booking Modal */}
//       {isModalOpen && (
//         <dialog id="booking_modal" className="modal modal-open">
//           <div className="modal-box w-11/12 max-w-2xl">
//             <h3 className="font-bold text-lg mb-4">Confirm Booking</h3>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//               {/* Package Title */}
//               <div>
//                 {/* <label className="block">Package Name: */}
//                 <label className="label">Package Name:
//                        {/* <input
//                   type="text"
//                   value={packageTitle}
//                    {...register("type", { required: true })}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 /> */}
                  
//                 </label>
//                 <input
//                   type="text"
//                   value={packageTitle}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Name */}
//               <div>
//                 <label className="block">Tourist Name:
                     
                 
                     
                  


//                 </label>
//                 <input
//                   type="text"
//                   value={user.displayName}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />

//               </div>

//               {/* Tourist Email */}
//               <div>
//                 <label className="block">Tourist Email:</label>
//                 <input
//                   type="email"
//                   // value={user.email}
//                   value={user?.email}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Image */}
//               <div>
//                 <label className="block">Tourist Photo URL:</label>
//                 <input
//                   type="text"
//                   value={user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg"}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Price */}
//               <div>
//                 {/* <label className="block">Price:</label> */}
//                 <label className="label">Price:</label>
//                 <input
//                   type="text"
//                   value={`$${price}`}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tour Date using react-datepicker */}
//               <div>
//                 <label className="block">Tour Date:</label>
//                 <DatePicker
//                   selected={selectedDate}
//                   onChange={(date) => setSelectedDate(date)}
//                   className="input input-bordered w-full"
//                   placeholderText="Select your tour date"
//                   required
//                   minDate={new Date().toISOString()}
//                 />
//               </div>

//               {/* Tour Guide */}
//               <div>
//                 <label className="block">Choose Tour Guide:</label>

                


//                 {/* <select {...register("guide")} className="select select-bordered w-full" required> */}
//                   {/* <option value="">Select a guide</option>
                  
//                   */}


//                   {/* <option value="">Select a guide</option> */}

//                   {/* //add */}

                



//                   {/* {Array.isArray(tourGuides) && tourGuides.length > 0 ? (
//                     tourGuides.map((guide) => (
//                       <option key={guide.id} value={guide.name}>
//                         {guide.name}
//                       </option>
//                     ))
//                   )
                  
//                   : (
//                     <option disabled>No guides available</option>
//                   ) 
                  
//                   } */}

//                 {/* </select> */}

//               </div>

//               <div className="modal-action">
//                 <button type="submit" className="btn btn-success">Confirm Booking</button>
//                 <button type="button" className="btn" onClick={() => setIsModalOpen(false)}>
//                   Cancel
//                 </button>
//               </div>

//             </form>
//           </div>
//         </dialog>
//       )}
//     </>
//   );
// };

// export default BookingForm;



//level1

// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
// import useAuth from '../../../hooks/useAuth';
// import { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { Link } from "react-router";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const BookingForm = ({ packageId, packageTitle, price }) => {

// // const BookingForm = ({ packageId, packageTitle, price, tourGuides }) => {

//   // const { register, handleSubmit, reset } = useForm();

//   //add mine modul
//   const { register, handleSubmit, reset , formState: {errors},
// } = useForm();

//   const { user } = useAuth() || {};

//   const axiosSecure = useAxiosSecure()

//   //add mine end

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(null);

//   const onSubmit = async (data) => {
//     if (!user || !user.email) {
//       Swal.fire("Error", "You must be logged in to book a package", "error");
//       return;
//     }

//     const bookingData = {
//       ...data,
//       email: user.email,
//       name: user.displayName,
//       image: user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg",
//       packageId,
//       packageTitle,
//       price,
//       status: "Pending",
//       //addmine
//       payment_status:'unpaid',
//       //addmine end

//       date: selectedDate?.toISOString() || new Date().toISOString(),
//     };
//       //addmine modul
//         //  console.log(bookingData)
//         //  axiosSecure.post('/tours', bookingData)
//         //      .then(res => {
//         //       console.log(res.data)
//         // if(res.data.insertedId){

//         //   Swal.fire({
//         //   title: "Confirm your Booking",
//         //   text: "Your booking is placed successfully!",
//         //   icon: "success",
//         //   confirmButtonText: "Go to My Bookings",
//         //   showCancelButton: true
//         // })

//         //      })
//       //addmine end

//     try {
//       // const res = await fetch("https://server-tour.vercel.app/tours", {
//       const res = await fetch("https://server-tour.vercel.app/tours", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(bookingData)
//       });

//       const result = await res.json();

//       if (result.insertedId) {
//         Swal.fire({
//           title: "Confirm your Booking",
//           text: "Your booking is placed successfully!",
//           icon: "success",
//           confirmButtonText: "Go to My Bookings",
//           showCancelButton: true
//         }).then((res) => {
//           if (res.isConfirmed) {
//             window.location.href = "/my-bookings";
//           }
//         });

//         reset();
//         setSelectedDate(null);
//         setIsModalOpen(false);
//       } else {
//         Swal.fire("Error", "Failed to book the package.", "error");
//       }
//     } catch (error) {
//       console.error("Booking Error:", error);
//       Swal.fire("Error", "Something went wrong!", "error");
//     }
//   };

//   if (!user || !user.email) {
//     return (
//       <div className="text-center text-red-500 mt-10">
//         Please log in to book a package.
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Button to open modal */}
//       <h1 className="text-red-700 text-5xl">Booking Form</h1>
//       <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
//         Book Now
//       </button>

//       {/* Booking Modal */}
//       {isModalOpen && (
//         <dialog id="booking_modal" className="modal modal-open">
//           <div className="modal-box w-11/12 max-w-2xl">
//             <h3 className="font-bold text-lg mb-4">Confirm Booking</h3>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//               {/* Package Title */}
//               <div>
//                 {/* <label className="block">Package Name: */}
//                 <label className="label">Package Name:
//                        {/* <input
//                   type="text"
//                   value={packageTitle}
//                    {...register("type", { required: true })}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 /> */}
                  
//                 </label>
//                 <input
//                   type="text"
//                   value={packageTitle}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Name */}
//               <div>
//                 <label className="block">Tourist Name:
                     
//                       {/* <input
//                   type="text"
//                   value={user.displayName}
//                    {...register("type", { required: true })}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 /> */}

//                 </label>
//                 <input
//                   type="text"
//                   value={user.displayName}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Email */}
//               <div>
//                 <label className="block">Tourist Email:</label>
//                 <input
//                   type="email"
//                   value={user.email}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Image */}
//               <div>
//                 <label className="block">Tourist Photo URL:</label>
//                 <input
//                   type="text"
//                   value={user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg"}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Price */}
//               <div>
//                 {/* <label className="block">Price:</label> */}
//                 <label className="label">Price:</label>
//                 <input
//                   type="text"
//                   value={`$${price}`}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tour Date using react-datepicker */}
//               <div>
//                 <label className="block">Tour Date:</label>
//                 <DatePicker
//                   selected={selectedDate}
//                   onChange={(date) => setSelectedDate(date)}
//                   className="input input-bordered w-full"
//                   placeholderText="Select your tour date"
//                   required
//                   minDate={new Date().toISOString()}
//                 />
//               </div>

//               {/* Tour Guide */}
//               <div>
//                 <label className="block">Choose Tour Guide:</label>

//                 {/* <select {...register("guide")} className="select select-bordered w-full" required> */}
//                   {/* <option value="">Select a guide</option>
                  
//                   */}


//                   {/* <option value="">Select a guide</option> */}

//                   {/* //add */}

                



//                   {/* {Array.isArray(tourGuides) && tourGuides.length > 0 ? (
//                     tourGuides.map((guide) => (
//                       <option key={guide.id} value={guide.name}>
//                         {guide.name}
//                       </option>
//                     ))
//                   )
                  
//                   : (
//                     <option disabled>No guides available</option>
//                   ) 
                  
//                   } */}

//                 {/* </select> */}

//               </div>

//               <div className="modal-action">
//                 <button type="submit" className="btn btn-success">Confirm Booking</button>
//                 <button type="button" className="btn" onClick={() => setIsModalOpen(false)}>
//                   Cancel
//                 </button>
//               </div>

//             </form>
//           </div>
//         </dialog>
//       )}
//     </>
//   );
// };

// export default BookingForm;










//thik double

// import { useForm } from "react-hook-form";
// import Swal from "sweetalert2";
// import useAuth from '../../../hooks/useAuth';
// import { useState } from "react";
// import DatePicker from "react-datepicker";
// import "react-datepicker/dist/react-datepicker.css";
// import { Link } from "react-router";
// import useAxiosSecure from "../../../hooks/useAxiosSecure";

// const BookingForm = ({ packageId, packageTitle, price, tourGuides }) => {

//   // const { register, handleSubmit, reset } = useForm();

//   //add mine modul
//   const { register, handleSubmit, reset , formState: {errors},
// } = useForm();

//   const { user } = useAuth() || {};

//   const axiosSecure = useAxiosSecure()

//   //add mine end

//   const [isModalOpen, setIsModalOpen] = useState(false);
//   const [selectedDate, setSelectedDate] = useState(null);

//   const onSubmit = async (data) => {
//     if (!user || !user.email) {
//       Swal.fire("Error", "You must be logged in to book a package", "error");
//       return;
//     }

//     const bookingData = {
//       ...data,
//       email: user.email,
//       name: user.displayName,
//       image: user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg",
//       packageId,
//       packageTitle,
//       price,
//       status: "Pending",
//       //addmine
//       payment_status:'unpaid',
//       //addmine end

//       date: selectedDate?.toISOString() || new Date().toISOString(),
//     };
//       //addmine modul
//         //  console.log(bookingData)
//         //  axiosSecure.post('/tours', bookingData)
//         //      .then(res => {
//         //       console.log(res.data)
//         // if(res.data.insertedId){

//         //   Swal.fire({
//         //   title: "Confirm your Booking",
//         //   text: "Your booking is placed successfully!",
//         //   icon: "success",
//         //   confirmButtonText: "Go to My Bookings",
//         //   showCancelButton: true
//         // })

//         //      })
//       //addmine end

//     try {
//       // const res = await fetch("https://server-tour.vercel.app/tours", {
//       const res = await fetch("https://server-tour.vercel.app/tours", {
//         method: "POST",
//         headers: { "Content-Type": "application/json" },
//         body: JSON.stringify(bookingData)
//       });

//       const result = await res.json();

//       if (result.insertedId) {
//         Swal.fire({
//           title: "Confirm your Booking",
//           text: "Your booking is placed successfully!",
//           icon: "success",
//           confirmButtonText: "Go to My Bookings",
//           showCancelButton: true
//         }).then((res) => {
//           if (res.isConfirmed) {
//             window.location.href = "/my-bookings";
//           }
//         });

//         reset();
//         setSelectedDate(null);
//         setIsModalOpen(false);
//       } else {
//         Swal.fire("Error", "Failed to book the package.", "error");
//       }
//     } catch (error) {
//       console.error("Booking Error:", error);
//       Swal.fire("Error", "Something went wrong!", "error");
//     }
//   };

//   if (!user || !user.email) {
//     return (
//       <div className="text-center text-red-500 mt-10">
//         Please log in to book a package.
//       </div>
//     );
//   }

//   return (
//     <>
//       {/* Button to open modal */}
//       <h1 className="text-red-700 text-5xl">Booking Form</h1>
//       <button className="btn btn-primary mt-4" onClick={() => setIsModalOpen(true)}>
//         Book Now
//       </button>

//       {/* Booking Modal */}
//       {isModalOpen && (
//         <dialog id="booking_modal" className="modal modal-open">
//           <div className="modal-box w-11/12 max-w-2xl">
//             <h3 className="font-bold text-lg mb-4">Confirm Booking</h3>

//             <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

//               {/* Package Title */}
//               <div>
//                 {/* <label className="block">Package Name: */}
//                 <label className="label">Package Name:
//                        {/* <input
//                   type="text"
//                   value={packageTitle}
//                    {...register("type", { required: true })}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 /> */}
                  
//                 </label>
//                 <input
//                   type="text"
//                   value={packageTitle}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Name */}
//               <div>
//                 <label className="block">Tourist Name:
                     
//                       {/* <input
//                   type="text"
//                   value={user.displayName}
//                    {...register("type", { required: true })}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 /> */}

//                 </label>
//                 <input
//                   type="text"
//                   value={user.displayName}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Email */}
//               <div>
//                 <label className="block">Tourist Email:</label>
//                 <input
//                   type="email"
//                   value={user.email}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tourist Image */}
//               <div>
//                 <label className="block">Tourist Photo URL:</label>
//                 <input
//                   type="text"
//                   value={user.photoURL || "https://i.ibb.co/ZVFsg37/default-profile.jpg"}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Price */}
//               <div>
//                 {/* <label className="block">Price:</label> */}
//                 <label className="label">Price:</label>
//                 <input
//                   type="text"
//                   value={`$${price}`}
//                   readOnly
//                   className="input input-bordered w-full bg-gray-100"
//                 />
//               </div>

//               {/* Tour Date using react-datepicker */}
//               <div>
//                 <label className="block">Tour Date:</label>
//                 <DatePicker
//                   selected={selectedDate}
//                   onChange={(date) => setSelectedDate(date)}
//                   className="input input-bordered w-full"
//                   placeholderText="Select your tour date"
//                   required
//                   minDate={new Date().toISOString()}
//                 />
//               </div>

//               {/* Tour Guide */}
//               <div>
//                 <label className="block">Choose Tour Guide:</label>

//                 {/* <select {...register("guide")} className="select select-bordered w-full" required>
//                   <option value="">Select a guide</option>
//                   {Array.isArray(tourGuides) && tourGuides.length > 0 ? (
//                     tourGuides.map((guide) => (
//                       <option key={guide.id} value={guide.name}>
//                         {guide.name}
//                       </option>
//                     ))
//                   ) : (
//                     <option disabled>No guides available</option>
//                   )}
//                 </select> */}

//               </div>

//               <div className="modal-action">
//                 <button type="submit" className="btn btn-success">Confirm Booking</button>
//                 <button type="button" className="btn" onClick={() => setIsModalOpen(false)}>
//                   Cancel
//                 </button>
//               </div>

//             </form>
//           </div>
//         </dialog>
//       )}
//     </>
//   );
// };

// export default BookingForm;












// 1
// import React, { useState, useContext } from 'react';

// import React, { useState} from 'react';
// import DatePicker from 'react-datepicker';
// import 'react-datepicker/dist/react-datepicker.css';
// import Swal from 'sweetalert2';

// // import { AuthContext } from '../contexts/AuthProvider'; // adjust if your path is different
// import { useNavigate } from 'react-router';
// import useAuth from '../../../hooks/useAuth';

// // const BookingForm = ({ selectedPackage, guides }) => {
// const BookingForm = ({  guides }) => {

// //   const { user } = useContext(AuthContext);
// //  // must provide name, email, photoURL
// //add mine
// const {user} = useAuth();
// const { selectedPackage, setSelectedPackage } = useState();

// //add mine end

//   const [selectedDate, setSelectedDate] = useState(new Date());
//   const [selectedGuide, setSelectedGuide] = useState('');
//   const navigate = useNavigate();

//   const handleBooking = () => {
//     if (!user) {
//       Swal.fire('Login Required', 'Please login to book a package.', 'warning');
//       return;
//     }

//     const bookingData = {
//     //   packageName: selectedPackage.name,
//       name: user.displayName,
//       touristName: user.displayName,
//       touristEmail: user.email,
//       touristImage: user.photoURL,
//     //   price: selectedPackage.price,
//     //   price:price,
//       tourDate: selectedDate.toISOString(),
//       tourGuide: selectedGuide,
//       status: 'pending',
//     };

//     // Example API call (replace with your API or Firebase logic)
//     fetch('/bookings', {
//       method: 'POST',
//       headers: {
//         'Content-Type': 'application/json',
//       },
//       body: JSON.stringify(bookingData),
//     })
//       .then((res) => res.json())
//       .then((data) => {
//         if (data.success) {
//           Swal.fire({
//             title: 'Confirm your Booking',
//             text: 'Your booking has been placed successfully!',
//             icon: 'success',
//             confirmButtonText: 'Go to My Bookings',
//           }).then(() => navigate('/my-bookings'));
//         }
//       })
//       .catch((err) => {
//         console.error(err);
//         Swal.fire('Error', 'Something went wrong. Try again.', 'error');
//       });
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 border rounded-lg shadow">
//       <h2 className="text-xl font-bold mb-4">Book Your Tour</h2>
//       <div className="mb-4">
//         <label className="block mb-1">Name of the Package</label>
//         <input
//           type="text"
//           value={name}
//         //   value={selectedPackage.name}
//         //   value={name}
          
//           readOnly
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1">Tourist Name</label>

//         <input
//           type="text"
//           value={user?.displayName || ''}
//           readOnly
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1">Tourist Email</label>
//         <input
//           type="email"
//           value={user?.email || ''}
//           readOnly
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1">Tourist Image URL</label>
//         <input
//           type="text"
//           value={user?.photoURL || ''}
//           readOnly
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1">Price</label>
//         <input
//           type="text"
      
//         //   value={`$${selectedPackage.price}`}
//         //   value={price}
//           readOnly
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-4">
//         <label className="block mb-1">Tour Date</label>
//         <DatePicker
//           selected={selectedDate}
//           onChange={(date) => setSelectedDate(date)}
//           className="w-full border px-3 py-2 rounded"
//         />
//       </div>
//       <div className="mb-6">
//         <label className="block mb-1">Tour Guide Name</label>
//         <select
//           className="w-full border px-3 py-2 rounded"
//           value={selectedGuide}
//           onChange={(e) => setSelectedGuide(e.target.value)}
//         >
//           <option value="">Select a guide</option>
//           {/* {guides.map((guide) => ( */}
//           {guides?.map((guide) => (
//             <option key={guide.id} value={guide.name}>
//               {guide.name}
//             </option>
//           ))}
//         </select>
//       </div>
//       <button
//         onClick={handleBooking}
//         className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
//         disabled={!user}
//       >
//         Book Now
//       </button>
//     </div>
//   );
// };

// export default BookingForm;

