
import { Button, Dialog, DialogContent } from "@mui/material";
import {
  ImagePlus,
  PackagePlus,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";

const AdminProducts = () => {
  const [images, setImages] = useState<File[]>([]);
  const [openModal, setOpenModal] = useState(false);

  // Handle selected and dropped images
  const onDrop = (acceptedFiles: File[]) => {
    setImages((prev) => [...prev, ...acceptedFiles]);
  };

  const { getRootProps, getInputProps, open } = useDropzone({
    accept: {
      "image/*": [],
    },
    multiple: true,
    noClick: true,
    onDrop,
  });

  // Remove one image
  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  // Clear all images
  const clearImages = () => {
    setImages([]);
  };

  const inputStyle =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500 !text-sm";

  const labelStyle =
    "mb-1 block text-xs font-medium text-gray-700";

  return (
    <div className="max-w-5xl space-y-5 p-2">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
        <div className="rounded-md bg-amber-100 p-2 text-amber-700">
          <PackagePlus size={20} />
        </div>

        <div>
          <h2 className="text-lg font-semibold text-gray-900">
            Add New Product
          </h2>
          <p className="text-xs text-gray-500">
            Product details and pricing
          </p>
        </div>
      </div>

      {/* Product Information */}
      <section className="space-y-3">
        <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
          Product Information
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelStyle}>Product Name</label>
            <input
              type="text"
              placeholder="Product name"
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Category</label>
            <select className={inputStyle} defaultValue="">
              <option value="" disabled>
                Select category
              </option>
              <option value="shoes">Shoes</option>
              <option value="bags">Bags</option>
            </select>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="space-y-3">
        <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
          Product Pricing
        </h3>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
          <div>
            <label className={labelStyle}>Retail Price (GH₵)</label>
            <input
              type="number"
              placeholder="0.00"
              className={inputStyle}
            />
          </div>

          <div>
            <label className={labelStyle}>Wholesale Price (GH₵)</label>
            <input
              type="number"
              placeholder="0.00"
              className={inputStyle}
            />
          </div>
        </div>
      </section>

      {/* Description */}
      <div>
        <label className={labelStyle}>Description</label>
        <textarea
          rows={5}
          placeholder="Product description..."
          className={inputStyle + " resize-none"}
        />
      </div>

      {/* Images */}
      <section className="space-y-3">
        <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
          Product Images
        </h3>

        <div
          {...getRootProps()}
          className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-4 transition hover:border-amber-500 hover:bg-amber-50/40"
        >
          <input {...getInputProps()} />

          <ImagePlus size={22} className="shrink-0 text-amber-600" />

          <div>
            <p className="text-sm font-medium text-gray-800">
              Upload images
            </p>
            <p className="text-xs text-gray-500">
              Drag and drop images here or browse
            </p>
          </div>

          <button
            type="button"
            onClick={open}
            className="ml-auto text-xs font-semibold text-amber-700"
          >
            Browse
          </button>
        </div>

        <div className="flex items-center justify-between">
          <p className="text-xs text-gray-500">
            {images.length} image(s) selected
          </p>

          {images.length > 0 && (
            <button
              type="button"
              onClick={clearImages}
              className="text-xs font-medium text-red-600 hover:text-red-700"
            >
              Clear all
            </button>
          )}
        </div>
      </section>

      {/* Actions */}
      <div className="flex justify-end gap-2 border-t border-gray-200 pt-3">
        <button
          type="button"
          onClick={clearImages}
          className="rounded-md px-4 py-2 text-xs font-medium text-gray-600 hover:bg-gray-100"
        >
          Cancel
        </button>

        <Button
          onClick={() => setOpenModal(true)}
          type="button"
          variant="contained"
          sx={{
            backgroundColor: "#F59E0B",
            color: "#000",
            textTransform: "none",
            fontSize: "12px",
            fontWeight: 600,
            borderRadius: "6px",
            boxShadow: "none",
            px: 2.5,
            "&:hover": {
              backgroundColor: "#D97706",
              boxShadow: "none",
            },
          }}
        >
          Preview Images
        </Button>
      </div>

      {/* Image Preview Dialog */}
      <Dialog
        open={openModal}
        onClose={() => setOpenModal(false)}
        fullWidth
        maxWidth="md"
      >
        <DialogContent className="space-y-4 !p-5">

          <div className="flex items-center justify-between border-b border-gray-200 pb-3">
            <div>
              <h3 className="text-base font-semibold text-gray-900">
                Selected Product Images
              </h3>
              <p className="text-xs text-gray-500">
                Review your selected images
              </p>
            </div>

            <button
              type="button"
              onClick={() => setOpenModal(false)}
              className="rounded-md p-2 text-gray-500 hover:bg-gray-100"
            >
              <X size={18} />
            </button>
          </div>

          {images.length === 0 ? (
            <div className="flex flex-col items-center gap-2 py-10 text-gray-400">
              <ImageIcon size={35} />
              <p className="text-sm">No images selected yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
         <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
  {images.map((image, index) => (
    <div key={index} className="relative">
      <img
        src={URL.createObjectURL(image)}
        alt={image.name}
        className="h-32 w-full rounded-md border border-gray-200 object-cover"
      />

      <button
        type="button"
        onClick={() => removeImage(index)}
        className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white hover:bg-red-600"
      >
        <X size={14} />
      </button>

      <p className="mt-1 truncate text-xs text-gray-600">
        {image.name}
      </p>
    </div>
  ))}
</div>
            </div>
          )}

          <div className="flex justify-end border-t border-gray-200 pt-3">
            <Button
              onClick={() => setOpenModal(false)}
              variant="contained"
              sx={{
                backgroundColor: "#F59E0B",
                color: "#000",
                textTransform: "none",
                fontSize: "12px",
                boxShadow: "none",
                "&:hover": {
                  backgroundColor: "#D97706",
                  boxShadow: "none",
                },
              }}
            >
              Close Preview
            </Button>
          </div>

        </DialogContent>
      </Dialog>
    </div>
  );
};

// Temporary local image preview

export default AdminProducts;
