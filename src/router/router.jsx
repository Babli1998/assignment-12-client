

import { createBrowserRouter } from "react-router";
import Home from "../Pages/Home/Home";
import RootLayout from "../layouts/RootLayout";
import AuthLayout from "../layouts/AuthLayout";
import Login from "../Pages/Authentication/Login/Login/Login";
import Register from "../Pages/Authentication/Login/Register/Register";
import OurPakage from "../Pages/Crud/TourGuide/Pakage/OurPakage";
import MeetGuide from "../Pages/Crud/TourGuide/Guide/MeetGuide";
import ViewDetails from "../Pages/Crud/TourGuide/Pakage/ViewDetails";
import TouristStorySection from "../Pages/Crud/TourGuide/Story/TouristStorySection";
import MyBookings from "../Pages/TouristDashBoard/MyBookings/MyBookings";
import BookingForm from "../Pages/PakageDetailsPage/BookingForm/BookingForm";
import ListTourGuide from "../Pages/PakageDetailsPage/ListTourGuide/ListTourGuide";
import TourGuideProfile from "../Pages/PakageDetailsPage/TourGuideProfile/TourGuideProfile";
import TravelTabs from "../Pages/Crud/TourGuide/TravelTab/TravelTabs";
import GuideProfile from "../Pages/Crud/TourGuide/GuideProfile/GuideProfile";
import ManageProfile from "../Pages/TouristDashBoard/ManageProfile/ManageProfile";
import MyAssignedTours from "../Pages/TourGuideDashboardPage/MyAssignedTours/MyAssignedTours";
import Payment from "../Pages/TouristDashBoard/Payment/Payment";
import PaymentHistory from "../Pages/TouristDashBoard/Payment/PaymentHistory";
import TrackParcel from "../Pages/Dashboard/TrackParcel/TrackParcel";
import BeAssigned from "../Pages/Defferent/BeAssigned/BeAssigned";
import PendingAssign from "../Pages/Defferent/Pending/PendingAssign";
import ActiveAssign from "../Pages/Defferent/ActiveAssign/ActiveAssign";
import MakeAdmin from "../Pages/Defferent/MakeAdmin/MakeAdmin";
import DashboardHome from "../Pages/Dashboard/DashboardHome/DashboardHome";
import Forbidden from "../Pages/Dashboard/Forbidden/Forbidden";
import AdminRoute from "../routes/AdminRoute";
import DashboardLayout from "../layouts/DashboardLayout";
import PrivateRoute from "../routes/PrivateRoute";
import BookingCongrats from "../Component/Challenge/BookingCongrats";
import TouristStoryDetails from "../Pages/Crud/TourGuide/Story/TouristStoryDetails";
import AddStoryTourist from "../Pages/TouristDashBoard/StoryTourist/AddStoryTourist/AddStoryTourist";
import ManageStoryTourist from "../Pages/TouristDashBoard/StoryTourist/ManageStoryTourist/ManageStoryTourist";
import EditStoryTourist from "../Pages/TouristDashBoard/StoryTourist/EditStoryTourist/EditStoryTourist";
import ManageProfileGuide from "../Pages/TourGuideDashboardPage/ManageProfileGuide/ManageProfileGuide";
import { Component } from "react";
import TouristLayout from "../layouts/TouristLayout";
import TouristDashBoard from "../Pages/TouristDashBoard/TouristDashBoard";
import TourGuideDashPage from "../Pages/TourGuideDashboardPage/Tour-Guide-Dashboard-Page/TourGuideDashPage";
import PakageDetailsPage from "../Pages/PakageDetailsPage/PakageDetailsPage";
import AdminDashboard from "../Pages/Dashboard/DashboardHome/AdminDashboard";
import JoinAsTourGuide from "../Pages/TouristDashBoard/JoinAsTourGuide/JoinAsTourGuide";
import About from "../Component/About";
import BeGuide from "../Pages/Defferent/BeGuide/BeGuide";
import AboutNav from "../Component/AboutNav";
import GuideRoute from "../routes/GuideRoute";
import CompletedDeliveries from "../Pages/Defferent/CompleteDeliveries/CompleteDeliveries";
import PendingDeliveries from "../Pages/Defferent/PendingDeliveries/PendingDeliveries";
import MyEarnings from "../Pages/Defferent/MyEarnings/MyEarnings";
import CommunityPage from "../Pages/PakageDetailsPage/CommunityPage/CommunityPage";
import AllTrips from "../Pages/Crud/TourGuide/Alltrips/AllTrips";






export const router = createBrowserRouter([
  {
    path: "/",
    Component: RootLayout ,
    children: [
      {
        index: true,
        Component: Home
      },
   

      //tourtravel//Tourism and Travel Guide Section

      
          {
        path: 'pakage',
      
        Component: OurPakage
      },

      //ourpakage er details
            {
        path: '/viewDetails/:id',
        // path: '/pakage/:id', 
        Component: ViewDetails
      },

         {
        path: 'guide',
      
        Component: MeetGuide
      },


         {
        path: 'story',
        Component: TouristStorySection
      },

     
      //ase na
          {
        // path: 'tourist-story',

        path: '/tourist-story/:id',
        Component: TouristStoryDetails
          },
   
         {
        path: 'travelTab',
        Component: TravelTabs
      },


      //thik meetguide er vewdetails
         {
        path: '/guideProfile/:id',
        Component:GuideProfile 
      },

// Package Details Page


      {
        path: 'pakage-details',
        Component: PakageDetailsPage
      },


         {
        path: 'about',
        Component: About
      },
         {
        path: 'about-nav',
        Component: AboutNav
      },

      //guide hobe

      {
        path: 'be-guide',
        // Component: BeGuide,
        element:<PrivateRoute><BeGuide></BeGuide></PrivateRoute>
      },

      //challenge

         {
        path: 'congress',
        Component: BookingCongrats
      },



    //end

    //cut hobe
//       {
//         path: 'my-bookings',
//         Component: MyBookings
//       },

       //  pakageDetails

       {
        path: 'bookingform/:id',
        // Component: BookingForm
        element:<PrivateRoute><BookingForm></BookingForm></PrivateRoute>
      },


      {
        path: 'listTourGuide',
        Component: ListTourGuide
      },

    
      //thik
         {
        path: 'tourGuideProfile',
        Component: TourGuideProfile
      },
    
      
       {
        path: 'community',
        Component: CommunityPage
      },
       {
        path: 'all-trips',
        Component: AllTrips
      },









      //Join as Tourguide

      //     {
      //   path: 'join-astourguide',
      //   Component: JoinAsTourGuide
      // },




//TouristDasboard /nav
// /cut hobe
      {

      path: 'TouristDashBoard',
      Component: TouristDashBoard

      },
      


//tour guide / nav /cut hobe
   {
        path: 'TourGuideDashPage',
        Component: TourGuideDashPage
      },



      //sob cut hobe
//beguide

    //  {
    //      path: 'assign-guide',
    //     //  element:<AdminRoute><BeAssigned></BeAssigned></AdminRoute>
    //     Component:BeAssigned
    //   },

    //      {
    //     // path: 'pending-assign',

    //     path: 'pending-guide',
    //     Component: PendingAssign,
    //     //  element:<AdminRoute><PendingAssign></PendingAssign></AdminRoute>
    //   },

    //   // active guide

    //   {
    //     // path: 'active-assign',
       
    //     path: 'active-guide',
    //     Component: ActiveAssign,
    //     // element:<AdminRoute>< ActiveAssign></ActiveAssign></AdminRoute>
    //   },

//TouristDasboard

//cut
      // {
      //   path: 'my-bookings',
      //   Component: MyBookings
      // },


      //Tourist
   


      //Tour Guide Dashboard Page (Protected)
      //  //chat

      // {
      //   path: 'my-assignedtours',
      //   Component: MyAssignedTours
      // },



     // Tourist Dashboard Page (Protected) ///story

          //cut

      //        {
      //   path: 'manageProfile/:id',
      //   Component: ManageProfile
      // },
      //       {
      //   path: 'add-storytourist',
      //   Component: AddStoryTourist
      // },
    
        //  {
        // path: 'manage-storytourist',
        // Component: ManageStoryTourist
        //  },


       {
        // path: 'edit-storytourist',
        path: '/edit-storytourist:id',
        
        Component: EditStoryTourist
      },



     //   {
    //     path: '',
    //     Component: 
    //   },





      //dashboard e jabe
      // {
      //   // path: 'payment/:id',
      //   path: 'payment/:bookingId',
      //   Component: Payment
      // },

      // {
      //   path: 'paymentHistory',
      //   Component: PaymentHistory
      // },

      // {
      //   path: 'track',
      //   Component: TrackParcel
      // },   
      
      
      //be ri module// Tour Guide Dashboard Page 

      // {
      //   path: 'be-assign',
      //     loader:() => fetch('https://server-tour.vercel.app/tours'),
      
      //   Component: BeAssigned
      // },    

 

//end   
    //   {
    //     path: '',
    //     Component: 
    //   },

// Tour Guide Dashboard Page (Protected)//deferent

     //pending guide
      // {
      //   path: 'pending-assign',
      //   Component: PendingAssign
      // },

      // // active guide

      // {
      //   path: 'active-assign',
      //   Component: ActiveAssign
      // },
        
     

      
      // {
      //   path: 'manage-profileguide',
      //   Component: ManageProfileGuide
      // },

    //end

    //admin cut

    //role
    //  {
    //     path: 'makeAdmin',
    //       Component:MakeAdmin
    //     // element: <AdminRoute><MakeAdmin></MakeAdmin></AdminRoute>
    //   },
    //      //admin cut
    //      {
    //     path: 'admin-dashboard',
    //     Component: AdminDashboard,
    //       // element: <AdminRoute><AdminDashboard></AdminDashboard></AdminRoute>
    //   },

    //   {
    //     path: '',
    //     Component: 
    //   },


    
     
    ]
  },

  {
    path: '/',
    Component: AuthLayout,
    children: [
      {
        path: 'login',
        Component:Login
      },
      {
        path: 'register',
        Component: Register
      }
    ]
  },




////Admin Dashboard Page 

  {
    path: '/dashboard',

    element: <PrivateRoute>
      <DashboardLayout></DashboardLayout>
    </PrivateRoute>,

    

    children: [
      {
        index: true,
        Component: DashboardHome
      },
     

       {
        path: 'my-bookings',
        Component: MyBookings
      },
        {
        path: 'manageProfile/:id',
        Component: ManageProfile
      },
      {
        path: 'add-storytourist',
        Component: AddStoryTourist
      },
            {
        path: 'manage-storytourist',
        Component: ManageStoryTourist
         },

     {
        path: 'join-astourguide',
        Component: JoinAsTourGuide
      },


      //payment
         {
        // path: 'payment/:id',
        path: 'payment/:bookingId',
        Component: Payment
      },

      {
        path: 'paymentHistory',
        Component: PaymentHistory
      },

      {
        path: 'track',
        Component: TrackParcel
      },


    


///guide
       
      {
        path: 'manage-profileguide',
        // Component: ManageProfileGuide
          element:<GuideRoute><ManageProfileGuide></ManageProfileGuide></GuideRoute>
      },


  //cut
    //  {
    //      path: 'assign-guide',
       
    //     Component:BeAssigned,

    //     // element:<GuideRoute><BeAssigned></BeAssigned></GuideRoute>
    //   },

    //      {
    //     // path: 'pending-assign',

    //     path: 'pending-guide',
    //     Component: PendingAssign,
    //       //  element:<GuideRoute><PendingAssign></PendingAssign></GuideRoute>
  
    //   },
    //       // active guide

    //   {
    //     // path: 'active-assign',
       
    //     path: 'active-guide',
    //     Component: ActiveAssign,
    //       // element:<GuideRoute>< ActiveAssign></ ActiveAssign></GuideRoute>
        
    //   },

  
//cut end



   // guide only routes
      {
        path: 'pending-deliveries',
      //  Component: PendingDeliveries,
        element:<GuideRoute><PendingDeliveries></PendingDeliveries></GuideRoute>
      },
      {
        path: 'completed-deliveries',
    
        // Component: CompletedDeliveries
        element:<GuideRoute><CompletedDeliveries></CompletedDeliveries></GuideRoute>
      },
      {
        path: 'my-earnings',
        // Component: MyEarnings ,
          element:<GuideRoute><MyEarnings ></MyEarnings></GuideRoute>
      },





      //admin

            {
        path: 'be-assign',
          loader:() => fetch('https://server-tour.vercel.app/tours'),
        Component: BeAssigned
          },

    //thik
          {
         path: 'assign-guide',
         element:<AdminRoute><BeAssigned></BeAssigned></AdminRoute>
        // Component:BeAssigned
      },     

      //thik

       {
        // path: 'pending-assign',

        path: 'pending-guide',
        // Component: PendingAssign,
         element:<AdminRoute><PendingAssign></PendingAssign></AdminRoute>
      },

      // active guide
 
  
      {
        // path: 'active-assign',
       
        path: 'active-guide',
        // Component: ActiveAssign,
        element:<AdminRoute>< ActiveAssign></ActiveAssign></AdminRoute>
      },
        
  //role
     {
        path: 'makeAdmin',
          // Component:MakeAdmin,
        element: <AdminRoute><MakeAdmin></MakeAdmin></AdminRoute>
     },

//Manage  profile/Admin Dashboard /allcount

       {
        path: 'admin-dashboard',
        Component: AdminDashboard,
          element: <AdminRoute><AdminDashboard></AdminDashboard></AdminRoute>
      },


      
    ]
  },











]);



//thik double

// import { createBrowserRouter } from "react-router";


// import Home from "../Pages/Home/Home";
// import RootLayout from "../layouts/RootLayout";
// import AuthLayout from "../layouts/AuthLayout";
// import Login from "../Pages/Authentication/Login/Login/Login";
// import Register from "../Pages/Authentication/Login/Register/Register";
// import OurPakage from "../Pages/Crud/TourGuide/Pakage/OurPakage";
// import MeetGuide from "../Pages/Crud/TourGuide/Guide/MeetGuide";
// import ViewDetails from "../Pages/Crud/TourGuide/Pakage/ViewDetails";
// import TouristStorySection from "../Pages/Crud/TourGuide/Story/TouristStorySection";
// import MyBookings from "../Pages/TouristDashBoard/MyBookings/MyBookings";
// import BookingForm from "../Pages/PakageDetailsPage/BookingForm/BookingForm";
// import ListTourGuide from "../Pages/PakageDetailsPage/ListTourGuide/ListTourGuide";
// import TourGuideProfile from "../Pages/PakageDetailsPage/TourGuideProfile/TourGuideProfile";
// import TravelTabs from "../Pages/Crud/TourGuide/TravelTab/TravelTabs";
// import GuideProfile from "../Pages/Crud/TourGuide/GuideProfile/GuideProfile";
// import ManageProfile from "../Pages/TouristDashBoard/ManageProfile/ManageProfile";
// import MyAssignedTours from "../Pages/TourGuideDashboardPage/MyAssignedTours/MyAssignedTours";
// import Payment from "../Pages/TouristDashBoard/Payment/Payment";
// import PaymentHistory from "../Pages/TouristDashBoard/Payment/PaymentHistory";
// import TrackParcel from "../Pages/Dashboard/TrackParcel/TrackParcel";
// import BeAssigned from "../Pages/Defferent/BeAssigned/BeAssigned";






// export const router = createBrowserRouter([
//   {
//     path: "/",
//     Component: RootLayout ,
//     children: [
//       {
//         index: true,
//         Component: Home
//       },
   

//       //tourtravel//Tourism and Travel Guide Section

      
//           {
//         path: 'pakage',
      
//         Component: OurPakage
//       },

//             {
//         path: '/viewDetails/:id',
//         // path: '/pakage/:id',
        
//         Component: ViewDetails
//       },
         




//          {
//         path: 'guide',
      
//         Component: MeetGuide
//       },


//          {
//         path: 'story',
//         Component: TouristStorySection
//       },
    
//          {
//         path: 'travelTab',
//         Component: TravelTabs
//       },


//          {
//         path: '/guideProfile/:id',
//         Component:GuideProfile 
//       },


//        //   {
//     //     path: '',
//     //     Component: 
//     //   },


//        //   {
//     //     path: '',
//     //     Component: 
//     //   },

//     //end


//        //  pakageDetails

//        {
//         path: 'bookingform/:id',
//         Component: BookingForm
//       },



      

//          {
//         path: 'listTourGuide',
//         Component: ListTourGuide
//       },

    
//          {
//         path: 'tourGuideProfile',
//         Component: TourGuideProfile
//       },
    




// //TouristDasboard

//       {
//         path: 'my-bookings',
//         Component: MyBookings
//       },

//       {
//         path: 'manageProfile/:id',
//         Component: ManageProfile
//       },


//       //Tour Guide Dashboard Page (Protected)

//       {
//         path: 'my-assignedtours',
//         Component: MyAssignedTours
//       },

// //dashboard e jabe
//       {
//         // path: 'payment/:id',
//         path: 'payment/:bookingId',
//         Component: Payment
//       },

//       {
//         path: 'paymentHistory',
//         Component: PaymentHistory
//       },

//       {
//         path: 'track',
//         Component: TrackParcel
//       },    
//       {
//         path: 'be-assign',
//           loader:() => fetch('https://server-tour.vercel.app/tours'),
      
//         Component: BeAssigned
//       },    




// //end
    
//     //   {
//     //     path: '',
//     //     Component: 
//     //   },

//     {
//         path: 'login',
//         Component:Login
//       },
//       {
//         path: 'register',
//         Component: Register
//       }
    
     
//     ]
//   },

//   // {
//   //   path: '/',
//   //   Component: AuthLayout,
//   //   children: [
//   //     {
//   //       path: 'login',
//   //       Component:Login
//   //     },
//   //     {
//   //       path: 'register',
//   //       Component: Register
//   //     }
//   //   ]
//   // },


// //   {
// //     path: '/dashboard',
// //     // element: <PrivateRoute>
// //     //   <DashboardLayout></DashboardLayout>
// //     // </PrivateRoute>,
// //     children: [
// //       {
// //         index: true,
// //         Component: DashboardHome
// //       },
     
    
   
      
// //     ]
// //   }
// ]);





