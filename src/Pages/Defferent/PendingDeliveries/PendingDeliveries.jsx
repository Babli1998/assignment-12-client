




import React from 'react';

import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';

import Swal from 'sweetalert2';
import useAxiosSecure from '../../../hooks/useAxiosSecure';
import useTrackingLogger from '../../../hooks/useTrackingLogger';
import useAuth from '../../../hooks/useAuth';


const PendingDeliveries = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { logTracking } = useTrackingLogger();
    const { user } = useAuth();

    // Load parcels assigned to the current rider
    const { data: bookings = [], isLoading } = useQuery({
        queryKey: ["guideTours"],
        enabled: !!user?.email,
        queryFn: async () => {
         

            const res = await axiosSecure.get(`/guides/tours?email=${user.email}`);
            return res.data;
        },
    });

    // Mutation for updating parcel status
    const { mutateAsync: updateStatus } = useMutation({
        // mutationFn: async ({booking, status }) => {
        mutationFn: async ({bookingId, status }) => {
           

            // const res = await axiosSecure.patch(`/tours/${booking._id}/status`, {

            const res = await axiosSecure.patch(`/tours/${bookingId}/status`, {
                status,
            });
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["guideBooking"]);
        },
    });

    const handleStatusUpdate = (booking, newStatus) => {
        Swal.fire({
            title: "Are you sure?",
            text: `Mark booking as ${newStatus.replace("_", " ")}?`,
            icon: "question",
            showCancelButton: true,
            confirmButtonText: "Yes, update",
        }).then((result) => {
            if (result.isConfirmed) {
                updateStatus({ booking, status: newStatus })
                    .then( async() => {
                        Swal.fire("Updated!", "booking status updated.", "success");

                        // log tracking
                        let trackDetails = `Picked up by ${user.displayName}`
                        if (newStatus === 'delivered') {
                            trackDetails = `Delivered by ${user.displayName}`
                        }
                        await logTracking({
                                tracking_id: booking.tracking_id,
                                status: newStatus,
                                details: trackDetails,
                                updated_by: user.email,
                            });

                    })
                    .catch(() => {
                        Swal.fire("Error!", "Failed to update status.", "error");
                    });
            }
        });
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Pending Deliveries</h2>
            {isLoading ? (
                <p>Loading...</p>
            ) : bookings.length === 0 ? (
          
                <p className="text-gray-500">No assigned deliveries.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>Tracking ID</th>
                                <th>Title</th>
                                <th>Type</th>
                                <th>Receiver</th>
                                <th>Receiver Center</th>
                                <th>Cost</th>
                                <th>Status</th>
                                <th>Action</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td>{booking.tracking_id}</td>
                                    <td>{booking.title}</td>
                                    <td>{booking.type}</td>
                                    <td>{booking.receiver_name}</td>
                                    <td>{booking.receiver_center}</td>
                                    <td>৳{booking.cost}</td>
                                    <td className="capitalize">{booking.delivery_status.replace("_", " ")}</td>
                                    <td>
                                        {booking.delivery_status === "rider_assigned" && (
                                            <button
                                                className="btn btn-sm btn-primary text-black"
                                                onClick={() =>
                                                    handleStatusUpdate(booking, "in_transit")
                                                }
                                            >
                                                Mark Tourist
                                            </button>
                                        )}
                                        {booking.delivery_status === "in_transit" && (
                                            <button
                                                className="btn btn-sm btn-success text-black"
                                                onClick={() =>
                                                    handleStatusUpdate(booking, "delivered")
                                                }
                                            >
                                                Mark Delivered
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
};

export default PendingDeliveries;