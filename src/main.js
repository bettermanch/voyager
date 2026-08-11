import { createApp } from "vue";

import App from "./App.vue";
import ElementPlus from "element-plus";
import "element-plus/dist/index.css";
import * as ElementPlusIconsVue from "@element-plus/icons-vue";
import component from "element-plus/es/components/tree-select/src/tree-select-option.mjs";

const app = createApp(App);
app.use(ElementPlus);
for (const key in ElementPlusIconsVue) {
  app.component(key, ElementPlusIconsVue[key]);
}
app.mount("#app");
