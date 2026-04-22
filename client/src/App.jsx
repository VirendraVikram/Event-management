import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';

// Layouts
import AdminLayout  from './layouts/AdminLayout';
import VendorLayout from './layouts/VendorLayout';
import UserLayout   from './layouts/UserLayout';

// Route Guards
import RoleRoute from './routes/RoleRoute';

// Public Pages
import Index       from './pages/Index';
import AdminLogin  from './pages/auth/AdminLogin';
import VendorLogin from './pages/auth/VendorLogin';
import VendorSignup from './pages/auth/VendorSignup';
import UserLogin   from './pages/auth/UserLogin';
import UserSignup  from './pages/auth/UserSignup';

// Admin Pages
import AdminDashboard from './pages/admin/AdminDashboard';
import MaintainUser   from './pages/admin/MaintainUser';
import MaintainVendor from './pages/admin/MaintainVendor';

// Vendor Pages
import VendorDashboard    from './pages/vendor/VendorDashboard';
import AddEditProduct     from './pages/vendor/AddEditProduct';
import ProductStatus      from './pages/vendor/ProductStatus';
import UpdateOrderStatus  from './pages/vendor/UpdateOrderStatus';
import RequestItemsVendor from './pages/vendor/RequestItemsVendor';

// User Pages
import UserPortal    from './pages/user/UserPortal';
import VendorList    from './pages/user/VendorList';
import VendorProducts from './pages/user/VendorProducts';
import Cart          from './pages/user/Cart';
import Checkout      from './pages/user/Checkout';
import OrderSuccess  from './pages/user/OrderSuccess';
import OrderStatus   from './pages/user/OrderStatus';
import RequestItem   from './pages/user/RequestItem';

const App = () => (
  <Routes>
    {/* ── Public ─────────────────────────────────────────────────── */}
    <Route path="/"               element={<Index />} />
    <Route path="/admin/login"    element={<AdminLogin />} />
    <Route path="/vendor/login"   element={<VendorLogin />} />
    <Route path="/vendor/signup"  element={<VendorSignup />} />
    <Route path="/user/login"     element={<UserLogin />} />
    <Route path="/user/signup"    element={<UserSignup />} />

    {/* ── Admin Protected ────────────────────────────────────────── */}
    <Route element={<RoleRoute role="admin" />}>
      <Route element={<AdminLayout />}>
        <Route path="/admin/dashboard" element={<AdminDashboard />} />
        <Route path="/admin/users"     element={<MaintainUser />} />
        <Route path="/admin/vendors"   element={<MaintainVendor />} />
      </Route>
    </Route>

    {/* ── Vendor Protected ───────────────────────────────────────── */}
    <Route element={<RoleRoute role="vendor" />}>
      <Route element={<VendorLayout />}>
        <Route path="/vendor/dashboard"              element={<VendorDashboard />} />
        <Route path="/vendor/products/add"           element={<AddEditProduct />} />
        <Route path="/vendor/products/:id/edit"      element={<AddEditProduct />} />
        <Route path="/vendor/orders"                 element={<ProductStatus />} />
        <Route path="/vendor/orders/:id/status"      element={<UpdateOrderStatus />} />
        <Route path="/vendor/requests"               element={<RequestItemsVendor />} />
      </Route>
    </Route>

    {/* ── User Protected ─────────────────────────────────────────── */}
    <Route element={<RoleRoute role="user" />}>
      <Route element={<UserLayout />}>
        <Route path="/user/portal"                   element={<UserPortal />} />
        <Route path="/user/vendors"                  element={<VendorList />} />
        <Route path="/user/vendors/:id/products"     element={<VendorProducts />} />
        <Route path="/user/cart"                     element={<Cart />} />
        <Route path="/user/checkout"                 element={<Checkout />} />
        <Route path="/user/order-success"            element={<OrderSuccess />} />
        <Route path="/user/orders"                   element={<OrderStatus />} />
        <Route path="/user/request-item"             element={<RequestItem />} />
      </Route>
    </Route>

    {/* ── 404 Fallback ───────────────────────────────────────────── */}
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);

export default App;
