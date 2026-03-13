import React, { useRef, useState, useEffect } from "react";
import { FiUploadCloud, FiX } from "react-icons/fi";
import { motion, AnimatePresence } from "framer-motion";
import { toast } from "react-toastify";
import { Input, ButtonDark } from "@components";
import { getServiceTypesBySp, updateEmployee } from "@services";

const initialFormData = {
    name: "",
    email: "",
    mobile: "",
    address: "",
    qualification: "",
    yearOfPassing: "", // ✅ new field
};

const toBase64 = (file) => new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result);
    reader.onerror = (error) => reject(error);
});

export const UpdateEmployeeDrawer = ({
    isOpen,
    onClose,
    employee,
    onSuccess,
    spMobileNumber,
    spId,
}) => {

    console.log("Verum Employee for update: ", employee);

    const academicCertInputRef = useRef();
    const aadharInputRef = useRef();
    const otherCertsInputRef = useRef();

    const [isLoading, setIsLoading] = useState(false);
    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [academicCert, setAcademicCert] = useState(null);
    const [aadhar, setAadhar] = useState(null);
    const [otherCerts, setOtherCerts] = useState([]);
    const [serviceCategories, setServiceCategories] = useState([]);
    const [selectedCategory, setSelectedCategory] = useState(null);
    const [serviceTypes, setServiceTypes] = useState([]);
    const [selectedServiceType, setSelectedServiceType] = useState(null);
    const [selectedSubtype, setSelectedSubtype] = useState(null);

    // Fetch service types by SP and prefill form
    useEffect(() => {
        const prefillFormAndFetchServices = async () => {
            if (!isOpen || !employee || !spMobileNumber) return;

            setFormData({
                name: employee.name || "",
                email: employee.email || "",
                mobile: employee.phone || "",
                address: employee.address || "",
                qualification: employee.qualification || "",
                yearOfPassing: employee.yearOfPassing || "",
            });

            try {
                const { services = [] } = await getServiceTypesBySp(spMobileNumber);

                const categoriesMap = {};
                services.forEach(({ service_category_id, service_category_name }) => {
                    if (!categoriesMap[service_category_id]) {
                        categoriesMap[service_category_id] = {
                            service_category_id,
                            service_category_name,
                        };
                    }
                });

                const uniqueCategories = Object.values(categoriesMap);
                setServiceCategories(uniqueCategories);
                setServiceTypes(services);

                // Correct mapping
                const typeId = employee?.serviceType?.id || employee?.serviceType;
                const subtypeId = employee?.serviceSubtype?.id || employee?.serviceSubtype;

                // Find matching service type
                const matchedType = services.find(type => type.service_type_id === typeId);
                if (matchedType) {
                    // Find matching category from type
                    const matchedCategory = uniqueCategories.find(
                        c => c.service_category_id === matchedType.service_category_id
                    );

                    // Find matching subtype inside matchedType
                    const matchedSubtype = matchedType.subtypes?.find(st => st.service_subtype_id === subtypeId);

                    setSelectedCategory(matchedCategory || null);
                    setSelectedServiceType(matchedType || null);
                    setSelectedSubtype(matchedSubtype || null);
                }

            } catch (err) {
                console.error("Failed to load services:", err);
                toast.error("Failed to load service information");
            }
        };

        prefillFormAndFetchServices();
    }, [isOpen, employee, spMobileNumber]);


    // Filter service types when category changes
    useEffect(() => {
        if (!selectedCategory || !serviceTypes.length) return;

        // If selectedServiceType doesn't belong to selectedCategory, reset
        if (
            selectedServiceType &&
            selectedServiceType.service_category_id !== selectedCategory.service_category_id
        ) {
            setSelectedServiceType(null);
            setSelectedSubtype(null);
        }
    }, [selectedCategory, serviceTypes]);


    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSingleFileChange = (e, type) => {
        const file = e.target.files[0];
        if (!file) return;
        if (type === "academicCert") setAcademicCert(file);
        if (type === "aadhar") setAadhar(file);
    };

    const handleMultipleFilesChange = (e) => {
        const files = Array.from(e.target.files);
        setOtherCerts(prev => [...prev, ...files]);
    };

    const removeFile = (type, index = null) => {
        if (type === "academicCert") setAcademicCert(null);
        if (type === "aadhar") setAadhar(null);
        if (type === "otherCerts" && index !== null) {
            setOtherCerts(prev => prev.filter((_, i) => i !== index));
        }
    };

    const validateForm = () => {
        const newErrors = {};
        if (!formData.name.trim()) newErrors.name = "Name is required.";
        if (!formData.email.trim()) newErrors.email = "Email is required.";
        else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = "Email is invalid.";
        if (!formData.mobile.trim()) newErrors.mobile = "Mobile is required.";
        if (!formData.address.trim()) newErrors.address = "Address is required.";
        if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required.";
        if (!formData.yearOfPassing.trim()) newErrors.yearOfPassing = "Year of passing is required.";
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!validateForm()) {
            toast.error("Please fill all required fields.");
            return;
        }

        if (!spId || !spMobileNumber) {
            toast.error("SP ID or Mobile Number missing.");
            return;
        }

        if (!selectedCategory || !selectedServiceType || !selectedSubtype) {
            toast.error("Please select service category, type, and subtype.");
            return;
        }

        setIsLoading(true);
        try {
            const documents = {
                higher_academic: academicCert ? await toBase64(academicCert) : "",
                aadhar: aadhar ? await toBase64(aadhar) : "",
                others: otherCerts.length > 0 ? await Promise.all(otherCerts.map(toBase64)) : []
            };

            await updateEmployee(formData, {
                employeeId: employee.sp_employee_id || employee.id || employee.employee_id,
                spMobileNumber,
                spId,
                serviceCategory: selectedCategory,
                serviceType: selectedServiceType,
                subtype: selectedSubtype,
                documents
            });

            onSuccess();
            onClose();
        } catch (error) {
            console.error("Error updating employee:", error);
            toast.error("Failed to update employee.");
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
                            <h2 className="text-xl font-semibold text-primary">Update Employee</h2>
                            <button onClick={onClose} className="text-xl font-bold text-gray-500 hover:text-red-500">×</button>
                        </div>

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <Input label="Name" name="name" value={formData.name} onChange={handleChange} error={errors.name} />
                                <Input label="Email" name="email" value={formData.email} onChange={handleChange} error={errors.email} />
                                <Input label="Mobile" name="mobile" value={formData.mobile} onChange={handleChange} error={errors.mobile} />
                                <Input label="Address" name="address" value={formData.address} onChange={handleChange} error={errors.address} />
                                <Input label="Qualification" name="qualification" value={formData.qualification} onChange={handleChange} error={errors.qualification} />
                                <Input
                                    label="Year of Passing"
                                    name="yearOfPassing"
                                    value={formData.yearOfPassing}
                                    onChange={handleChange}
                                    error={errors.yearOfPassing}
                                />

                            </div>

                            {/* Service Category */}
                            <div className="space-y-3 mt-4">
                                <label className="text-md font-heading font-semibold">Service Type</label>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {serviceCategories.map((category) => (
                                        <button
                                            key={category.service_category_id}
                                            type="button"
                                            onClick={() => setSelectedCategory(category)}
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

                            {/* Service Type */}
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
                                                onClick={() => setSelectedServiceType(type)}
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

                            {/* Subtype */}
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

                            {/* Document Upload Section */}
                            <div className="space-y-6 mt-6">
                                <div className="text-md font-heading font-semibold">Documents</div>

                                {/* Academic Certificate */}
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="font-medium text-primary">Highest Academic Certificate</span>
                                    <div onClick={() => academicCertInputRef.current.click()} className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark">
                                        <FiUploadCloud className="text-xl" />
                                        <span className="text-sm">Upload</span>
                                        <input type="file" ref={academicCertInputRef} className="hidden" onChange={(e) => handleSingleFileChange(e, "academicCert")} accept=".pdf,.jpg,.jpeg,.png" />
                                    </div>
                                </div>
                                {academicCert && (
                                    <div className="flex items-center gap-2 mt-2 bg-primaryLight px-3 py-1 rounded-md text-sm text-primary max-w-xs truncate">
                                        <span className="truncate">{academicCert.name}</span>
                                        <button onClick={() => removeFile("academicCert")} className="hover:text-red-500">×</button>
                                    </div>
                                )}

                                {/* Aadhar */}
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="font-medium text-primary">Aadhar Image</span>
                                    <div onClick={() => aadharInputRef.current.click()} className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark">
                                        <FiUploadCloud className="text-xl" />
                                        <span className="text-sm">Upload</span>
                                        <input type="file" ref={aadharInputRef} className="hidden" onChange={(e) => handleSingleFileChange(e, "aadhar")} accept=".pdf,.jpg,.jpeg,.png" />
                                    </div>
                                </div>
                                {aadhar && (
                                    <div className="flex items-center gap-2 mt-2 bg-primaryLight px-3 py-1 rounded-md text-sm text-primary max-w-xs truncate">
                                        <span className="truncate">{aadhar.name}</span>
                                        <button onClick={() => removeFile("aadhar")} className="hover:text-red-500">×</button>
                                    </div>
                                )}

                                {/* Other Certificates */}
                                <div className="flex justify-between items-center border-b pb-2">
                                    <span className="font-medium text-primary">Other Certificates</span>
                                    <div onClick={() => otherCertsInputRef.current.click()} className="flex items-center gap-2 cursor-pointer text-primary hover:text-primaryDark">
                                        <FiUploadCloud className="text-xl" />
                                        <span className="text-sm">Upload</span>
                                        <input type="file" ref={otherCertsInputRef} className="hidden" multiple onChange={handleMultipleFilesChange} accept=".pdf,.jpg,.jpeg,.png" />
                                    </div>
                                </div>
                                <div className="flex flex-wrap gap-2 mt-2">
                                    {otherCerts.map((file, index) => (
                                        <div key={index} className="flex items-center gap-2 bg-primaryLight px-3 py-1 rounded-md text-sm text-primary max-w-xs truncate">
                                            <span className="truncate">{file.name}</span>
                                            <button onClick={() => removeFile("otherCerts", index)} className="hover:text-red-500">×</button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Submit */}
                            <div className="pt-4 text-end">
                                <ButtonDark type="submit" className="px-4 py-2" disabled={isLoading}>
                                    {isLoading ? "Updating..." : "Update Employee"}
                                </ButtonDark>
                            </div>
                        </form>
                    </motion.div>
                </motion.div>
            )}
        </AnimatePresence>
    );
};