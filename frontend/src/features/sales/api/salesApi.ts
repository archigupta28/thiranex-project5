import { supabase } from "../../../config/supabase";

export async function createSale(payload: any) {
  const { data, error } = await supabase.rpc("create_sale", {
    p_customer_id: payload.customer_id ?? null,
    p_subtotal: Number(payload.subtotal ?? 0),
    p_discount: Number(payload.discount ?? 0),
    p_tax: Number(payload.tax ?? 0),
    p_grand_total: Number(payload.grand_total ?? 0),
    p_payment_method: payload.payment_method ?? "CASH",
    p_payment_status: payload.payment_status ?? "PAID",
    p_items: payload.items ?? [],
  });

  if (error) throw error;
  return data;
}

export async function getSales() {
  const { data, error } = await supabase
    .from("sales")
    .select("*, customers(name)")
    .order("id", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    customer_name: row.customers?.name ?? null,
  }));
}

export async function getSale(id: number) {
  const { data, error } = await supabase
    .from("sales")
    .select("*, customers(name)")
    .eq("id", id)
    .single();

  if (error) throw error;
  return {
    ...data,
    customer_name: (data as any).customers?.name ?? null,
  };
}

export async function updateSale(id: number, data: any) {
  const { data: res, error } = await supabase.rpc("update_sale", {
    p_sale_id: id,
    p_customer_id: data.customer_id ?? null,
    p_subtotal: Number(data.subtotal ?? 0),
    p_discount: Number(data.discount ?? 0),
    p_tax: Number(data.tax ?? 0),
    p_grand_total: Number(data.grand_total ?? 0),
    p_payment_method: data.payment_method ?? "CASH",
    p_payment_status: data.payment_status ?? "PAID",
    p_items: data.items ?? [],
  });

  if (error) throw error;
  return res;
}

export async function getSaleItems(id: number) {
  const { data, error } = await supabase
    .from("sale_items")
    .select("*, inventory(item_name, brand, size, color, stock)")
    .eq("sale_id", id)
    .order("id", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    item_name: row.inventory?.item_name ?? "",
    brand: row.inventory?.brand ?? "",
    size: row.inventory?.size ?? "",
    color: row.inventory?.color ?? "",
    stock: row.inventory?.stock ?? 0,
  }));
}

export async function deleteSale(id: number) {
  const { error } = await supabase.rpc("delete_sale", { p_sale_id: id });
  if (error) throw error;
  return { id };
}
