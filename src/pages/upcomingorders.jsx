// import React, { useState, useEffect, useContext } from "react";
// import { UpcomingOrdersList, UpcomingOrderDetails } from "@components";
// import { useGlobalSearch } from "@hooks";
// import { getUpcomingOrdersList } from "@services";
// import { SignInContext } from "@context";

// export const UpcomingOrdersPage = () => {
//    const {signInData} = useContext(SignInContext)
//   const sp_mobile_number = signInData?.sp?.mobile;
//   const [orders, setOrders] = useState([]);
//   const [selectedOrderId, setSelectedOrderId] = useState(null);
//   const [viewOrder, setViewOrder] = useState(null);

//   const fetchOrders = async () => {
//     try {
//       const response = await getUpcomingOrdersList(sp_mobile_number);
//       // Assuming the API response has a key like 'upcoming_services'
//       const upcomingOrders = response.upcoming_services || [];
//       setOrders(upcomingOrders);
//     } catch (error) {
//       console.error("Failed to fetch upcoming orders:", error);
//       setOrders([]);
//     }
//   };

//   useEffect(() => {
//     fetchOrders();
//   }, [sp_mobile_number]);

//   const filteredOrders = useGlobalSearch(orders, [
//     "subscriber_name",
//     "address",
//     "status",
//   ]);

//   const handleView = (order) => {
//     setViewOrder(order);
//     setSelectedOrderId(order.sp_appointment_id);
//   };

//   const handleAssign = (assignedOrderId, isReassignment) => {
//     // After reassigning an upcoming order, we should refetch the list
//     // to ensure data consistency across all order tabs.
//     setViewOrder(null);
//     if (isReassignment) {
//       fetchOrders();
//     }
//   };

//   return (
//     <>
//       <UpcomingOrdersList
//         orders={filteredOrders}
//         selectedOrderId={selectedOrderId}
//         onView={handleView}
//       />

//       <UpcomingOrderDetails
//         isOpen={!!viewOrder}
//         order={viewOrder}
//         onClose={() => setViewOrder(null)}
//         onAssign={handleAssign}
//       />
//     </>
//   );
// };

import React, { useState, useEffect, useContext } from "react";
import {
  UpcomingOrdersList,
  UpcomingOrderDetails,
  ICSpinner,
} from "@components";
import { useGlobalSearch } from "@hooks";
import { getUpcomingOrdersList } from "@services";
import { SignInContext } from "@context";

export const UpcomingOrdersPage = () => {
  const { signInData } = useContext(SignInContext);
  const spMobileNumber = signInData?.sp?.mobile;

  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    if (!spMobileNumber) {
      setError("Service Provider mobile number missing.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await getUpcomingOrdersList(spMobileNumber);
      const upcomingOrders = response?.upcoming_services || [];
      setOrders(upcomingOrders);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch upcoming orders:", err);
      setError("Unable to load upcoming orders. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [spMobileNumber]);

  const filteredOrders = useGlobalSearch(orders, [
    "subscriber_name",
    "address",
    "status",
  ]);

  const handleView = (order) => {
    setViewOrder(order);
    setSelectedOrderId(order?.sp_appointment_id);
  };

  const handleAssign = (assignedOrderId, isReassignment) => {
    setViewOrder(null);
    if (isReassignment) fetchOrders();
  };

  if (error) {
    return (
      <div className="flex flex-col justify-center items-center h-full text-center p-4">
        <p className="text-lg text-primary font-semibold">Try again later</p>
        <p className="text-gray-600 mt-2">{error}</p>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-[300px]">
        <ICSpinner />
      </div>
    );
  }

  return (
    <>
      <UpcomingOrdersList
        orders={filteredOrders}
        selectedOrderId={selectedOrderId}
        onView={handleView}
      />

      <UpcomingOrderDetails
        isOpen={!!viewOrder}
        order={viewOrder}
        onClose={() => setViewOrder(null)}
        onAssign={handleAssign}
      />
    </>
  );
};
