import { computed, ref } from "vue";
import { fetchSummary, fetchTransactions } from "../api/finance";
import type { Summary, TransactionRecord } from "../types/finance";

const loading = ref(false);
const transactions = ref<TransactionRecord[]>([]);
const summary = ref<Summary>({
  totalIncome: 0,
  totalExpense: 0,
  balance: 0
});

export function useFinance() {
  const latestTransactions = computed(() => transactions.value.slice(0, 5));

  const categoryExpenseList = computed(() => {
    const map = new Map<string, number>();
    transactions.value
      .filter((item) => item.type === "EXPENSE")
      .forEach((item) => {
        map.set(item.category, (map.get(item.category) || 0) + Number(item.amount));
      });
    return Array.from(map.entries())
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value)
      .slice(0, 6);
  });

  const monthlyStats = computed(() => {
    const monthMap = new Map<string, { income: number; expense: number }>();
    transactions.value.forEach((item) => {
      const month = item.transactionDate.slice(0, 7);
      const current = monthMap.get(month) || { income: 0, expense: 0 };
      if (item.type === "INCOME") {
        current.income += Number(item.amount);
      } else {
        current.expense += Number(item.amount);
      }
      monthMap.set(month, current);
    });
    return Array.from(monthMap.entries())
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([month, value]) => ({ month, ...value }));
  });

  async function loadFinanceData() {
    loading.value = true;
    try {
      const [txData, summaryData] = await Promise.all([fetchTransactions(), fetchSummary()]);
      transactions.value = txData;
      summary.value = summaryData;
    } finally {
      loading.value = false;
    }
  }

  return {
    loading,
    summary,
    transactions,
    latestTransactions,
    categoryExpenseList,
    monthlyStats,
    loadFinanceData
  };
}
