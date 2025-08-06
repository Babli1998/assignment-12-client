
import { Elements } from '@stripe/react-stripe-js';
import { loadStripe } from '@stripe/stripe-js';
import React from 'react';
import PaymentForm from './PaymentForm';


const stripePromise = loadStripe(import.meta.env.VITE_payment_key)

// const stripePromise = loadStripe('pk_test_6pRNASCoBOKtIshFeQd4XMUh')
// (import.meta.env.VITE_payment_Key)

const Payment = () => {
    return (
        <Elements stripe={stripePromise}>
            <PaymentForm></PaymentForm>
        </Elements>
    );
};

export default Payment;











// import React from 'react';
// import { Elements } from '@stripe/react-stripe-js';
// import { loadStripe } from '@stripe/stripe-js';
// import { useParams } from 'react-router';
// import PaymentForm from './PaymentForm';

// const stripePromise = loadStripe(import.meta.env.VITE_PAYMENT_KEY);

// const Payment = () => {
//   const { bookingId } = useParams(); // ✅ ঠিক প্যারামিটার নাম

//   return (
//     <div className="max-w-xl mx-auto px-4">
//       <h2 className="text-2xl font-bold mb-6 text-center">Complete Your Payment</h2>
//       <p className="text-center text-gray-600 mb-4">Booking ID: <span className="font-mono">{bookingId}</span></p>

//       <Elements stripe={stripePromise}>
//         <PaymentForm bookingId={bookingId} /> {/* ✅ চাইলে id পাস করো */}
//       </Elements>
//     </div>
//   );
// };

// export default Payment;









// // pages/Payment.jsx
// import { useParams } from 'react-router';
// import { useEffect, useState } from 'react';
// import { useQuery } from '@tanstack/react-query';

// import {
//   CardElement,
//   useStripe,
//   useElements
// } from '@stripe/react-stripe-js';

// import Swal from 'sweetalert2';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';

// const Payment = () => {
//   const { bookingId } = useParams();
//   const axiosSecure = useAxiosSecure();
//   const stripe = useStripe();
//   const elements = useElements();

//   const [clientSecret, setClientSecret] = useState('');
//   const [processing, setProcessing] = useState(false);

//   // 1. Fetch Booking Details
//   const { data: booking = {}, isLoading } = useQuery({
//     queryKey: ['payment', bookingId],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${bookingId}`);
//       return res.data;
//     },
//   });

//   // 2. Create Payment Intent
//   useEffect(() => {
//     if (booking?.price) {
//       axiosSecure
//         .post('/tours', { price: booking.price })
//         .then(res => {
//           setClientSecret(res.data.clientSecret);
//         });
//     }
//   }, [booking, axiosSecure]);

//   // 3. Handle Payment Submission
//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     if (!stripe || !elements) return;

//     const card = elements.getElement(CardElement);
//     if (!card) return;

//     setProcessing(true);

//     const { error, paymentMethod } = await stripe.createPaymentMethod({
//       type: 'card',
//       card
//     });

//     if (error) {
//       Swal.fire('Error', error.message, 'error');
//       setProcessing(false);
//       return;
//     }

//     const { paymentIntent, error: confirmError } =
//       await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card,
//           billing_details: {
//             email: booking.userEmail || 'unknown',
//             name: booking.userName || 'Unknown User',
//           },
//         },
//       });

//     if (confirmError) {
//       Swal.fire('Error', confirmError.message, 'error');
//       setProcessing(false);
//       return;
//     }

//     if (paymentIntent.status === 'succeeded') {
//       // Save to DB
//       await axiosSecure.post('/api/payment', {
//         bookingId,
//         transactionId: paymentIntent.id,
//       });

//       Swal.fire('Success', 'Payment completed successfully!', 'success');
//     }

//     setProcessing(false);
//   };

//   if (isLoading) return <p>Loading booking info...</p>;

//   return (
//     <div className="max-w-md mx-auto mt-10 p-6 shadow-lg rounded-lg bg-white">
//       <h2 className="text-2xl font-bold mb-4">Pay for: {booking.packageName}</h2>
//       <p className="mb-2">Price: ${booking.price}</p>
//       <p className="mb-4 text-gray-500">Guide: {booking.guideName}</p>

//       <form onSubmit={handleSubmit}>
//         <CardElement
//           options={{
//             style: {
//               base: {
//                 fontSize: '16px',
//                 color: '#424770',
//               },
//               invalid: {
//                 color: '#9e2146',
//               },
//             },
//           }}
//         />
//         <button
//           type="submit"
//           disabled={!stripe || !clientSecret || processing}
//           className="btn btn-primary mt-5 w-full"
//         >
//           {processing ? 'Processing...' : 'Pay Now'}
//         </button>
//       </form>
//     </div>
//   );
// };

// export default Payment;
