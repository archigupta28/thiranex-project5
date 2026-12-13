import { supabase } from "../../../config/supabase";
import type { Customer, CustomerPayload } from "../types/customer";

export async function getCustomers(): Promise<Customer[]> {
  const { data, error } = await supabase
    .from("customers")
    .select("*")
    .order("id", { ascending: false });

  if (error) throw error;
  return (data ?? []) as Customer[];
}

export async function createCustomer(
  payload: CustomerPayload
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .insert({
      name: payload.name,
      phone: payload.phone ?? null,
    })
    .select()
    .single();

  if (error) throw error;
  return data as Customer;
}

export async function updateCustomer(
  id: number,
  payload: CustomerPayload
): Promise<Customer> {
  const { data, error } = await supabase
    .from("customers")
    .update({
      name: payload.name,
      phone: payload.phone ?? null,
    })
    .eq("id", id)
    .select()
    .single();

  if (error) throw error;
  return data as Customer;
}

export async function deleteCustomer(id: number): Promise<void> {
  const { error } = await supabase.from("customers").delete().eq("id", id);
  if (error) throw error;
}
