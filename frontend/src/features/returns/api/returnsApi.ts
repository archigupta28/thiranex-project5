import { supabase } from "../../../config/supabase";

/* -----------------------------
   Sales
------------------------------ */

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

export async function getSaleItems(id: number) {
  const { data, error } = await supabase.rpc("get_sale_items_for_return", {
    p_sale_id: id,
  });

  if (error) throw error;
  return data ?? [];
}

/* -----------------------------
   Customer Returns
------------------------------ */

export type CustomerReturnItemPayload = {
  sale_item_id: number;
  quantity: number;
};

export type CustomerReturn = {
  id: number;
  sale_id: number;
  customer_name: string | null;
  total: number;
  status: "REFUNDED" | "EXCHANGED";
  created_at: string;
};

export type ExchangeItem = {
  inventory_id: number;
  quantity: number;
  selling_price: number;
  total: number;
};

export type CustomerReturnPayload = {
  sale_id: number;
  items: {
    sale_item_id: number;
    inventory_id: number;
    quantity: number;
  }[];
  return_type: "REFUND" | "EXCHANGE";
  exchange_items?: ExchangeItem[];
  notes?: string;
};

export async function createCustomerReturn(payload: CustomerReturnPayload) {
  const { data, error } = await supabase.rpc("create_customer_return", {
    p_sale_id: payload.sale_id,
    p_items: payload.items,
    p_return_type: payload.return_type,
    p_exchange_items: payload.exchange_items ?? [],
    p_notes: payload.notes ?? null,
  });

  if (error) throw error;
  return data;
}

export async function getCustomerReturns() {
  const { data, error } = await supabase
    .from("customer_returns")
    .select("id, created_at, sale_id, customer_id, total, status, customers(name)")
    .order("id", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    customer_name: row.customers?.name ?? null,
  }));
}

export async function getCustomerReturn(id: number) {
  const { data: header, error: hErr } = await supabase
    .from("customer_returns")
    .select("*, customers(name)")
    .eq("id", id)
    .single();

  if (hErr) throw hErr;

  const { data: returnedItems, error: rErr } = await supabase
    .from("customer_return_items")
    .select("*, inventory(item_name, brand, size, color)")
    .eq("customer_return_id", id);

  if (rErr) throw rErr;

  const { data: exchangeItems, error: eErr } = await supabase
    .from("customer_return_exchange_items")
    .select("*, inventory(item_name, brand, size, color)")
    .eq("customer_return_id", id);

  if (eErr) throw eErr;

  return {
    ...header,
    customer_name: (header as any).customers?.name ?? null,
    returned_items: (returnedItems ?? []).map((ri: any) => ({
      ...ri,
      item_name: ri.inventory?.item_name ?? "",
      brand: ri.inventory?.brand ?? "",
      size: ri.inventory?.size ?? "",
      color: ri.inventory?.color ?? "",
    })),
    exchange_items: (exchangeItems ?? []).map((ei: any) => ({
      ...ei,
      item_name: ei.inventory?.item_name ?? "",
      brand: ei.inventory?.brand ?? "",
      size: ei.inventory?.size ?? "",
      color: ei.inventory?.color ?? "",
    })),
  };
}

/* -----------------------------
   Supplier Returns
------------------------------ */

export type SupplierReturnPayload = {
  purchase_id: number;
  items: {
    purchase_item_id: number;
    inventory_id: number;
    quantity: number;
  }[];
};

export async function createSupplierReturn(payload: SupplierReturnPayload) {
  const { data, error } = await supabase.rpc("create_supplier_return", {
    p_purchase_id: payload.purchase_id,
    p_items: payload.items,
  });

  if (error) throw error;
  return data;
}

export async function getSupplierReturns() {
  const { data, error } = await supabase
    .from("supplier_returns")
    .select("id, purchase_id, supplier_id, total, created_at, suppliers(name)")
    .order("id", { ascending: false });

  if (error) throw error;

  return (data ?? []).map((row: any) => ({
    ...row,
    supplier_name: row.suppliers?.name ?? null,
  }));
}

export async function getSupplierReturn(id: number) {
  const { data: header, error: hErr } = await supabase
    .from("supplier_returns")
    .select("*, suppliers(name)")
    .eq("id", id)
    .single();

  if (hErr) throw hErr;

  const { data: items, error: iErr } = await supabase
    .from("supplier_return_items")
    .select("*, inventory(item_name, brand, size, color)")
    .eq("supplier_return_id", id);

  if (iErr) throw iErr;

  return {
    ...header,
    supplier_name: (header as any).suppliers?.name ?? null,
    items: (items ?? []).map((it: any) => ({
      ...it,
      item_name: it.inventory?.item_name ?? "",
      brand: it.inventory?.brand ?? "",
      size: it.inventory?.size ?? "",
      color: it.inventory?.color ?? "",
    })),
  };
}
