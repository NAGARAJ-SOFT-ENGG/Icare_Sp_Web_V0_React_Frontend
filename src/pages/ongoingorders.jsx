import React, { useState, useEffect, useContext } from "react";
import {
  OngoingOrdersList,
  OngoingOrderDetails,
  Layout,
  ICSpinner,
} from "@components";
import { useGlobalSearch } from "@hooks";
import { getOngoingOrdersList } from "@services";
import { SignInContext } from "@context";

export const OngoingOrdersPage = () => {
  const { signInData } = useContext(SignInContext);
  const sp_mobile_number = signInData?.sp?.mobile;

  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    if (!sp_mobile_number) {
      setError("Service Provider mobile number not found.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const response = await getOngoingOrdersList(sp_mobile_number);
      const ongoingOrders = response?.ongoing_services || [];
      setOrders(ongoingOrders);
    } catch (err) {
      console.error("Failed to fetch ongoing orders:", err);
      setError("Failed to load ongoing orders. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, [sp_mobile_number]);

  const filteredOrders = useGlobalSearch(orders, [
    "subscriber_name",
    "address",
    "status",
  ]);

  const handleView = (order) => {
    setViewOrder(order);
    setSelectedOrderId(order.sp_appointment_id);
  };

  const handleAssign = (assignedOrderId, isReassignment) => {
    setViewOrder(null);
    if (isReassignment) {
      fetchOrders();
    }
  };

  if (isLoading) {
    return (

        <ICSpinner />
    );
  }

  if (error) {
    return (
        <div className="flex flex-col justify-center items-center h-full text-center p-4">
          <p className="text-lg text-primary font-semibold">Try again later</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
    );
  }

  return (
    <>
      <OngoingOrdersList
        orders={filteredOrders}
        selectedOrderId={selectedOrderId}
        onView={handleView}
      />

      <OngoingOrderDetails
        isOpen={!!viewOrder}
        order={viewOrder}
        onClose={() => setViewOrder(null)}
        onAssign={handleAssign}
      />
      </>
  );
};
