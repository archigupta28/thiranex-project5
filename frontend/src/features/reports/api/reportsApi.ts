import { supabase } from "../../../config/supabase";

export type DashboardSummary = {
  sales: {
    total_sales: number;
    total_revenue: number;
    average_bill: number;
  };
  purchases: {
    total_purchases: number;
    total_purchase_amount: number;
  };
  profit: {
    revenue: number;
    cost: number;
    gross_profit: number;
    margin: number;
  };
  inventory: {
    inventory_value: number;
  };
};

export type SalesTrend = {
  label: string;
  total_sales: number;
  revenue: number;
};

export type TopProduct = {
  item_name: string;
  brand: string;
  size: string;
  color: string;
  quantity: number;
  revenue: number;
};

export type LowStockItem = {
  id: number;
  item_name: string;
  brand: string;
  size: string;
  color: string;
  stock: number;
  min_stock: number;
};

export type DeadStockItem = {
  id: number;
  item_name: string;
  brand: string;
  size: string;
  color: string;
  stock: number;
  last_sale: string | null;
};

export async function getDashboardSummary() {
  const { data, error } = await supabase.rpc("get_reports_dashboard");
  if (error) throw error;
  return data as DashboardSummary;
}

export async function getSalesTrend() {
  const { data, error } = await supabase.rpc("get_sales_trend");
  if (error) throw error;
  return (data ?? []) as SalesTrend[];
}

export async function getTopProducts() {
  const { data, error } = await supabase.rpc("get_top_products");
  if (error) throw error;
  return (data ?? []) as TopProduct[];
}

export async function getLowStock() {
  const { data, error } = await supabase
    .from("inventory")
    .select("id, item_name, brand, size, color, stock, min_stock")
    .eq("status", "ACTIVE")
    .gt("min_stock", 0)
    .order("stock", { ascending: true })
    .order("item_name", { ascending: true });

  if (error) throw error;
  return ((data ?? []) as LowStockItem[]).filter(
    (item) => item.stock <= item.min_stock
  );
}

export async function getDeadStock() {
  const { data, error } = await supabase.rpc("get_dead_stock");
  if (error) throw error;
  return (data ?? []) as DeadStockItem[];
}

export type RevenuePurchase = {
  label: string;
  revenue: number;
  purchase: number;
};

export async function getRevenueVsPurchase() {
  const { data, error } = await supabase.rpc("get_revenue_vs_purchase");
  if (error) throw error;
  return (data ?? []) as RevenuePurchase[];
}
