import { defineUserConfig } from "vuepress";
import theme from "./theme.js";
import viteBundler from "@vuepress/bundler-vite";

const isProd = process.env.NODE_ENV === "production";

// theme-hope 的 PWA 客户端在动态 import 后才监听 window load，
// 快网络下可能错过 load 事件导致 service worker 永不注册；在 head 中提前挂载监听。
const swRegisterScript = `if ("serviceWorker" in navigator) {
  window.addEventListener("load", function () {
    navigator.serviceWorker.register("/service-worker.js").catch(function () {});
  });
}`;

export default defineUserConfig({
  base: "/",

  port: 9898,
  lang: "zh-CN",
  title: "HFwas",
  description: "HFwas 的博客：云原生 DevOps 与 AI 智能体实践",

  head: [
      // meta
      // ["meta", { name: "robots", content: "all" }],
      ["meta", { name: "author", content: "HFwas" }],
      // ["meta", { "http-equiv": "Cache-Control", content: "no-cache, no-store, must-revalidate",},],
      // ["meta", { "http-equiv": "Pragma", content: "no-cache" }],
      // ["meta", { "http-equiv": "Expires", content: "0" }],
      // ['meta', {name: 'baidu-site-verification', content: 'codeva-Qr5UPSPuab'}],
      // ['meta', {name: '360-site-verification', content: 'bb63045cb42977fa44dba977f095a42f'}],
      // ['meta', {name: 'msvalidate.01', content: '8F660B701AFF402CFE968D8155346E6A'}],
      // ['meta', {name: "google-site-verification",content: "haDC5Fd6-XOF14hosBI6MvUXfI6ajLC68Dvct3IE3zU"}],
      // ['meta', {name: "shenma-site-verification",content: "a4e0e8bad88fecd4d32ea538856fcc98_1712766118"}],
      // ['meta', {name: "sogou_site_verification",content: "qckdOcBHvZ"}],
      ['meta', {name: "mobile-web-app-capable",content: "yes"}],
      ['meta', {name: "apple-mobile-web-app-capable",content: "yes"}],
      ...(isProd ? [['script', {}, swRegisterScript] as const] : []),
      // ['script', {}, `var _hmt = _hmt || [];
      //   (function() {
      //     var hm = document.createElement("script");
      //     hm.src = "https://hm.baidu.com/hm.js?8dc86dd1ce3336d553ac539d00ff3dcc";
      //     var s = document.getElementsByTagName("script")[0];
      //     s.parentNode.insertBefore(hm, s);
      //   })();`
      // ],
  ],
  theme,

  bundler: viteBundler(),

  // 和 PWA 一起启用
  shouldPrefetch: false,
});
