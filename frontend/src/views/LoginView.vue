<script setup lang="ts">
import { reactive, ref } from "vue";
import { useRouter } from "vue-router";
import { ElMessage } from "element-plus";
import { login } from "../api/auth";
import { setLoginUser } from "../utils/auth";

const router = useRouter();
const loading = ref(false);
const form = reactive({
  username: "",
  password: ""
});

async function handleLogin() {
  if (!form.username || !form.password) {
    ElMessage.warning("请输入用户名和密码");
    return;
  }
  loading.value = true;
  try {
    const user = await login({ username: form.username, password: form.password });
    setLoginUser(user);
    ElMessage.success(`欢迎回来，${user.displayName}`);
    router.push("/overview");
  } catch {
    ElMessage.error("用户名或密码错误");
  } finally {
    loading.value = false;
  }
}
</script>

<template>
  <div class="login-page">
    <div class="login-wrap">
      <div class="hero-panel">
        <h1>Finance Pro</h1>
        <p>你的个人财务驾驶舱</p>
        <ul>
          <li>清晰查看收支与余额趋势</li>
          <li>多页面管理交易与统计分析</li>
          <li>轻量、快速、专注日常财务记录</li>
        </ul>
      </div>
      <el-card class="login-card">
        <h2>欢迎登录</h2>
        <p class="sub">请输入账号信息进入系统</p>
        <el-form label-position="top">
          <el-form-item label="用户名">
            <el-input v-model="form.username" placeholder="请输入用户名" />
          </el-form-item>
          <el-form-item label="密码">
            <el-input v-model="form.password" show-password type="password" placeholder="请输入密码" @keyup.enter="handleLogin" />
          </el-form-item>
          <el-button type="primary" :loading="loading" style="width: 100%" @click="handleLogin">登录</el-button>
        </el-form>
        <div class="tips">测试账号：admin / 123456</div>
      </el-card>
    </div>
  </div>
</template>

<style scoped>
.login-page {
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(140deg, #f5f9ff, #eef6ff 45%, #f8fbff);
}

.login-wrap {
  width: min(980px, 92vw);
  display: grid;
  grid-template-columns: 1.2fr 1fr;
  background: #ffffffd9;
  border: 1px solid #e7efff;
  border-radius: 16px;
  overflow: hidden;
  box-shadow: 0 14px 32px rgba(114, 148, 200, 0.15);
}

.hero-panel {
  background: radial-gradient(circle at 30% 20%, #dbeafe, #eff6ff 60%, #f8fbff);
  padding: 40px 34px;
}

.hero-panel h1 {
  margin: 0;
  color: #334155;
}

.hero-panel p {
  color: #64748b;
}

.hero-panel ul {
  margin: 24px 0 0;
  padding-left: 18px;
  color: #475569;
  line-height: 1.9;
}

.login-card {
  border-radius: 0;
  border: none;
  box-shadow: none;
  padding: 12px 10px;
}

h2 {
  margin: 0 0 8px;
}

.sub {
  margin: 0 0 16px;
  color: #6b7280;
}

.tips {
  margin-top: 12px;
  color: #64748b;
  font-size: 13px;
}

@media (max-width: 900px) {
  .login-wrap {
    grid-template-columns: 1fr;
  }

  .hero-panel {
    display: none;
  }
}
</style>
