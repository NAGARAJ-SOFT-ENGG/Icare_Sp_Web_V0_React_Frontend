import React from "react";
import { DetailPopup } from "@components";
import { orderDetailsModel } from "@models";

export const OngoingOrderDetails = ({ isOpen, onClose, order, onAssign }) => {
  
  if (!order) {
    return null;
  }

  const data = orderDetailsModel(order);

  return (
    <DetailPopup
      title="Ongoing Order Details"
      order={order}
      data={data}
      isOpen={isOpen}
      onClose={onClose}
      showReassign={true}
      onAssign={onAssign}
      acceptText="Reassign"
      showDeclineButton={false}
    />
  );
};
