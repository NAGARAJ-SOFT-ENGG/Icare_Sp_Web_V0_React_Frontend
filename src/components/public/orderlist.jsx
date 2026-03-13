import React from "react";
import { OrderListCard } from "./listcard";

export const OrdersList = ({ title, orders, onView }) => (
  <div className="space-y-6">
    <h2 className="text-xl font-heading text-primary">{title}</h2>
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
      {orders.map((order, idx) => (
        <OrderListCard key={idx} order={order} onClick={() => onView(order)} />
      ))}
    </div>
  </div>
);
