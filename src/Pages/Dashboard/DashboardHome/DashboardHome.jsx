


import React from 'react';
import useUserRole from '../../../hooks/useUserRole';
import UserDashboard from './UserDashboard';
import AdminDashboard from './AdminDashboard';
import GuideDashboard from './GuideDashboard';
import Forbidden from '../Forbidden/Forbidden';
import Loading from '../../../routes/Loading';


const DashboardHome = () => {
    const { role, roleLoading } = useUserRole();

    if (roleLoading) {
        return <Loading></Loading>
    }

    if(role === 'user'){
        return <UserDashboard></UserDashboard>
    }
    else if(role === 'Guide'){
        return <GuideDashboard></GuideDashboard>
    }
    else if(role ==='admin'){
        return <AdminDashboard></AdminDashboard>
    }
    else {
        return <Forbidden></Forbidden>
    }

};

export default DashboardHome;