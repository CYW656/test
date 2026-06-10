<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as echarts from "echarts";
import { useFinance } from "../composables/useFinance";

const { monthlyStats, categoryExpenseList, loadFinanceData } = useFinance();
const chartEl = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const topCategory = computed(() => categoryExpenseList.value[0]);

function renderChart() {
  if (!chartEl.value) return;
  if (!chart) chart = echarts.init(chartEl.value);
  chart.setOption({
    tooltip: { trigger: "axis" },
    legend: { top: 0 },
    grid: { left: 20, right: 20, bottom: 20, containLabel: true },
    xAxis: { type: "category", data: monthlyStats.value.map((item) => item.month) },
    yAxis: { type: "value" },
    series: [
      { name: "收入", type: "line", smooth: true, data: monthlyStats.value.map((item) => item.income), color: "#60a5fa" },
      { name: "支出", type: "line", smooth: true, data: monthlyStats.value.map((item) => item.expense), color: "#fb7185" }
    ]
  });
}

onMounted(async () => {
  await loadFinanceData();
  renderChart();
  window.addEventListener("resize", renderChart);
});

watch(monthlyStats, renderChart, { deep: true });

onBeforeUnmount(() => {
  window.removeEventListener("resize", renderChart);
  chart?.dispose();
  chart = null;
});
</script>

<template>
  <el-row :gutter="14">
    <el-col :span="16">
      <el-card>
        <template #header>月度收支趋势</template>
        <div ref="chartEl" class="trend-chart" />
      </el-card>
    </el-col>
    <el-col :span="8">
      <el-card class="mb">
        <template #header>最高支出分类</template>
        <div class="big">{{ topCategory?.name || "暂无数据" }}</div>
        <div class="amount">¥ {{ topCategory ? topCategory.value.toFixed(2) : "0.00" }}</div>
      </el-card>
      <el-card>
        <template #header>支出分类排行</template>
        <el-table :data="categoryExpenseList" size="small">
          <el-table-column prop="name" label="分类" />
          <el-table-column prop="value" label="金额">
            <template #default="{ row }">¥ {{ Number(row.value).toFixed(2) }}</template>
          </el-table-column>
        </el-table>
      </el-card>
    </el-col>
  </el-row>
</template>

<style scoped>
.trend-chart { height: 360px; }
.mb { margin-bottom: 14px; }
.big { font-size: 20px; font-weight: 700; color: #334155; }
.amount { margin-top: 8px; color: #f43f5e; font-weight: 600; }
</style>
