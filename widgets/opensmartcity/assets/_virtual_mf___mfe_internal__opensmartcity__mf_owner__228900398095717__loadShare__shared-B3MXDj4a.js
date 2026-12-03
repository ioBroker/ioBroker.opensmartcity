const __vite__mapDeps=(i,m=__vite__mapDeps,d=(m.f||(m.f=["./react.production-B32HB3Vc.js","./emotion-use-insertion-effect-with-fallbacks.browser.esm-CuMreKL2.js","./react-dom-D7tJMMa-.js"])))=>i.map(i=>d[i]);
import { n as e } from "./rolldown-runtime-BLXQ4ufn.js";
import { t } from "./vite-preload-helper-DUTjbZNf.js";
let k, C, E, T, l, j, M, D, m, S, se, v, Ke, x, Ie, Le, Re, _, g, $e, A, O, Be, h, ot, qe, ze, Qe, Fe, at, Ve, y, w, oe, b;
let __tla = (async () => {
  var _a, _b, _c, _d, _e2, _f, _g, _h, _i, _j;
  let n, r, i, a, o, ee, s, te, c, u, d;
  n = (e2, t2) => {
    let n2 = e2[t2.canonical];
    if (n2 !== void 0) return n2;
    let r2 = t2.aliases || [];
    for (let n3 of r2) {
      if (!Object.prototype.hasOwnProperty.call(e2, n3)) continue;
      let r3 = e2[n3];
      if (r3 !== void 0) return e2[t2.canonical] = r3, r3;
    }
  };
  r = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-listeners`);
  i = (e2) => {
    let t2 = e2[r];
    return t2 === void 0 && (t2 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e2, r, {
      value: t2,
      enumerable: false,
      configurable: false,
      writable: false
    })), t2;
  };
  a = (e2, t2, n2) => {
    var _a2;
    let r2 = i(e2);
    (r2[_a2 = t2.canonical] || (r2[_a2] = /* @__PURE__ */ new Set())).add(n2);
  };
  o = /* @__PURE__ */ Symbol.for(`module-federation.shared-cache-owners`);
  ee = (e2) => {
    let t2 = e2[o];
    return t2 === void 0 && (t2 = /* @__PURE__ */ Object.create(null), Object.defineProperty(e2, o, {
      value: t2,
      enumerable: false,
      configurable: false,
      writable: false
    })), t2;
  };
  s = (e2) => {
    let t2 = [
      e2,
      e2 == null ? void 0 : e2.default
    ];
    for (let e3 of t2) if (e3 && typeof e3 == `object`) {
      for (let t3 of [
        `__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE`,
        `__TEST_INTERNALS`,
        `__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED`
      ]) {
        let n2 = e3[t3];
        if (n2 && typeof n2 == `object`) return {
          internals: n2
        };
      }
      if (typeof e3.useState == `function`) return {
        hook: e3.useState
      };
    }
  };
  te = (e2, t2) => {
    if (e2 === t2) return true;
    let n2 = s(e2), r2 = s(t2);
    if (!n2 || !r2) return false;
    let i2 = n2.internals, a2 = r2.internals;
    return i2 !== void 0 || a2 !== void 0 ? i2 !== void 0 && i2 === a2 : typeof n2.hook == `function` && n2.hook === r2.hook;
  };
  c = (e2, t2, i2, a2) => {
    var _a2;
    let s2 = n(e2, t2);
    if (s2 !== void 0 && te(s2, i2)) return i2;
    e2[t2.canonical] = i2;
    let c2 = t2.aliases || [];
    for (let t3 of c2) Object.defineProperty(e2, t3, {
      value: i2,
      enumerable: true,
      configurable: true,
      writable: true
    });
    let l2 = e2[o];
    a2 === void 0 ? l2 && delete l2[t2.canonical] : ee(e2)[t2.canonical] = a2;
    let u2 = (_a2 = e2[r]) == null ? void 0 : _a2[t2.canonical];
    if (u2) for (let e3 of u2) e3(i2);
    return i2;
  };
  l = e({
    Activity: () => ae,
    Children: () => h,
    Component: () => oe,
    Fragment: () => se,
    Profiler: () => ce,
    PureComponent: () => le,
    StrictMode: () => ue,
    Suspense: () => de,
    ViewTransition: () => fe,
    __CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE: () => pe,
    __COMPILER_RUNTIME: () => me,
    __moduleExports: () => P,
    addTransitionType: () => he,
    cache: () => ge,
    cacheSignal: () => _e,
    cloneElement: () => g,
    createContext: () => _,
    createElement: () => v,
    createRef: () => y,
    default: () => m,
    forwardRef: () => b,
    isValidElement: () => x,
    lazy: () => ve,
    memo: () => S,
    startTransition: () => ye,
    unstable_useCacheRefresh: () => be,
    use: () => xe,
    useActionState: () => Se,
    useCallback: () => C,
    useContext: () => w,
    useDebugValue: () => Ce,
    useDeferredValue: () => we,
    useEffect: () => T,
    useEffectEvent: () => Te,
    useId: () => Ee,
    useImperativeHandle: () => E,
    useInsertionEffect: () => D,
    useLayoutEffect: () => O,
    useMemo: () => k,
    useOptimistic: () => De,
    useReducer: () => Oe,
    useRef: () => A,
    useState: () => j,
    useSyncExternalStore: () => ke,
    useTransition: () => Ae,
    version: () => M
  });
  u = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__228900398095717__mf_v__runtimeInit__mf_v__.js__`;
  d = globalThis[u];
  if (!d) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    d = globalThis[u] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var ne = d.initPromise, f = `__mf_module_cache__`;
  globalThis[f] || (globalThis[f] = {
    share: {},
    remote: {}
  }), (_a = globalThis[f]).share || (_a.share = {}), (_b = globalThis[f]).remote || (_b.remote = {});
  var p = globalThis[f], re = (e2) => {
    let t2 = p.pendingShareLoads || (p.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(p.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    p.share[t2] === void 0 && (p.share[t2] = p.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    p.share[t2] === void 0 && (p.share[t2] = p.share[e2]);
  }
  let ie, ae, ce, le, ue, de, fe, pe, me, he, ge, _e, ve, ye, be, xe, Se, Ce, we, Te, Ee, De, Oe, ke, Ae, N;
  ie = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  N = (e2) => {
    P = e2, ae = e2.Activity, h = e2.Children, oe = e2.Component, se = e2.Fragment, ce = e2.Profiler, le = e2.PureComponent, ue = e2.StrictMode, de = e2.Suspense, fe = e2.ViewTransition, pe = e2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, me = e2.__COMPILER_RUNTIME, he = e2.addTransitionType, ge = e2.cache, _e = e2.cacheSignal, g = e2.cloneElement, _ = e2.createContext, v = e2.createElement, y = e2.createRef, b = e2.forwardRef, x = e2.isValidElement, ve = e2.lazy, S = e2.memo, ye = e2.startTransition, be = e2.unstable_useCacheRefresh, xe = e2.use, Se = e2.useActionState, C = e2.useCallback, w = e2.useContext, Ce = e2.useDebugValue, we = e2.useDeferredValue, T = e2.useEffect, Te = e2.useEffectEvent, Ee = e2.useId, E = e2.useImperativeHandle, D = e2.useInsertionEffect, O = e2.useLayoutEffect, k = e2.useMemo, De = e2.useOptimistic, Oe = e2.useReducer, A = e2.useRef, j = e2.useState, ke = e2.useSyncExternalStore, Ae = e2.useTransition, M = e2.version, m = e2.default ?? e2;
  };
  a(p.share, {
    canonical: `default:react`,
    aliases: [
      `react`
    ]
  }, N);
  var P = n(p.share, {
    canonical: `default:react`,
    aliases: [
      `react`
    ]
  });
  P === void 0 ? re(ne.then(() => {
    if (P = n(p.share, {
      canonical: `default:react`,
      aliases: [
        `react`
      ]
    }), P !== void 0) N(P);
    else return t(() => import("./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__prebuild__react__prebuild__-B3skZJRD.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      P = ie(e2), c(p.share, {
        canonical: `default:react`,
        aliases: [
          `react`
        ]
      }, P, `opensmartcity`);
    }), __vite__mapDeps([0]), import.meta.url);
  })) : N(P);
  var je = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__228900398095717__mf_v__runtimeInit__mf_v__.js__`, F = globalThis[je];
  if (!F) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    F = globalThis[je] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var Me = F.initPromise, I = `__mf_module_cache__`;
  globalThis[I] || (globalThis[I] = {
    share: {},
    remote: {}
  }), (_c = globalThis[I]).share || (_c.share = {}), (_d = globalThis[I]).remote || (_d.remote = {});
  var L = globalThis[I], Ne = (e2) => {
    let t2 = L.pendingShareLoads || (L.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(L.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    L.share[t2] === void 0 && (L.share[t2] = L.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    L.share[t2] === void 0 && (L.share[t2] = L.share[e2]);
  }
  let Pe, R;
  Pe = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  R = (e2) => {
    z = e2, Fe = e2.CacheProvider, Ie = e2.ThemeContext, e2.ThemeProvider, Le = e2.__unsafe_useEmotionCache, e2.useTheme, Re = e2.withEmotionCache, e2.withTheme, e2.ClassNames, ze = e2.Global, e2.createElement, Be = e2.css, e2.jsx, Ve = e2.keyframes, e2.default;
  };
  a(L.share, {
    canonical: `default:@emotion/react`,
    aliases: [
      `@emotion/react`
    ]
  }, R);
  var z = n(L.share, {
    canonical: `default:@emotion/react`,
    aliases: [
      `@emotion/react`
    ]
  });
  z === void 0 ? Ne(Me.then(() => {
    if (z = n(L.share, {
      canonical: `default:@emotion/react`,
      aliases: [
        `@emotion/react`
      ]
    }), z !== void 0) R(z);
    else return t(() => import("./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__prebuild___mf_0_emotion_mf_1_react__prebuild__-C_r4f27x.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      z = Pe(e2), c(L.share, {
        canonical: `default:@emotion/react`,
        aliases: [
          `@emotion/react`
        ]
      }, z, `opensmartcity`);
    }), __vite__mapDeps([1]), import.meta.url);
  })) : R(z);
  var He = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__228900398095717__mf_v__runtimeInit__mf_v__.js__`, B = globalThis[He];
  if (!B) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    B = globalThis[He] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var Ue = B.initPromise, V = `__mf_module_cache__`;
  globalThis[V] || (globalThis[V] = {
    share: {},
    remote: {}
  }), (_e2 = globalThis[V]).share || (_e2.share = {}), (_f = globalThis[V]).remote || (_f.remote = {});
  var H = globalThis[V], We = (e2) => {
    let t2 = H.pendingShareLoads || (H.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(H.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    H.share[t2] === void 0 && (H.share[t2] = H.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    H.share[t2] === void 0 && (H.share[t2] = H.share[e2]);
  }
  let Ge, U;
  Ge = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  U = (e2) => {
    W = e2, e2.Fragment, Ke = e2.jsx, qe = e2.jsxs, e2.default;
  };
  a(H.share, {
    canonical: `default:react/jsx-runtime`,
    aliases: [
      `react/jsx-runtime`
    ]
  }, U);
  var W = n(H.share, {
    canonical: `default:react/jsx-runtime`,
    aliases: [
      `react/jsx-runtime`
    ]
  });
  W === void 0 ? We(Ue.then(() => {
    if (W = n(H.share, {
      canonical: `default:react/jsx-runtime`,
      aliases: [
        `react/jsx-runtime`
      ]
    }), W !== void 0) U(W);
    else return t(() => import("./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__prebuild__react_mf_1_jsx_mf_2_runtime__prebuild__-CfH_gZot.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      W = Ge(e2), c(H.share, {
        canonical: `default:react/jsx-runtime`,
        aliases: [
          `react/jsx-runtime`
        ]
      }, W, `opensmartcity`);
    }), [], import.meta.url);
  })) : U(W);
  var Je = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__228900398095717__mf_v__runtimeInit__mf_v__.js__`, G = globalThis[Je];
  if (!G) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    G = globalThis[Je] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var Ye = G.initPromise, K = `__mf_module_cache__`;
  globalThis[K] || (globalThis[K] = {
    share: {},
    remote: {}
  }), (_g = globalThis[K]).share || (_g.share = {}), (_h = globalThis[K]).remote || (_h.remote = {});
  var q = globalThis[K], Xe = (e2) => {
    let t2 = q.pendingShareLoads || (q.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(q.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    q.share[t2] === void 0 && (q.share[t2] = q.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    q.share[t2] === void 0 && (q.share[t2] = q.share[e2]);
  }
  let Ze, J;
  Ze = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  J = (e2) => {
    Y = e2, Qe = e2.ThemeProvider, $e = e2.useTheme, e2.default;
  };
  a(q.share, {
    canonical: `default:@mui/private-theming`,
    aliases: [
      `@mui/private-theming`
    ]
  }, J);
  var Y = n(q.share, {
    canonical: `default:@mui/private-theming`,
    aliases: [
      `@mui/private-theming`
    ]
  });
  Y === void 0 ? Xe(Ye.then(() => {
    if (Y = n(q.share, {
      canonical: `default:@mui/private-theming`,
      aliases: [
        `@mui/private-theming`
      ]
    }), Y !== void 0) J(Y);
    else return t(() => import("./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__prebuild___mf_0_mui_mf_1_private_mf_2_theming__prebuild__-CFGFHZuH.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      Y = Ze(e2), c(q.share, {
        canonical: `default:@mui/private-theming`,
        aliases: [
          `@mui/private-theming`
        ]
      }, Y, `opensmartcity`);
    }), [], import.meta.url);
  })) : J(Y);
  var et = `__mf_init__virtual:mf:__mfe_internal__opensmartcity__mf_owner__228900398095717__mf_v__runtimeInit__mf_v__.js__`, tt = globalThis[et];
  if (!tt) {
    let e2, t2, n2 = new Promise((n3, r2) => {
      e2 = n3, t2 = r2;
    });
    tt = globalThis[et] = {
      initPromise: n2,
      initResolve: e2,
      initReject: t2
    };
  }
  var nt = tt.initPromise, X = `__mf_module_cache__`;
  globalThis[X] || (globalThis[X] = {
    share: {},
    remote: {}
  }), (_i = globalThis[X]).share || (_i.share = {}), (_j = globalThis[X]).remote || (_j.remote = {});
  var Z = globalThis[X], rt = (e2) => {
    let t2 = Z.pendingShareLoads || (Z.pendingShareLoads = []);
    t2.push(e2);
    let n2 = () => {
      let n3 = t2.indexOf(e2);
      n3 !== -1 && t2.splice(n3, 1);
    };
    return e2.then(n2, n2), e2;
  };
  for (let e2 of Object.keys(Z.share)) if (e2.startsWith(`default:`)) {
    let t2 = e2.slice(8);
    Z.share[t2] === void 0 && (Z.share[t2] = Z.share[e2]);
  } else if (!e2.includes(`:`)) {
    let t2 = `default:` + e2;
    Z.share[t2] === void 0 && (Z.share[t2] = Z.share[e2]);
  }
  let it, Q;
  it = (e2) => {
    let t2 = (() => {
      let t3 = e2;
      for (let e3 = 0; e3 < 5; e3++) {
        let e4 = t3 == null ? void 0 : t3.default;
        if (!e4 || typeof e4 != `object`) break;
        let n2 = Object.keys(t3).filter((e5) => e5 !== "default").map((e5) => t3[e5]);
        if (n2.length > 0 && n2.some((e5) => e5 !== void 0)) break;
        t3 = e4;
      }
      return t3;
    })();
    return t2 && Object.getPrototypeOf(t2) === null ? Object.assign({}, t2) : t2;
  };
  Q = (e2) => {
    $ = e2, e2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, e2.browser, at = e2.createPortal, ot = e2.flushSync, e2.preconnect, e2.prefetchDNS, e2.preinit, e2.preinitModule, e2.preload, e2.preloadModule, e2.requestFormReset, e2.unstable_batchedUpdates, e2.useFormState, e2.useFormStatus, e2.version, e2.default;
  };
  a(Z.share, {
    canonical: `default:react-dom`,
    aliases: [
      `react-dom`
    ]
  }, Q);
  var $ = n(Z.share, {
    canonical: `default:react-dom`,
    aliases: [
      `react-dom`
    ]
  });
  $ === void 0 ? rt(nt.then(() => {
    if ($ = n(Z.share, {
      canonical: `default:react-dom`,
      aliases: [
        `react-dom`
      ]
    }), $ !== void 0) Q($);
    else return t(() => import("./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__prebuild__react_mf_2_dom__prebuild__-XflStEl_.js").then(async (m2) => {
      await m2.__tla;
      return m2;
    }).then((e2) => {
      $ = it(e2), c(Z.share, {
        canonical: `default:react-dom`,
        aliases: [
          `react-dom`
        ]
      }, $, `opensmartcity`);
    }), __vite__mapDeps([2,0]), import.meta.url);
  })) : Q($);
})();
export {
  k as A,
  C,
  E as D,
  T as E,
  l as F,
  j as M,
  M as N,
  D as O,
  m as P,
  S,
  se as T,
  v as _,
  __tla,
  Ke as a,
  x as b,
  Ie as c,
  Le as d,
  Re as f,
  _ as g,
  g as h,
  $e as i,
  A as j,
  O as k,
  Be as l,
  h as m,
  ot as n,
  qe as o,
  ze as p,
  Qe as r,
  Fe as s,
  at as t,
  Ve as u,
  y as v,
  w,
  oe as x,
  b as y
};
