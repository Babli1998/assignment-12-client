
import React from 'react';

const Overview = () => {
  return (
    // <section id="overview" className="bg-blue-50 py-16 px-4 text-center">


    <section id="overview" className=" p-20 mx-auto w-full text-center">
      <div className="max-w-5xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold  mb-6">
        {/* <h2 className="text-4xl md:text-5xl font-bold text-cyan-700 mb-6"> */}
          Explore Bangladesh Like Never Before
        </h2>
        <p className="text-lg md:text-xl text-gray-700 leading-relaxed mb-10">
          Welcome to <span className="font-semibold">The Tourist Guide</span> — your ultimate travel companion for discovering the beauty of Bangladesh.
          From iconic landmarks to hidden gems, our platform helps you plan unforgettable adventures with ease.
        </p>

        <div className="relative overflow-hidden rounded-xl shadow-lg">
          <video
            className="w-full h-auto rounded-xl"
            controls
            autoPlay
            muted
            loop
          >
         
            <source src="public/videos/vd3.mp4" type="video/mp4" />
            
            {/* <source src="/videos/bangladesh-tour.mp4" type="video/mp4" /> */}

            Your browser does not support the video tag.
          </video>
        </div>
      </div>
    </section>
  );
};

export default Overview;


