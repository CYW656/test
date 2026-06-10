<script setup lang="ts">
import { computed, ref } from "vue";
import { useRoute, useRouter } from "vue-router";
import { DataAnalysis, House, List, MoonNight } from "@element-plus/icons-vue";
import { clearLoginUser, getLoginUser } from "../utils/auth";
import { applyTheme, getTheme, type ThemeName } from "../utils/theme";

const route = useRoute();
const router = useRouter();
const loginUser = getLoginUser();

const activeMenu = computed(() => route.path);
const pageTitle = computed(() => route.meta.title || "个人财务管理系统");
const theme = ref<ThemeName>(getTheme());
const breadcrumbs = computed(() => [
  { label: "首页", path: "/overview" },
  { label: String(route.meta.title || "概览总览"), path: route.path }
]);

function handleMenuSelect(index: string) {
  router.push(index);
}

function logout() {
  clearLoginUser();
  router.push("/login");
}

function toggleTheme() {
  theme.value = theme.value === "sky" ? "cream" : "sky";
  applyTheme(theme.value);
}
</script>

<template>
  <el-container class="main-layout">
    <el-aside width="238px" class="sidebar">
      <div class="brand-box">
        <div class="brand-dot" />
        <div>
          <div class="brand-title">Finance Pro</div>
          <div class="brand-sub">个人财务管理</div>
        </div>
      </div>
      <el-menu :default-active="activeMenu" class="nav-menu" @select="handleMenuSelect">
        <el-menu-item index="/overview">
          <el-icon><House /></el-icon>
          <span>概览总览</span>
        </el-menu-item>
        <el-menu-item index="/transactions">
          <el-icon><List /></el-icon>
          <span>交易记录</span>
        </el-menu-item>
        <el-menu-item index="/analytics">
          <el-icon><DataAnalysis /></el-icon>
          <span>分析报表</span>
        </el-menu-item>
      </el-menu>
    </el-aside>

    <el-container>
      <el-header class="topbar">
        <div>
          <h2 class="top-title">{{ pageTitle }}</h2>
          <el-breadcrumb separator="/" class="crumb">
            <el-breadcrumb-item v-for="item in breadcrumbs" :key="item.path">{{ item.label }}</el-breadcrumb-item>
          </el-breadcrumb>
        </div>
        <div class="top-actions">
          <el-button plain @click="toggleTheme">
            <el-icon><MoonNight /></el-icon>
            切换主题
          </el-button>
          <el-tag type="info" effect="plain">{{ loginUser?.displayName || "用户" }}</el-tag>
          <el-button type="danger" plain @click="logout">退出登录</el-button>
        </div>
      </el-header>
      <el-main class="main-content">
        <router-view />
      </el-main>
    </el-container>
  </el-container>
</template>

<style scoped>
.main-layout { min-height: 100vh; background: #f7f9fc; }
.sidebar { background: var(--panel-bg); border-right: 1px solid var(--border-color); padding: 14px; }
.brand-box { display: flex; align-items: center; gap: 10px; padding: 10px; margin-bottom: 8px; }
.brand-dot { width: 14px; height: 14px; border-radius: 50%; background: linear-gradient(135deg, #6ea8fe, #84fab0); }
.brand-title { font-size: 16px; font-weight: 700; color: #334155; }
.brand-sub { font-size: 12px; color: #64748b; }
.nav-menu { border-right: none; background: transparent; }
.topbar { height: 72px; background: var(--card-bg); border-bottom: 1px solid var(--border-color); display: flex; justify-content: space-between; align-items: center; }
.top-title { margin: 0; font-size: 20px; color: #334155; }
.crumb { margin-top: 6px; }
.top-actions { display: flex; align-items: center; gap: 10px; }
.main-content { padding: 18px; }
</style>
