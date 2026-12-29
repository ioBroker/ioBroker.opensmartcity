const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./assets/OpenSmartCityMap-B0T_r_74.css"])))=>i.map(i=>d[i]);
import { n as e, r as t, t as n, __tla as __tla_0 } from "./assets/mf-runtime-DN5wfpHw.js";
let V, ne, B;
let __tla = Promise.all([
  (() => {
    try {
      return __tla_0;
    } catch {
    }
  })()
]).then(async () => {
  var _a, _b;
  var r = /* @__PURE__ */ new Map();
  function i(e2, t2) {
    let n2 = r.get(e2);
    return n2 || (n2 = Promise.resolve().then(t2).catch((t3) => {
      throw r.delete(e2), t3;
    }), r.set(e2, n2)), n2;
  }
  var a = {
    "./OpenSmartCityMap": async () => {
      await Promise.all([]);
      let e2 = await i(`./OpenSmartCityMap`, () => t(() => import("./assets/OpenSmartCityMap-C5Jyd-3T.js").then(async (m2) => {
        await m2.__tla;
        return m2;
      }), __vite__mapDeps([0]), import.meta.url)), n2 = e2 && e2.__mf_remote_dependency_pending;
      n2 && typeof n2.then == `function` && await n2;
      let r2 = {};
      return Object.assign(r2, e2), Object.defineProperty(r2, "__esModule", {
        value: true,
        enumerable: false
      }), r2;
    },
    "./translations": async () => {
      await Promise.all([]);
      let e2 = await i(`./translations`, () => t(() => import("./assets/translations-C9tAEXDh.js").then(async (m2) => {
        await m2.__tla;
        return m2;
      }), [], import.meta.url)), n2 = e2 && e2.__mf_remote_dependency_pending;
      n2 && typeof n2.then == `function` && await n2;
      let r2 = {};
      return Object.assign(r2, e2), Object.defineProperty(r2, "__esModule", {
        value: true,
        enumerable: false
      }), r2;
    }
  }, o = (e2) => {
    let t2 = e2;
    for (let e3 = 0; e3 < 5; e3++) {
      let e4 = t2 == null ? void 0 : t2.default;
      if (!e4 || typeof e4 != `object` || Object.keys(e4).length === 0) break;
      let n2 = Object.getPrototypeOf(e4);
      if (n2 !== null && n2 !== Object.prototype) break;
      let r2 = Object.keys(t2).filter((e5) => e5 !== "default").map((e5) => t2[e5]);
      if (r2.length > 0 && r2.some((e5) => e5 !== void 0)) break;
      t2 = e4;
    }
    return t2;
  }, s = (e2, t2, n2, r2) => {
    var _a2, _b2, _c, _d;
    let i2 = (_a2 = globalThis.__mf_module_cache__) == null ? void 0 : _a2.share, a2 = t2.map((e3) => i2 == null ? void 0 : i2[e3]).find((e3) => e3 !== void 0), o2 = (e3) => {
      let t3 = String(e3 || ``).split(/[^0-9]+/).map(Number), r3 = String(n2 || ``).split(/[^0-9]+/).map(Number);
      for (let e4 = 0; e4 < Math.max(t3.length, r3.length); e4++) {
        if ((t3[e4] || 0) < (r3[e4] || 0)) return true;
        if ((t3[e4] || 0) > (r3[e4] || 0)) return false;
      }
      return false;
    };
    if (!o2((a2 == null ? void 0 : a2.version) ?? ((_b2 = a2 == null ? void 0 : a2.default) == null ? void 0 : _b2.version))) for (let t3 of e2) {
      let e3 = i2 == null ? void 0 : i2[t3];
      if (e3 === void 0) continue;
      let n3 = (e3 == null ? void 0 : e3.version) ?? ((_c = e3 == null ? void 0 : e3.default) == null ? void 0 : _c.version);
      if (!(n3 !== void 0 && o2(n3)) && (!r2 || typeof (e3 == null ? void 0 : e3[r2]) == `function` || typeof ((_d = e3 == null ? void 0 : e3.default) == null ? void 0 : _d[r2]) == `function`)) {
        let n4 = typeof (e3 == null ? void 0 : e3[r2]) == `function` ? e3 : e3 == null ? void 0 : e3.default, i3 = n4 == null ? void 0 : n4.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        if (!r2 || t3.endsWith(`/client`) || !i3) return e3;
        let a3 = {};
        for (let e4 of [
          `createRoot`,
          `hydrateRoot`
        ]) a3[e4] = (...t4) => {
          i3.usingClientEntryPoint = true;
          try {
            return n4[e4](...t4);
          } finally {
            i3.usingClientEntryPoint = false;
          }
        };
        return {
          ...a3,
          default: a3
        };
      }
    }
  }, c = {
    react: async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react__prebuild__-BM8VLbgf.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "react/jsx-dev-runtime": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_1_jsx_mf_2_dev_mf_2_runtime__prebuild__-C4yCCFOJ.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "react/jsx-runtime": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_1_jsx_mf_2_runtime__prebuild__-D_bmv4eo.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "react-dom": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_2_dom__prebuild__-CQ1-yLpp.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "react-dom/client": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_2_dom_mf_1_client__prebuild__-5V_nbYMs.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "@emotion/react": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_emotion_mf_1_react__prebuild__-igRyi0WR.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "@mui/material": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_mui_mf_1_material__prebuild__-iS9OAFW3.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url),
    "@mui/private-theming": async () => await t(() => import("./assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_mui_mf_1_private_mf_2_theming__prebuild__-Dp7IXrfP.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }), [], import.meta.url)
  }, l = {
    react: {
      name: `react`,
      version: `19.3.1`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l.react;
        return e2.lib ? e2.lib : (e2.loading || (e2.loading = (async () => {
          try {
            let { react: t2 } = c, n2 = o({
              ...await t2()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })()), e2.loading);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "react/jsx-dev-runtime": {
      name: `react/jsx-dev-runtime`,
      version: `19.3.1`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: false,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`react/jsx-dev-runtime`];
        if (e2.lib) return e2.lib;
        if (e2.loading) return e2.loading;
        let t2 = s([
          `default:react/jsx-dev-runtime`,
          `react/jsx-dev-runtime`
        ], [
          `default:react`,
          `react`
        ], `19.3.1`, void 0);
        return t2 === void 0 ? (e2.loading = (async () => {
          try {
            let { "react/jsx-dev-runtime": t3 } = c, n2 = o({
              ...await t3()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })(), e2.loading) : (e2.lib = function() {
          return t2;
        }, e2.loaded = true, e2.lib);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "react/jsx-runtime": {
      name: `react/jsx-runtime`,
      version: `19.3.1`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`react/jsx-runtime`];
        if (e2.lib) return e2.lib;
        if (e2.loading) return e2.loading;
        let t2 = s([
          `default:react/jsx-runtime`,
          `react/jsx-runtime`
        ], [
          `default:react`,
          `react`
        ], `19.3.1`, void 0);
        return t2 === void 0 ? (e2.loading = (async () => {
          try {
            let { "react/jsx-runtime": t3 } = c, n2 = o({
              ...await t3()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })(), e2.loading) : (e2.lib = function() {
          return t2;
        }, e2.loaded = true, e2.lib);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "react-dom": {
      name: `react-dom`,
      version: `19.3.1`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`react-dom`];
        return e2.lib ? e2.lib : (e2.loading || (e2.loading = (async () => {
          try {
            let { "react-dom": t2 } = c, n2 = o({
              ...await t2()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })()), e2.loading);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "react-dom/client": {
      name: `react-dom/client`,
      version: `19.3.1`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: false,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`react-dom/client`];
        if (e2.lib) return e2.lib;
        if (e2.loading) return e2.loading;
        let t2 = s([
          `default:react-dom/client`,
          `react-dom/client`,
          `default:react-dom`,
          `react-dom`
        ], [
          `default:react`,
          `react`
        ], `19.3.1`, `createRoot`);
        return t2 === void 0 ? (e2.loading = (async () => {
          try {
            let { "react-dom/client": t3 } = c, n2 = o({
              ...await t3()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })(), e2.loading) : (e2.lib = function() {
          return t2;
        }, e2.loaded = true, e2.lib);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "@emotion/react": {
      name: `@emotion/react`,
      version: `11.14.0`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`@emotion/react`];
        return e2.lib ? e2.lib : (e2.loading || (e2.loading = (async () => {
          try {
            let { "@emotion/react": t2 } = c, n2 = o({
              ...await t2()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })()), e2.loading);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "@mui/material": {
      name: `@mui/material`,
      version: `9.6.0`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`@mui/material`];
        return e2.lib ? e2.lib : (e2.loading || (e2.loading = (async () => {
          try {
            let { "@mui/material": t2 } = c, n2 = o({
              ...await t2()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })()), e2.loading);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    },
    "@mui/private-theming": {
      name: `@mui/private-theming`,
      version: `9.6.0`,
      scope: [
        `default`
      ],
      loaded: false,
      materialize: true,
      eager: false,
      from: `opensmartcity`,
      canLiveRebind: true,
      get() {
        let e2 = l[`@mui/private-theming`];
        return e2.lib ? e2.lib : (e2.loading || (e2.loading = (async () => {
          try {
            let { "@mui/private-theming": t2 } = c, n2 = o({
              ...await t2()
            });
            return n2.__esModule !== true && Object.defineProperty(n2, "__esModule", {
              value: true,
              enumerable: false
            }), e2.lib = function() {
              return n2;
            }, e2.loaded = true, e2.lib;
          } finally {
            e2.loading = void 0;
          }
        })()), e2.loading);
      },
      shareConfig: {
        singleton: true,
        requiredVersion: `*`,
        strictVersion: false,
        eager: false
      }
    }
  }, u = [], d = [
    [
      `react`
    ],
    [
      `react/jsx-dev-runtime`,
      `react/jsx-runtime`,
      `react-dom`,
      `@emotion/react`,
      `@mui/private-theming`
    ],
    [
      `react-dom/client`,
      `@mui/material`
    ]
  ];
  typeof __VUE_HMR_RUNTIME__ > `u` && (globalThis.__VUE_HMR_RUNTIME__ = {
    createRecord() {
    },
    rerender() {
    },
    reload() {
    }
  });
  var f = import.meta.url, p = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__117702238474989__mf_v__runtimeInit__mf_v__.js__`, m = globalThis[p];
  if (!m) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    m = globalThis[p] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var h = m.initResolve, { initReject: g } = m, _ = (e2) => {
    throw g(e2), e2;
  }, v = `__mf_module_cache__`;
  globalThis[v] || (globalThis[v] = {
    share: {},
    remote: {}
  }), (_a = globalThis[v]).share || (_a.share = {}), (_b = globalThis[v]).remote || (_b.remote = {});
  var y = globalThis[v];
  for (let e2 of Object.keys(y.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    y.share[t2] === void 0 && (y.share[t2] = y.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    y.share[t2] === void 0 && (y.share[t2] = y.share[e2]);
  }
  var b = {
    "@emotion/react": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_emotion_mf_1_react__prebuild__-igRyi0WR.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js`,
      `assets/emotion-use-insertion-effect-with-fallbacks.browser.esm-r6rTRFBn.js`
    ],
    "@mui/material": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_mui_mf_1_material__prebuild__-iS9OAFW3.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js`,
      `assets/emotion-use-insertion-effect-with-fallbacks.browser.esm-r6rTRFBn.js`
    ],
    "@mui/private-theming": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild___mf_0_mui_mf_1_private_mf_2_theming__prebuild__-Dp7IXrfP.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js`
    ],
    react: [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react__prebuild__-BM8VLbgf.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/react.production-C3KWEWEP.js`
    ],
    "react-dom": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_2_dom__prebuild__-CQ1-yLpp.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/react-dom-XEzxvlUI.js`,
      `assets/react.production-C3KWEWEP.js`
    ],
    "react-dom/client": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_2_dom_mf_1_client__prebuild__-5V_nbYMs.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/react-dom-XEzxvlUI.js`,
      `assets/react.production-C3KWEWEP.js`
    ],
    "react/jsx-runtime": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_1_jsx_mf_2_runtime__prebuild__-D_bmv4eo.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`
    ],
    "react/jsx-dev-runtime": [
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__prebuild__react_mf_1_jsx_mf_2_dev_mf_2_runtime__prebuild__-C4yCCFOJ.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`
    ]
  }, x = {
    "./OpenSmartCityMap": [
      `assets/OpenSmartCityMap-C5Jyd-3T.js`,
      `assets/rolldown-runtime-BLXQ4ufn.js`,
      `assets/_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js`
    ],
    "./translations": [
      `assets/translations-C9tAEXDh.js`
    ]
  }, S = (e2) => {
    if (typeof document > `u`) return;
    let t2 = y.preloads || (y.preloads = /* @__PURE__ */ new Set());
    for (let n2 of e2) {
      let e3 = new URL(n2, f).href;
      if (t2.has(e3)) continue;
      t2.add(e3);
      let r2 = document.createElement(`link`);
      r2.rel = `modulepreload`, r2.crossOrigin = ``, r2.href = e3, document.head.appendChild(r2);
    }
  }, C = {}, w = Array.isArray(`default`) ? `default` : [
    `default`
  ], T = `default`, E = `opensmartcity`, D = [
    [
      `react`
    ],
    [
      `react/jsx-dev-runtime`,
      `react/jsx-runtime`,
      `react-dom`,
      `@emotion/react`,
      `@mui/private-theming`
    ],
    [
      `react-dom/client`,
      `@mui/material`
    ]
  ], O, k = /* @__PURE__ */ Symbol(`mf.originalSharedProvider`), ee = {
    emit: (e2) => e2
  }, A = (e2, t2) => {
    if (t2 !== `version-first`) return e2;
    let n2 = {};
    for (let [t3, r2] of Object.entries(e2)) n2[t3] = Object.assign({}, r2, {
      [k]: r2
    });
    return n2;
  }, j = (e2, t2) => {
    if (!t2) return;
    let n2 = Object.entries(e2 || {}), r2 = n2.find(([, e3]) => e3 === t2);
    if (r2) return {
      version: r2[0],
      provider: t2,
      registered: true
    };
    if (typeof t2.version == `string` && t2.version) return {
      version: t2.version,
      provider: t2,
      registered: false
    };
    let i2 = n2.filter(([, e3]) => e3 === t2 || !!(t2.from && (e3 == null ? void 0 : e3.from) === t2.from));
    if (i2.length === 1) return {
      version: i2[0][0],
      provider: t2,
      registered: false
    };
  }, M = (t2, n2, r2, i2) => {
    var _a2;
    if (!t2 || !r2) return;
    let a2 = Object.fromEntries(Object.entries(t2).filter(([, e2]) => {
      var _a3;
      return ((_a3 = e2 == null ? void 0 : e2.shareConfig) == null ? void 0 : _a3.import) !== false;
    }));
    if (Object.keys(a2).length === 0) return;
    let o2 = Array.isArray(r2.scope) ? r2.scope : [
      r2.scope || `default`
    ], s2 = A(a2, i2), c2 = {};
    for (let e2 of o2) c2[e2 || `default`] = {
      [n2]: s2
    };
    let l2 = (_a2 = e.getRegisteredShare(c2, n2, {
      ...r2,
      scope: o2,
      strategy: i2
    }, ee)) == null ? void 0 : _a2.shared;
    return (l2 == null ? void 0 : l2[k]) || l2;
  }, N = (e2, t2, n2, r2) => {
    var _a2;
    let i2 = (e3) => P(e3, n2), a2 = Object.fromEntries(Object.entries(e2 || {}).filter(([, e3]) => {
      var _a3;
      return !i2(e3) && ((_a3 = e3 == null ? void 0 : e3.shareConfig) == null ? void 0 : _a3.import) !== false;
    }));
    (n2 == null ? void 0 : n2.version) && ((_a2 = n2.shareConfig) == null ? void 0 : _a2.import) !== false && (a2[n2.version] || (a2[n2.version] = n2));
    let o2 = M(a2, t2, n2, r2);
    return i2(o2) ? void 0 : o2;
  }, P = (e2, t2) => e2 === t2 || !!((t2 == null ? void 0 : t2.from) && (e2 == null ? void 0 : e2.from) === t2.from), F = (e2, t2, n2, r2, i2, a2, o2, s2, c2) => {
    var _a2, _b2, _c;
    if (c2 !== `version-first` || !s2) return;
    let l2 = (_b2 = (_a2 = t2 == null ? void 0 : t2.options) == null ? void 0 : _a2.shared) == null ? void 0 : _b2[i2], u2 = Array.isArray(l2) ? l2.find((e3) => (e3 == null ? void 0 : e3.version) === a2) : void 0, d2 = ((s2 == null ? void 0 : s2.from) === ((_c = t2 == null ? void 0 : t2.options) == null ? void 0 : _c.name) ? s2 : void 0) || (P(u2, s2) ? u2 : t2 ? void 0 : s2);
    if (!d2) return;
    let f2 = e2.some((e3) => {
      var _a3, _b3;
      return e3 !== t2 && ((_a3 = e3 == null ? void 0 : e3.options) == null ? void 0 : _a3.name) === (o2 == null ? void 0 : o2.from) && ((_b3 = e3 == null ? void 0 : e3.shareScopeMap) == null ? void 0 : _b3[r2]) === n2;
    });
    if (!f2 || !(o2 == null ? void 0 : o2.loaded) && typeof (o2 == null ? void 0 : o2.lib) != `function`) return f2 ? d2 : void 0;
  }, te = (e2, t2, n2, r2, i2, a2, o2, s2, c2) => {
    let l2 = a2.registered ? F(e2, t2, n2, r2, i2, a2.version, a2.provider, s2, c2) : void 0, u2 = l2 || o2;
    if (u2 && (!a2.registered || P(u2, s2))) return {
      provider: u2,
      scopeRootProvider: l2
    };
  };
  ne = async function() {
    return {
      usedShared: l,
      usedRemotes: u,
      shareBatches: d
    };
  };
  async function I() {
    return a;
  }
  var L = 0, R = Promise.resolve(), z = () => {
  };
  B = async function(e2 = {}, t2 = [], r2 = {}) {
    var _a2, _b2, _c, _d, _e, _f, _g, _h, _i, _j, _k, _l;
    L++ === 0 && (R = new Promise((e3) => z = e3));
    let i2 = [];
    try {
      let K = function(e3) {
        if (typeof (e3 == null ? void 0 : e3.get) != `function`) return false;
        let t3 = Function.prototype.toString.call(e3.get);
        return t3.includes(`__webpack_require__`) || /\.\s*e\s*\([^)]*\)\s*\.then\s*\(/.test(t3);
      };
      let H = function(e3, t3, n2, r4) {
        let i3 = (Array.isArray(r4) ? r4[0] : r4) || `default`, a3 = t3 || !n2 ? e3 : e3 + `@` + n2, o3 = {
          canonical: i3 + `:` + a3
        };
        return i3 === "default" && (o3.aliases = [
          a3
        ]), o3;
      }, U = (e3, t3) => {
        let n2 = e3[t3.canonical];
        if (n2 !== void 0) return n2;
        let r4 = t3.aliases || [];
        for (let n3 of r4) {
          if (!Object.prototype.hasOwnProperty.call(e3, n3)) continue;
          let r5 = e3[n3];
          if (r5 !== void 0) return e3[t3.canonical] = r5, r5;
        }
      }, ae = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-listeners`), J = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-owners`), d2 = (e3) => {
        let t3 = e3[J];
        return t3 === void 0 && (t3 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e3, J, {
          value: t3,
          enumerable: false,
          configurable: false,
          writable: false
        })), t3;
      }, f2 = (e3, t3) => {
        var _a3;
        return (_a3 = e3[J]) == null ? void 0 : _a3[t3.canonical];
      }, p2 = (e3) => {
        let t3 = [
          e3,
          e3 == null ? void 0 : e3.default
        ];
        for (let e4 of t3) if (e4 && typeof e4 == `object`) {
          for (let t4 of [
            `__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`,
            `__TEST_INTERNALS`,
            `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`
          ]) {
            let n2 = e4[t4];
            if (n2 && typeof n2 == `object`) return {
              internals: n2
            };
          }
          if (typeof e4.useState == `function`) return {
            hook: e4.useState
          };
        }
      }, g2 = (e3, t3) => {
        if (e3 === t3) return true;
        let n2 = p2(e3), r4 = p2(t3);
        if (!n2 || !r4) return false;
        let i3 = n2.internals, a3 = r4.internals;
        return i3 !== void 0 || a3 !== void 0 ? i3 !== void 0 && i3 === a3 : typeof n2.hook == `function` && n2.hook === r4.hook;
      }, v2 = (e3, t3, n2, r4) => {
        var _a3;
        let i3 = U(e3, t3);
        if (i3 !== void 0 && g2(i3, n2)) return n2;
        e3[t3.canonical] = n2;
        let a3 = t3.aliases || [];
        for (let t4 of a3) Object.defineProperty(e3, t4, {
          value: n2,
          enumerable: true,
          configurable: true,
          writable: true
        });
        let o3 = e3[J];
        r4 === void 0 ? o3 && delete o3[t3.canonical] : d2(e3)[t3.canonical] = r4;
        let s3 = (_a3 = e3[ae]) == null ? void 0 : _a3[t3.canonical];
        if (s3) for (let e4 of s3) e4(n2);
        return n2;
      }, x2 = /* @__PURE__ */ Symbol.for(`module-federation.tree-shaking-shared-cache`), k2 = (e3) => {
        let t3 = e3[x2];
        return t3 === void 0 && (t3 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e3, x2, {
          value: t3,
          enumerable: false,
          configurable: false,
          writable: false
        })), t3;
      }, ee2 = (e3, t3, n2, r4) => {
        var _a3;
        if (!Array.isArray(n2)) return r4;
        let i3 = [
          ...new Set(n2)
        ].sort(), a3 = k2(e3), o3 = a3[_a3 = t3.canonical] || (a3[_a3] = []), s3 = o3.find((e4) => e4.providedExports.length === i3.length && e4.providedExports.every((e5, t4) => e5 === i3[t4]));
        return s3 ? s3.value = r4 : o3.push({
          providedExports: i3,
          value: r4
        }), r4;
      }, A2 = /* @__PURE__ */ Symbol.for(`module-federation.tree-shaking-shared-selection-cache`), F2 = (e3) => {
        let t3 = e3[A2];
        return t3 === void 0 && (t3 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e3, A2, {
          value: t3,
          enumerable: false,
          configurable: false,
          writable: false
        })), t3;
      }, I2 = (e3, t3, n2) => {
        var _a3, _b3;
        let r4 = U(e3, t3);
        return r4 === void 0 ? (_b3 = (_a3 = e3[A2]) == null ? void 0 : _a3[t3.canonical]) == null ? void 0 : _b3[n2] : r4;
      }, L2 = (e3, t3, n2, r4) => {
        var _a3;
        let i3 = F2(e3), a3 = i3[_a3 = t3.canonical] || (i3[_a3] = /* @__PURE__ */ Object.create(null));
        return a3[n2] = r4, r4;
      }, R2 = ((_a2 = globalThis.__FEDERATION__) == null ? void 0 : _a2.__INSTANCES__) || [], z2 = (_b2 = t2.find((e3) => e3 == null ? void 0 : e3.from)) == null ? void 0 : _b2.from, B2 = R2.find((t3) => {
        var _a3, _b3;
        return ((_a3 = t3 == null ? void 0 : t3.options) == null ? void 0 : _a3.name) === z2 && ((_b3 = t3 == null ? void 0 : t3.shareScopeMap) == null ? void 0 : _b3.default) === e2;
      }) || R2.find((t3) => {
        var _a3, _b3;
        return ((_a3 = t3 == null ? void 0 : t3.options) == null ? void 0 : _a3.name) !== E && ((_b3 = t3 == null ? void 0 : t3.shareScopeMap) == null ? void 0 : _b3.default) === e2;
      }), V2 = /* @__PURE__ */ Object.create(null), re = (e3) => {
        let t3 = /* @__PURE__ */ Object.create(null);
        for (let [n2, r4] of Object.entries(e3 || {})) t3[n2] = Object.assign(/* @__PURE__ */ Object.create(null), r4);
        return t3;
      }, ie = (e3, t3) => {
        var _a3, _b3;
        for (let [n2, r4] of Object.entries(((_a3 = Y.shareScopeMap) == null ? void 0 : _a3[e3]) || {})) for (let [e4, i3] of Object.entries(r4 || {})) {
          if (!i3 || i3.get === ((_b3 = G[n2]) == null ? void 0 : _b3.get)) continue;
          let r5 = t3[n2] || (t3[n2] = {});
          r5[e4] === void 0 && (r5[e4] = i3);
        }
      }, r3 = (e3, t3) => {
        ie(e3, t3);
        let n2 = !B2 && Object.values(t3 || {}).some((e4) => Object.values(e4 || {}).some(K)), r4 = n2 ? re(t3) : t3;
        return V2[e3] = {
          host: t3,
          runtime: r4,
          isWebpackScope: n2
        }, r4;
      }, c2 = () => {
        let e3 = Object.values(V2).filter(({ isWebpackScope: e4 }) => e4);
        if (e3.length !== 0) for (let { host: t3, runtime: n2 } of e3) for (let [e4, r4] of Object.entries(t3 || {})) {
          let t4 = n2[e4] || (n2[e4] = /* @__PURE__ */ Object.create(null));
          for (let [e5, n3] of Object.entries(r4 || {})) t4[e5] = n3;
        }
      }, W = /* @__PURE__ */ Object.create(null);
      for (let [t3, n2] of Object.entries(e2)) {
        let e3 = W[t3] = /* @__PURE__ */ Object.create(null);
        for (let [t4, r4] of Object.entries(n2)) e3[t4] = Object.assign({}, r4);
      }
      let { usedShared: G, usedRemotes: l2 } = await ne();
      for (let [e3, t3] of Object.entries(b)) G[e3] && (G[e3].__mfPreload = () => S(t3));
      let oe = Object.values(W).some((e3) => Object.values(e3 || {}).some(K)), se = (e3) => {
        let t3 = e3.split(`/`);
        return e3.startsWith(`@`) ? t3.slice(0, 2).join(`/`) : t3[0];
      }, q = (t3, n2, r4, i3) => {
        if (typeof N != `function`) return;
        let a3 = se(t3), o3 = !i3 || a3 === t3 ? [
          [
            t3,
            n2
          ]
        ] : [
          [
            t3,
            n2
          ],
          [
            a3,
            G[a3]
          ]
        ];
        for (let [n3, i4] of o3) {
          if (!i4) continue;
          let a4 = N(r4 ? n3 === t3 ? r4 : W[n3] : W[n3] ?? e2[n3], n3, i4, `version-first`);
          if (a4) return a4;
        }
      }, ce = (e3, t3, n2) => {
        let r4 = q(e3, t3, n2, true);
        return r4 && K(r4) && !r4.lib && !r4.loaded ? r4 : void 0;
      };
      var a2 = C[T];
      if (a2 || (a2 = C[T] = {
        from: E
      }), t2.indexOf(a2) >= 0) return;
      t2.push(a2);
      let le = (e3) => {
        let t3 = e3;
        for (let e4 = 0; e4 < 5; e4++) {
          let e5 = t3 == null ? void 0 : t3.default;
          if (!e5 || typeof e5 != `object` || Object.keys(e5).length === 0) break;
          let n2 = Object.getPrototypeOf(e5);
          if (n2 !== null && n2 !== Object.prototype) break;
          let r4 = Object.keys(t3).filter((e6) => e6 !== "default").map((e6) => t3[e6]);
          if (r4.length > 0 && r4.some((e6) => e6 !== void 0)) break;
          t3 = e5;
        }
        return t3;
      }, u2 = [], ue = globalThis.window === void 0 ? await Promise.all([]) : [], de = `__mf_vite_runtime_share_load_id__`, et = 0, tt = /* @__PURE__ */ new Map(), nt = /* @__PURE__ */ new Map(), Y = n({
        name: E,
        remotes: l2,
        shared: G,
        plugins: [
          {
            name: `vite-share-pin-lifecycle-plugin`,
            resolveShare(e3) {
              var _a3;
              let t3 = (_a3 = e3.shareInfo) == null ? void 0 : _a3[de], n2 = t3 === void 0 ? void 0 : nt.get(t3);
              if (!n2) return e3;
              let r4 = e3.resolver;
              return e3.resolver = (...e4) => (n2.pinned.reapply(), r4(...e4)), n2.pinned.reveal(), e3;
            },
            beforeInitContainer(e3) {
              for (let { host: t3, runtime: n2, isWebpackScope: r4 } of Object.values(V2)) r4 && e3.shareScope === n2 && (e3.shareScope = t3);
              return e3;
            }
          },
          {
            name: `vite-real-name-snapshot-plugin`,
            afterLoadSnapshot(e3) {
              let t3 = e3 && e3.remoteSnapshot, n2 = t3 && t3.globalName, r4 = t3 && t3.version;
              if (!n2 || !r4 || !t3.remoteEntry) return e3;
              let i3 = globalThis.__FEDERATION__ && globalThis.__FEDERATION__.moduleInfo, a3 = n2 + `:` + r4;
              return i3 && !i3[a3] && (i3[a3] = t3), e3;
            }
          },
          ...u2,
          ...ue
        ],
        shareStrategy: `version-first`
      });
      Y.initShareScopeMap(`default`, r3(`default`, e2));
      let rt = Y.sharedHandler.hooks.lifecycle.resolveShare;
      Y.__mfKeepAdoptedProviders || (Y.__mfKeepAdoptedProviders = true, (_g = (_f = (_e = (_d = (_c = Y.sharedHandler) == null ? void 0 : _c.hooks) == null ? void 0 : _d.lifecycle) == null ? void 0 : _e.afterRegisterShare) == null ? void 0 : _f.on) == null ? void 0 : _g.call(_f, (e3) => {
        var _a3, _b3, _c2, _d2, _e2;
        let { shared: t3, previousShared: n2, registeredShared: r4 } = e3 || {}, i3 = (_b3 = (_a3 = Y.shareScopeMap) == null ? void 0 : _a3[e3.scope]) == null ? void 0 : _b3[e3.pkgName];
        t3 && i3 && (((_c2 = t3.shareConfig) == null ? void 0 : _c2.import) === false ? r4 === t3 && n2 && ((_d2 = n2.shareConfig) == null ? void 0 : _d2.import) !== false && i3[t3.version] === t3 && (i3[t3.version] = n2) : r4 !== t3 && ((_e2 = r4 == null ? void 0 : r4.shareConfig) == null ? void 0 : _e2.import) === false && !r4.loaded && i3[t3.version] === r4 && (i3[t3.version] = t3));
      }));
      let X = /* @__PURE__ */ new WeakMap();
      rt.on((e3) => {
        var _a3;
        let t3 = (_a3 = e3.shareInfo) == null ? void 0 : _a3[de], n2 = e3.resolver;
        return typeof n2 == `function` && (e3.resolver = (...r4) => {
          var _a4, _b3, _c2, _d2, _e2;
          let i3 = n2(...r4);
          if (((_b3 = (_a4 = i3 == null ? void 0 : i3.shared) == null ? void 0 : _a4.shareConfig) == null ? void 0 : _b3.import) === false && typeof M == `function` && G[e3.pkgName]) {
            let t4 = M((_d2 = (_c2 = e3.shareScopeMap) == null ? void 0 : _c2[e3.scope]) == null ? void 0 : _d2[e3.pkgName], e3.pkgName, G[e3.pkgName], `version-first`);
            t4 && ((_e2 = t4.shareConfig) == null ? void 0 : _e2.import) !== false && (i3 = {
              shared: t4,
              useTreesShaking: i3.useTreesShaking
            });
          }
          let a3 = i3 == null ? void 0 : i3.shared;
          return a3 && (typeof a3 == `object` || typeof a3 == `function`) && !X.has(a3) && X.set(a3, {
            from: a3.from
          }), t3 !== void 0 && a3 && tt.set(t3, a3), i3;
        }), e3;
      });
      let it = (e3, t3, n2, r4) => {
        if (!e3 || e3[t3] !== n2) return;
        let i3 = Object.assign({}, r4, {
          version: r4.version ?? t3,
          scope: r4.scope ?? (n2 == null ? void 0 : n2.scope) ?? [
            `default`
          ],
          strategy: `loaded-first`
        }), a3 = r4.from;
        e3[t3] = i3;
        let o3 = () => n2 === void 0 ? e3[t3] === void 0 : e3[t3] === n2;
        return {
          provider: i3,
          reveal() {
            return e3[t3] === i3 && (n2 === void 0 ? delete e3[t3] : e3[t3] = n2, true);
          },
          reapply() {
            return o3() ? (e3[t3] = i3, true) : false;
          },
          release(s3, c3 = true) {
            return r4.from = a3, e3[t3] === i3 ? c3 ? s3 ? (i3.from = a3, s3 && i3.lib && (i3.loaded = true), r4.strategy === void 0 ? delete i3.strategy : i3.strategy = r4.strategy, true) : (n2 === void 0 ? delete e3[t3] : e3[t3] = n2, false) : (n2 === void 0 ? delete e3[t3] : e3[t3] = n2, true) : !c3 && o3();
          }
        };
      }, at = (e3) => Object.entries(e3 || {}).map(([e4, t3]) => ({
        provider: t3,
        version: e4,
        from: t3.from,
        registered: true
      })), ot = (e3, t3) => {
        if (t3 === void 0) return;
        let n2;
        for (let r4 of e3) {
          let e4 = r4.provider, i3 = e4.treeShaking || e4;
          if (r4.loadedFactory === t3 || e4.lib === t3 || i3.lib === t3) {
            if (n2) return;
            n2 = r4;
          }
        }
        return n2;
      }, st = async (e3, t3, n2) => {
        let r4 = ++et;
        nt.set(r4, {
          pinned: n2
        });
        try {
          let n3 = await Y.loadShare(e3, {
            customShareInfo: {
              shareConfig: t3,
              [de]: r4
            }
          });
          return {
            factory: n3 === false ? void 0 : n3,
            selectedProvider: tt.get(r4)
          };
        } finally {
          tt.delete(r4), nt.delete(r4);
        }
      }, ct = async (e3, t3, n2, r4, i3, a3, o3 = true, s3) => {
        let c3 = a3.from, l3 = it(n2, r4, i3, a3), u3;
        if (!l3) return;
        try {
          u3 = await st(e3, t3, l3);
        } catch (e4) {
          if (l3.release(false), s3 == null ? void 0 : s3(e4)) return;
          throw e4;
        }
        let d3 = u3 == null ? void 0 : u3.factory;
        if (d3 === void 0) {
          l3.release(false);
          return;
        }
        let f3 = at(n2), p3 = l3.provider.treeShaking || l3.provider, m2 = l3.provider.lib === d3 || p3.lib === d3;
        if (!o3 && m2) {
          let e4 = f3.findIndex((e5) => e5.provider === l3.provider);
          e4 !== -1 && f3.splice(e4, 1);
        }
        !o3 && !f3.some((e4) => e4.provider === a3) && f3.push({
          provider: a3,
          version: r4,
          from: c3,
          registered: false,
          loadedFactory: m2 ? d3 : void 0
        });
        let h2 = !o3 && u3.selectedProvider === l3.provider && m2 ? a3 : u3.selectedProvider;
        if (h2 && !f3.some((e4) => e4.provider === h2)) {
          let e4 = X.get(h2), t4 = typeof h2.version == `string` && h2.version ? h2.version : r4;
          f3.push({
            provider: h2,
            version: t4,
            from: e4 ? e4.from : h2.from,
            registered: (n2 == null ? void 0 : n2[t4]) === h2,
            loadedFactory: d3
          });
        }
        let g3 = f3.find((e4) => e4.provider === h2) ?? ot(f3, d3);
        if (!l3.release(true, (g3 == null ? void 0 : g3.provider) === l3.provider) || !g3) return;
        let _2 = X.get(g3.provider);
        g3.from = g3.provider === a3 ? c3 : _2 ? _2.from : g3.provider.from, _2 && (g3.provider.from = _2.from);
        let v3 = typeof d3 == `function` ? d3() : d3, y2 = await Promise.resolve(v3);
        if (!(g3.registered && (n2 == null ? void 0 : n2[g3.version]) !== g3.provider)) return {
          provider: g3.provider,
          selection: g3,
          resolved: y2
        };
      }, lt = /* @__PURE__ */ new Set(), ut = /* @__PURE__ */ new Map(), dt = async (t3, n2, r4) => {
        var _a3, _b3, _c2;
        let i3 = !!((_a3 = n2.shareConfig) == null ? void 0 : _a3.singleton);
        if (!i3 && n2.canLiveRebind !== false) try {
          let a3 = N(r4, t3, n2, `version-first`), o3 = j(r4, a3);
          if (!o3 || ((_b3 = n2.shareConfig) == null ? void 0 : _b3.import) === false && P(a3, n2) || ((_c2 = a3 == null ? void 0 : a3.shareConfig) == null ? void 0 : _c2.import) === false) return;
          let { version: s3 } = o3;
          if (!i3 && s3 !== n2.version || !a3.lib && !a3.loading && !(a3.loaded && typeof a3.get == `function`)) return;
          let c3 = H(t3, i3, n2.version, n2.scope);
          if (U(y.share, c3) !== void 0) return;
          let l3 = e2[t3], u3 = l3 == null ? void 0 : l3[s3];
          if (o3.registered && !P(u3, a3)) return;
          let d3, f3 = a3.lib;
          if (!f3 && K(a3) || (!f3 && a3.loading && (f3 = await a3.loading), !f3 && a3.loaded && typeof a3.get == `function` && (f3 = await a3.get()), !f3)) return;
          let p3 = typeof f3 == `function` ? f3() : f3, m2 = await Promise.resolve(p3), h2 = o3.registered ? u3 : a3;
          d3 = {
            provider: h2,
            selection: {
              provider: h2,
              version: s3,
              from: a3.from,
              registered: o3.registered
            },
            resolved: m2
          };
          let g3 = d3 == null ? void 0 : d3.provider, _2 = d3 == null ? void 0 : d3.selection;
          if (!_2) return;
          let b2 = d3 == null ? void 0 : d3.resolved;
          if (b2 === void 0 || U(y.share, c3) !== void 0 || _2.registered && (l3 == null ? void 0 : l3[_2.version]) !== g3) return;
          v2(y.share, c3, le(b2), _2.from), lt.add(g3);
        } catch (e3) {
          console.error(`[Module Federation] Failed to bridge materialized shared module "` + t3 + `"`, e3);
        }
      }, en = async (t3, n2, r4, i3, a3, o3) => {
        var _a3, _b3, _c2, _d2;
        try {
          let s3 = H(t3, (_a3 = n2.shareConfig) == null ? void 0 : _a3.singleton, n2.version, n2.scope), c3 = U(y.share, s3), l3 = f2(y.share, s3), u3 = N(r4, t3, n2, `version-first`), d3 = u3 || M(r4, t3, n2, `version-first`) || n2, p3 = j(r4, d3);
          if (!p3) return;
          let m2 = P(d3, n2), { version: h2 } = p3;
          if (!((_b3 = n2.shareConfig) == null ? void 0 : _b3.singleton) && h2 !== n2.version) return;
          let g3 = i3 == null ? void 0 : i3[h2], _2 = te(R2, B2, e2, `default`, t3, p3, u3, g3, `version-first`);
          if (!_2 && !m2) return;
          let { provider: b2, scopeRootProvider: x3 } = _2 || {
            provider: d3,
            scopeRootProvider: void 0
          };
          if (n2.canLiveRebind === false || ((_c2 = n2.shareConfig) == null ? void 0 : _c2.import) === false && P(b2, n2) || ((_d2 = b2 == null ? void 0 : b2.shareConfig) == null ? void 0 : _d2.import) === false || c3 !== void 0 && l3 !== E) return;
          let S2 = e2[t3], C2 = S2 == null ? void 0 : S2[h2];
          if (p3.registered && !x3 && !P(C2, b2)) return;
          let w2 = b2.from, T2 = await ct(t3, n2.shareConfig, S2, h2, C2, b2, p3.registered && !m2, (e3) => {
            var _a4, _b4;
            return ((_a4 = n2.shareConfig) == null ? void 0 : _a4.import) === false || ((_b4 = n2.shareConfig) == null ? void 0 : _b4.strictVersion) ? false : c3 === void 0 && o3 ? (o3((n3) => {
              n3 && U(y.share, s3) !== void 0 && f2(y.share, s3) === E ? console.warn(`[Module Federation] Shared "` + t3 + `": runtime share load failed; using the local fallback.`, e3) : console.error(`[Module Federation] Failed to bridge external shared module "` + t3 + `"`, e3);
            }), true) : typeof w2 != `string` || !w2 || w2 === E || c3 === void 0 || l3 !== E || !Object.is(U(y.share, s3), c3) || f2(y.share, s3) !== E ? false : (console.warn(`[Module Federation] Shared "` + t3 + `": provider from "` + w2 + `" failed to load; keeping the local fallback.`, e3), true);
          }), D2 = T2 == null ? void 0 : T2.provider, O2 = T2 == null ? void 0 : T2.selection;
          if (!O2 || a3 && (a3.version !== O2.version || !P({
            from: O2.from
          }, a3.provider)) || lt.has(D2)) return;
          let k3 = T2 == null ? void 0 : T2.resolved;
          if (k3 === void 0) return;
          let ee3 = U(y.share, s3), A3 = f2(y.share, s3);
          if (ee3 !== void 0 && A3 !== E || O2.registered && (S2 == null ? void 0 : S2[O2.version]) !== D2) return;
          !a3 && !P(D2, n2) && ut.set(t3, {
            version: O2.version,
            provider: {
              from: O2.from
            }
          }), lt.add(D2);
          let F3 = le(k3);
          v2(y.share, s3, F3, O2.from);
        } catch (e3) {
          console.error(`[Module Federation] Failed to bridge external shared module "` + t3 + `"`, e3);
        }
      };
      for (let e3 of D) await Promise.all(e3.map(async (e4) => {
        let t3 = G[e4];
        t3 && t3.materialize !== false && !t3.treeShaking && await dt(e4, t3, W[e4]);
      }));
      for (let [e3, t3] of Object.entries(G)) {
        if (t3.treeShaking) continue;
        let n2 = H(e3, (_h = t3.shareConfig) == null ? void 0 : _h.singleton, t3.version, t3.scope);
        if (U(y.share, n2) !== void 0) continue;
        let r4 = H(e3, true, t3.version, t3.scope), i3 = U(y.share, r4);
        i3 !== void 0 && v2(y.share, n2, i3, f2(y.share, r4));
      }
      let tn = [
        `react`,
        `react/jsx-dev-runtime`,
        `react/jsx-runtime`,
        `react-dom`,
        `@emotion/react`,
        `@mui/private-theming`,
        `react-dom/client`,
        `@mui/material`
      ], nn = /* @__PURE__ */ new Set([]), rn = [
        [
          `react`
        ],
        [
          `react/jsx-dev-runtime`,
          `react/jsx-runtime`,
          `react-dom`,
          `@emotion/react`,
          `@mui/private-theming`
        ],
        [
          `react-dom/client`,
          `@mui/material`
        ]
      ], Z = new Map(tn.map((e3, t3) => [
        e3,
        t3
      ])), an = {
        1: [
          0
        ],
        2: [
          0
        ],
        3: [
          0
        ],
        4: [
          0
        ],
        5: [
          0
        ],
        6: [
          0,
          3
        ],
        7: [
          4,
          0,
          3
        ]
      }, Q = tn.filter((e3) => {
        var _a3;
        return G[e3] && (G[e3].materialize !== false || ((_a3 = G[e3].shareConfig) == null ? void 0 : _a3.import) === false && !G[e3].lazy);
      });
      y.providerInit || (y.providerInit = /* @__PURE__ */ new Map());
      let on = (e3, t3) => {
        let n2 = y.providerInit.get(e3);
        if (n2) return n2;
        let r4 = Promise.resolve().then(t3);
        return y.providerInit.set(e3, r4), r4.catch(() => y.providerInit.delete(e3)), r4;
      }, sn = (e3) => {
        var _a3, _b3, _c2;
        let t3 = y.preloads || (y.preloads = /* @__PURE__ */ new Set());
        for (let n2 of e3) {
          let e4 = G[n2], r4 = H(n2, (_a3 = e4.shareConfig) == null ? void 0 : _a3.singleton, e4.version, e4.scope), i3 = H(n2, true, e4.version, e4.scope);
          if (t3.has(r4.canonical) || y.providerInit.has(r4.canonical) || U(y.share, r4) !== void 0 || U(y.share, i3) !== void 0 || e4.treeShaking) continue;
          let a3 = e4.canLiveRebind !== false && typeof q == `function` && q(n2, e4), o3 = a3 || e4;
          !o3.__mfPreload || a3 && ((_c2 = (_b3 = B2 == null ? void 0 : B2.options) == null ? void 0 : _b3.remotes) == null ? void 0 : _c2.length) > 1 || (t3.add(r4.canonical), o3.__mfPreload());
        }
      };
      var o2 = async (e3) => {
        sn(e3);
        let t3 = new Set(e3), n2 = /* @__PURE__ */ new Set();
        for (let e4 of rn) await Promise.all(e4.filter((e5) => t3.has(e5)).map(async (e5) => {
          var _a3, _b3, _c2, _d2, _e2, _f2;
          let t4 = G[e5], r4 = Z.get(e5);
          if ((an[r4] || []).some((e6) => n2.has(e6))) {
            n2.add(r4);
            return;
          }
          let i3 = H(e5, (_a3 = t4.shareConfig) == null ? void 0 : _a3.singleton, t4.version, t4.scope);
          if (((_b3 = t4.shareConfig) == null ? void 0 : _b3.import) === false || t4.treeShaking || U(y.share, i3) !== void 0) return;
          let a3 = H(e5, true, t4.version, t4.scope), o3 = U(y.share, a3);
          if (o3 !== void 0) {
            v2(y.share, i3, o3, f2(y.share, a3));
            return;
          }
          let s3 = typeof q == `function` ? q(e5, t4) : void 0;
          if (s3) {
            let a4 = s3.lib;
            if (!a4 && s3.loading && (a4 = await s3.loading), !a4 && s3.loaded && typeof s3.get == `function` && (a4 = await s3.get()), a4) {
              let e6 = typeof a4 == `function` ? a4() : a4, t5 = await Promise.resolve(e6);
              v2(y.share, i3, ((e7) => {
                let t6 = e7;
                for (let e8 = 0; e8 < 5; e8++) {
                  let e9 = t6 == null ? void 0 : t6.default;
                  if (!e9 || typeof e9 != `object` || Object.keys(e9).length === 0) break;
                  let n3 = Object.getPrototypeOf(e9);
                  if (n3 !== null && n3 !== Object.prototype) break;
                  let r5 = Object.keys(t6).filter((e10) => e10 !== "default").map((e10) => t6[e10]);
                  if (r5.length > 0 && r5.some((e10) => e10 !== void 0)) break;
                  t6 = e9;
                }
                return t6;
              })(t5), s3.from);
              return;
            }
            if (!((_c2 = t4.shareConfig) == null ? void 0 : _c2.singleton) && typeof s3.version == `string`) {
              let n3 = U(y.share, H(e5, false, s3.version, t4.scope));
              if (n3 !== void 0) {
                v2(y.share, i3, n3, s3.from);
                return;
              }
            }
            if (typeof K == `function` && K(s3) && (((_d2 = t4.shareConfig) == null ? void 0 : _d2.singleton) || ((_e2 = j(W[e5], s3)) == null ? void 0 : _e2.version) === t4.version)) {
              n2.add(r4);
              return;
            }
          }
          let c3 = i3.canonical, l3 = await on(c3, async () => {
            let e6 = await t4.get(), n3 = typeof e6 == `function` ? e6() : e6;
            return Promise.resolve(n3);
          });
          for (let n3 of ((_f2 = Y.options.shared) == null ? void 0 : _f2[e5]) || []) n3.get === t4.get && (n3.eager = true);
          let u3 = ((e6) => {
            let t5 = e6;
            for (let e7 = 0; e7 < 5; e7++) {
              let e8 = t5 == null ? void 0 : t5.default;
              if (!e8 || typeof e8 != `object` || Object.keys(e8).length === 0) break;
              let n3 = Object.getPrototypeOf(e8);
              if (n3 !== null && n3 !== Object.prototype) break;
              let r5 = Object.keys(t5).filter((e9) => e9 !== "default").map((e9) => t5[e9]);
              if (r5.length > 0 && r5.some((e9) => e9 !== void 0)) break;
              t5 = e8;
            }
            return t5;
          })(l3), d3 = u3 === l3 ? {
            ...l3
          } : u3;
          d3.__esModule !== true && Object.defineProperty(d3, "__esModule", {
            value: true,
            enumerable: false
          }), U(y.share, i3) === void 0 && v2(y.share, i3, d3, E);
        }));
      };
      let $ = (e3) => {
        var _a3, _b3;
        let t3 = G[e3];
        if (!t3.treeShaking && ((_a3 = t3.shareConfig) == null ? void 0 : _a3.import) !== false) return false;
        let n2 = H(e3, (_b3 = t3.shareConfig) == null ? void 0 : _b3.singleton, t3.version, t3.scope);
        return t3.treeShaking ? I2(y.share, n2, E) === void 0 && U(y.share, n2) === void 0 : U(y.share, n2) === void 0;
      }, cn = (e3) => {
        var _a3, _b3, _c2;
        let t3 = G[e3], n2 = H(e3, (_a3 = t3.shareConfig) == null ? void 0 : _a3.singleton, t3.version, t3.scope);
        return (t3.treeShaking ? I2(y.share, n2, E) ?? U(y.share, n2) : U(y.share, n2)) === void 0 ? t3.treeShaking || ((_b3 = t3.shareConfig) == null ? void 0 : _b3.import) === false || nn.has(e3) && ((_c2 = t3.shareConfig) == null ? void 0 : _c2.singleton) ? true : typeof N == `function` && !!N(W[e3], e3, t3, `version-first`) : false;
      }, ln = (e3) => {
        let t3 = true;
        for (; t3; ) {
          t3 = false;
          for (let n2 of Q) {
            let r4 = Z.get(n2);
            e3.has(r4) || (an[r4] || []).some((t4) => e3.has(t4)) && (e3.add(r4), t3 = true);
          }
        }
        return e3;
      }, un = ln(new Set(Q.filter(cn).map((e3) => Z.get(e3)))), dn = Q.filter((e3) => !un.has(Z.get(e3)));
      var s2 = Q.filter((e3) => un.has(Z.get(e3)));
      await o2(dn).catch(_);
      let er = /* @__PURE__ */ new Set();
      for (let e3 of s2) {
        let t3 = G[e3], n2 = an[Z.get(e3)];
        if (!n2 || t3.treeShaking || ((_i = t3.shareConfig) == null ? void 0 : _i.import) === false) continue;
        let r4 = t3.get, i3 = (((_j = Y.options.shared) == null ? void 0 : _j[e3]) || []).filter((e4) => e4.get === r4);
        t3.get = () => er.has(e3) ? r4() : (er.add(e3), o2(Q.filter((e4) => n2.includes(Z.get(e4)))).then(r4));
        for (let e4 of i3) e4.get = t3.get;
      }
      try {
        await Promise.all(await Y.initializeSharing(`default`, {
          strategy: `version-first`,
          from: `build`,
          initScope: t2
        }));
      } catch (e3) {
        console.error(`[Module Federation]`, e3);
      }
      c2();
      let tr = async () => {
        sn(s2);
        for (let t3 of D) await Promise.all(t3.map(async (t4) => {
          let n2 = G[t4];
          n2 && n2.materialize !== false && !n2.treeShaking && await en(t4, n2, e2[t4], W[t4], void 0, !oe && nn.has(t4) && s2.includes(t4) ? (e3) => i2.push({
            pkg: t4,
            finish: e3
          }) : void 0);
        }));
      };
      oe ? O = tr : await tr();
      try {
        let e3 = (_k = globalThis.__FEDERATION__) == null ? void 0 : _k.__SHARE__, t3 = /* @__PURE__ */ Object.create(null);
        if (e3) for (let [, n2] of Object.entries(e3)) for (let e4 of w) {
          let r4 = n2 == null ? void 0 : n2[e4];
          if (r4) for (let [e5, n3] of Object.entries(r4)) {
            let r5 = G == null ? void 0 : G[e5], i3 = W[e5], a3 = ut.get(e5);
            if (!r5 || !i3 || !a3 || r5.treeShaking) continue;
            let o3 = t3[e5] || (t3[e5] = /* @__PURE__ */ Object.create(null));
            for (let [e6, t4] of Object.entries(n3)) {
              if (!t4.lib || a3.version !== e6 || !P(t4, a3.provider)) continue;
              let n4 = i3[e6];
              (t4 === n4 || (n4 == null ? void 0 : n4.from) && t4.from === n4.from) && (t4 === r5 || r5.from && t4.from === r5.from || o3[e6] === void 0 && (o3[e6] = t4));
            }
          }
        }
        for (let e4 of D) await Promise.all(e4.map(async (e5) => {
          let n2 = t3[e5];
          n2 && await en(e5, G[e5], n2, W[e5], ut.get(e5));
        }));
      } catch (e3) {
        console.error(`[Module Federation] Failed to bridge external shared modules`, e3);
      }
      let nr = async () => {
      }, rr = async (t3, n2) => {
        var _a3, _b3;
        let r4 = H(t3, (_a3 = n2.shareConfig) == null ? void 0 : _a3.singleton, n2.version, n2.scope), i3 = n2.treeShaking ? I2(y.share, r4, E) : U(y.share, r4);
        if (((_b3 = n2.shareConfig) == null ? void 0 : _b3.import) !== false || i3 !== void 0 || ce(t3, n2, W[t3])) return;
        let a3 = (e3) => {
          let t4 = e3;
          for (let e4 = 0; e4 < 5; e4++) {
            let e5 = t4 == null ? void 0 : t4.default;
            if (!e5 || typeof e5 != `object` || Object.keys(e5).length === 0) break;
            let n3 = Object.getPrototypeOf(e5);
            if (n3 !== null && n3 !== Object.prototype) break;
            let r5 = Object.keys(t4).filter((e6) => e6 !== "default").map((e6) => t4[e6]);
            if (r5.length > 0 && r5.some((e6) => e6 !== void 0)) break;
            t4 = e5;
          }
          return t4;
        }, o3 = e2 == null ? void 0 : e2[t3], s3 = M(o3, t3, n2, `version-first`) || n2, c3 = j(o3, s3);
        if (!c3) return;
        let l3 = (e3) => {
          var _a4;
          return e3 === n2 || ((_a4 = e3 == null ? void 0 : e3.shareConfig) == null ? void 0 : _a4.import) === false;
        };
        if (l3(s3)) return;
        let { version: u3 } = c3, d3 = o3 == null ? void 0 : o3[u3], f3 = await ct(t3, n2.shareConfig, o3, u3, d3, s3, c3.registered), p3 = f3 == null ? void 0 : f3.selection, m2 = f3 == null ? void 0 : f3.provider, h2 = f3 == null ? void 0 : f3.resolved;
        if (!p3 || l3(m2) || h2 === void 0 || (n2.treeShaking ? I2(y.share, r4, E) : U(y.share, r4)) !== void 0 || p3.registered && (o3 == null ? void 0 : o3[p3.version]) !== m2) return;
        let g3 = a3(h2);
        if (n2.treeShaking) {
          let e3 = n2.treeShaking.providedExports ?? n2.treeShaking.usedExports ?? [];
          ee2(y.share, r4, e3, g3), L2(y.share, r4, E, g3);
        } else v2(y.share, r4, g3, p3.from);
      }, ir = [], ar = /* @__PURE__ */ new Set();
      for (let e3 of s2) {
        let t3 = G[e3], n2 = Z.get(e3);
        if ($(e3)) try {
          t3.treeShaking ? await nr(e3, t3) : ((_l = t3.shareConfig) == null ? void 0 : _l.import) === false && await rr(e3, t3);
        } catch (t4) {
          console.error(`[Module Federation] Failed to resolve runtime-only shared module "${e3}"`, t4);
        }
        $(e3) && ar.add(n2);
      }
      ln(ar), ir.push(...s2.filter((e3) => !ar.has(Z.get(e3)))), await o2(ir).catch(_);
      for (let { pkg: e3, finish: t3 } of i2.splice(0)) t3(ir.includes(e3));
      let or = /* @__PURE__ */ new Map();
      return m.loadLazyShares = async (t3) => {
        let n2 = new Set(t3);
        for (let t4 of D) await Promise.all(t4.filter((e3) => n2.has(e3)).map((t5) => {
          let n3 = G[t5];
          if (!n3 || !n3.lazy || !$(t5)) return;
          let r4 = or.get(t5);
          return r4 || ((r4 = en(t5, n3, e2[t5], W[t5], void 0).then(() => $(t5) ? rr(t5, n3) : void 0)).catch(() => or.delete(t5)), or.set(t5, r4)), r4;
        }));
      }, h(Y), Y;
    } finally {
      for (let { finish: e3 } of i2.splice(0)) e3(false);
      --L === 0 && z();
    }
  };
  V = async function(e2) {
    S(x[e2] ?? []), L && await R;
    let t2 = await I();
    if (!(e2 in t2)) throw Error(`[Module Federation] Module ${e2} does not exist in container.`);
    O && await O(), y.pendingShareLoads && await Promise.all(y.pendingShareLoads);
    let n2 = await t2[e2]();
    y.pendingShareLoads && await Promise.all(y.pendingShareLoads);
    let { missingShares: r2 } = m;
    for (let e3 of r2 ?? []) r2.delete(e3), console.warn(`[Module Federation] Shared module "${e3}" has "import: false", but no provider was available. Add it to the host's shared config.`);
    return () => n2;
  };
});
export {
  __tla,
  V as get,
  ne as getLocalSharedImportMap,
  B as init
};
