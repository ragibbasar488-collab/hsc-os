const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-Nvd7ysZk.js","assets/dist-DDUhNgTv.js"])))=>i.map(i=>d[i]);
import { r as registerPlugin } from "./dist-DDUhNgTv.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// node_modules/@capacitor/browser/dist/esm/index.js
var Browser = registerPlugin("Browser", { web: () => __vitePreload(() => import("./web-Nvd7ysZk.js").then((m) => new m.BrowserWeb()), __vite__mapDeps([0,1])) });
export { Browser };
