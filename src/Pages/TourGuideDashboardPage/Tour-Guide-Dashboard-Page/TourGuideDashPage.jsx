

import React from 'react';
import MyAssignedTours from '../MyAssignedTours/MyAssignedTours';
import ManageProfileGuide from '../ManageProfileGuide/ManageProfileGuide';
import BeAssigned from '../../Defferent/BeAssigned/BeAssigned';
import PendingAssign from '../../Defferent/Pending/PendingAssign';
import ActiveAssign from '../../Defferent/ActiveAssign/ActiveAssign';

const TourGuideDashPage = () => {
    return (
        <div>


            <h1 className='text-5xl'>Tour GuideDash Page</h1>


            
            <ManageProfileGuide></ManageProfileGuide>
            {/* <MyAssignedTours></MyAssignedTours> */}

            {/* module */}
          <BeAssigned></BeAssigned>

          <PendingAssign></PendingAssign>

          <ActiveAssign></ActiveAssign>


        </div>
    );
};

export default TourGuideDashPage;