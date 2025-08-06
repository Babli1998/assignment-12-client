import React from 'react';
import Banner from '../Banner/Banner';

import PakageDetailsPage from '../PakageDetailsPage/PakageDetailsPage';
import TourismTravelGuideSection from '../Crud/TourGuide/TourismTravelGuideSection/TourismTravelGuideSection';
import Overview from '../../Component/OverView';
import EventsFestivals from '../../Component/EventsFestivals';
import TravelTipsSafety from '../../Component/TravelTipsSafety';
import PaymentHistory from '../TouristDashBoard/Payment/PaymentHistory';
import BeGuide from '../Defferent/BeGuide/BeGuide';
import Stat from '../../Component/Stat';
import Testimonial from '../../Component/Testimonial';
import AboutNav from '../../Component/AboutNav';
// import AdminAddPackage from '../Admin/AdminAddPackage/AdminAddPackage';
// import AddPackageAdmin from '../Crud/TourGuide/Pakage/AddPackageAdmin';





const Home = () => {
    return (
          <div className='p-12 mx-auto '>
            <Banner></Banner>
        
              <Overview></Overview>
           <TourismTravelGuideSection></TourismTravelGuideSection>   

          

<Stat></Stat>
<TravelTipsSafety></TravelTipsSafety>
           
{/* cut hobe */}
{/* <PaymentHistory></PaymentHistory> */}
{/* <BeGuide></BeGuide> */}

<Testimonial></Testimonial>
{/* <AboutNav></AboutNav> */}
{/* <AdminAddPackage></AdminAddPackage> */}

{/* <ManageUserAdmin></ManageUserAdmin> */}
{/* <AddPackageAdmin></AddPackageAdmin> */}

        </div>
    );
};

export default Home;

// https://snazzy-starship-26240c.netlify.app/
// https://assignment-12-8c9e6.web.app/