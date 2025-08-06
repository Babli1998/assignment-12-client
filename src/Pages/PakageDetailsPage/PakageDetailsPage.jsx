import React from 'react';
import BookingForm from './BookingForm/BookingForm';
import ListTourGuide from './ListTourGuide/ListTourGuide';
import TourPlan from './TourPlan/TourPlan';
import AboutTheTour from './AboutTour/AboutTheTour';
import GallerySection from './Gallary/GallerySection';
import CommunityPage from './CommunityPage/CommunityPage';
import TourGuideProfile from './TourGuideProfile/TourGuideProfile';
import AllTrips from '../Crud/TourGuide/Alltrips/AllTrips';
import About from '../../Component/About';


const PakageDetailsPage = () => {
    return (
        <div>
             <div><h1 className='font-bold text-amber-500 text-5xl'>Package Details Page  </h1></div>

           <GallerySection></GallerySection>
            <AboutTheTour></AboutTheTour>
            <TourPlan></TourPlan>
            <ListTourGuide></ListTourGuide>
            
            <BookingForm></BookingForm>
            {/* <CommunityPage></CommunityPage> */}
              


        {/* <About></About> */}

         {/* <AllTrips></AllTrips> */}

            <TourGuideProfile></TourGuideProfile>
            
        
         
        </div>
    );
};

export default PakageDetailsPage;