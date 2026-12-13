import React from "react";
import { Sidebar } from "./Sidebar";
import { Header } from "./Header";
import { Outlet, Navigate } from "react-router-dom";

export const AdminLayout = () => {
  const token = localStorage.getItem('accesstoken');

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="flex h-screen">
      <Sidebar />
      {/* <MobileSidebar
        isCollapsed={isSidebarCollapsed}
        setIsSidebarCollapsed={setIsSidebarCollapsed}
      /> */}

      <div className="flex flex-col flex-1 overflow-hidden">
        <Header />
        <Outlet />
      </div>
    </div>
  );
};
