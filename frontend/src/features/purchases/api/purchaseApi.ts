import { supabase } from "../../../config/supabase";

export type PurchaseItemPayload = {
  inventory_id: number;
  quantity: number;
  unit_cost: number;
  selling_price: number;
  total: number;
  isNewItem: boolean;
  initialStock: number;
};

export type PurchasePayload = {
  supplier_id: number | null;
  total: number;
  items: PurchaseItemPayload[];
};

export async function createPurchase(payload: PurchasePayload) {
  const { data, error } = await supabase.rpc("create_purchase", {
    p_supplier_id: payload.supplier_id ?? null,
    p_total: Number(payload.total ?? 0),
    p_items: payload.items ?? [],
  });

  if (error) throw error;
  return data;
}

export async function getPurchases() {
  const { data, error } = await supabase
    .from("purchases")
    .select("*, suppliers(name)")
    .order("id", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    supplier_name: row.suppliers?.name ?? null,
  }));
}

export async function getPurchaseItems(id: number) {
  const { data, error } = await supabase
    .from("purchase_items")
    .select("*, inventory(item_name, brand, size, color, selling_price)")
    .eq("purchase_id", id)
    .order("id", { ascending: true });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    item_name: row.inventory?.item_name ?? "",
    brand: row.inventory?.brand ?? "",
    size: row.inventory?.size ?? "",
    color: row.inventory?.color ?? "",
    selling_price: row.inventory?.selling_price ?? 0,
  }));
}

export async function deletePurchase(id: number) {
  const { error } = await supabase.rpc("delete_purchase", { p_purchase_id: id });
  if (error) throw error;
  return { id };
}

export async function getPurchase(id: number) {
  const { data, error } = await supabase
    .from("purchases")
    .select("*, suppliers(name)")
    .eq("id", id)
    .single();

  if (error) throw error;
  return {
    ...data,
    supplier_name: (data as any).suppliers?.name ?? null,
  };
}

export async function updatePurchase(id: number, payload: PurchasePayload) {
  const { data, error } = await supabase.rpc("update_purchase", {
    p_purchase_id: id,
    p_supplier_id: payload.supplier_id ?? null,
    p_total: Number(payload.total ?? 0),
    p_items: payload.items ?? [],
  });

  if (error) throw error;
  return data;
}
