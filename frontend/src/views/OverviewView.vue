<script setup lang="ts">
import { onMounted } from "vue";
import SummaryChart from "../components/SummaryChart.vue";
import { useFinance } from "../composables/useFinance";

const { summary, latestTransactions, loadFinanceData } = useFinance();

onMounted(loadFinanceData);
</script>

<template>
  <div class="grid">
    <el-row :gutter="14" class="mb">
      <el-col :span="8">
        <el-card class="kpi-card"><div class="kpi-label">总收入</div><div class="kpi-income">¥ {{ summary.totalIncome.toFixed(2) }}</div></el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="kpi-card"><div class="kpi-label">总支出</div><div class="kpi-expense">¥ {{ summary.totalExpense.toFixed(2) }}</div></el-card>
      </el-col>
      <el-col :span="8">
        <el-card class="kpi-card"><div class="kpi-label">账户结余</div><div class="kpi-balance">¥ {{ summary.balance.toFixed(2) }}</div></el-card>
      </el-col>
    </el-row>
    <el-row :gutter="14">
      <el-col :span="10">
        <el-card>
          <template #header>收入支出占比</template>
          <SummaryChart :summary="summary" />
        </el-card>
      </el-col>
      <el-col :span="14">
        <el-card>
          <template #header>最新交易</template>
          <el-table :data="latestTransactions" stripe>
            <el-table-column prop="transactionDate" label="日期" width="120" />
            <el-table-column prop="category" label="分类" />
            <el-table-column label="类型" width="100">
              <template #default="{ row }">
                <el-tag :type="row.type === 'INCOME' ? 'success' : 'danger'">{{ row.type === "INCOME" ? "收入" : "支出" }}</el-tag>
              </template>
            </el-table-column>
            <el-table-column prop="amount" label="金额">
              <template #default="{ row }">¥ {{ Number(row.amount).toFixed(2) }}</template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<style scoped>
.mb { margin-bottom: 14px; }
.kpi-card { background: linear-gradient(180deg, #ffffff, #f7fbff); }
.kpi-label { color: #64748b; font-size: 13px; margin-bottom: 10px; }
.kpi-income, .kpi-expense, .kpi-balance { font-size: 28px; font-weight: 700; }
.kpi-income { color: #0ea5e9; }
.kpi-expense { color: #f43f5e; }
.kpi-balance { color: #6366f1; }
</style>
