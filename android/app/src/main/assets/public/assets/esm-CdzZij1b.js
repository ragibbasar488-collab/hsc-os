const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-B-a4NTyM.js","assets/dist-DDUhNgTv.js"])))=>i.map(i=>d[i]);
import { r as registerPlugin } from "./dist-DDUhNgTv.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// node_modules/@capacitor/app/dist/esm/index.js
var App = registerPlugin("App", { web: () => __vitePreload(() => import("./web-B-a4NTyM.js").then((m) => new m.AppWeb()), __vite__mapDeps([0,1])) });
export { App };
