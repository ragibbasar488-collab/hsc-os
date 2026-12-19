const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["assets/web-C69MQl-M.js","assets/dist-DDUhNgTv.js"])))=>i.map(i=>d[i]);
import { r as registerPlugin } from "./dist-DDUhNgTv.js";
import { t as __vitePreload } from "./preload-helper-BhofnfyO.js";
// node_modules/@capacitor/splash-screen/dist/esm/index.js
var SplashScreen = registerPlugin("SplashScreen", { web: () => __vitePreload(() => import("./web-C69MQl-M.js").then((m) => new m.SplashScreenWeb()), __vite__mapDeps([0,1])) });
export { SplashScreen };
