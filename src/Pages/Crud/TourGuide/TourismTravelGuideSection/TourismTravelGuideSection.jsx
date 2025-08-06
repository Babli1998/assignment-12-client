import React from 'react';
import TravelTabs from '../TravelTab/TravelTabs';
import TouristStorySection from '../Story/TouristStorySection';

const TourismTravelGuideSection = () => {
    return (
        <div className='p-20 mx-auto'>
            <h1 className='font-bold text-4xl'>Tourism and Travel Guide Section</h1>
            <TravelTabs></TravelTabs>
            <TouristStorySection></TouristStorySection>
        </div>
    );
};

export default TourismTravelGuideSection;