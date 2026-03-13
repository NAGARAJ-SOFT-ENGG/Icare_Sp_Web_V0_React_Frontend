import React, { useState, useEffect, useContext } from "react";
import {
  CompletedOrdersList,
  CompletedOrderDetails,
  ICSpinner,
  Layout,
} from "@components";
import { useGlobalSearch } from "@hooks";
import { getCompletedOrdersList } from "@services";
import { SignInContext } from "@context";

export const CompletedOrdersPage = () => {
  const { signInData } = useContext(SignInContext);
  const sp_mobile_number = signInData?.sp?.mobile;

  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const fetchOrders = async () => {
    if (!sp_mobile_number) {
      setError("Service Provider mobile number missing.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const response = await getCompletedOrdersList(sp_mobile_number);
      const completedOrders = response.completed_services || [];
      setOrders(completedOrders);
      setError(null);
    } catch (err) {
      console.error("Failed to fetch completed orders:", err);
      setError("Failed to load completed orders.");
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

  if (isLoading) {
    return (
      <>
        <ICSpinner />
      </>
    );
  }

  if (error) {
    return (
      <>
        <div className="flex flex-col justify-center items-center h-full text-center p-4">
          <p className="text-lg text-primary font-semibold">Try again later</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
      </>
    );
  }

  return (
    <>
      <CompletedOrdersList
        orders={filteredOrders}
        selectedOrderId={selectedOrderId}
        onView={handleView}
      />

      <CompletedOrderDetails
        isOpen={!!viewOrder}
        order={viewOrder}
        onClose={() => setViewOrder(null)}
      />
    </>
  );
};
