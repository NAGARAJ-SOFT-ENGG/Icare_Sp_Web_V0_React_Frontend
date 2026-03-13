import React from "react";

export const DateDisplay = () => {
  const today = new Date();

  const dayOfWeek = today.toLocaleDateString("en-US", { weekday: "long" });
  const formattedDate = today.toLocaleDateString("en-US", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="text-left sm:text-right text-textPrimary me-5">
      <p className="text-textSecondary">{dayOfWeek}</p>
      <p className="font-bold">{formattedDate}</p>
    </div>
  );
};
