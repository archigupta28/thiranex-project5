import { supabase } from "../../../config/supabase";
import type { Inventory } from "../types/inventory";

export async function getInventory(search?: string) {
  let query = supabase
    .from("inventory")
    .select("*")
    .order("id", { ascending: false });

  if (search && search.trim()) {
    const q = search.trim();
    query = query.or(
      `item_name.ilike.%${q}%,brand.ilike.%${q}%,barcode.ilike.%${q}%,category.ilike.%${q}%`
    );
  }

  const { data, error } = await query;
  if (error) throw error;
  return data ?? [];
}

export async function createInventory(payload: Partial<Inventory>) {
  const { data, error } = await supabase
    .from("inventory")
    .insert({
      item_name: payload.item_name,
      category: payload.category ?? null,
      brand: payload.brand ?? null,
      size: payload.size ?? null,
      color: payload.color ?? null,
      purchase_price: Number(payload.purchase_price ?? 0),
      selling_price: Number(payload.selling_price ?? 0),
      stock: Number(payload.stock ?? 0),
      min_stock: Number(payload.min_stock ?? 0),
      barcode: payload.barcode?.trim() ? payload.barcode.trim() : null,
      status: payload.status ?? "ACTIVE",
    })
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateInventory(id: number, payload: Partial<Inventory>) {
  const { data, error } = await supabase
    .from("inventory")
    .update({
      item_name: payload.item_name,
      category: payload.category ?? null,
      brand: payload.brand ?? null,
      size: payload.size ?? null,
      color: payload.color ?? null,
      purchase_price: payload.purchase_price !== undefined ? Number(payload.purchase_price) : undefined,
      selling_price: payload.selling_price !== undefined ? Number(payload.selling_price) : undefined,
      stock: payload.stock !== undefined ? Number(payload.stock) : undefined,
      min_stock: payload.min_stock !== undefined ? Number(payload.min_stock) : undefined,
      barcode: payload.barcode !== undefined ? (payload.barcode?.trim() ? payload.barcode.trim() : null) : undefined,
      status: payload.status,
      updated_at: new Date().toISOString(),
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function updateStock(payload: { id: number; stock: number }) {
  const { data, error } = await supabase
    .from("inventory")
    .update({
      stock: Number(payload.stock),
      updated_at: new Date().toISOString(),
    })
    .eq("id", payload.id)
    .select()
    .single();

  if (error) throw error;
  return data;
}

export async function deleteInventory(id: number) {
  const { error } = await supabase.from("inventory").delete().eq("id", id);
  if (error) throw error;
  return { id };
}
