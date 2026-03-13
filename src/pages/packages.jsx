import React, { useState, useEffect, useCallback, useContext } from "react";
import {
  Layout,
  PackageList,
  PackageDetails,
  AddPackageDrawer,
  UpdatePackageDrawer,
  ButtonDark,
  ICSpinner,
} from "@components";
import { useGlobalSearch } from "@hooks";
import { getPackageDetails, getPackageList } from "@services";
import { SignInContext } from "@context";

export const PackagesPage = () => {
  const { signInData } = useContext(SignInContext);
  const sp_mobile_number = signInData?.sp?.mobile;
  const sp_id = signInData?.sp?.id || "";

  const [packages, setPackages] = useState([]);
  const [selectedPackage, setSelectedPackage] = useState(null);
  const [selectedPackageIndex, setSelectedPackageIndex] = useState(null);
  const [isDetailsOpen, setDetailsOpen] = useState(false);
  const [isDrawerOpen, setDrawerOpen] = useState(false);
  const [isUpdateDrawerOpen, setUpdateDrawerOpen] = useState(false);
  const [isLoadingList, setIsLoadingList] = useState(true);
  const [isLoadingDetails, setIsLoadingDetails] = useState(false);
  const [error, setError] = useState(null);

  const fetchPackages = useCallback(async () => {
    if (!sp_mobile_number) {
      const msg = "Service Provider mobile number is missing. Please check login.";
      console.error(msg);
      setError(msg);
      setIsLoadingList(false);
      return;
    }

    setIsLoadingList(true);
    setError(null); // Reset previous error

    try {
      const response = await getPackageList(sp_mobile_number);
      setPackages(response.data || []);
    } catch (err) {
      setError("Failed to fetch packages. Please try again later.");
      console.error("Error fetching packages:", err);
      setPackages([]);
    } finally {
      setIsLoadingList(false);
    }
  }, [sp_mobile_number]);

  useEffect(() => {
    fetchPackages();
  }, [fetchPackages]);

  const filteredPackages = useGlobalSearch(packages, [
    "service_package_name",
    "service_type_name",
    "service_subtype_name",
    "visittype",
  ]);

  const handlePackageSelect = async (pkg, index) => {
    setSelectedPackage(null);
    setSelectedPackageIndex(index);
    setDetailsOpen(true);
    setIsLoadingDetails(true);

    try {
      const response = await getPackageDetails(sp_mobile_number, pkg.service_package_id);
      const packageDetails = response || null;

      setSelectedPackage(packageDetails);
    } catch (error) {
      console.error("Failed to fetch package details:", error);
      setSelectedPackage(null);
    } finally {
      setIsLoadingDetails(false);
    }
  };

  const handlePackageUpdate = (updatedData) => {
    if (selectedPackageIndex === null) return;

    const updatedPackages = [...packages];
    updatedPackages[selectedPackageIndex] = {
      ...updatedPackages[selectedPackageIndex],
      ...updatedData,
    };
    setPackages(updatedPackages);
  };

  const handleCreationSuccess = () => {
    fetchPackages();
    setDrawerOpen(false);
  };

  // === UI Render conditions ===
  if (error) {
    return (
      <Layout>
        <div className="flex flex-col justify-center items-center h-full text-center p-4">
          <p className="text-lg text-primary font-semibold">An Error Occurred</p>
          <p className="text-gray-600 mt-2">{error}</p>
        </div>
      </Layout>
    );
  }

  if (isLoadingList) {
    return (
      <Layout>
        <ICSpinner />
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="flex justify-end mb-4">
        <ButtonDark onClick={() => setDrawerOpen(true)} className="px-4 py-2">
          + Add Package
        </ButtonDark>
      </div>

      {filteredPackages.length > 0 ? (
        <PackageList
          packages={filteredPackages}
          selectedPackageIndex={selectedPackageIndex}
          onSelectPackage={handlePackageSelect}
        />
      ) : (
        <div className="text-center text-gray-500 mt-10">
          No packages found.
        </div>
      )}

      {isDetailsOpen && (
        <PackageDetails
          isOpen={isDetailsOpen}
          onClose={() => setDetailsOpen(false)}
          pkg={selectedPackage}
          isLoading={isLoadingDetails}
          onEdit={() => {
            setDetailsOpen(false);
            setUpdateDrawerOpen(true);
          }}
        />
      )}

      <AddPackageDrawer
        isOpen={isDrawerOpen}
        onClose={() => setDrawerOpen(false)}
        onSuccess={handleCreationSuccess}
        spId={sp_id}
      />

      {selectedPackageIndex !== null && (
        <UpdatePackageDrawer
          isOpen={isUpdateDrawerOpen}
          onClose={() => setUpdateDrawerOpen(false)}
          initialData={selectedPackage}
          onUpdate={handlePackageUpdate}
          onEdit={(pkgDetails) => {
            setSelectedPackage(pkgDetails);
            setDetailsOpen(false);
            setUpdateDrawerOpen(true);
          }}
        />
      )}
    </Layout>
  );
};
