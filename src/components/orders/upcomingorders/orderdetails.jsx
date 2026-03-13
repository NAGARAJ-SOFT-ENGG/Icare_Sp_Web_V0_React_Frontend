import React, {useState, useEffect} from "react";
import { DetailPopup } from "@components";
import { orderDetailsModel } from "@models";

export const UpcomingOrderDetails = ({ isOpen, onClose, order, onAssign }) => {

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
    // Delay the onClose to allow the transition to complete
    setTimeout(() => onClose(), 300);
  };

  return (
    <DetailPopup
      title="Upcoming Order Details"
      order={order}
      data={data}
      isOpen={isDialogOpen}
      onClose={handleClose}
      showReassign={true}
      onAssign={onAssign}
      acceptText="Reassign"
      showDeclineButton={false}
    />
  );
};
