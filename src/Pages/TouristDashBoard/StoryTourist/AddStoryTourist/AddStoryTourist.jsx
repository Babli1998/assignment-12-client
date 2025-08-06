

import { useState } from "react";
import { useNavigate } from "react-router";
import useAuth from "../../../../hooks/useAuth";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const AddStoryTourist = () => {
  const { user } = useAuth();
  const axiosSecure = useAxiosSecure();
  const [images, setImages] = useState([]);
  const navigate = useNavigate();

  const handleImageChange = (e) => {
    setImages([...e.target.files]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const title = e.target.title.value;
    const text = e.target.text.value;

    // Upload all selected images to imgbb
    const uploadedImageURLs = await Promise.all(
      images.map(async (img) => {
        const formData = new FormData();
        formData.append("image", img);

        const res = await fetch(
          `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`,
          {
            method: "POST",
            body: formData,
          }
        );

        const data = await res.json();
        return data.data.url;
      })
    );

    const story = {
      email: user?.email,
      title,
      text,
      images: uploadedImageURLs,
      createdAt: new Date().toISOString(),
    };

    await axiosSecure.post("/tours", story);
    navigate("/manage-storytourist");
  };

  return (

    <div>
       
       {/* <h1 className="text-5xl text-orange-400">AddStoryTourist</h1> */}
       <h1 className="text-5xl text-cyan-400">AddStoryTourist</h1>

    <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto space-y-4 bg-gray-100">
      <input
        name="title"
        className="input input-bordered w-full"
        placeholder="Title"
        required
      />

      <textarea
        name="text"
        className="textarea textarea-bordered w-full"
        rows="6"
        placeholder="Write your story..."
        required
      />

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleImageChange}
        className="file-input file-input-bordered w-full"
      />

      {/* ✅ Preview Selected Images */}
      {images.length > 0 && (
        <div className="grid grid-cols-3 gap-3">
          {images.map((img, index) => (
            <img
              key={index}
              src={URL.createObjectURL(img)}
              alt="preview"
              className="h-24 object-cover rounded border"
            />
          ))}
        </div>
      )}

      <button className="btn btn-primary w-full">Submit</button>
    </form>
    </div>
  );
};

export default AddStoryTourist;




//ad29

// import { useState } from "react";
// import { useNavigate } from "react-router";
// import useAuth from "../../../../hooks/useAuth";
// import useAxiosSecure from "../../../../hooks/useAxiosSecure";

// const AddStoryTourist = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [images, setImages] = useState([]);
//   const navigate = useNavigate();

//   const handleImageChange = (e) => {
//     setImages([...e.target.files]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const title = e.target.title.value;
//     const text = e.target.text.value;

//     // Upload all selected images to imgbb
//     const uploadedImageURLs = await Promise.all(
//       images.map(async (img) => {
//         const formData = new FormData();
//         formData.append("image", img);

//         const res = await fetch(
//           `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`,
//           {
//             method: "POST",
//             body: formData,
//           }
//         );

//         const data = await res.json();
//         return data.data.url;
//       })
//     );

//     const story = {
//       email: user?.email,
//       title,
//       text,
//       images: uploadedImageURLs,
//       createdAt: new Date().toISOString(),
//     };

//     await axiosSecure.post("/tours", story);
//     navigate("/manage-storytourist");
//   };

//   return (

//     <div>
       
//        <h1 className="text-5xl text-orange-400">AddStoryTourist</h1>

//     <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto space-y-4">
//       <input
//         name="title"
//         className="input input-bordered w-full"
//         placeholder="Title"
//         required
//       />

//       <textarea
//         name="text"
//         className="textarea textarea-bordered w-full"
//         rows="6"
//         placeholder="Write your story..."
//         required
//       />

//       <input
//         type="file"
//         multiple
//         accept="image/*"
//         onChange={handleImageChange}
//         className="file-input file-input-bordered w-full"
//       />

//       {/* ✅ Preview Selected Images */}
//       {images.length > 0 && (
//         <div className="grid grid-cols-3 gap-3">
//           {images.map((img, index) => (
//             <img
//               key={index}
//               src={URL.createObjectURL(img)}
//               alt="preview"
//               className="h-24 object-cover rounded border"
//             />
//           ))}
//         </div>
//       )}

//       <button className="btn btn-primary w-full">Submit</button>
//     </form>
//     </div>
//   );
// };

// export default AddStoryTourist;





// import { useState } from "react";
// import { useNavigate } from "react-router"; // ✅ Correct import
// import useAuth from "../../../../hooks/useAuth";
// import useAxiosSecure from "../../../../hooks/useAxiosSecure";

// const AddStoryTourist = () => {
//   const { user } = useAuth();
//   const axiosSecure = useAxiosSecure();
//   const [images, setImages] = useState([]);
//   const navigate = useNavigate();

//   const handleImageChange = (e) => {
//     setImages([...e.target.files]);
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     const title = e.target.title.value;
//     const text = e.target.text.value;

//     const uploadedImageURLs = await Promise.all(
//       images.map(async (img) => {
//         const formData = new FormData();
//         formData.append("image", img);

//         const res = await fetch(
//           `https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`,
//           {
//             method: "POST",
//             body: formData,
//           }
//         );

//         const data = await res.json();
//         return data.data.url;
//       })
//     );

//     const story = {
//       email: user?.email,
//       title,
//       text,
//       images: uploadedImageURLs,
//       createdAt: new Date().toISOString(),
//     };

//     await axiosSecure.post("/tours", story);
//     navigate("/manage-storytourist");
//   };

//   return (
//     <form onSubmit={handleSubmit} className="p-6 max-w-xl mx-auto space-y-4">
//       <input
//         name="title"
//         className="input input-bordered w-full"
//         placeholder="Title"
//         required
//       />
//       <textarea
//         name="text"
//         className="textarea textarea-bordered w-full"
//         rows="6"
//         placeholder="Write your story..."
//         required
//       />
//       <input
//         type="file"
//         multiple
//         accept="image/*"
//         onChange={handleImageChange}
//         className="file-input file-input-bordered w-full"
//       />
//       <button className="btn btn-primary">Submit</button>
//     </form>
//   );
// };

// export default AddStoryTourist;




