import { createRouter, createWebHistory } from "vue-router";
import LoginView from "../views/LoginView.vue";
import { isLoggedIn } from "../utils/auth";
import MainLayout from "../layout/MainLayout.vue";

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: "/login", name: "login", component: LoginView },
    {
      path: "/",
      component: MainLayout,
      children: [
        { path: "", redirect: "/overview" },
        { path: "overview", name: "overview", component: () => import("../views/OverviewView.vue"), meta: { title: "概览总览" } },
        { path: "transactions", name: "transactions", component: () => import("../views/TransactionsView.vue"), meta: { title: "交易记录" } },
        { path: "analytics", name: "analytics", component: () => import("../views/AnalyticsView.vue"), meta: { title: "分析报表" } }
      ]
    }
  ]
});

router.beforeEach((to, _from, next) => {
  if (to.path !== "/login" && !isLoggedIn()) {
    next("/login");
    return;
  }
  if (to.path === "/login" && isLoggedIn()) {
    next("/overview");
    return;
  }
  next();
});

export default router;
