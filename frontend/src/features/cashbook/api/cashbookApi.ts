import { supabase } from "../../../config/supabase";

export type CashbookEntry = {
  id: number;
  transaction_type: string;
  amount: number;
  description: string;
  reference_type: string | null;
  reference_id: number | null;
  created_at: string;
};

export type CashbookSummary = {
  income: number;
  expense: number;
  net: number;
  transactions: number;
};

type Filters = {
  year: number;
  month: number;
  day: number;
};

export async function getCashbook(filters: Filters) {
  const { data, error } = await supabase
    .from("cashbook")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) throw error;

  const rows = (data ?? []) as CashbookEntry[];

  return rows.filter((entry) => {
    const dt = new Date(entry.created_at);
    if (filters.year && dt.getFullYear() !== filters.year) return false;
    if (filters.month && dt.getMonth() + 1 !== filters.month) return false;
    if (filters.day && dt.getDate() !== filters.day) return false;
    return true;
  });
}

export async function getCashbookSummary(filters: Filters) {
  const { data, error } = await supabase.rpc("get_cashbook_summary", {
    p_year: filters.year || 0,
    p_month: filters.month || 0,
    p_day: filters.day || 0,
  });

  if (error) throw error;
  return data as CashbookSummary;
}
