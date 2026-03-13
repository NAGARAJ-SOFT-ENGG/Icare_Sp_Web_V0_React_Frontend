import React, {useState, useEffect} from "react";
import { DetailPopup } from "@components";
import { orderDetailsModel } from "@models";

export const NewOrderDetails = ({ isOpen = false, onClose, order, onAssign, onDecline }) => {
  // Add a local state to control the transition
  const [isDialogOpen, setIsDialogOpen] = useState(isOpen);

  useEffect(() => {
    setIsDialogOpen(isOpen);
  }, [isOpen]);

  if (!order) {
    return null;
  }

  const data = orderDetailsModel(order);

  const handleClose = () => {
    setIsDialogOpen(false);
    setTimeout(() => onClose(), 300);
  };

  const handleAccept = () => {
    console.log("Order accepted:", order.sp_appointment_id);
  };

  return (
    <DetailPopup
      title="New Order Details"
      order={order}
      data={data}
      isOpen={isDialogOpen}
      onClose={handleClose}
      showReassign={true}
      onDecline={onDecline}
      onAccept={handleAccept}
      onAssign={onAssign}
      acceptText="Accept"
      showDeclineButton={true}
    />
  );
};