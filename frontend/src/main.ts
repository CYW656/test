import { createApp } from "vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import App from "./App.vue";
import "./style.css";
import router from "./router";
import { applyTheme, getTheme } from "./utils/theme";

applyTheme(getTheme());
createApp(App).use(ElementPlus).use(router).mount("#app");
