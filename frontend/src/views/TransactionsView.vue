<script setup lang="ts">
import { computed, onMounted, reactive, ref } from "vue";
import { ElMessage, ElMessageBox } from "element-plus";
import { createTransaction, deleteTransaction, updateTransaction } from "../api/finance";
import { useFinance } from "../composables/useFinance";
import type { TransactionPayload, TransactionRecord } from "../types/finance";

const { loading, transactions, loadFinanceData } = useFinance();
const dialogVisible = ref(false);
const isEdit = ref(false);
const editingId = ref<number | null>(null);

const form = reactive<TransactionPayload>({
  category: "",
  type: "EXPENSE",
  amount: 0,
  transactionDate: "",
  note: ""
});

const typeOptions = [
  { label: "全部", value: "ALL" },
  { label: "收入", value: "INCOME" },
  { label: "支出", value: "EXPENSE" }
];
const filters = reactive({
  keyword: "",
  type: "ALL",
  dateRange: [] as string[]
});
const page = ref(1);
const pageSize = ref(8);

const filteredTransactions = computed(() =>
  transactions.value.filter((item) => {
    const hitKeyword = !filters.keyword || item.category.includes(filters.keyword) || (item.note || "").includes(filters.keyword);
    const hitType = filters.type === "ALL" || item.type === filters.type;
    const hitDate =
      filters.dateRange.length !== 2 ||
      (item.transactionDate >= filters.dateRange[0] && item.transactionDate <= filters.dateRange[1]);
    return hitKeyword && hitType && hitDate;
  })
);
const pagedTransactions = computed(() => {
  const start = (page.value - 1) * pageSize.value;
  return filteredTransactions.value.slice(start, start + pageSize.value);
});

function openCreateDialog() {
  isEdit.value = false;
  editingId.value = null;
  form.category = "";
  form.type = "EXPENSE";
  form.amount = 0;
  form.transactionDate = "";
  form.note = "";
  dialogVisible.value = true;
}

function openEditDialog(row: TransactionRecord) {
  isEdit.value = true;
  editingId.value = row.id;
  form.category = row.category;
  form.type = row.type;
  form.amount = Number(row.amount);
  form.transactionDate = row.transactionDate;
  form.note = row.note || "";
  dialogVisible.value = true;
}

async function submit() {
  if (!form.category || !form.transactionDate || form.amount <= 0) {
    ElMessage.warning("请完整填写数据");
    return;
  }
  const payload = { ...form, amount: Number(form.amount) };
  if (isEdit.value && editingId.value !== null) {
    await updateTransaction(editingId.value, payload);
    ElMessage.success("更新成功");
  } else {
    await createTransaction(payload);
    ElMessage.success("新增成功");
  }
  dialogVisible.value = false;
  await loadFinanceData();
}

async function removeRecord(id: number) {
  await ElMessageBox.confirm("确认删除这条记录吗？", "提示", {
    confirmButtonText: "删除",
    cancelButtonText: "取消",
    type: "warning"
  });
  await deleteTransaction(id);
  ElMessage.success("删除成功");
  await loadFinanceData();
}

function resetFilters() {
  filters.keyword = "";
  filters.type = "ALL";
  filters.dateRange = [];
  page.value = 1;
}

onMounted(loadFinanceData);
</script>

<template>
  <el-card>
    <template #header>
      <div class="head">
        <span>全部交易记录</span>
        <el-button type="primary" @click="openCreateDialog">新增记录</el-button>
      </div>
    </template>
    <el-form inline class="filter-bar">
      <el-form-item>
        <el-input v-model="filters.keyword" clearable placeholder="搜索分类/备注" style="width: 220px" />
      </el-form-item>
      <el-form-item>
        <el-select v-model="filters.type" style="width: 130px">
          <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-date-picker
          v-model="filters.dateRange"
          type="daterange"
          value-format="YYYY-MM-DD"
          range-separator="至"
          start-placeholder="开始日期"
          end-placeholder="结束日期"
        />
      </el-form-item>
      <el-form-item>
        <el-button @click="resetFilters">重置</el-button>
      </el-form-item>
    </el-form>
    <el-table :data="pagedTransactions" stripe v-loading="loading">
      <el-table-column prop="transactionDate" label="日期" width="120" />
      <el-table-column prop="category" label="分类" />
      <el-table-column label="类型" width="100">
        <template #default="{ row }">
          <el-tag :type="row.type === 'INCOME' ? 'success' : 'danger'">{{ row.type === "INCOME" ? "收入" : "支出" }}</el-tag>
        </template>
      </el-table-column>
      <el-table-column prop="amount" label="金额" width="120">
        <template #default="{ row }">¥ {{ Number(row.amount).toFixed(2) }}</template>
      </el-table-column>
      <el-table-column prop="note" label="备注" />
      <el-table-column label="操作" width="170">
        <template #default="{ row }">
          <el-button size="small" @click="openEditDialog(row)">编辑</el-button>
          <el-button size="small" type="danger" @click="removeRecord(row.id)">删除</el-button>
        </template>
      </el-table-column>
    </el-table>
    <div class="pager">
      <el-pagination
        v-model:current-page="page"
        v-model:page-size="pageSize"
        :page-sizes="[8, 12, 20]"
        layout="total, sizes, prev, pager, next"
        :total="filteredTransactions.length"
      />
    </div>
  </el-card>

  <el-dialog v-model="dialogVisible" :title="isEdit ? '编辑记录' : '新增记录'" width="520px">
    <el-form :model="form" label-width="90px">
      <el-form-item label="分类"><el-input v-model="form.category" /></el-form-item>
      <el-form-item label="类型">
        <el-select v-model="form.type" style="width: 100%">
          <el-option v-for="item in typeOptions" :key="item.value" :label="item.label" :value="item.value" />
        </el-select>
      </el-form-item>
      <el-form-item label="金额"><el-input-number v-model="form.amount" :precision="2" :min="0.01" style="width: 100%" /></el-form-item>
      <el-form-item label="日期"><el-date-picker v-model="form.transactionDate" type="date" value-format="YYYY-MM-DD" style="width: 100%" /></el-form-item>
      <el-form-item label="备注"><el-input v-model="form.note" type="textarea" :rows="2" /></el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">保存</el-button>
    </template>
  </el-dialog>
</template>

<style scoped>
.head { display: flex; align-items: center; justify-content: space-between; }
.filter-bar { margin-bottom: 8px; }
.pager { display: flex; justify-content: flex-end; margin-top: 12px; }
</style>
