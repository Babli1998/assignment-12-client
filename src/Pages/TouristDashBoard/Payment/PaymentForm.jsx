



import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
import { useQuery } from '@tanstack/react-query';
import React, { useState } from 'react';

import Swal from 'sweetalert2';
import useAuth from '../../../hooks/useAuth';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import { useNavigate, useParams } from 'react-router';
import useTrackingLogger from '../../../hooks/useTrackingLogger';


const PaymentForm = () => {
    const stripe = useStripe();
    const elements = useElements();
    const { bookingId } = useParams();
    const { user } = useAuth();
    const axiosSecure = useAxiosSecure();

    const { logTracking } = useTrackingLogger();

    const navigate = useNavigate();

    const [error, setError] = useState('');

    const { isPending, data: parcelInfo = {} } = useQuery({
        // queryKey: ['tours', bookingId],
        queryKey: ['tours', bookingId],
        queryFn: async () => {
            const res = await axiosSecure.get(`/tours/${bookingId}`);

            // const res = await axiosSecure.get(`/payments/${bookingId}`);

            // const res = await axiosSecure.get(`/payments`);

      
          
            return res.data;
        }
    })

    if (isPending) {
        return '...loading'
    }

    // const amount = parcelInfo.cost;
    const amount = parseInt(parcelInfo.tourPrice);
    console.log(parcelInfo)

    const amountInCents = amount * 100;
    
    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!stripe || !elements) {
            return;
        }

        const card = elements.getElement(CardElement);

        if (!card) {
            return;
        }

        // step- 1: validate the card
        const { error, paymentMethod } = await stripe.createPaymentMethod({
            type: 'card',
            card
        })

        if (error) {
            setError(error.message);
        }
        else {
            setError('');
            console.log('payment method', paymentMethod);

            // step-2: create payment intent
            const res = await axiosSecure.post('/create-payment-intent', {
                amountInCents,
               bookingId
            })

            const clientSecret = res.data.clientSecret;

            // step-3: confirm payment
            const result = await stripe.confirmCardPayment(clientSecret, {
                payment_method: {
                    card: elements.getElement(CardElement),
                    billing_details: {
                        name: user.displayName,
                        email: user.email
                    },
                },
            });
            console.log(result)

            if (result.error) {
                setError(result.error.message);
            } else {
                setError('');
                if (result.paymentIntent.status === 'succeeded') {
                    console.log('Payment succeeded!');
                    const transactionId = result.paymentIntent.id;
                    // step-4 mark parcel paid also create payment history
                    const paymentData = {
                        bookingId,
                        email: user.email,
                        amount,
                        transactionId: transactionId,
                        paymentMethod: result.paymentIntent.payment_method_types
                    }

                    const paymentRes = await axiosSecure.post('/payments', paymentData);
                    if (paymentRes.data.insertedId) {

                        // ✅ Show SweetAlert with transaction ID
                        await Swal.fire({
                            icon: 'success',
                            title: 'Payment Successful!',
                            html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
                            confirmButtonText: 'Go to My Parcels',
                        });


                        await logTracking(
                            {
                                tracking_id: parcelInfo.tracking_id,
                                status: "payment_done",
                                details: `Paid by ${user.displayName}`,
                                updated_by: user.email,
                            }
                        )

                
                    navigate('/dashboard/my-bookings');
                    // navigate('/my-bookings');

                }
            }
        }
    }

}

return (
    <div>
        <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto">
            <CardElement className="p-2 border rounded">
            </CardElement>
            <button
                type='submit'
                className="btn btn-primary text-black w-full"
                disabled={!stripe}
            >
                Pay ${amount}
            </button>
            {
                error && <p className='text-red-500'>{error}</p>
            }
        </form>
    </div>
);
};

export default PaymentForm;

















// import React, { useState } from 'react';
// import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
// import { useQuery } from '@tanstack/react-query';
// import { useNavigate, useParams } from 'react-router';
// import Swal from 'sweetalert2';

// // Custom hooks
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import useTrackingLogger from '../../../hooks/useTrackingLogger';

// const PaymentForm = () => {
//   const stripe = useStripe();
//   const elements = useElements();
//   const { bookingId } = useParams();
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const { logTracking } = useTrackingLogger();
//   const navigate = useNavigate();

//   const [error, setError] = useState('');
//   const [processing, setProcessing] = useState(false);

//   // Tour info fetch
//   const { isLoading, data: parcelInfo = {} } = useQuery({
//     queryKey: ['tours', bookingId],
//     queryFn: async () => {
//       const res = await axiosSecure.get(`/tours/${bookingId}`);
//       return res.data;
//     }
//   });

//   if (isLoading) {
//     return <p className="text-center text-gray-600">Loading tour info...</p>;
//   }

//   const amount = parseFloat(parcelInfo.tourPrice) || 0;
//   const amountInCents = Math.round(amount * 100);

//   const handleSubmit = async (e) => {
//     e.preventDefault();

//     if (!stripe || !elements) return;
//     setProcessing(true);
//     setError('');

//     const card = elements.getElement(CardElement);
//     if (!card) {
//       setError('Card details not found.');
//       setProcessing(false);
//       return;
//     }

//     // 1. Create Payment Method
//     const { error: methodError, paymentMethod } = await stripe.createPaymentMethod({
//       type: 'card',
//       card,
//     });

//     if (methodError) {
//       setError(methodError.message);
//       setProcessing(false);
//       return;
//     }

//     try {
//       // 2. Create Payment Intent
//       const { data: intentData } = await axiosSecure.post('/create-payment-intent', {
//         amountInCents,
//         bookingId,
//       });

//       const clientSecret = intentData.clientSecret;

//       // 3. Confirm Payment
//       const { error: confirmError, paymentIntent } = await stripe.confirmCardPayment(clientSecret, {
//         payment_method: {
//           card,
//           billing_details: {
//             name: user.displayName || 'Unknown User',
//             email: user.email || 'unknown@example.com',
//           },
//         },
//       });

//       if (confirmError) {
//         setError(confirmError.message);
//         setProcessing(false);
//         return;
//       }

//       if (paymentIntent.status === 'succeeded') {
//         // 4. Save payment info
//         const paymentData = {
//           bookingId,
//           email: user.email,
//           amount,
//           transactionId: paymentIntent.id,
//           paymentMethod: paymentIntent.payment_method_types,
//         };

//         const paymentRes = await axiosSecure.post('/payments', paymentData);

//         if (paymentRes.data.insertedId) {
//           await Swal.fire({
//             icon: 'success',
//             title: 'Payment Successful!',
//             html: `<strong>Transaction ID:</strong> <code>${paymentIntent.id}</code>`,
//             confirmButtonText: 'Go to My Bookings',
//           });

//           // Optional tracking log
//           await logTracking({
//             tracking_id: parcelInfo.tracking_id || 'N/A',
//             status: 'payment_done',
//             details: `Paid by ${user.displayName}`,
//             updated_by: user.email,
//           });

//           navigate('/my-bookings');
//         }
//       }

//     } catch (err) {
//       console.error(err);
//       setError('Payment failed. Please try again.');
//     }

//     setProcessing(false);
//   };

//   return (
//     <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
//       <h2 className="text-xl font-semibold mb-4 text-center">
//         Pay ৳{amount.toFixed(2)} for {parcelInfo.packageName}
//       </h2>
//       <form onSubmit={handleSubmit} className="space-y-4">
//         <CardElement
//           options={{
//             style: {
//               base: {
//                 fontSize: '16px',
//                 color: '#424770',
//                 '::placeholder': { color: '#aab7c4' },
//               },
//               invalid: { color: '#9e2146' },
//             },
//           }}
//         />
//         <button
//           type="submit"
//           disabled={!stripe || processing}
//           className={`w-full py-2 rounded bg-blue-600 text-white font-bold ${processing ? 'opacity-50 cursor-not-allowed' : 'hover:bg-blue-700'}`}
//         >
//           {processing ? 'Processing...' : `Pay ৳${amount.toFixed(2)}`}
//         </button>
//         {error && <p className="text-red-500 text-center">{error}</p>}
//       </form>
//     </div>
//   );
// };

// export default PaymentForm;








//thik double

// import { CardElement, useElements, useStripe } from '@stripe/react-stripe-js';
// import { useQuery } from '@tanstack/react-query';
// import React, { useState } from 'react';

// import Swal from 'sweetalert2';
// import useAuth from '../../../hooks/useAuth';
// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useNavigate, useParams } from 'react-router';
// // import useTrackingLogger from '../../../hooks/useTrackingLogger';

// const PaymentForm = () => {
//     const stripe = useStripe();
//     const elements = useElements();
//     const { bookingId } = useParams();
//     const { user } = useAuth();
//     const axiosSecure = useAxiosSecure();

//     const { logTracking } = useTrackingLogger();

//     const navigate = useNavigate();

//     const [error, setError] = useState('');

//     const { isPending, data: parcelInfo = {} } = useQuery({
//         queryKey: ['tours', bookingId],
//         queryFn: async () => {
//             const res = await axiosSecure.get(`/tours/${bookingId}`);
          
//             return res.data;
//         }
//     })

//     if (isPending) {
//         return '...loading'
//     }

//     const amount = parcelInfo.cost;
//     const amountInCents = amount * 100;
    
//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         if (!stripe || !elements) {
//             return;
//         }

//         const card = elements.getElement(CardElement);

//         if (!card) {
//             return;
//         }

//         // step- 1: validate the card
//         const { error, paymentMethod } = await stripe.createPaymentMethod({
//             type: 'card',
//             card
//         })

//         if (error) {
//             setError(error.message);
//         }
//         else {
//             setError('');
//             console.log('payment method', paymentMethod);

//             // step-2: create payment intent
//             const res = await axiosSecure.post('/create-payment-intent', {
//                 amountInCents,
//                bookingId
//             })

//             const clientSecret = res.data.clientSecret;

//             // step-3: confirm payment
//             const result = await stripe.confirmCardPayment(clientSecret, {
//                 payment_method: {
//                     card: elements.getElement(CardElement),
//                     billing_details: {
//                         name: user.displayName,
//                         email: user.email
//                     },
//                 },
//             });

//             if (result.error) {
//                 setError(result.error.message);
//             } else {
//                 setError('');
//                 if (result.paymentIntent.status === 'succeeded') {
//                     console.log('Payment succeeded!');
//                     const transactionId = result.paymentIntent.id;
//                     // step-4 mark parcel paid also create payment history
//                     const paymentData = {
//                         bookingId,
//                         email: user.email,
//                         amount,
//                         transactionId: transactionId,
//                         paymentMethod: result.paymentIntent.payment_method_types
//                     }

//                     const paymentRes = await axiosSecure.post('/payments', paymentData);
//                     if (paymentRes.data.insertedId) {

//                         // ✅ Show SweetAlert with transaction ID
//                         await Swal.fire({
//                             icon: 'success',
//                             title: 'Payment Successful!',
//                             html: `<strong>Transaction ID:</strong> <code>${transactionId}</code>`,
//                             confirmButtonText: 'Go to My Parcels',
//                         });


//                         await logTracking(
//                             {
//                                 tracking_id: parcelInfo.tracking_id,
//                                 status: "payment_done",
//                                 details: `Paid by ${user.displayName}`,
//                                 updated_by: user.email,
//                             }
//                         )

//                     // ✅ Redirect to /myParcels
//                     // navigate('/dashboard/myParcels');
//                     navigate('/my-bookings');

//                 }
//             }
//         }
//     }





// }

// return (
//     <div>
//         <form onSubmit={handleSubmit} className="space-y-4 bg-white p-6 rounded-xl shadow-md w-full max-w-md mx-auto">
//             <CardElement className="p-2 border rounded">
//             </CardElement>
//             <button
//                 type='submit'
//                 className="btn btn-primary text-black w-full"
//                 disabled={!stripe}
//             >
//                 Pay ${amount}
//             </button>
//             {
//                 error && <p className='text-red-500'>{error}</p>
//             }
//         </form>
//     </div>
// );
// };

// export default PaymentForm;












// import React from 'react';

// const PaymentForm = () => {
//     return (
//         <div>
            
      


//         </div>
//     );
// };

// export default PaymentForm;