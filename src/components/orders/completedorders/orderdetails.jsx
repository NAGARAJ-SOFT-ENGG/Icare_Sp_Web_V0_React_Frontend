import React from "react";
import { DetailPopup } from "@components";
import { orderDetailsModel } from "@models";

export const CompletedOrderDetails = ({ isOpen, onClose, order }) => {
  if (!order) {
    return null;
  }

  const data = orderDetailsModel(order);

  return (
    <DetailPopup
     title="Completed Order Details"
      data={data}
      isOpen={isOpen}
      onClose={onClose}
    //   showReassign={true}
    />
  );
};
