
import { Routes, Route } from 'react-router-dom'

// Layouts
import AppLayout from '../components/layout/AppLayout'

// Retail pages
import AboutPage from '../pages/About'
import CategoriesPage from '../pages/Categories'
import Home from '../pages/Home/Home'
import NotFound from '../pages/NotFound'
// import ProductPage from '../pages/Products/Product'

// Wholesale pages
import WholesaleAccess from '../pages/WholeSale/WholeSales'
import WholesaleDashboard from '../pages/WholeSale/ApprovedWholeSale'
import WholesaleApplication from '../pages/WholeSale/WholeSaleApplicant'
import WholesaleProductsPage from '../pages/WholeSale/WholesaleProductsPage'
import WholesaleCartPage from '../pages/WholeSale/WholesaleCartPage'
import WholesaleOrdersPage from '../pages/WholeSale/WholesaleOrdersPage'
import WholesaleProfilePage from '../pages/WholeSale/WholesaleProfilePage'
import WholesaleSupportPage from '../pages/WholeSale/WholesaleSupportPage'
import WholesaleLayout from '../components/layout/WholeSaleLayout'
import WholeSaleProtectedRoute from '../components/layout/WholeSaleProtectedRoute'
import AdminLayout from '../components/layout/AdminLayout'
import AdminDashboard from '../pages/Admin/AdminDashboard'
import AdminProducts from '../pages/Admin/AdminProducts'
import AdminWholesaleApplications from '../pages/Admin/AdminWholesaleApplications'
import AdminCategories from '../pages/Admin/AdminCategories'
import AdminOrders from '../pages/Admin/AdminOrders'
import AdminWholesaleCustomers from '../pages/Admin/AdminWholesaleCustomers'
import AdminInventory from '../pages/Admin/AdminInventory'
import AdminPayments from '../pages/Admin/AdminPayments'
import AdminReports from '../pages/Admin/Reports/AdminReports'
import AdminDeliveryReturns from '../pages/Admin/AdminDeliveryReturns'
import AdminSupport from '../pages/Admin/Support/AdminSupport'
import AdminSettings from '../pages/Admin/AdminSettings'
import AdminLogin from '../pages/Admin/Login'
import CreateUser from '../pages/Admin/AdminCreateUser'
import WholesaleApplicationSuccess from '../pages/WholeSale/ApplicationSuccess'
import WholesaleAccessResult from '../pages/WholeSale/ReviewFromAdmins'
import PreviewProductsDetails from '../pages/Products/ViewProductDetails'
import ProductsListPage from '../pages/Products/DisplayProducts'
import CartPage from '../pages/Cart/Cart'
import Checkout from '../pages/Cart/Checkout'
import OrderSuccess from '../pages/Cart/OrderSuccess'
import RetailCustomers from '../pages/Admin/AdminRetailCustomers'
import WholesaleVerify from '../pages/WholeSale/Verify'
import WholesaleCheckoutPage from '../pages/WholeSale/WholeSaleCheckoutPage'
import ContactPage from '../pages/Contact/contact'
import TicketPortal from '../pages/Tickets/CustomerCare'
import TrackOrder from '../pages/Cart/OrderTracking'
import GlobalDeliveryPolicy from '../pages/Policy/GlobalPolicy'
import AdminProtectedRoute from '../components/layout/AdminProtectedRoute'
import CustomReports from '../pages/Admin/Reports/CustomReports'
import GeneratedReportsPage from '../pages/Admin/Reports/GeneratedReports'


export function AppRoutes() {
return (
<Routes>

{/* RETAIL WEBSITE */}
<Route element={<AppLayout />}>

<Route path="/" element={<Home />} />

<Route
path="/whole-sale"
element={<WholesaleAccess />}
/>

<Route
path="/whole-sale-application"
element={<WholesaleApplication />}
/>


<Route path="/products" element={<ProductsListPage />} />


<Route path="/support-tickets" element={<TicketPortal />} />

<Route path="/order-tracking" element={<TrackOrder />} />


<Route path="/delivery-policy" element={<GlobalDeliveryPolicy />} />



<Route path="/cart" element={<CartPage />} />

<Route path="/checkout" element={<Checkout />} />

<Route path="/order-success" element={<OrderSuccess />} />




<Route path='/products/:productId'
element={<PreviewProductsDetails />}
/>

<Route path="/categories" element={<CategoriesPage />} />
<Route path="/about" element={<AboutPage />} />
<Route path="/contact" element={<ContactPage />} />
</Route>

{/* WHOLESALE ACCESS - STANDALONE PAGES */}


{/* WHOLESALE PORTAL - WHOLESALE LAYOUT ONLY */}
<Route element={<WholeSaleProtectedRoute />}>



<Route element={<WholesaleLayout />}>

<Route
path="/whole-sale-dashboard"
element={<WholesaleDashboard />}
/>

<Route
path="/whole-sale-products"
element={<WholesaleProductsPage />}
/>

<Route
path="/whole-sale-cart"
element={<WholesaleCartPage />}
/>

<Route
path="/whole-sale-orders"
element={<WholesaleOrdersPage />}
/>

<Route
path="/whole-sale-profile"
element={<WholesaleProfilePage />}
/>

<Route
path="/whole-sale-support"
element={<WholesaleSupportPage />}
/>

<Route
path="/whole-sale-checkout"
element={<WholesaleCheckoutPage />}
/>
</Route>
</Route>


{/* ADMIN PORTAL - ADMIN LAYOUT ONLY */}
{/* Public Admin Login */}
<Route path="/login" element={<AdminLogin />} />

{/* Protected Admin Routes */}
<Route element={<AdminProtectedRoute />}>
  <Route element={<AdminLayout />}>

    <Route path="/generated-report" element={<GeneratedReportsPage />} />

    <Route path="/admin-dashboard" element={<AdminDashboard />} />

    <Route path="/admin-products" element={<AdminProducts />} />

    <Route path="/admin-categories" element={<AdminCategories />} />

    <Route path="/admin-orders" element={<AdminOrders />} />

    <Route
      path="/admin-wholesale-applications"
      element={<AdminWholesaleApplications />}
    />

    <Route path="/admin-inventories" element={<AdminInventory />} />

    <Route
      path="/admin-wholesale-customers"
      element={<AdminWholesaleCustomers />}
    />

    <Route path="/retail-customers" element={<RetailCustomers />} />

    <Route path="/admin-inventory" element={<AdminInventory />} />

    <Route path="/admin-payments" element={<AdminPayments />} />

    {/* <Route path="/admin-reports" element={<AdminReports />} /> */}

    <Route path="/admin-reports" element={<CustomReports />} />

    <Route
      path="/admin-delivery-returns"
      element={<AdminDeliveryReturns />}
    />

    <Route path="/admin-support" element={<AdminSupport />} />

    <Route path="/admin-settings" element={<AdminSettings />} />


    <Route path="/admin-users" element={<CreateUser />} />

  </Route>
</Route>


 


{/* 404 */}
<Route path="*" element={<NotFound />} />



<Route
path="/whole-sale-application-success"
element={<WholesaleApplicationSuccess />}
/>

<Route
path="/whole-sale-access-result"
element={<WholesaleAccessResult />}
/>


<Route
  path="/wholesale-verify"
  element={<WholesaleVerify />}
/>



</Routes>
)
}

export default AppRoutes
