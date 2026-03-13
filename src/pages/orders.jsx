import React, { useState } from "react";
import { Layout } from "@components";
import { NewOrdersPage } from "./neworders";
import { OngoingOrdersPage } from "./ongoingorders";
import {UpcomingOrdersPage} from "./upcomingorders";
import {CompletedOrdersPage } from "./completedorders";
import {CancelledOrdersPage} from './cancelledorders'
// import {OrdersModule} from './completedorders'
import {
  HiOutlineClipboardDocumentList,
  HiOutlineClock,
  HiOutlineCheckCircle,
  HiOutlineXCircle,
} from "react-icons/hi2";

const tabs = [
  { key: "New", label: "New", icon: HiOutlineClipboardDocumentList },
  { key: "Ongoing", label: "Ongoing", icon: HiOutlineClock },
   { key: "Upcoming", label: "Upcoming", icon: HiOutlineXCircle },
  { key: "Completed", label: "Completed", icon: HiOutlineCheckCircle },
  { key: "Cancelled", label: "Cancelled", icon: HiOutlineXCircle },
];

export const OrdersPage = () => {
  const [activeTab, setActiveTab] = useState("New");

  const renderTabContent = () => {
    switch (activeTab) {
      case "New":
        return <NewOrdersPage />;
      case "Ongoing":
        return <OngoingOrdersPage />;
      case "Upcoming":
        return <UpcomingOrdersPage/>;
         case "Completed":
        return <CompletedOrdersPage/>;
      case "Cancelled":
        return <CancelledOrdersPage/>;
      default:
        return null;
    }
  };

  return (
    <Layout>
      {/* Animated Underline Tabs */}
     <div className="relative flex gap-10  mb-6">
  {tabs.map(({ key, label, icon: Icon }) => (
    <button
      key={key}
      onClick={() => setActiveTab(key)}
      className="relative w-[110px] flex flex-col items-center"
    >
      <div
        className={`flex items-center font-sans justify-center gap-2 h-[40px] transition-all duration-300 ${
          activeTab === key
            ? "text-primary font-semibold"
            : "text-gray-500 hover:text-primary font-bold"
        }`}
      >
        <Icon className="w-5 h-5" />
        <span className="text-sm">{label}</span>
      </div>

      {activeTab === key && (
        <span className="absolute bottom-0 left-0 w-[120px] h-[2px] bg-primary rounded" />
      )}
    </button>
  ))}
</div>


      {/* Tab Content */}
      {renderTabContent()}
    </Layout>
  );
};
