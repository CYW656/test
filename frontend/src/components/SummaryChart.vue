<script setup lang="ts">
import { computed, onBeforeUnmount, onMounted, ref, watch } from "vue";
import * as echarts from "echarts";
import type { Summary } from "../types/finance";

const props = defineProps<{
  summary: Summary;
}>();

const chartEl = ref<HTMLDivElement | null>(null);
let chart: echarts.ECharts | null = null;

const option = computed<echarts.EChartsOption>(() => ({
  tooltip: {
    trigger: "item"
  },
  legend: {
    bottom: 0
  },
  series: [
    {
      type: "pie",
      radius: ["45%", "70%"],
      itemStyle: {
        borderRadius: 8,
        borderColor: "#fff",
        borderWidth: 2
      },
      data: [
        { value: props.summary.totalIncome, name: "总收入", itemStyle: { color: "#60a5fa" } },
        { value: props.summary.totalExpense, name: "总支出", itemStyle: { color: "#fb7185" } }
      ]
    }
  ]
}));

function renderChart() {
  if (!chartEl.value) return;
  if (!chart) {
    chart = echarts.init(chartEl.value);
  }
  chart.setOption(option.value);
}

onMounted(() => {
  renderChart();
  window.addEventListener("resize", renderChart);
});

watch(() => props.summary, renderChart, { deep: true });

onBeforeUnmount(() => {
  window.removeEventListener("resize", renderChart);
  chart?.dispose();
  chart = null;
});
</script>

<template>
  <div ref="chartEl" class="summary-chart" />
</template>

<style scoped>
.summary-chart {
  height: 260px;
}
</style>
