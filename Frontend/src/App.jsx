import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import ProtectedRoute from "./components/ProtectedRoute";

import SupportPage from "./components/SupportPage";
import Updates from "./components/Updates";
import Supporters from "./components/Supporters";
import LoginPage from "./Pages/Login";
import SignupPage from "./Pages/Signup";
import AdminPanel from "./components/AdminPanel";
import ProfilePage from "./Pages/ProfilePage";
import Payments from "./Pages/Payments";
import Analytics from "./Pages/Analytics";
import Message from "./Pages/Message";

import SupporterShowcase from "./components/SupporterShowcase";

import MyTransiction from "./components/MyTransiction";
import Notifications from "./components/Notifications";
import UpdateProfile from "./components/UpdateProfile";
import Network from "./components/Network";
import TopSupporters from "./Pages/TopSupportes";
// import Analytics from "./components/Analytics";

function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={3000} />

      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<SupportPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        {/* Protected Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/adminpanel" element={<AdminPanel />} />

          <Route path="/updates" element={<Updates />} />
          <Route path="/supporters" element={<Supporters />} />

          <Route path="/profile/:userId" element={<ProfilePage />} />
          <Route path="/update/:userId" element={<UpdateProfile />} />

          <Route path="/network" element={<Network />} />
          <Route path="/supporter/payments/:creatorId" element={<Payments />} />
          <Route path="/analytics" element={<Analytics />} />
          <Route path="/messages" element={<Message />} />

          

          <Route path="/supporter/profile" element={<ProfilePage />} />

          <Route path="/supporter/showcase" element={<SupporterShowcase />} />

          <Route path="/supporter/top-supporters" element={<TopSupporters />} />

          <Route path="/supporter/payments" element={<Payments />} />

          <Route path="/supporter/transactions" element={<MyTransiction />} />

          <Route path="/supporter/messages" element={<Message />} />

          <Route path="/supporter/analytics" element={<Analytics />} />

          <Route path="/supporter/notifications" element={<Notifications />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
