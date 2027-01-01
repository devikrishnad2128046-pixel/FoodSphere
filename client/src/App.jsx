import { BrowserRouter, Routes, Route } from "react-router-dom";

// EXISTING PAGES
import LandingPage from "./pages/landingPage";
import AboutPage from "./pages/AboutPage";
import BlogPage from "./pages/BlogPage";
import LoginPage from "./pages/Loginpage";
import RegisterPage from "./pages/Registerpage";
import ContactPage from "./pages/ContactPage";
import BlogDetails from "./pages/BlogDetails";
import CartPage from "./pages/CartPage";
import FoodMenu from "./pages/FoodMenu";
import FoodRescue from "./pages/FoodRescue";

// PROFILE PAGE
import ProfilePage from "./pages/ProfilePage";

// ORDER TRACKING PAGES
import MyOrders from "./pages/MyOrders";
import TrackOrder from "./pages/TrackOrder";
import RescueFoodDetails from "./pages/RescueFoodDetails";
import RescueCart from "./pages/RescueCart";
import RescueCheckout from "./pages/RescueCheckout";
import RescueOrderConfirmation from "./pages/RescueOrderConfirmation";
import MyRescueOrders from "./pages/MyRescueOrders";
import RescueTrack from "./pages/RescueTrack";
import PartnerHotels from "./pages/PartnerHotels";
import HotelListings from "./pages/HotelListings";
import HotelRegister from "./pages/HotelRegister";
import VendorDashboard from "./pages/VendorDashboard";
import VendorAddSurplusFood from "./pages/VendorAddSurplusFood";
import VendorManageSurplusFood from "./pages/VendorManageSurplusFood";
import VendorRescueOrders from "./pages/VendorRescueOrders";
import OrderConfirmation from "./pages/OrderConfirmation";

// COMPONENTS
import Navbar from "./components/Navbar";

// CONTEXT
import { CartProvider } from "./context/CartContext";
import { RescueProvider } from "./context/RescueContext";
import { RescueCartProvider } from "./context/RescueCartContext";
import SuperAdminLayout from "./components/AdminComponents/SuperAdminLayout";
import SuperAdminDashboard from "./pages/AdminPages/SuperAdminDashboard";
import AdminHotels from "./pages/AdminPages/SuperAdmin/AdminHotels";
import AdminCustomers from "./pages/AdminPages/SuperAdmin/AdminCustomers";
import AdminCustomerDetails from "./pages/AdminPages/SuperAdmin/AdminCustomerDetails";
import AdminRescue from "./pages/AdminPages/SuperAdmin/AdminRescue";
import AdminMenu from "./pages/AdminPages/SuperAdmin/AdminMenu";
import AdminSettings from "./pages/AdminPages/SuperAdmin/AdminSettings";

function GetStartedPage() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-[#100e11] text-white">
      <h1 className="text-4xl font-bold">
        Get Started Page
      </h1>
    </div>
  );
}

function App() {
  return (
    <CartProvider>
      <RescueProvider>
        <RescueCartProvider>
      <BrowserRouter>

        {/* GLOBAL NAVBAR */}
        <Navbar overlay />

        <Routes>

          {/* HOME */}
          <Route path="/" element={<LandingPage />} />

          {/* FOOD MENU */}
          <Route path="/food-menu" element={<FoodMenu />} />

          {/* FOOD RESCUE */}
          <Route path="/food-rescue" element={<FoodRescue />} />
          <Route path="/food-rescue/:id" element={<RescueFoodDetails />} />
          <Route path="/rescue-cart" element={<RescueCart />} />
          <Route path="/rescue-checkout" element={<RescueCheckout />} />
          <Route path="/rescue-order-confirmation/:id" element={<RescueOrderConfirmation />} />
          <Route path="/my-rescue-orders" element={<MyRescueOrders />} />
          <Route path="/rescue-track/:id" element={<RescueTrack />} />
          <Route path="/partner-hotels" element={<PartnerHotels />} />
          <Route path="/hotel/:id" element={<HotelListings />} />
          <Route path="/hotel-register" element={<HotelRegister />} />
          <Route path="/vendor/dashboard" element={<VendorDashboard />} />
          <Route path="/vendor/add-surplus-food" element={<VendorAddSurplusFood />} />
          <Route path="/vendor/manage-surplus-food" element={<VendorManageSurplusFood />} />
          <Route path="/vendor/rescue-orders" element={<VendorRescueOrders />} />

          {/* ABOUT */}
          <Route path="/about" element={<AboutPage />} />

          {/* BLOG */}
          <Route path="/blog" element={<BlogPage />} />

          <Route path="/blog/:id" element={<BlogDetails />} />

          {/* CONTACT */}
          <Route path="/contact" element={<ContactPage />} />

          {/* AUTHENTICATION */}
          <Route path="/login" element={<LoginPage />} />

          <Route path="/register" element={<RegisterPage />} />

          {/* USER PROFILE */}
          <Route path="/profile" element={<ProfilePage />} />

          {/* GET STARTED */}
          <Route
            path="/get-started"
            element={<GetStartedPage />}
          />

          {/* SHOPPING CART */}
          <Route path="/cart" element={<CartPage />} />
          <Route path="/order-confirmation/:id" element={<OrderConfirmation />} />

          {/* SUPER ADMIN MODULE */}
          <Route path="/admin" element={<SuperAdminLayout />}>
            <Route index element={<SuperAdminDashboard />} />
            <Route path="dashboard" element={<SuperAdminDashboard />} />
            <Route path="hotels" element={<AdminHotels />} />
            <Route path="customers" element={<AdminCustomers />} />
            <Route path="customers/:customerId" element={<AdminCustomerDetails />} />
            <Route path="rescue" element={<AdminRescue />} />
            <Route path="menu" element={<AdminMenu />} />
            <Route path="settings" element={<AdminSettings />} />
          </Route>

          {/* MY ORDERS */}
          <Route path="/my-orders" element={<MyOrders />} />

          {/* ORDER TRACKING */}
          <Route
            path="/track-order/:id"
            element={<TrackOrder />}
          />

        </Routes>

      </BrowserRouter>
        </RescueCartProvider>
      </RescueProvider>
    </CartProvider>
  );
}

export default App;
