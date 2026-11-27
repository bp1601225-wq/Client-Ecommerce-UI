
import {
  Package,
  Boxes,
  ShoppingBag,
  Truck,
  AlertTriangle,
} from "lucide-react";

import ModalOpen from "../../components/Modal/Modal";
import { useForm } from "react-hook-form";
import { useEffect } from "react";
import { Button } from "@mui/material";
import { inputStyle } from "../../utils/utils";
import { useInventoryStore } from "../../components/ZustandShare/InventoryZuts";

const InventoryDetailsModal = ({
  selectedRow,
  isModalOpen,
  setIsModalOpen,
}: any) => {
  const {
    register,
    reset,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<any>({
    defaultValues: {
      productId: "",
      quantity: 0,
    },
  });

  const { UpdateInventory } = useInventoryStore();

  // Populate form when a row is selected
  useEffect(() => {
    if (selectedRow) {
      reset({
        productId: selectedRow.product?.id || "",
        quantity: Number(selectedRow.quantity || 0),
      });
}
  }, [selectedRow, reset]);

  // Update inventory
async function UpdateQuantity(data: any) {
  const finalData = {
    productId: data.productId,
    quantity: Number(data.quantity),
  };

  const success = await UpdateInventory(finalData);

  if (success) {
    setIsModalOpen(false);
  }
}

  // Keep this after the hooks and before the JSX return
  if (!selectedRow || !isModalOpen) return null;

  return (
    <ModalOpen
      isOpen={isModalOpen}
      onClose={() => setIsModalOpen(false)}
      title="Inventory Details"
      showHeader
      modalClassName="w-[680px] max-w-[95vw]"
    >
      <div className="overflow-hidden rounded-xl bg-white text-gray-900">

        {/* IMAGE BANNER */}
        <div className="relative h-56 w-full overflow-hidden bg-gray-100">
          {selectedRow.product?.images?.[0]?.imageUrl ? (
            <img
              src={`${import.meta.env.VITE_API_URL}${selectedRow.product.images[0].imageUrl}`}
              alt={selectedRow.product.name}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full items-center justify-center">
              <Package size={55} className="text-amber-500" />
            </div>
          )}

          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />

          <div className="absolute bottom-5 left-5">
            <span className="mb-2 inline-block rounded-full bg-amber-500 px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-black">
              {selectedRow.product?.category}
            </span>

            <h2 className="text-2xl font-bold text-white">
              {selectedRow.product?.name}
            </h2>

            <p className="mt-1 text-xs text-white/80">
              Product SKU: {selectedRow.product?.sku}
            </p>
          </div>
        </div>

        <form
          className="space-y-6 bg-white p-5 sm:p-6"
          onSubmit={handleSubmit(UpdateQuantity)}
        >

          {/* STOCK OVERVIEW */}
          <div className="flex items-center justify-between rounded-xl border border-gray-200 bg-white p-4">
            <div>
              <p className="text-xs font-medium text-gray-500">
                Available Inventory
              </p>

              <h3 className="mt-1 text-3xl font-bold text-gray-900">
                {selectedRow.quantity}
                <span className="ml-2 text-sm font-medium text-gray-500">
                  Units
                </span>
              </h3>

              <span
                className={`mt-2 inline-flex rounded-full px-3 py-1 text-[10px] font-bold ${
                  selectedRow.quantity > 0
                    ? "bg-green-50 text-green-700"
                    : "bg-red-50 text-red-600"
                }`}
              >
                {selectedRow.quantity > 0
                  ? "IN STOCK"
                  : "OUT OF STOCK"}
              </span>
            </div>

            <div className="rounded-xl bg-gray-100 p-4">
              <Boxes size={30} className="text-gray-700" />
            </div>
          </div>

          {/* PRODUCT INFORMATION */}
          <fieldset className="space-y-4">
            <legend className="mb-4 flex items-center gap-2 text-sm font-bold text-gray-900">
              <Package size={17} className="text-amber-500" />
              Product Information
            </legend>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="quantity"
                  className="flex items-center gap-2 text-amber-600"
                >
                  <Truck size={18} className="text-amber-600" />
                  Quantity
                </label>

                <input
                  id="quantity"
                  {...register("quantity", {
                    required: "A positive value is required",
                    valueAsNumber: true,
                    min: {
                      value: 0,
                      message: "Quantity cannot be negative",
                    },
                    validate: (value) =>
                      Number.isInteger(value) ||
                      "Quantity must be a whole number",
                  })}
                  type="number"
                  min="0"
                  step="1"
                  className={inputStyle}
                />

                {errors.quantity && (
                  <span className="mt-2 flex items-center gap-2 text-xs font-semibold text-red-500">
                    <AlertTriangle size={15} />
                    {errors.quantity.message as string}
                  </span>
                )}
              </div>
            </div>
          </fieldset>

          {/* FOOTER */}
          <div className="flex items-center justify-between border-t border-gray-100 pt-4">
            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ShoppingBag size={16} className="text-amber-500" />
              MachLuxe Inventory
            </div>

            <Button
              type="submit"
              variant="contained"
              disabled={isSubmitting}
              startIcon={<Boxes size={17} />}
              sx={{
                textTransform: "none",
                fontWeight: 600,
                fontSize: "13px",
                px: 2.5,
                py: 1.2,
                borderRadius: "9px",
                backgroundColor: "#111111",
                color: "#ffffff",
                boxShadow: "none",
                border: "1px solid #111111",
                transition: "all 0.2s ease",

                "&:hover": {
                  backgroundColor: "#F59E0B",
                  color: "#111111",
                  borderColor: "#F59E0B",
                  boxShadow: "none",
                },
              }}
            >
              {isSubmitting ? "Updating..." : "Update Inventory"}
            </Button>
          </div>
        </form>
      </div>
    </ModalOpen>
  );
};

export default InventoryDetailsModal;
