
//thik ace kicu korte hobe na

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";
import {
  FacebookShareButton,
  TwitterShareButton,
  WhatsappShareButton,
  FacebookIcon,
  TwitterIcon,
  WhatsappIcon,
} from "react-share";

const CommunityPage = () => {
  const axiosSecure = useAxiosSecure();
  const { user } = useAuth();

  // Fetch tours (stories) from /tours API
  const { data: tours = [], refetch } = useQuery({
    queryKey: ["tours"],
    queryFn: async () => {
      // const res = await axiosSecure.get("/tours");

      const res = await axiosSecure.get("/stories");
      return res.data;
    },
  });

  // Track liked tours locally
  const [likedTours, setLikedTours] = useState({});

  const handleLike = async (tourId) => {
    if (!user) {
      alert("Please log in to like tours");
      return;
    }
    if (likedTours[tourId]) return;

    try {
      await axiosSecure.patch(`/tours/${tourId}/like`);

      // await axiosSecure.patch(`/stories/${tourId}/like`);
      setLikedTours((prev) => ({ ...prev, [tourId]: true }));
      refetch();
    } catch (error) {
      console.error("Like failed:", error);
    }
  };

  return (
    <div className="max-w-5xl mx-auto p-4">
      <h1 className="text-4xl font-bold mb-8 text-cyan-400 text-center">
        Community Stories
      </h1>

      {tours.length === 0 && (
        <p className="text-center text-gray-500">No stories found.</p>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {tours.map((tour) => (
          <div
            key={tour._id}
            className="border rounded-lg p-4 shadow-lg hover:shadow-xl transition-shadow duration-300"
          >
            <h2 className="text-xl font-semibold mb-2 text-purple-700">
              {tour.title}
            </h2>
            <p className="mb-4 text-gray-700">{tour.content}</p>

            {tour.images && tour.images.length > 0 && (
              <div className="grid grid-cols-2 gap-2 mb-4">
                {tour.images.map((img, i) => (
                  <img
                    key={i}
                    src={img}
                    // src={img.touristImage}
                    alt={`tour-img-${i}`}
                    className="w-full h-32 object-cover rounded"
                  />
                ))}
              </div>
            )}

            <button
              onClick={() => handleLike(tour._id)}
              disabled={likedTours[tour._id]}
              className={`px-4 py-2 rounded ${
                likedTours[tour._id]
                  ? "bg-purple-300 cursor-not-allowed"
                  : "bg-purple-700 hover:bg-purple-800"
              } text-white transition-colors`}
            >
              {likedTours[tour._id] ? "Liked ❤️" : "Like 🤍"} (
              {tour.likes || 0})
            </button>

            <div className="flex space-x-3 mt-4">
              <FacebookShareButton url={window.location.href} quote={tour.title}>
                <FacebookIcon size={32} round />
              </FacebookShareButton>
              <TwitterShareButton url={window.location.href} title={tour.title}>
                <TwitterIcon size={32} round />
              </TwitterShareButton>
              <WhatsappShareButton url={window.location.href} title={tour.title}>
                <WhatsappIcon size={32} round />
              </WhatsappShareButton>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommunityPage;
