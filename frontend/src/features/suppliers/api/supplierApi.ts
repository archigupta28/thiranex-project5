import { supabase } from "../../../config/supabase";
import type { Supplier, SupplierPayload } from "../types/supplier";

export async function getSuppliers(): Promise<Supplier[]> {
  const { data, error } = await supabase
    .from("suppliers")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Supplier[];
}

export async function createSupplier(
  payload: SupplierPayload
): Promise<Supplier> {
  const { data, error } = await supabase
    .from("suppliers")
    .insert({
      name: payload.name,
      phone: payload.phone ?? null,
      address: payload.address ?? null,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Supplier;
}

export async function updateSupplier(
  id: number,
  payload: SupplierPayload
): Promise<Supplier> {
  const { data, error } = await supabase
    .from("suppliers")
    .update({
      name: payload.name,
      phone: payload.phone ?? null,
      address: payload.address ?? null,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Supplier;
}

export async function deleteSupplier(id: number): Promise<void> {
  const { error } = await supabase.from("suppliers").delete().eq("id", id);
  if (error) throw error;
}
