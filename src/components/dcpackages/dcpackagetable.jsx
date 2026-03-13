import React, { useState, useMemo } from "react";
import { CustomDataTable } from "@components";
import { useGlobalSearch } from "@hooks";
import {
  HiOutlineSquares2X2,
  HiOutlineBeaker,
  HiOutlineViewColumns,
  HiEye,
} from "react-icons/hi2";

export const DcPackageTable = ({ rawCatalog = {}, onSelect }) => {
  const [filterType, setFilterType] = useState("all"); // all | Lab | Imaging

  const tabs = [
    { key: "all", label: "All", icon: HiOutlineSquares2X2 },
    { key: "Lab", label: "Lab", icon: HiOutlineBeaker },
    { key: "Imaging", label: "Imaging", icon: HiOutlineViewColumns },
  ];

  // Flatten and filter packages based on selected service type
  const packages = useMemo(() => {
    const mapItem = (item, serviceType) => ({
      package_name: item.item_name,
      service_type: serviceType, // used for tab filtering
      item_type: item.item_type.charAt(0).toUpperCase() + item.item_type.slice(1), // Test / Panel
      visit_type: item.home_collection ? "Home" : "Center",
      discount_percent: item.discount_percent,
      price: item.final_price ?? item.rate ?? 0,
      raw: item,
    });

    if (!rawCatalog) return [];

    const labTests = rawCatalog?.Lab?.tests || [];
    const labPanels = rawCatalog?.Lab?.panels || [];
    const imagingTests = rawCatalog?.Imaging?.tests || [];
    const imagingPanels = rawCatalog?.Imaging?.panels || [];

    let allPackages = [
      ...labTests.map((item) => mapItem(item, "Lab")),
      ...labPanels.map((item) => mapItem(item, "Lab")),
      ...imagingTests.map((item) => mapItem(item, "Imaging")),
      ...imagingPanels.map((item) => mapItem(item, "Imaging")),
    ];

    // 🔥 FIX: Filter by service_type (not item_type)
    if (filterType !== "all") {
      allPackages = allPackages.filter((pkg) => pkg.service_type === filterType);
    }

    return allPackages;
  }, [rawCatalog, filterType]);

  const filtered = useGlobalSearch(packages, [
    "package_name",
    "service_type",
    "item_type",
    "visit_type",
  ]);

const columns = [
  { field: "package_name", header: "Package Name", sortable: true },
  // { field: "service_type", header: "Type", sortable: true }, // Lab or Imaging
  { field: "item_type", header: "Item Type", sortable: true }, // New column for Test / Panel
  { field: "visit_type", header: "Visit Type", sortable: true },
  {
    field: "price",
    header: "Price",
    body: (row) => `₹${row.price ?? 0}`,
  },
  { field: "discount_percent", header: "Discount %", sortable: true },
];


  return (
    <div className="w-full">
      {/* Tab Strip */}
      <div className="relative flex gap-6 mb-4">
        {tabs.map(({ key, label, icon: Icon }) => (
          <button
            key={key}
            onClick={() => setFilterType(key)}
            className="relative w-[150px] flex flex-col items-center"
          >
            <div
              className={`flex items-center justify-center gap-2 font-sans h-[40px] transition-all duration-300 ${
                filterType === key
                  ? "text-primary font-bold"
                  : "text-gray-500 font-bold hover:text-primary"
              }`}
              style={{ width: "150px" }}
            >
              <Icon className="w-5 h-5" />
              <span className="text-sm">{label}</span>
            </div>
            {filterType === key && (
              <span className="absolute bottom-0 left-0 w-[150px] h-[2px] bg-primary rounded" />
            )}
          </button>
        ))}
      </div>

      {/* Table */}
      <div className="scroll-hide">
        <CustomDataTable
          data={filtered}
          columns={columns}
          actions={(row) => (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onSelect?.(row);
              }}
              className="text-primary hover:text-blue-800"
              title="View Details"
            >
              <HiEye className="w-5 h-5" />
            </button>
          )}
          paginationOptions={{ rows: 10 }}
        />
      </div>
    </div>
  );
};
