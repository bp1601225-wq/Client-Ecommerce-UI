
import { Button, Dialog, DialogContent } from "@mui/material";
import {
  ImagePlus,
  PackagePlus,
  X,
  Image as ImageIcon,
} from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { useDropzone } from "react-dropzone";
import { useForm } from "react-hook-form";
import { useProductStore } from "../../components/ZustandShare/ProductsZuts";

interface ProductFormValues {
  name: string;
  category: string;
  retailPrice: string;
  wholesalePrice: string;
  description: string;
  // stock: string;
}

const AdminProducts = () => {
  const [images, setImages] = useState<File[]>([]);
  const [openModal, setOpenModal] = useState(false);



  const {CreateProduct} = useProductStore()










  // React Hook Form
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
} = useForm<ProductFormValues>({
    defaultValues: {
      name: "",
      category: "",
      retailPrice: "",
      wholesalePrice: "",
      description: "",
      // stock: "",
    },
  });

  // Generate image preview URLs
  const imagePreviews = useMemo(
    () => images.map((image) => URL.createObjectURL(image)),
    [images]
  );

  // Clean up image URLs
  useEffect(() => {
    return () => {
      imagePreviews.forEach((url) => URL.revokeObjectURL(url))    };
  }, [imagePreviews]);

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

  // Open preview after validation
  const handlePreview = handleSubmit(() => {
    setOpenModal(true);
  });

  // Submit and log product payload
  const handleProductSubmit = (data: ProductFormValues) => {
    const productPayload = {
      name: data.name,
      category: data.category,
      retailPrice: Number(data.retailPrice),
      wholesalePrice: Number(data.wholesalePrice),
      description: data.description,
      // stock: Number(data.stock),
    };


    console.log("SELECTED IMAGES:", images);
console.log("IMAGE COUNT:", images.length);


    const formData = new FormData();

    // Add product details as JSON
    formData.append("product", JSON.stringify(productPayload));

    // Add image files
    images.forEach((image) => {
      formData.append("images", image);
    });

    // Log everything



// for (const [key, value] of formData.entries()) {
//   console.log(key, value);
// }

CreateProduct(formData)


    // Close preview after logging
    setOpenModal(false);
  };

  const inputStyle =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-amber-500 focus:ring-1 focus:ring-amber-500";

  const labelStyle =
    "mb-1 block text-xs font-medium text-gray-700";

  const errorStyle = "mt-1 text-xs text-red-500";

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

      <form onSubmit={handleSubmit(handleProductSubmit)}>

        {/* Product Information */}
        <section className="mb-5 space-y-3">
          <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
            Product Information
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            <div>
              <label className={labelStyle}>Product Name</label>

              <input
                {...register("name", {
                  required: "Product name is required",
                })}
                placeholder="Product name"
                className={inputStyle}
              />

              {errors.name && (
                <p className={errorStyle}>{errors.name.message}</p>
              )}
            </div>

            <div>
              <label className={labelStyle}>Category</label>

              <select
                {...register("category", {
                  required: "Select a category",
                })}
                className={inputStyle}
              >
                <option value="">Select category</option>
                <option value="Shoes">Shoes</option>
                <option value="Bags">Bags</option>
              </select>

              {errors.category && (
                <p className={errorStyle}>{errors.category.message}</p>
              )}
            </div>

          </div>
        </section>

        {/* Pricing */}
        <section className="mb-5 space-y-3">
          <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
            Product Pricing
          </h3>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">

            <div>
              <label className={labelStyle}>Retail Price (GH₵)</label>

              <input
                type="number"
                step="0.01"
                {...register("retailPrice", {
                  required: "Retail price is required",
                  min: {
                    value: 0.01,
                    message: "Enter a valid price",
                  },
                })}
                placeholder="0.00"
                className={inputStyle}
              />

              {errors.retailPrice && (
                <p className={errorStyle}>
                  {errors.retailPrice.message}
                </p>
              )}
            </div>

            <div>
              <label className={labelStyle}>Wholesale Price (GH₵)</label>

              <input
                type="number"
                step="0.01"
                {...register("wholesalePrice", {
                  required: "Wholesale price is required",
                  min: {
                    value: 0.01,
                    message: "Enter a valid price",
                  },
                })}
                placeholder="0.00"
                className={inputStyle}
              />

              {errors.wholesalePrice && (
                <p className={errorStyle}>
                  {errors.wholesalePrice.message}
                </p>
              )}
            </div>

            {/* <div>
              <label className={labelStyle}>Stock Quantity</label>

              <input
                type="number"
                {...register("stock", {
                  required: "Stock quantity is required",
                  min: {
                    value: 0,
                    message: "Stock cannot be negative",
                  },
                })}
                placeholder="0"
                className={inputStyle}
              />

              {errors.stock && (
                <p className={errorStyle}>{errors.stock.message}</p>
              )}
            </div> */}

          </div>
        </section>

        {/* Description */}
        <div className="mb-5">
          <label className={labelStyle}>Description</label>

          <textarea
            rows={5}
            {...register("description", {
              required: "Product description is required",
            })}
            placeholder="Product description..."
            className={inputStyle + " resize-none"}
          />

          {errors.description && (
            <p className={errorStyle}>
              {errors.description.message}
            </p>
          )}
        </div>

        {/* Images */}
        <section className="mb-5 space-y-3">
          <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
            Product Images
          </h3>

          <div
            {...getRootProps()}
            className="flex cursor-pointer items-center gap-3 rounded-md border border-dashed border-gray-300 bg-gray-50 px-4 py-4 transition hover:border-amber-500 hover:bg-amber-50/40"
          >
            <input {...getInputProps()} />

            <ImagePlus
              size={22}
              className="shrink-0 text-amber-600"
            />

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
            Clear Images
          </button>

          <Button
            onClick={handlePreview}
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
            Preview Product
          </Button>

        </div>
      </form>

      {/* Product Preview Dialog */}
     
<Dialog
  open={openModal}
  onClose={() => setOpenModal(false)}
  fullWidth
  maxWidth="sm"
>
  <DialogContent className="!p-5 sm:!p-6">

    {/* Header */}
    <div className="mb-5 flex items-center justify-between">
      <div>
        <div className="flex items-center gap-2">
          <div className="rounded-lg bg-amber-100 p-2 text-amber-700">
            <PackagePlus size={19} />
          </div>
          <h3 className="text-lg font-semibold text-gray-900">
            Product Preview
          </h3>
        </div>
        <p className="mt-1 text-xs text-gray-500">
          Review your product details before saving.
        </p>
      </div>

      <button
        type="button"
        onClick={() => setOpenModal(false)}
        className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
      >
        <X size={19} />
      </button>
    </div>

    {/* Product Details */}
    <div className="mb-5 rounded-xl border border-gray-200 p-4">
      <div className="mb-4 flex items-start justify-between">
        <div>
          <p className="mb-1 text-xs text-gray-400">PRODUCT NAME</p>
          <h4 className="text-base font-semibold text-gray-900">
            {watch("name") || "Untitled Product"}
          </h4>
        </div>

        <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium capitalize text-amber-700">
          {watch("category") || "No category"}
        </span>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Retail Price</p>
          <p className="mt-1 text-lg font-semibold text-gray-900">
            GH₵{watch("retailPrice") || "0.00"}
          </p>
        </div>

        <div className="rounded-lg bg-gray-50 p-3">
          <p className="text-xs text-gray-500">Wholesale Price</p>
          <p className="mt-1 text-lg font-semibold text-gray-900">
            GH₵{watch("wholesalePrice") || "0.00"}
          </p>
        </div>
      </div>

      <div className="mt-4">
        <p className="mb-1 text-xs font-medium text-gray-500">
          DESCRIPTION
        </p>
        <p className="text-sm leading-relaxed text-gray-700">
          {watch("description") || "No description provided."}
        </p>
      </div>
    </div>

    {/* Images */}
    <div className="mb-5">
      <div className="mb-3 flex items-center justify-between">
        <h4 className="text-sm font-semibold text-gray-900">
          Product Images
        </h4>
        <span className="text-xs text-gray-500">
          {images.length} selected
        </span>
      </div>

      {images.length === 0 ? (
        <div className="rounded-xl border border-dashed border-gray-300 py-10 text-center">
          <ImageIcon size={30} className="mx-auto mb-2 text-gray-400" />
          <p className="text-sm text-gray-500">
            No images selected
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {images.map((image, index) => (
            <div
              key={`${image.name}-${index}`}
              className="group relative overflow-hidden rounded-lg border border-gray-200"
            >
              <img
                src={imagePreviews[index]}
                alt={image.name}
                className="h-32 w-full object-cover"
              />

              <button
                type="button"
                onClick={() => removeImage(index)}
                className="absolute right-2 top-2 rounded-full bg-black/70 p-1.5 text-white transition hover:bg-red-600"
              >
                <X size={14} />
              </button>

              <p className="truncate border-t border-gray-100 px-2 py-2 text-xs text-gray-600">
                {image.name}
              </p>
            </div>
          ))}
        </div>
      )}
    </div>

    {/* Actions */}
    <div className="flex justify-end gap-2 border-t border-gray-200 pt-4">
      <Button
        onClick={() => setOpenModal(false)}
        variant="outlined"
        sx={{
          color: "#374151",
          borderColor: "#D1D5DB",
          textTransform: "none",
          fontSize: "13px",
        }}
      >
        Go Back
      </Button>

      <Button
        onClick={handleSubmit(handleProductSubmit)}
        variant="contained"
        sx={{
          backgroundColor: "#F59E0B",
          color: "#000",
          textTransform: "none",
          fontSize: "13px",
          fontWeight: 600,
          boxShadow: "none",
          "&:hover": {
            backgroundColor: "#D97706",
            boxShadow: "none",
          },
        }}
      >
        Save Product
      </Button>
    </div>

  </DialogContent>
</Dialog>


    </div>
  );
};

export default AdminProducts;
