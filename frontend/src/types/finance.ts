export type TransactionType = "INCOME" | "EXPENSE";

export interface TransactionRecord {
  id: number;
  category: string;
  type: TransactionType;
  amount: number;
  transactionDate: string;
  note?: string;
  createdAt: string;
  updatedAt: string;
}

export interface TransactionPayload {
  category: string;
  type: TransactionType;
  amount: number;
  transactionDate: string;
  note?: string;
}

export interface Summary {
  totalIncome: number;
  totalExpense: number;
  balance: number;
}
