import React, { useState, useEffect, useContext } from "react";
import { toast } from "react-toastify";
import { Input, ButtonDark, DropdownSelect } from "@components"; // Assuming Input, ButtonDark, DropdownSelect are correctly imported
import { Drawer } from "@components"; // Import your generic Drawer component
import { createPackageModel } from "@models"; // Assuming this path is correct
import { SignInContext } from "@context"; // Assuming this path is correct
import {
  getServiceTypesBySp,
  createPackage,
  getPackageConfigOptions,
} from "@services"; // Assuming these paths is correct

export const AddPackageDrawer = ({ isOpen, onClose, onSuccess, spId }) => {
  const { signInData } = useContext(SignInContext);
  const sp_mobilenumber = signInData?.sp?.mobile;

  const [serviceTypes, setServiceTypes] = useState([]);
  const [serviceCategories, setServiceCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const [selectedTypes, setSelectedTypes] = useState([]);
  const [subtypes, setSubtypes] = useState([]);
  const [selectedSubTypes, setSelectedSubTypes] = useState([]);

  const [durations, setDurations] = useState([]); // From API config options (used for Nursing)
  const [frequencies, setFrequencies] = useState([]); // From API config options (used for Nursing)

  // States for Nursing Care flow
  const [selectedDuration, setSelectedDuration] = useState(null);
  const [selectedFrequency, setSelectedFrequency] = useState(null);
  const [comboData, setComboData] = useState({}); // Stores package data for Nursing combos (e.g., { "1 Hours|Daily": { packageName, basePrice, discount } })
  const [visitType, setVisitType] = useState("Home"); // Default to "Home" for both Nursing Care and Theraphy

  // States for Theraphy flow
  const [theraphyDurationValue, setTheraphyDurationValue] = useState('');
  const [theraphyDurationUnit, setTheraphyDurationUnit] = useState('Minutes'); // Fixed to 'Minutes'
  const [theraphyBasePrice, setTheraphyBasePrice] = useState('');
  // New state for Theraphy: array of 4 objects for frequency and discount inputs
  const [theraphyPackageCombos, setTheraphyPackageCombos] = useState(
    Array.from({ length: 4 }, () => ({ frequency: '', discount: '' }))
  );

  const [isLoading, setIsLoading] = useState(false);
  const [isReviewMode, setIsReviewMode] = useState(false);
  const [isSelectionLocked, setIsSelectionLocked] = useState(false); // This state isn't used in the provided code, but kept for consistency

  // Derived state to determine the category of the currently selected service type
  const selectedServiceTypeCategory = selectedTypes.length > 0
    ? serviceTypes.find(st => st.service_type_id === selectedTypes[0].service_type_id)?.service_category_name
    : null;
  console.log("Service Category JIIIIIIIII:", selectedServiceTypeCategory);
console.log("All Service Types TIIIIIIIIIIIIIIIIII:", serviceTypes);  
  // Helper for Nursing Care flow: combines selected duration and frequency
  const selectedCombo = selectedDuration && selectedFrequency ? `${selectedDuration}|${selectedFrequency}` : null;

  // Effect to fetch initial data when the drawer opens
  useEffect(() => {
    if (!isOpen) return;

    console.log("Number: ", sp_mobilenumber);

    getServiceTypesBySp(sp_mobilenumber)
      .then(response => {
        const allServices = response?.services || [];
        setServiceTypes(allServices); // Store all services

        // Extract unique categories and their IDs
        const categoriesMap = new Map();
        allServices.forEach(service => {
          if (!categoriesMap.has(service.service_category_id)) {
            categoriesMap.set(service.service_category_id, service.service_category_name);
          }
        });
        const uniqueCategories = Array.from(categoriesMap.entries()).map(([id, name]) => ({ id, name }));
        setServiceCategories(uniqueCategories);

        // If only one category, auto-select it
        if (uniqueCategories.length === 1) {
          setSelectedCategory(uniqueCategories[0].id);
        } else {
          setSelectedCategory(null); // Ensure no category is selected initially if multiple exist
        }

        // Reset all relevant states when drawer opens or service types are fetched
        setSelectedTypes([]);
        setSelectedSubTypes([]);
        setSubtypes([]);
        setComboData({});
        setSelectedDuration(null);
        setSelectedFrequency(null);
        setVisitType("Home"); // Reset to default "Home"
        setTheraphyDurationValue('');
        setTheraphyDurationUnit('Minutes'); // Reset to fixed 'Minutes'
        setTheraphyBasePrice('');
        // Reset Theraphy package combos
        setTheraphyPackageCombos(Array.from({ length: 4 }, () => ({ frequency: '', discount: '' })));
        setIsReviewMode(false);
      })
      .catch(() => toast.error("Failed to load service types"));

    getPackageConfigOptions()
      .then(cfg => {
        setDurations(cfg.session_times || []);
        setFrequencies(cfg.session_frequencies || []);
      })
      .catch(() => toast.error("Failed to load config options"));
  }, [isOpen, sp_mobilenumber]);

  // Effect to update subtypes when selected service types change
  useEffect(() => {
    const allSubtypes = selectedTypes.flatMap(t => t.subtypes || []);
    setSubtypes(allSubtypes);
    setSelectedSubTypes(prev =>
      prev.filter(name => allSubtypes.some(st => st.service_subtype_name === name))
    );
    setComboData({}); // Reset combo data when service type changes
    setSelectedDuration(null);
    setSelectedFrequency(null);
    setIsReviewMode(false);
    // Also reset Theraphy-specific inputs if selectedTypes change
    setTheraphyDurationValue('');
    setTheraphyDurationUnit('Minutes'); // Fixed to 'Minutes'
    setTheraphyBasePrice('');
    setTheraphyPackageCombos(Array.from({ length: 4 }, () => ({ frequency: '', discount: '' })));
  }, [selectedTypes]);

  /**
   * Handles the selection of a service category.
   * Resets relevant states when a new category is chosen.
   * @param {string} categoryId - The ID of the selected service category.
   */
  const handleCategorySelect = (categoryId) => {
    setSelectedCategory(categoryId);
    // Reset selections when category changes
    setSelectedTypes([]);
    setSelectedSubTypes([]);
    setSubtypes([]);
    setComboData({});
    setSelectedDuration(null);
    setSelectedFrequency(null);
    setIsReviewMode(false);
    setVisitType("Home"); // Reset to default "Home"
    setTheraphyDurationValue('');
    setTheraphyDurationUnit('Minutes'); // Fixed to 'Minutes'
    setTheraphyBasePrice('');
    setTheraphyPackageCombos(Array.from({ length: 4 }, () => ({ frequency: '', discount: '' })));
  };

  // Toggles selection of a service type (only one allowed)
  const toggleType = (type) => {
    if (isSelectionLocked) return;

    setSelectedTypes((prev) =>
      prev.find(t => t.service_type_id === type.service_type_id)
        ? [] // Unselect if clicked again
        : [type] // Allow only one
    );
  };

  // Toggles selection of a subtype (only one allowed)
  const toggleSubtype = (name) => {
    if (isSelectionLocked) return;

    setSelectedSubTypes((prev) =>
      prev.includes(name)
        ? [] // Unselect if clicked again
        : [name] // Only allow one subtype
    );
  };

  // Updates combo data for Nursing Care flow
  const updateComboData = (field, value) => {
    if (!selectedCombo) return;

    setComboData(prev => {
      const existing = prev[selectedCombo] || {};
      const newData = {
        ...existing,
        [field]: value,
      };

      // Auto-generate package name if not manually edited
      if (
        field === "basePrice" || field === "discount" || field === "packageName"
      ) {
        // don't override manually entered packageName
        return {
          ...prev,
          [selectedCombo]: newData,
        };
      }

      // Attempt autofill only if no name or matches previous generated pattern
      const currentSubtype = selectedSubTypes[0] || "";
      const defaultPackageName = `${currentSubtype} - ${selectedDuration} - ${selectedFrequency}`;

      if (
        !existing.packageName ||
        existing.packageName === defaultPackageName
      ) {
        newData.packageName = defaultPackageName;
      }

      return {
        ...prev,
        [selectedCombo]: newData,
      };
    });
  };

  // Updates specific frequency value or discount for Theraphy flow's 4 input fields
  const updateTheraphyPackageComboField = (index, field, value) => {
    setTheraphyPackageCombos(prev => {
      const newData = [...prev];
      newData[index] = { ...newData[index], [field]: value };
      return newData;
    });
  };

  // Trigger for Nursing Care autofill logic
  useEffect(() => {
    if (!selectedCombo) return;
    updateComboData("trigger", "change"); // dummy trigger to update autofill logic
  }, [selectedDuration, selectedFrequency, selectedSubTypes]);

  // Calculates the total price for a package
  const calculatePrice = (basePrice, duration, frequency, discount, enteredFrequencyValue) => {
    const base = Number(basePrice);
    const disc = Number(discount) || 0;
    const freqVal = Number(enteredFrequencyValue) || 1; // Ensure it's a number, default to 1

    // Determine if the current calculation context is for Theraphy based on selected category
    const isCurrentContextTheraphy = selectedServiceTypeCategory === "Therapy";
    console.log("Debunked on UI: ", isCurrentContextTheraphy);
    

    // Handle invalid base price or frequency/duration values
    if (isCurrentContextTheraphy) {
      if (isNaN(base) || base <= 0 || isNaN(freqVal) || freqVal <= 0) {
        return "0.00";
      }
    } else { // Nursing Care
      const dur = Number(duration);
      if (isNaN(base) || base <= 0 || isNaN(dur) || dur <= 0) {
        return "0.00";
      }
    }

    let price;
    if (isCurrentContextTheraphy) {
      // For Theraphy: total = basePrice * frequency(manually entered) * (1 - discount/100)
      price = base * freqVal * (1 - disc / 100);
    } else { // Nursing Care
      // For Nursing: total = basePrice * duration * freqMultiplier * (1 - discount/100)
      const dur = Number(duration);
      let freqMultiplier = 1;
      freqMultiplier =
        frequency === "Daily" ? 1 :
        frequency === "Weekly" ? 7 :
        frequency === "Monthly" ? 30 :
        frequency === "Yearly" ? 365 : 1;
      price = base * dur * freqMultiplier * (1 - disc / 100);
    }
    return price.toFixed(2);
  };

  /**
   * Generates the configuration list for packages based on the current flow (Nursing or Theraphy).
   * This function is called for review mode display and before API submission.
   * @returns {object} An object mapping subtype names to an an array of package configurations.
   */
  const generateConfigList = () => {
    // Ensure a service type is selected to determine the category
    if (selectedTypes.length === 0) return {};

    const currentServiceTypeCategory = serviceTypes.find(st => st.service_type_id === selectedTypes[0].service_type_id)?.service_category_name;

    // Logic for Theraphy config list
    if (currentServiceTypeCategory === "Therapy") {
      return selectedSubTypes.reduce((acc, subTypeName) => {
        const subtypeObj = subtypes.find(s => s.service_subtype_name === subTypeName);
        const serviceTypeObj = selectedTypes.find(t =>
          (t.subtypes || []).some(st => st.service_subtype_name === subTypeName)
        );

        const durationInHours = Number(theraphyDurationValue) / 60; // Always convert minutes to hours for payload

        const base = Number(theraphyBasePrice);

        // Generate packages for each valid frequency/discount combo entered
        const packagesForSubtype = theraphyPackageCombos
          .filter(combo => combo.frequency && !isNaN(Number(combo.frequency)) && Number(combo.frequency) > 0)
          .map(combo => {
            const enteredFrequencyValue = Number(combo.frequency);
            const discount = Number(combo.discount || 0);

            const total = calculatePrice(
              base,
              durationInHours, // Duration is passed but not used in Theraphy price calc
              null, // frequency type not used for Theraphy calculatePrice
              discount,
              enteredFrequencyValue // Pass entered frequency value
            );

            const packageName = `${subTypeName} - ${theraphyDurationValue} ${theraphyDurationUnit} - ${enteredFrequencyValue} sessions`;

            return {
              duration: theraphyDurationValue, // Store in hours for consistency if API expects it
              frequency: `${enteredFrequencyValue} sessions`, // Represent as string for review
              basePrice: base,
              discount: discount,
              total: total,
              service_type_id: serviceTypeObj?.service_type_id || 0,
              service_subtype_id: subtypeObj?.service_subtype_id || 0,
              packageName: packageName,
            };
          });

        acc[subTypeName] = packagesForSubtype;
        return acc;
      }, {});

    } else {
      // Existing Nursing Care config list logic
      return selectedSubTypes.reduce((acc, subTypeName) => {
        const subtypeObj = subtypes.find(s => s.service_subtype_name === subTypeName);
        const serviceTypeObj = selectedTypes.find(t =>
          (t.subtypes || []).some(st => st.service_subtype_name === subTypeName)
        );

        acc[subTypeName] = Object.entries(comboData).map(([key, data]) => {
          const [durationRaw, frequency] = key.split("|");
          const duration = parseFloat(durationRaw) || 0;

          const total = calculatePrice(
            data.basePrice,
            duration,
            frequency, // Pass frequency type for Nursing
            data.discount,
            null // Not Theraphy flow
          );

          return {
            duration,
            frequency,
            basePrice: Number(data.basePrice),
            discount: Number(data.discount || 0),
            total,
            service_type_id: serviceTypeObj?.service_type_id || 0,
            service_subtype_id: subtypeObj?.service_subtype_id || 0,
            packageName: data.packageName,
          };
        });

        return acc;
      }, {});
    }
  };

  // Handles form submission for both flows
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!spId) {
      toast.error("Service Provider ID missing");
      return;
    }
    if (selectedTypes.length === 0) {
      toast.error("Select at least one service type");
      return;
    }
    if (selectedSubTypes.length === 0) {
      toast.error("Select at least one service subtype");
      return;
    }

    let finalConfigList = {};
    let payload = {};

    // Validation and payload construction based on category
    if (selectedServiceTypeCategory === "Therapy") {
      if (!theraphyDurationValue || isNaN(Number(theraphyDurationValue)) || Number(theraphyDurationValue) <= 0) {
        toast.error("Please enter a valid session duration (in minutes) for Theraphy.");
        return;
      }
      if (!theraphyBasePrice || isNaN(Number(theraphyBasePrice)) || Number(theraphyBasePrice) <= 0) {
        toast.error("Please enter a valid base price for Theraphy.");
        return;
      }

      // Check if at least one frequency input has a valid value
      const hasValidTheraphyFrequencyInput = theraphyPackageCombos.some(
        combo => combo.frequency && !isNaN(Number(combo.frequency)) && Number(combo.frequency) > 0
      );
      if (!hasValidTheraphyFrequencyInput) {
        toast.error("Please enter at least one valid frequency (number of sessions) for Theraphy.");
        return;
      }

      finalConfigList = generateConfigList();
      // Ensure at least one valid package was generated for Theraphy
      const hasValidTheraphyPackage = Object.values(finalConfigList).some(arr => arr.length > 0);
      if (!hasValidTheraphyPackage) {
        toast.error("No valid Theraphy packages configured. Please check your inputs.");
        return;
      }

      payload = createPackageModel({
        selectedSubTypes,
        selectedTypes,
        subtypes,
        comboData: {}, // comboData is not used for Theraphy flow
        visitType, // Use the visitType state for Theraphy as well
        spId,
        configList: finalConfigList,
      });

    } else { // Nursing Care flow
      if (Object.keys(comboData).length === 0) {
        toast.error("Please enter package data for at least one combo.");
        return;
      }
      // Validate comboData for Nursing Care
      for (const [key, data] of Object.entries(comboData)) {
        if (!data.packageName || !data.basePrice || isNaN(Number(data.basePrice)) || Number(data.basePrice) <= 0) {
          toast.error(`Please fill valid package name and base rate for ${key.replace("|", " - ")}.`);
          setIsReviewMode(false);
          return;
        }
      }
      finalConfigList = generateConfigList();

      payload = createPackageModel({
        selectedSubTypes,
        selectedTypes,
        subtypes,
        comboData,
        visitType,
        spId,
        configList: finalConfigList,
      });
    }

    try {
      setIsLoading(true);
      await createPackage(payload);
      toast.success("Packages created successfully!");
      // Reset states after successful submission
      setSelectedTypes([]);
      setSelectedSubTypes([]);
      setComboData({});
      setSelectedDuration(null);
      setSelectedFrequency(null);
      setVisitType("Home"); // Reset to default "Home"
      setTheraphyDurationValue('');
      setTheraphyDurationUnit('Minutes'); // Reset to fixed 'Minutes'
      setTheraphyBasePrice('');
      setTheraphyPackageCombos(Array.from({ length: 4 }, () => ({ frequency: '', discount: '' }))); // Re-initialize
      setIsReviewMode(false);
      onSuccess();
      onClose();
    } catch (err) {
      console.error("Package creation failed:", err);
      toast.error("Failed to create packages");
    } finally {
      setIsLoading(false);
    }
  };

  // Filter service types based on the selected category
  const filteredServiceTypes = selectedCategory
    ? serviceTypes.filter(type => type.service_category_id === selectedCategory)
    : serviceTypes; // If no category selected (e.g., only one category exists), show all

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Create Package"
      onSubmit={handleSubmit}
      isLoading={isLoading}
      submitButtonVisible={false} // Hide the default submit button as we have custom buttons
      footer={
        isReviewMode ? (
          <div className="flex justify-between pt-6">
            <button
              className="bg-gray-300 text-gray-800 px-6 py-2 rounded"
              onClick={() => setIsReviewMode(false)}
            >
              Previous
            </button>
            <ButtonDark
              className="py-2 px-6"
              onClick={handleSubmit}
              disabled={isLoading}
            >
              {isLoading ? "Submitting..." : "Create Package"}
            </ButtonDark>
          </div>
        ) : null
      }
    >
      {/* Content for the drawer goes here as children */}
      {!isReviewMode && (
        <>
          {/* Conditional rendering for Service Categories or Service Types */}
          <section className="mb-6">
            {serviceCategories.length > 1 && !selectedCategory ? (
              <>
                <p className="font-semibold mb-2">Select Service Category</p>
                <div className="flex flex-wrap gap-2">
                  {serviceCategories.map(category => (
                    <button
                      key={category.id}
                      onClick={() => handleCategorySelect(category.id)}
                      className={`px-3 py-1 rounded border ${
                        selectedCategory === category.id ? "bg-primary text-white" : "border-gray-300 text-gray-700"
                      }`}
                    >
                      {category.name}
                    </button>
                  ))}
                </div>
              </>
            ) : (
              <>
                {/* Display selected category name and a "Change" button if a category is selected */}
                {selectedCategory && (
                  <div className="mb-4">
                    <p className="font-semibold text-gray-800">
                      Selected Category: <span className="text-primary font-bold">{serviceCategories.find(c => c.id === selectedCategory)?.name}</span>
                      {serviceCategories.length > 1 && ( // Only show change button if there are other categories to select from
                        <button
                          onClick={() => handleCategorySelect(null)} // Go back to category selection
                          className="ml-4 text-sm text-blue-600 hover:underline"
                        >
                          (Change)
                        </button>
                      )}
                    </p>
                  </div>
                )}

                {/* Display service types for the selected category (or all if only one category initially) */}
                <p className="font-semibold mb-2">Select Service Types</p>
                <div className="flex flex-wrap gap-2">
                  {filteredServiceTypes.map(type => {
                    const isSelected = selectedTypes.some(t => t.service_type_id === type.service_type_id);
                    return (
                      <button
                        key={type.service_type_id}
                        onClick={() => toggleType(type)}
                        disabled={isSelectionLocked}
                        className={`px-3 py-1 rounded border ${isSelected
                            ? "bg-primary text-white"
                            : "border-gray-300 text-gray-700"
                          } ${isSelectionLocked ? "opacity-50 cursor-not-allowed" : ""}`}
                      >
                        {type.service_type_name}
                      </button>
                    );
                  })}
                </div>
              </>
            )}
          </section>

          {/* Render Subtypes, Visit Type, Duration, Frequency, and Combo Data based on selected Service Type Category */}
          {selectedTypes.length > 0 && (
            <>
              {subtypes.length > 0 && (
                <section className="mb-6">
                  <p className="font-semibold mb-2">Select Service Subtypes</p>
                  <div className="flex flex-wrap gap-2">
                    {subtypes.map((st) => {
                      const isSelected = selectedSubTypes.includes(st.service_subtype_name);
                      return (
                        <button
                          key={st.service_subtype_id}
                          disabled={isSelectionLocked}
                          onClick={() => toggleSubtype(st.service_subtype_name)}
                          className={`px-3 py-1 rounded border transition-colors duration-200 ${isSelected
                              ? "bg-primary text-white"
                              : "border-gray-300 text-gray-700"
                            } ${isSelectionLocked ? "opacity-50 cursor-not-allowed" : ""}`}
                        >
                          {st.service_subtype_name}
                        </button>
                      );
                    })}
                  </div>
                </section>
              )}

              {selectedSubTypes.length > 0 && ( // Only show further inputs if a subtype is selected
                <>
                  {/* Home Visit checkbox for both Nursing and Theraphy */}
                  <section className="mb-4">
                    <label className="flex items-center gap-2 mb-2">
                      <input
                        type="checkbox"
                        checked={visitType === "Home"} // This will now be true by default
                        onChange={() =>
                          setVisitType(prev => (prev === "Home" ? "Clinic" : "Home"))
                        }
                      />
                      <span className="font-semibold text-gray-800">Home Visit</span>
                    </label>
                  </section>

                  {selectedServiceTypeCategory === "Nursing Care" && (
                    <>
                      <section className="mb-4">
                        <p className="font-semibold mb-2">Select Duration (Hours)</p>
                        <div className="flex flex-wrap gap-2">
                          {durations.map(duration => (
                            <button
                              key={duration}
                              onClick={() => setSelectedDuration(duration)}
                              className={`px-3 py-1 rounded border ${selectedDuration === duration ? "bg-primary text-white" : "border-gray-300 text-gray-700"}`}
                            >
                              {duration}
                            </button>
                          ))}
                        </div>
                      </section>

                      <section className="mb-6">
                        <p className="font-semibold mb-2">Select Frequency</p>
                        <div className="flex flex-wrap gap-2">
                          {frequencies.map(freq => (
                            <button
                              key={freq}
                              onClick={() => setSelectedFrequency(freq)}
                              className={`px-3 py-1 rounded border ${selectedFrequency === freq ? "bg-primary text-white" : "border-gray-300 text-gray-700"}`}
                            >
                              {freq}
                            </button>
                          ))}
                        </div>
                      </section>

                      {selectedCombo && (
                        <section className="mb-6 bg-gray-50 p-4 rounded border">
                          <h3 className="font-semibold mb-4">
                            Editing: {selectedCombo.replace("|", " - ")}
                          </h3>

                          <Input
                            label="Package Name"
                            placeholder="Package Name"
                            value={comboData[selectedCombo]?.packageName || ""}
                            onChange={e => updateComboData("packageName", e.target.value)}
                            className="mb-3"
                          />

                          <Input
                            label="Base Rate (per hour)"
                            type="number"
                            placeholder="Base Rate"
                            value={comboData[selectedCombo]?.basePrice || ""}
                            onChange={e => updateComboData("basePrice", e.target.value)}
                            className="mb-3"
                          />

                          <Input
                            label="Discount (%)"
                            type="number"
                            placeholder="Discount"
                            value={comboData[selectedCombo]?.discount || ""}
                            onChange={e => updateComboData("discount", e.target.value)}
                            className="mb-3"
                          />

                          <p className="text-gray-700 font-medium">
                            Calculated Price: ₹
                            {calculatePrice(
                              Number(comboData[selectedCombo]?.basePrice || 0),
                              parseFloat(selectedDuration) || 0,
                              selectedFrequency,
                              Number(comboData[selectedCombo]?.discount || 0)
                            )}
                          </p>
                        </section>
                      )}
                    </>
                  )}

                  {selectedServiceTypeCategory === "Therapy" && (
                    <>
                      <section className="mb-4">
                        <p className="font-semibold mb-2">Session Duration (Minutes)</p>
                        <Input
                          type="number"
                          placeholder="Duration Value (Minutes)"
                          value={theraphyDurationValue}
                          onChange={e => setTheraphyDurationValue(e.target.value)}
                          // Removed readOnly prop
                          className="flex-grow" // Removed read-only styling
                        />
                        {/* Removed DropdownSelect for Hours/Minutes */}
                      </section>

                      <section className="mb-4">
                        <Input
                          label="Base Price"
                          type="number"
                          placeholder="Base Price"
                          value={theraphyBasePrice}
                          onChange={e => setTheraphyBasePrice(e.target.value)}
                          className="mb-3"
                        />
                      </section>

                      {/* Manual Frequency and Discount Inputs (4 pairs) */}
                      <section className="mb-6">
                        <p className="font-semibold mb-2">Frequency (No. of Sessions)</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-4">
                          {theraphyPackageCombos.map((combo, index) => (
                            <Input
                              key={`freq-${index}`}
                              type="number"
                              placeholder={`Freq ${index + 1}`}
                              value={combo.frequency}
                              onChange={e => updateTheraphyPackageComboField(index, 'frequency', e.target.value)}
                            />
                          ))}
                        </div>
                        <p className="font-semibold mb-2">Discount (%)</p>
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                          {theraphyPackageCombos.map((combo, index) => (
                            <Input
                              key={`disc-${index}`}
                              type="number"
                              placeholder={`Disc ${index + 1}`}
                              value={combo.discount}
                              onChange={e => updateTheraphyPackageComboField(index, 'discount', e.target.value)}
                            />
                          ))}
                        </div>
                      </section>

                      {/* Display calculated price for each valid combo */}
                      {theraphyPackageCombos.map((combo, index) => {
                        // For Theraphy, duration is not part of total price calculation
                        const calculatedPrice = calculatePrice(
                          Number(theraphyBasePrice || 0),
                          null, // duration is not used in Theraphy price calc
                          null, // frequency type not used here
                          Number(combo.discount || 0),
                          Number(combo.frequency || 0) // Pass entered frequency for calculation
                        );

                        // Only show if frequency value is entered
                        if (combo.frequency && !isNaN(Number(combo.frequency)) && Number(combo.frequency) > 0) {
                          return (
                            <p key={`calc-price-${index}`} className="text-gray-700 font-medium mb-2">
                              Package {index + 1} Price (Freq: {combo.frequency}, Disc: {combo.discount || 0}%): ₹{calculatedPrice}
                            </p>
                          );
                        }
                        return null;
                      })}
                    </>
                  )}
                </>
              )}
            </>
          )}

          <div className="flex justify-end mt-6">
            <button
              className="bg-primary text-white px-6 py-2 rounded disabled:opacity-50"
              onClick={() => setIsReviewMode(true)}
              // Disable Review button if no subtypes selected or no valid combo data for either flow
              disabled={
                selectedSubTypes.length === 0 ||
                (selectedServiceTypeCategory === "Nursing Care" && Object.keys(comboData).length === 0) ||
                (selectedServiceTypeCategory === "Therapy" && (
                  !theraphyDurationValue || isNaN(Number(theraphyDurationValue)) || Number(theraphyDurationValue) <= 0 ||
                  !theraphyBasePrice || isNaN(Number(theraphyBasePrice)) || Number(theraphyBasePrice) <= 0 ||
                  !theraphyPackageCombos.some(c => c.frequency && !isNaN(Number(c.frequency)) && Number(c.frequency) > 0)
                ))
              }
            >
              Review Packages
            </button>
          </div>
        </>
      )}

      {isReviewMode && (
        <section className="mb-6 p-4 bg-gray-50 rounded border max-h-[60vh] overflow-auto">
          <h3 className="text-lg font-semibold text-primary mb-4">Review All Configurations</h3>

          {Object.entries(generateConfigList()).map(([subType, combos]) => (
            <div key={subType} className="mb-6">
              <h4 className="font-semibold mb-2">{subType}</h4>
              <div className="border rounded p-3 text-sm space-y-2">
                <div className="font-bold grid grid-cols-5 gap-2">
                  <span>Duration</span>
                  <span>Price (₹)</span>
                  <span>Frequency</span>
                  <span>Discount (%)</span>
                  <span>Total (₹)</span>
                </div>
                {combos.length > 0 ? (
                  combos.map((c, i) => (
                    <div key={i} className="grid grid-cols-5 gap-2">
                      {/* Display duration in minutes for Theraphy, hours for Nursing */}
                      <span>
                        {selectedServiceTypeCategory === "Therapy"
                          ? `${(c.duration * 1).toFixed(0)} Minutes` // Convert hours back to minutes for display
                          : `${c.duration} Hours`}
                      </span>
                      <span>{c.basePrice}</span>
                      <span>{c.frequency}</span>
                      <span>{c.discount}</span>
                      <span>{c.total}</span>
                    </div>
                  ))
                ) : (
                  <p className="text-gray-600">No packages configured for this subtype.</p>
                )}
              </div>
            </div>
          ))}
        </section>
      )}
    </Drawer>
  );
};
