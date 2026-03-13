import React, { useEffect, useState } from "react";
import { AppointmentDetailPopup } from "@components";
import { getDcCatalogView } from "@services";
import { FiEdit2 } from "react-icons/fi";

export const DcPackageDetails = ({ isOpen, onClose, itemId, itemType, centerId, onEdit }) => {
  const [viewData, setViewData] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchDetails = async () => {
      if (!itemId || !itemType || !centerId || !isOpen) return;

      setLoading(true);
      try {
        const params =
          itemType === "panel"
            ? { panel_id: itemId, center_id: centerId }
            : { test_id: itemId, center_id: centerId };

        const data = await getDcCatalogView(params);
        setViewData(data);
      } catch (err) {
        console.error("❌ Failed to fetch DC package details", err);
        setViewData(null);
      } finally {
        setLoading(false);
      }
    };

    fetchDetails();
  }, [itemId, itemType, centerId, isOpen]);

  const groupedData = viewData
    ? {
        "Package Info": [
          { label: "Item Name", value: viewData?.item_name ?? "—" },
          { label: "Type", value: viewData?.item_type ?? "—" },
          { label: "Category", value: viewData?.item_type_category ?? "—" },
        ],
        Pricing: [
          { label: "Rate", value: viewData?.rate != null ? `₹${viewData.rate}` : "—" },
          {
            label: "Discount %",
            value: viewData?.discount_percent != null ? `${viewData.discount_percent}%` : "—",
          },
          {
            label: "Final Price",
            value: viewData?.final_price != null ? `₹${viewData.final_price}` : "—",
          },
        ],
        Collection: [
          {
            label: "Home Collection",
            value: viewData?.home_collection ? "Yes" : "No",
          },
        ],
      }
    : null;

  return (
    <AppointmentDetailPopup
      isOpen={isOpen}
      onClose={onClose}
      title={
        <div className="flex items-center justify-center gap-2">
          DC Package Details
          {viewData && (
            <button
              title="Edit"
              onClick={() => onEdit(viewData)}
              className="ml-2 text-gray-500 hover:text-blue-600"
            >
              <FiEdit2 className="w-4 h-4" />
            </button>
          )}
        </div>
      }
      groupedData={groupedData}
      data={loading ? { loading: true } : {}}
    />
  );



//   return (
//   <>
//     {isOpen && (
//       <div style={{ zIndex: 9999, backgroundColor: 'white', position: 'fixed', top: 100, left: 100, padding: 20, border: '1px solid black' }}>
//         TEST POPUP — {viewData?.item_name || 'No data'}
//         <button onClick={onClose}>Close</button>
//       </div>
//     )}
//   </>
// );
}
