

import { useLoaderData } from "react-router";
import { useState } from "react";
import Swal from "sweetalert2";
import useAxiosSecure from "../../../../hooks/useAxiosSecure";

const EditStoryTourist = () => {
  const story = useLoaderData();
  const axiosSecure = useAxiosSecure();

  const [images, setImages] = useState([]);
  const [existingImages, setExistingImages] = useState(story.images || []);
  const [loading, setLoading] = useState(false);

  const handleRemoveImage = async (url) => {
    try {
      await axiosSecure.patch(`/tours/remove-image/${story._id}`, { imageURL: url });

      // await axiosSecure.patch(`/editstory-tourist/remove-image/${story._id}`, { imageURL: url });
      setExistingImages(existingImages.filter((img) => img !== url));
      Swal.fire("Removed!", "Image has been removed.", "success");
    } catch (err) {
      console.error("Image remove failed:", err);
      Swal.fire("Oops!", "Failed to remove image.", "error");
    }
  };

  const handleNewImageChange = (e) => {
    const files = Array.from(e.target.files);
    setImages((prev) => [...prev, ...files]);
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);

    const title = e.target.title.value;
    const text = e.target.text.value;

    try {
      const newImageURLs = await Promise.all(
        images.map(async (img) => {
          const formData = new FormData();
          formData.append("image", img);
          const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`, {
            method: "POST",
            body: formData,
          });
          const data = await res.json();
          return data?.data?.url;
        })
      );

      const filteredURLs = newImageURLs.filter(Boolean);

      await axiosSecure.patch(`/tours/${story._id}`, {
        title,
        text,
        newImages: filteredURLs,
      });

      Swal.fire("Success!", "Story has been updated!", "success");
    } catch (err) {
      console.error("Update failed:", err);
      Swal.fire("Error", "Failed to update story.", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleUpdate} className="p-6 max-w-xl mx-auto space-y-4">
      <input
        defaultValue={story.title}
        name="title"
        className="input input-bordered w-full"
        placeholder="Title"
        required
      />

      <textarea
        defaultValue={story.text}
        name="text"
        className="textarea textarea-bordered w-full"
        rows="6"
        placeholder="Description"
        required
      />

      <div className="flex gap-2 flex-wrap">
        {existingImages.map((img, i) => (
          <div key={i} className="relative group">
            <img src={img} alt="Uploaded" className="h-20 w-20 object-cover rounded" />
            <button
              type="button"
              onClick={() => handleRemoveImage(img)}
              className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full"
              title="Remove"
            >
              ✕
            </button>
          </div>
        ))}
      </div>

      <input
        type="file"
        multiple
        accept="image/*"
        onChange={handleNewImageChange}
        className="file-input file-input-bordered w-full"
      />

      <button type="submit" className="btn btn-primary w-full" disabled={loading}>
        {loading ? "Updating..." : "Update"}
      </button>
    </form>
  );
};

export default EditStoryTourist;


//ad29
// import { useLoaderData } from "react-router";
// import { useState } from "react";
// import Swal from "sweetalert2";
// import useAxiosSecure from "../../../../hooks/useAxiosSecure";

// const EditStoryTourist = () => {
//   const story = useLoaderData();
//   const axiosSecure = useAxiosSecure();

//   const [images, setImages] = useState([]);
//   const [existingImages, setExistingImages] = useState(story.images || []);
//   const [loading, setLoading] = useState(false);

//   const handleRemoveImage = async (url) => {
//     try {
//       await axiosSecure.patch(`/tours/remove-image/${story._id}`, { imageURL: url });
//       setExistingImages(existingImages.filter((img) => img !== url));
//       Swal.fire("Removed!", "Image has been removed.", "success");
//     } catch (err) {
//       console.error("Image remove failed:", err);
//       Swal.fire("Oops!", "Failed to remove image.", "error");
//     }
//   };

//   const handleNewImageChange = (e) => {
//     const files = Array.from(e.target.files);
//     setImages((prev) => [...prev, ...files]);
//   };

//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setLoading(true);

//     const title = e.target.title.value;
//     const text = e.target.text.value;

//     try {
//       const newImageURLs = await Promise.all(
//         images.map(async (img) => {
//           const formData = new FormData();
//           formData.append("image", img);
//           const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`, {
//             method: "POST",
//             body: formData,
//           });
//           const data = await res.json();
//           return data?.data?.url;
//         })
//       );

//       const filteredURLs = newImageURLs.filter(Boolean);

//       await axiosSecure.patch(`/tours/${story._id}`, {
//         title,
//         text,
//         newImages: filteredURLs,
//       });

//       Swal.fire("Success!", "Story has been updated!", "success");
//     } catch (err) {
//       console.error("Update failed:", err);
//       Swal.fire("Error", "Failed to update story.", "error");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <form onSubmit={handleUpdate} className="p-6 max-w-xl mx-auto space-y-4">
//       <input
//         defaultValue={story.title}
//         name="title"
//         className="input input-bordered w-full"
//         placeholder="Title"
//         required
//       />

//       <textarea
//         defaultValue={story.text}
//         name="text"
//         className="textarea textarea-bordered w-full"
//         rows="6"
//         placeholder="Description"
//         required
//       />

//       <div className="flex gap-2 flex-wrap">
//         {existingImages.map((img, i) => (
//           <div key={i} className="relative group">
//             <img src={img} alt="Uploaded" className="h-20 w-20 object-cover rounded" />
//             <button
//               type="button"
//               onClick={() => handleRemoveImage(img)}
//               className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full"
//               title="Remove"
//             >
//               ✕
//             </button>
//           </div>
//         ))}
//       </div>

//       <input
//         type="file"
//         multiple
//         accept="image/*"
//         onChange={handleNewImageChange}
//         className="file-input file-input-bordered w-full"
//       />

//       <button type="submit" className="btn btn-primary w-full" disabled={loading}>
//         {loading ? "Updating..." : "Update"}
//       </button>
//     </form>
//   );
// };

// export default EditStoryTourist;






// import { useLoaderData } from "react-router";
// import { useState } from "react";
// import useAxiosSecure from "../../../../hooks/useAxiosSecure";



// const EditStoryTourist = () => {
//   const story = useLoaderData();
//   const axiosSecure = useAxiosSecure();

//   const [images, setImages] = useState([]);
//   const [existingImages, setExistingImages] = useState(story.images);

//   const handleRemoveImage = async (url) => {
//     // await axiosSecure.patch(`/stories/remove-image/${story._id}`, { imageURL: url });

//     // await axiosSecure.patch(`/tours/remove-image/${story._id}`, { imageURL: url });

//     await axiosSecure.patch(`/tours/remove-image/${story._id}`, { imageURL: url });
//     setExistingImages(existingImages.filter(img => img !== url));
//   };

//   // const handleNewImageChange = (e) => setImages([...e.target.files]);
//   const handleNewImageChange = (e) => setImages(prev => [...prev, ...e.target.files]);


//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     const title = e.target.title.value;
//     const text = e.target.text.value;

//     const newImageURLs = await Promise.all(images.map(async (img) => {
//       const formData = new FormData();
//       formData.append("image", img);
//       // const res = await fetch(`https://api.imgbb.com/1/upload?key=YOUR_IMGBB_API_KEY`, {

//       const res = await fetch(`https://api.imgbb.com/1/upload?key=${import.meta.env.VITE_image_upload_key}`, {

//       // const res = await fetch(`/tours`, {
//         method: "POST",
//         body: formData,
//       });
//       const data = await res.json();
//       return data.data.url;
//     }));

//     // await axiosSecure.patch(`/stories/${story._id}`, { title, text, newImages: newImageURLs });

//     await axiosSecure.patch(`/tours/${story._id}`, { title, text, newImages: newImageURLs });
//     alert("Story Updated!");
//   };

//   return (
//     <form onSubmit={handleUpdate} className="p-6 max-w-xl mx-auto space-y-4">
//       <input defaultValue={story.title} name="title" className="input input-bordered w-full" />
//       <textarea defaultValue={story.text} name="text" className="textarea textarea-bordered w-full" rows="6" />
      
//       <div className="flex gap-2 flex-wrap">
//         {existingImages.map((img, i) => (
//           <div key={i} className="relative group">
//             <img src={img} className="h-20 w-20 object-cover rounded" />
//             <button type="button" onClick={() => handleRemoveImage(img)} className="absolute top-1 right-1 bg-red-600 text-white p-1 rounded-full">✕</button>
//           </div>
//         ))}
//       </div>

//       <input type="file" multiple accept="image/*" onChange={handleNewImageChange} />
//       <button className="btn btn-primary">Update</button>
//     </form>
//   );
// };

// export default EditStoryTourist;
