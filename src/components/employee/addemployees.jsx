import React, { useRef, useState, useEffect, useContext } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { Input } from "@components";
import { ButtonDark } from "@components";
import { createEmployee, getServiceTypesBySp } from "@services";

const initialFormData = {
    name: "",
    email: "",
    mobile: "",
    address: "",
    qualification: "",
    yearOfPassing: "",
};

const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
});

export const AddEmployeeDrawer = ({
    isOpen,
    onClose,
    onSuccess,
    spMobileNumber,
    spId,
}) => {
    const academicCertInputRef = useRef();
    const aadharInputRef = useRef();
    const otherCertsInputRef = useRef();

    console.log("SpMobiii: ", spMobileNumber, "SpId: ", spId);

    const [isLoading, setIsLoading] = useState(false);
    const [academicCert, setAcademicCert] = useState(null);
    const [aadhar, setAadhar] = useState(null);
    const [otherCerts, setOtherCerts] = useState([]);
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [serviceCategories, setServiceCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [serviceTypes, setServiceTypes] = useState([]);
    const [selectedServiceType, setSelectedServiceType] = useState(null);
    const [selectedSubtype, setSelectedSubtype] = useState(null);


    useEffect(() => {
        let isMounted = true;

        const fetchServiceTypes = async () => {
            try {
                if (!isOpen || !spMobileNumber) return;

                console.log("Fetching service types for SP:", spMobileNumber);
                const { services = [] } = await getServiceTypesBySp(spMobileNumber);

                if (!isMounted) return;

                if (!Array.isArray(services)) {
                    throw new Error("Invalid services data format");
                }

                // Build category map
                const categoriesMap = {};
                services.forEach((service) => {
                    if (!service.service_category_id || !service.service_category_name) {
                        console.warn("Invalid service item missing category info:", service);
                        return;
                    }

                    if (!categoriesMap[service.service_category_id]) {
                        categoriesMap[service.service_category_id] = {
                            service_category_id: service.service_category_id,
                            service_category_name: service.service_category_name,
                        };
                    }
                });

                const uniqueCategories = Object.values(categoriesMap);

                if (isMounted) {
                    setServiceCategories(uniqueCategories);
                    setServiceTypes(services);
                    setSelectedServiceType(null);
                    setSelectedSubtype(null);

                    if (!selectedCategory && uniqueCategories.length > 0) {
                        setSelectedCategory(uniqueCategories[0]);
                    }
                }
            } catch (error) {
                console.error("Failed to fetch service types:", error);
                toast.error("Could not load service types. Please try again.");
            }
        };

        fetchServiceTypes();

        return () => {
            isMounted = false;
        };
    }, [isOpen, spMobileNumber, selectedCategory]);




    const resetForm = () => {
        setFormData(initialFormData);
        // Note: File states are not reset here to allow re-submission if API fails.
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({ ...prev, [name]: value }));
    };

    const handleSingleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;

        if (type === 'academicCert') setAcademicCert(file);
        if (type === 'aadhar') setAadhar(file);
    };

    const handleMultipleFilesChange = (e) => {
        const files = Array.from(e.target.files);
        setOtherCerts((prev) => [...prev, ...files]);
    };

    const removeFile = (type, index = null) => {
        if (type === "academicCert") setAcademicCert(null);
        else if (type === "aadhar") setAadhar(null);
        else if (type === "otherCerts" && index !== null) {
            setOtherCerts((prev) => prev.filter((_, i) => i !== index));
        }
    };

    const handleCategorySelect = (category) => {
        setSelectedCategory(category);
    };

    const handleServiceTypeSelect = (type) => {
        setSelectedServiceType(type);
        setSelectedSubtype(null); // Reset subtype when type changes
    };


   const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = "Name is required.";
    if (!formData.email.trim()) {
        newErrors.email = "Email is required.";
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
        newErrors.email = "Email is invalid.";
    }
    if (!formData.mobile.trim()) newErrors.mobile = "Mobile is required.";
    if (!formData.address.trim()) newErrors.address = "Address is required.";
    if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required.";
    if (!formData.yearOfPassing.trim()) newErrors.yearOfPassing = "Year of Passing is required."; // updated

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
};


    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            toast.error("Please fill all required fields.");
            return;
        }

        setIsLoading(true);

        if (!spId || !spMobileNumber) {
            toast.error("Service Provider ID or Mobile Number is missing. Please check configuration.");
            setIsLoading(false);
            return;
        }

        try {
            if (!selectedServiceType || !selectedSubtype) {
                toast.error("Please select a category, service type, and subtype.");
                setIsLoading(false);
                return;
            }
            const documents = {
                higher_academic: academicCert ? await toBase64(academicCert) : "",
                aadhar: aadhar ? await toBase64(aadhar) : "",
                others: otherCerts.length > 0 ? await Promise.all(otherCerts.map(file => toBase64(file))) : []
            };
            console.log("Test Service Category", selectedServiceType.service_category_id);
            console.log("Test Service Type", selectedServiceType.service_type_id);
            console.log("Test Subtype", selectedSubtype.service_subtype_id);
            
            // The service now handles payload creation via the model
            await createEmployee(formData, {
                spMobileNumber, spId,
                serviceCategory: {
                    service_category_id: selectedServiceType.service_category_id,
                    service_category_name: selectedServiceType.service_category_name
                },
                serviceType: selectedServiceType,
                subtype: selectedSubtype,
                documents
            });
            resetForm();
            onSuccess(); // Refreshes the employee list on the parent page
            onClose();
        } catch (error) {
            // Error toast is handled by the centralized apiCall function
            console.error("Failed to create employee:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    className="fixed inset-0 z-50 bg-black/40 flex justify-end"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                >
                    <motion.div
                        className="w-full max-w-xl bg-white h-full shadow-lg p-6 overflow-y-auto rounded-l-xl"
                        initial={{ x: "100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "100%" }}
                        transition={{ type: "tween", duration: 0.3 }}
                    >
                        <div className="flex justify-between items-center mb-6">
                            <h2 className="text-xl font-semibold text-primary">Add Employee</h2>
                            <button onClick={onClose} className="text-xl font-bold text-gray-500 hover:text-red-500">×</button>
                        </div>

                        {/* Form Inputs */}
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 p-0 my-3">
                                <Input label="Employee Name" name="name" value={formData.name} onChange={handleChange} required error={errors.name} />
                                <Input label="Employee Email" name="email" type="email" value={formData.email} onChange={handleChange} required error={errors.email} />
                                <Input label="Employee Mobile" name="mobile" value={formData.mobile} onChange={handleChange} required error={errors.mobile} />
                                <Input label="Employee Address" name="address" value={formData.address} onChange={handleChange} required error={errors.address} />
                                <Input label="Qualification" name="qualification" value={formData.qualification} onChange={handleChange} required error={errors.qualification} />
                                <Input
    label="Year of Passing"
    name="yearOfPassing"
    type="number"
    value={formData.yearOfPassing}
    onChange={handleChange}
    required
    error={errors.yearOfPassing}
/>
                            </div>

                            {/* Service Type */}
                            <div className="space-y-3 mt-4">
                                <label className="text-md font-heading font-semibold">Service Type</label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {serviceCategories.map((category) => (
                                        <button
                                            key={category.service_category_id}
                                            type="button"
                                            onClick={() => handleCategorySelect(category)}
                                            className={`text-sm px-3 py-1 rounded-md border transition-colors ${selectedCategory?.service_category_id === category.service_category_id
                                                ? "bg-primary text-white border-primary"
                                                : "bg-gray-100 text-gray-700 border-gray-300"
                                                }`}
                                        >
                                            {category.service_category_name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Service Type List */}
                            {selectedCategory && (
                                <div className="space-y-3 mt-4">
                                    <label className="text-md font-heading font-semibold">Service</label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {[
                                            ...new Map(
                                                serviceTypes
                                                    .filter((type) => type.service_category_id === selectedCategory.service_category_id)
                                                    .map((type) => [type.service_type_id, type])
                                            ).values()
                                        ].map((type) => (
                                            <button
                                                key={type.service_type_id}
                                                type="button"
                                                onClick={() => handleServiceTypeSelect(type)}
                                                className={`text-sm px-3 py-1 rounded-md border transition-colors ${selectedServiceType?.service_type_id === type.service_type_id
                                                        ? "bg-primary text-white border-primary"
                                                        : "bg-gray-100 text-gray-700 border-gray-300"
                                                    }`}
                                            >
                                                {type.service_type_name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* Subtype List */}
                            {selectedServiceType?.subtypes?.length > 0 && (
                                <div className="space-y-3 mt-4">
                                    <label className="text-md font-heading font-semibold">Sub-Service</label>
                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {selectedServiceType.subtypes.map((subtype) => (
                                            <button
                                                key={subtype.service_subtype_id}
                                                type="button"
                                                onClick={() => setSelectedSubtype(subtype)}
                                                className={`text-sm px-3 py-1 rounded-md border transition-colors ${selectedSubtype?.service_subtype_id === subtype.service_subtype_id
                                                    ? "bg-primary text-white border-primary"
                                                    : "bg-gray-100 text-gray-700 border-gray-300"
                                                    }`}
                                            >
                                                {subtype.service_subtype_name}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}


                            {/* Documents Upload Section */}
                            <div className="space-y-6">
                                {/* Highest Academic Certificate */}
                                <div>
                                    <div className="mb-4"><label className="text-md font-heading font-semibold ">Documents</label></div>
                                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                                        <span className="font-medium text-primary">Highest Academic Certificate</span>
                                        <div
                                            onClick={() => academicCertInputRef.current.click()}
                                            className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark"
                                        >
                                            <FiUploadCloud className="text-xl" />
                                            <span className="text-sm font-medium">Upload</span>
                                            <input
                                                type="file"
                                                ref={academicCertInputRef}
                                                className="hidden"
                                                onChange={(e) => handleSingleFileChange(e, "academicCert")}
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                multiple={false}
                                            />
                                        </div>
                                    </div>

                                    {academicCert && (
                                        <div className="inline-flex items-center space-x-2 mt-2 rounded-md bg-primaryLight px-3 py-1 text-primary text-sm max-w-xs truncate">
                                            <span className="truncate">{academicCert.name}</span>
                                            <button
                                                onClick={() => removeFile("academicCert")}
                                                className="hover:text-red-500"
                                                aria-label="Remove academic certificate"
                                            >
                                                <FiX />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Aadhar Image */}
                                <div>
                                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                                        <span className="font-medium text-primary">Aadhar Image</span>
                                        <div
                                            onClick={() => aadharInputRef.current.click()}
                                            className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark"
                                        >
                                            <FiUploadCloud className="text-xl" />
                                            <span className="text-sm font-medium">Upload</span>
                                            <input
                                                type="file"
                                                ref={aadharInputRef}
                                                className="hidden"
                                                onChange={(e) => handleSingleFileChange(e, "aadhar")}
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                multiple={false}
                                            />
                                        </div>
                                    </div>

                                    {aadhar && (
                                        <div className="inline-flex items-center space-x-2 mt-2 rounded-md bg-primaryLight px-3 py-1 text-primary text-sm max-w-xs truncate">
                                            <span className="truncate">{aadhar.name}</span>
                                            <button
                                                onClick={() => removeFile("aadhar")}
                                                className="hover:text-red-500"
                                                aria-label="Remove aadhar"
                                            >
                                                <FiX />
                                            </button>
                                        </div>
                                    )}
                                </div>

                                {/* Other Certificates */}
                                <div>
                                    <div className="flex items-center justify-between border-b border-gray-200 pb-2">
                                        <span className="font-medium text-primary">Other Certificates</span>
                                        <div
                                            onClick={() => otherCertsInputRef.current.click()}
                                            className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark"
                                        >
                                            <FiUploadCloud className="text-xl" />
                                            <span className="text-sm font-medium">Upload</span>
                                            <input
                                                type="file"
                                                ref={otherCertsInputRef}
                                                className="hidden"
                                                onChange={handleMultipleFilesChange}
                                                accept=".pdf,.jpg,.jpeg,.png"
                                                multiple
                                            />
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2 mt-2">
                                        {otherCerts.map((file, idx) => (
                                            <div
                                                key={idx}
                                                className="inline-flex items-center space-x-2 rounded-md bg-primaryLight px-3 py-1 text-primary text-sm max-w-xs truncate"
                                            >
                                                <span className="truncate">{file.name}</span>
                                                <button
                                                    onClick={() => removeFile("otherCerts", idx)}
                                                    className="hover:text-red-500"
                                                    aria-label={`Remove other certificate ${file.name}`}
                                                >
                                                    <FiX />
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                            {/* Submit Button */}
                            <div className="pt-6 flex justify-end">
                                <ButtonDark type="submit" className="px-6 py-2" disabled={isLoading}>
                                    {isLoading ? "Submitting..." : "Submit"}
                                </ButtonDark>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};
