





import React from 'react';
import { useForm } from 'react-hook-form';
import useAxiosSecure from '../../../hooks/useAxiosSecure';


const AdminAddPackage = () => {
  const axiosSecure = useAxiosSecure();
  const { register, handleSubmit, reset } = useForm();

  const onSubmit = async (data) => {
    try {
   
      const packageData = {
        ...data,
        status: 'pending',
        payment_status: 'unpaid',
        delivery_status: 'not_collected',
        date: new Date().toISOString(),
      };

      const response = await axiosSecure.post('/pakage', packageData);

      if (response.data.insertedId) {
        alert('Package added successfully!');
        reset();
      } else {
        alert('Failed to add package');
      }
    } catch (error) {
      console.error('Error adding package:', error);
      alert('Something went wrong');
    }
  };

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-10">
      <h2 className="text-3xl font-bold mb-6 text-center">Add New Package</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

        <div>
          <label className="label">
            <span className="label-text font-semibold">Package Name</span>
          </label>
          <input
            type="text"
            placeholder="Enter package name"
            {...register('packageName', { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-semibold">Tour Price</span>
          </label>
          <input
            type="number"
            placeholder="Enter tour price"
            {...register('tourPrice', { required: true, min: 0 })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-semibold">Guide Name</span>
          </label>
          <input
            type="text"
            placeholder="Enter guide name"
            {...register('guide', { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-semibold">Tourist Name</span>
          </label>
          <input
            type="text"
            placeholder="Enter tourist name"
            {...register('touristName', { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-semibold">Tourist Email</span>
          </label>
          <input
            type="email"
            placeholder="Enter tourist email"
            {...register('email', { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <div>
          <label className="label">
            <span className="label-text font-semibold">Tourist Image URL</span>
          </label>
          <input
            type="url"
            placeholder="Enter image URL"
            {...register('touristImage', { required: true })}
            className="input input-bordered w-full"
          />
        </div>

        <button
          type="submit"
          className="btn btn-primary w-full"
        >
          Add Package
        </button>
      </form>
    </div>
  );
};

export default AdminAddPackage;




// components/AddPackage.jsx
// import React from 'react';

// import useAxiosSecure from '../../../hooks/useAxiosSecure';
// import { useForm } from 'react-hook-form';


// const AdminAddPackage = () => {
//   const [axiosSecure] = useAxiosSecure();
//   const { register, handleSubmit, reset } = useForm();

//   const onSubmit = async (data) => {
//     try {
//       const packageData = {
//         ...data,
//         status: 'pending',
//         payment_status: 'unpaid',
//         delivery_status: 'not_collected',
//         date: new Date().toISOString(),
//       };

//       const res = await axiosSecure.post('/tours', packageData);
//       if (res.data.insertedId) {
//         alert('✅ Package added successfully!');
//         reset();
//       } else {
//         alert('❌ Failed to add package');
//       }
//     } catch (err) {
//       console.error(err);
//       alert('🚨 Something went wrong!');
//     }
//   };

//   return (
//     <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow mt-10">
//       <h2 className="text-2xl font-bold mb-6 text-center">➕ Add New Package</h2>
//       <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">

//         <input {...register('packageName', { required: true })} className="input input-bordered w-full" placeholder="Package Name" />

//         <input type="number" {...register('tourPrice', { required: true, min: 0 })} className="input input-bordered w-full" placeholder="Tour Price" />

//         <input {...register('guide', { required: true })} className="input input-bordered w-full" placeholder="Guide Name" />

//         <input {...register('touristName', { required: true })} className="input input-bordered w-full" placeholder="Tourist Name" />

//         <input type="email" {...register('email', { required: true })} className="input input-bordered w-full" placeholder="Tourist Email" />

//         <input type="url" {...register('touristImage', { required: true })} className="input input-bordered w-full" placeholder="Tourist Image URL" />

//         <button type="submit" className="btn btn-primary w-full">Submit Package</button>
//       </form>
//     </div>
//   );
// };

// export default AdminAddPackage;
