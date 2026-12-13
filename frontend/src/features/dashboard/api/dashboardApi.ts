import { supabase } from "../../../config/supabase";

export type DashboardData = {
  summary: {
    todaySales: number;
    todayBills: number;
    todayProfit: number;
    cashBalance: number;
    lowStockCount: number;
  };
  recentSales: {
    id: number;
    created_at: string;
    customer_name: string;
    grand_total: number;
  }[];
  lowStock: {
    id: number;
    item_name: string;
    brand: string;
    stock: number;
    min_stock: number;
  }[];
};

export async function getDashboardData(): Promise<DashboardData> {
  const { data, error } = await supabase.rpc("get_dashboard_home");
  if (error) throw error;
  return data as DashboardData;
}
