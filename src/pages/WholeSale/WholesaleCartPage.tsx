
import { motion } from "framer-motion";
import { Trash2, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import { useCartStore } from "../../components/ZustandShare/OrderCartZuts";

function WholesaleCartPage() {
const cart = useCartStore((state) => state.WholesaleCart);
const updateQuantity = useCartStore((state) => state.UpdateWholesaleQuantity);
const removeFromCart = useCartStore((state) => state.RemoveWholesaleFromCart);
const clearCart = useCartStore((state) => state.ClearWholesaleCart);

// Increase quantity
const IncreaseQuantity = (productId: string, quantity: number) => {
updateQuantity(productId, quantity + 1);
};

// Decrease quantity
const DecreaseQuantity = (
  productId: string,
  quantity: number,
  minimumOrderQuantity: number
) => {
updateQuantity(productId, Math.max(minimumOrderQuantity, quantity - 1));
};

// Remove product
const RemoveProduct = (productId: string) => {
removeFromCart(productId);
};

// Total calculation
const Subtotal = cart.reduce(
(total, item) => total + item.price * item.quantity,
0
);

const TotalItems = cart.reduce(
(total, item) => total + item.quantity,
0
);

const FormatPrice = (price: number) =>
`GH₵${new Intl.NumberFormat("en-GH", {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
}).format(price)}`;

return (
<div className="min-h-screen  px-4 py-10 sm:px-6 lg:px-8">
  <div className="mx-auto max-w-7xl">

    {/* HEADER */}
    <div className="mb-8">
      <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#fd7e02]">
        MachLuxe Business
      </p>

      <h1 className="mt-2 text-3xl font-black text-[#111111]">
        Wholesale Cart
      </h1>

      <p className="mt-2 text-sm text-gray-500">
        Review your selected wholesale products before checkout.
      </p>
    </div>

    {cart.length > 0 && (
      <button
        type="button"
        onClick={clearCart}
        className="mb-6 text-sm font-semibold text-red-600 hover:text-red-800"
      >
        Clear cart
      </button>
    )}

    {cart.length === 0 ? (
      <div className="rounded-2xl border border-gray-100 bg-white py-20 text-center">
        <ShoppingBag
          size={42}
          className="mx-auto text-gray-300"
        />

        <h2 className="mt-4 text-lg font-bold text-[#111111]">
          Your cart is empty
        </h2>

        <p className="mt-2 text-sm text-gray-500">
          Add wholesale products to continue.
        </p>

        <Link
          to="/whole-sale-products"
          className="mt-3 inline-flex rounded-lg bg-[#111111] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#fd7e02] hover:text-[#111111]"
        >
          Browse Products
        </Link>
      </div>
    ) : (
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3 ">

        {/* CART PRODUCTS */}
        <div className="space-y-4 lg:col-span-2 h-100 overflow-y-scroll">
          {cart.map((item) => (
            <motion.div
              key={item.productId}
              layout
              className="flex flex-col gap-4 rounded-2xl   p-4 sm:flex-row sm:items-center "
            >
              <img
                src={item.image}
                alt={item.name}
                onError={(event) => {
                  event.currentTarget.src = "/placeholder.png";
                }}
                className="h-28 w-full rounded-xl bg-gray-50 object-cover sm:w-28"
              />

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-bold text-[#111111]">
                  {item.name}
                </h3>

                <p className="mt-1 text-xs text-gray-400">
                  Wholesale Price
                </p>

                <p className="mt-1 text-base font-black text-[#111111]">
                  {FormatPrice(item.price)}
                </p>
                {item.minimumOrderQuantity > 1 && (
                  <p className="mt-1 text-xs text-gray-500">
                    Minimum order: {item.minimumOrderQuantity}
                  </p>
                )}

                <div className="mt-4 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() =>
                      DecreaseQuantity(
                        item.productId,
                        item.quantity,
                        item.minimumOrderQuantity
                      )
                    }
                    disabled={item.quantity <= item.minimumOrderQuantity}
                    aria-label={`Decrease ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-sm font-bold disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    -
                  </button>

                  <span className="text-sm font-bold">
                    {item.quantity}
                  </span>

                  <button
                    type="button"
                    onClick={() =>
                      IncreaseQuantity(item.productId, item.quantity)
                    }
                    aria-label={`Increase ${item.name} quantity`}
                    className="flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 text-sm font-bold"
                  >
                    +
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between sm:flex-col sm:items-end sm:gap-5">
                <p className="text-sm font-black text-[#111111]">
                  {FormatPrice(item.price * item.quantity)}
                </p>

                <button
                  type="button"
                  onClick={() => RemoveProduct(item.productId)}
                  aria-label={`Remove ${item.name} from cart`}
                  className="flex items-center gap-1 text-xs font-semibold text-red-500 hover:text-red-700"
                >
                  <Trash2 size={14} />
                  Remove
                </button>
              </div>
            </motion.div>
          ))}
        </div>

        {/* ORDER SUMMARY */}
   {/* ORDER SUMMARY */}
<div className="h-fit rounded-2xl border border-gray-200/80 bg-white p-6 shadow-[0_8px_30px_rgba(0,0,0,0.04)]">

  {/* HEADER */}
  <div className="flex items-center justify-between">
    <h2 className="text-base font-extrabold tracking-tight text-[#111111]">
      Order Summary
    </h2>

    <span className="rounded-full bg-[#fff4e9] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-[#fd7e02]">
      Wholesale
    </span>
  </div>

  {/* ORDER DETAILS */}
  <div className="mt-7 space-y-5">

    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">Total Items</span>
      <span className="font-bold tabular-nums text-[#111111]">
        {TotalItems}
      </span>
    </div>

    <div className="flex items-center justify-between text-sm">
      <span className="text-gray-500">Subtotal</span>
      <span className="font-bold tabular-nums text-[#111111]">
        {FormatPrice(Subtotal)}
      </span>
    </div>

  </div>

  {/* TOTAL */}
  <div className="my-6 border-t border-dashed border-gray-200" />

  <div className="flex items-end justify-between">
    <div>
      <p className="text-sm font-bold text-[#111111]">
        Order Total
      </p>
      <p className="mt-1 text-[11px] text-gray-400">
        Before delivery charges
      </p>
    </div>

    <span className="text-2xl font-black tracking-tight text-[#fd7e02]">
      {FormatPrice(Subtotal)}
    </span>
  </div>

  {/* CHECKOUT BUTTON */}
  <Link
    to="/whole-sale-checkout"
    className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#111111] px-4 py-3.5 text-sm font-bold text-white shadow-md shadow-black/10 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#fd7e02] hover:text-[#111111] hover:shadow-lg hover:shadow-orange-500/10"
  >
    Proceed to Checkout

    <span className="transition-transform duration-300 group-hover:translate-x-1">
      →
    </span>
  </Link>

  {/* CONTINUE SHOPPING */}
  <Link
    to="/whole-sale-products"
    className="mt-4 block text-center text-sm font-semibold text-gray-500 transition-colors hover:text-[#fd7e02]"
  >
    Continue shopping
  </Link>

  {/* TRUST NOTE */}
  <div className="mt-6 flex items-center justify-center gap-2 border-t border-gray-100 pt-4">
    <span className="text-[#fd7e02]">✦</span>
    <p className="text-center text-[11px] font-medium text-gray-400">
      Exclusive wholesale pricing applied
    </p>
  </div>

</div> 


      </div>
    )}
  </div>
</div>
);
}

export default WholesaleCartPage;
