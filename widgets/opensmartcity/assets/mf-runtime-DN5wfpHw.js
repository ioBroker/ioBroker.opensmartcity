let e, of, ct, cf;
let __tla = (async () => {
  let i, _, ne, a, o;
  i = {};
  _ = {};
  ne = function(e2, t2, n2) {
    if (t2 in e2) return e2[t2];
    let r2 = n2();
    if (!r2) {
      e2[t2] = void 0;
      return;
    }
    let i2 = r2.then(() => {
      e2[t2] = void 0;
    }, (n3) => {
      throw delete e2[t2], n3;
    });
    return e2[t2] = i2, i2;
  };
  ct = function(e2, t2, n2) {
    let r2 = Promise.resolve();
    if (t2 && t2.length > 0) {
      let e3, a3 = document.querySelector(`meta[property=csp-nonce]`), o2 = (a3 == null ? void 0 : a3.nonce) || (a3 == null ? void 0 : a3.getAttribute(`nonce`));
      r2 = (function(e4) {
        return Promise.all(e4.map((e5) => Promise.resolve(e5).then((e6) => ({
          status: `fulfilled`,
          value: e6
        }), (e6) => ({
          status: `rejected`,
          reason: e6
        }))));
      })(t2.map((t3) => {
        var r3;
        t3 = (function(e4, t4) {
          return new URL(e4, t4).href;
        })(t3, n2);
        let a4 = (r3 = t3, import.meta.resolve ? new URL(import.meta.resolve(r3)) : new URL(r3, import.meta.url)), s2 = a4.pathname.endsWith(`.css`);
        return ne(i, a4.href, () => {
          if (e3 === void 0) {
            e3 = {
              all: /* @__PURE__ */ new Set(),
              styles: /* @__PURE__ */ new Set()
            };
            let t5 = document.getElementsByTagName(`link`);
            for (let n4 = t5.length - 1; n4 >= 0; n4--) {
              let r5 = t5[n4];
              e3.all.add(r5.href), r5.rel === `stylesheet` && e3.styles.add(r5.href);
            }
          }
          let t4 = s2 ? e3.styles : e3.all, n3 = s2 ? _[a4.href] : void 0;
          if (!n3 && t4.has(a4.href)) return;
          let r4 = document.createElement(`link`);
          if (r4.rel = s2 ? `stylesheet` : `modulepreload`, s2 || (r4.as = `script`), r4.crossOrigin = ``, r4.href = a4.href, o2 && r4.setAttribute(`nonce`, o2), n3 && delete _[a4.href], (n3 == null ? void 0 : n3.isConnected) ? n3.replaceWith(r4) : document.head.appendChild(r4), s2) return new Promise((e4, t5) => {
            let n4 = (i2) => {
              r4.removeEventListener(`load`, n4), r4.removeEventListener(`error`, n4), i2.type === `error` ? (_[a4.href] = r4, t5(Error(`Unable to preload CSS for ${a4}`))) : e4(i2);
            };
            r4.addEventListener(`load`, n4), r4.addEventListener(`error`, n4);
          });
        });
      }).filter((e4) => e4 !== void 0));
    }
    function a2(e3) {
      let t3 = new Event(`vite:preloadError`, {
        cancelable: true
      });
      if (t3.payload = e3, window.dispatchEvent(t3), !t3.defaultPrevented) throw e3;
    }
    return r2.then((t3) => {
      for (let e3 of t3 || []) e3.status === `rejected` && a2(e3.reason);
      return e2().catch(a2);
    });
  };
  e = (e2, t2, n2) => ct(e2, t2, n2).then((e3) => e3 == null ? void 0 : e3());
  a = `FEDERATION_DEBUG`;
  o = (function(e2) {
    return e2[e2.UNKNOWN = 1] = `UNKNOWN`, e2[e2.CALCULATED = 2] = `CALCULATED`, e2[e2.NO_USE = 0] = `NO_USE`, e2;
  })({});
  function s() {
    return true;
  }
  function c() {
    return typeof process < `u` && {}.FEDERATION_DEBUG ? !!{}.FEDERATION_DEBUG : typeof FEDERATION_DEBUG < `u` && FEDERATION_DEBUG ? true : (function() {
      try {
        if (s() && window.localStorage) return !!localStorage.getItem(a);
      } catch {
      }
      return false;
    })();
  }
  var l = `[ Federation Runtime ]`, u = function(...e2) {
    return e2.length ? e2.reduce((e3, t2) => t2 ? e3 ? `${e3}:${t2}` : t2 : e3, ``) : ``;
  };
  function d(e2, t2) {
    if (`getPublicPath` in e2) {
      let n2;
      return n2 = e2.getPublicPath.startsWith(`function`) ? Function(`return ` + e2.getPublicPath)()() : Function(e2.getPublicPath)(), `${n2}${t2}`;
    }
    return `publicPath` in e2 ? !s() && (typeof navigator > `u` || (navigator == null ? void 0 : navigator.product) !== `ReactNative`) && `ssrPublicPath` in e2 && typeof e2.ssrPublicPath == `string` ? `${e2.ssrPublicPath}${t2}` : `${e2.publicPath}${t2}` : (console.warn(`Cannot get resource URL. If in debug mode, please ignore.`, e2, t2), ``);
  }
  var f = (e2) => {
    console.warn(`${l}: ${e2}`);
  };
  function p(e2) {
    try {
      return JSON.stringify(e2, null, 2);
    } catch {
      return ``;
    }
  }
  var m = (e2, t2) => {
    if (!e2) return t2;
    let n2 = ((e3) => {
      if (e3 === `.`) return ``;
      if (e3.startsWith(`./`)) return e3.replace(`./`, ``);
      if (e3.startsWith(`/`)) {
        let t3 = e3.slice(1);
        return t3.endsWith(`/`) ? t3.slice(0, -1) : t3;
      }
      return e3;
    })(e2);
    return n2 ? n2.endsWith(`/`) ? `${n2}${t2}` : `${n2}/${t2}` : t2;
  };
  function h(e2, t2 = {}) {
    var _a;
    let { remotes: n2 = {}, overrides: r2 = {}, version: i2 } = t2, a2, o2 = () => `publicPath` in e2.metaData ? (e2.metaData.publicPath === `auto` || e2.metaData.publicPath === ``) && i2 ? i2.replace(/#.*$/, ``).replace(/\?.*$/, ``).replace(/\/[^\/]+$/, `/`) : e2.metaData.publicPath : e2.metaData.getPublicPath, s2 = Object.keys(r2), c2 = {};
    Object.keys(n2).length || (c2 = ((_a = e2.remotes) == null ? void 0 : _a.reduce((e3, t3) => {
      let n3, i3 = t3.federationContainerName;
      return n3 = s2.includes(i3) ? r2[i3] : `version` in t3 ? t3.version : t3.entry, e3[i3] = {
        matchedVersion: n3
      }, e3;
    }, {})) || {}), Object.keys(n2).forEach((e3) => c2[e3] = {
      matchedVersion: s2.includes(e3) ? r2[e3] : n2[e3]
    });
    let { remoteEntry: { path: l2, name: u2, type: d2 }, types: f2 = {
      path: ``,
      name: ``,
      zip: ``,
      api: ``
    }, buildInfo: { buildVersion: p2 }, globalName: h2, ssrRemoteEntry: g2 } = e2.metaData, { exposes: _2 } = e2, v2 = {
      version: i2 || ``,
      buildVersion: p2,
      globalName: h2,
      remoteEntry: m(l2, u2),
      remoteEntryType: d2,
      remoteTypes: m(f2.path, f2.name),
      remoteTypesZip: f2.zip || ``,
      remoteTypesAPI: f2.api || ``,
      remotesInfo: c2,
      shared: e2 == null ? void 0 : e2.shared.map((e3) => ({
        assets: e3.assets,
        sharedName: e3.name,
        version: e3.version,
        ...e3.layer === void 0 ? {} : {
          layer: e3.layer
        },
        ...e3.shareScope === void 0 ? {} : {
          shareScope: e3.shareScope
        },
        usedExports: e3.referenceExports || []
      })),
      modules: _2 == null ? void 0 : _2.map((e3) => ({
        moduleName: e3.name,
        modulePath: e3.path,
        assets: e3.assets
      }))
    };
    if (`publicPath` in e2.metaData ? (a2 = {
      ...v2,
      publicPath: o2()
    }, typeof e2.metaData.ssrPublicPath == `string` && (a2.ssrPublicPath = e2.metaData.ssrPublicPath)) : a2 = {
      ...v2,
      getPublicPath: o2()
    }, g2) {
      let e3 = m(g2.path, g2.name);
      a2.ssrRemoteEntry = e3, a2.ssrRemoteEntryType = g2.type || `commonjs-module`;
    }
    return a2;
  }
  function g(e2) {
    return !!(`remoteEntry` in e2 && e2.remoteEntry.includes(`.json`));
  }
  var t = `[ Module Federation ]`, v = console, ee = [
    `logger.ts`,
    `logger.js`,
    `captureStackTrace`,
    `Logger.emit`,
    `Logger.log`,
    `Logger.info`,
    `Logger.warn`,
    `Logger.error`,
    `Logger.debug`
  ], te = class {
    constructor(e2, t2 = v) {
      this.prefix = e2, this.delegate = t2 ?? v;
    }
    setPrefix(e2) {
      this.prefix = e2;
    }
    setDelegate(e2) {
      this.delegate = e2 ?? v;
    }
    emit(e2, t2) {
      let n2 = this.delegate, r2 = c() ? (function() {
        try {
          let e3 = Error().stack;
          if (!e3) return;
          let [, ...t3] = e3.split(`
`), n3 = t3.filter((e4) => !ee.some((t4) => e4.includes(t4)));
          return n3.length ? `Stack trace:
${n3.slice(0, 5).join(`
`)}` : void 0;
        } catch {
        }
      })() : void 0, i2 = r2 ? [
        ...t2,
        r2
      ] : t2, a2 = (() => {
        switch (e2) {
          case `log`:
            return [
              `log`,
              `info`
            ];
          case `info`:
            return [
              `info`,
              `log`
            ];
          case `warn`:
            return [
              `warn`,
              `info`,
              `log`
            ];
          case `error`:
            return [
              `error`,
              `warn`,
              `log`
            ];
          default:
            return [
              `debug`,
              `log`
            ];
        }
      })();
      for (let e3 of a2) {
        let t3 = n2[e3];
        if (typeof t3 == `function`) {
          t3.call(n2, this.prefix, ...i2);
          return;
        }
      }
      for (let e3 of a2) {
        let t3 = v[e3];
        if (typeof t3 == `function`) {
          t3.call(v, this.prefix, ...i2);
          return;
        }
      }
    }
    log(...e2) {
      this.emit(`log`, e2);
    }
    warn(...e2) {
      this.emit(`warn`, e2);
    }
    error(...e2) {
      this.emit(`error`, e2);
    }
    success(...e2) {
      this.emit(`info`, e2);
    }
    info(...e2) {
      this.emit(`info`, e2);
    }
    ready(...e2) {
      this.emit(`info`, e2);
    }
    debug(...e2) {
      c() && this.emit(`debug`, e2);
    }
  };
  function n(e2) {
    return new te(e2);
  }
  n(t), (function(e2) {
    let t2 = new te(e2);
    return Object.defineProperty(t2, "__mf_infrastructure_logger__", {
      value: true,
      enumerable: false,
      configurable: false
    }), t2;
  })(t);
  async function re(e2, t2) {
    try {
      return await e2();
    } catch (e3) {
      !t2 && f(e3);
    }
  }
  function ie(e2, t2) {
    let n2 = /^(https?:)?\/\//i;
    return e2.replace(n2, ``).replace(/\/$/, ``) === t2.replace(n2, ``).replace(/\/$/, ``);
  }
  function ae(e2) {
    let t2 = null, n2 = true, r2 = 2e4, i2, a2 = document.getElementsByTagName(`script`);
    for (let r3 = 0; r3 < a2.length; r3++) {
      let i3 = a2[r3], o3 = i3.getAttribute(`src`);
      if (o3 && ie(o3, e2.url)) {
        t2 = i3, n2 = false;
        break;
      }
    }
    if (!t2) {
      let n3 = e2.attrs, i3;
      t2 = document.createElement(`script`), t2.type = (n3 == null ? void 0 : n3.type) === `module` ? `module` : `text/javascript`, e2.createScriptHook && ((i3 = e2.createScriptHook(e2.url, e2.attrs)) instanceof HTMLScriptElement ? t2 = i3 : typeof i3 == `object` && (`script` in i3 && i3.script && (t2 = i3.script), `timeout` in i3 && i3.timeout && (r2 = i3.timeout))), t2.src || (t2.src = e2.url), n3 && !i3 && Object.keys(n3).forEach((e3) => {
        t2 && (e3 === `async` || e3 === `defer` ? t2[e3] = n3[e3] : t2.getAttribute(e3) || t2.setAttribute(e3, n3[e3]));
      });
    }
    let o2 = null, s2 = typeof window < `u` ? (t3) => {
      if (t3.filename && ie(t3.filename, e2.url)) {
        let n3 = Error(`ScriptExecutionError: Script "${e2.url}" loaded but threw a runtime error during execution: ${t3.message} (${t3.filename}:${t3.lineno}:${t3.colno})`);
        n3.name = `ScriptExecutionError`, o2 = n3;
      }
    } : null;
    s2 && window.addEventListener(`error`, s2);
    let c2 = async (n3, r3) => {
      clearTimeout(i2), s2 && window.removeEventListener(`error`, s2);
      let a3 = () => {
        if ((r3 == null ? void 0 : r3.type) === `error`) {
          let t3 = Error((r3 == null ? void 0 : r3.isTimeout) ? `ScriptNetworkError: Script "${e2.url}" timed out.` : `ScriptNetworkError: Failed to load script "${e2.url}" - the script URL is unreachable or the server returned an error (network failure, 404, CORS, etc.)`);
          t3.name = `ScriptNetworkError`, (e2 == null ? void 0 : e2.onErrorCallback) && (e2 == null ? void 0 : e2.onErrorCallback(t3));
        } else o2 ? (e2 == null ? void 0 : e2.onErrorCallback) && (e2 == null ? void 0 : e2.onErrorCallback(o2)) : (e2 == null ? void 0 : e2.cb) && (e2 == null ? void 0 : e2.cb());
      };
      if (t2 && (t2.onerror = null, t2.onload = null, re(() => {
        let { needDeleteScript: n4 = true } = e2;
        n4 && (t2 == null ? void 0 : t2.parentNode) && t2.parentNode.removeChild(t2);
      }), n3 && typeof n3 == `function`)) {
        let e3 = n3(r3);
        if (e3 instanceof Promise) {
          let t3 = await e3;
          return a3(), t3;
        }
        return a3(), e3;
      }
      a3();
    };
    return t2.onerror = c2.bind(null, t2.onerror), t2.onload = c2.bind(null, t2.onload), i2 = setTimeout(() => {
      c2(null, {
        type: `error`,
        isTimeout: true
      });
    }, r2), {
      script: t2,
      needAttach: n2
    };
  }
  function oe(e2) {
    return JSON.stringify([
      `sharedName` in e2 ? e2.sharedName : e2.name,
      e2.version,
      e2.layer
    ]);
  }
  var se = (e2, t2, n2, r2) => {
    let i2 = [
      `${[
        t2[e2]
      ]} #${e2}`
    ];
    return n2 && i2.push(`args: ${JSON.stringify(n2)}`), i2.push(`View the docs to see how to solve: https://module-federation.io/guide/troubleshooting/${e2.split(`-`)[0].toLowerCase()}#${e2.toLowerCase()}`), r2 && i2.push(`Original Error Message:
 ${r2}`), i2.join(`
`);
  }, y = `[ Federation Runtime ]`, ce = n(y);
  function b(e2, t2, n2, r2, i2) {
    e2 || (n2 === void 0 ? x(t2) : x(t2, n2, r2, void 0, i2));
  }
  function x(e2, t2, n2, r2, i2) {
    if (t2 !== void 0) return (function(e3, t3, n3, r3, i3, a2) {
      return r3(se(e3, t3, n3, i3));
    })(e2, t2, n2 ?? {}, (e3) => {
      throw Error(`${y}: ${e3}`);
    }, r2, i2);
    throw e2 instanceof Error ? (e2.message.startsWith(y) || (e2.message = `${y}: ${e2.message}`), e2) : Error(`${y}: ${e2}`);
  }
  function S(e2) {
    e2 instanceof Error && (e2.message.startsWith(y) || (e2.message = `${y}: ${e2.message}`)), ce.warn(e2);
  }
  function C(e2) {
    return `version` in e2 && e2.version ? `${e2.name}:${e2.version}` : `entry` in e2 && e2.entry ? `${e2.name}:${e2.entry}` : `${e2.name}`;
  }
  function le(e2) {
    return e2.entry !== void 0;
  }
  function ue(e2) {
    return !e2.entry.includes(`.json`);
  }
  function de(e2) {
    return e2 && typeof e2 == `object`;
  }
  var et = Object.prototype.toString;
  function tt(e2) {
    return et.call(e2) === `[object Object]`;
  }
  function nt(e2) {
    return Array.isArray(e2) ? e2 : [
      e2
    ];
  }
  function rt(e2) {
    return `remoteEntry` in e2 ? {
      url: e2.remoteEntry,
      type: e2.remoteEntryType,
      globalName: e2.globalName
    } : {
      url: ``,
      type: `global`,
      globalName: ``
    };
  }
  var it = (e2, t2) => {
    let n2;
    return n2 = e2.endsWith(`/`) ? e2.slice(0, -1) : e2, t2.startsWith(`.`) && (t2 = t2.slice(1)), n2 += t2;
  }, at = 2e3, w = typeof globalThis == `object` ? globalThis : window, T = (() => {
    try {
      return document.defaultView;
    } catch {
      return w;
    }
  })(), E = T;
  function ot(e2, t2, n2) {
    Object.defineProperty(e2, t2, {
      value: n2,
      configurable: false,
      writable: true
    });
  }
  function st(e2, t2) {
    return Object.hasOwnProperty.call(e2, t2);
  }
  st(w, `__GLOBAL_LOADING_REMOTE_ENTRY__`) || ot(w, `__GLOBAL_LOADING_REMOTE_ENTRY__`, {});
  var D = w.__GLOBAL_LOADING_REMOTE_ENTRY__;
  function r(e2) {
    var _a, _b, _c, _d, _e, _f, _g;
    st(e2, `__VMOK__`) && !st(e2, `__FEDERATION__`) && ot(e2, `__FEDERATION__`, e2.__VMOK__), st(e2, `__FEDERATION__`) || (ot(e2, `__FEDERATION__`, {
      __GLOBAL_PLUGIN__: [],
      __INSTANCES__: [],
      moduleInfo: {},
      __SHARE__: {},
      __MANIFEST_LOADING__: {},
      __PRELOADED_MAP__: /* @__PURE__ */ new Map(),
      __PRELOADED_ASSETS__: /* @__PURE__ */ new Set()
    }), ot(e2, `__VMOK__`, e2.__FEDERATION__)), (_a = e2.__FEDERATION__).__GLOBAL_PLUGIN__ ?? (_a.__GLOBAL_PLUGIN__ = []), (_b = e2.__FEDERATION__).__INSTANCES__ ?? (_b.__INSTANCES__ = []), (_c = e2.__FEDERATION__).moduleInfo ?? (_c.moduleInfo = {}), (_d = e2.__FEDERATION__).__SHARE__ ?? (_d.__SHARE__ = {}), (_e = e2.__FEDERATION__).__MANIFEST_LOADING__ ?? (_e.__MANIFEST_LOADING__ = {}), (_f = e2.__FEDERATION__).__PRELOADED_MAP__ ?? (_f.__PRELOADED_MAP__ = /* @__PURE__ */ new Map()), (_g = e2.__FEDERATION__).__PRELOADED_ASSETS__ ?? (_g.__PRELOADED_ASSETS__ = /* @__PURE__ */ new Set());
  }
  r(w), r(T);
  function lt(e2) {
    w.__FEDERATION__.__INSTANCES__.push(e2);
  }
  function ut() {
    return w.__FEDERATION__.__DEBUG_CONSTRUCTOR__;
  }
  function dt(e2, t2 = c()) {
    t2 && (w.__FEDERATION__.__DEBUG_CONSTRUCTOR__ = e2, w.__FEDERATION__.__DEBUG_CONSTRUCTOR_VERSION__ = `2.9.7`);
  }
  function O(e2, t2) {
    if (typeof t2 == `string`) {
      if (e2[t2]) return {
        value: e2[t2],
        key: t2
      };
      {
        let n2 = Object.keys(e2);
        for (let r2 of n2) {
          let [n3, i2] = r2.split(`:`), a2 = `${n3}:${t2}`, o2 = e2[a2];
          if (o2) return {
            value: o2,
            key: a2
          };
        }
        return {
          value: void 0,
          key: t2
        };
      }
    }
    x(`getInfoWithoutType: "key" must be a string, got ${typeof t2} (${JSON.stringify(t2)}).`);
  }
  var en = () => T.__FEDERATION__.moduleInfo, tn = (e2, t2) => {
    let n2 = O(t2, C(e2)).value;
    if (n2 && !n2.version && `version` in e2 && e2.version && (n2.version = e2.version), n2) return n2;
    if (`version` in e2 && e2.version) {
      let { version: t3, ...n3 } = e2, r2 = C(n3), i2 = O(T.__FEDERATION__.moduleInfo, r2).value;
      if ((i2 == null ? void 0 : i2.version) === t3) return i2;
    }
  }, k = (e2) => tn(e2, T.__FEDERATION__.moduleInfo), nn = (e2, t2) => {
    let n2 = C(e2);
    return T.__FEDERATION__.moduleInfo[n2] = t2, T.__FEDERATION__.moduleInfo;
  }, rn = (e2) => (T.__FEDERATION__.moduleInfo = {
    ...T.__FEDERATION__.moduleInfo,
    ...e2
  }, () => {
    let t2 = Object.keys(e2);
    for (let e3 of t2) delete T.__FEDERATION__.moduleInfo[e3];
  }), an = (e2, t2) => {
    let n2 = t2 || `__FEDERATION_${e2}:custom__`;
    return {
      remoteEntryKey: n2,
      entryExports: w[n2]
    };
  }, on = (e2) => {
    let { __GLOBAL_PLUGIN__: t2 } = T.__FEDERATION__;
    e2.forEach((e3) => {
      t2.findIndex((t3) => t3.name === e3.name) === -1 ? t2.push(e3) : S(`The plugin ${e3.name} has been registered.`);
    });
  }, sn = () => T.__FEDERATION__.__GLOBAL_PLUGIN__, cn = (e2) => w.__FEDERATION__.__PRELOADED_MAP__.get(e2), ln = (e2) => w.__FEDERATION__.__PRELOADED_MAP__.set(e2, true), un = (e2) => w.__FEDERATION__.__PRELOADED_ASSETS__.has(e2), dn = (e2) => {
    let t2 = w.__FEDERATION__.__PRELOADED_ASSETS__;
    if (t2.add(e2), t2.size > at) {
      let e3 = t2.values().next().value;
      e3 !== void 0 && t2.delete(e3);
    }
  }, er = `[0-9A-Za-z-]+`, tr = `(?:\\+(${er}(?:\\.${er})*))`, A = `0|[1-9]\\d*`, nr = `[0-9]+`, rr = `\\d*[a-zA-Z-][a-zA-Z0-9-]*`, ir = `(?:${nr}|${rr})`, ar = `(?:-?(${ir}(?:\\.${ir})*))`, or = `(?:${A}|${rr})`, sr = `(?:-(${or}(?:\\.${or})*))`, cr = `${A}|x|X|\\*`, j = `[v=\\s]*(${cr})(?:\\.(${cr})(?:\\.(${cr})(?:${sr})?${tr}?)?)?`, lr = `^\\s*(${j})\\s+-\\s+(${j})\\s*$`, ur = `[v=\\s]*(${nr})\\.(${nr})\\.(${nr})${ar}?${tr}?`, dr = `((?:<|>)?=?)`, ei = `(\\s*)${dr}\\s*(${ur}|${j})`, ti = `(?:~>?)`, ni = `(\\s*)${ti}\\s+`, ri = `(?:\\^)`, ii = `(\\s*)${ri}\\s+`, ai = `(<|>)?=?\\s*\\*`, oi = `^${ri}${j}$`, si = `v?(${A})\\.(${A})\\.(${A})${sr}?${tr}?`, ci = `^${ti}${j}$`, li = `^${dr}\\s*${j}$`, ui = `^${dr}\\s*(${si})$|^$`, di = `^\\s*>=\\s*0.0.0\\s*$`;
  function M(e2) {
    return new RegExp(e2);
  }
  function N(e2) {
    return !e2 || e2.toLowerCase() === `x` || e2 === `*`;
  }
  function ea(...e2) {
    return (t2) => e2.reduce((e3, t3) => t3(e3), t2);
  }
  function ta(e2) {
    return e2.match(M(ui));
  }
  function na(e2, t2, n2, r2) {
    let i2 = `${e2}.${t2}.${n2}`;
    return r2 ? `${i2}-${r2}` : i2;
  }
  function ra(e2) {
    return e2.replace(M(lr), (e3, t2, n2, r2, i2, a2, o2, s2, c2, l2, u2, d2) => (t2 = N(n2) ? `` : N(r2) ? `>=${n2}.0.0` : N(i2) ? `>=${n2}.${r2}.0` : `>=${t2}`, s2 = N(c2) ? `` : N(l2) ? `<${Number(c2) + 1}.0.0-0` : N(u2) ? `<${c2}.${Number(l2) + 1}.0-0` : d2 ? `<=${c2}.${l2}.${u2}-${d2}` : `<=${s2}`, `${t2} ${s2}`.trim()));
  }
  function ia(e2) {
    return e2.replace(M(ei), `$1$2$3`);
  }
  function aa(e2) {
    return e2.replace(M(ni), `$1~`);
  }
  function oa(e2) {
    return e2.replace(M(ii), `$1^`);
  }
  function sa(e2) {
    return e2.trim().split(/\s+/).map((e3) => e3.replace(M(oi), (e4, t2, n2, r2, i2) => N(t2) ? `` : N(n2) ? `>=${t2}.0.0 <${Number(t2) + 1}.0.0-0` : N(r2) ? t2 === `0` ? `>=${t2}.${n2}.0 <${t2}.${Number(n2) + 1}.0-0` : `>=${t2}.${n2}.0 <${Number(t2) + 1}.0.0-0` : i2 ? t2 === `0` ? n2 === `0` ? `>=${t2}.${n2}.${r2}-${i2} <${t2}.${n2}.${Number(r2) + 1}-0` : `>=${t2}.${n2}.${r2}-${i2} <${t2}.${Number(n2) + 1}.0-0` : `>=${t2}.${n2}.${r2}-${i2} <${Number(t2) + 1}.0.0-0` : t2 === `0` ? n2 === `0` ? `>=${t2}.${n2}.${r2} <${t2}.${n2}.${Number(r2) + 1}-0` : `>=${t2}.${n2}.${r2} <${t2}.${Number(n2) + 1}.0-0` : `>=${t2}.${n2}.${r2} <${Number(t2) + 1}.0.0-0`)).join(` `);
  }
  function ca(e2) {
    return e2.trim().split(/\s+/).map((e3) => e3.replace(M(ci), (e4, t2, n2, r2, i2) => N(t2) ? `` : N(n2) ? `>=${t2}.0.0 <${Number(t2) + 1}.0.0-0` : N(r2) ? `>=${t2}.${n2}.0 <${t2}.${Number(n2) + 1}.0-0` : i2 ? `>=${t2}.${n2}.${r2}-${i2} <${t2}.${Number(n2) + 1}.0-0` : `>=${t2}.${n2}.${r2} <${t2}.${Number(n2) + 1}.0-0`)).join(` `);
  }
  function la(e2) {
    return e2.split(/\s+/).map((e3) => e3.trim().replace(M(li), (e4, t2, n2, r2, i2, a2) => {
      let o2 = N(n2), s2 = o2 || N(r2), c2 = s2 || N(i2);
      return t2 === `=` && c2 && (t2 = ``), a2 = ``, o2 ? t2 === `>` || t2 === `<` ? `<0.0.0-0` : `*` : t2 && c2 ? (s2 && (r2 = 0), i2 = 0, t2 === `>` ? (t2 = `>=`, s2 ? (n2 = Number(n2) + 1, i2 = r2 = 0) : (r2 = Number(r2) + 1, i2 = 0)) : t2 === `<=` && (t2 = `<`, s2 ? n2 = Number(n2) + 1 : r2 = Number(r2) + 1), t2 === `<` && (a2 = `-0`), `${t2 + n2}.${r2}.${i2}${a2}`) : s2 ? `>=${n2}.0.0${a2} <${Number(n2) + 1}.0.0-0` : c2 ? `>=${n2}.${r2}.0${a2} <${n2}.${Number(r2) + 1}.0-0` : e4;
    })).join(` `);
  }
  function ua(e2) {
    return e2.trim().replace(M(ai), ``);
  }
  function da(e2) {
    return e2.trim().replace(M(di), ``);
  }
  function eo(e2, t2) {
    return e2 = Number(e2) || e2, t2 = Number(t2) || t2, e2 > t2 ? 1 : e2 === t2 ? 0 : -1;
  }
  function to(e2, t2) {
    return eo(e2.major, t2.major) || eo(e2.minor, t2.minor) || eo(e2.patch, t2.patch) || (function(e3, t3) {
      let { preRelease: n2 } = e3, { preRelease: r2 } = t3;
      if (n2 === void 0 && r2) return 1;
      if (n2 && r2 === void 0) return -1;
      if (n2 === void 0 && r2 === void 0) return 0;
      for (let e4 = 0, t4 = n2.length; e4 <= t4; e4++) {
        let t5 = n2[e4], i2 = r2[e4];
        if (t5 !== i2) return t5 === void 0 && i2 === void 0 ? 0 : t5 ? i2 ? eo(t5, i2) : -1 : 1;
      }
      return 0;
    })(e2, t2);
  }
  function no(e2, t2) {
    return e2.version === t2.version;
  }
  function ro(e2, t2) {
    switch (e2.operator) {
      case ``:
      case `=`:
        return no(e2, t2);
      case `>`:
        return to(e2, t2) < 0;
      case `>=`:
        return no(e2, t2) || to(e2, t2) < 0;
      case `<`:
        return to(e2, t2) > 0;
      case `<=`:
        return no(e2, t2) || to(e2, t2) > 0;
      case void 0:
        return true;
      default:
        return false;
    }
  }
  function io(e2) {
    return ea(sa, ca, la, ua)(e2);
  }
  function ao(e2) {
    return ea(ra, ia, aa, oa)(e2.trim()).split(/\s+/).join(` `);
  }
  function P(e2, t2) {
    if (!e2) return false;
    let n2 = ta(e2);
    if (!n2) return false;
    let [, r2, , i2, a2, o2, s2] = n2, c2 = {
      operator: r2,
      version: na(i2, a2, o2, s2),
      major: i2,
      minor: a2,
      patch: o2,
      preRelease: s2 == null ? void 0 : s2.split(`.`)
    }, l2 = t2.split(`||`);
    for (let e3 of l2) {
      let t3 = e3.trim();
      if (!t3 || t3 === `*` || t3 === `x`) return true;
      try {
        let e4 = ao(t3);
        if (!e4.trim()) return true;
        let n3 = e4.split(` `).map((e5) => io(e5)).join(` `);
        if (!n3.trim()) return true;
        let r3 = n3.split(/\s+/).map((e5) => da(e5)).filter(Boolean);
        if (r3.length === 0) continue;
        let i3 = true;
        for (let e5 of r3) {
          let t4 = ta(e5);
          if (!t4) {
            i3 = false;
            break;
          }
          let [, n4, , r4, a3, o3, s3] = t4;
          if (!ro({
            operator: n4,
            version: na(r4, a3, o3, s3),
            major: r4,
            minor: a3,
            patch: o3,
            preRelease: s3 == null ? void 0 : s3.split(`.`)
          }, c2)) {
            i3 = false;
            break;
          }
        }
        if (i3) return true;
      } catch (e4) {
        console.error(`[semver] Error processing range part "${t3}":`, e4);
      }
    }
    return false;
  }
  var oo = `default`, so = `global`, F = /* @__PURE__ */ Symbol.for(`module-federation.share-scope.layers`);
  function I(e2, t2) {
    return Object.prototype.hasOwnProperty.call(e2, t2) ? e2[t2] : void 0;
  }
  function L(e2, t2, n2) {
    return Object.defineProperty(e2, t2, {
      value: n2,
      enumerable: true,
      configurable: true,
      writable: true
    }), n2;
  }
  function R(e2, t2, n2, r2 = false) {
    if (!e2) return;
    if (n2 == null) return I(e2, t2) ?? (r2 ? L(e2, t2, {}) : void 0);
    let i2 = e2[F];
    !i2 && r2 && (i2 = /* @__PURE__ */ new Map(), Object.defineProperty(e2, F, {
      value: i2,
      configurable: true
    }));
    let a2 = i2 == null ? void 0 : i2.get(t2);
    !a2 && r2 && (a2 = /* @__PURE__ */ new Map(), i2.set(t2, a2));
    let o2 = a2 == null ? void 0 : a2.get(n2);
    return !o2 && r2 && (o2 = {}, a2.set(n2, o2)), o2;
  }
  function co(e2) {
    let t2 = Object.entries(e2).map(([e3, t3]) => ({
      pkgName: e3,
      layer: void 0,
      versions: t3
    }));
    for (let [n2, r2] of e2[F] || []) for (let [e3, i2] of r2) t2.push({
      pkgName: n2,
      layer: e3,
      versions: i2
    });
    return t2;
  }
  function lo(e2, t2, n2, r2) {
    let i2 = R(e2, t2, n2);
    if (!i2 || (delete i2[r2], Object.keys(i2).length)) return;
    if (n2 === void 0) {
      delete e2[t2];
      return;
    }
    let a2 = e2[F], o2 = a2 == null ? void 0 : a2.get(t2);
    o2 == null ? void 0 : o2.delete(n2), (o2 == null ? void 0 : o2.size) || (a2 == null ? void 0 : a2.delete(t2)), (a2 == null ? void 0 : a2.size) || delete e2[F];
  }
  function uo(e2, t2, n2, r2) {
    var _a, _b;
    let i2;
    return i2 = `get` in e2 ? e2.get : `lib` in e2 ? () => Promise.resolve(e2.lib) : () => Promise.resolve(() => {
      x(`Cannot get shared "${n2}" from "${t2}": neither "get" nor "lib" is provided in the share config.`);
    }), ((_a = e2.shareConfig) == null ? void 0 : _a.eager) && ((_b = e2.treeShaking) == null ? void 0 : _b.mode) && x(`Invalid shared config for "${n2}" from "${t2}": cannot use both "eager: true" and "treeShaking.mode" simultaneously. Choose one strategy.`), {
      deps: [],
      useIn: [],
      from: t2,
      loading: null,
      ...e2,
      shareConfig: {
        requiredVersion: `^${e2.version}`,
        singleton: false,
        eager: false,
        strictVersion: false,
        ...e2.shareConfig
      },
      get: i2,
      loaded: (e2 == null ? void 0 : e2.loaded) || `lib` in e2 ? true : void 0,
      version: e2.version ?? `0`,
      scope: Array.isArray(e2.scope) ? e2.scope : [
        e2.scope ?? `default`
      ],
      strategy: (e2.strategy ?? r2) || `version-first`,
      treeShaking: e2.treeShaking ? {
        ...e2.treeShaking,
        mode: e2.treeShaking.mode ?? `server-calc`,
        status: e2.treeShaking.status ?? o.UNKNOWN,
        useIn: []
      } : void 0
    };
  }
  function es(e2, t2) {
    let n2 = t2.shared || {}, r2 = t2.name, i2 = {};
    for (let [e3, a3] of Object.entries(n2)) L(i2, e3, nt(a3).map((n3) => uo(n3, r2, e3, t2.shareStrategy)));
    let a2 = {
      ...e2.shared
    };
    return Object.keys(i2).forEach((e3) => {
      I(a2, e3) ? i2[e3].forEach((t3) => {
        a2[e3].find((e4) => e4.version === t3.version && (e4.shareConfig.layer ?? void 0) === (t3.shareConfig.layer ?? void 0)) || a2[e3].push(t3);
      }) : L(a2, e3, i2[e3]);
    }), {
      allShareInfos: a2,
      newShareInfos: i2
    };
  }
  function z(e2, t2) {
    if (!e2) return false;
    let { status: n2, mode: r2 } = e2;
    return n2 === o.NO_USE ? false : n2 === o.CALCULATED ? true : r2 === `runtime-infer` ? !t2 || ns(e2, t2) : false;
  }
  function B(e2, t2) {
    let n2 = (e3) => {
      if (!Number.isNaN(Number(e3))) {
        let t3 = e3.split(`.`), n3 = e3;
        for (let e4 = 0; e4 < 3 - t3.length; e4++) n3 += `.0`;
        return n3;
      }
      return e3;
    };
    return !!P(n2(e2), `<=${n2(t2)}`);
  }
  var V = (e2, t2) => {
    let n2 = t2 || function(e3, t3) {
      return B(e3, t3);
    };
    return Object.keys(e2).reduce((e3, t3) => !e3 || n2(e3, t3) || e3 === `0` ? t3 : e3, 0);
  }, ts = (e2) => !!e2.loaded || typeof e2.lib == `function`, ns = (e2, t2) => {
    if (!e2 || !t2) return false;
    let { usedExports: n2 } = e2;
    return n2 ? !!t2.every((e3) => n2.includes(e3)) : false;
  };
  function rs(e2, t2) {
    let n2 = ``, r2 = z(t2), i2 = function(t3, n3) {
      return r2 ? e2[t3].treeShaking ? e2[n3].treeShaking ? !ts(e2[t3].treeShaking) && B(t3, n3) : false : true : !ts(e2[t3]) && B(t3, n3);
    };
    if (r2) {
      if (n2 = V(e2, i2)) return {
        version: n2,
        useTreesShaking: r2
      };
      r2 = false;
    }
    return {
      version: V(e2, i2),
      useTreesShaking: r2
    };
  }
  var H = (e2) => ts(e2) || !!e2.loading;
  function is(e2, t2) {
    let n2 = ``, r2 = z(t2), i2 = function(t3, n3) {
      if (r2) {
        if (!e2[t3].treeShaking) return true;
        if (!e2[n3].treeShaking) return false;
        if (H(e2[n3].treeShaking)) return !H(e2[t3].treeShaking) || !!B(t3, n3);
        if (H(e2[t3].treeShaking)) return false;
      }
      return H(e2[n3]) ? !H(e2[t3]) || !!B(t3, n3) : !H(e2[t3]) && B(t3, n3);
    };
    if (r2) {
      if (n2 = V(e2, i2)) return {
        version: n2,
        useTreesShaking: r2
      };
      r2 = false;
    }
    return {
      version: V(e2, i2),
      useTreesShaking: r2
    };
  }
  function as(e2) {
    return e2 === `loaded-first` ? is : rs;
  }
  function os(e2, t2, n2, r2, i2) {
    if (!e2) return;
    let { shareConfig: a2, scope: o2 = oo, strategy: s2, treeShaking: c2 } = n2, l2 = Array.isArray(o2) ? o2 : [
      o2
    ];
    for (let o3 of l2) {
      let l3 = a2 == null ? void 0 : a2.layer, u2 = I(e2, o3), d2 = R(u2, t2, l3), f2 = d2 && Object.keys(d2).length || l3 == null ? d2 : R(u2, t2);
      if (a2 && f2 && Object.keys(f2).length) {
        let { requiredVersion: u3 } = a2, { version: d3, useTreesShaking: p2 } = as(s2)(f2, c2), m2 = () => {
          let e3 = h2.shareScopeMap[o3][t2], r3 = e3[d3];
          if (a2.singleton) {
            if (typeof u3 == `string` && !P(d3, u3)) {
              let e4 = `Version ${d3} from ${d3 && r3.from} of shared singleton module ${t2} does not satisfy the requirement of ${n2.from} which needs ${u3})`;
              a2.strictVersion ? x(e4) : S(e4);
            }
            return {
              shared: r3,
              useTreesShaking: p2
            };
          }
          {
            if (u3 === false || u3 === `*` || P(d3, u3)) return {
              shared: r3,
              useTreesShaking: p2
            };
            let t3 = z(c2);
            if (t3) {
              for (let [n3, r4] of Object.entries(e3)) if (z(r4.treeShaking, c2 == null ? void 0 : c2.usedExports) && P(n3, u3)) return {
                shared: r4,
                useTreesShaking: t3
              };
            }
            for (let [t4, n3] of Object.entries(e3)) if (P(t4, u3)) return {
              shared: n3,
              useTreesShaking: false
            };
          }
        }, h2 = {
          shareScopeMap: l3 == null ? e2 : {
            ...e2,
            [o3]: {
              ...e2[o3],
              [t2]: f2
            }
          },
          scope: o3,
          pkgName: t2,
          version: d3,
          GlobalFederation: E.__FEDERATION__,
          shareInfo: n2,
          resolver: m2,
          loadContext: i2
        };
        return (r2.emit(h2) || h2).resolver();
      }
    }
  }
  function ss() {
    return E.__FEDERATION__.__SHARE__;
  }
  function cs(e2) {
    var _a, _b;
    let { pkgName: t2, extraOptions: n2, shareInfos: r2 } = e2, i2 = (n2 == null ? void 0 : n2.resolver) ?? ((e3) => {
      if (!e3) return;
      let t3 = /* @__PURE__ */ Object.create(null);
      return e3.forEach((e4) => {
        t3[e4.version] = e4;
      }), t3[V(t3, function(e4, n3) {
        return !ts(t3[e4]) && B(e4, n3);
      })];
    }), a2 = (e3) => typeof e3 == `object` && !!e3 && !Array.isArray(e3), o2 = (...e3) => {
      let t3 = {};
      for (let n3 of e3) if (n3) for (let [e4, r3] of Object.entries(n3)) {
        let n4 = t3[e4];
        a2(n4) && a2(r3) ? t3[e4] = o2(n4, r3) : r3 !== void 0 && (t3[e4] = r3);
      }
      return t3;
    }, s2 = (_b = (_a = n2 == null ? void 0 : n2.customShareInfo) == null ? void 0 : _a.shareConfig) == null ? void 0 : _b.layer, c2 = r2[t2], l2 = c2 == null ? void 0 : c2.filter((e3) => (e3.shareConfig.layer ?? void 0) === (s2 ?? void 0));
    return o2(i2((l2 == null ? void 0 : l2.length) || s2 == null ? l2 : c2 == null ? void 0 : c2.filter((e3) => e3.shareConfig.layer == null)), n2 == null ? void 0 : n2.customShareInfo);
  }
  var U = (e2, t2) => {
    e2.useIn || (e2.useIn = []), (function(e3, t3) {
      return e3.findIndex((e4) => e4 === t3) === -1 && e3.push(t3), e3;
    })(e2.useIn, t2);
  };
  function ls(e2, t2) {
    return t2 && e2.treeShaking ? e2.treeShaking : e2;
  }
  function us(e2, t2) {
    return !t2 || t2 === `.` ? e2 : `${e2}/${t2.replace(/^\.\//, ``)}`;
  }
  function ds(e2, t2) {
    for (let n2 of e2) {
      let e3 = t2.startsWith(n2.name), r2 = t2.replace(n2.name, ``);
      if (e3) {
        if (r2.startsWith(`/`)) {
          let e4 = n2.name;
          return r2 = `.${r2}`, {
            pkgNameOrAlias: e4,
            expose: r2,
            remote: n2
          };
        }
        if (r2 === ``) return {
          pkgNameOrAlias: n2.name,
          expose: `.`,
          remote: n2
        };
      }
      let i2 = n2.alias && t2.startsWith(n2.alias), a2 = n2.alias && t2.replace(n2.alias, ``);
      if (n2.alias && i2) {
        if (a2 && a2.startsWith(`/`)) {
          let e4 = n2.alias;
          return a2 = `.${a2}`, {
            pkgNameOrAlias: e4,
            expose: a2,
            remote: n2
          };
        }
        if (a2 === ``) return {
          pkgNameOrAlias: n2.alias,
          expose: `.`,
          remote: n2
        };
      }
    }
  }
  var ec = `RUNTIME-001`, tc = `RUNTIME-002`, nc = `RUNTIME-003`, rc = `RUNTIME-004`, ic = `RUNTIME-005`, ac = `RUNTIME-006`, oc = `RUNTIME-007`, sc = `RUNTIME-008`, cc = `RUNTIME-010`, lc = `RUNTIME-011`, uc = `RUNTIME-013`, dc = `RUNTIME-014`, el = `RUNTIME-015`, W = {
    [ec]: `Failed to get remoteEntry exports.`,
    [tc]: `The remote entry interface does not contain "init"`,
    [nc]: `Failed to get manifest.`,
    [rc]: `Failed to locate remote.`,
    [ic]: `Invalid loadShareSync function call from bundler runtime`,
    [ac]: `Invalid loadShareSync function call from runtime`,
    [oc]: `Failed to get remote snapshot.`,
    [sc]: `Failed to load script resources.`,
    "RUNTIME-009": `Please call createInstance first.`,
    [cc]: `The name option cannot be changed after initialization. If you want to create a new instance with a different name, please use "createInstance" api.`,
    [lc]: `The remoteEntry URL is missing from the remote snapshot.`,
    "RUNTIME-012": `The getter for the shared module is not a function. This may be caused by setting "shared.import: false" without the host providing the corresponding lib.`,
    [uc]: `The manifest is not a valid Module Federation manifest.`,
    [dc]: `The remote does not expose the requested module.`,
    [el]: `Remote container initialization failed.`
  }, tl = {
    "TYPE-001": `Failed to generate type declaration. Execute the below cmd to reproduce and fix the error.`
  }, nl = {
    "BUILD-001": `Failed to find expose module.`,
    "BUILD-002": `PublicPath is required in prod mode.`
  };
  ({
    ...W,
    ...tl,
    ...nl
  });
  var rl = `.then(callbacks[0]).catch(callbacks[1])`, il = /* @__PURE__ */ new WeakMap(), al = [
    `Failed to fetch dynamically imported module`,
    `Importing a module script failed`,
    `error loading dynamically imported module`
  ];
  function ol(e2) {
    return e2 === `esm` || e2 === `module`;
  }
  async function sl({ entry: e2, remoteEntryExports: t2, name: n2, getEntryUrl: r2 }) {
    return new Promise((i2, a2) => {
      let o2 = (e3) => {
        if ((function(e4) {
          return e4 instanceof TypeError && al.some((t3) => e4.message.includes(t3));
        })(e3)) {
          let t3 = e3 instanceof Error ? e3.message : String(e3);
          try {
            x(sc, W, {
              remoteName: n2,
              resourceUrl: s2
            }, t3);
          } catch (e4) {
            a2(e4);
            return;
          }
        }
        a2(e3);
      }, s2 = r2 ? r2(e2) : e2;
      try {
        t2 ? i2(t2) : typeof FEDERATION_ALLOW_NEW_FUNCTION < `u` ? Function(`callbacks`, `import("${s2}")${rl}`)([
          i2,
          o2
        ]) : import(s2).then(async (m2) => {
          await m2.__tla;
          return m2;
        }).then(i2).catch(o2);
      } catch (e3) {
        x(`Failed to load ESM entry from "${s2}". ${e3 instanceof Error ? e3.message : String(e3)}`);
      }
    });
  }
  async function cl({ entry: e2, remoteEntryExports: t2 }) {
    return new Promise((n2, r2) => {
      try {
        t2 ? n2(t2) : typeof __system_context__ > `u` ? System.import(e2).then(n2).catch(r2) : Function(`callbacks`, `System.import("${e2}")${rl}`)([
          n2,
          r2
        ]);
      } catch (t3) {
        x(`Failed to load SystemJS entry from "${e2}". ${t3 instanceof Error ? t3.message : String(t3)}`);
      }
    });
  }
  async function ll({ name: e2, globalName: t2, entry: n2, remoteInfo: r2, loaderHook: i2, getEntryUrl: a2, resourceContext: o2 }) {
    let { entryExports: s2 } = an(e2, t2);
    if (s2) return s2;
    let c2 = a2 ? a2(n2) : n2;
    return (function(e3, t3) {
      let { attrs: n3 = {}, createScriptHook: r3 } = t3;
      return new Promise((t4, i3) => {
        let { script: a3, needAttach: o3 } = ae({
          url: e3,
          cb: t4,
          onErrorCallback: i3,
          attrs: {
            fetchpriority: `high`,
            ...n3
          },
          createScriptHook: r3,
          needDeleteScript: true
        });
        o3 && document.head.appendChild(a3);
      });
    })(c2, {
      attrs: {},
      createScriptHook: (e3, t3) => {
        let n3 = i2.lifecycle.createScript.emit({
          url: e3,
          attrs: t3,
          remoteInfo: r2,
          resourceContext: o2 ? {
            ...o2,
            url: e3
          } : void 0
        });
        if (n3 && (n3 instanceof HTMLScriptElement || `script` in n3 || `timeout` in n3)) return n3;
      }
    }).then(() => (function(e3, t3, n3) {
      let { remoteEntryKey: r3, entryExports: i3 } = an(e3, t3);
      return i3 || x(ec, W, {
        remoteName: e3,
        remoteEntryUrl: n3,
        remoteEntryKey: r3
      }), i3;
    })(e2, t2, n2), (t3) => {
      let n3 = t3 instanceof Error ? t3.message : String(t3);
      x(sc, W, {
        remoteName: e2,
        resourceUrl: c2
      }, n3);
    });
  }
  async function ul({ remoteInfo: e2, remoteEntryExports: t2, loaderHook: n2, getEntryUrl: r2, resourceContext: i2 }) {
    let { entry: a2, entryGlobalName: o2, name: s2, type: c2 } = e2;
    return ol(c2) ? sl({
      entry: a2,
      remoteEntryExports: t2,
      name: s2,
      getEntryUrl: r2
    }) : c2 === `system` ? cl({
      entry: a2,
      remoteEntryExports: t2
    }) : ll({
      entry: a2,
      globalName: o2,
      name: s2,
      remoteInfo: e2,
      loaderHook: n2,
      getEntryUrl: r2,
      resourceContext: i2
    });
  }
  function dl(e2) {
    let { entry: t2, name: n2 } = e2;
    return u(n2, t2);
  }
  async function eu(e2) {
    let { origin: t2, remoteEntryExports: n2, remoteInfo: r2, getEntryUrl: i2, resourceContext: a2, _inErrorHandling: o2 = false } = e2, s2 = dl(r2);
    if (n2) return await t2.loaderHook.lifecycle.afterLoadEntry.emit({
      origin: t2,
      remoteInfo: r2,
      remoteEntryExports: n2,
      resourceContext: a2,
      cached: true
    }), n2;
    if (!D[s2]) {
      let e3 = t2.remoteHandler.hooks.lifecycle.loadEntry, c3 = t2.loaderHook, l2 = e3.emit({
        origin: t2,
        loaderHook: c3,
        remoteInfo: r2,
        remoteEntryExports: n2,
        resourceContext: a2
      }).then((e4) => e4 || ul({
        remoteInfo: r2,
        remoteEntryExports: n2,
        loaderHook: c3,
        getEntryUrl: i2,
        resourceContext: a2
      })).then(async (e4) => (await t2.loaderHook.lifecycle.afterLoadEntry.emit({
        origin: t2,
        remoteInfo: r2,
        remoteEntryExports: e4,
        resourceContext: a2
      }), e4)).catch(async (e4) => {
        let i3 = e4 instanceof Error && e4.message.includes(`ScriptExecutionError`);
        if (e4 instanceof Error && e4.message.includes(`RUNTIME-008`) && !i3 && !o2) {
          let i4 = await t2.loaderHook.lifecycle.loadEntryError.emit({
            getRemoteEntry: (e5) => eu({
              ...e5,
              _inErrorHandling: true
            }),
            origin: t2,
            remoteInfo: r2,
            remoteEntryExports: n2,
            globalLoading: D,
            uniqueKey: s2
          });
          if (i4) return await t2.loaderHook.lifecycle.afterLoadEntry.emit({
            origin: t2,
            remoteInfo: r2,
            remoteEntryExports: i4,
            resourceContext: a2,
            error: e4,
            recovered: true
          }), i4;
        }
        throw await t2.loaderHook.lifecycle.afterLoadEntry.emit({
          origin: t2,
          remoteInfo: r2,
          resourceContext: a2,
          error: e4
        }), e4;
      });
      D[s2] = l2, l2.then(void 0, () => {
        D[s2] === l2 && delete D[s2];
      }), il.set(l2, t2);
    }
    let c2 = D[s2];
    if (il.get(c2) !== t2) try {
      let e3 = await c2;
      return await t2.loaderHook.lifecycle.afterLoadEntry.emit({
        origin: t2,
        remoteInfo: r2,
        remoteEntryExports: e3,
        resourceContext: a2
      }), e3;
    } catch (e3) {
      throw await t2.loaderHook.lifecycle.afterLoadEntry.emit({
        origin: t2,
        remoteInfo: r2,
        resourceContext: a2,
        error: e3
      }), e3;
    }
    return c2;
  }
  function G(e2) {
    return {
      ...e2,
      entry: `entry` in e2 ? e2.entry : ``,
      type: e2.type || `global`,
      entryGlobalName: e2.entryGlobalName || e2.name,
      shareScope: e2.shareScope || `default`
    };
  }
  function tu(e2) {
    return {
      name: e2.name,
      alias: e2.alias,
      entry: `entry` in e2 ? e2.entry : void 0,
      version: `version` in e2 ? e2.version : void 0,
      type: e2.type,
      entryGlobalName: e2.entryGlobalName,
      shareScope: e2.shareScope
    };
  }
  function K(e2) {
    var _a, _b, _c, _d, _e, _f;
    let t2 = {};
    for (let [n2, r2] of Object.entries(e2.shared)) {
      let e3 = r2[0];
      e3 && (t2[n2] = {
        version: e3.version,
        singleton: (_a = e3.shareConfig) == null ? void 0 : _a.singleton,
        requiredVersion: ((_b = e3.shareConfig) == null ? void 0 : _b.requiredVersion) !== false && ((_c = e3.shareConfig) == null ? void 0 : _c.requiredVersion),
        eager: e3.eager,
        strictVersion: (_d = e3.shareConfig) == null ? void 0 : _d.strictVersion
      });
    }
    return {
      project: {
        name: e2.name,
        mfRole: ((_e = e2.remotes) == null ? void 0 : _e.length) > 0 ? `host` : `unknown`
      },
      mfConfig: {
        name: e2.name,
        remotes: ((_f = e2.remotes) == null ? void 0 : _f.map(tu)) ?? [],
        shared: t2
      }
    };
  }
  function nu(e2) {
    return {
      resourceCategory: `sync`,
      share: true,
      depsRemote: true,
      recordPreloadedAssets: true,
      ...e2
    };
  }
  function ru(e2) {
    return e2 instanceof Error ? e2.message.includes(`timed out`) || e2.name.includes(`Timeout`) : false;
  }
  function q(e2, t2, n2, r2) {
    return {
      url: t2,
      status: n2,
      resourceType: e2.resourceType,
      initiator: e2.initiator,
      id: e2.id,
      error: r2
    };
  }
  function iu(e2, t2, n2, r2) {
    return n2 ? un(t2) ? Promise.resolve(q(e2, t2, `cached`)) : (dn(t2), r2()) : r2();
  }
  async function au(e2, t2, n2, r2) {
    let i2 = e2.moduleCache.get(n2.name), a2 = n2.entry;
    if (i2 == null ? void 0 : i2.remoteEntryExports) return q(r2, a2, `cached`);
    try {
      if (!await eu({
        origin: e2,
        remoteInfo: n2,
        remoteEntryExports: i2 == null ? void 0 : i2.remoteEntryExports,
        resourceContext: {
          ...r2,
          url: a2
        }
      })) throw Error(`Failed to load remoteEntry "${a2}".`);
      return q(r2, a2, `success`);
    } catch (e3) {
      return q(r2, a2, ru(e3) ? `timeout` : `error`, e3);
    }
  }
  function ou({ host: e2, remoteInfo: t2, url: n2, attrs: r2, context: i2, needDeleteLink: a2 }) {
    return new Promise((o2) => {
      let { link: s2, needAttach: c2 } = (function(e3) {
        let t3 = null, n3 = true, r3 = 2e4, i3, a3 = document.getElementsByTagName(`link`);
        for (let r4 = 0; r4 < a3.length; r4++) {
          let i4 = a3[r4], o4 = i4.getAttribute(`href`), s3 = i4.getAttribute(`rel`);
          if (o4 && ie(o4, e3.url) && s3 === e3.attrs.rel) {
            t3 = i4, n3 = false;
            break;
          }
        }
        if (!t3) {
          (t3 = document.createElement(`link`)).setAttribute(`href`, e3.url);
          let n4, i4 = true, a4 = e3.attrs;
          e3.createLinkHook && ((n4 = e3.createLinkHook(e3.url, a4)) instanceof HTMLLinkElement ? (t3 = n4, i4 = false) : typeof n4 == `object` && (`link` in n4 && n4.link && (t3 = n4.link, i4 = false), `timeout` in n4 && n4.timeout && (r3 = n4.timeout))), a4 && i4 && Object.keys(a4).forEach((e4) => {
            t3 && !t3.getAttribute(e4) && t3.setAttribute(e4, a4[e4]);
          });
        }
        if (!n3) return Promise.resolve().then(() => {
          (e3 == null ? void 0 : e3.cb) && (e3 == null ? void 0 : e3.cb());
        }), {
          link: t3,
          needAttach: n3
        };
        let o3 = (n4, r4) => {
          i3 && clearTimeout(i3);
          let a4 = () => {
            if ((r4 == null ? void 0 : r4.type) === `error`) {
              let t4 = Error((r4 == null ? void 0 : r4.isTimeout) ? `LinkNetworkError: Link "${e3.url}" timed out.` : `LinkNetworkError: Failed to load link "${e3.url}" - the URL is unreachable or the server returned an error.`);
              t4.name = `LinkNetworkError`, (e3 == null ? void 0 : e3.onErrorCallback) && (e3 == null ? void 0 : e3.onErrorCallback(t4));
            } else (e3 == null ? void 0 : e3.cb) && (e3 == null ? void 0 : e3.cb());
          };
          if (t3 && (t3.onerror = null, t3.onload = null, re(() => {
            let { needDeleteLink: n5 = true } = e3;
            n5 && (t3 == null ? void 0 : t3.parentNode) && t3.parentNode.removeChild(t3);
          }), n4)) {
            let e4 = n4(r4);
            return a4(), e4;
          }
          a4();
        };
        return t3.onerror = o3.bind(null, t3.onerror), t3.onload = o3.bind(null, t3.onload), i3 = setTimeout(() => {
          o3(null, {
            type: `error`,
            isTimeout: true
          });
        }, r3), {
          link: t3,
          needAttach: n3
        };
      })({
        url: n2,
        cb: () => {
          o2(q(i2, n2, c2 ? `success` : `cached`));
        },
        onErrorCallback: (e3) => {
          o2(q(i2, n2, ru(e3) ? `timeout` : `error`, e3));
        },
        attrs: r2,
        createLinkHook: (n3, r3) => {
          let a3 = e2.loaderHook.lifecycle.createLink.emit({
            url: n3,
            attrs: r3,
            remoteInfo: t2,
            resourceContext: {
              ...i2,
              url: n3
            }
          });
          return a3 instanceof HTMLLinkElement, a3;
        },
        needDeleteLink: a2
      });
      c2 && document.head.appendChild(s2);
    });
  }
  function su({ host: e2, remoteInfo: t2, url: n2, attrs: r2, context: i2 }) {
    return new Promise((a2) => {
      let { script: o2, needAttach: s2 } = ae({
        url: n2,
        cb: () => {
          a2(q(i2, n2, s2 ? `success` : `cached`));
        },
        onErrorCallback: (e3) => {
          a2(q(i2, n2, ru(e3) ? `timeout` : `error`, e3));
        },
        attrs: r2,
        createScriptHook: (n3, r3) => {
          let a3 = e2.loaderHook.lifecycle.createScript.emit({
            url: n3,
            attrs: r3,
            remoteInfo: t2,
            resourceContext: {
              ...i2,
              url: n3
            }
          });
          return a3 instanceof HTMLScriptElement, a3;
        },
        needDeleteScript: true
      });
      s2 && document.head.appendChild(o2);
    });
  }
  function cu(e2, t2) {
    return {
      ...e2,
      resourceType: t2
    };
  }
  function lu(e2, t2, n2, r2 = true, i2 = {
    initiator: `preloadRemote`,
    id: e2.name
  }, a2 = true) {
    let { cssAssets: o2, jsAssetsWithoutEntry: s2, entryAssets: c2 } = n2, l2 = [];
    if (t2.options.inBrowser) {
      if (c2.forEach((n4) => {
        let { moduleInfo: r3 } = n4;
        l2.push(au(t2, e2, r3, cu(i2, `remoteEntry`)));
      }), r2) {
        let n4 = {
          rel: `preload`,
          as: `style`
        };
        o2.forEach((r3) => {
          let o3 = cu(i2, `css`);
          l2.push(iu(o3, r3, a2, () => ou({
            host: t2,
            remoteInfo: e2,
            url: r3,
            attrs: n4,
            context: o3
          })));
        });
      } else {
        let n4 = {
          rel: `stylesheet`,
          type: `text/css`
        };
        o2.forEach((r3) => {
          let o3 = cu(i2, `css`);
          l2.push(iu(o3, r3, a2, () => ou({
            host: t2,
            remoteInfo: e2,
            url: r3,
            attrs: n4,
            needDeleteLink: false,
            context: o3
          })));
        });
      }
      let n3 = su, u2 = {
        fetchpriority: `high`,
        type: `text/javascript`
      };
      r2 ? (n3 = ou, u2 = {
        rel: `preload`,
        as: `script`
      }) : ol(e2.type) && (n3 = ou, u2 = {
        rel: `modulepreload`,
        fetchpriority: `high`
      }), s2.forEach((r3) => {
        let o3 = cu(i2, `js`);
        l2.push(iu(o3, r3, a2, () => n3({
          host: t2,
          remoteInfo: e2,
          url: r3,
          attrs: u2,
          context: o3
        })));
      });
    }
    return Promise.all(l2);
  }
  var uu = {
    global: {
      Global: E,
      nativeGlobal: T,
      resetFederationGlobalInfo: function() {
        w.__FEDERATION__.__GLOBAL_PLUGIN__ = [], w.__FEDERATION__.__INSTANCES__ = [], w.__FEDERATION__.moduleInfo = {}, w.__FEDERATION__.__SHARE__ = {}, w.__FEDERATION__.__MANIFEST_LOADING__ = {}, w.__FEDERATION__.__PRELOADED_ASSETS__.clear(), Object.keys(D).forEach((e2) => {
          delete D[e2];
        });
      },
      setGlobalFederationInstance: lt,
      getGlobalFederationConstructor: ut,
      setGlobalFederationConstructor: dt,
      getInfoWithoutType: O,
      getGlobalSnapshot: en,
      getTargetSnapshotInfoByModuleInfo: tn,
      getGlobalSnapshotInfoByModuleInfo: k,
      setGlobalSnapshotInfoByModuleInfo: nn,
      addGlobalSnapshot: rn,
      getRemoteEntryExports: an,
      registerGlobalPlugins: on,
      getGlobalHostPlugins: sn,
      getPreloaded: cn,
      setPreloaded: ln
    },
    share: {
      getRegisteredShare: os,
      getGlobalShareScope: ss
    },
    utils: {
      matchRemoteWithNameAndExpose: ds,
      preloadAssets: lu,
      getRemoteInfo: G
    }
  };
  function du(e2) {
    if (!e2 || !(`modules` in e2) || !Array.isArray(e2.modules)) return;
    let t2 = e2.modules.map((e3) => e3.moduleName).filter(Boolean);
    return t2.length ? t2.join(`,`) : void 0;
  }
  var ed = class {
    constructor({ remoteInfo: e2, host: t2 }) {
      this.inited = false, this.initing = false, this.lib = void 0, this.remoteInfo = e2, this.host = t2;
    }
    async getEntry(e2, t2) {
      let n2 = t2 || {
        initiator: `loadRemote`,
        id: us(this.remoteInfo.name, e2),
        resourceType: `remoteEntry`,
        url: this.remoteInfo.entry,
        expose: e2
      }, r2 = await eu({
        origin: this.host,
        remoteInfo: this.remoteInfo,
        remoteEntryExports: this.remoteEntryExports,
        resourceContext: n2
      });
      return b(r2, `remoteEntryExports is undefined 
 ${p(this.remoteInfo)}`), this.remoteEntryExports = r2, this.remoteEntryExports;
    }
    async init(e2, t2, n2, r2, i2) {
      let a2 = await this.getEntry(r2, i2);
      if (this.inited) return await this.host.loaderHook.lifecycle.afterInitRemote.emit({
        id: e2,
        remoteInfo: this.remoteInfo,
        remoteSnapshot: t2,
        remoteEntryExports: a2,
        cached: true,
        origin: this.host
      }), a2;
      if (this.initPromise) {
        try {
          await this.initPromise, await this.host.loaderHook.lifecycle.afterInitRemote.emit({
            id: e2,
            remoteInfo: this.remoteInfo,
            remoteSnapshot: t2,
            remoteEntryExports: a2,
            cached: true,
            origin: this.host
          });
        } catch (n3) {
          throw await this.host.loaderHook.lifecycle.afterInitRemote.emit({
            id: e2,
            remoteInfo: this.remoteInfo,
            remoteSnapshot: t2,
            remoteEntryExports: a2,
            error: n3,
            cached: true,
            origin: this.host
          }), n3;
        }
        return a2;
      }
      this.initing = true, this.initPromise = (async () => {
        await this.host.loaderHook.lifecycle.beforeInitRemote.emit({
          id: e2,
          remoteInfo: this.remoteInfo,
          remoteSnapshot: t2,
          origin: this.host
        });
        let { remoteEntryInitOptions: r3, shareScope: i3, initScope: o2 } = (function(e3, t3, n3) {
          let r4 = t3, i4 = Array.isArray(e3.shareScope) ? e3.shareScope : [
            e3.shareScope
          ];
          i4.length || i4.push(`default`), i4.forEach((e4) => {
            r4[e4] || (r4[e4] = {});
          });
          let a3 = {
            version: e3.version || ``,
            shareScopeKeys: Array.isArray(e3.shareScope) ? i4 : e3.shareScope || `default`
          };
          return Object.defineProperty(a3, "shareScopeMap", {
            value: r4,
            enumerable: false
          }), {
            remoteEntryInitOptions: a3,
            shareScope: r4[i4[0]],
            initScope: n3 ?? []
          };
        })(this.remoteInfo, this.host.shareScopeMap, n2), s2 = await this.host.hooks.lifecycle.beforeInitContainer.emit({
          shareScope: i3,
          remoteEntryInitOptions: r3,
          initScope: o2,
          remoteInfo: this.remoteInfo,
          origin: this.host
        });
        (a2 == null ? void 0 : a2.init) === void 0 && x(tc, W, {
          hostName: this.host.name,
          remoteName: this.remoteInfo.name,
          remoteEntryUrl: this.remoteInfo.entry,
          remoteEntryKey: this.remoteInfo.entryGlobalName
        }, void 0, K(this.host.options));
        try {
          await a2.init(s2.shareScope, s2.initScope, s2.remoteEntryInitOptions);
        } catch (e3) {
          x(el, W, {
            hostName: this.host.name,
            remoteName: this.remoteInfo.name,
            remoteEntryUrl: this.remoteInfo.entry,
            remoteEntryKey: this.remoteInfo.entryGlobalName,
            shareScope: this.remoteInfo.shareScope
          }, `${e3}`, K(this.host.options));
        }
        await this.host.hooks.lifecycle.initContainer.emit({
          ...s2,
          id: e2,
          remoteSnapshot: t2,
          remoteEntryExports: a2
        }), this.inited = true;
      })();
      try {
        await this.initPromise, await this.host.loaderHook.lifecycle.afterInitRemote.emit({
          id: e2,
          remoteInfo: this.remoteInfo,
          remoteSnapshot: t2,
          remoteEntryExports: a2,
          origin: this.host
        });
      } catch (n3) {
        throw await this.host.loaderHook.lifecycle.afterInitRemote.emit({
          id: e2,
          remoteInfo: this.remoteInfo,
          remoteSnapshot: t2,
          remoteEntryExports: a2,
          error: n3,
          origin: this.host
        }), n3;
      } finally {
        this.initing = false, this.initPromise = void 0;
      }
      return a2;
    }
    async get(e2, t2, n2, r2) {
      let { loadFactory: i2 = true } = n2 || {
        loadFactory: true
      }, a2 = await this.init(e2, r2, void 0, t2), o2;
      this.lib = a2, await this.host.loaderHook.lifecycle.beforeGetExpose.emit({
        id: e2,
        expose: t2,
        moduleInfo: this.remoteInfo,
        remoteEntryExports: a2,
        origin: this.host
      });
      try {
        let n3 = await this.host.loaderHook.lifecycle.getModuleFactory.emit({
          remoteEntryExports: a2,
          expose: t2,
          moduleInfo: this.remoteInfo
        });
        o2 = typeof n3 == `function` ? n3 : void 0, o2 || (o2 = await a2.get(t2)) || x(dc, W, {
          hostName: this.host.name,
          remoteName: this.remoteInfo.name,
          remoteEntryUrl: this.remoteInfo.entry,
          expose: t2,
          requestId: e2,
          availableExposes: du(r2)
        }, void 0, K(this.host.options)), await this.host.loaderHook.lifecycle.afterGetExpose.emit({
          id: e2,
          expose: t2,
          moduleInfo: this.remoteInfo,
          remoteEntryExports: a2,
          moduleFactory: o2,
          origin: this.host
        });
      } catch (n3) {
        throw await this.host.loaderHook.lifecycle.afterGetExpose.emit({
          id: e2,
          expose: t2,
          moduleInfo: this.remoteInfo,
          remoteEntryExports: a2,
          error: n3,
          origin: this.host
        }), n3;
      }
      let s2 = it(this.remoteInfo.name, t2), c2 = this.wraperFactory(o2, s2);
      if (!i2) return c2;
      await this.host.loaderHook.lifecycle.beforeExecuteFactory.emit({
        id: e2,
        expose: t2,
        moduleInfo: this.remoteInfo,
        loadFactory: i2,
        origin: this.host
      });
      try {
        let n3 = await c2();
        return await this.host.loaderHook.lifecycle.afterExecuteFactory.emit({
          id: e2,
          expose: t2,
          moduleInfo: this.remoteInfo,
          loadFactory: i2,
          exposeModule: n3,
          origin: this.host
        }), n3;
      } catch (n3) {
        throw await this.host.loaderHook.lifecycle.afterExecuteFactory.emit({
          id: e2,
          expose: t2,
          moduleInfo: this.remoteInfo,
          loadFactory: i2,
          error: n3,
          origin: this.host
        }), n3;
      }
    }
    wraperFactory(e2, t2) {
      function n2(e3, t3) {
        e3 && typeof e3 == `object` && Object.isExtensible(e3) && !Object.getOwnPropertyDescriptor(e3, /* @__PURE__ */ Symbol.for(`mf_module_id`)) && Object.defineProperty(e3, /* @__PURE__ */ Symbol.for(`mf_module_id`), {
          value: t3,
          enumerable: false
        });
      }
      return () => {
        let r2 = e2();
        return r2 instanceof Promise ? r2.then((e3) => (n2(e3, t2), e3)) : (n2(r2, t2), r2);
      };
    }
  }, J = class {
    constructor(e2) {
      this.registerPlugins = {}, this.lifecycle = e2, this.lifecycleKeys = Object.keys(e2);
    }
    applyPlugin(e2) {
      b(tt(e2), `Plugin configuration is invalid.`);
      let t2 = e2.name;
      b(t2, `A name must be provided by the plugin.`), this.registerPlugins[t2] || (this.registerPlugins[t2] = e2, this.lifecycleKeys.forEach((t3) => {
        let n2 = e2[t3];
        n2 && this.lifecycle[t3].on(n2);
      }));
    }
    removePlugin(e2) {
      b(e2, `A name is required.`);
      let t2 = this.registerPlugins[e2];
      b(t2, `The plugin "${e2}" is not registered.`), this.lifecycleKeys.forEach((e3) => {
        let n2 = t2[e3];
        n2 && this.lifecycle[e3].remove(n2);
      }), delete this.registerPlugins[e2];
    }
  }, Y = class {
    constructor(e2) {
      this.type = ``, this.listeners = /* @__PURE__ */ new Set(), e2 && (this.type = e2);
    }
    on(e2) {
      typeof e2 == `function` && this.listeners.add(e2);
    }
    once(e2) {
      let t2 = this;
      this.on(function n2(...r2) {
        return t2.remove(n2), e2.apply(null, r2);
      });
    }
    emit(...e2) {
      let t2;
      return this.listeners.size > 0 && this.listeners.forEach((n2) => {
        let r2 = n2(...e2);
        r2 !== void 0 && (t2 = r2);
      }), t2;
    }
    remove(e2) {
      this.listeners.delete(e2);
    }
    removeAll() {
      this.listeners.clear();
    }
  }, X = class extends Y {
    emit(...e2) {
      let t2, n2 = Array.from(this.listeners);
      if (n2.length > 0) {
        let r2 = 0, i2 = (t3) => t3 === false ? false : r2 < n2.length ? Promise.resolve(n2[r2++].apply(null, e2)).then((n3) => n3 === void 0 || e2.length === 1 && n3 === e2[0] ? i2(t3) : i2(n3)) : t3;
        t2 = i2();
      }
      return Promise.resolve(t2);
    }
  };
  function td(e2, t2) {
    if (!de(t2)) return false;
    if (e2 !== t2) {
      for (let n2 in e2) if (!(n2 in t2)) return false;
    }
    return true;
  }
  var Z = class extends Y {
    constructor(e2) {
      super(), this.onerror = x, this.type = e2;
    }
    emit(e2) {
      de(e2) || x(`The data for the "${this.type}" hook should be an object.`);
      for (let t2 of this.listeners) try {
        let n2 = t2(e2);
        if (n2 === void 0) continue;
        if (td(e2, n2)) e2 = n2;
        else {
          this.onerror(`A plugin returned an unacceptable value for the "${this.type}" type.`);
          break;
        }
      } catch (e3) {
        S(e3), this.onerror(e3);
      }
      return e2;
    }
  }, Q = class extends Y {
    constructor(e2) {
      super(), this.onerror = x, this.type = e2;
    }
    emit(e2) {
      de(e2) || x(`The response data for the "${this.type}" hook must be an object.`);
      let t2 = Array.from(this.listeners);
      if (t2.length > 0) {
        let n2 = 0, r2 = (t3) => (S(t3), this.onerror(t3), e2), i2 = (a2) => {
          if (a2 !== void 0 && td(e2, a2)) e2 = a2;
          else if (a2 !== void 0) return this.onerror(`A plugin returned an incorrect value for the "${this.type}" type.`), e2;
          if (n2 < t2.length) try {
            return Promise.resolve(t2[n2++](e2)).then(i2, r2);
          } catch (e3) {
            return r2(e3);
          }
          return e2;
        };
        return Promise.resolve(i2(e2));
      }
      return Promise.resolve(e2);
    }
  }, $ = `Remote loading is disabled by experiments.optimization.disableRemote.`, nd = class {
    constructor() {
      this.hooks = new J({});
    }
    formatAndRegisterRemote() {
      return [];
    }
    loadRemote() {
      throw Error($);
    }
    preloadRemote() {
      throw Error($);
    }
    registerRemotes() {
      throw Error($);
    }
    getRemoteModuleAndOptions() {
      throw Error($);
    }
    initRawContainer() {
      throw Error($);
    }
  };
  function rd(e2, t2) {
    let n2 = rt(t2);
    n2.url || x(lc, W, {
      remoteName: e2.name
    });
    let r2 = d(t2, n2.url);
    e2.type = n2.type, e2.entryGlobalName = n2.globalName, e2.entry = r2, e2.version = t2.version, e2.buildVersion = t2.buildVersion;
  }
  function id(e2) {
    let t2 = e2.split(`:`);
    return t2.length === 1 ? {
      name: t2[0],
      version: void 0
    } : t2.length === 2 ? {
      name: t2[0],
      version: t2[1]
    } : {
      name: t2[1],
      version: t2[2]
    };
  }
  function ad(e2, t2, n2, r2, i2 = {}, a2) {
    let { value: o2 } = O(e2, C(t2)), s2 = a2 || o2;
    if (s2 && !g(s2) && (n2(s2, t2, r2), s2.remotesInfo)) {
      let t3 = Object.keys(s2.remotesInfo);
      for (let r3 of t3) {
        if (i2[r3]) continue;
        i2[r3] = true;
        let t4 = id(r3), a3 = s2.remotesInfo[r3];
        ad(e2, {
          name: t4.name,
          version: a3.matchedVersion
        }, n2, false, i2, void 0);
      }
    }
  }
  var od = (e2, t2) => document.querySelector(`${e2}[${e2 === `link` ? `href` : `src`}="${t2}"]`);
  function sd(e2, t2) {
    let n2 = k({
      name: t2.name,
      version: t2.options.version
    }), r2 = n2 && `remotesInfo` in n2 && n2.remotesInfo && O(n2.remotesInfo, e2.name).value;
    return r2 && r2.matchedVersion ? {
      hostGlobalSnapshot: n2,
      globalSnapshot: en(),
      remoteSnapshot: k({
        name: e2.name,
        version: r2.matchedVersion
      })
    } : {
      hostGlobalSnapshot: void 0,
      globalSnapshot: en(),
      remoteSnapshot: k({
        name: e2.name,
        version: `version` in e2 ? e2.version : void 0
      })
    };
  }
  var cd = class {
    constructor(e2) {
      this.loadingHostSnapshot = null, this.manifestCache = /* @__PURE__ */ new Map(), this.hooks = new J({
        beforeLoadRemoteSnapshot: new X(`beforeLoadRemoteSnapshot`),
        loadSnapshot: new Q(`loadGlobalSnapshot`),
        loadRemoteSnapshot: new Q(`loadRemoteSnapshot`),
        afterLoadSnapshot: new Q(`afterLoadSnapshot`),
        beforeLoadManifest: new X(`beforeLoadManifest`),
        afterLoadManifest: new X(`afterLoadManifest`)
      }), this.manifestLoading = E.__FEDERATION__.__MANIFEST_LOADING__, this.HostInstance = e2, this.loaderHook = e2.loaderHook;
    }
    async loadRemoteSnapshotInfo({ moduleInfo: e2, id: t2, initiator: n2 = `loadRemote` }) {
      let { options: r2 } = this.HostInstance;
      await this.hooks.lifecycle.beforeLoadRemoteSnapshot.emit({
        options: r2,
        moduleInfo: e2,
        origin: this.HostInstance
      });
      let i2 = k({
        name: this.HostInstance.options.name,
        version: this.HostInstance.options.version
      });
      i2 || (i2 = {
        version: this.HostInstance.options.version || ``,
        remoteEntry: ``,
        remotesInfo: {}
      }, rn({
        [this.HostInstance.options.name]: i2
      })), i2 && `remotesInfo` in i2 && !O(i2.remotesInfo, e2.name).value && (`version` in e2 || `entry` in e2) && (i2.remotesInfo = {
        ...i2 == null ? void 0 : i2.remotesInfo,
        [e2.name]: {
          matchedVersion: `version` in e2 ? e2.version : e2.entry
        }
      });
      let { hostGlobalSnapshot: a2, remoteSnapshot: o2, globalSnapshot: s2 } = this.getGlobalRemoteInfo(e2), { remoteSnapshot: c2, globalSnapshot: l2 } = await this.hooks.lifecycle.loadSnapshot.emit({
        options: r2,
        moduleInfo: e2,
        hostGlobalSnapshot: a2,
        remoteSnapshot: o2,
        globalSnapshot: s2
      }), u2, d2;
      if (c2) {
        if (g(c2)) {
          let r3 = c2.remoteEntry, i3 = await this.loadManifestSnapshot(r3, e2, {}, {
            initiator: n2,
            id: t2 || e2.name
          }), a3 = nn({
            ...e2,
            entry: r3
          }, i3);
          u2 = i3, d2 = a3;
        } else {
          let { remoteSnapshot: t3 } = await this.hooks.lifecycle.loadRemoteSnapshot.emit({
            options: this.HostInstance.options,
            moduleInfo: e2,
            remoteSnapshot: c2,
            from: `global`
          });
          u2 = t3, d2 = l2;
        }
      } else if (le(e2)) {
        let r3 = await this.loadManifestSnapshot(e2.entry, e2, {}, {
          initiator: n2,
          id: t2 || e2.name
        }), i3 = nn(e2, r3);
        u2 = r3, d2 = i3;
      } else x(oc, W, {
        remoteName: e2.name,
        remoteVersion: e2.version,
        hostName: this.HostInstance.options.name,
        globalSnapshot: JSON.stringify(l2)
      }, void 0, K(this.HostInstance.options));
      return await this.hooks.lifecycle.afterLoadSnapshot.emit({
        id: t2,
        host: this.HostInstance,
        options: r2,
        moduleInfo: e2,
        remoteSnapshot: u2
      }), {
        remoteSnapshot: u2,
        globalSnapshot: d2
      };
    }
    getGlobalRemoteInfo(e2) {
      return sd(e2, this.HostInstance);
    }
    async getManifestJson(e2, t2, n2, r2) {
      return (async () => {
        let n3 = G(t2), i2 = this.manifestCache.get(e2);
        if (i2) return await this.hooks.lifecycle.afterLoadManifest.emit({
          manifestUrl: e2,
          moduleInfo: t2,
          resourceOptions: r2,
          manifestJson: i2,
          cached: true,
          origin: this.HostInstance
        }), i2;
        await this.hooks.lifecycle.beforeLoadManifest.emit({
          manifestUrl: e2,
          moduleInfo: t2,
          resourceOptions: r2,
          origin: this.HostInstance
        });
        let a2, o2, s2 = false;
        try {
          let t3 = await this.loaderHook.lifecycle.fetch.emit(e2, {}, n3, r2 ? {
            ...r2,
            url: e2,
            resourceType: `manifest`
          } : void 0);
          t3 && t3 instanceof Response || (t3 = await fetch(e2, {})), a2 = t3, i2 = await t3.json();
        } catch (c3) {
          o2 = c3, (i2 = await this.HostInstance.remoteHandler.hooks.lifecycle.errorLoadRemote.emit({
            id: e2,
            error: c3,
            from: `runtime`,
            lifecycle: `afterResolve`,
            remote: n3,
            origin: this.HostInstance
          })) || (delete this.manifestLoading[e2], await this.hooks.lifecycle.afterLoadManifest.emit({
            manifestUrl: e2,
            moduleInfo: t2,
            resourceOptions: r2,
            response: a2,
            error: c3,
            origin: this.HostInstance
          }), x(nc, W, {
            manifestUrl: e2,
            moduleName: t2.name,
            hostName: this.HostInstance.options.name
          }, `${c3}`, K(this.HostInstance.options))), s2 = true;
        }
        let c2 = [
          !i2.metaData && `metaData`,
          !i2.exposes && `exposes`,
          !i2.shared && `shared`
        ].filter(Boolean), l2 = c2.length > 0 ? Error(`"${e2}" is not a valid federation manifest for remote "${t2.name}". Missing required fields: ${c2.join(`, `)}.`) : void 0;
        return l2 && await this.HostInstance.remoteHandler.hooks.lifecycle.errorLoadRemote.emit({
          id: e2,
          error: l2,
          from: `runtime`,
          lifecycle: `afterResolve`,
          remote: n3,
          origin: this.HostInstance
        }), await this.hooks.lifecycle.afterLoadManifest.emit({
          manifestUrl: e2,
          moduleInfo: t2,
          resourceOptions: r2,
          manifestJson: i2,
          response: a2,
          error: l2 || o2,
          recovered: l2 ? void 0 : s2 || void 0,
          origin: this.HostInstance
        }), l2 && x(uc, W, {
          manifestUrl: e2,
          moduleName: t2.name,
          hostName: this.HostInstance.options.name,
          missingFields: c2.join(`,`)
        }, void 0, K(this.HostInstance.options)), this.manifestCache.set(e2, i2), i2;
      })();
    }
    async loadManifestSnapshot(e2, t2, n2, r2) {
      let i2 = async () => {
        let i3 = await this.getManifestJson(e2, t2, n2, r2), a2 = h(i3, {
          version: e2
        }), { remoteSnapshot: o2 } = await this.hooks.lifecycle.loadRemoteSnapshot.emit({
          options: this.HostInstance.options,
          moduleInfo: t2,
          manifestJson: i3,
          remoteSnapshot: a2,
          manifestUrl: e2,
          from: `manifest`
        });
        return o2;
      };
      return this.manifestLoading[e2] || (this.manifestLoading[e2] = i2().then((e3) => e3)), this.manifestLoading[e2];
    }
  }, ld = class {
    constructor() {
      this.hooks = new J({});
    }
  }, ud = class {
    constructor(e2) {
      this.hooks = new J({
        beforeRegisterShare: new Z(`beforeRegisterShare`),
        afterRegisterShare: new Y(`afterRegisterShare`),
        afterResolve: new Q(`afterResolve`),
        beforeLoadShare: new Q(`beforeLoadShare`),
        loadShare: new X(),
        afterLoadShare: new Y(`afterLoadShare`),
        errorLoadShare: new Y(`errorLoadShare`),
        resolveShare: new Z(`resolveShare`),
        initContainerShareScopeMap: new Z(`initContainerShareScopeMap`)
      }), this.host = e2, this.shareScopeMap = {}, this.initTokens = /* @__PURE__ */ Object.create(null), this._setGlobalShareScopeMap(e2.options);
    }
    emitAfterRegisterShare(e2, t2) {
      this.hooks.lifecycle.afterRegisterShare.emit({
        pkgName: e2,
        ...t2,
        shareScopeMap: this.shareScopeMap,
        origin: this.host
      });
    }
    emitAfterLoadShare({ lifecycle: e2, pkgName: t2, shareInfo: n2, selectedShared: r2, loadContext: i2 }) {
      try {
        this.hooks.lifecycle.afterLoadShare.emit({
          pkgName: t2,
          shareInfo: n2,
          selectedShared: r2,
          shared: this.host.options.shared,
          shareScopeMap: this.shareScopeMap,
          lifecycle: e2,
          loadContext: i2,
          origin: this.host
        });
      } catch (e3) {
        S(e3);
      }
    }
    emitErrorLoadShare({ lifecycle: e2, pkgName: t2, shareInfo: n2, error: r2, recovered: i2, loadContext: a2 }) {
      try {
        this.hooks.lifecycle.errorLoadShare.emit({
          pkgName: t2,
          shareInfo: n2,
          shared: this.host.options.shared,
          shareScopeMap: this.shareScopeMap,
          lifecycle: e2,
          origin: this.host,
          error: r2,
          recovered: i2,
          loadContext: a2
        });
      } catch (e3) {
        S(e3);
      }
    }
    registerShared(e2, t2) {
      let { newShareInfos: n2, allShareInfos: r2 } = es(e2, t2);
      return Object.keys(n2).forEach((e3) => {
        n2[e3].forEach((n3) => {
          n3.scope.forEach((r3) => {
            var _a;
            this.hooks.lifecycle.beforeRegisterShare.emit({
              origin: this.host,
              pkgName: e3,
              shared: n3
            });
            let i2 = R(I(this.shareScopeMap, r3), e3, n3.shareConfig.layer), a2 = i2 == null ? void 0 : i2[n3.version];
            i2 || this.setShared({
              pkgName: e3,
              lib: n3.lib,
              get: n3.get,
              loaded: n3.loaded || !!n3.lib,
              shared: n3,
              from: t2.name
            }), this.emitAfterRegisterShare(e3, {
              scope: r3,
              shared: n3,
              previousShared: a2,
              registeredShared: (_a = R(I(this.shareScopeMap, r3), e3, n3.shareConfig.layer)) == null ? void 0 : _a[n3.version],
              trigger: `runtime`
            });
          });
        });
      }), {
        newShareInfos: n2,
        allShareInfos: r2
      };
    }
    async loadShare(e2, t2) {
      let { host: n2 } = this, r2 = t2 == null ? void 0 : t2.context, i2 = cs({
        pkgName: e2,
        extraOptions: t2,
        shareInfos: n2.options.shared
      }), a2 = i2;
      try {
        (i2 == null ? void 0 : i2.scope) && await Promise.all(i2.scope.map(async (e3) => {
          await Promise.all(this.initializeSharing(e3, {
            strategy: i2.strategy,
            context: r2
          }));
        }));
        let o2 = await this.hooks.lifecycle.beforeLoadShare.emit({
          pkgName: e2,
          shareInfo: i2,
          shared: n2.options.shared,
          origin: n2,
          loadContext: r2
        });
        a2 = o2.shareInfo, r2 = o2.loadContext || r2, b(a2, `Cannot find shared "${e2}" in host "${n2.options.name}". Ensure the shared config for "${e2}" is declared in the federation plugin options and the host has been initialized before loading shares.`);
        let s2 = a2, { shared: c2, useTreesShaking: l2 } = os(this.shareScopeMap, e2, a2, this.hooks.lifecycle.resolveShare, r2) || {};
        if (c2) {
          let t3 = ls(c2, l2);
          if (t3.lib) return U(t3, n2.options.name), this.emitAfterLoadShare({
            lifecycle: `loadShare`,
            pkgName: e2,
            shareInfo: s2,
            selectedShared: c2,
            loadContext: r2
          }), t3.lib;
          if (t3.loading && !t3.loaded) {
            let i3 = await t3.loading;
            return t3.loaded = true, t3.lib || (t3.lib = i3), U(t3, n2.options.name), this.emitAfterLoadShare({
              lifecycle: `loadShare`,
              pkgName: e2,
              shareInfo: s2,
              selectedShared: c2,
              loadContext: r2
            }), i3;
          }
          {
            if (typeof t3.get != `function`) return this.emitErrorLoadShare({
              lifecycle: `loadShare`,
              pkgName: e2,
              shareInfo: s2,
              recovered: true,
              loadContext: r2
            }), false;
            let i3 = (async () => {
              let e3 = await t3.get();
              return U(t3, n2.options.name), t3.loaded = true, t3.lib = e3, e3;
            })();
            this.setShared({
              pkgName: e2,
              loaded: false,
              shared: c2,
              from: n2.options.name,
              lib: null,
              loading: i3,
              treeShaking: l2 ? t3 : void 0
            });
            let a3 = await i3;
            return this.emitAfterLoadShare({
              lifecycle: `loadShare`,
              pkgName: e2,
              shareInfo: s2,
              selectedShared: c2,
              loadContext: r2
            }), a3;
          }
        }
        {
          if (t2 == null ? void 0 : t2.customShareInfo) return this.emitErrorLoadShare({
            lifecycle: `loadShare`,
            pkgName: e2,
            shareInfo: s2,
            recovered: true,
            loadContext: r2
          }), false;
          let i3 = z(s2.treeShaking), a3 = ls(s2, i3);
          if (typeof a3.get != `function`) return this.emitErrorLoadShare({
            lifecycle: `loadShare`,
            pkgName: e2,
            shareInfo: s2,
            recovered: true,
            loadContext: r2
          }), false;
          let o3 = [], c3 = (async () => {
            let e3 = await a3.get();
            a3.lib = e3, a3.loaded = true, U(a3, n2.options.name);
            for (let t3 of o3) t3.loading === c3 && !t3.lib && (t3.lib = e3, t3.loaded = true);
            return e3;
          })();
          this.setShared({
            pkgName: e2,
            loaded: false,
            shared: s2,
            publishedTargets: o3,
            from: n2.options.name,
            lib: null,
            loading: c3,
            treeShaking: i3 ? a3 : void 0
          });
          let l3 = await c3;
          return this.emitAfterLoadShare({
            lifecycle: `loadShare`,
            pkgName: e2,
            shareInfo: s2,
            selectedShared: s2,
            loadContext: r2
          }), l3;
        }
      } catch (t3) {
        throw this.emitErrorLoadShare({
          lifecycle: `loadShare`,
          pkgName: e2,
          shareInfo: a2,
          error: t3,
          loadContext: r2
        }), t3;
      }
    }
    initializeSharing(e2 = oo, t2) {
      var _a;
      let { host: n2 } = this, r2 = t2 == null ? void 0 : t2.from, i2 = t2 == null ? void 0 : t2.strategy, a2 = ((_a = t2 == null ? void 0 : t2.context) == null ? void 0 : _a.trigger) || r2 || `runtime`, o2 = t2 == null ? void 0 : t2.initScope, s2 = [];
      if (r2 !== `build`) {
        let { initTokens: t3 } = this;
        o2 || (o2 = []);
        let n3 = t3[e2];
        if (n3 || (n3 = t3[e2] = {
          from: this.host.name
        }), o2.indexOf(n3) >= 0) return s2;
        o2.push(n3);
      }
      let c2 = this.shareScopeMap, l2 = n2.options.name, u2 = I(c2, e2) ?? L(c2, e2, {}), d2 = (t3, n3) => {
        var _a2;
        let { version: r3, eager: i3 } = n3, o3 = R(u2, t3, n3.shareConfig.layer, true), s3 = I(o3, r3), c3 = !!(s3 && (`eager` in s3 && s3.eager || `shareConfig` in s3 && ((_a2 = s3.shareConfig) == null ? void 0 : _a2.eager)));
        (!s3 || s3.strategy !== `loaded-first` && !s3.loaded && (!i3 == !c3 ? l2 > s3.from : i3)) && (s3 ? o3[r3] = n3 : L(o3, r3, n3)), this.emitAfterRegisterShare(t3, {
          scope: e2,
          shared: n3,
          previousShared: s3,
          registeredShared: o3[r3],
          trigger: a2
        });
      }, f2 = async (e3) => {
        let { module: t3 } = await n2.remoteHandler.getRemoteModuleAndOptions({
          id: e3
        }), r3, i3 = {
          initiator: `loadShare`,
          id: e3,
          resourceType: `remoteEntry`,
          url: t3.remoteInfo.entry
        };
        try {
          r3 = await t3.getEntry(void 0, i3);
        } catch (i4) {
          if (!(r3 = await n2.remoteHandler.hooks.lifecycle.errorLoadRemote.emit({
            id: e3,
            error: i4,
            from: `runtime`,
            lifecycle: `beforeLoadShare`,
            remote: t3.remoteInfo,
            origin: n2
          }))) return;
        } finally {
          (r3 == null ? void 0 : r3.init) && !t3.initing && (t3.remoteEntryExports = r3, await t3.init(void 0, void 0, o2, void 0, i3));
        }
      };
      return Object.keys(n2.options.shared).forEach((t3) => {
        n2.options.shared[t3].forEach((n3) => {
          n3.scope.includes(e2) && d2(t3, n3);
        });
      }), (n2.options.shareStrategy === `version-first` || i2 === `version-first`) && n2.options.remotes.forEach((n3) => {
        var _a2;
        let { shareScope: r3 } = n3;
        (r3 === e2 || ((_a2 = t2 == null ? void 0 : t2.context) == null ? void 0 : _a2.shareScopeDispatch) === `declared` && Array.isArray(r3) && r3.includes(e2)) && s2.push(f2(n3.name));
      }), s2;
    }
    loadShareSync(e2, t2) {
      let { host: n2 } = this, r2 = t2 == null ? void 0 : t2.context, i2 = cs({
        pkgName: e2,
        extraOptions: t2,
        shareInfos: n2.options.shared
      });
      try {
        (i2 == null ? void 0 : i2.scope) && i2.scope.forEach((e3) => {
          this.initializeSharing(e3, {
            strategy: i2.strategy,
            from: t2 == null ? void 0 : t2.from,
            context: r2
          });
        });
        let { shared: a2 } = os(this.shareScopeMap, e2, i2, this.hooks.lifecycle.resolveShare, r2) || {};
        if (a2) {
          if (typeof a2.lib == `function`) return U(a2, n2.options.name), a2.loaded || (a2.loaded = true, a2.from === n2.options.name && (i2.loaded = true)), this.emitAfterLoadShare({
            lifecycle: `loadShareSync`,
            pkgName: e2,
            shareInfo: i2,
            selectedShared: a2,
            loadContext: r2
          }), a2.lib;
          if (typeof a2.get == `function`) {
            let t3 = a2.get();
            if (!(t3 instanceof Promise)) return U(a2, n2.options.name), this.setShared({
              pkgName: e2,
              loaded: true,
              from: n2.options.name,
              lib: t3,
              shared: a2
            }), this.emitAfterLoadShare({
              lifecycle: `loadShareSync`,
              pkgName: e2,
              shareInfo: i2,
              selectedShared: a2,
              loadContext: r2
            }), t3;
          }
        }
        if (i2.lib) return i2.loaded || (i2.loaded = true), this.emitAfterLoadShare({
          lifecycle: `loadShareSync`,
          pkgName: e2,
          shareInfo: i2,
          selectedShared: i2,
          loadContext: r2
        }), i2.lib;
        if (i2.get) {
          let a3 = i2.get();
          return a3 instanceof Promise && x((t2 == null ? void 0 : t2.from) === `build` ? ic : ac, W, {
            hostName: n2.options.name,
            sharedPkgName: e2
          }, void 0, K(n2.options)), i2.lib = a3, this.setShared({
            pkgName: e2,
            loaded: true,
            from: n2.options.name,
            lib: i2.lib,
            shared: i2
          }), this.emitAfterLoadShare({
            lifecycle: `loadShareSync`,
            pkgName: e2,
            shareInfo: i2,
            selectedShared: i2,
            loadContext: r2
          }), i2.lib;
        }
        x(ac, W, {
          hostName: n2.options.name,
          sharedPkgName: e2
        }, void 0, K(n2.options));
      } catch (t3) {
        throw this.emitErrorLoadShare({
          lifecycle: `loadShareSync`,
          pkgName: e2,
          shareInfo: i2,
          error: t3,
          loadContext: r2
        }), t3;
      }
    }
    initShareScopeMap(e2, t2, n2 = {}) {
      let { host: r2 } = this;
      L(this.shareScopeMap, e2, t2), this.hooks.lifecycle.initContainerShareScopeMap.emit({
        shareScope: t2,
        options: r2.options,
        origin: r2,
        scopeName: e2,
        hostShareScopeMap: n2.hostShareScopeMap
      });
    }
    setShared({ pkgName: e2, shared: t2, from: n2, lib: r2, loading: i2, loaded: a2, get: o2, treeShaking: s2, publishedTargets: c2 }) {
      let { version: l2, scope: u2 = `default`, ...d2 } = t2, f2 = Array.isArray(u2) ? u2 : [
        u2
      ], p2 = (e3) => {
        let t3 = (e4, t4, n4) => {
          n4 && !e4[t4] && (e4[t4] = n4);
        }, n3 = s2 ? e3.treeShaking : e3;
        t3(n3, `loaded`, a2), t3(n3, `loading`, i2), t3(n3, `get`, o2), t3(n3, `lib`, r2), i2 && n3.loading === i2 && (c2 == null ? void 0 : c2.push(n3));
      };
      f2.forEach((i3) => {
        var _a;
        let a3 = R(I(this.shareScopeMap, i3) ?? L(this.shareScopeMap, i3, {}), e2, (_a = t2.shareConfig) == null ? void 0 : _a.layer, true), o3 = I(a3, l2) ?? L(a3, l2, {
          version: l2,
          scope: [
            i3
          ],
          ...d2,
          lib: r2
        });
        p2(o3), n2 && o3.from !== n2 && (o3.from = n2);
      });
    }
    _setGlobalShareScopeMap(e2) {
      let t2 = ss(), n2 = e2.id || e2.name;
      n2 && !t2[n2] && (t2[n2] = this.shareScopeMap);
    }
  }, dd = class {
    constructor() {
      this.shareScopeMap = {}, this.hooks = new J({
        afterResolve: new Q(`afterResolve`)
      });
    }
    registerShared() {
      return {
        newShareInfos: {},
        allShareInfos: {}
      };
    }
    loadShare() {
      throw Error(`Shared dependency loading is disabled by experiments.optimization.disableShared.`);
    }
    loadShareSync() {
      throw Error(`Shared dependency loading is disabled by experiments.optimization.disableShared.`);
    }
    initializeSharing() {
      return [];
    }
    initShareScopeMap(e2, t2) {
      this.shareScopeMap[e2] = t2;
    }
  }, ef = class {
    constructor(e2) {
      this.hooks = new J({
        beforeRegisterRemote: new Z(`beforeRegisterRemote`),
        registerRemote: new Z(`registerRemote`),
        beforeRequest: new Q(`beforeRequest`),
        afterMatchRemote: new X(`afterMatchRemote`),
        onLoad: new X(`onLoad`),
        afterLoadRemote: new X(`afterLoadRemote`),
        handlePreloadModule: new Y(`handlePreloadModule`),
        errorLoadRemote: new X(`errorLoadRemote`),
        beforePreloadRemote: new X(`beforePreloadRemote`),
        generatePreloadAssets: new X(`generatePreloadAssets`),
        afterPreloadRemote: new X(`afterPreloadRemote`),
        loadEntry: new X()
      }), this.host = e2, this.idToRemoteMap = {};
    }
    formatAndRegisterRemote(e2, t2) {
      return (t2.remotes || []).reduce((e3, t3) => (this.registerRemote(t3, e3, {
        force: false
      }), e3), e2.remotes);
    }
    setIdToRemoteMap(e2, t2) {
      let { remote: n2, expose: r2 } = t2, { name: i2, alias: a2 } = n2;
      if (this.idToRemoteMap[e2] = {
        name: n2.name,
        expose: r2
      }, a2 && e2.startsWith(i2)) {
        let t3 = e2.replace(i2, a2);
        this.idToRemoteMap[t3] = {
          name: n2.name,
          expose: r2
        };
      } else if (a2 && e2.startsWith(a2)) {
        let t3 = e2.replace(a2, i2);
        this.idToRemoteMap[t3] = {
          name: n2.name,
          expose: r2
        };
      }
    }
    async loadRemote(e2, t2) {
      let { host: n2 } = this, r2 = ds(n2.options.remotes, e2), i2 = e2, a2 = r2 == null ? void 0 : r2.expose, o2 = r2 ? G(r2.remote) : void 0, s2;
      try {
        let { loadFactory: r3 = true } = t2 || {
          loadFactory: true
        }, { module: c2, moduleOptions: l2, remoteMatchInfo: u2 } = await this.getRemoteModuleAndOptions({
          id: e2
        }), { pkgNameOrAlias: d2, remote: f2, expose: p2, id: m2, remoteSnapshot: h2 } = u2;
        i2 = m2, a2 = p2, o2 = G(f2);
        let g2 = await c2.get(m2, p2, t2, h2), _2 = await this.hooks.lifecycle.onLoad.emit({
          id: m2,
          pkgNameOrAlias: d2,
          expose: p2,
          exposeModule: r3 ? g2 : void 0,
          exposeModuleFactory: r3 ? void 0 : g2,
          remote: f2,
          options: l2,
          moduleInstance: c2,
          origin: n2
        });
        return this.setIdToRemoteMap(e2, u2), s2 = {
          id: i2,
          expose: a2,
          remote: o2,
          options: t2,
          origin: n2
        }, typeof _2 == `function` ? _2 : g2;
      } catch (r3) {
        let { from: c2 = `runtime` } = t2 || {
          from: `runtime`
        }, l2;
        try {
          l2 = await this.hooks.lifecycle.errorLoadRemote.emit({
            id: e2,
            error: r3,
            from: c2,
            lifecycle: `onLoad`,
            expose: a2,
            remote: o2,
            origin: n2
          });
        } catch (e3) {
          throw s2 = {
            id: i2,
            expose: a2,
            remote: o2,
            options: t2,
            error: e3,
            origin: n2
          }, e3;
        }
        if (!l2) throw s2 = {
          id: i2,
          expose: a2,
          remote: o2,
          options: t2,
          error: r3,
          origin: n2
        }, r3;
        return s2 = {
          id: i2,
          expose: a2,
          remote: o2,
          options: t2,
          error: r3,
          origin: n2,
          recovered: true
        }, l2;
      } finally {
        s2 && await this.hooks.lifecycle.afterLoadRemote.emit(s2);
      }
    }
    async preloadRemote(e2) {
      let { host: t2 } = this, n2 = [];
      await this.hooks.lifecycle.beforePreloadRemote.emit({
        preloadOps: e2,
        options: t2.options,
        origin: t2
      });
      let r2 = (function(e3, t3) {
        return t3.map((t4) => {
          let n3 = (function(e4, t5) {
            for (let n4 of e4) if (t5 === n4.name || n4.alias && t5 === n4.alias) return n4;
          })(e3, t4.nameOrAlias);
          return b(n3, `Unable to preload ${t4.nameOrAlias} as it is not included in ${!n3 && p({
            remoteInfo: n3,
            remotes: e3
          })}`), {
            remote: n3,
            preloadConfig: nu(t4)
          };
        });
      })(t2.options.remotes, e2), i2 = (e3) => {
        let { preloadConfig: t3, remote: n3 } = e3, r3 = t3.exposes || [];
        return r3.length ? r3.map((r4) => ({
          ops: {
            ...e3,
            preloadConfig: {
              ...t3,
              exposes: [
                r4
              ]
            }
          },
          id: us(n3.name, r4)
        })) : [
          {
            ops: e3,
            id: `${n3.name}/*`
          }
        ];
      }, a2;
      await Promise.all(r2.flatMap(i2).map(async (e3) => {
        let { ops: r3, id: i3 } = e3, { remote: a3, preloadConfig: o3 } = r3, s2 = G(a3);
        try {
          let { globalSnapshot: e4, remoteSnapshot: c2 } = await t2.snapshotHandler.loadRemoteSnapshotInfo({
            moduleInfo: a3,
            id: i3,
            initiator: `preloadRemote`
          }), l2 = await this.hooks.lifecycle.generatePreloadAssets.emit({
            origin: t2,
            preloadOptions: r3,
            remote: a3,
            remoteInfo: s2,
            globalSnapshot: e4,
            remoteSnapshot: c2
          });
          if (!l2) return;
          let u2 = await lu(s2, t2, l2, true, {
            initiator: `preloadRemote`,
            id: i3
          }, o3.recordPreloadedAssets);
          n2.push({
            remote: a3,
            remoteInfo: s2,
            preloadConfig: o3,
            id: i3,
            results: u2
          });
        } catch (e4) {
          n2.push({
            remote: a3,
            remoteInfo: s2,
            preloadConfig: o3,
            id: i3,
            results: [
              {
                url: s2.entry,
                status: `error`,
                resourceType: /\.json(?:$|[?#])/i.test(s2.entry) ? `manifest` : `remoteEntry`,
                initiator: `preloadRemote`,
                id: i3,
                error: e4
              }
            ]
          });
        }
      }));
      let o2 = n2.flatMap((e3) => e3.results.filter((e4) => e4.status === `error` || e4.status === `timeout`));
      if (o2.length > 0 && (a2 = Error(`preloadRemote failed to load ${o2.length} resource(s).`), Object.assign(a2, {
        results: n2,
        failedResults: o2
      })), await this.hooks.lifecycle.afterPreloadRemote.emit({
        preloadOps: e2,
        options: t2.options,
        origin: t2,
        results: n2,
        error: a2
      }), a2) throw a2;
    }
    registerRemotes(e2, t2) {
      let { host: n2 } = this;
      e2.forEach((e3) => {
        this.registerRemote(e3, n2.options.remotes, {
          force: t2 == null ? void 0 : t2.force
        });
      });
    }
    initRawContainer(e2, t2, n2) {
      let { host: r2 } = this, i2 = new ed({
        host: r2,
        remoteInfo: G({
          name: e2,
          entry: t2
        })
      });
      return i2.remoteEntryExports = n2, r2.moduleCache.set(e2, i2), i2;
    }
    async getRemoteModuleAndOptions(e2) {
      let { host: t2 } = this, { id: n2 } = e2, r2;
      try {
        r2 = await this.hooks.lifecycle.beforeRequest.emit({
          id: n2,
          options: t2.options,
          origin: t2
        });
      } catch (e3) {
        if (!(r2 = await this.hooks.lifecycle.errorLoadRemote.emit({
          id: n2,
          options: t2.options,
          origin: t2,
          from: `runtime`,
          error: e3,
          lifecycle: `beforeRequest`
        }))) throw e3;
      }
      let { id: i2 } = r2, a2 = ds(t2.options.remotes, i2);
      if (!a2) try {
        x(rc, W, {
          hostName: t2.options.name,
          requestId: i2
        }, void 0, K(t2.options));
      } catch (e3) {
        throw await this.hooks.lifecycle.afterMatchRemote.emit({
          id: i2,
          options: t2.options,
          error: e3,
          origin: t2
        }), e3;
      }
      let { remote: o2 } = a2, s2 = G(o2);
      await this.hooks.lifecycle.afterMatchRemote.emit({
        id: i2,
        ...a2,
        options: t2.options,
        remoteInfo: s2,
        origin: t2
      });
      let c2 = await t2.sharedHandler.hooks.lifecycle.afterResolve.emit({
        id: i2,
        ...a2,
        options: t2.options,
        origin: t2,
        remoteInfo: s2
      }), { remote: l2, expose: u2 } = c2;
      b(l2 && u2, `The 'beforeRequest' hook was executed, but it failed to return the correct 'remote' and 'expose' values while loading ${i2}.`);
      let d2 = t2.moduleCache.get(l2.name), f2 = {
        host: t2,
        remoteInfo: s2
      };
      return d2 || (d2 = new ed(f2), t2.moduleCache.set(l2.name, d2)), {
        module: d2,
        moduleOptions: f2,
        remoteMatchInfo: c2
      };
    }
    registerRemote(e2, t2, n2) {
      let { host: r2 } = this, i2 = () => {
        if (e2.alias) {
          let n3 = t2.find((t3) => {
            var _a;
            return e2.alias && (t3.name.startsWith(e2.alias) || ((_a = t3.alias) == null ? void 0 : _a.startsWith(e2.alias)));
          });
          b(!n3, `The alias ${e2.alias} of remote ${e2.name} is not allowed to be the prefix of ${n3 && n3.name} name or alias`);
        }
        `entry` in e2 && typeof window < `u` && !e2.entry.startsWith(`http`) && (e2.entry = new URL(e2.entry, window.location.origin).href), e2.shareScope || (e2.shareScope = oo), e2.type || (e2.type = so);
      };
      this.hooks.lifecycle.beforeRegisterRemote.emit({
        remote: e2,
        origin: r2
      });
      let a2 = t2.find((t3) => t3.name === e2.name);
      if (!a2) i2(), t2.push(e2), this.hooks.lifecycle.registerRemote.emit({
        remote: e2,
        origin: r2
      });
      else {
        let o2 = [
          `The remote "${e2.name}" is already registered.`,
          `Please note that overriding it may cause unexpected errors.`
        ];
        (n2 == null ? void 0 : n2.force) && (this.removeRemote(a2), i2(), t2.push(e2), this.hooks.lifecycle.registerRemote.emit({
          remote: e2,
          origin: r2
        }), f(o2.join(` `)));
      }
    }
    removeRemote(e2) {
      var _a;
      try {
        let { host: t2 } = this, { name: n2 } = e2, r2 = t2.options.remotes.findIndex((e3) => e3.name === n2);
        r2 !== -1 && t2.options.remotes.splice(r2, 1);
        let i2 = O(w.__FEDERATION__.moduleInfo, C(e2)).key;
        delete w.__FEDERATION__.moduleInfo[i2], `entry` in e2 && (t2.snapshotHandler.manifestCache.delete(e2.entry), delete E.__FEDERATION__.__MANIFEST_LOADING__[e2.entry]);
        let { hostGlobalSnapshot: a2 } = sd(e2, t2);
        if (a2) {
          let t3 = a2 && `remotesInfo` in a2 && a2.remotesInfo && O(a2.remotesInfo, e2.name).key;
          t3 && delete a2.remotesInfo[t3];
        }
        let o2 = t2.moduleCache.get(e2.name);
        if (o2) {
          let n3 = o2.remoteInfo, r3 = n3.entryGlobalName;
          w[r3] && (((_a = Object.getOwnPropertyDescriptor(w, r3)) == null ? void 0 : _a.configurable) ? delete w[r3] : w[r3] = void 0);
          let i3 = dl(o2.remoteInfo);
          D[i3] && delete D[i3];
          let a3 = n3.buildVersion ? u(n3.name, n3.buildVersion) : n3.name, s2 = w.__FEDERATION__.__INSTANCES__.findIndex((e3) => n3.buildVersion ? e3.options.id === a3 : e3.name === a3);
          if (s2 !== -1) {
            let e3 = w.__FEDERATION__.__INSTANCES__[s2];
            a3 = e3.options.id || a3;
            let t3 = ss(), r4 = true, i4 = [];
            Object.keys(t3).forEach((e4) => {
              let a4 = t3[e4];
              a4 && Object.keys(a4).forEach((e5) => {
                let t4 = a4[e5];
                t4 && co(t4).forEach(({ pkgName: e6, layer: a5, versions: o3 }) => {
                  o3 && Object.keys(o3).forEach((s3) => {
                    let c2 = o3[s3];
                    c2 && typeof c2 == `object` && c2.from === n3.name && (c2.loaded || c2.loading ? (c2.useIn = c2.useIn.filter((e7) => e7 !== n3.name), c2.useIn.length ? r4 = false : i4.push([
                      t4,
                      e6,
                      a5,
                      s3
                    ])) : i4.push([
                      t4,
                      e6,
                      a5,
                      s3
                    ]));
                  });
                });
              });
            }), r4 && (e3.shareScopeMap = {}, delete t3[a3]), i4.forEach(([e4, t4, n4, r5]) => {
              lo(e4, t4, n4, r5);
            }), w.__FEDERATION__.__INSTANCES__.splice(s2, 1);
          }
          t2.moduleCache.delete(e2.name);
        }
      } catch (e3) {
        ce.error(`removeRemote failed: ${e3 instanceof Error ? e3.message : String(e3)}`);
      }
    }
  }, tf = typeof FEDERATION_OPTIMIZE_NO_SNAPSHOT_PLUGIN != `boolean` || !FEDERATION_OPTIMIZE_NO_SNAPSHOT_PLUGIN, nf = typeof FEDERATION_OPTIMIZE_NO_REMOTE != `boolean` || !FEDERATION_OPTIMIZE_NO_REMOTE, rf = typeof FEDERATION_OPTIMIZE_NO_SHARED != `boolean` || !FEDERATION_OPTIMIZE_NO_SHARED, af = class {
    constructor(e2) {
      this.hooks = new J({
        beforeInit: new Z(`beforeInit`),
        init: new Y(),
        beforeInitContainer: new Q(`beforeInitContainer`),
        initContainer: new Q(`initContainer`)
      }), this.version = `2.9.7`, this.moduleCache = /* @__PURE__ */ new Map(), this.loaderHook = new J({
        getModuleInfo: new Y(),
        createScript: new Y(),
        createLink: new Y(),
        fetch: new X(),
        loadEntryError: new X(),
        afterLoadEntry: new X(`afterLoadEntry`),
        beforeInitRemote: new X(`beforeInitRemote`),
        afterInitRemote: new X(`afterInitRemote`),
        beforeGetExpose: new X(`beforeGetExpose`),
        afterGetExpose: new X(`afterGetExpose`),
        beforeExecuteFactory: new X(`beforeExecuteFactory`),
        afterExecuteFactory: new X(`afterExecuteFactory`),
        getModuleFactory: new X()
      }), this.bridgeHook = new J({
        beforeBridgeRender: new Y(),
        afterBridgeRender: new Y(),
        beforeBridgeDestroy: new Y(),
        afterBridgeDestroy: new Y(),
        afterBridgeRouteSync: new Y()
      });
      let t2 = nf && tf ? [
        {
          name: `snapshot-plugin`,
          async afterResolve(e3) {
            let { remote: t3, pkgNameOrAlias: n3, expose: r2, origin: i2, remoteInfo: a2, id: o2 } = e3;
            if (!le(t3) || !ue(t3)) {
              let { remoteSnapshot: s2, globalSnapshot: c2 } = await i2.snapshotHandler.loadRemoteSnapshotInfo({
                moduleInfo: t3,
                id: us(t3.name, r2)
              });
              rd(a2, s2);
              let l2 = [
                {
                  nameOrAlias: n3,
                  exposes: [
                    r2
                  ],
                  resourceCategory: `sync`,
                  share: false,
                  depsRemote: false,
                  recordPreloadedAssets: true
                }
              ];
              await i2.remoteHandler.hooks.lifecycle.beforePreloadRemote.emit({
                preloadOps: l2,
                options: i2.options,
                origin: i2
              });
              let [u2] = l2;
              if (u2) {
                let e4 = {
                  remote: t3,
                  preloadConfig: u2
                }, n4 = await i2.remoteHandler.hooks.lifecycle.generatePreloadAssets.emit({
                  origin: i2,
                  preloadOptions: e4,
                  remoteInfo: a2,
                  remote: t3,
                  remoteSnapshot: s2,
                  globalSnapshot: c2
                });
                n4 && lu(a2, i2, n4, false, {
                  initiator: `loadRemote`,
                  id: o2
                }, u2.recordPreloadedAssets).catch(() => void 0);
              }
              return {
                ...e3,
                remoteSnapshot: s2
              };
            }
            return e3;
          }
        },
        {
          name: `generate-preload-assets-plugin`,
          async generatePreloadAssets(e3) {
            let { origin: t3, preloadOptions: n3, remoteInfo: r2, remote: i2, globalSnapshot: a2, remoteSnapshot: o2 } = e3;
            return le(i2) && ue(i2) ? {
              cssAssets: [],
              jsAssetsWithoutEntry: [],
              entryAssets: [
                {
                  name: i2.name,
                  url: i2.entry,
                  moduleInfo: {
                    name: r2.name,
                    entry: i2.entry,
                    type: r2.type || `global`,
                    entryGlobalName: ``,
                    shareScope: ``
                  }
                }
              ]
            } : (rd(r2, o2), (function(e4, t4, n4, r3, i3) {
              let a3 = [], o3 = [], s2 = [], c2 = /* @__PURE__ */ new Set(), l2 = /* @__PURE__ */ new Set(), { options: u2 } = e4, { preloadConfig: f2 } = t4, { depsRemote: p2 } = f2;
              if (ad(r3, n4, (t5, n5, r4) => {
                var _a;
                var i4;
                let c3;
                if (r4) c3 = f2;
                else if (Array.isArray(p2)) {
                  let e5 = p2.find((e6) => e6.nameOrAlias === n5.name || e6.nameOrAlias === n5.alias);
                  if (!e5) return;
                  c3 = nu(e5);
                } else if (p2 === true) c3 = f2;
                else return;
                let l3 = d(t5, rt(t5).url);
                l3 && s2.push({
                  name: n5.name,
                  moduleInfo: {
                    name: n5.name,
                    entry: l3,
                    type: `remoteEntryType` in t5 ? t5.remoteEntryType : `global`,
                    entryGlobalName: `globalName` in t5 ? t5.globalName : n5.name,
                    shareScope: ``,
                    version: `version` in t5 ? t5.version : void 0
                  },
                  url: l3
                });
                let u3 = `modules` in t5 ? t5.modules : [], m3 = (i4 = c3.exposes) ? i4.map((e5) => e5 === `.` ? e5 : e5.startsWith(`./`) ? e5.replace(`./`, ``) : e5) : [];
                m3.length && `modules` in t5 && (u3 = (_a = t5 == null ? void 0 : t5.modules) == null ? void 0 : _a.reduce((e5, t6) => ((m3 == null ? void 0 : m3.indexOf(t6.moduleName)) !== -1 && e5.push(t6), e5), []));
                function h2(e5) {
                  let n6 = e5.map((e6) => d(t5, e6));
                  return c3.filter ? n6.filter(c3.filter) : n6;
                }
                if (u3) {
                  let r5 = u3.length;
                  for (let i5 = 0; i5 < r5; i5++) {
                    let r6 = u3[i5], s3 = `${n5.name}/${r6.moduleName}`;
                    e4.remoteHandler.hooks.lifecycle.handlePreloadModule.emit({
                      id: r6.moduleName === `.` ? n5.name : s3,
                      name: n5.name,
                      remoteSnapshot: t5,
                      preloadConfig: c3,
                      remote: n5,
                      origin: e4
                    }), cn(s3) || (c3.resourceCategory === `all` ? (a3.push(...h2(r6.assets.css.async)), a3.push(...h2(r6.assets.css.sync)), o3.push(...h2(r6.assets.js.async)), o3.push(...h2(r6.assets.js.sync))) : c3.resourceCategory === `sync` && (a3.push(...h2(r6.assets.css.sync)), o3.push(...h2(r6.assets.js.sync))), ln(s3));
                  }
                }
              }, true, {}, i3), i3.shared && i3.shared.length > 0) {
                let t5 = (t6, n5) => {
                  let { shared: r4 } = os(e4.shareScopeMap, n5.sharedName, t6, e4.sharedHandler.hooks.lifecycle.resolveShare) || {};
                  r4 && typeof r4.lib == `function` && (n5.assets.js.sync.forEach((e5) => {
                    c2.add(d(i3, e5));
                  }), n5.assets.css.sync.forEach((e5) => {
                    l2.add(d(i3, e5));
                  }));
                };
                (function(e5) {
                  if (!e5.some((e6) => e6.shareScope === void 0)) return e5;
                  let t6 = /* @__PURE__ */ new Set();
                  for (let n5 of e5) n5.shareScope !== void 0 && t6.add(oe(n5));
                  return t6.size ? e5.map((e6) => e6.shareScope === void 0 && t6.has(oe(e6)) ? {
                    ...e6,
                    shareScope: `default`
                  } : e6) : e5;
                })(i3.shared).forEach((e5) => {
                  var _a;
                  let n5 = (_a = u2.shared) == null ? void 0 : _a[e5.sharedName];
                  if (!n5) return;
                  let r4 = nt(e5.shareScope || `default`);
                  n5.filter((t6) => (!e5.version || t6.version === e5.version) && (t6.shareConfig.layer ?? void 0) === e5.layer && (!e5.shareScope || t6.scope.some((e6) => r4.includes(e6)))).forEach((n6) => {
                    t5(n6, e5);
                  });
                });
              }
              let m2 = o3.filter((e5) => !c2.has(e5) && !od(`script`, e5));
              return {
                cssAssets: a3.filter((e5) => !l2.has(e5) && !od(`link`, e5)),
                jsAssetsWithoutEntry: m2,
                entryAssets: s2.filter((e5) => !od(`script`, e5.url))
              };
            })(t3, n3, r2, a2, o2));
          }
        }
      ] : [], n2 = {
        id: typeof FEDERATION_BUILD_IDENTIFIER < `u` ? FEDERATION_BUILD_IDENTIFIER : ``,
        name: e2.name,
        plugins: t2,
        remotes: [],
        shared: {},
        inBrowser: true
      };
      this.name = e2.name, this.options = n2, this.snapshotHandler = nf ? new cd(this) : new ld(), this.sharedHandler = rf ? new ud(this) : new dd(), this.remoteHandler = nf ? new ef(this) : new nd(), this.shareScopeMap = this.sharedHandler.shareScopeMap, this.registerPlugins([
        ...n2.plugins,
        ...e2.plugins || []
      ]), this.options = this.formatOptions(n2, e2);
    }
    initOptions(e2) {
      e2.name && e2.name !== this.options.name && x(se(cc, W)), this.registerPlugins(e2.plugins);
      let t2 = this.formatOptions(this.options, e2);
      return this.options = t2, t2;
    }
    async loadShare(e2, t2) {
      return this.sharedHandler.loadShare(e2, t2);
    }
    loadShareSync(e2, t2) {
      return this.sharedHandler.loadShareSync(e2, t2);
    }
    initializeSharing(e2 = oo, t2) {
      return this.sharedHandler.initializeSharing(e2, t2);
    }
    initRawContainer(e2, t2, n2) {
      return this.remoteHandler.initRawContainer(e2, t2, n2);
    }
    async loadRemote(e2, t2) {
      return this.remoteHandler.loadRemote(e2, t2);
    }
    async preloadRemote(e2) {
      return this.remoteHandler.preloadRemote(e2);
    }
    initShareScopeMap(e2, t2, n2 = {}) {
      this.sharedHandler.initShareScopeMap(e2, t2, n2);
    }
    formatOptions(e2, t2) {
      let n2 = rf ? es(e2, t2).allShareInfos : {}, { userOptions: r2, options: i2 } = this.hooks.lifecycle.beforeInit.emit({
        origin: this,
        userOptions: t2,
        options: e2,
        shareInfo: n2
      }), a2 = this.remoteHandler.formatAndRegisterRemote(i2, r2), { allShareInfos: o2 } = this.sharedHandler.registerShared(i2, r2), s2 = [
        ...i2.plugins
      ];
      r2.plugins && r2.plugins.forEach((e3) => {
        s2.includes(e3) || s2.push(e3);
      });
      let c2 = {
        ...e2,
        ...t2,
        plugins: s2,
        remotes: a2,
        shared: o2,
        id: r2.id || e2.id
      };
      return this.hooks.lifecycle.init.emit({
        origin: this,
        options: c2
      }), c2;
    }
    registerPlugins(e2) {
      this.options.plugins = (function(e3, t2) {
        let n2 = /* @__PURE__ */ new Map();
        t2.options.plugins.forEach((e4) => {
          e4 && n2.set(e4.name, e4);
        });
        let r2 = [
          t2.hooks,
          t2.remoteHandler.hooks,
          t2.sharedHandler.hooks,
          t2.snapshotHandler.hooks,
          t2.loaderHook,
          t2.bridgeHook
        ];
        return (function(e4) {
          let t3 = /* @__PURE__ */ new Map();
          return [
            ...e4 || [],
            ...sn()
          ].forEach((e5) => {
            e5 && (b(tt(e5), `Plugin configuration is invalid.`), b(e5.name, `A name must be provided by the plugin.`), t3.has(e5.name) || t3.set(e5.name, e5));
          }), Array.from(t3.values());
        })(e3).forEach((e4) => {
          var _a;
          if (n2.set(e4.name, e4), t2.hooks.registerPlugins[e4.name]) return;
          let i2 = (function(e5, t3) {
            return t3 === void 0 ? e5 : {
              ...t3,
              name: e5.name,
              version: e5.version
            };
          })(e4, (_a = e4.apply) == null ? void 0 : _a.call(e4, t2));
          r2.forEach((e5) => {
            e5.applyPlugin(i2);
          });
        }), Array.from(n2.values());
      })(e2, this);
    }
    registerRemotes(e2, t2) {
      return this.remoteHandler.registerRemotes(e2, t2);
    }
    registerShared(e2) {
      this.sharedHandler.registerShared(this.options, {
        ...this.options,
        shared: e2
      });
    }
  };
  ({
    ...uu.global
  });
  of = uu.share;
  uu.utils;
  var sf = null;
  cf = function(e2) {
    var t2;
    let n2 = (function(e3, t3) {
      let n3 = typeof FEDERATION_BUILD_IDENTIFIER < `u` ? FEDERATION_BUILD_IDENTIFIER : ``;
      return w.__FEDERATION__.__INSTANCES__.find((r3) => !!(n3 && r3.options.id === n3 || r3.options.name === e3 && !r3.options.version && !t3 || r3.options.name === e3 && t3 && r3.options.version === t3));
    })(e2.name, e2.version), r2 = {
      ...e2,
      id: e2.id || ``
    };
    return n2 ? (n2.initOptions(r2), sf || (sf = n2), n2) : sf = (t2 = new (ut() || af)({
      id: `${r2.name}@${r2.version || Date.now()}`,
      ...r2
    }), lt(t2), t2);
  };
  dt(af);
})();
export {
  __tla,
  e as i,
  of as n,
  ct as r,
  cf as t
};
