import React, { useState, useEffect, useCallback, useContext } from "react";
import {
  Layout,
  ButtonDark,
  DcPackageTable,
  AddDcCatalogDrawer,
  DcPackageDetails,
  DcPackageUpdateDrawer,
  ICSpinner,
} from "@components";
import { getDcPackageList, getDcCatalogView } from "@services";
import { SignInContext } from "@context";

export const DcPackagesPage = () => {
  const { signInData } = useContext(SignInContext);
  const spId = signInData?.sp?.id || "";

  const [catalogData, setCatalogData] = useState(null);
  const [showAddDrawer, setShowAddDrawer] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);
  const [viewData, setViewData] = useState(null);
  const [viewPopupOpen, setViewPopupOpen] = useState(false);
  const [updateDrawerOpen, setUpdateDrawerOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadPackages = useCallback(async () => {
    if (!spId) {
      setError("Service provider ID is missing.");
      setIsLoading(false);
      return;
    }

    setIsLoading(true);
    try {
      const rawCatalog = await getDcPackageList(spId);
      setCatalogData(rawCatalog);
      setError(null);
    } catch (err) {
      console.error("❌ Failed to fetch DC package list", err);
      setError("Failed to load packages. Please try again later.");
    } finally {
      setIsLoading(false);
    }
  }, [spId]);

  useEffect(() => {
    loadPackages();
  }, [loadPackages]);

  const handleRowClick = async (pkg) => {
    const { raw } = pkg || {};
    const itemId = raw?.id || raw?.item_id;
    const itemType = raw?.item_type;

    if (!itemId || !itemType) {
      console.warn("❌ Missing required identifiers", { raw });
      return;
    }

    try {
      const params =
        itemType === "panel"
          ? { panel_id: itemId, center_id: spId }
          : { test_id: itemId, center_id: spId };

      const data = await getDcCatalogView(params);

      setSelectedItem({ id: itemId, type: itemType });
      setViewData(data);
      setViewPopupOpen(true);
    } catch (err) {
      console.error("❌ Failed to fetch item for view", err);
    }
  };

  const handleEditClick = () => {
    setViewPopupOpen(false);
    setUpdateDrawerOpen(true);
  };

  const handleUpdateSuccess = async () => {
    await loadPackages();
    setUpdateDrawerOpen(false);
    setViewData(null);
    setSelectedItem(null);
  };

  if (isLoading) {
    return (
      <Layout>
        <ICSpinner />
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="flex flex-col justify-center items-center h-full text-center p-4">
          <p className="text-lg text-primary font-semibold">Try again later</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex justify-end mb-4">
        <ButtonDark onClick={() => setShowAddDrawer(true)} className="px-4 py-2">
          + Add DC Package
        </ButtonDark>
      </div>

      <DcPackageTable rawCatalog={catalogData} onSelect={handleRowClick} />

      <AddDcCatalogDrawer
        isOpen={showAddDrawer}
        onClose={() => setShowAddDrawer(false)}
        onSuccess={loadPackages}
      />

      {/* View Popup */}
      {viewPopupOpen && viewData && (
        <DcPackageDetails
          isOpen={viewPopupOpen}
          onClose={() => {
            setViewPopupOpen(false);
            setViewData(null);
            setSelectedItem(null);
          }}
          itemId={selectedItem.id}
          itemType={selectedItem.type}
          centerId={spId}
          onEdit={handleEditClick}
        />
      )}

      {/* Update Drawer */}
      {updateDrawerOpen && viewData && (
        <DcPackageUpdateDrawer
          isOpen={updateDrawerOpen}
          onClose={() => setUpdateDrawerOpen(false)}
          initialData={viewData}
          centerId={spId}
          onSuccess={handleUpdateSuccess}
        />
      )}
    </Layout>
  );
};
