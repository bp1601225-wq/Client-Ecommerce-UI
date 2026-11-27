
import { useEffect, useState } from "react";
import { DataGrid, type GridColDef } from "@mui/x-data-grid";
import { RefreshCw, Package, LoaderCircle, Boxes, Tag, CalendarDays, ShoppingBag } from "lucide-react";
import { useInventoryStore } from "../../components/ZustandShare/InventoryZuts";
// import ModalOpen from "../../components/Modal/Modal";
import InventoryDetailsModal from "./InventoryModal";
useInventoryStore

const AdminInventoryList = () => {
  const { Inventory, GetInventory } = useInventoryStore();
  const [loading, setLoading] = useState(false);
  const [selectedRow, setSelectedRow] = useState<any>()
  const [isModalOpen, setIsModalOpen] = useState<boolean>(false)
 
// console.log(selectedRow)


  async function LoadInventory() {
    try {
      setLoading(true);
      await GetInventory();
    } catch (error) {
      // Store handles error
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    LoadInventory();
  }, []);

  const columns: GridColDef[] = [
    {
      field: "image",
      headerName: "Image",
      width: 0,
      sortable: false,
      renderCell: (params) => {
        const imageUrl = params.row.product?.images?.[0]?.imageUrl;

    return imageUrl ? (
  <div className="flex h-full w-full items-center justify-center">
    <img
      src={`${import.meta.env.VITE_API_URL}${imageUrl}`}
      alt={params.row.product?.name}
      className="h-20 w-20 rounded object-cover"
    />
  </div>
) : (
          <Package size={20} className="text-gray-400" />
        );
      },
    },
    {
      field: "name",
      headerName: "Product Name",
      flex: 1,
      minWidth: 140,
      valueGetter: (_value, row) => row.product?.name || "—",
    },
    {
      field: "sku",
      headerName: "SKU",
      minWidth: 150,
      valueGetter: (_value, row) => row.product?.sku || "—",
    },
    {
      field: "category",
      headerName: "Category",
      minWidth: 100,
      valueGetter: (_value, row) => row.product?.category || "—",
    },
    {
      field: "retailPrice",
      headerName: "Retail Price",
      minWidth: 120,
      valueGetter: (_value, row) => row.product?.retailPrice || "0",
      renderCell: (params) => `GH₵ ${params.value}`,
    },
    {
      field: "wholesalePrice",
      headerName: "Wholesale Price",
      minWidth: 130,
      valueGetter: (_value, row) => row.product?.wholesalePrice || "0",
      renderCell: (params) => `GH₵ ${params.value}`,
    },
    {
      field: "quantity",
      headerName: "Quantity",
      minWidth: 100,
      renderCell: (params) => (
        <span
          className={`rounded px-2 py-1 text-[10px] font-semibold ${
            params.value <= 10
              ? "bg-red-50 text-red-600"
              : "bg-green-50 text-green-600"
          }`}
        >
          {params.value}
        </span>
      ),
    },
    {
      field: "updatedAt",
      headerName: "Last Updated",
      minWidth: 130,
      renderCell: (params) =>
        params.value
          ? new Date(params.value).toLocaleDateString()
          : "—",
    },
  ];

  return (
    <div className="space-y-2 text-[12px] text-black">

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xs font-semibold">Inventory Management</h2>
          <p className="text-[12px] text-gray-500">
            View and monitor available stock
          </p>
        </div>

        <button
          onClick={LoadInventory}
          disabled={loading}
          className="flex items-center gap-1 rounded border border-gray-200 px-2 py-1 text-[9px] transition hover:border-[#fd7e02] hover:bg-orange-50 disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={11}
            className={loading ? "animate-spin text-[#fd7e02]" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Total Inventory */}
      <div className="flex items-center gap-2 rounded border border-gray-100 bg-white p-2">
        <Package size={16} className="text-[#fd7e02]" />
        <div>
          <p className="text-[9px] text-gray-500">
            Total Inventory Products
          </p>
          <p className="text-xs font-semibold">{Inventory.length}</p>
        </div>
      </div>

      {/* Loader */}
      {loading && (
        <div className="flex flex-col items-center justify-center gap-3 rounded border border-gray-100 bg-white py-12">
          <div className="relative flex h-9 w-9 items-center justify-center">
            <div className="absolute h-9 w-9 animate-spin rounded-full border-[3px] border-gray-200 border-t-[#fd7e02]" />
            <LoaderCircle size={17} className="text-black" />
          </div>

          <div className="text-center">
            <p className="text-[10px] font-semibold text-black">
              Loading inventory
            </p>
            <p className="text-[9px] text-gray-400">
              Please wait...
            </p>
          </div>
        </div>
      )}

      {/* No Data */}
      {!loading && Inventory.length === 0 && (
        <div className="flex flex-col items-center gap-1 rounded border border-gray-100 bg-white py-10 text-gray-400">
          <Package size={22} className="text-[#fd7e02]" />
          <p className="text-[13px] font-semibold text-black">
            No inventory found
          </p>
        </div>
      )}

      {/* Table */}
      {!loading && Inventory.length > 0 && (
        <div className="overflow-hidden rounded border border-gray-200 bg-white">
          <DataGrid
            rows={Inventory}
            columns={columns}
          getRowId={(row) => row.id}
         onRowClick={(params) => {
  setSelectedRow(params.row);
  setIsModalOpen(true);
}}
            disableRowSelectionOnClick
            disableColumnMenu
            rowHeight={45}
            columnHeaderHeight={38}
            pageSizeOptions={[5, 10, 25]}
            initialState={{
              pagination: {
                paginationModel: {
                  pageSize: 10,
                  page: 0,
                },
              },
            }}
            sx={{
              border: "none",
              fontSize: "14px",
              color: "#222",

              "& .MuiDataGrid-columnHeaders": {
                backgroundColor: "#000",
              },

              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "#000",
                color: "#e3cd0d",
                fontSize: "12px",
                fontWeight: 700,
              },

              "& .MuiDataGrid-row": {
                borderBottom: "1px solid #f1f1f1",
              },

              "& .MuiDataGrid-row:hover": {
                backgroundColor: "#fff7ed",
              },

              "& .MuiDataGrid-cell": {
                fontSize: "11px",
                outline: "none !important",
              },

              "& .MuiDataGrid-footerContainer": {
                minHeight: 38,
                borderTop: "1px solid #eee",
              },

              "& .MuiTablePagination-root": {
                fontSize: "12px",
              },

              "& .MuiTablePagination-selectLabel, & .MuiTablePagination-displayedRows": {
                fontSize: "12px",
              },
            }}
          />

{/*  Modal */}
<InventoryDetailsModal
  selectedRow={selectedRow}
  isModalOpen={isModalOpen}
  setIsModalOpen={setIsModalOpen}
/>
        </div>
      )}



    </div>
  );
};

export default AdminInventoryList;
