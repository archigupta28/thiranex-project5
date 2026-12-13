import { createBrowserRouter, Navigate } from "react-router-dom";
import type { ReactNode } from "react";
import AppLayout from "../layouts/AppLayout";
import LoginPage from "../features/auth/pages/LoginPage";
import SalesPage from "../features/sales/pages/SalesPage";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import InventoryPage from "../features/inventory/pages/InventoryPage";
import CustomersPage from "../features/customers/pages/CustomersPage";
import SuppliersPage from "../features/suppliers/pages/SuppliersPage";
import SalesHistoryPage from "../features/sales/pages/SalesHistoryPage";
import PurchasesPage from "../features/purchases/pages/PurchasesPage";
import PurchaseHistoryPage from "../features/purchases/pages/PurchaseHistoryPage";
import ReturnsPage from "../features/returns/pages/ReturnsPage";
import CustomerReturnsPage from "../features/returns/pages/CustomerReturnsPage";
import CustomerReturnsHistoryPage from "../features/returns/pages/CustomerReturnsHistoryPage";
import SupplierReturnsPage from "../features/returns/pages/SupplierReturnsPage";
import SupplierReturnsHistoryPage from "../features/returns/pages/SupplierReturnsHistoryPage";
import CashbookPage from "../features/cashbook/pages/CashbookPage";
import ReportsPage from "../features/reports/pages/ReportsPage";
import { useAuth } from "../contexts/AuthContext";

function RequireAuth({ children }: { children: ReactNode }) {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div
        className="h-screen flex items-center justify-center text-sm"
        style={{ backgroundColor: "var(--pos-bg)", color: "var(--pos-muted)" }}
      >
        Checking session...
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <>{children}</>;
}

const router = createBrowserRouter([
  {
    path: "/login",
    element: <LoginPage />,
  },
  {
    path: "/",
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <DashboardPage />,
      },
      {
        path: "inventory",
        element: <InventoryPage />,
      },
      {
        path: "customers",
        element: <CustomersPage />,
      },
      {
        path: "suppliers",
        element: <SuppliersPage />,
      },
      {
        path: "sales",
        element: <SalesPage />,
      },
      {
        path: "sales/edit/:id",
        element: <SalesPage />,
      },
      {
        path: "sales/history",
        element: <SalesHistoryPage />,
      },
      {
        path: "purchases",
        element: <PurchasesPage />,
      },
      {
        path: "/purchases/history",
        element: <PurchaseHistoryPage />,
      },
      {
        path: "/purchases/edit/:id",
        element: <PurchasesPage />,
      },
      {
        path: "returns",
        element: <ReturnsPage />,
      },
      {
        path: "returns/customer",
        element: <CustomerReturnsPage />,
      },
      {
        path: "returns/customer/history",
        element: <CustomerReturnsHistoryPage />,
      },
      {
        path: "returns/supplier",
        element: <SupplierReturnsPage />,
      },
      {
        path: "returns/supplier/history",
        element: <SupplierReturnsHistoryPage />,
      },
      {
        path: "cashbook",
        element: <CashbookPage />,
      },
      {
        path: "reports",
        element: <ReportsPage />,
      },
    ],
  },
]);

export default router;
