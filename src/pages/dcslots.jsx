import React, { useState, useEffect, useContext, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { Layout, ICSpinner, DCSlotCard, CreateSlotDrawer, ButtonDark, UpdateDCSlotDrawer } from "@components";
import { getDcSlots } from "@services";
import { useGlobalSearch } from "@hooks";
import { SignInContext } from "@context";
import { CalendarDays, CheckCircle2 } from "lucide-react";


export const DCSlotsPage = () => {
    const [slots, setSlots] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState(null);
    const [activeTab, setActiveTab] = useState("All");
    const [isAddDrawerOpen, setIsAddDrawerOpen] = useState(false);
    const [isUpdateDrawerOpen, setIsUpdateDrawerOpen] = useState(false);
    const [selectedSlot, setSelectedSlot] = useState(null);

    const { signInData } = useContext(SignInContext);
    const spId = signInData?.sp?.id;

    // move to top inside component
    useEffect(() => {
        console.log("[Component] useEffect - Fetching slots");
        fetchSlots();
    }, [spId]);

    const fetchSlots = async () => {
        if (!spId) {
            console.warn("[Component] No service provider ID found");
            setError("Service provider ID missing.");
            setIsLoading(false);
            return;
        }

        setIsLoading(true);
        try {
            const data = await getDcSlots(spId);
            console.log("[Component] Slots fetched:", data);
            setSlots(data);
            setError(null);
        } catch (err) {
            console.error("[Component] Failed to load slots:", err);
            setError("Failed to load slots.");
        } finally {
            setIsLoading(false);
        }
    };


    const tabs = [
        { key: "All", label: "All", icon: CalendarDays },
        { key: "Available", label: "Available", icon: CheckCircle2 },
        { key: "Full", label: "Full", icon: CheckCircle2 },
    ];

    const tabFilteredSlots = useMemo(() => {
        if (activeTab === "All") return slots;
        if (activeTab === "Available") return slots.filter((s) => s.availableCount > 0);
        if (activeTab === "Full") return slots.filter((s) => s.availableCount === 0);
        return slots;
    }, [activeTab, slots]);

    const searchFilteredSlots = useGlobalSearch(tabFilteredSlots, [
        "date",
        "startTime",
        "endTime",
    ]);

    const handleSlotClick = (slot) => {
        setSelectedSlot(slot);
        setIsUpdateDrawerOpen(true);
    };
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

    if (isLoading) {
        return (
            <Layout>
                <ICSpinner />
            </Layout>
        );
    }

    return (
        <Layout>
            {/* Tabs */}
            <div className="flex justify-end my-4">
                <ButtonDark className="px-4 py-2" onClick={() => setIsAddDrawerOpen(true)}>
                    Add Slot
                </ButtonDark>
            </div>
            <div className="relative flex gap-6 my-4">
                {tabs.map(({ key, label, icon: Icon }) => (
                    <button
                        key={key}
                        onClick={() => setActiveTab(key)}
                        className="relative w-[150px] flex flex-col items-center"
                    >
                        <div
                            className={`flex items-center justify-center gap-2 font-sans h-[40px] transition-all duration-300 ${activeTab === key
                                ? "text-primary font-bold"
                                : "text-gray-500 font-bold hover:text-primary"
                                }`}
                            style={{ width: "150px" }}
                        >
                            <Icon className="w-5 h-5" />
                            <span className="text-sm">{label}</span>
                        </div>
                        {activeTab === key && (
                            <span className="absolute bottom-0 left-0 w-[150px] h-[2px] bg-primary rounded" />
                        )}
                    </button>
                ))}
            </div>

            {/* Slot Cards */}
            <div className="h-[calc(100vh-160px)] overflow-y-auto pr-2 scroll-hide">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {searchFilteredSlots.length > 0 ? (
                        searchFilteredSlots.map((slot) => (
                            <DCSlotCard key={slot.id} slot={slot} onClick={handleSlotClick} />
                        ))
                    ) : (
                        <p className="col-span-full text-center text-gray-500 mt-10">No slots found.</p>
                    )}
                </div>
            </div>
            <CreateSlotDrawer
                isOpen={isAddDrawerOpen}
                onClose={() => setIsAddDrawerOpen(false)}
                spId={spId}
                onSuccess={() => {
                    fetchSlots();
                    setIsAddDrawerOpen(false);
                }}
            />
            <UpdateDCSlotDrawer
                isOpen={isUpdateDrawerOpen}
                onClose={() => {
                    setIsUpdateDrawerOpen(false);
                    setSelectedSlot(null);
                }}
                slot={selectedSlot}
                onSuccess={() => {
                    fetchSlots();
                    setIsUpdateDrawerOpen(false);
                }}
            />
        </Layout>
    );
};
