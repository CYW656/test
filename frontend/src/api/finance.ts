import axios from "axios";
import type { Summary, TransactionPayload, TransactionRecord } from "../types/finance";

const client = axios.create({
  baseURL: "/api",
  timeout: 10000
});

export async function fetchTransactions() {
  const { data } = await client.get<TransactionRecord[]>("/transactions");
  return data;
}

export async function fetchSummary() {
  const { data } = await client.get<Summary>("/transactions/summary");
  return data;
}

export async function createTransaction(payload: TransactionPayload) {
  const { data } = await client.post<TransactionRecord>("/transactions", payload);
  return data;
}

export async function updateTransaction(id: number, payload: TransactionPayload) {
  const { data } = await client.put<TransactionRecord>(`/transactions/${id}`, payload);
  return data;
}

export async function deleteTransaction(id: number) {
  await client.delete(`/transactions/${id}`);
}
