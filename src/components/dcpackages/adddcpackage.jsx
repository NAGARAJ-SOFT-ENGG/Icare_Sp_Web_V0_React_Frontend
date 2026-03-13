import React, { useState, useEffect, useContext } from "react";
import { SignInContext } from "@context";
import { toast } from "react-toastify";
import { getDcCatalogList, addDcCatalogItem } from "@services";
import { ButtonDark, Drawer } from "@components";

export const AddDcCatalogDrawer = ({ isOpen, onClose, onSuccess }) => {
  const { signInData } = useContext(SignInContext);
  const spId = signInData?.sp?.id;

  const [steps, setSteps] = useState([]); // selected types: ["Lab", "Imaging"]
  const [catalog, setCatalog] = useState({ tests: [], panels: [] });
  const [formState, setFormState] = useState({
    items: [],
    home_collection: true,
  });
  const [isPreview, setIsPreview] = useState(false);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setSteps([]);
      setCatalog({ tests: [], panels: [] });
      setFormState({ items: [], home_collection: true });
      setIsPreview(false);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!steps.length || !spId) return;

    const selectedType = steps[0]; // if allowing only one at a time
    if (!selectedType) return;

    getDcCatalogList(spId, selectedType)
      .then((res) => {
        const tests = res.tests?.map((t) => ({
          item_id: t.test_id,
          item_name: t.test_name,
          item_type: "test",
          service_type: selectedType, // optional for consistency
          ...t,
        })) || [];

        const panels = res.panels?.map((p) => ({
          item_id: p.panel_id,
          item_name: p.panel_name,
          item_type: "panel",
          service_type: selectedType,
          ...p,
        })) || [];

        setCatalog({ tests, panels });
      })
      .catch(() => toast.error("Failed to load catalog"));
  }, [steps, spId]);


  const toggleType = (type) => {
    setSteps([type]); // only one type selected at a time
  };


  const toggleItem = (item) => {
    setFormState((prev) => {
      const exists = prev.items.find((i) => i.item_id === item.item_id);
      const updatedItems = exists
        ? prev.items.filter((i) => i.item_id !== item.item_id)
        : [...prev.items, { ...item, rate: "", discount_percent: "" }];
      return { ...prev, items: updatedItems };
    });
  };

  const updateItemField = (itemId, field, value) => {
    setFormState((prev) => ({
      ...prev,
      items: prev.items.map((i) =>
        i.item_id === itemId ? { ...i, [field]: value } : i
      ),
    }));
  };

  const handleSubmit = async () => {
    if (!formState.items.length) {
      toast.error("No items selected");
      return;
    }

    setLoading(true);
    try {
      const payload = {
        items: formState.items.map((item) => ({
          center_id: spId,
          item_type: item.item_type,
          item_id: item.item_id,
          rate: Number(item.rate),
          discount_percent: Number(item.discount_percent),
          home_collection: formState.home_collection,
        })),
      };

      await addDcCatalogItem(payload);

      toast.success("Catalog items added successfully");
      onSuccess?.();
      onClose();
    } catch (err) {
      toast.error("Failed to add catalog items");
    } finally {
      setLoading(false);
    }
  };

  const renderSelectionView = (
    <>
      <div className="mb-4">
        <label className="font-medium mb-2 block">Select Service Type(s)</label>
        <div className="flex gap-4">
          {["Lab", "Imaging"].map((type) => (
            <button
              key={type}
              className={`border rounded px-4 py-2 font-semibold ${steps.includes(type) ? "bg-primary text-white" : "hover:bg-gray-100"
                }`}
              onClick={() => toggleType(type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>

      <div className="flex items-center mb-4">
        <input
          type="checkbox"
          checked={formState.home_collection}
          onChange={(e) =>
            setFormState((prev) => ({
              ...prev,
              home_collection: e.target.checked,
            }))
          }
        />
        <label className="ml-2">Home Collection</label>
      </div>

      {["tests", "panels"].map((section) => (
        <div key={section} className="mb-4">
          <h3 className="font-semibold capitalize mb-2">{section}</h3>
          <div className="max-h-60 overflow-y-auto border p-2 rounded">
            {catalog[section]?.map((item) => {
              const selected = formState.items.find((i) => i.item_id === item.item_id);
              return (
                <div
                  key={item.item_id}
                  className="flex items-center justify-between my-2"
                >
                  <div>
                    <input
                      type="checkbox"
                      checked={!!selected}
                      onChange={() => toggleItem(item)}
                    />
                    <span className="ml-2">{item.item_name}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ))}
    </>
  );

const renderPreviewView = (
  <>
    <h3 className="font-semibold text-lg mb-4">Preview & Configure</h3>

    <div className="max-h-80 overflow-y-auto mb-4 border p-2 rounded">
      {/* Header Row */}
      <div className="flex items-center justify-between gap-4 font-semibold text-gray-700 border-b pb-2 mb-2">
        <div className="flex-1">Package Info</div>
        <div className="w-24 text-center">Rate</div>
        <div className="w-24 text-center">Discount %</div>
      </div>

      {/* Items List */}
      {formState.items.map((item) => (
        <div
          key={item.item_id}
          className="flex items-center justify-between gap-4 border-b py-2"
        >
          <div className="flex-1">
            <span className="font-medium">{item.item_name}</span>
            <span className="text-sm text-gray-500 block">{item.item_type}</span>
          </div>
          <input
            type="number"
            className="border p-1 rounded w-24 text-center"
            placeholder="Rate"
            value={item.rate === 0 ? "" : item.rate}
            onChange={(e) => updateItemField(item.item_id, "rate", e.target.value)}
          />
          <input
            type="number"
            className="border p-1 rounded w-24 text-center"
            placeholder="Discount"
            value={item.discount_percent === 0 ? "" : item.discount_percent}
            onChange={(e) =>
              updateItemField(item.item_id, "discount_percent", e.target.value)
            }
          />
        </div>
      ))}
    </div>
  </>
);


  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title="Add DC Catalog Items"
      footer={
        <div className="flex justify-between">
          {isPreview && (
            <ButtonDark onClick={() => setIsPreview(false)} className="px-2 py-2">
              Previous
            </ButtonDark>
          )}
          <ButtonDark
            onClick={isPreview ? handleSubmit : () => setIsPreview(true)}
            className="px-2 py-2"
            disabled={loading}
          >
            {loading ? "Saving..." : isPreview ? "Submit" : "Preview"}
          </ButtonDark>
        </div>
      }
    >
      {isPreview ? renderPreviewView : renderSelectionView}
    </Drawer>
  );
};
