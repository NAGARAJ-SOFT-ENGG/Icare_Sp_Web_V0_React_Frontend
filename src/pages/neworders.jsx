import React, { useState, useEffect, useContext } from "react";
import { NewOrdersList, NewOrderDetails, Layout, ICSpinner } from "@components";
import { useGlobalSearch } from "@hooks";
import { getNewOrdersList } from "@services";
import { SignInContext } from "@context";

export const NewOrdersPage = () => {
  const { signInData } = useContext(SignInContext);
  const sp_mobile_number = signInData?.sp?.mobile;

  const [orders, setOrders] = useState([]);
  const [selectedOrderId, setSelectedOrderId] = useState(null);
  const [viewOrder, setViewOrder] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrders = async () => {
      if (!sp_mobile_number) {
        setError("Mobile number not found for Service Provider.");
        setIsLoading(false);
        return;
      }

      setIsLoading(true);
      setError(null);

      try {
        const response = await getNewOrdersList(sp_mobile_number);
        const newOrders = response?.appointments || [];
        setOrders(newOrders);
      } catch (err) {
        console.error("Failed to fetch new orders:", err);
        setError("Failed to load orders. Please try again later.");
      } finally {
        setIsLoading(false);
      }
    };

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
    if (!isReassignment) {
      setOrders((prev) =>
        prev.filter((o) => o.sp_appointment_id !== assignedOrderId)
      );
    }
    setViewOrder(null);
  };

  const handleDecline = (declinedOrderId) => {
    setOrders((prev) =>
      prev.filter((o) => o.sp_appointment_id !== declinedOrderId)
    );
    setViewOrder(null);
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
      <NewOrdersList
        orders={filteredOrders}
        selectedOrderId={selectedOrderId}
        onView={handleView}
      />

      <NewOrderDetails
        isOpen={!!viewOrder}
        order={viewOrder}
        onClose={() => setViewOrder(null)}
        onAssign={handleAssign}
        onDecline={handleDecline}
      />
    </>
  );
};
