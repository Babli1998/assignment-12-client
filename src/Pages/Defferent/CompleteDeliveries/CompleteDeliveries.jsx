




import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";

import Swal from "sweetalert2";
import useAxiosSecure from "../../../hooks/useAxiosSecure";
import useAuth from "../../../hooks/useAuth";


const CompletedDeliveries = () => {
    const axiosSecure = useAxiosSecure();
    const queryClient = useQueryClient();
    const { user } = useAuth();
    const email = user?.email;

    const { data: bookings = [], isLoading } = useQuery({
        queryKey: ["completedDeliveries", email],
        enabled: !!email,
        queryFn: async () => {
            // const res = await axiosSecure.get(`/rider/completed-parcels?email=${email}`);
            const res = await axiosSecure.get(`/guides/completed-tours?email=${email}`);
            return res.data;
        },
    });

    const calculateEarning = (parcel) => {
        const cost = Number(parcel.cost);
        if (parcel.sender_center === parcel.receiver_center) {
            return cost * 0.8;
        } else {
            return cost * 0.3;
        }
    };

    // Mutation for cashout
    const { mutateAsync: cashout } = useMutation({
        mutationFn: async (bookingId) => {
            // const res = await axiosSecure.patch(`/parcels/${parcelId}/cashout`);

            const res = await axiosSecure.patch(`/tours/${bookingId}/cashout`);
            return res.data;
        },
        onSuccess: () => {
            queryClient.invalidateQueries(["completedDeliveries"]);
        },
    });

    const handleCashout = (bookingId) => {
        Swal.fire({
            title: "Confirm Cashout",
            text: "You are about to cash out this delivery.",
            icon: "warning",
            showCancelButton: true,
            confirmButtonText: "Yes, Cash Out",
            cancelButtonText: "Cancel",
        }).then((result) => {
            if (result.isConfirmed) {
                cashout(bookingId)
                    .then(() => {
                        Swal.fire("Success", "Cashout completed.", "success");
                    })
                    .catch(() => {
                        Swal.fire("Error", "Failed to cash out. Try again.", "error");
                    });
            }
        });
    };

    return (
        <div className="p-6">
            <h2 className="text-2xl font-bold mb-4">Completed Deliveries</h2>
            {isLoading ? (
                <p>Loading...</p>
            ) : bookings.length === 0 ? (
                <p className="text-gray-500">No deliveries yet.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="table table-zebra w-full">
                        <thead>
                            <tr>
                                <th>Tracking ID</th>
                                <th>Title</th>
                                <th>From</th>
                                <th>To</th>
                                <th>Picked At</th>
                                <th>Delivered At</th>
                                <th>Fee (৳)</th>
                                <th>Your Earning (৳)</th>
                                <th>Cashout</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map((booking) => (
                                <tr key={booking._id}>
                                    <td>{booking.tracking_id}</td>
                                    <td>{booking.title}</td>
                                    <td>{booking.sender_center}</td>
                                    <td>{booking.receiver_center}</td>
                                    <td>{booking.picked_at ? new Date(booking.picked_at).toLocaleString() : "N/A"}</td>
                                    <td>{booking.delivered_at ? new Date(booking.delivered_at).toLocaleString() : "N/A"}</td>
                                    <td>৳{booking.cost}</td>
                                    <td className="font-semibold text-green-600">৳{calculateEarning(booking).toFixed(2)}</td>
                                    <td>
                                        {booking.cashout_status === "cashed_out" ? (
                                            <span className="badge badge-success text-xs px-2 py-1 whitespace-nowrap">
                                                Cashed Out
                                            </span>
                                        ) : (
                                            <button
                                                className="btn btn-sm btn-warning"
                                                onClick={() => handleCashout(booking._id)}
                                            >
                                                Cashout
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

export default CompletedDeliveries;
