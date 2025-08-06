import React from 'react';
import ManageProfile from './ManageProfile/ManageProfile';
import JoinAsTourGuide from './JoinAsTourGuide/JoinAsTourGuide';
import MyBookings from './MyBookings/MyBookings';
import Payment from './Payment/Payment';
import AddStoryTourist from './StoryTourist/AddStoryTourist/AddStoryTourist';
import ManageStoryTourist from './StoryTourist/ManageStoryTourist/ManageStoryTourist';

const TouristDashBoard = () => {
    return (
        <div>
            <h1 className='text-5xl text-cyan-500 font-bold'>
            Tourist Dashboard Page (Protected)
             </h1>
              <ManageProfile></ManageProfile>
              <MyBookings></MyBookings>
                 
               <AddStoryTourist></AddStoryTourist> 
               <ManageStoryTourist></ManageStoryTourist>

              <JoinAsTourGuide></JoinAsTourGuide>
              
               {/* <Payment></Payment> */}
        </div>
    );
};

export default TouristDashBoard;