
import { Button } from "@mui/material";
import { Loader2, PackagePlus } from "lucide-react";
import { useProductStore } from "../../components/ZustandShare/ProductsZuts";
import { useEffect, useState } from "react";
import { useInventoryStore } from "../../components/ZustandShare/InventoryZuts";
import type { InventoryType } from "../../GlobalTypes";
import AdminInventoryList from "./AdminInventoryList";

const AdminInventory = () => {

  const [isLoadingProducts, setIsLoadingProducts] = useState<boolean>(false)

  const [selectedProductId, setSelectedProductId] = useState<string>("")

  const [isSendingInventory, setISendingInventory] = useState<boolean>(false)

  const [quantity, setQuanity] = useState(1)


  //  Data from stores
  const { GetProducts, Products } = useProductStore();
  const {CreateInventory}  = useInventoryStore()




async function SendInventory() {
  try {

    setISendingInventory(true)

const inventoryPayload:InventoryType = {
productId:selectedProductId,
quantity:quantity
}

console.log(inventoryPayload)

    await CreateInventory(inventoryPayload)

} catch (error){
    // stroe handles error
  } finally {
    setISendingInventory(false)


  }
}



async function FetchProducts() {

try {

setIsLoadingProducts(true)
await GetProducts(true)

} catch (error){
  //  store handles error
} finally {
setIsLoadingProducts(false)
}

}

  useEffect(() => {
    FetchProducts()
  }, []);



  const inputStyle =
    "w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:border-amber-500 focus:ring-1 focus:ring-amber-500";

  const labelStyle = "mb-1.5 block text-xs font-medium text-gray-700";

  return (
    <div className="max-w-5xl space-y-5 p-2">

      {/* Header */}
      <div className="flex items-center gap-3 border-b border-gray-200 pb-3">
        <div className="shrink-0 rounded-md bg-amber-100 p-2 text-amber-700">
          <PackagePlus size={20} />
        </div>

        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <h2 className="text-lg font-semibold text-gray-900">
            Add Inventory
          </h2>

          <p className="text-xs text-gray-500">
            Assign initial stock to a product.
          </p>
        </div>
      </div>

      {/* Inventory Information */}
      <section className="space-y-3">
        <h3 className="border-l-2 border-amber-500 pl-2 text-sm font-semibold text-gray-900">
          Inventory Information
        </h3>

        <div className="flex flex-col items-end gap-3 sm:flex-row">

          {/* Product */}
          <div className="w-full flex-1">
            <label className={labelStyle}>Product</label>
            {isLoadingProducts && 
            <>
            <span className="flex text-sm">
            <Loader2 size={18} className="text-amber-700"/>
              fetching ...
            </span>
            </>}

            <select className={inputStyle} defaultValue=""
            onChange={(e)=>{
              setSelectedProductId(e.currentTarget.value)
            }}
            >
              
              <option value="" disabled>
                Select product
              </option>

              {Products?.map((product) => (
                <option key={product.id} value={product.id}>
                  {product.name}
                </option>
              ))}
            </select>
          </div>

          {/* Quantity */}
          <div className="w-full flex-1">
            <label className={labelStyle}>Quantity</label>

            <input
            onChange={(e)=>setQuanity(Number(e.currentTarget.value))}
              type="number"
              min="0"
              placeholder="Enter available quantity"
              className={inputStyle}
            />
          </div>

          {/* Actions */}
          <div className="flex w-full shrink-0 items-center gap-2 sm:w-auto">
            <button
              type="button"
              className="rounded-md px-4 py-2.5 text-xs font-medium text-gray-600 transition hover:bg-gray-100"
            >
              Cancel
            </button>

            <Button
            onClick={()=>{
              SendInventory()
            }}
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
                py: 1,
                whiteSpace: "nowrap",
                "&:hover": {
                  backgroundColor: "#D97706",
                  boxShadow: "none",
                },
              }}
            >
              {isSendingInventory ? "Saving ..." :  "Save Inventory"}
            </Button>
          </div>


        </div>
        
{/* Inventory List */}

<AdminInventoryList />





      </section>
    </div>
  );
};

export default AdminInventory;
