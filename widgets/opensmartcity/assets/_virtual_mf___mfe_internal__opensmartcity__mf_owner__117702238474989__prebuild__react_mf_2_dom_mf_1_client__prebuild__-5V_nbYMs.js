import { r as e, t } from "./rolldown-runtime-BLXQ4ufn.js";
import { n, t as r } from "./react-dom-XEzxvlUI.js";
var i = t(((e2) => {
  function t2(e3, t3) {
    var n3 = e3.length;
    for (e3.push(t3); 0 < n3; ) {
      var r3 = n3 - 1 >>> 1, a3 = e3[r3];
      if (0 < i2(a3, t3)) e3[r3] = t3, e3[n3] = a3, n3 = r3;
      else break;
    }
  }
  function n2(e3) {
    return e3.length === 0 ? null : e3[0];
  }
  function r2(e3) {
    if (e3.length === 0) return null;
    var t3 = e3[0], n3 = e3.pop();
    if (n3 !== t3) {
      e3[0] = n3;
      for (var r3 = 0, a3 = e3.length, o3 = a3 >>> 1; r3 < o3; ) {
        var s3 = 2 * (r3 + 1) - 1, c3 = e3[s3], l3 = s3 + 1, u3 = e3[l3];
        if (0 > i2(c3, n3)) l3 < a3 && 0 > i2(u3, c3) ? (e3[r3] = u3, e3[l3] = n3, r3 = l3) : (e3[r3] = c3, e3[s3] = n3, r3 = s3);
        else if (l3 < a3 && 0 > i2(u3, n3)) e3[r3] = u3, e3[l3] = n3, r3 = l3;
        else break;
      }
    }
    return t3;
  }
  function i2(e3, t3) {
    var n3 = e3.sortIndex - t3.sortIndex;
    return n3 === 0 ? e3.id - t3.id : n3;
  }
  if (e2.unstable_now = void 0, typeof performance == `object` && typeof performance.now == `function`) {
    var a2 = performance;
    e2.unstable_now = function() {
      return a2.now();
    };
  } else {
    var o2 = Date, s2 = o2.now();
    e2.unstable_now = function() {
      return o2.now() - s2;
    };
  }
  var c2 = [], l2 = [], u2 = 1, d2 = null, f = 3, p = false, m = false, h = false, g = false, _ = typeof setTimeout == `function` ? setTimeout : null, v = typeof clearTimeout == `function` ? clearTimeout : null, y = typeof setImmediate < `u` ? setImmediate : null;
  function b(e3) {
    for (var i3 = n2(l2); i3 !== null; ) {
      if (i3.callback === null) r2(l2);
      else if (i3.startTime <= e3) r2(l2), i3.sortIndex = i3.expirationTime, t2(c2, i3);
      else break;
      i3 = n2(l2);
    }
  }
  function ee(e3) {
    if (h = false, b(e3), !m) {
      if (n2(c2) !== null) m = true, te || (te = true, oe());
      else {
        var t3 = n2(l2);
        t3 !== null && le(ee, t3.startTime - e3);
      }
    }
  }
  var te = false, ne = -1, re = 5, ie = -1;
  function x() {
    return g ? true : !(e2.unstable_now() - ie < re);
  }
  function ae() {
    if (g = false, te) {
      var t3 = e2.unstable_now();
      ie = t3;
      var i3 = true;
      try {
        e: {
          m = false, h && (h = false, v(ne), ne = -1), p = true;
          var a3 = f;
          try {
            t: {
              for (b(t3), d2 = n2(c2); d2 !== null && !(d2.expirationTime > t3 && x()); ) {
                var o3 = d2.callback;
                if (typeof o3 == `function`) {
                  d2.callback = null, f = d2.priorityLevel;
                  var s3 = o3(d2.expirationTime <= t3);
                  if (t3 = e2.unstable_now(), typeof s3 == `function`) {
                    d2.callback = s3, b(t3), i3 = true;
                    break t;
                  }
                  d2 === n2(c2) && r2(c2), b(t3);
                } else r2(c2);
                d2 = n2(c2);
              }
              if (d2 !== null) i3 = true;
              else {
                var u3 = n2(l2);
                u3 !== null && le(ee, u3.startTime - t3), i3 = false;
              }
            }
            break e;
          } finally {
            d2 = null, f = a3, p = false;
          }
          i3 = void 0;
        }
      } finally {
        i3 ? oe() : te = false;
      }
    }
  }
  var oe;
  if (typeof y == `function`) oe = function() {
    y(ae);
  };
  else if (typeof MessageChannel < `u`) {
    var se = new MessageChannel(), ce = se.port2;
    se.port1.onmessage = ae, oe = function() {
      ce.postMessage(null);
    };
  } else oe = function() {
    _(ae, 0);
  };
  function le(t3, n3) {
    ne = _(function() {
      t3(e2.unstable_now());
    }, n3);
  }
  e2.unstable_IdlePriority = 5, e2.unstable_ImmediatePriority = 1, e2.unstable_LowPriority = 4, e2.unstable_NormalPriority = 3, e2.unstable_Profiling = null, e2.unstable_UserBlockingPriority = 2, e2.unstable_cancelCallback = function(e3) {
    e3.callback = null;
  }, e2.unstable_forceFrameRate = function(e3) {
    0 > e3 || 125 < e3 ? console.error(`forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported`) : re = 0 < e3 ? Math.floor(1e3 / e3) : 5;
  }, e2.unstable_getCurrentPriorityLevel = function() {
    return f;
  }, e2.unstable_next = function(e3) {
    switch (f) {
      case 1:
      case 2:
      case 3:
        var t3 = 3;
        break;
      default:
        t3 = f;
    }
    var n3 = f;
    f = t3;
    try {
      return e3();
    } finally {
      f = n3;
    }
  }, e2.unstable_requestPaint = function() {
    g = true;
  }, e2.unstable_runWithPriority = function(e3, t3) {
    switch (e3) {
      case 1:
      case 2:
      case 3:
      case 4:
      case 5:
        break;
      default:
        e3 = 3;
    }
    var n3 = f;
    f = e3;
    try {
      return t3();
    } finally {
      f = n3;
    }
  }, e2.unstable_scheduleCallback = function(r3, i3, a3) {
    var o3 = e2.unstable_now();
    switch (typeof a3 == `object` && a3 ? (a3 = a3.delay, a3 = typeof a3 == `number` && 0 < a3 ? o3 + a3 : o3) : a3 = o3, r3) {
      case 1:
        var s3 = -1;
        break;
      case 2:
        s3 = 250;
        break;
      case 5:
        s3 = 1073741823;
        break;
      case 4:
        s3 = 1e4;
        break;
      default:
        s3 = 5e3;
    }
    return s3 = a3 + s3, r3 = { id: u2++, callback: i3, priorityLevel: r3, startTime: a3, expirationTime: s3, sortIndex: -1 }, a3 > o3 ? (r3.sortIndex = a3, t2(l2, r3), n2(c2) === null && r3 === n2(l2) && (h ? (v(ne), ne = -1) : h = true, le(ee, a3 - o3))) : (r3.sortIndex = s3, t2(c2, r3), m || p || (m = true, te || (te = true, oe()))), r3;
  }, e2.unstable_shouldYield = x, e2.unstable_wrapCallback = function(e3) {
    var t3 = f;
    return function() {
      var n3 = f;
      f = t3;
      try {
        return e3.apply(this, arguments);
      } finally {
        f = n3;
      }
    };
  };
})), a = t(((e2, t2) => {
  t2.exports = i();
})), o = t(((e2) => {
  var w = a(), t2 = n(), i2 = r();
  function s2(e9) {
    var t9 = `https://react.dev/errors/` + e9;
    if (1 < arguments.length) {
      t9 += `?args[]=` + encodeURIComponent(arguments[1]);
      for (var n9 = 2; n9 < arguments.length; n9++) t9 += `&args[]=` + encodeURIComponent(arguments[n9]);
    }
    return `Minified React error #` + e9 + `; visit ` + t9 + ` for the full message or use the non-minified dev environment for full errors and additional helpful warnings.`;
  }
  function c2(e9) {
    return !(!e9 || e9.nodeType !== 1 && e9.nodeType !== 9 && e9.nodeType !== 11);
  }
  function l2(e9) {
    for (var t9 = e9, n9 = t9; n9 && !n9.alternate; ) (t9 = n9).flags & 4098 && (e9 = t9.return), n9 = t9.return;
    for (; t9.return; ) t9 = t9.return;
    return t9.tag === 3 ? e9 : null;
  }
  function u2(e9) {
    if (e9.tag === 13) {
      var t9 = e9.memoizedState;
      if (t9 === null && (e9 = e9.alternate) !== null && (t9 = e9.memoizedState), t9 !== null) return t9.dehydrated;
    }
    return null;
  }
  function d2(e9) {
    if (e9.tag === 31) {
      var t9 = e9.memoizedState;
      if (t9 === null && (e9 = e9.alternate) !== null && (t9 = e9.memoizedState), t9 !== null) return t9.dehydrated;
    }
    return null;
  }
  function f(e9) {
    if (l2(e9) !== e9) throw Error(s2(188));
  }
  function p(e9) {
    var t9 = e9.tag;
    if (t9 === 5 || t9 === 26 || t9 === 27 || t9 === 6) return e9;
    for (e9 = e9.child; e9 !== null; ) {
      if ((t9 = p(e9)) !== null) return t9;
      e9 = e9.sibling;
    }
    return null;
  }
  function m(e9, t9, n9, r9, i9, a9) {
    for (; e9 !== null; ) {
      if ((e9.tag === 5 || e9.tag === 27 || e9.tag === 6) && n9(e9, r9, i9, a9) || (e9.tag !== 22 || e9.memoizedState === null) && (t9 || e9.tag !== 5 && e9.tag !== 27) && m(e9.child, t9, n9, r9, i9, a9)) return true;
      e9 = e9.sibling;
    }
    return false;
  }
  function h(e9) {
    for (e9 = e9.return; e9 !== null; ) {
      if (e9.tag === 3 || e9.tag === 5 || e9.tag === 27) return e9;
      e9 = e9.return;
    }
    return null;
  }
  function g(e9) {
    var t9 = false;
    for (e9 = e9.return; e9 !== null && (e9.tag === 4 && (t9 = true), e9.tag !== 3 && e9.tag !== 5 && e9.tag !== 27); ) e9 = e9.return;
    return t9;
  }
  function _(e9) {
    var t9 = [null, null], n9 = h(e9);
    return n9 === null || v(t9, e9, n9.child, { foundSelf: false }), t9;
  }
  function v(e9, t9, n9, r9) {
    for (; n9 !== null; ) {
      if (n9 === t9) r9.foundSelf = true;
      else if (n9.tag === 5 || n9.tag === 27 || n9.tag === 6) {
        if (r9.foundSelf) return e9[1] = n9, true;
        e9[0] = n9;
      } else if ((n9.tag !== 22 || n9.memoizedState === null) && v(e9, t9, n9.child, r9)) return true;
      n9 = n9.sibling;
    }
    return false;
  }
  function y(e9) {
    switch (e9.tag) {
      case 5:
      case 27:
      case 6:
        return e9.stateNode;
      case 3:
        return e9.stateNode.containerInfo;
      default:
        throw Error(s2(559));
    }
  }
  var b = null, ee = null;
  function te(e9, t9, n9) {
    return e9 === n9 || e9 === t9 && (b = e9, true);
  }
  function ne(e9, t9, n9) {
    return e9 === n9 ? (ee = e9, false) : e9 === t9 && (ee !== null && (b = e9), true);
  }
  function re(e9) {
    if (e9 === null) return null;
    do
      e9 = e9 === null ? null : e9.return;
    while (e9 && e9.tag !== 5 && e9.tag !== 27 && e9.tag !== 3);
    return e9 || null;
  }
  function ie(e9, t9, n9) {
    for (var r9 = 0, i9 = e9; i9; i9 = n9(i9)) r9++;
    i9 = 0;
    for (var a9 = t9; a9; a9 = n9(a9)) i9++;
    for (; 0 < r9 - i9; ) e9 = n9(e9), r9--;
    for (; 0 < i9 - r9; ) t9 = n9(t9), i9--;
    for (; r9--; ) {
      if (e9 === t9 || t9 !== null && e9 === t9.alternate) return e9;
      e9 = n9(e9), t9 = n9(t9);
    }
    return null;
  }
  var x = Object.assign, ae = /* @__PURE__ */ Symbol.for(`react.element`), oe = /* @__PURE__ */ Symbol.for(`react.transitional.element`), se = /* @__PURE__ */ Symbol.for(`react.portal`), ce = /* @__PURE__ */ Symbol.for(`react.fragment`), le = /* @__PURE__ */ Symbol.for(`react.strict_mode`), ue = /* @__PURE__ */ Symbol.for(`react.profiler`), de = /* @__PURE__ */ Symbol.for(`react.consumer`), fe = /* @__PURE__ */ Symbol.for(`react.context`), pe = /* @__PURE__ */ Symbol.for(`react.forward_ref`), me = /* @__PURE__ */ Symbol.for(`react.suspense`), he = /* @__PURE__ */ Symbol.for(`react.suspense_list`), ge = /* @__PURE__ */ Symbol.for(`react.memo`), _e = /* @__PURE__ */ Symbol.for(`react.lazy`), ve = /* @__PURE__ */ Symbol.for(`react.activity`), ye = /* @__PURE__ */ Symbol.for(`react.legacy_hidden`), be = /* @__PURE__ */ Symbol.for(`react.memo_cache_sentinel`), xe = /* @__PURE__ */ Symbol.for(`react.view_transition`), Se = /* @__PURE__ */ Symbol.for(`react.recoverable`), Ce = Symbol.iterator;
  function we(e9) {
    return typeof e9 != `object` || !e9 ? null : typeof (e9 = Ce && e9[Ce] || e9[`@@iterator`]) == `function` ? e9 : null;
  }
  var Te = /* @__PURE__ */ Symbol.for(`react.client.reference`);
  function Ee(e9) {
    if (e9 == null) return null;
    if (typeof e9 == `function`) return e9.$$typeof === Te ? null : e9.displayName || e9.name || null;
    if (typeof e9 == `string`) return e9;
    switch (e9) {
      case ce:
        return `Fragment`;
      case ue:
        return `Profiler`;
      case le:
        return `StrictMode`;
      case me:
        return `Suspense`;
      case he:
        return `SuspenseList`;
      case ve:
        return `Activity`;
      case xe:
        return `ViewTransition`;
    }
    if (typeof e9 == `object`) switch (e9.$$typeof) {
      case se:
        return `Portal`;
      case fe:
        return e9.displayName || `Context`;
      case de:
        return (e9._context.displayName || `Context`) + `.Consumer`;
      case pe:
        var t9 = e9.render;
        return e9 = e9.displayName, e9 || (e9 = (e9 = t9.displayName || t9.name || ``) === `` ? `ForwardRef` : `ForwardRef(` + e9 + `)`);
      case ge:
        return (t9 = e9.displayName || null) === null ? Ee(e9.type) || `Memo` : t9;
      case _e:
        t9 = e9._payload, e9 = e9._init;
        try {
          return Ee(e9(t9));
        } catch {
        }
    }
    return null;
  }
  var et = Array.isArray, S = t2.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, C = i2.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, tt = { pending: false, data: null, method: null, action: null }, nt = [], rt = -1;
  function o2(e9) {
    return { current: e9 };
  }
  function it(e9) {
    0 > rt || (e9.current = nt[rt], nt[rt] = null, rt--);
  }
  function T(e9, t9) {
    rt++, nt[rt] = e9.current, e9.current = t9;
  }
  var at = o2(null), ot = o2(null), st = o2(null), ct = o2(null);
  function lt(e9, t9) {
    switch (T(st, t9), T(ot, e9), T(at, null), t9.nodeType) {
      case 9:
      case 11:
        e9 = (e9 = t9.documentElement) && (e9 = e9.namespaceURI) ? _6(e9) : 0;
        break;
      default:
        if (e9 = t9.tagName, t9 = t9.namespaceURI) t9 = _6(t9), e9 = v6(t9, e9);
        else switch (e9) {
          case `svg`:
            e9 = 1;
            break;
          case `math`:
            e9 = 2;
            break;
          default:
            e9 = 0;
        }
    }
    it(at), T(at, e9);
  }
  function ut() {
    it(at), it(ot), it(st);
  }
  function dt(e9) {
    var t9 = e9.memoizedState;
    t9 !== null && (wx._currentValue = t9.memoizedState, T(ct, e9)), t9 = at.current;
    var n9 = v6(t9, e9.type);
    t9 !== n9 && (T(ot, e9), T(at, n9));
  }
  function ft(e9) {
    ot.current === e9 && (it(at), it(ot)), ct.current === e9 && (it(ct), wx._currentValue = tt);
  }
  var pt, mt;
  function ht(e9) {
    if (pt === void 0) try {
      throw Error();
    } catch (e10) {
      var t9 = e10.stack.trim().match(/\n( *(at )?)/);
      pt = t9 && t9[1] || ``, mt = -1 < e10.stack.indexOf(`
    at`) ? ` (<anonymous>)` : -1 < e10.stack.indexOf(`@`) ? `@unknown:0:0` : ``;
    }
    return `
` + pt + e9 + mt;
  }
  var gt = false;
  function _t(e9, t9) {
    if (!e9 || gt) return ``;
    gt = true;
    var n9 = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var r9 = { DetermineComponentFrameRoot: function() {
        try {
          if (t9) {
            var n10 = function() {
              throw Error();
            };
            if (Object.defineProperty(n10.prototype, "props", { set: function() {
              throw Error();
            } }), typeof Reflect == `object` && Reflect.construct) {
              try {
                Reflect.construct(n10, []);
              } catch (e10) {
                var r10 = e10;
              }
              Reflect.construct(e9, [], n10);
            } else {
              try {
                n10.call();
              } catch (e10) {
                r10 = e10;
              }
              n10 = false;
              try {
                var i10 = Object.getOwnPropertyDescriptor(e9.prototype, `props`);
                Object.defineProperty(e9.prototype, "props", { configurable: true, set: function() {
                  throw Error();
                } }), n10 = true, new e9();
              } finally {
                n10 && (i10 === void 0 ? delete e9.prototype.props : Object.defineProperty(e9.prototype, "props", i10));
              }
            }
          } else {
            try {
              throw Error();
            } catch (e10) {
              r10 = e10;
            }
            (n10 = e9()) && typeof n10.catch == `function` && n10.catch(function() {
            });
          }
        } catch (e10) {
          if (e10 && r10 && typeof e10.stack == `string`) return [e10.stack, r10.stack];
        }
        return [null, null];
      } };
      r9.DetermineComponentFrameRoot.displayName = `DetermineComponentFrameRoot`;
      var i9 = Object.getOwnPropertyDescriptor(r9.DetermineComponentFrameRoot, `name`);
      i9 && i9.configurable && Object.defineProperty(r9.DetermineComponentFrameRoot, "name", { value: `DetermineComponentFrameRoot` });
      var a9 = r9.DetermineComponentFrameRoot(), o9 = a9[0], s9 = a9[1];
      if (o9 && s9) {
        var c9 = o9.split(`
`), l9 = s9.split(`
`);
        for (i9 = r9 = 0; r9 < c9.length && !c9[r9].includes(`DetermineComponentFrameRoot`); ) r9++;
        for (; i9 < l9.length && !l9[i9].includes(`DetermineComponentFrameRoot`); ) i9++;
        if (r9 === c9.length || i9 === l9.length) for (r9 = c9.length - 1, i9 = l9.length - 1; 1 <= r9 && 0 <= i9 && c9[r9] !== l9[i9]; ) i9--;
        for (; 1 <= r9 && 0 <= i9; r9--, i9--) if (c9[r9] !== l9[i9]) {
          if (r9 !== 1 || i9 !== 1) do
            if (r9--, i9--, 0 > i9 || c9[r9] !== l9[i9]) {
              var u9 = `
` + c9[r9].replace(` at new `, ` at `);
              return e9.displayName && u9.includes(`<anonymous>`) && (u9 = u9.replace(`<anonymous>`, e9.displayName)), u9;
            }
          while (1 <= r9 && 0 <= i9);
          break;
        }
      }
    } finally {
      gt = false, Error.prepareStackTrace = n9;
    }
    return (n9 = e9 ? e9.displayName || e9.name : ``) ? ht(n9) : ``;
  }
  function vt(e9, t9) {
    switch (e9.tag) {
      case 26:
      case 27:
      case 5:
        return ht(e9.type);
      case 16:
        return ht(`Lazy`);
      case 13:
        return e9.child !== t9 && t9 !== null ? ht(`Suspense Fallback`) : ht(`Suspense`);
      case 19:
        return ht(`SuspenseList`);
      case 0:
      case 15:
        return _t(e9.type, false);
      case 11:
        return _t(e9.type.render, false);
      case 1:
        return _t(e9.type, true);
      case 31:
        return ht(`Activity`);
      case 30:
        return ht(`ViewTransition`);
      default:
        return ``;
    }
  }
  function yt(e9) {
    try {
      var t9 = ``, n9 = null;
      do
        t9 += vt(e9, n9), n9 = e9, e9 = e9.return;
      while (e9);
      return t9;
    } catch (e10) {
      return `
Error generating stack: ` + e10.message + `
` + e10.stack;
    }
  }
  var bt = Object.prototype.hasOwnProperty, xt = w.unstable_scheduleCallback, St = w.unstable_cancelCallback, Ct = w.unstable_shouldYield, wt = w.unstable_requestPaint, Tt = w.unstable_now, Et = w.unstable_getCurrentPriorityLevel, en = w.unstable_ImmediatePriority, tn = w.unstable_UserBlockingPriority, nn = w.unstable_NormalPriority, rn = w.unstable_LowPriority, an = w.unstable_IdlePriority, on = w.log, sn = w.unstable_setDisableYieldValue, cn = null, ln = null;
  function un(e9) {
    if (typeof on == `function` && sn(e9), ln && typeof ln.setStrictMode == `function`) try {
      ln.setStrictMode(cn, e9);
    } catch {
    }
  }
  var dn = Math.clz32 ? Math.clz32 : function(e9) {
    return (e9 >>>= 0) == 0 ? 32 : 31 - (fn(e9) / pn | 0) | 0;
  }, fn = Math.log, pn = Math.LN2, mn = 256, hn = 262144, gn = 4194304;
  function _n(e9) {
    var t9 = e9 & 42;
    if (t9 !== 0) return t9;
    switch (e9 & -e9) {
      case 1:
        return 1;
      case 2:
        return 2;
      case 4:
        return 4;
      case 8:
        return 8;
      case 16:
        return 16;
      case 32:
        return 32;
      case 64:
        return 64;
      case 128:
        return 128;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
        return e9 & -e9;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e9 & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e9 & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e9;
    }
  }
  function vn(e9, t9, n9) {
    var r9 = e9.pendingLanes;
    if (r9 === 0) return 0;
    var i9 = 0, a9 = e9.suspendedLanes, o9 = e9.pingedLanes;
    e9 = e9.warmLanes;
    var s9 = r9 & 134217727;
    return s9 === 0 ? (s9 = r9 & ~a9) === 0 ? o9 === 0 ? n9 || (n9 = r9 & ~e9) !== 0 && (i9 = _n(n9)) : i9 = _n(o9) : i9 = _n(s9) : (r9 = s9 & ~a9) === 0 ? (o9 &= s9) === 0 ? n9 || (n9 = s9 & ~e9) !== 0 && (i9 = _n(n9)) : i9 = _n(o9) : i9 = _n(r9), i9 === 0 ? 0 : t9 !== 0 && t9 !== i9 && (t9 & a9) === 0 && (a9 = i9 & -i9, n9 = t9 & -t9, a9 >= n9 || a9 === 32 && n9 & 4194048) ? t9 : i9;
  }
  function yn(e9, t9) {
    return (e9.pendingLanes & ~(e9.suspendedLanes & ~e9.pingedLanes) & t9) === 0;
  }
  function bn(e9, t9) {
    t9 & 8 && (t9 |= t9 & 32);
    var n9 = e9.entangledLanes;
    if (n9 !== 0) for (e9 = e9.entanglements, n9 &= t9; 0 < n9; ) {
      var r9 = 31 - dn(n9), i9 = 1 << r9;
      t9 |= e9[r9], n9 &= ~i9;
    }
    return t9;
  }
  function xn(e9, t9) {
    switch (e9) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t9 + 250;
      case 16:
      case 32:
      case 128:
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return t9 + 5e3;
      default:
        return -1;
    }
  }
  function Sn() {
    var e9 = gn;
    return !((gn <<= 1) & 62914560) && (gn = 4194304), e9;
  }
  function Cn(e9) {
    for (var t9 = [], n9 = 0; 31 > n9; n9++) t9.push(e9);
    return t9;
  }
  function wn(e9, t9) {
    e9.pendingLanes |= t9, t9 !== 268435456 && (e9.suspendedLanes = 0, e9.pingedLanes = 0, e9.warmLanes = 0);
  }
  function Tn(e9, t9, n9) {
    e9.pendingLanes |= t9, e9.suspendedLanes &= ~t9;
    var r9 = 31 - dn(t9);
    e9.entangledLanes |= t9, e9.entanglements[r9] = e9.entanglements[r9] | 1073741824 | n9 & 261930;
  }
  function En(e9, t9) {
    var n9 = e9.entangledLanes |= t9;
    for (e9 = e9.entanglements; n9; ) {
      var r9 = 31 - dn(n9), i9 = 1 << r9;
      i9 & t9 | e9[r9] & t9 && (e9[r9] |= t9), n9 &= ~i9;
    }
  }
  function er(e9, t9) {
    var n9 = t9 & -t9;
    return ((n9 = n9 & 42 ? 1 : tr(n9)) & (e9.suspendedLanes | t9)) === 0 ? n9 : 0;
  }
  function tr(e9) {
    switch (e9) {
      case 2:
        e9 = 1;
        break;
      case 8:
        e9 = 4;
        break;
      case 32:
        e9 = 16;
        break;
      case 256:
      case 512:
      case 1024:
      case 2048:
      case 4096:
      case 8192:
      case 16384:
      case 32768:
      case 65536:
      case 131072:
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        e9 = 128;
        break;
      case 268435456:
        e9 = 134217728;
        break;
      default:
        e9 = 0;
    }
    return e9;
  }
  function nr(e9) {
    return e9 &= -e9, 2 < e9 ? 8 < e9 ? e9 & 134217727 ? 32 : 268435456 : 8 : 2;
  }
  function rr() {
    var e9 = C.p;
    return e9 === 0 ? (e9 = window.event) === void 0 ? 32 : p5(e9.type) : e9;
  }
  function ir(e9, t9) {
    var n9 = C.p;
    try {
      return C.p = e9, t9();
    } finally {
      C.p = n9;
    }
  }
  var ar = Math.random().toString(36).slice(2), or = `__reactFiber$` + ar, sr = `__reactProps$` + ar, cr = `__reactContainer$` + ar, lr = `__reactEvents$` + ar, ur = `__reactListeners$` + ar, dr = `__reactHandles$` + ar, fr = `__reactResources$` + ar, pr = `__reactMarker$` + ar, mr = `__reactLoad$` + ar;
  function hr(e9) {
    delete e9[or], delete e9[sr], delete e9[ur], delete e9[dr];
  }
  function gr(e9) {
    var t9;
    if (t9 = e9[or]) return t9;
    for (var n9 = e9.parentNode; n9; ) {
      if (t9 = n9[cr] || n9[or]) {
        if (n9 = t9.alternate, t9.child !== null || n9 !== null && n9.child !== null) for (e9 = h8(e9); e9 !== null; ) {
          if (n9 = e9[or]) return n9;
          e9 = h8(e9);
        }
        return t9;
      }
      e9 = n9, n9 = e9.parentNode;
    }
    return null;
  }
  function _r(e9) {
    if (e9 = e9[or] || e9[cr]) {
      var t9 = e9.tag;
      if (t9 === 5 || t9 === 6 || t9 === 13 || t9 === 31 || t9 === 26 || t9 === 27 || t9 === 3) return e9;
    }
    return null;
  }
  function vr(e9) {
    var t9 = e9.tag;
    if (t9 === 5 || t9 === 26 || t9 === 27 || t9 === 6) return e9.stateNode;
    throw Error(s2(33));
  }
  function yr(e9) {
    var t9 = e9[fr];
    return t9 || (t9 = e9[fr] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() });
  }
  function E(e9) {
    e9[pr] = true;
  }
  function br(e9) {
    e9[mr] = void 0;
  }
  var xr = /* @__PURE__ */ new Set(), Sr = {};
  function Cr(e9, t9) {
    wr(e9, t9), wr(e9 + `Capture`, t9);
  }
  function wr(e9, t9) {
    for (Sr[e9] = t9, e9 = 0; e9 < t9.length; e9++) xr.add(t9[e9]);
  }
  var Tr = RegExp(`^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$`), Er = {}, ei = {}, D = false;
  function ti() {
    var e9 = D;
    return D = false, e9;
  }
  function ni(e9, t9, n9) {
    if (bt.call(ei, t9) || !bt.call(Er, t9) && (Tr.test(t9) ? ei[t9] = true : (Er[t9] = true, 0))) {
      if (n9 === null) e9.removeAttribute(t9);
      else {
        switch (typeof n9) {
          case `undefined`:
          case `function`:
          case `symbol`:
            e9.removeAttribute(t9);
            return;
          case `boolean`:
            var r9 = t9.toLowerCase().slice(0, 5);
            if (r9 !== `data-` && r9 !== `aria-`) {
              e9.removeAttribute(t9);
              return;
            }
        }
        e9.setAttribute(t9, n9);
      }
    }
  }
  function ri(e9, t9, n9) {
    if (n9 === null) e9.removeAttribute(t9);
    else {
      switch (typeof n9) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e9.removeAttribute(t9);
          return;
      }
      e9.setAttribute(t9, n9);
    }
  }
  function ii(e9, t9, n9, r9) {
    if (r9 === null) e9.removeAttribute(n9);
    else {
      switch (typeof r9) {
        case `undefined`:
        case `function`:
        case `symbol`:
        case `boolean`:
          e9.removeAttribute(n9);
          return;
      }
      e9.setAttributeNS(t9, n9, r9);
    }
  }
  function ai(e9) {
    switch (typeof e9) {
      case `bigint`:
      case `boolean`:
      case `number`:
      case `string`:
      case `undefined`:
      case `object`:
        return e9;
      default:
        return ``;
    }
  }
  function oi(e9) {
    var t9 = e9.type;
    return (e9 = e9.nodeName) && e9.toLowerCase() === `input` && (t9 === `checkbox` || t9 === `radio`);
  }
  function si(e9) {
    if (!e9._valueTracker) {
      var t9 = oi(e9) ? `checked` : `value`;
      e9._valueTracker = (function(e10, t10, n9) {
        var r9 = Object.getOwnPropertyDescriptor(e10.constructor.prototype, t10);
        if (!e10.hasOwnProperty(t10) && r9 !== void 0 && typeof r9.get == `function` && typeof r9.set == `function`) {
          var i9 = r9.get, a9 = r9.set;
          return Object.defineProperty(e10, t10, { configurable: true, get: function() {
            return i9.call(this);
          }, set: function(e11) {
            n9 = `` + e11, a9.call(this, e11);
          } }), Object.defineProperty(e10, t10, { enumerable: r9.enumerable }), { getValue: function() {
            return n9;
          }, setValue: function(e11) {
            n9 = `` + e11;
          }, stopTracking: function() {
            e10._valueTracker = null, delete e10[t10];
          } };
        }
      })(e9, t9, `` + e9[t9]);
    }
  }
  function ci(e9) {
    if (!e9) return false;
    var t9 = e9._valueTracker;
    if (!t9) return true;
    var n9 = t9.getValue(), r9 = ``;
    return e9 && (r9 = oi(e9) ? e9.checked ? `true` : `false` : e9.value), (e9 = r9) !== n9 && (t9.setValue(e9), true);
  }
  var li = /[\n"\\]/g;
  function ui(e9) {
    return e9.replace(li, function(e10) {
      return `\\` + e10.charCodeAt(0).toString(16) + ` `;
    });
  }
  function di(e9, t9, n9, r9, i9, a9, o9, s9) {
    e9.name = ``, o9 != null && typeof o9 != `function` && typeof o9 != `symbol` && typeof o9 != `boolean` ? e9.type = o9 : e9.removeAttribute(`type`), t9 == null ? o9 !== `submit` && o9 !== `reset` || e9.removeAttribute(`value`) : o9 === `number` ? (t9 === 0 && e9.value === `` || e9.value != t9) && (e9.value = `` + ai(t9)) : e9.value !== `` + ai(t9) && (e9.value = `` + ai(t9)), t9 == null ? n9 == null ? r9 != null && e9.removeAttribute(`value`) : pi(e9, ai(n9)) : o9 === `number` && e9.value == t9 ? pi(e9, ai(e9.value)) : pi(e9, ai(t9)), i9 == null && a9 != null && (e9.defaultChecked = !!a9), i9 != null && (e9.checked = i9 && typeof i9 != `function` && typeof i9 != `symbol`), s9 != null && typeof s9 != `function` && typeof s9 != `symbol` && typeof s9 != `boolean` ? e9.name = `` + ai(s9) : e9.removeAttribute(`name`);
  }
  function fi(e9, t9, n9, r9, i9, a9, o9, s9) {
    if (a9 != null && typeof a9 != `function` && typeof a9 != `symbol` && typeof a9 != `boolean` && (e9.type = a9), t9 != null || n9 != null) {
      if (!(a9 !== `submit` && a9 !== `reset` || t9 != null)) {
        si(e9);
        return;
      }
      n9 = n9 == null ? `` : `` + ai(n9), t9 = t9 == null ? n9 : `` + ai(t9), s9 || t9 === e9.value || (e9.value = t9), e9.defaultValue = t9;
    }
    r9 ?? (r9 = i9), r9 = typeof r9 != `function` && typeof r9 != `symbol` && !!r9, e9.checked = s9 ? e9.checked : !!r9, e9.defaultChecked = !!r9, o9 != null && typeof o9 != `function` && typeof o9 != `symbol` && typeof o9 != `boolean` && (e9.name = o9), si(e9);
  }
  function pi(e9, t9) {
    e9.defaultValue !== `` + t9 && (e9.defaultValue = `` + t9);
  }
  function mi(e9, t9, n9, r9) {
    if (e9 = e9.options, t9) {
      t9 = {};
      for (var i9 = 0; i9 < n9.length; i9++) t9[`$` + n9[i9]] = true;
      for (n9 = 0; n9 < e9.length; n9++) i9 = t9.hasOwnProperty(`$` + e9[n9].value), e9[n9].selected !== i9 && (e9[n9].selected = i9), i9 && r9 && (e9[n9].defaultSelected = true);
    } else {
      for (n9 = `` + ai(n9), t9 = null, i9 = 0; i9 < e9.length; i9++) {
        if (e9[i9].value === n9) {
          e9[i9].selected = true, r9 && (e9[i9].defaultSelected = true);
          return;
        }
        t9 !== null || e9[i9].disabled || (t9 = e9[i9]);
      }
      t9 !== null && (t9.selected = true);
    }
  }
  function hi(e9, t9, n9) {
    t9 != null && ((t9 = `` + ai(t9)) !== e9.value && (e9.value = t9), n9 == null) ? e9.defaultValue !== t9 && (e9.defaultValue = t9) : e9.defaultValue = n9 == null ? `` : `` + ai(n9);
  }
  function gi(e9, t9, n9, r9) {
    if (t9 == null) {
      if (r9 != null) {
        if (n9 != null) throw Error(s2(92));
        if (et(r9)) {
          if (1 < r9.length) throw Error(s2(93));
          r9 = r9[0];
        }
        n9 = r9;
      }
      t9 = n9 ?? (n9 = ``);
    }
    n9 = ai(t9), e9.defaultValue = n9, (r9 = e9.textContent) === n9 && r9 !== `` && r9 !== null && (e9.value = r9), si(e9);
  }
  function _i(e9, t9) {
    if (t9) {
      var n9 = e9.firstChild;
      if (n9 && n9 === e9.lastChild && n9.nodeType === 3) {
        n9.nodeValue = t9;
        return;
      }
    }
    e9.textContent = t9;
  }
  var vi = new Set(`animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp`.split(` `));
  function yi(e9, t9, n9) {
    var r9 = t9.indexOf(`--`) === 0;
    n9 == null || typeof n9 == `boolean` || n9 === `` ? r9 ? e9.setProperty(t9, ``) : t9 === `float` ? e9.cssFloat = `` : e9[t9] = `` : r9 ? e9.setProperty(t9, n9) : typeof n9 != `number` || n9 === 0 || vi.has(t9) ? t9 === `float` ? e9.cssFloat = n9 : e9[t9] = (`` + n9).trim() : e9[t9] = n9 + `px`;
  }
  function bi(e9, t9, n9) {
    if (t9 != null && typeof t9 != `object`) throw Error(s2(62));
    if (e9 = e9.style, n9 != null) {
      for (var r9 in n9) !n9.hasOwnProperty(r9) || t9 != null && t9.hasOwnProperty(r9) || (r9.indexOf(`--`) === 0 ? e9.setProperty(r9, ``) : r9 === `float` ? e9.cssFloat = `` : e9[r9] = ``, D = true);
      for (var i9 in t9) r9 = t9[i9], t9.hasOwnProperty(i9) && n9[i9] !== r9 && (yi(e9, i9, r9), D = true);
    } else for (var a9 in t9) t9.hasOwnProperty(a9) && yi(e9, a9, t9[a9]);
  }
  function xi(e9) {
    if (e9.indexOf(`-`) === -1) return false;
    switch (e9) {
      case `annotation-xml`:
      case `color-profile`:
      case `font-face`:
      case `font-face-src`:
      case `font-face-uri`:
      case `font-face-format`:
      case `font-face-name`:
      case `missing-glyph`:
        return false;
      default:
        return true;
    }
  }
  var Si = /* @__PURE__ */ new Map([[`acceptCharset`, `accept-charset`], [`htmlFor`, `for`], [`httpEquiv`, `http-equiv`], [`crossOrigin`, `crossorigin`], [`accentHeight`, `accent-height`], [`alignmentBaseline`, `alignment-baseline`], [`arabicForm`, `arabic-form`], [`baselineShift`, `baseline-shift`], [`capHeight`, `cap-height`], [`clipPath`, `clip-path`], [`clipRule`, `clip-rule`], [`colorInterpolation`, `color-interpolation`], [`colorInterpolationFilters`, `color-interpolation-filters`], [`colorProfile`, `color-profile`], [`colorRendering`, `color-rendering`], [`dominantBaseline`, `dominant-baseline`], [`enableBackground`, `enable-background`], [`fillOpacity`, `fill-opacity`], [`fillRule`, `fill-rule`], [`floodColor`, `flood-color`], [`floodOpacity`, `flood-opacity`], [`fontFamily`, `font-family`], [`fontSize`, `font-size`], [`fontSizeAdjust`, `font-size-adjust`], [`fontStretch`, `font-stretch`], [`fontStyle`, `font-style`], [`fontVariant`, `font-variant`], [`fontWeight`, `font-weight`], [`glyphName`, `glyph-name`], [`glyphOrientationHorizontal`, `glyph-orientation-horizontal`], [`glyphOrientationVertical`, `glyph-orientation-vertical`], [`horizAdvX`, `horiz-adv-x`], [`horizOriginX`, `horiz-origin-x`], [`imageRendering`, `image-rendering`], [`letterSpacing`, `letter-spacing`], [`lightingColor`, `lighting-color`], [`markerEnd`, `marker-end`], [`markerMid`, `marker-mid`], [`markerStart`, `marker-start`], [`maskType`, `mask-type`], [`overlinePosition`, `overline-position`], [`overlineThickness`, `overline-thickness`], [`paintOrder`, `paint-order`], [`panose-1`, `panose-1`], [`pointerEvents`, `pointer-events`], [`renderingIntent`, `rendering-intent`], [`shapeRendering`, `shape-rendering`], [`stopColor`, `stop-color`], [`stopOpacity`, `stop-opacity`], [`strikethroughPosition`, `strikethrough-position`], [`strikethroughThickness`, `strikethrough-thickness`], [`strokeDasharray`, `stroke-dasharray`], [`strokeDashoffset`, `stroke-dashoffset`], [`strokeLinecap`, `stroke-linecap`], [`strokeLinejoin`, `stroke-linejoin`], [`strokeMiterlimit`, `stroke-miterlimit`], [`strokeOpacity`, `stroke-opacity`], [`strokeWidth`, `stroke-width`], [`textAnchor`, `text-anchor`], [`textDecoration`, `text-decoration`], [`textRendering`, `text-rendering`], [`transformOrigin`, `transform-origin`], [`underlinePosition`, `underline-position`], [`underlineThickness`, `underline-thickness`], [`unicodeBidi`, `unicode-bidi`], [`unicodeRange`, `unicode-range`], [`unitsPerEm`, `units-per-em`], [`vAlphabetic`, `v-alphabetic`], [`vHanging`, `v-hanging`], [`vIdeographic`, `v-ideographic`], [`vMathematical`, `v-mathematical`], [`vectorEffect`, `vector-effect`], [`vertAdvY`, `vert-adv-y`], [`vertOriginX`, `vert-origin-x`], [`vertOriginY`, `vert-origin-y`], [`wordSpacing`, `word-spacing`], [`writingMode`, `writing-mode`], [`xmlnsXlink`, `xmlns:xlink`], [`xHeight`, `x-height`]]), Ci = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function wi(e9) {
    return Ci.test(`` + e9) ? `javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')` : e9;
  }
  function Ti() {
  }
  var Ei = null;
  function ea(e9) {
    return (e9 = e9.target || e9.srcElement || window).correspondingUseElement && (e9 = e9.correspondingUseElement), e9.nodeType === 3 ? e9.parentNode : e9;
  }
  var ta = null, na = null;
  function ra(e9) {
    var t9 = _r(e9);
    if (t9 && (e9 = t9.stateNode)) {
      var n9 = e9[sr] || null;
      switch (e9 = t9.stateNode, t9.type) {
        case `input`:
          if (di(e9, n9.value, n9.defaultValue, n9.defaultValue, n9.checked, n9.defaultChecked, n9.type, n9.name), t9 = n9.name, n9.type === `radio` && t9 != null) {
            for (n9 = e9; n9.parentNode; ) n9 = n9.parentNode;
            for (n9 = n9.querySelectorAll(`input[name="` + ui(`` + t9) + `"][type="radio"]`), t9 = 0; t9 < n9.length; t9++) {
              var r9 = n9[t9];
              if (r9 !== e9 && r9.form === e9.form) {
                var i9 = r9[sr] || null;
                if (!i9) throw Error(s2(90));
                di(r9, i9.value, i9.defaultValue, i9.defaultValue, i9.checked, i9.defaultChecked, i9.type, i9.name);
              }
            }
            for (t9 = 0; t9 < n9.length; t9++) (r9 = n9[t9]).form === e9.form && ci(r9);
          }
          break;
        case `textarea`:
          hi(e9, n9.value, n9.defaultValue);
          break;
        case `select`:
          (t9 = n9.value) != null && mi(e9, !!n9.multiple, t9, false);
      }
    }
  }
  var ia = false;
  function aa(e9, t9, n9) {
    if (ia) return e9(t9, n9);
    ia = true;
    try {
      return e9(t9);
    } finally {
      if (ia = false, (ta !== null || na !== null) && (E2(), ta && (t9 = ta, e9 = na, na = ta = null, ra(t9), e9))) for (t9 = 0; t9 < e9.length; t9++) ra(e9[t9]);
    }
  }
  function oa(e9, t9) {
    var n9 = e9.stateNode;
    if (n9 === null) return null;
    var r9 = n9[sr] || null;
    if (r9 === null) return null;
    switch (n9 = r9[t9], t9) {
      case `onClick`:
      case `onClickCapture`:
      case `onDoubleClick`:
      case `onDoubleClickCapture`:
      case `onMouseDown`:
      case `onMouseDownCapture`:
      case `onMouseMove`:
      case `onMouseMoveCapture`:
      case `onMouseUp`:
      case `onMouseUpCapture`:
      case `onMouseEnter`:
        (r9 = !r9.disabled) || (e9 = e9.type, r9 = e9 !== `button` && e9 !== `input` && e9 !== `select` && e9 !== `textarea`), e9 = !r9;
        break;
      default:
        e9 = false;
    }
    if (e9) return null;
    if (n9 && typeof n9 != `function`) throw Error(s2(231, t9, typeof n9));
    return n9;
  }
  var sa = typeof window < `u` && window.document !== void 0 && window.document.createElement !== void 0, ca = false;
  if (sa) try {
    var la = {};
    Object.defineProperty(la, "passive", { get: function() {
      ca = true;
    } }), window.addEventListener(`test`, la, la), window.removeEventListener(`test`, la, la);
  } catch {
    ca = false;
  }
  var ua = null, da = null, fa = null;
  function pa() {
    if (fa) return fa;
    var e9, t9 = da, n9 = t9.length, r9, i9 = `value` in ua ? ua.value : ua.textContent, a9 = i9.length;
    for (e9 = 0; e9 < n9 && t9[e9] === i9[e9]; e9++) ;
    var o9 = n9 - e9;
    for (r9 = 1; r9 <= o9 && t9[n9 - r9] === i9[a9 - r9]; r9++) ;
    return fa = i9.slice(e9, 1 < r9 ? 1 - r9 : void 0);
  }
  function ma(e9) {
    var t9 = e9.keyCode;
    return `charCode` in e9 ? (e9 = e9.charCode) === 0 && t9 === 13 && (e9 = 13) : e9 = t9, e9 === 10 && (e9 = 13), 32 <= e9 || e9 === 13 ? e9 : 0;
  }
  function ha() {
    return true;
  }
  function ga() {
    return false;
  }
  function _a(e9) {
    function t9(t10, n9, r9, i9, a9) {
      for (var o9 in this._reactName = t10, this._targetInst = r9, this.type = n9, this.nativeEvent = i9, this.target = a9, this.currentTarget = null, e9) e9.hasOwnProperty(o9) && (t10 = e9[o9], this[o9] = t10 ? t10(i9) : i9[o9]);
      return this.isDefaultPrevented = (i9.defaultPrevented == null ? false === i9.returnValue : i9.defaultPrevented) ? ha : ga, this.isPropagationStopped = ga, this;
    }
    return x(t9.prototype, { preventDefault: function() {
      this.defaultPrevented = true;
      var e10 = this.nativeEvent;
      e10 && (e10.preventDefault ? e10.preventDefault() : typeof e10.returnValue != `unknown` && (e10.returnValue = false), this.isDefaultPrevented = ha);
    }, stopPropagation: function() {
      var e10 = this.nativeEvent;
      e10 && (e10.stopPropagation ? e10.stopPropagation() : typeof e10.cancelBubble != `unknown` && (e10.cancelBubble = true), this.isPropagationStopped = ha);
    }, persist: function() {
    }, isPersistent: ha }), t9;
  }
  var va = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(e9) {
    return e9.timeStamp || Date.now();
  }, defaultPrevented: 0, isTrusted: 0 }, ya = _a(va), ba = x({}, va, { view: 0, detail: 0 }), xa = _a(ba), Sa, Ca, wa, Ta = x({}, ba, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: lo, button: 0, buttons: 0, relatedTarget: function(e9) {
    return e9.relatedTarget === void 0 ? e9.fromElement === e9.srcElement ? e9.toElement : e9.fromElement : e9.relatedTarget;
  }, movementX: function(e9) {
    return `movementX` in e9 ? e9.movementX : (e9 !== wa && (wa && e9.type === `mousemove` ? (Sa = e9.screenX - wa.screenX, Ca = e9.screenY - wa.screenY) : Ca = Sa = 0, wa = e9), Sa);
  }, movementY: function(e9) {
    return `movementY` in e9 ? e9.movementY : Ca;
  } }), Ea = _a(Ta), eo = _a(x({}, Ta, { dataTransfer: 0 })), to = _a(x({}, ba, { relatedTarget: 0 })), no = _a(x({}, va, { animationName: 0, elapsedTime: 0, pseudoElement: 0 })), ro = _a(x({}, va, { clipboardData: function(e9) {
    return `clipboardData` in e9 ? e9.clipboardData : window.clipboardData;
  } })), io = _a(x({}, va, { data: 0 })), ao = { Esc: `Escape`, Spacebar: ` `, Left: `ArrowLeft`, Up: `ArrowUp`, Right: `ArrowRight`, Down: `ArrowDown`, Del: `Delete`, Win: `OS`, Menu: `ContextMenu`, Apps: `ContextMenu`, Scroll: `ScrollLock`, MozPrintableKey: `Unidentified` }, oo = { 8: `Backspace`, 9: `Tab`, 12: `Clear`, 13: `Enter`, 16: `Shift`, 17: `Control`, 18: `Alt`, 19: `Pause`, 20: `CapsLock`, 27: `Escape`, 32: ` `, 33: `PageUp`, 34: `PageDown`, 35: `End`, 36: `Home`, 37: `ArrowLeft`, 38: `ArrowUp`, 39: `ArrowRight`, 40: `ArrowDown`, 45: `Insert`, 46: `Delete`, 112: `F1`, 113: `F2`, 114: `F3`, 115: `F4`, 116: `F5`, 117: `F6`, 118: `F7`, 119: `F8`, 120: `F9`, 121: `F10`, 122: `F11`, 123: `F12`, 144: `NumLock`, 145: `ScrollLock`, 224: `Meta` }, so = { Alt: `altKey`, Control: `ctrlKey`, Meta: `metaKey`, Shift: `shiftKey` };
  function co(e9) {
    var t9 = this.nativeEvent;
    return t9.getModifierState ? t9.getModifierState(e9) : (e9 = so[e9]) ? !!t9[e9] : false;
  }
  function lo() {
    return co;
  }
  var uo = _a(x({}, ba, { key: function(e9) {
    if (e9.key) {
      var t9 = ao[e9.key] || e9.key;
      if (t9 !== `Unidentified`) return t9;
    }
    return e9.type === `keypress` ? (e9 = ma(e9)) === 13 ? `Enter` : String.fromCharCode(e9) : e9.type === `keydown` || e9.type === `keyup` ? oo[e9.keyCode] || `Unidentified` : ``;
  }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: lo, charCode: function(e9) {
    return e9.type === `keypress` ? ma(e9) : 0;
  }, keyCode: function(e9) {
    return e9.type === `keydown` || e9.type === `keyup` ? e9.keyCode : 0;
  }, which: function(e9) {
    return e9.type === `keypress` ? ma(e9) : e9.type === `keydown` || e9.type === `keyup` ? e9.keyCode : 0;
  } })), fo = _a(x({}, Ta, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 })), po = _a(x({}, va, { submitter: 0 })), mo = _a(x({}, ba, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: lo })), ho = _a(x({}, va, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 })), go = _a(x({}, Ta, { deltaX: function(e9) {
    return `deltaX` in e9 ? e9.deltaX : `wheelDeltaX` in e9 ? -e9.wheelDeltaX : 0;
  }, deltaY: function(e9) {
    return `deltaY` in e9 ? e9.deltaY : `wheelDeltaY` in e9 ? -e9.wheelDeltaY : `wheelDelta` in e9 ? -e9.wheelDelta : 0;
  }, deltaZ: 0, deltaMode: 0 })), _o = _a(x({}, va, { newState: 0, oldState: 0, source: 0 })), vo = [9, 13, 27, 32], yo = sa && `CompositionEvent` in window, bo = null;
  sa && `documentMode` in document && (bo = document.documentMode);
  var xo = sa && `TextEvent` in window && !bo, So = sa && (!yo || bo && 8 < bo && 11 >= bo), Co = ` `, wo = false;
  function To(e9, t9) {
    switch (e9) {
      case `keyup`:
        return vo.indexOf(t9.keyCode) !== -1;
      case `keydown`:
        return t9.keyCode !== 229;
      case `keypress`:
      case `mousedown`:
      case `focusout`:
        return true;
      default:
        return false;
    }
  }
  function Eo(e9) {
    return typeof (e9 = e9.detail) == `object` && `data` in e9 ? e9.data : null;
  }
  var es = false, ts = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
  function ns(e9) {
    var t9 = e9 && e9.nodeName && e9.nodeName.toLowerCase();
    return t9 === `input` ? !!ts[e9.type] : t9 === `textarea`;
  }
  function rs(e9, t9, n9, r9) {
    ta ? na ? na.push(r9) : na = [r9] : ta = r9, t9 = n6(t9, `onChange`), 0 < t9.length && (n9 = new ya(`onChange`, `change`, null, n9, r9), e9.push({ event: n9, listeners: t9 }));
  }
  var is = null, as = null;
  function os(e9) {
    S3(e9, 0);
  }
  function ss(e9) {
    if (ci(vr(e9))) return e9;
  }
  function cs(e9, t9) {
    if (e9 === `change`) return t9;
  }
  var ls = false;
  if (sa) {
    var us;
    if (sa) {
      var ds = `oninput` in document;
      if (!ds) {
        var fs = document.createElement(`div`);
        fs.setAttribute(`oninput`, `return;`), ds = typeof fs.oninput == `function`;
      }
      us = ds;
    } else us = false;
    ls = us && (!document.documentMode || 9 < document.documentMode);
  }
  function ps() {
    is && (is.detachEvent(`onpropertychange`, ms), as = is = null);
  }
  function ms(e9) {
    if (e9.propertyName === `value` && ss(as)) {
      var t9 = [];
      rs(t9, as, e9, ea(e9)), aa(os, t9);
    }
  }
  function hs(e9, t9, n9) {
    e9 === `focusin` ? (ps(), is = t9, as = n9, is.attachEvent(`onpropertychange`, ms)) : e9 === `focusout` && ps();
  }
  function gs(e9) {
    if (e9 === `selectionchange` || e9 === `keyup` || e9 === `keydown`) return ss(as);
  }
  function _s(e9, t9) {
    if (e9 === `click`) return ss(t9);
  }
  function vs(e9, t9) {
    if (e9 === `input` || e9 === `change`) return ss(t9);
  }
  var ys = typeof Object.is == `function` ? Object.is : function(e9, t9) {
    return e9 === t9 && (e9 !== 0 || 1 / e9 == 1 / t9) || e9 !== e9 && t9 !== t9;
  };
  function bs(e9, t9) {
    if (ys(e9, t9)) return true;
    if (typeof e9 != `object` || !e9 || typeof t9 != `object` || !t9) return false;
    var n9 = Object.keys(e9), r9 = Object.keys(t9);
    if (n9.length !== r9.length) return false;
    for (r9 = 0; r9 < n9.length; r9++) {
      var i9 = n9[r9];
      if (!bt.call(t9, i9) || !ys(e9[i9], t9[i9])) return false;
    }
    return true;
  }
  function xs(e9) {
    if ((e9 || (e9 = typeof document < `u` ? document : void 0)) === void 0) return null;
    try {
      return e9.activeElement || e9.body;
    } catch {
      return e9.body;
    }
  }
  function Ss(e9) {
    for (; e9 && e9.firstChild; ) e9 = e9.firstChild;
    return e9;
  }
  function Cs(e9, t9) {
    var n9 = Ss(e9);
    e9 = 0;
    for (var r9; n9; ) {
      if (n9.nodeType === 3) {
        if (r9 = e9 + n9.textContent.length, e9 <= t9 && r9 >= t9) return { node: n9, offset: t9 - e9 };
        e9 = r9;
      }
      e: {
        for (; n9; ) {
          if (n9.nextSibling) {
            n9 = n9.nextSibling;
            break e;
          }
          n9 = n9.parentNode;
        }
        n9 = void 0;
      }
      n9 = Ss(n9);
    }
  }
  function ws(e9, t9) {
    return e9 && t9 ? e9 === t9 ? true : e9 && e9.nodeType === 3 ? false : t9 && t9.nodeType === 3 ? ws(e9, t9.parentNode) : `contains` in e9 ? e9.contains(t9) : e9.compareDocumentPosition ? !!(e9.compareDocumentPosition(t9) & 16) : false : false;
  }
  function Ts(e9) {
    e9 = e9 != null && e9.ownerDocument != null && e9.ownerDocument.defaultView != null ? e9.ownerDocument.defaultView : window;
    for (var t9 = xs(e9.document); t9 instanceof e9.HTMLIFrameElement; ) {
      try {
        var n9 = typeof t9.contentWindow.location.href == `string`;
      } catch {
        n9 = false;
      }
      if (n9) e9 = t9.contentWindow;
      else break;
      t9 = xs(e9.document);
    }
    return t9;
  }
  function Es(e9) {
    var t9 = e9 && e9.nodeName && e9.nodeName.toLowerCase();
    return t9 && (t9 === `input` && (e9.type === `text` || e9.type === `search` || e9.type === `tel` || e9.type === `url` || e9.type === `password`) || t9 === `textarea` || e9.contentEditable === `true`);
  }
  var ec = sa && `documentMode` in document && 11 >= document.documentMode, tc = null, nc = null, rc = null, ic = false;
  function ac(e9, t9, n9) {
    var r9 = n9.window === n9 ? n9.document : n9.nodeType === 9 ? n9 : n9.ownerDocument;
    ic || tc == null || tc !== xs(r9) || (r9 = tc, `selectionStart` in r9 && Es(r9) ? r9 = { start: r9.selectionStart, end: r9.selectionEnd } : (r9 = (r9.ownerDocument && r9.ownerDocument.defaultView || window).getSelection(), r9 = { anchorNode: r9.anchorNode, anchorOffset: r9.anchorOffset, focusNode: r9.focusNode, focusOffset: r9.focusOffset }), rc && bs(rc, r9) || (rc = r9, r9 = n6(nc, `onSelect`), 0 < r9.length && (t9 = new ya(`onSelect`, `select`, null, t9, n9), e9.push({ event: t9, listeners: r9 }), t9.target = tc)));
  }
  function oc(e9, t9) {
    var n9 = {};
    return n9[e9.toLowerCase()] = t9.toLowerCase(), n9[`Webkit` + e9] = `webkit` + t9, n9[`Moz` + e9] = `moz` + t9, n9;
  }
  var sc = { animationend: oc(`Animation`, `AnimationEnd`), animationiteration: oc(`Animation`, `AnimationIteration`), animationstart: oc(`Animation`, `AnimationStart`), transitionrun: oc(`Transition`, `TransitionRun`), transitionstart: oc(`Transition`, `TransitionStart`), transitioncancel: oc(`Transition`, `TransitionCancel`), transitionend: oc(`Transition`, `TransitionEnd`) }, cc = {}, lc = {};
  sa && (lc = document.createElement(`div`).style, `AnimationEvent` in window || (delete sc.animationend.animation, delete sc.animationiteration.animation, delete sc.animationstart.animation), `TransitionEvent` in window || delete sc.transitionend.transition);
  function uc(e9) {
    if (cc[e9]) return cc[e9];
    if (!sc[e9]) return e9;
    var t9 = sc[e9], n9;
    for (n9 in t9) if (t9.hasOwnProperty(n9) && n9 in lc) return cc[e9] = t9[n9];
    return e9;
  }
  var dc = uc(`animationend`), fc = uc(`animationiteration`), pc = uc(`animationstart`), mc = uc(`transitionrun`), hc = uc(`transitionstart`), gc = uc(`transitioncancel`), _c = uc(`transitionend`), vc = /* @__PURE__ */ new Map(), yc = `abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel`.split(` `);
  yc.push(`scrollEnd`);
  function bc(e9, t9) {
    vc.set(e9, t9), Cr(t9, [e9]);
  }
  var xc = 0;
  function Sc(e9, t9) {
    if (e9.name != null && e9.name !== `auto`) return e9.name;
    if (t9.autoName !== null) return t9.autoName;
    e9 = s22.identifierPrefix;
    var n9 = xc++;
    return e9 = `_` + e9 + `t_` + n9.toString(32) + `_`, t9.autoName = e9;
  }
  function Cc(e9) {
    if (e9 == null || typeof e9 == `string`) return e9;
    var t9 = null, n9 = h2;
    if (n9 !== null) for (var r9 = 0; r9 < n9.length; r9++) {
      var i9 = e9[n9[r9]];
      if (i9 != null) {
        if (i9 === `none`) return `none`;
        t9 = t9 == null ? i9 : t9 + (` ` + i9);
      }
    }
    return t9 ?? e9.default;
  }
  function wc(e9, t9) {
    return e9 = Cc(e9), (t9 = Cc(t9)) == null ? e9 === `auto` ? null : e9 : t9 === `auto` ? null : t9;
  }
  var Tc = typeof reportError == `function` ? reportError : function(e9) {
    if (typeof window == `object` && typeof window.ErrorEvent == `function`) {
      var t9 = new window.ErrorEvent(`error`, { bubbles: true, cancelable: true, message: typeof e9 == `object` && e9 && typeof e9.message == `string` ? String(e9.message) : String(e9), error: e9 });
      if (!window.dispatchEvent(t9)) return;
    } else if (typeof process == `object` && typeof process.emit == `function`) {
      process.emit(`uncaughtException`, e9);
      return;
    }
    console.error(e9);
  }, Ec = [], el = 0, tl = 0;
  function nl() {
    for (var e9 = el, t9 = tl = el = 0; t9 < e9; ) {
      var n9 = Ec[t9];
      Ec[t9++] = null;
      var r9 = Ec[t9];
      Ec[t9++] = null;
      var i9 = Ec[t9];
      Ec[t9++] = null;
      var a9 = Ec[t9];
      if (Ec[t9++] = null, r9 !== null && i9 !== null) {
        var o9 = r9.pending;
        o9 === null ? i9.next = i9 : (i9.next = o9.next, o9.next = i9), r9.pending = i9;
      }
      a9 !== 0 && ol(n9, i9, a9);
    }
  }
  function rl(e9, t9, n9, r9) {
    Ec[el++] = e9, Ec[el++] = t9, Ec[el++] = n9, Ec[el++] = r9, tl |= r9, e9.lanes |= r9, (e9 = e9.alternate) !== null && (e9.lanes |= r9);
  }
  function il(e9, t9, n9, r9) {
    return rl(e9, t9, n9, r9), sl(e9);
  }
  function al(e9, t9) {
    return rl(e9, null, null, t9), sl(e9);
  }
  function ol(e9, t9, n9) {
    e9.lanes |= n9;
    var r9 = e9.alternate;
    r9 !== null && (r9.lanes |= n9);
    for (var i9 = false, a9 = e9.return; a9 !== null; ) a9.childLanes |= n9, (r9 = a9.alternate) !== null && (r9.childLanes |= n9), a9.tag === 22 && ((e9 = a9.stateNode) === null || e9._visibility & 1 || (i9 = true)), e9 = a9, a9 = a9.return;
    return e9.tag === 3 ? (a9 = e9.stateNode, i9 && t9 !== null && (i9 = 31 - dn(n9), e9 = a9.hiddenUpdates, (r9 = e9[i9]) === null ? e9[i9] = [t9] : r9.push(t9), t9.lane = n9 | 536870912), a9) : null;
  }
  function sl(e9) {
    if (50 < g2) throw g2 = 0, _2 = null, Error(s2(185));
    for (var t9 = e9.return; t9 !== null; ) e9 = t9, t9 = e9.return;
    return e9.tag === 3 ? e9.stateNode : null;
  }
  var cl = {};
  function ll(e9, t9, n9, r9) {
    this.tag = e9, this.key = n9, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t9, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = r9, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ul(e9, t9, n9, r9) {
    return new ll(e9, t9, n9, r9);
  }
  function dl(e9) {
    return !(!(e9 = e9.prototype) || !e9.isReactComponent);
  }
  function fl(e9, t9) {
    var n9 = e9.alternate;
    return n9 === null ? (n9 = ul(e9.tag, t9, e9.key, e9.mode), n9.elementType = e9.elementType, n9.type = e9.type, n9.stateNode = e9.stateNode, n9.alternate = e9, e9.alternate = n9) : (n9.pendingProps = t9, n9.type = e9.type, n9.flags = 0, n9.subtreeFlags = 0, n9.deletions = null), n9.flags = e9.flags & 1206910976, n9.childLanes = e9.childLanes, n9.lanes = e9.lanes, n9.child = e9.child, n9.memoizedProps = e9.memoizedProps, n9.memoizedState = e9.memoizedState, n9.updateQueue = e9.updateQueue, t9 = e9.dependencies, n9.dependencies = t9 === null ? null : { lanes: t9.lanes, firstContext: t9.firstContext }, n9.sibling = e9.sibling, n9.index = e9.index, n9.ref = e9.ref, n9.refCleanup = e9.refCleanup, n9;
  }
  function pl(e9, t9) {
    e9.flags &= 1206910978;
    var n9 = e9.alternate;
    return n9 === null ? (e9.childLanes = 0, e9.lanes = t9, e9.child = null, e9.subtreeFlags = 0, e9.memoizedProps = null, e9.memoizedState = null, e9.updateQueue = null, e9.dependencies = null, e9.stateNode = null) : (e9.childLanes = n9.childLanes, e9.lanes = n9.lanes, e9.child = n9.child, e9.subtreeFlags = 0, e9.deletions = null, e9.memoizedProps = n9.memoizedProps, e9.memoizedState = n9.memoizedState, e9.updateQueue = n9.updateQueue, e9.type = n9.type, t9 = n9.dependencies, e9.dependencies = t9 === null ? null : { lanes: t9.lanes, firstContext: t9.firstContext }), e9;
  }
  function ml(e9, t9, n9, r9, i9, a9) {
    var o9 = 0;
    if (typeof (r9 = e9) == `function`) dl(r9) && (o9 = 1);
    else if (typeof r9 == `string`) o9 = (function(e10, t10, n10) {
      if (n10 === 1 || t10.itemProp != null) return false;
      switch (e10) {
        case `meta`:
        case `title`:
          return true;
        case `style`:
          if (typeof t10.precedence != `string` || typeof t10.href != `string` || t10.href === ``) break;
          return true;
        case `link`:
          if (typeof t10.rel != `string` || typeof t10.href != `string` || t10.href === `` || t10.onLoad || t10.onError) break;
          return t10.rel !== `stylesheet` || (e10 = t10.disabled, typeof t10.precedence == `string` && e10 == null);
        case `script`:
          if (t10.async && typeof t10.async != `function` && typeof t10.async != `symbol` && !t10.onLoad && !t10.onError && t10.src && typeof t10.src == `string`) return true;
      }
      return false;
    })(e9, n9, at.current) ? 26 : e9 === `html` || e9 === `head` || e9 === `body` ? 27 : 5;
    else e: switch (r9) {
      case ve:
        return e9 = ul(31, n9, t9, i9), e9.elementType = ve, e9.lanes = a9, e9;
      case ce:
        return hl(n9.children, i9, a9, t9);
      case le:
        o9 = 8, i9 |= 24;
        break;
      case ue:
        return e9 = ul(12, n9, t9, i9 | 2), e9.elementType = ue, e9.lanes = a9, e9;
      case me:
        return e9 = ul(13, n9, t9, i9), e9.elementType = me, e9.lanes = a9, e9;
      case he:
        return e9 = ul(19, n9, t9, i9), e9.elementType = he, e9.lanes = a9, e9;
      case ye:
      case xe:
        return e9 = i9 | 32, e9 = ul(30, n9, t9, e9), e9.elementType = xe, e9.lanes = a9, e9.stateNode = { autoName: null, paired: null, clones: null, ref: null }, e9;
      default:
        if (typeof r9 == `object` && r9) switch (r9.$$typeof) {
          case fe:
            o9 = 10;
            break e;
          case de:
            o9 = 9;
            break e;
          case pe:
            o9 = 11;
            break e;
          case ge:
            o9 = 14;
            break e;
          case _e:
            o9 = 16, r9 = null;
            break e;
        }
        o9 = 29, n9 = Error(s2(130, e9 === null ? `null` : typeof e9, ``)), r9 = null;
    }
    return t9 = ul(o9, n9, t9, i9), t9.elementType = e9, t9.type = r9, t9.lanes = a9, t9;
  }
  function hl(e9, t9, n9, r9) {
    return e9 = ul(7, e9, r9, t9), e9.lanes = n9, e9;
  }
  function gl(e9, t9, n9) {
    return e9 = ul(6, e9, null, t9), e9.lanes = n9, e9;
  }
  function _l(e9) {
    var t9 = ul(18, null, null, 0);
    return t9.stateNode = e9, t9;
  }
  function vl(e9, t9, n9) {
    return t9 = ul(4, e9.children === null ? [] : e9.children, e9.key, t9), t9.lanes = n9, t9.stateNode = { containerInfo: e9.containerInfo, pendingChildren: null, implementation: e9.implementation }, t9;
  }
  var yl = /* @__PURE__ */ new WeakMap();
  function bl(e9, t9) {
    if (typeof e9 == `object` && e9) {
      var n9 = yl.get(e9);
      return n9 === void 0 ? (t9 = { value: e9, source: t9, stack: yt(t9) }, yl.set(e9, t9), t9) : n9;
    }
    return { value: e9, source: t9, stack: yt(t9) };
  }
  var xl = [], Sl = 0, Cl = null, wl = 0, Tl = [], El = 0, eu = null, tu = 1, nu = ``;
  function ru(e9, t9) {
    xl[Sl++] = wl, xl[Sl++] = Cl, Cl = e9, wl = t9;
  }
  function iu(e9, t9, n9) {
    Tl[El++] = tu, Tl[El++] = nu, Tl[El++] = eu, eu = e9;
    var r9 = tu;
    e9 = nu;
    var i9 = 32 - dn(r9) - 1;
    r9 &= ~(1 << i9), n9 += 1;
    var a9 = 32 - dn(t9) + i9;
    if (30 < a9) {
      var o9 = i9 - i9 % 5;
      a9 = (r9 & (1 << o9) - 1).toString(32), r9 >>= o9, i9 -= o9, tu = 1 << 32 - dn(t9) + i9 | n9 << i9 | r9, nu = a9 + e9;
    } else tu = 1 << a9 | n9 << i9 | r9, nu = e9;
  }
  function au(e9) {
    e9.return !== null && (ru(e9, 1), iu(e9, 1, 0));
  }
  function ou(e9) {
    for (; e9 === Cl; ) Cl = xl[--Sl], xl[Sl] = null, wl = xl[--Sl], xl[Sl] = null;
    for (; e9 === eu; ) eu = Tl[--El], Tl[El] = null, nu = Tl[--El], Tl[El] = null, tu = Tl[--El], Tl[El] = null;
  }
  function su(e9, t9) {
    Tl[El++] = tu, Tl[El++] = nu, Tl[El++] = eu, tu = t9.id, nu = t9.overflow, eu = e9;
  }
  var O = null, k = null, A = false, cu = null, lu = false, uu = Error(s2(519));
  function du(e9) {
    throw _u(bl(Error(s2(418, 1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? `text` : `HTML`, ``)), e9)), uu;
  }
  function fu(e9) {
    var t9 = e9.stateNode, n9 = e9.type, r9 = e9.memoizedProps;
    switch (t9[or] = e9, t9[sr] = r9, n9) {
      case `dialog`:
        Q(`cancel`, t9), Q(`close`, t9);
        break;
      case `iframe`:
      case `object`:
      case `embed`:
        Q(`load`, t9);
        break;
      case `video`:
      case `audio`:
        for (n9 = 0; n9 < b3.length; n9++) Q(b3[n9], t9);
        break;
      case `source`:
        Q(`error`, t9);
        break;
      case `img`:
      case `image`:
      case `link`:
        Q(`error`, t9), Q(`load`, t9);
        break;
      case `details`:
        Q(`toggle`, t9);
        break;
      case `input`:
        Q(`invalid`, t9), fi(t9, r9.value, r9.defaultValue, r9.checked, r9.defaultChecked, r9.type, r9.name, true);
        break;
      case `select`:
        Q(`invalid`, t9);
        break;
      case `textarea`:
        Q(`invalid`, t9), gi(t9, r9.value, r9.defaultValue, r9.children);
    }
    typeof (n9 = r9.children) != `string` && typeof n9 != `number` && typeof n9 != `bigint` || t9.textContent === `` + n9 || true === r9.suppressHydrationWarning || c6(t9.textContent, n9) ? (r9.popover != null && (Q(`beforetoggle`, t9), Q(`toggle`, t9)), r9.onScroll != null && Q(`scroll`, t9), r9.onScrollEnd != null && Q(`scrollend`, t9), r9.onClick != null && (t9.onclick = Ti), t9 = true) : t9 = false, t9 || du(e9, true);
  }
  function pu(e9) {
    for (O = e9.return; O; ) switch (O.tag) {
      case 5:
      case 31:
      case 13:
        lu = false;
        return;
      case 27:
      case 3:
        lu = true;
        return;
      default:
        O = O.return;
    }
  }
  function mu(e9) {
    if (e9 !== O) return false;
    if (!A) return pu(e9), A = true, false;
    var t9 = e9.tag, n9;
    if ((n9 = t9 !== 3 && t9 !== 27) && ((n9 = t9 === 5) && (n9 = e9.type, n9 = n9 === `form` || n9 === `button` || b6(e9.type, e9.memoizedProps)), n9 = !n9), n9 && k && du(e9), pu(e9), t9 === 13) {
      if (e9 = e9.memoizedState, !(e9 = e9 === null ? null : e9.dehydrated)) throw Error(s2(317));
      k = m8(e9);
    } else if (t9 === 31) {
      if (e9 = e9.memoizedState, !(e9 = e9 === null ? null : e9.dehydrated)) throw Error(s2(317));
      k = m8(e9);
    } else t9 === 27 ? (t9 = k, tb(e9.type) ? (e9 = p8, p8 = null, k = e9) : k = t9) : k = O ? f8(e9.stateNode.nextSibling) : null;
    return true;
  }
  function hu() {
    k = O = null, A = false;
  }
  function gu() {
    var e9 = cu;
    return e9 !== null && (e22 === null ? e22 = e9 : e22.push.apply(e22, e9), cu = null), e9;
  }
  function _u(e9) {
    cu === null ? cu = [e9] : cu.push(e9);
  }
  var vu = o2(null), yu = null, bu = null;
  function xu(e9, t9, n9) {
    T(vu, t9._currentValue), t9._currentValue = n9;
  }
  function Su(e9) {
    e9._currentValue = vu.current, it(vu);
  }
  function Cu(e9, t9, n9) {
    for (; e9 !== null; ) {
      var r9 = e9.alternate;
      if ((e9.childLanes & t9) === t9 ? r9 !== null && (r9.childLanes & t9) !== t9 && (r9.childLanes |= t9) : (e9.childLanes |= t9, r9 !== null && (r9.childLanes |= t9)), e9 === n9) break;
      e9 = e9.return;
    }
  }
  function wu(e9, t9, n9, r9) {
    var i9 = e9.child;
    for (i9 !== null && (i9.return = e9); i9 !== null; ) {
      var a9 = i9.dependencies;
      if (a9 !== null) {
        var o9 = i9.child;
        a9 = a9.firstContext;
        e: for (; a9 !== null; ) {
          var c9 = a9;
          a9 = i9;
          for (var l9 = 0; l9 < t9.length; l9++) if (c9.context === t9[l9]) {
            a9.lanes |= n9, (c9 = a9.alternate) !== null && (c9.lanes |= n9), Cu(a9.return, n9, e9), r9 || (o9 = null);
            break e;
          }
          a9 = c9.next;
        }
      } else if (i9.tag === 18) {
        if ((o9 = i9.return) === null) throw Error(s2(341));
        o9.lanes |= n9, (a9 = o9.alternate) !== null && (a9.lanes |= n9), Cu(o9, n9, e9), o9 = null;
      } else i9.tag === 13 && i9.memoizedState !== null && i9.memoizedState.dehydrated === null ? (i9.lanes |= n9, (o9 = i9.alternate) !== null && (o9.lanes |= n9), Cu(i9.return, n9, e9), o9 = i9.child, o9 = o9 === null ? null : o9.sibling) : o9 = i9.child;
      if (o9 !== null) o9.return = i9;
      else for (o9 = i9; o9 !== null; ) {
        if (o9 === e9) {
          o9 = null;
          break;
        }
        if ((i9 = o9.sibling) !== null) {
          i9.return = o9.return, o9 = i9;
          break;
        }
        o9 = o9.return;
      }
      i9 = o9;
    }
  }
  function Tu(e9, t9, n9, r9) {
    e9 = null;
    for (var i9 = t9, a9 = false; i9 !== null; ) {
      if (!a9) {
        if (i9.flags & 524288) a9 = true;
        else if (i9.flags & 262144) break;
      }
      if (i9.tag === 10) {
        var o9 = i9.alternate;
        if (o9 === null) throw Error(s2(387));
        if ((o9 = o9.memoizedProps) !== null) {
          var c9 = i9.type;
          ys(i9.pendingProps.value, o9.value) || (e9 === null ? e9 = [c9] : e9.push(c9));
        }
      } else if (i9 === ct.current) {
        if ((o9 = i9.alternate) === null) throw Error(s2(387));
        o9.memoizedState.memoizedState !== i9.memoizedState.memoizedState && (e9 === null ? e9 = [wx] : e9.push(wx));
      }
      i9 = i9.return;
    }
    return e9 !== null && wu(t9, e9, n9, r9), t9.flags |= 262144, e9 !== null;
  }
  function Eu(e9) {
    for (e9 = e9.firstContext; e9 !== null; ) {
      if (!ys(e9.context._currentValue, e9.memoizedValue)) return true;
      e9 = e9.next;
    }
    return false;
  }
  function ed(e9) {
    yu = e9, bu = null, (e9 = e9.dependencies) !== null && (e9.firstContext = null);
  }
  function td(e9) {
    return rd(yu, e9);
  }
  function nd(e9, t9) {
    return yu === null && ed(e9), rd(e9, t9);
  }
  function rd(e9, t9) {
    var n9 = t9._currentValue;
    if (t9 = { context: t9, memoizedValue: n9, next: null }, bu === null) {
      if (e9 === null) throw Error(s2(308));
      bu = t9, e9.dependencies = { lanes: 0, firstContext: t9 }, e9.flags |= 524288;
    } else bu = bu.next = t9;
    return n9;
  }
  var id = typeof AbortController < `u` ? AbortController : function() {
    var e9 = [], t9 = this.signal = { aborted: false, addEventListener: function(t10, n9) {
      e9.push(n9);
    } };
    this.abort = function() {
      t9.aborted = true, e9.forEach(function(e10) {
        return e10();
      });
    };
  }, ad = w.unstable_scheduleCallback, od = w.unstable_NormalPriority, j = { $$typeof: fe, Consumer: null, Provider: null, _currentValue: null, _currentValue2: null, _threadCount: 0 };
  function sd() {
    return { controller: new id(), data: /* @__PURE__ */ new Map(), refCount: 0 };
  }
  function cd(e9) {
    e9.refCount--, e9.refCount === 0 && ad(od, function() {
      e9.controller.abort();
    });
  }
  function ld(e9, t9) {
    if (e9.pendingLanes & 4194048) {
      var n9 = e9.transitionTypes;
      for (n9 === null && (n9 = e9.transitionTypes = []), e9 = 0; e9 < t9.length; e9++) {
        var r9 = t9[e9];
        n9.indexOf(r9) === -1 && n9.push(r9);
      }
    }
  }
  var ud = null, dd = null, fd = 0, pd = 0, md = null;
  function hd() {
    if (--fd === 0 && (ud = null, dd !== null)) {
      md !== null && (md.status = `fulfilled`);
      var e9 = dd;
      dd = null, pd = 0, md = null;
      for (var t9 = 0; t9 < e9.length; t9++) (0, e9[t9])();
    }
  }
  function gd(e9, t9) {
    var n9 = [], r9 = { status: `pending`, value: null, reason: null, then: function(e10) {
      n9.push(e10);
    } };
    return e9.then(function() {
      r9.status = `fulfilled`, r9.value = t9;
      for (var e10 = 0; e10 < n9.length; e10++) (0, n9[e10])(t9);
    }, function(e10) {
      for (r9.status = `rejected`, r9.reason = e10, e10 = 0; e10 < n9.length; e10++) (0, n9[e10])(void 0);
    }), r9;
  }
  var _d = S.S;
  S.S = function(e9, t9) {
    if (r2 = Tt(), typeof t9 == `object` && t9 && typeof t9.then == `function` && (function(e10, t10) {
      if (dd === null) {
        var n10 = dd = [];
        fd = 0, pd = g3(), md = { status: `pending`, value: void 0, then: function(e11) {
          n10.push(e11);
        } };
      }
      return fd++, t10.then(hd, hd), t10;
    })(e9, t9), ud !== null) for (var n9 = r3; n9 !== null; ) ld(n9, ud), n9 = n9.next;
    if ((n9 = e9.types) !== null) {
      for (var r9 = r3; r9 !== null; ) ld(r9, n9), r9 = r9.next;
      if (pd !== 0) {
        (r9 = ud) === null && (r9 = ud = []);
        for (var i9 = 0; i9 < n9.length; i9++) {
          var a9 = n9[i9];
          r9.indexOf(a9) === -1 && r9.push(a9);
        }
      }
    }
    _d !== null && _d(e9, t9);
  };
  var vd = o2(null);
  function yd() {
    var e9 = vd.current;
    return e9 === null ? G.pooledCache : e9;
  }
  function bd(e9, t9) {
    t9 === null ? T(vd, vd.current) : T(vd, t9.pool);
  }
  function xd() {
    var e9 = yd();
    return e9 === null ? null : { parent: j._currentValue, pool: e9 };
  }
  var Sd = Error(s2(460)), Cd = Error(s2(474)), wd = Error(s2(542)), Td = { then: function() {
  } };
  function Ed(e9) {
    return (e9 = e9.status) === `fulfilled` || e9 === `rejected`;
  }
  function ef(e9, t9, n9) {
    switch ((n9 = e9[n9]) === void 0 ? e9.push(t9) : n9 !== t9 && (t9.then(Ti, Ti), t9 = n9), t9.status) {
      case `fulfilled`:
        return t9.value;
      case `rejected`:
        throw e9 = t9.reason, af(e9), e9 === void 0 && !(`reason` in t9) ? Error(s2(600)) : e9;
      default:
        if (typeof t9.status == `string`) t9.then(Ti, Ti);
        else {
          if ((e9 = G) !== null && 100 < e9.shellSuspendCounter) throw Error(s2(482));
          e9 = t9, e9.status = `pending`, e9.then(function(e10) {
            if (t9.status === `pending`) {
              var n10 = t9;
              n10.status = `fulfilled`, n10.value = e10;
            }
          }, function(e10) {
            if (t9.status === `pending`) {
              var n10 = t9;
              n10.status = `rejected`, n10.reason = e10;
            }
          });
        }
        switch (t9.status) {
          case `fulfilled`:
            return t9.value;
          case `rejected`:
            throw e9 = t9.reason, af(e9), e9;
        }
        throw nf = t9, Sd;
    }
  }
  function tf(e9) {
    try {
      return (0, e9._init)(e9._payload);
    } catch (e10) {
      throw typeof e10 == `object` && e10 && typeof e10.then == `function` ? (nf = e10, Sd) : e10;
    }
  }
  var nf = null;
  function rf() {
    if (nf === null) throw Error(s2(459));
    var e9 = nf;
    return nf = null, e9;
  }
  function af(e9) {
    if (e9 === Sd || e9 === wd) throw Error(s2(483));
  }
  var of = null, sf = 0;
  function cf(e9) {
    var t9 = sf;
    return sf += 1, of === null && (of = []), ef(of, e9, t9);
  }
  function lf(e9, t9) {
    t9 = t9.props.ref, e9.ref = t9 === void 0 ? null : t9;
  }
  function uf(e9, t9) {
    throw t9.$$typeof === ae ? Error(s2(525)) : (e9 = Object.prototype.toString.call(t9), Error(s2(31, e9 === `[object Object]` ? `object with keys {` + Object.keys(t9).join(`, `) + `}` : e9)));
  }
  function df(e9) {
    function t9(t10, n10) {
      if (e9) {
        var r10 = t10.deletions;
        r10 === null ? (t10.deletions = [n10], t10.flags |= 16) : r10.push(n10);
      }
    }
    function n9(n10, r10) {
      if (!e9) return null;
      for (; r10 !== null; ) t9(n10, r10), r10 = r10.sibling;
      return null;
    }
    function r9(e10) {
      for (var t10 = /* @__PURE__ */ new Map(); e10 !== null; ) e10.key === null ? t10.set(e10.index, e10) : t10.set(e10.key, e10), e10 = e10.sibling;
      return t10;
    }
    function i9(e10, t10) {
      return e10 = fl(e10, t10), e10.index = 0, e10.sibling = null, e10;
    }
    function a9(t10, n10, r10) {
      return t10.index = r10, e9 ? (r10 = t10.alternate) === null ? (t10.flags |= 134217730, n10) : (r10 = r10.index) < n10 ? (t10.flags |= 2, n10) : r10 : (t10.flags |= 1048576, n10);
    }
    function o9(t10) {
      return e9 && t10.alternate === null && (t10.flags |= 134217730), t10;
    }
    function c9(e10, t10, n10, r10) {
      return t10 = t10 === null || t10.tag !== 6 ? gl(n10, e10.mode, r10) : i9(t10, n10), t10.return = e10, t10;
    }
    function l9(e10, t10, n10, r10) {
      var a10 = n10.type;
      return a10 === ce ? (e10 = d7(e10, t10, n10.props.children, r10, n10.key), lf(e10, n10), e10) : (t10 = t10 !== null && (t10.elementType === a10 || typeof a10 == `object` && a10 && a10.$$typeof === _e && tf(a10) === t10.type) ? i9(t10, n10.props) : ml(n10.type, n10.key, n10.props, null, e10.mode, r10), lf(t10, n10), t10.return = e10, t10);
    }
    function u9(e10, t10, n10, r10) {
      return t10 = t10 === null || t10.tag !== 4 || t10.stateNode.containerInfo !== n10.containerInfo || t10.stateNode.implementation !== n10.implementation ? vl(n10, e10.mode, r10) : i9(t10, n10.children || []), t10.return = e10, t10;
    }
    function d7(e10, t10, n10, r10, a10) {
      return t10 = t10 === null || t10.tag !== 7 ? hl(n10, e10.mode, r10, a10) : i9(t10, n10), t10.return = e10, t10;
    }
    function f7(e10, t10, n10) {
      if (typeof t10 == `string` && t10 !== `` || typeof t10 == `number` || typeof t10 == `bigint`) return t10 = gl(`` + t10, e10.mode, n10), t10.return = e10, t10;
      if (typeof t10 == `object` && t10) {
        switch (t10.$$typeof) {
          case oe:
            return n10 = ml(t10.type, t10.key, t10.props, null, e10.mode, n10), lf(n10, t10), n10.return = e10, n10;
          case se:
            return t10 = vl(t10, e10.mode, n10), t10.return = e10, t10;
          case _e:
            return t10 = tf(t10), f7(e10, t10, n10);
        }
        if (et(t10) || we(t10)) return t10 = hl(t10, e10.mode, n10, null), t10.return = e10, t10;
        if (typeof t10.then == `function`) return f7(e10, cf(t10), n10);
        if (t10.$$typeof === fe) return f7(e10, nd(e10, t10), n10);
        uf(e10, t10);
      }
      return null;
    }
    function p7(e10, t10, n10, r10) {
      var i10 = t10 === null ? null : t10.key;
      if (typeof n10 == `string` && n10 !== `` || typeof n10 == `number` || typeof n10 == `bigint`) return i10 === null ? c9(e10, t10, `` + n10, r10) : null;
      if (typeof n10 == `object` && n10) {
        switch (n10.$$typeof) {
          case oe:
            return n10.key === i10 ? l9(e10, t10, n10, r10) : null;
          case se:
            return n10.key === i10 ? u9(e10, t10, n10, r10) : null;
          case _e:
            return n10 = tf(n10), p7(e10, t10, n10, r10);
        }
        if (et(n10) || we(n10)) return i10 === null ? d7(e10, t10, n10, r10, null) : null;
        if (typeof n10.then == `function`) return p7(e10, t10, cf(n10), r10);
        if (n10.$$typeof === fe) return p7(e10, t10, nd(e10, n10), r10);
        uf(e10, n10);
      }
      return null;
    }
    function m7(e10, t10, n10, r10, i10) {
      if (typeof r10 == `string` && r10 !== `` || typeof r10 == `number` || typeof r10 == `bigint`) return e10 = e10.get(n10) || null, c9(t10, e10, `` + r10, i10);
      if (typeof r10 == `object` && r10) {
        switch (r10.$$typeof) {
          case oe:
            return e10 = e10.get(r10.key === null ? n10 : r10.key) || null, l9(t10, e10, r10, i10);
          case se:
            return e10 = e10.get(r10.key === null ? n10 : r10.key) || null, u9(t10, e10, r10, i10);
          case _e:
            return r10 = tf(r10), m7(e10, t10, n10, r10, i10);
        }
        if (et(r10) || we(r10)) return e10 = e10.get(n10) || null, d7(t10, e10, r10, i10, null);
        if (typeof r10.then == `function`) return m7(e10, t10, n10, cf(r10), i10);
        if (r10.$$typeof === fe) return m7(e10, t10, n10, nd(t10, r10), i10);
        uf(t10, r10);
      }
      return null;
    }
    function h7(c10, l10, u10, d9) {
      if (typeof u10 == `object` && u10 && u10.type === ce && u10.key === null && u10.props.ref === void 0 && (u10 = u10.props.children), typeof u10 == `object` && u10) {
        switch (u10.$$typeof) {
          case oe:
            e: {
              for (var g7 = u10.key; l10 !== null; ) {
                if (l10.key === g7) {
                  if ((g7 = u10.type) === ce) {
                    if (l10.tag === 7) {
                      n9(c10, l10.sibling), d9 = i9(l10, u10.props.children), lf(d9, u10), d9.return = c10, c10 = d9;
                      break e;
                    }
                  } else if (l10.elementType === g7 || typeof g7 == `object` && g7 && g7.$$typeof === _e && tf(g7) === l10.type) {
                    n9(c10, l10.sibling), d9 = i9(l10, u10.props), lf(d9, u10), d9.return = c10, c10 = d9;
                    break e;
                  }
                  n9(c10, l10);
                  break;
                }
                t9(c10, l10), l10 = l10.sibling;
              }
              d9 = u10.type === ce ? hl(u10.props.children, c10.mode, d9, u10.key) : ml(u10.type, u10.key, u10.props, null, c10.mode, d9), lf(d9, u10), d9.return = c10, c10 = d9;
            }
            return o9(c10);
          case se:
            e: {
              for (g7 = u10.key; l10 !== null; ) {
                if (l10.key === g7) {
                  if (l10.tag === 4 && l10.stateNode.containerInfo === u10.containerInfo && l10.stateNode.implementation === u10.implementation) {
                    n9(c10, l10.sibling), d9 = i9(l10, u10.children || []), d9.return = c10, c10 = d9;
                    break e;
                  }
                  n9(c10, l10);
                  break;
                }
                t9(c10, l10), l10 = l10.sibling;
              }
              d9 = vl(u10, c10.mode, d9), d9.return = c10, c10 = d9;
            }
            return o9(c10);
          case _e:
            return u10 = tf(u10), h7(c10, l10, u10, d9);
        }
        if (et(u10)) return (function(i10, o10, s9, c11) {
          for (var l11 = null, u11 = null, d10 = o10, h9 = o10 = 0, g9 = null; d10 !== null && h9 < s9.length; h9++) {
            d10.index > h9 ? (g9 = d10, d10 = null) : g9 = d10.sibling;
            var _7 = p7(i10, d10, s9[h9], c11);
            if (_7 === null) {
              d10 === null && (d10 = g9);
              break;
            }
            e9 && d10 && _7.alternate === null && t9(i10, d10), o10 = a9(_7, o10, h9), u11 === null ? l11 = _7 : u11.sibling = _7, u11 = _7, d10 = g9;
          }
          if (h9 === s9.length) return n9(i10, d10), A && ru(i10, h9), l11;
          if (d10 === null) {
            for (; h9 < s9.length; h9++) (d10 = f7(i10, s9[h9], c11)) !== null && (o10 = a9(d10, o10, h9), u11 === null ? l11 = d10 : u11.sibling = d10, u11 = d10);
            return A && ru(i10, h9), l11;
          }
          for (d10 = r9(d10); h9 < s9.length; h9++) (g9 = m7(d10, i10, h9, s9[h9], c11)) !== null && (e9 && (_7 = g9.alternate) !== null && d10.delete(_7.key === null ? h9 : _7.key), o10 = a9(g9, o10, h9), u11 === null ? l11 = g9 : u11.sibling = g9, u11 = g9);
          return e9 && d10.forEach(function(e10) {
            return t9(i10, e10);
          }), A && ru(i10, h9), l11;
        })(c10, l10, u10, d9);
        if (we(u10)) {
          if (typeof (g7 = we(u10)) != `function`) throw Error(s2(150));
          return u10 = g7.call(u10), (function(i10, o10, c11, l11) {
            if (c11 == null) throw Error(s2(151));
            for (var u11 = null, d10 = null, h9 = o10, g9 = o10 = 0, _7 = null, v7 = c11.next(); h9 !== null && !v7.done; g9++, v7 = c11.next()) {
              h9.index > g9 ? (_7 = h9, h9 = null) : _7 = h9.sibling;
              var y7 = p7(i10, h9, v7.value, l11);
              if (y7 === null) {
                h9 === null && (h9 = _7);
                break;
              }
              e9 && h9 && y7.alternate === null && t9(i10, h9), o10 = a9(y7, o10, g9), d10 === null ? u11 = y7 : d10.sibling = y7, d10 = y7, h9 = _7;
            }
            if (v7.done) return n9(i10, h9), A && ru(i10, g9), u11;
            if (h9 === null) {
              for (; !v7.done; g9++, v7 = c11.next()) (v7 = f7(i10, v7.value, l11)) !== null && (o10 = a9(v7, o10, g9), d10 === null ? u11 = v7 : d10.sibling = v7, d10 = v7);
              return A && ru(i10, g9), u11;
            }
            for (h9 = r9(h9); !v7.done; g9++, v7 = c11.next()) (v7 = m7(h9, i10, g9, v7.value, l11)) !== null && (e9 && (_7 = v7.alternate) !== null && h9.delete(_7.key === null ? g9 : _7.key), o10 = a9(v7, o10, g9), d10 === null ? u11 = v7 : d10.sibling = v7, d10 = v7);
            return e9 && h9.forEach(function(e10) {
              return t9(i10, e10);
            }), A && ru(i10, g9), u11;
          })(c10, l10, u10, d9);
        }
        if (typeof u10.then == `function`) return h7(c10, l10, cf(u10), d9);
        if (u10.$$typeof === fe) return h7(c10, l10, nd(c10, u10), d9);
        uf(c10, u10);
      }
      return typeof u10 == `string` && u10 !== `` || typeof u10 == `number` || typeof u10 == `bigint` ? (u10 = `` + u10, l10 !== null && l10.tag === 6 ? (n9(c10, l10.sibling), d9 = i9(l10, u10)) : (n9(c10, l10), d9 = gl(u10, c10.mode, d9)), d9.return = c10, c10 = d9, o9(c10)) : n9(c10, l10);
    }
    return function(e10, t10, n10, r10) {
      try {
        sf = 0;
        var i10 = h7(e10, t10, n10, r10);
        return of = null, i10;
      } catch (t11) {
        if (t11 === Sd || t11 === wd) throw t11;
        var a10 = ul(29, t11, null, e10.mode);
        return a10.lanes = r10, a10.return = e10, a10;
      }
    };
  }
  var ff = df(true), pf = df(false), mf = false;
  function hf(e9) {
    e9.updateQueue = { baseState: e9.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, lanes: 0, hiddenCallbacks: null }, callbacks: null };
  }
  function gf(e9, t9) {
    e9 = e9.updateQueue, t9.updateQueue === e9 && (t9.updateQueue = { baseState: e9.baseState, firstBaseUpdate: e9.firstBaseUpdate, lastBaseUpdate: e9.lastBaseUpdate, shared: e9.shared, callbacks: null });
  }
  function _f(e9) {
    return { lane: e9, tag: 0, payload: null, callback: null, next: null };
  }
  function vf(e9, t9, n9) {
    var r9 = e9.updateQueue;
    if (r9 === null) return null;
    if (r9 = r9.shared, W & 2) {
      var i9 = r9.pending;
      return i9 === null ? t9.next = t9 : (t9.next = i9.next, i9.next = t9), r9.pending = t9, t9 = sl(e9), ol(e9, null, n9), t9;
    }
    return rl(e9, r9, t9, n9), sl(e9);
  }
  function yf(e9, t9, n9) {
    if ((t9 = t9.updateQueue) !== null && (t9 = t9.shared, n9 & 4194048)) {
      var r9 = t9.lanes;
      r9 &= e9.pendingLanes, n9 |= r9, t9.lanes = n9, En(e9, n9);
    }
  }
  function bf(e9, t9) {
    var n9 = e9.updateQueue, r9 = e9.alternate;
    if (r9 !== null && (r9 = r9.updateQueue, n9 === r9)) {
      var i9 = null, a9 = null;
      if ((n9 = n9.firstBaseUpdate) !== null) {
        do {
          var o9 = { lane: n9.lane, tag: n9.tag, payload: n9.payload, callback: null, next: null };
          a9 === null ? i9 = a9 = o9 : a9 = a9.next = o9, n9 = n9.next;
        } while (n9 !== null);
        a9 === null ? i9 = a9 = t9 : a9 = a9.next = t9;
      } else i9 = a9 = t9;
      n9 = { baseState: r9.baseState, firstBaseUpdate: i9, lastBaseUpdate: a9, shared: r9.shared, callbacks: r9.callbacks }, e9.updateQueue = n9;
    } else (e9 = n9.lastBaseUpdate) === null ? n9.firstBaseUpdate = t9 : e9.next = t9, n9.lastBaseUpdate = t9;
  }
  var xf = false;
  function Sf() {
    if (xf) {
      var e9 = md;
      if (e9 !== null) throw e9;
    }
  }
  function Cf(e9, t9, n9, r9) {
    xf = false;
    var i9 = e9.updateQueue;
    mf = false;
    var a9 = i9.firstBaseUpdate, o9 = i9.lastBaseUpdate, s9 = i9.shared.pending;
    if (s9 !== null) {
      i9.shared.pending = null;
      var c9 = s9, l9 = c9.next;
      c9.next = null, o9 === null ? a9 = l9 : o9.next = l9, o9 = c9;
      var u9 = e9.alternate;
      u9 !== null && (u9 = u9.updateQueue, (s9 = u9.lastBaseUpdate) !== o9 && (s9 === null ? u9.firstBaseUpdate = l9 : s9.next = l9, u9.lastBaseUpdate = c9));
    }
    if (a9 !== null) {
      var d7 = i9.baseState;
      o9 = 0, u9 = l9 = c9 = null, s9 = a9;
      do {
        var f7 = s9.lane & -536870913, p7 = f7 !== s9.lane;
        if (p7 ? (q & f7) === f7 : (r9 & f7) === f7) {
          f7 !== 0 && f7 === pd && (xf = true), u9 !== null && (u9 = u9.next = { lane: 0, tag: s9.tag, payload: s9.payload, callback: null, next: null });
          e: {
            var m7 = e9, h7 = s9;
            f7 = t9;
            var g7 = n9;
            switch (h7.tag) {
              case 1:
                if (typeof (m7 = h7.payload) == `function`) {
                  d7 = m7.call(g7, d7, f7);
                  break e;
                }
                d7 = m7;
                break e;
              case 3:
                m7.flags = m7.flags & -65537 | 128;
              case 0:
                if (m7 = h7.payload, (f7 = typeof m7 == `function` ? m7.call(g7, d7, f7) : m7) == null) break e;
                d7 = x({}, d7, f7);
                break e;
              case 2:
                mf = true;
            }
          }
          (f7 = s9.callback) !== null && (e9.flags |= 64, p7 && (e9.flags |= 8192), (p7 = i9.callbacks) === null ? i9.callbacks = [f7] : p7.push(f7));
        } else p7 = { lane: f7, tag: s9.tag, payload: s9.payload, callback: s9.callback, next: null }, u9 === null ? (l9 = u9 = p7, c9 = d7) : u9 = u9.next = p7, o9 |= f7;
        if ((s9 = s9.next) === null) {
          if ((s9 = i9.shared.pending) === null) break;
          p7 = s9, s9 = p7.next, p7.next = null, i9.lastBaseUpdate = p7, i9.shared.pending = null;
        }
      } while (1);
      u9 === null && (c9 = d7), i9.baseState = c9, i9.firstBaseUpdate = l9, i9.lastBaseUpdate = u9, a9 === null && (i9.shared.lanes = 0), xy |= o9, e9.lanes = o9, e9.memoizedState = d7;
    }
  }
  function wf(e9, t9) {
    if (typeof e9 != `function`) throw Error(s2(191, e9));
    e9.call(t9);
  }
  function Tf(e9, t9) {
    var n9 = e9.callbacks;
    if (n9 !== null) for (e9.callbacks = null, e9 = 0; e9 < n9.length; e9++) wf(n9[e9], t9);
  }
  var Ef = o2(null), ep = o2(0);
  function tp(e9, t9) {
    e9 = by, T(ep, e9), T(Ef, t9), by = e9 | t9.baseLanes;
  }
  function np() {
    T(ep, by), T(Ef, Ef.current);
  }
  function rp() {
    by = ep.current, it(Ef), it(ep);
  }
  var ip = o2(null), ap = null;
  function op(e9) {
    var t9 = e9.alternate;
    T(dp, dp.current & 1), T(ip, e9), ap === null && (t9 === null || Ef.current !== null || t9.memoizedState !== null) && (ap = e9);
  }
  function sp(e9) {
    T(dp, dp.current), T(ip, e9), ap === null && (ap = e9);
  }
  function cp(e9) {
    e9.tag === 22 ? (T(dp, dp.current), T(ip, e9), ap === null && (ap = e9)) : lp();
  }
  function lp() {
    T(dp, dp.current), T(ip, ip.current);
  }
  function up(e9) {
    it(ip), ap === e9 && (ap = null), it(dp);
  }
  var dp = o2(0);
  function fp(e9, t9) {
    T(ip, ip.current), T(dp, t9);
  }
  function pp(e9) {
    it(dp), it(ip), ap === e9 && (ap = null);
  }
  function mp(e9) {
    for (var t9 = e9; t9 !== null; ) {
      if (t9.tag === 13) {
        var n9 = t9.memoizedState;
        if (n9 !== null && ((n9 = n9.dehydrated) === null || l8(n9) || u8(n9))) return t9;
      } else if (t9.tag === 19 && t9.memoizedProps.revealOrder !== `independent`) {
        if (t9.flags & 128) return t9;
      } else if (t9.child !== null) {
        t9.child.return = t9, t9 = t9.child;
        continue;
      }
      if (t9 === e9) break;
      for (; t9.sibling === null; ) {
        if (t9.return === null || t9.return === e9) return null;
        t9 = t9.return;
      }
      t9.sibling.return = t9.return, t9 = t9.sibling;
    }
    return null;
  }
  var hp = 0, M = null, N = null, P = null, gp = false, _p = false, vp = false, yp = 0, bp = 0, xp = null, Sp = 0;
  function F() {
    throw Error(s2(321));
  }
  function Cp(e9, t9) {
    if (t9 === null) return false;
    for (var n9 = 0; n9 < t9.length && n9 < e9.length; n9++) if (!ys(e9[n9], t9[n9])) return false;
    return true;
  }
  function wp(e9, t9, n9, r9, i9, a9) {
    return hp = a9, M = t9, t9.memoizedState = null, t9.updateQueue = null, t9.lanes = 0, S.H = e9 === null || e9.memoizedState === null ? fg : pg, vp = false, a9 = n9(r9, i9), vp = false, _p && (a9 = Ep(t9, n9, r9, i9)), Tp(e9), a9;
  }
  function Tp(e9) {
    S.H = dg;
    var t9 = N !== null && N.next !== null;
    if (hp = 0, P = N = M = null, gp = false, bp = 0, xp = null, t9) throw Error(s2(300));
    e9 === null || L || (e9 = e9.dependencies) !== null && Eu(e9) && (L = true);
  }
  function Ep(e9, t9, n9, r9) {
    M = e9;
    var i9 = 0;
    do {
      if (_p && (xp = null), bp = 0, _p = false, 25 <= i9) throw Error(s2(301));
      if (i9 += 1, P = N = null, e9.updateQueue != null) {
        var a9 = e9.updateQueue;
        a9.lastEffect = null, a9.events = null, a9.stores = null, a9.memoCache != null && (a9.memoCache.index = 0);
      }
      S.H = mg, a9 = t9(n9, r9);
    } while (_p);
    return a9;
  }
  function em() {
    var e9 = S.H, t9 = e9.useState()[0];
    return t9 = typeof t9.then == `function` ? om(t9) : t9, e9 = e9.useState()[0], (N === null ? null : N.memoizedState) !== e9 && (M.flags |= 1024), t9;
  }
  function tm() {
    var e9 = yp !== 0;
    return yp = 0, e9;
  }
  function nm(e9, t9, n9) {
    t9.updateQueue = e9.updateQueue, t9.flags &= -2053, e9.lanes &= ~n9;
  }
  function rm(e9) {
    if (gp) {
      for (e9 = e9.memoizedState; e9 !== null; ) {
        var t9 = e9.queue;
        t9 !== null && (t9.pending = null), e9 = e9.next;
      }
      gp = false;
    }
    hp = 0, P = N = M = null, _p = false, bp = yp = 0, xp = null;
  }
  function im() {
    var e9 = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
    return P === null ? M.memoizedState = P = e9 : P = P.next = e9, P;
  }
  function I() {
    if (N === null) {
      var e9 = M.alternate;
      e9 = e9 === null ? null : e9.memoizedState;
    } else e9 = N.next;
    var t9 = P === null ? M.memoizedState : P.next;
    if (t9 !== null) P = t9, N = e9;
    else {
      if (e9 === null) throw M.alternate === null ? Error(s2(467)) : Error(s2(310));
      N = e9, e9 = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null }, P === null ? M.memoizedState = P = e9 : P = P.next = e9;
    }
    return P;
  }
  function am() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function om(e9) {
    var t9 = bp;
    return bp += 1, xp === null && (xp = []), e9 = ef(xp, e9, t9), t9 = M, (P === null ? t9.memoizedState : P.next) === null && (t9 = t9.alternate, S.H = t9 === null || t9.memoizedState === null ? fg : pg), e9;
  }
  function sm(e9) {
    if (typeof e9 == `object` && e9) {
      if (typeof e9.then == `function`) return om(e9);
      if (e9.$$typeof === Se) return;
      if (e9.$$typeof === fe) return td(e9);
    }
    throw Error(s2(438, String(e9)));
  }
  function cm(e9) {
    var t9 = null, n9 = M.updateQueue;
    if (n9 !== null && (t9 = n9.memoCache), t9 == null) {
      var r9 = M.alternate;
      r9 !== null && (r9 = r9.updateQueue) !== null && (r9 = r9.memoCache) != null && (t9 = { data: r9.data.map(function(e10) {
        return e10.slice();
      }), index: 0 });
    }
    if (t9 ?? (t9 = { data: [], index: 0 }), n9 === null && (n9 = am(), M.updateQueue = n9), n9.memoCache = t9, (n9 = t9.data[t9.index]) === void 0) for (n9 = t9.data[t9.index] = Array(e9), r9 = 0; r9 < e9; r9++) n9[r9] = be;
    return t9.index++, n9;
  }
  function lm(e9, t9) {
    return typeof t9 == `function` ? t9(e9) : t9;
  }
  function um(e9) {
    return dm(I(), N, e9);
  }
  function dm(e9, t9, n9) {
    var r9 = e9.queue;
    if (r9 === null) throw Error(s2(311));
    r9.lastRenderedReducer = n9;
    var i9 = e9.baseQueue, a9 = r9.pending;
    if (a9 !== null) {
      if (i9 !== null) {
        var o9 = i9.next;
        i9.next = a9.next, a9.next = o9;
      }
      t9.baseQueue = i9 = a9, r9.pending = null;
    }
    if (a9 = e9.baseState, i9 === null) e9.memoizedState = a9;
    else {
      t9 = i9.next;
      var c9 = o9 = null, l9 = null, u9 = t9, d7 = false;
      do {
        var f7 = u9.lane & -536870913;
        if (f7 === u9.lane ? (hp & f7) === f7 : (q & f7) === f7) {
          var p7 = u9.revertLane;
          if (p7 === 0) l9 !== null && (l9 = l9.next = { lane: 0, revertLane: 0, gesture: null, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }), f7 === pd && (d7 = true);
          else if ((hp & p7) === p7) {
            u9 = u9.next, p7 === pd && (d7 = true);
            continue;
          } else f7 = { lane: 0, revertLane: u9.revertLane, gesture: null, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }, l9 === null ? (c9 = l9 = f7, o9 = a9) : l9 = l9.next = f7, M.lanes |= p7, xy |= p7;
          f7 = u9.action, vp && n9(a9, f7), a9 = u9.hasEagerState ? u9.eagerState : n9(a9, f7);
        } else p7 = { lane: f7, revertLane: u9.revertLane, gesture: u9.gesture, action: u9.action, hasEagerState: u9.hasEagerState, eagerState: u9.eagerState, next: null }, l9 === null ? (c9 = l9 = p7, o9 = a9) : l9 = l9.next = p7, M.lanes |= f7, xy |= f7;
        u9 = u9.next;
      } while (u9 !== null && u9 !== t9);
      if (l9 === null ? o9 = a9 : l9.next = c9, !ys(a9, e9.memoizedState) && (L = true, d7 && (n9 = md) !== null)) throw n9;
      e9.memoizedState = a9, e9.baseState = o9, e9.baseQueue = l9, r9.lastRenderedState = a9;
    }
    return i9 === null && (r9.lanes = 0), [e9.memoizedState, r9.dispatch];
  }
  function fm(e9) {
    var t9 = I(), n9 = t9.queue;
    if (n9 === null) throw Error(s2(311));
    n9.lastRenderedReducer = e9;
    var r9 = n9.dispatch, i9 = n9.pending, a9 = t9.memoizedState;
    if (i9 !== null) {
      n9.pending = null;
      var o9 = i9 = i9.next;
      do
        a9 = e9(a9, o9.action), o9 = o9.next;
      while (o9 !== i9);
      ys(a9, t9.memoizedState) || (L = true), t9.memoizedState = a9, t9.baseQueue === null && (t9.baseState = a9), n9.lastRenderedState = a9;
    }
    return [a9, r9];
  }
  function pm(e9, t9, n9) {
    var r9 = M, i9 = I(), a9 = A;
    if (a9) {
      if (n9 === void 0) throw Error(s2(407));
      n9 = n9();
    } else n9 = t9();
    var o9 = !ys((N || i9).memoizedState, n9);
    if (o9 && (i9.memoizedState = n9, L = true), i9 = i9.queue, dh(gm.bind(null, r9, i9, e9), [e9]), e9 = i9.getSnapshot !== t9 || o9 || P !== null && !!(P.memoizedState.tag & 1), oh(e9 ? 9 : 8, { destroy: void 0 }, hm.bind(null, r9, i9, n9, t9), null), e9) {
      if (r9.flags |= 2048, G === null) throw Error(s2(349));
      a9 || hp & 127 || mm(r9, t9, n9);
    }
    return n9;
  }
  function mm(e9, t9, n9) {
    e9.flags |= 16384, e9 = { getSnapshot: t9, value: n9 }, (t9 = M.updateQueue) === null ? (t9 = am(), M.updateQueue = t9, t9.stores = [e9]) : (n9 = t9.stores) === null ? t9.stores = [e9] : n9.push(e9);
  }
  function hm(e9, t9, n9, r9) {
    t9.value = n9, t9.getSnapshot = r9, _m(t9) && vm(e9);
  }
  function gm(e9, t9, n9) {
    return n9(function() {
      _m(t9) && vm(e9);
    });
  }
  function _m(e9) {
    var t9 = e9.getSnapshot;
    e9 = e9.value;
    try {
      var n9 = t9();
      return !ys(e9, n9);
    } catch {
      return true;
    }
  }
  function vm(e9) {
    var t9 = al(e9, 2);
    t9 !== null && x2(t9, e9, 2);
  }
  function ym(e9) {
    var t9 = im();
    if (typeof e9 == `function`) {
      var n9 = e9;
      if (e9 = n9(), vp) {
        un(true);
        try {
          n9();
        } finally {
          un(false);
        }
      }
    }
    return t9.memoizedState = t9.baseState = e9, t9.queue = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: lm, lastRenderedState: e9 }, t9;
  }
  function bm(e9, t9, n9, r9) {
    return e9.baseState = n9, dm(e9, N, typeof r9 == `function` ? r9 : lm);
  }
  function xm(e9, t9, n9, r9, i9) {
    if (cg(e9)) throw Error(s2(485));
    if ((e9 = t9.action) !== null) {
      var a9 = { payload: i9, action: e9, next: null, isTransition: true, status: `pending`, value: null, reason: null, listeners: [], then: function(e10) {
        a9.listeners.push(e10);
      } };
      S.T === null ? a9.isTransition = false : n9(true), r9(a9), (n9 = t9.pending) === null ? (a9.next = t9.pending = a9, Sm(t9, a9)) : (a9.next = n9.next, t9.pending = n9.next = a9);
    }
  }
  function Sm(e9, t9) {
    var n9 = t9.action, r9 = t9.payload, i9 = e9.state;
    if (t9.isTransition) {
      var a9 = S.T, o9 = {};
      o9.types = a9 === null ? null : a9.types, S.T = o9;
      try {
        var s9 = n9(i9, r9), c9 = S.S;
        c9 !== null && c9(o9, s9), Cm(e9, t9, s9);
      } catch (n10) {
        Tm(e9, t9, n10);
      } finally {
        a9 !== null && o9.types !== null && (a9.types = o9.types), S.T = a9;
      }
    } else try {
      a9 = n9(i9, r9), Cm(e9, t9, a9);
    } catch (n10) {
      Tm(e9, t9, n10);
    }
  }
  function Cm(e9, t9, n9) {
    typeof n9 == `object` && n9 && typeof n9.then == `function` ? n9.then(function(n10) {
      wm(e9, t9, n10);
    }, function(n10) {
      return Tm(e9, t9, n10);
    }) : wm(e9, t9, n9);
  }
  function wm(e9, t9, n9) {
    t9.status = `fulfilled`, t9.value = n9, Em(t9), e9.state = n9, (t9 = e9.pending) !== null && ((n9 = t9.next) === t9 ? e9.pending = null : (n9 = n9.next, t9.next = n9, Sm(e9, n9)));
  }
  function Tm(e9, t9, n9) {
    var r9 = e9.pending;
    if (e9.pending = null, r9 !== null) {
      r9 = r9.next;
      do
        t9.status = `rejected`, t9.reason = n9, Em(t9), t9 = t9.next;
      while (t9 !== r9);
    }
    e9.action = null;
  }
  function Em(e9) {
    e9 = e9.listeners;
    for (var t9 = 0; t9 < e9.length; t9++) (0, e9[t9])();
  }
  function eh(e9, t9) {
    return t9;
  }
  function th(e9, t9) {
    if (A) {
      var n9 = G.formState;
      if (n9 !== null) {
        e: {
          var r9 = M;
          if (A) {
            if (k) {
              t: {
                for (var i9 = k, a9 = lu; i9.nodeType !== 8; ) if (!a9 || (i9 = f8(i9.nextSibling)) === null) {
                  i9 = null;
                  break t;
                }
                a9 = i9.data, i9 = a9 === `F!` || a9 === `F` ? i9 : null;
              }
              if (i9) {
                k = f8(i9.nextSibling), r9 = i9.data === `F!`;
                break e;
              }
            }
            du(r9);
          }
          r9 = false;
        }
        r9 && (t9 = n9[0]);
      }
    }
    return n9 = im(), n9.memoizedState = n9.baseState = t9, r9 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: eh, lastRenderedState: t9 }, n9.queue = r9, n9 = ag.bind(null, M, r9), r9.dispatch = n9, r9 = ym(false), a9 = sg.bind(null, M, false, r9.queue), r9 = im(), i9 = { state: t9, dispatch: null, action: e9, pending: null }, r9.queue = i9, n9 = xm.bind(null, M, i9, a9, n9), i9.dispatch = n9, r9.memoizedState = e9, [t9, n9, false];
  }
  function nh(e9) {
    return rh(I(), N, e9);
  }
  function rh(e9, t9, n9) {
    if (t9 = dm(e9, t9, eh)[0], e9 = um(lm)[0], typeof t9 == `object` && t9 && typeof t9.then == `function`) try {
      var r9 = om(t9);
    } catch (e10) {
      throw e10 === Sd ? wd : e10;
    }
    else r9 = t9;
    t9 = I();
    var i9 = t9.queue, a9 = i9.dispatch;
    return n9 !== t9.memoizedState && (M.flags |= 2048, oh(9, { destroy: void 0 }, ih.bind(null, i9, n9), null)), [r9, a9, e9];
  }
  function ih(e9, t9) {
    e9.action = t9;
  }
  function ah(e9) {
    var t9 = I(), n9 = N;
    if (n9 !== null) return rh(t9, n9, e9);
    I(), t9 = t9.memoizedState, n9 = I();
    var r9 = n9.queue.dispatch;
    return n9.memoizedState = e9, [t9, r9, false];
  }
  function oh(e9, t9, n9, r9) {
    return e9 = { tag: e9, create: n9, deps: r9, inst: t9, next: null }, (t9 = M.updateQueue) === null && (t9 = am(), M.updateQueue = t9), (n9 = t9.lastEffect) === null ? t9.lastEffect = e9.next = e9 : (r9 = n9.next, n9.next = e9, e9.next = r9, t9.lastEffect = e9), e9;
  }
  function sh() {
    return I().memoizedState;
  }
  function ch(e9, t9, n9, r9) {
    var i9 = im();
    M.flags |= e9, i9.memoizedState = oh(1 | t9, { destroy: void 0 }, n9, r9 === void 0 ? null : r9);
  }
  function lh(e9, t9, n9, r9) {
    var i9 = I();
    r9 = r9 === void 0 ? null : r9;
    var a9 = i9.memoizedState.inst;
    N !== null && r9 !== null && Cp(r9, N.memoizedState.deps) ? i9.memoizedState = oh(t9, a9, n9, r9) : (M.flags |= e9, i9.memoizedState = oh(1 | t9, a9, n9, r9));
  }
  function uh(e9, t9) {
    ch(8390656, 8, e9, t9);
  }
  function dh(e9, t9) {
    lh(2048, 8, e9, t9);
  }
  function fh(e9) {
    var t9 = I().memoizedState;
    return (function(e10) {
      M.flags |= 4;
      var t10 = M.updateQueue;
      if (t10 === null) t10 = am(), M.updateQueue = t10, t10.events = [e10];
      else {
        var n9 = t10.events;
        n9 === null ? t10.events = [e10] : n9.push(e10);
      }
    })({ ref: t9, nextImpl: e9 }), function() {
      if (W & 2) throw Error(s2(440));
      return t9.impl.apply(void 0, arguments);
    };
  }
  function ph(e9, t9) {
    return lh(4, 2, e9, t9);
  }
  function mh(e9, t9) {
    return lh(4, 4, e9, t9);
  }
  function hh(e9, t9) {
    if (typeof t9 == `function`) {
      e9 = e9();
      var n9 = t9(e9);
      return function() {
        typeof n9 == `function` ? n9() : t9(null);
      };
    }
    if (t9 != null) return e9 = e9(), t9.current = e9, function() {
      t9.current = null;
    };
  }
  function gh(e9, t9, n9) {
    n9 = n9 == null ? null : n9.concat([e9]), lh(4, 4, hh.bind(null, t9, e9), n9);
  }
  function _h() {
  }
  function vh(e9, t9) {
    var n9 = I();
    t9 = t9 === void 0 ? null : t9;
    var r9 = n9.memoizedState;
    return t9 !== null && Cp(t9, r9[1]) ? r9[0] : (n9.memoizedState = [e9, t9], e9);
  }
  function yh(e9, t9) {
    var n9 = I();
    t9 = t9 === void 0 ? null : t9;
    var r9 = n9.memoizedState;
    if (t9 !== null && Cp(t9, r9[1])) return r9[0];
    if (r9 = e9(), vp) {
      un(true);
      try {
        e9();
      } finally {
        un(false);
      }
    }
    return n9.memoizedState = [r9, t9], r9;
  }
  function bh(e9, t9, n9) {
    return n9 === void 0 || hp & 1073741824 && !(q & 261930) ? e9.memoizedState = t9 : (e9.memoizedState = n9, e9 = y2(), M.lanes |= e9, xy |= e9, n9);
  }
  function xh(e9, t9, n9, r9) {
    return ys(n9, t9) ? n9 : Ef.current === null ? !(hp & 106) || hp & 1073741824 && !(q & 261930) ? (L = true, e9.memoizedState = n9) : (e9 = y2(), M.lanes |= e9, xy |= e9, t9) : (e9 = bh(e9, n9, r9), ys(e9, t9) || (L = true), e9);
  }
  function Sh(e9, t9, n9, r9, i9) {
    var a9 = C.p;
    C.p = a9 !== 0 && 8 > a9 ? a9 : 8;
    var o9 = S.T, s9 = {};
    s9.types = o9 === null ? null : o9.types, S.T = s9, sg(e9, false, t9, n9);
    try {
      var c9 = i9(), l9 = S.S;
      l9 !== null && l9(s9, c9), typeof c9 == `object` && c9 && typeof c9.then == `function` ? og(e9, t9, gd(c9, r9), v2(e9)) : og(e9, t9, r9, v2(e9));
    } catch (n10) {
      og(e9, t9, { then: function() {
      }, status: `rejected`, reason: n10 }, v2());
    } finally {
      C.p = a9, o9 !== null && s9.types !== null && (o9.types = s9.types), S.T = o9;
    }
  }
  function Ch() {
  }
  function wh(e9, t9, n9, r9) {
    if (e9.tag !== 5) throw Error(s2(476));
    Sh(e9, Th(e9).queue, t9, tt, n9 === null ? Ch : function() {
      return Eh(e9), n9(r9);
    });
  }
  function Th(e9) {
    var t9 = e9.memoizedState;
    if (t9 !== null) return t9;
    t9 = { memoizedState: tt, baseState: tt, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: lm, lastRenderedState: tt }, next: null };
    var n9 = {};
    return t9.next = { memoizedState: n9, baseState: n9, baseQueue: null, queue: { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: lm, lastRenderedState: n9 }, next: null }, e9.memoizedState = t9, (e9 = e9.alternate) !== null && (e9.memoizedState = t9), t9;
  }
  function Eh(e9) {
    var t9 = Th(e9);
    t9.next === null && (t9 = e9.alternate.memoizedState), og(e9, t9.next.queue, {}, v2());
  }
  function eg() {
    return td(wx);
  }
  function tg() {
    return I().memoizedState;
  }
  function ng() {
    return I().memoizedState;
  }
  function rg(e9) {
    for (var t9 = e9.return; t9 !== null; ) {
      switch (t9.tag) {
        case 24:
        case 3:
          var n9 = v2();
          e9 = _f(n9);
          var r9 = vf(t9, e9, n9);
          r9 !== null && (x2(r9, t9, n9), yf(r9, t9, n9)), t9 = { cache: sd() }, e9.payload = t9;
          return;
      }
      t9 = t9.return;
    }
  }
  function ig(e9, t9, n9) {
    var r9 = v2();
    n9 = { lane: r9, revertLane: 0, gesture: null, action: n9, hasEagerState: false, eagerState: null, next: null }, cg(e9) ? lg(t9, n9) : (n9 = il(e9, t9, n9, r9)) !== null && (x2(n9, e9, r9), ug(n9, t9, r9));
  }
  function ag(e9, t9, n9) {
    og(e9, t9, n9, v2());
  }
  function og(e9, t9, n9, r9) {
    var i9 = { lane: r9, revertLane: 0, gesture: null, action: n9, hasEagerState: false, eagerState: null, next: null };
    if (cg(e9)) lg(t9, i9);
    else {
      var a9 = e9.alternate;
      if (e9.lanes === 0 && (a9 === null || a9.lanes === 0) && (a9 = t9.lastRenderedReducer) !== null) try {
        var o9 = t9.lastRenderedState, s9 = a9(o9, n9);
        if (i9.hasEagerState = true, i9.eagerState = s9, ys(s9, o9)) return rl(e9, t9, i9, 0), G === null && nl(), false;
      } catch {
      }
      if ((n9 = il(e9, t9, i9, r9)) !== null) return x2(n9, e9, r9), ug(n9, t9, r9), true;
    }
    return false;
  }
  function sg(e9, t9, n9, r9) {
    if (r9 = { lane: 2, revertLane: g3(), gesture: null, action: r9, hasEagerState: false, eagerState: null, next: null }, cg(e9)) {
      if (t9) throw Error(s2(479));
    } else (t9 = il(e9, n9, r9, 2)) !== null && x2(t9, e9, 2);
  }
  function cg(e9) {
    var t9 = e9.alternate;
    return e9 === M || t9 !== null && t9 === M;
  }
  function lg(e9, t9) {
    _p = gp = true;
    var n9 = e9.pending;
    n9 === null ? t9.next = t9 : (t9.next = n9.next, n9.next = t9), e9.pending = t9;
  }
  function ug(e9, t9, n9) {
    if (n9 & 4194048) {
      var r9 = t9.lanes;
      r9 &= e9.pendingLanes, n9 |= r9, t9.lanes = n9, En(e9, n9);
    }
  }
  var dg = { readContext: td, use: sm, useCallback: F, useContext: F, useEffect: F, useImperativeHandle: F, useLayoutEffect: F, useInsertionEffect: F, useMemo: F, useReducer: F, useRef: F, useState: F, useDebugValue: F, useDeferredValue: F, useTransition: F, useSyncExternalStore: F, useId: F, useHostTransitionStatus: F, useFormState: F, useActionState: F, useOptimistic: F, useMemoCache: F, useCacheRefresh: F, useEffectEvent: F }, fg = { readContext: td, use: sm, useCallback: function(e9, t9) {
    return im().memoizedState = [e9, t9 === void 0 ? null : t9], e9;
  }, useContext: td, useEffect: uh, useImperativeHandle: function(e9, t9, n9) {
    n9 = n9 == null ? null : n9.concat([e9]), ch(4194308, 4, hh.bind(null, t9, e9), n9);
  }, useLayoutEffect: function(e9, t9) {
    return ch(4194308, 4, e9, t9);
  }, useInsertionEffect: function(e9, t9) {
    ch(4, 2, e9, t9);
  }, useMemo: function(e9, t9) {
    var n9 = im();
    t9 = t9 === void 0 ? null : t9;
    var r9 = e9();
    if (vp) {
      un(true);
      try {
        e9();
      } finally {
        un(false);
      }
    }
    return n9.memoizedState = [r9, t9], r9;
  }, useReducer: function(e9, t9, n9) {
    var r9 = im();
    if (n9 !== void 0) {
      var i9 = n9(t9);
      if (vp) {
        un(true);
        try {
          n9(t9);
        } finally {
          un(false);
        }
      }
    } else i9 = t9;
    return r9.memoizedState = r9.baseState = i9, e9 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: e9, lastRenderedState: i9 }, r9.queue = e9, e9 = e9.dispatch = ig.bind(null, M, e9), [r9.memoizedState, e9];
  }, useRef: function(e9) {
    var t9 = im();
    return e9 = { current: e9 }, t9.memoizedState = e9;
  }, useState: function(e9) {
    e9 = ym(e9);
    var t9 = e9.queue, n9 = ag.bind(null, M, t9);
    return t9.dispatch = n9, [e9.memoizedState, n9];
  }, useDebugValue: _h, useDeferredValue: function(e9, t9) {
    return bh(im(), e9, t9);
  }, useTransition: function() {
    var e9 = ym(false);
    return e9 = Sh.bind(null, M, e9.queue, true, false), im().memoizedState = e9, [false, e9];
  }, useSyncExternalStore: function(e9, t9, n9) {
    var r9 = M, i9 = im();
    if (A) {
      if (n9 === void 0) throw Error(s2(407));
      n9 = n9();
    } else {
      if (n9 = t9(), G === null) throw Error(s2(349));
      q & 127 || mm(r9, t9, n9);
    }
    i9.memoizedState = n9;
    var a9 = { value: n9, getSnapshot: t9 };
    return i9.queue = a9, uh(gm.bind(null, r9, a9, e9), [e9]), r9.flags |= 2048, oh(9, { destroy: void 0 }, hm.bind(null, r9, a9, n9, t9), null), n9;
  }, useId: function() {
    var e9 = im(), t9 = G.identifierPrefix;
    if (A) {
      var n9 = nu, r9 = tu;
      n9 = (r9 & ~(1 << 32 - dn(r9) - 1)).toString(32) + n9, t9 = `_` + t9 + `R_` + n9, n9 = yp++, 0 < n9 && (t9 += `H` + n9.toString(32)), t9 += `_`;
    } else n9 = Sp++, t9 = `_` + t9 + `r_` + n9.toString(32) + `_`;
    return e9.memoizedState = t9;
  }, useHostTransitionStatus: eg, useFormState: th, useActionState: th, useOptimistic: function(e9) {
    var t9 = im();
    t9.memoizedState = t9.baseState = e9;
    var n9 = { pending: null, lanes: 0, dispatch: null, lastRenderedReducer: null, lastRenderedState: null };
    return t9.queue = n9, t9 = sg.bind(null, M, true, n9), n9.dispatch = t9, [e9, t9];
  }, useMemoCache: cm, useCacheRefresh: function() {
    return im().memoizedState = rg.bind(null, M);
  }, useEffectEvent: function(e9) {
    var t9 = im(), n9 = { impl: e9 };
    return t9.memoizedState = n9, function() {
      if (W & 2) throw Error(s2(440));
      return n9.impl.apply(void 0, arguments);
    };
  } }, pg = { readContext: td, use: sm, useCallback: vh, useContext: td, useEffect: dh, useImperativeHandle: gh, useInsertionEffect: ph, useLayoutEffect: mh, useMemo: yh, useReducer: um, useRef: sh, useState: function() {
    return um(lm);
  }, useDebugValue: _h, useDeferredValue: function(e9, t9) {
    return xh(I(), N.memoizedState, e9, t9);
  }, useTransition: function() {
    var e9 = um(lm)[0], t9 = I().memoizedState;
    return [typeof e9 == `boolean` ? e9 : om(e9), t9];
  }, useSyncExternalStore: pm, useId: tg, useHostTransitionStatus: eg, useFormState: nh, useActionState: nh, useOptimistic: function(e9, t9) {
    return bm(I(), N, e9, t9);
  }, useMemoCache: cm, useCacheRefresh: ng, useEffectEvent: fh }, mg = { readContext: td, use: sm, useCallback: vh, useContext: td, useEffect: dh, useImperativeHandle: gh, useInsertionEffect: ph, useLayoutEffect: mh, useMemo: yh, useReducer: fm, useRef: sh, useState: function() {
    return fm(lm);
  }, useDebugValue: _h, useDeferredValue: function(e9, t9) {
    var n9 = I();
    return N === null ? bh(n9, e9, t9) : xh(n9, N.memoizedState, e9, t9);
  }, useTransition: function() {
    var e9 = fm(lm)[0], t9 = I().memoizedState;
    return [typeof e9 == `boolean` ? e9 : om(e9), t9];
  }, useSyncExternalStore: pm, useId: tg, useHostTransitionStatus: eg, useFormState: ah, useActionState: ah, useOptimistic: function(e9, t9) {
    var n9 = I();
    return N === null ? (n9.baseState = e9, [e9, n9.queue.dispatch]) : bm(n9, N, e9, t9);
  }, useMemoCache: cm, useCacheRefresh: ng, useEffectEvent: fh };
  function hg(e9, t9, n9, r9) {
    t9 = e9.memoizedState, n9 = n9(r9, t9), n9 = n9 == null ? t9 : x({}, t9, n9), e9.memoizedState = n9, e9.lanes === 0 && (e9.updateQueue.baseState = n9);
  }
  var gg = { enqueueSetState: function(e9, t9, n9) {
    e9 = e9._reactInternals;
    var r9 = v2(), i9 = _f(r9);
    i9.payload = t9, n9 != null && (i9.callback = n9), (t9 = vf(e9, i9, r9)) !== null && (x2(t9, e9, r9), yf(t9, e9, r9));
  }, enqueueReplaceState: function(e9, t9, n9) {
    e9 = e9._reactInternals;
    var r9 = v2(), i9 = _f(r9);
    i9.tag = 1, i9.payload = t9, n9 != null && (i9.callback = n9), (t9 = vf(e9, i9, r9)) !== null && (x2(t9, e9, r9), yf(t9, e9, r9));
  }, enqueueForceUpdate: function(e9, t9) {
    e9 = e9._reactInternals;
    var n9 = v2(), r9 = _f(n9);
    r9.tag = 2, t9 != null && (r9.callback = t9), (t9 = vf(e9, r9, n9)) !== null && (x2(t9, e9, n9), yf(t9, e9, n9));
  } };
  function _g(e9, t9, n9, r9, i9, a9, o9) {
    return typeof (e9 = e9.stateNode).shouldComponentUpdate == `function` ? e9.shouldComponentUpdate(r9, a9, o9) : t9.prototype && t9.prototype.isPureReactComponent ? !bs(n9, r9) || !bs(i9, a9) : true;
  }
  function vg(e9, t9, n9, r9) {
    e9 = t9.state, typeof t9.componentWillReceiveProps == `function` && t9.componentWillReceiveProps(n9, r9), typeof t9.UNSAFE_componentWillReceiveProps == `function` && t9.UNSAFE_componentWillReceiveProps(n9, r9), t9.state !== e9 && gg.enqueueReplaceState(t9, t9.state, null);
  }
  function yg(e9, t9) {
    var n9 = t9;
    if (`ref` in t9) for (var r9 in n9 = {}, t9) r9 !== `ref` && (n9[r9] = t9[r9]);
    if (e9 = e9.defaultProps) for (var i9 in n9 === t9 && (n9 = x({}, n9)), e9) n9[i9] === void 0 && (n9[i9] = e9[i9]);
    return n9;
  }
  function bg(e9) {
    Tc(e9);
  }
  function xg(e9) {
    console.error(e9);
  }
  function Sg(e9) {
    Tc(e9);
  }
  function Cg(e9, t9) {
    try {
      (0, e9.onUncaughtError)(t9.value, { componentStack: t9.stack });
    } catch (e10) {
      setTimeout(function() {
        throw e10;
      });
    }
  }
  function wg(e9, t9, n9) {
    try {
      (0, e9.onCaughtError)(n9.value, { componentStack: n9.stack, errorBoundary: t9.tag === 1 ? t9.stateNode : null });
    } catch (e10) {
      setTimeout(function() {
        throw e10;
      });
    }
  }
  function Tg(e9, t9, n9) {
    return n9 = _f(n9), n9.tag = 3, n9.payload = { element: null }, n9.callback = function() {
      Cg(e9, t9);
    }, n9;
  }
  function Eg(e9) {
    return e9 = _f(e9), e9.tag = 3, e9;
  }
  function e_(e9, t9, n9, r9) {
    var i9 = n9.type.getDerivedStateFromError;
    if (typeof i9 == `function`) {
      var a9 = r9.value;
      e9.payload = function() {
        return i9(a9);
      }, e9.callback = function() {
        wg(t9, n9, r9);
      };
    }
    var o9 = n9.stateNode;
    o9 !== null && typeof o9.componentDidCatch == `function` && (e9.callback = function() {
      wg(t9, n9, r9), typeof i9 != `function` && (o22 === null ? o22 = /* @__PURE__ */ new Set([this]) : o22.add(this));
      var e10 = r9.stack;
      this.componentDidCatch(r9.value, { componentStack: e10 === null ? `` : e10 });
    });
  }
  function t_(e9, t9, n9, r9, i9) {
    if (n9.flags |= 32768, typeof r9 == `object` && r9 && typeof r9.then == `function`) {
      if ((t9 = n9.alternate) !== null && Tu(t9, n9, i9, true), (n9 = ip.current) !== null) {
        switch (n9.tag) {
          case 31:
          case 13:
          case 19:
            return ap === null ? o4() : n9.alternate === null && Y === 0 && (Y = 3), n9.flags &= -257, n9.flags |= 65536, n9.lanes = i9, r9 === Td ? n9.flags |= 16384 : ((t9 = n9.updateQueue) === null ? n9.updateQueue = /* @__PURE__ */ new Set([r9]) : t9.add(r9), T4(e9, r9, i9)), false;
          case 22:
            return n9.flags |= 65536, r9 === Td ? n9.flags |= 16384 : ((t9 = n9.updateQueue) === null ? (t9 = { transitions: null, markerInstances: null, retryQueue: /* @__PURE__ */ new Set([r9]) }, n9.updateQueue = t9) : (n9 = t9.retryQueue) === null ? t9.retryQueue = /* @__PURE__ */ new Set([r9]) : n9.add(r9), T4(e9, r9, i9)), false;
        }
        throw Error(s2(435, n9.tag));
      }
      return T4(e9, r9, i9), o4(), false;
    }
    if (A) return (t9 = ip.current) === null ? (r9 !== uu && (t9 = Error(s2(423), { cause: r9 }), _u(bl(t9, n9))), e9 = e9.current.alternate, e9.flags |= 65536, i9 &= -i9, e9.lanes |= i9, r9 = bl(r9, n9), i9 = Tg(e9.stateNode, r9, i9), bf(e9, i9), Y !== 4 && (Y = 2)) : (!(t9.flags & 65536) && (t9.flags |= 256), t9.flags |= 65536, t9.lanes = i9, r9 !== uu && (e9 = Error(s2(422), { cause: r9 }), _u(bl(e9, n9)))), false;
    var a9 = Error(s2(520), { cause: r9 });
    if (a9 = bl(a9, n9), Ey === null ? Ey = [a9] : Ey.push(a9), Y !== 4 && (Y = 2), t9 === null) return true;
    r9 = bl(r9, n9), n9 = t9;
    do {
      switch (n9.tag) {
        case 3:
          return n9.flags |= 65536, e9 = i9 & -i9, n9.lanes |= e9, e9 = Tg(n9.stateNode, r9, e9), bf(n9, e9), false;
        case 1:
          if (t9 = n9.type, a9 = n9.stateNode, !(n9.flags & 128) && (typeof t9.getDerivedStateFromError == `function` || a9 !== null && typeof a9.componentDidCatch == `function` && (o22 === null || !o22.has(a9)))) return n9.flags |= 65536, i9 &= -i9, n9.lanes |= i9, i9 = Eg(i9), e_(i9, e9, n9, r9), bf(n9, i9), false;
          break;
        case 22:
          if (n9.memoizedState !== null) return n9.flags |= 65536, false;
      }
      n9 = n9.return;
    } while (n9 !== null);
    return false;
  }
  var n_ = Error(s2(461)), L = false;
  function R(e9, t9, n9, r9) {
    t9.child = e9 === null ? pf(t9, null, n9, r9) : ff(t9, e9.child, n9, r9);
  }
  function r_(e9, t9, n9, r9, i9) {
    n9 = n9.render;
    var a9 = t9.ref;
    if (`ref` in r9) {
      var o9 = {};
      for (var s9 in r9) s9 !== `ref` && (o9[s9] = r9[s9]);
    } else o9 = r9;
    return ed(t9), r9 = wp(e9, t9, n9, o9, a9, i9), s9 = tm(), e9 !== null && !L ? (nm(e9, t9, i9), r1(e9, t9, i9)) : (A && s9 && au(t9), t9.flags |= 1, R(e9, t9, r9, i9), t9.child);
  }
  function i_(e9, t9, n9, r9, i9) {
    if (e9 === null) {
      var a9 = n9.type;
      return typeof a9 == `function` && !dl(a9) && a9.defaultProps === void 0 && n9.compare === null ? (t9.tag = 15, t9.type = a9, a_(e9, t9, a9, r9, i9)) : (e9 = ml(n9.type, null, r9, t9, t9.mode, i9), e9.ref = t9.ref, e9.return = t9, t9.child = e9);
    }
    if (a9 = e9.child, !i1(e9, i9)) {
      var o9 = a9.memoizedProps;
      if (n9 = n9.compare, n9 = n9 === null ? bs : n9, n9(o9, r9) && e9.ref === t9.ref) return r1(e9, t9, i9);
    }
    return t9.flags |= 1, e9 = fl(a9, r9), e9.ref = t9.ref, e9.return = t9, t9.child = e9;
  }
  function a_(e9, t9, n9, r9, i9) {
    if (e9 !== null) {
      var a9 = e9.memoizedProps;
      if (bs(a9, r9) && e9.ref === t9.ref) {
        if (L = false, t9.pendingProps = r9 = a9, i1(e9, i9)) e9.flags & 131072 && (L = true);
        else return t9.lanes = e9.lanes, r1(e9, t9, i9);
      }
    }
    return p_(e9, t9, n9, r9, i9);
  }
  function o_(e9, t9, n9, r9) {
    var i9 = r9.children, a9 = e9 === null ? null : e9.memoizedState;
    if (e9 === null && t9.stateNode === null && (t9.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), r9.mode === `hidden`) {
      if (t9.flags & 128) {
        if (a9 = a9 === null ? n9 : a9.baseLanes | n9, e9 !== null) {
          for (r9 = t9.child = e9.child, i9 = 0; r9 !== null; ) i9 = i9 | r9.lanes | r9.childLanes, r9 = r9.sibling;
          r9 = i9 & ~a9;
        } else r9 = 0, t9.child = null;
        return c_(e9, t9, a9, n9, r9);
      }
      if (n9 & 536870912) t9.memoizedState = { baseLanes: 0, cachePool: null }, e9 !== null && bd(t9, a9 === null ? null : a9.cachePool), a9 === null ? np() : tp(t9, a9), cp(t9);
      else return r9 = t9.lanes = 536870912, c_(e9, t9, a9 === null ? n9 : a9.baseLanes | n9, n9, r9);
    } else a9 === null ? (e9 !== null && bd(t9, null), np(), lp()) : (bd(t9, a9.cachePool), tp(t9, a9), lp(), t9.memoizedState = null);
    return R(e9, t9, i9, n9), t9.child;
  }
  function s_(e9, t9) {
    return e9 !== null && e9.tag === 22 || t9.stateNode !== null || (t9.stateNode = { _visibility: 1, _pendingMarkers: null, _retryCache: null, _transitions: null }), t9.sibling;
  }
  function c_(e9, t9, n9, r9, i9) {
    var a9 = yd();
    return a9 = a9 === null ? null : { parent: j._currentValue, pool: a9 }, t9.memoizedState = { baseLanes: n9, cachePool: a9 }, e9 !== null && bd(t9, null), np(), cp(t9), e9 !== null && Tu(e9, t9, r9, true), t9.childLanes = i9, null;
  }
  function l_(e9, t9) {
    return t9 = S_({ mode: t9.mode, children: t9.children }, e9.mode), t9.ref = e9.ref, e9.child = t9, t9.return = e9, t9;
  }
  function u_(e9, t9, n9) {
    return ff(t9, e9.child, null, n9), e9 = l_(t9, t9.pendingProps), e9.flags |= 2, up(t9), t9.memoizedState = null, e9;
  }
  function d_(e9, t9, n9) {
    var r9 = t9.pendingProps, i9 = !!(t9.flags & 128);
    if (t9.flags &= -129, e9 === null) {
      if (A) {
        if (r9.mode === `hidden`) return e9 = l_(t9, r9), t9.lanes = 536870912, e9.memoizedState = { baseLanes: 0, cachePool: null }, s_(null, e9);
        if (sp(t9), (e9 = k) ? (e9 = c8(e9, lu), (e9 = e9 !== null && e9.data === `&` ? e9 : null) !== null && (t9.memoizedState = { dehydrated: e9, treeContext: eu === null ? null : { id: tu, overflow: nu }, retryLane: 536870912, hydrationErrors: null }, n9 = _l(e9), n9.return = t9, t9.child = n9, O = t9, k = null)) : e9 = null, e9 === null) throw du(t9);
        return t9.lanes = 536870912, null;
      }
      return l_(t9, r9);
    }
    var a9 = e9.memoizedState;
    if (a9 !== null) {
      var o9 = a9.dehydrated;
      if (sp(t9), i9) {
        if (t9.flags & 256) t9.flags &= -257, t9 = u_(e9, t9, n9);
        else if (t9.memoizedState !== null) t9.child = e9.child, t9.flags |= 128, t9 = null;
        else throw Error(s2(558));
      } else if (L || Tu(e9, t9, n9, false), i9 = (n9 & e9.childLanes) !== 0, L || i9) {
        if (Ef.current === null) {
          if ((r9 = G) !== null && (o9 = er(r9, n9)) !== 0 && o9 !== a9.retryLane) throw a9.retryLane = o9, al(e9, o9), x2(r9, e9, o9), n_;
          o4();
        }
        t9 = u_(e9, t9, n9);
      } else e9 = a9.treeContext, k = f8(o9.nextSibling), O = t9, A = true, cu = null, lu = false, e9 !== null && su(t9, e9), t9 = l_(t9, r9), t9.flags |= 134221824;
      return t9;
    }
    return e9 = fl(e9.child, { mode: r9.mode, children: r9.children }), e9.ref = t9.ref, t9.child = e9, e9.return = t9, e9;
  }
  function f_(e9, t9) {
    var n9 = t9.ref;
    if (n9 === null) e9 !== null && e9.ref !== null && (t9.flags |= 4194816);
    else {
      if (typeof n9 != `function` && typeof n9 != `object`) throw Error(s2(284));
      (e9 === null || e9.ref !== n9) && (t9.flags |= 4194816);
    }
  }
  function p_(e9, t9, n9, r9, i9) {
    return ed(t9), n9 = wp(e9, t9, n9, r9, void 0, i9), r9 = tm(), e9 !== null && !L ? (nm(e9, t9, i9), r1(e9, t9, i9)) : (A && r9 && au(t9), t9.flags |= 1, R(e9, t9, n9, i9), t9.child);
  }
  function m_(e9, t9, n9, r9, i9, a9) {
    return ed(t9), t9.updateQueue = null, n9 = Ep(t9, r9, n9, i9), Tp(e9), r9 = tm(), e9 !== null && !L ? (nm(e9, t9, a9), r1(e9, t9, a9)) : (A && r9 && au(t9), t9.flags |= 1, R(e9, t9, n9, a9), t9.child);
  }
  function h_(e9, t9, n9, r9, i9) {
    if (ed(t9), t9.stateNode === null) {
      var a9 = cl, o9 = n9.contextType;
      typeof o9 == `object` && o9 && (a9 = td(o9)), a9 = new n9(r9, a9), t9.memoizedState = a9.state !== null && a9.state !== void 0 ? a9.state : null, a9.updater = gg, t9.stateNode = a9, a9._reactInternals = t9, a9 = t9.stateNode, a9.props = r9, a9.state = t9.memoizedState, a9.refs = {}, hf(t9), o9 = n9.contextType, a9.context = typeof o9 == `object` && o9 ? td(o9) : cl, a9.state = t9.memoizedState, typeof (o9 = n9.getDerivedStateFromProps) == `function` && (hg(t9, n9, o9, r9), a9.state = t9.memoizedState), typeof n9.getDerivedStateFromProps == `function` || typeof a9.getSnapshotBeforeUpdate == `function` || typeof a9.UNSAFE_componentWillMount != `function` && typeof a9.componentWillMount != `function` || (o9 = a9.state, typeof a9.componentWillMount == `function` && a9.componentWillMount(), typeof a9.UNSAFE_componentWillMount == `function` && a9.UNSAFE_componentWillMount(), o9 !== a9.state && gg.enqueueReplaceState(a9, a9.state, null), Cf(t9, r9, a9, i9), Sf(), a9.state = t9.memoizedState), typeof a9.componentDidMount == `function` && (t9.flags |= 4194308), r9 = true;
    } else if (e9 === null) {
      a9 = t9.stateNode;
      var s9 = t9.memoizedProps, c9 = yg(n9, s9);
      a9.props = c9;
      var l9 = a9.context, u9 = n9.contextType;
      o9 = cl, typeof u9 == `object` && u9 && (o9 = td(u9));
      var d7 = n9.getDerivedStateFromProps;
      u9 = typeof d7 == `function` || typeof a9.getSnapshotBeforeUpdate == `function`, s9 = t9.pendingProps !== s9, u9 || typeof a9.UNSAFE_componentWillReceiveProps != `function` && typeof a9.componentWillReceiveProps != `function` || (s9 || l9 !== o9) && vg(t9, a9, r9, o9), mf = false;
      var f7 = t9.memoizedState;
      a9.state = f7, Cf(t9, r9, a9, i9), Sf(), l9 = t9.memoizedState, s9 || f7 !== l9 || mf ? (typeof d7 == `function` && (hg(t9, n9, d7, r9), l9 = t9.memoizedState), (c9 = mf || _g(t9, n9, c9, r9, f7, l9, o9)) ? (u9 || typeof a9.UNSAFE_componentWillMount != `function` && typeof a9.componentWillMount != `function` || (typeof a9.componentWillMount == `function` && a9.componentWillMount(), typeof a9.UNSAFE_componentWillMount == `function` && a9.UNSAFE_componentWillMount()), typeof a9.componentDidMount == `function` && (t9.flags |= 4194308)) : (typeof a9.componentDidMount == `function` && (t9.flags |= 4194308), t9.memoizedProps = r9, t9.memoizedState = l9), a9.props = r9, a9.state = l9, a9.context = o9, r9 = c9) : (typeof a9.componentDidMount == `function` && (t9.flags |= 4194308), r9 = false);
    } else {
      a9 = t9.stateNode, gf(e9, t9), o9 = t9.memoizedProps, u9 = yg(n9, o9), a9.props = u9, d7 = t9.pendingProps, f7 = a9.context, l9 = n9.contextType, c9 = cl, typeof l9 == `object` && l9 && (c9 = td(l9)), s9 = n9.getDerivedStateFromProps, (l9 = typeof s9 == `function` || typeof a9.getSnapshotBeforeUpdate == `function`) || typeof a9.UNSAFE_componentWillReceiveProps != `function` && typeof a9.componentWillReceiveProps != `function` || (o9 !== d7 || f7 !== c9) && vg(t9, a9, r9, c9), mf = false, f7 = t9.memoizedState, a9.state = f7, Cf(t9, r9, a9, i9), Sf();
      var p7 = t9.memoizedState;
      o9 !== d7 || f7 !== p7 || mf || e9 !== null && e9.dependencies !== null && Eu(e9.dependencies) ? (typeof s9 == `function` && (hg(t9, n9, s9, r9), p7 = t9.memoizedState), (u9 = mf || _g(t9, n9, u9, r9, f7, p7, c9) || e9 !== null && e9.dependencies !== null && Eu(e9.dependencies)) ? (l9 || typeof a9.UNSAFE_componentWillUpdate != `function` && typeof a9.componentWillUpdate != `function` || (typeof a9.componentWillUpdate == `function` && a9.componentWillUpdate(r9, p7, c9), typeof a9.UNSAFE_componentWillUpdate == `function` && a9.UNSAFE_componentWillUpdate(r9, p7, c9)), typeof a9.componentDidUpdate == `function` && (t9.flags |= 4), typeof a9.getSnapshotBeforeUpdate == `function` && (t9.flags |= 1024)) : (typeof a9.componentDidUpdate != `function` || o9 === e9.memoizedProps && f7 === e9.memoizedState || (t9.flags |= 4), typeof a9.getSnapshotBeforeUpdate != `function` || o9 === e9.memoizedProps && f7 === e9.memoizedState || (t9.flags |= 1024), t9.memoizedProps = r9, t9.memoizedState = p7), a9.props = r9, a9.state = p7, a9.context = c9, r9 = u9) : (typeof a9.componentDidUpdate != `function` || o9 === e9.memoizedProps && f7 === e9.memoizedState || (t9.flags |= 4), typeof a9.getSnapshotBeforeUpdate != `function` || o9 === e9.memoizedProps && f7 === e9.memoizedState || (t9.flags |= 1024), r9 = false);
    }
    return a9 = r9, f_(e9, t9), r9 = !!(t9.flags & 128), a9 || r9 ? (a9 = t9.stateNode, n9 = r9 && typeof n9.getDerivedStateFromError != `function` ? null : a9.render(), t9.flags |= 1, e9 !== null && r9 ? (t9.child = ff(t9, e9.child, null, i9), t9.child = ff(t9, null, n9, i9)) : R(e9, t9, n9, i9), t9.memoizedState = a9.state, e9 = t9.child) : e9 = r1(e9, t9, i9), e9;
  }
  function g_(e9, t9, n9, r9) {
    return hu(), t9.flags |= 256, R(e9, t9, n9, r9), t9.child;
  }
  var __ = { dehydrated: null, treeContext: null, retryLane: 0, hydrationErrors: null };
  function v_(e9) {
    return { baseLanes: e9, cachePool: xd() };
  }
  function y_(e9, t9, n9) {
    return e9 = e9 === null ? 0 : e9.childLanes & ~n9, t9 && (e9 |= wy), e9;
  }
  function b_(e9, t9, n9) {
    var r9 = t9.pendingProps, i9 = false, a9 = !!(t9.flags & 128), o9;
    if ((o9 = a9) || (o9 = e9 !== null && e9.memoizedState === null ? false : !!(dp.current & 2)), o9 && (i9 = true, t9.flags &= -129), o9 = !!(t9.flags & 32), t9.flags &= -33, e9 === null) {
      if (A) {
        if (i9 ? op(t9) : lp(), (e9 = k) ? (e9 = c8(e9, lu), (e9 = e9 !== null && e9.data !== `&` ? e9 : null) !== null && (t9.memoizedState = { dehydrated: e9, treeContext: eu === null ? null : { id: tu, overflow: nu }, retryLane: 536870912, hydrationErrors: null }, n9 = _l(e9), n9.return = t9, t9.child = n9, O = t9, k = null)) : e9 = null, e9 === null) throw du(t9);
        return t9.lanes = u8(e9) ? 32 : 536870912, null;
      }
      return a9 = r9.children, r9 = r9.fallback, i9 ? (lp(), i9 = t9.mode, a9 = S_({ mode: `hidden`, children: a9 }, i9), r9 = hl(r9, i9, n9, null), a9.return = t9, r9.return = t9, a9.sibling = r9, t9.child = a9, r9 = t9.child, r9.memoizedState = v_(n9), r9.childLanes = y_(e9, o9, n9), t9.memoizedState = __, s_(null, r9)) : (op(t9), x_(t9, a9));
    }
    var c9 = e9.memoizedState;
    if (c9 !== null) {
      var l9 = c9.dehydrated;
      if (l9 !== null) return (function(e10, t10, n10, r10, i10, a10, o10, c10) {
        if (n10) return t10.flags & 256 ? (op(t10), t10.flags &= -257, C_(e10, t10, c10)) : t10.memoizedState === null ? (lp(), a10 = i10.fallback, o10 = t10.mode, i10 = S_({ mode: `visible`, children: i10.children }, o10), a10 = hl(a10, o10, c10, null), a10.flags |= 2, i10.return = t10, a10.return = t10, i10.sibling = a10, t10.child = i10, ff(t10, e10.child, null, c10), i10 = t10.child, i10.memoizedState = v_(c10), i10.childLanes = y_(e10, r10, c10), t10.memoizedState = __, s_(null, i10)) : (lp(), t10.child = e10.child, t10.flags |= 128, null);
        if (op(t10), u8(a10)) {
          if (r10 = a10.nextSibling && a10.nextSibling.dataset) var l10 = r10.dgst;
          return (r10 = l10) !== `` && (i10 = Error(s2(419)), i10.stack = ``, i10.digest = r10, _u({ value: i10, source: null, stack: null })), C_(e10, t10, c10);
        }
        if (L || Tu(e10, t10, c10, false), r10 = (c10 & e10.childLanes) !== 0, L || r10) {
          if (Ef.current !== null) return C_(e10, t10, c10);
          if ((r10 = G) !== null && (i10 = er(r10, c10)) !== 0 && i10 !== o10.retryLane) throw o10.retryLane = i10, al(e10, i10), x2(r10, e10, i10), n_;
          return l8(a10) || o4(), C_(e10, t10, c10);
        }
        return l8(a10) ? (t10.flags |= 192, t10.child = e10.child, null) : (e10 = o10.treeContext, k = f8(a10.nextSibling), O = t10, A = true, cu = null, lu = false, e10 !== null && su(t10, e10), t10 = x_(t10, i10.children), t10.flags |= 134221824, t10);
      })(e9, t9, a9, o9, r9, l9, c9, n9);
    }
    return i9 ? (lp(), i9 = r9.fallback, a9 = t9.mode, c9 = e9.child, l9 = c9.sibling, r9 = fl(c9, { mode: `hidden`, children: r9.children }), r9.subtreeFlags = c9.subtreeFlags & 1206910976, l9 === null ? (i9 = hl(i9, a9, n9, null), i9.flags |= 2) : i9 = fl(l9, i9), i9.return = t9, r9.return = t9, r9.sibling = i9, t9.child = r9, s_(null, r9), r9 = t9.child, (i9 = e9.child.memoizedState) === null ? i9 = v_(n9) : ((a9 = i9.cachePool) === null ? a9 = xd() : (c9 = j._currentValue, a9 = a9.parent === c9 ? a9 : { parent: c9, pool: c9 }), i9 = { baseLanes: i9.baseLanes | n9, cachePool: a9 }), r9.memoizedState = i9, r9.childLanes = y_(e9, o9, n9), t9.memoizedState = __, s_(e9.child, r9)) : (op(t9), n9 = e9.child, e9 = n9.sibling, n9 = fl(n9, { mode: `visible`, children: r9.children }), n9.return = t9, n9.sibling = null, e9 !== null && ((o9 = t9.deletions) === null ? (t9.deletions = [e9], t9.flags |= 16) : o9.push(e9)), t9.child = n9, t9.memoizedState = null, n9);
  }
  function x_(e9, t9) {
    return t9 = S_({ mode: `visible`, children: t9 }, e9.mode), t9.return = e9, e9.child = t9;
  }
  function S_(e9, t9) {
    return e9 = ul(22, e9, null, t9), e9.lanes = 0, e9;
  }
  function C_(e9, t9, n9) {
    return ff(t9, e9.child, null, n9), e9 = x_(t9, t9.pendingProps.children), e9.flags |= 2, t9.memoizedState = null, e9;
  }
  function w_(e9, t9, n9) {
    e9.lanes |= t9;
    var r9 = e9.alternate;
    r9 !== null && (r9.lanes |= t9), Cu(e9.return, t9, n9);
  }
  function T_(e9) {
    for (var t9 = null; e9 !== null; ) {
      var n9 = e9.alternate;
      n9 !== null && mp(n9) === null && (t9 = e9), e9 = e9.sibling;
    }
    return t9;
  }
  function E_(e9, t9, n9, r9, i9, a9) {
    var o9 = e9.memoizedState;
    o9 === null ? e9.memoizedState = { isBackwards: t9, rendering: null, renderingStartTime: 0, last: r9, tail: n9, tailMode: i9, treeForkCount: a9 } : (o9.isBackwards = t9, o9.rendering = null, o9.renderingStartTime = 0, o9.last = r9, o9.tail = n9, o9.tailMode = i9, o9.treeForkCount = a9);
  }
  function e1(e9) {
    var t9 = e9.child;
    for (e9.child = null; t9 !== null; ) {
      var n9 = t9.sibling;
      t9.sibling = e9.child, e9.child = t9, t9 = n9;
    }
  }
  function t1(e9, t9, n9) {
    var r9 = t9.pendingProps, i9 = r9.revealOrder, a9 = r9.tail;
    r9 = r9.children;
    var o9 = dp.current;
    if (t9.flags & 128) return fp(t9, o9), null;
    var s9 = !!(o9 & 2);
    if (s9 ? (o9 = o9 & 1 | 2, t9.flags |= 128) : o9 &= 1, fp(t9, o9), i9 === `backwards` && e9 !== null ? (e1(e9), R(e9, t9, r9, n9), e1(e9)) : R(e9, t9, r9, n9), r9 = A ? wl : 0, !s9 && e9 !== null && e9.flags & 128) e: for (e9 = t9.child; e9 !== null; ) {
      if (e9.tag === 13) e9.memoizedState !== null && w_(e9, n9, t9);
      else if (e9.tag === 19) w_(e9, n9, t9);
      else if (e9.child !== null) {
        e9.child.return = e9, e9 = e9.child;
        continue;
      }
      if (e9 === t9) break;
      for (; e9.sibling === null; ) {
        if (e9.return === null || e9.return === t9) break e;
        e9 = e9.return;
      }
      e9.sibling.return = e9.return, e9 = e9.sibling;
    }
    switch (i9) {
      case `backwards`:
        (n9 = T_(t9.child)) === null ? (i9 = t9.child, t9.child = null) : (i9 = n9.sibling, n9.sibling = null, e1(t9)), E_(t9, true, i9, null, a9, r9);
        break;
      case `unstable_legacy-backwards`:
        for (n9 = null, i9 = t9.child, t9.child = null; i9 !== null; ) {
          if ((e9 = i9.alternate) !== null && mp(e9) === null) {
            t9.child = i9;
            break;
          }
          e9 = i9.sibling, i9.sibling = n9, n9 = i9, i9 = e9;
        }
        E_(t9, true, n9, null, a9, r9);
        break;
      case `together`:
        E_(t9, false, null, null, void 0, r9);
        break;
      case `independent`:
        t9.memoizedState = null;
        break;
      default:
        (n9 = T_(t9.child)) === null ? (i9 = t9.child, t9.child = null) : (i9 = n9.sibling, n9.sibling = null), E_(t9, false, i9, n9, a9, r9);
    }
    return t9.child;
  }
  function n1(e9, t9, n9) {
    var r9 = t9.pendingProps;
    return xu(t9, t9.type, r9.value), R(e9, t9, r9.children, n9), t9.child;
  }
  function r1(e9, t9, n9) {
    if (e9 !== null && (t9.dependencies = e9.dependencies), xy |= t9.lanes, (n9 & t9.childLanes) === 0) {
      if (e9 !== null) {
        if (Tu(e9, t9, n9, false), (n9 & t9.childLanes) === 0) return null;
      } else return null;
    }
    if (e9 !== null && t9.child !== e9.child) throw Error(s2(153));
    if (t9.child !== null) {
      for (e9 = t9.child, n9 = fl(e9, e9.pendingProps), t9.child = n9, n9.return = t9; e9.sibling !== null; ) e9 = e9.sibling, n9 = n9.sibling = fl(e9, e9.pendingProps), n9.return = t9;
      n9.sibling = null;
    }
    return t9.child;
  }
  function i1(e9, t9) {
    return (e9.lanes & t9) !== 0 || !!((e9 = e9.dependencies) !== null && Eu(e9));
  }
  function a1(e9, t9, n9) {
    if (e9 !== null) {
      if (e9.memoizedProps !== t9.pendingProps) L = true;
      else {
        if (!i1(e9, n9) && !(t9.flags & 128)) return L = false, (function(e10, t10, n10) {
          switch (t10.tag) {
            case 3:
              lt(t10, t10.stateNode.containerInfo), xu(t10, j, e10.memoizedState.cache), hu();
              break;
            case 27:
            case 5:
              dt(t10);
              break;
            case 4:
              lt(t10, t10.stateNode.containerInfo);
              break;
            case 10:
              xu(t10, t10.type, t10.memoizedProps.value);
              break;
            case 31:
              if (t10.memoizedState !== null) return t10.flags |= 128, sp(t10), null;
              break;
            case 13:
              var r10 = t10.memoizedState;
              if (r10 !== null) {
                if (r10.dehydrated !== null) return op(t10), t10.flags |= 128, null;
                r10 = Tu(e10, t10, n10, false);
                var i10 = t10.child.childLanes;
                return r10 || (n10 & i10) !== 0 ? b_(e10, t10, n10) : (op(t10), (e10 = r1(e10, t10, n10)) === null ? null : e10.sibling);
              }
              op(t10);
              break;
            case 19:
              if (t10.flags & 128) return t1(e10, t10, n10);
              if (i10 = !!(e10.flags & 128), r10 = (n10 & t10.childLanes) !== 0, r10 || (r10 = (Tu(e10, t10, n10, false), (n10 & t10.childLanes) !== 0)), i10) {
                if (r10) return t1(e10, t10, n10);
                t10.flags |= 128;
              }
              if ((i10 = t10.memoizedState) !== null && (i10.rendering = null, i10.tail = null, i10.lastEffect = null), fp(t10, dp.current), r10) break;
              return null;
            case 22:
              return t10.lanes = 0, o_(e10, t10, n10, t10.pendingProps);
            case 24:
              xu(t10, j, e10.memoizedState.cache);
          }
          return r1(e10, t10, n10);
        })(e9, t9, n9);
        L = !!(e9.flags & 131072);
      }
    } else L = false, A && t9.flags & 1048576 && iu(t9, wl, t9.index);
    switch (t9.lanes = 0, t9.tag) {
      case 16:
        e: {
          var r9 = t9.pendingProps;
          if (e9 = tf(t9.elementType), t9.type = e9, typeof e9 == `function`) dl(e9) ? (r9 = yg(e9, r9), t9.tag = 1, t9 = h_(null, t9, e9, r9, n9)) : (t9.tag = 0, t9 = p_(null, t9, e9, r9, n9));
          else {
            if (e9 != null) {
              var i9 = e9.$$typeof;
              if (i9 === pe) {
                t9.tag = 11, t9 = r_(null, t9, e9, r9, n9);
                break e;
              }
              if (i9 === ge) {
                t9.tag = 14, t9 = i_(null, t9, e9, r9, n9);
                break e;
              }
              if (i9 === fe) {
                t9.tag = 10, t9.type = e9, t9 = n1(null, t9, n9);
                break e;
              }
            }
            throw t9 = Ee(e9) || e9, Error(s2(306, t9, ``));
          }
        }
        return t9;
      case 0:
        return p_(e9, t9, t9.type, t9.pendingProps, n9);
      case 1:
        return r9 = t9.type, i9 = yg(r9, t9.pendingProps), h_(e9, t9, r9, i9, n9);
      case 3:
        e: {
          if (lt(t9, t9.stateNode.containerInfo), e9 === null) throw Error(s2(387));
          r9 = t9.pendingProps;
          var a9 = t9.memoizedState;
          i9 = a9.element, gf(e9, t9), Cf(t9, r9, null, n9);
          var o9 = t9.memoizedState;
          if (r9 = o9.cache, xu(t9, j, r9), r9 !== a9.cache && wu(t9, [j], n9, true), Sf(), r9 = o9.element, a9.isDehydrated) {
            if (a9 = { element: r9, isDehydrated: false, cache: o9.cache }, t9.updateQueue.baseState = a9, t9.memoizedState = a9, t9.flags & 256) {
              t9 = g_(e9, t9, r9, n9);
              break e;
            }
            if (r9 !== i9) {
              i9 = bl(Error(s2(424)), t9), _u(i9), t9 = g_(e9, t9, r9, n9);
              break e;
            }
            for (e9 = (e9 = t9.stateNode.containerInfo).nodeType === 9 ? e9.body : e9.nodeName === `HTML` ? e9.ownerDocument.body : e9, k = f8(e9.firstChild), O = t9, A = true, cu = null, lu = true, n9 = pf(t9, null, r9, n9), t9.child = n9; n9; ) n9.flags = n9.flags & -3 | 134221824, n9 = n9.sibling;
          } else {
            if (hu(), r9 === i9) {
              t9 = r1(e9, t9, n9);
              break e;
            }
            R(e9, t9, r9, n9);
          }
          t9 = t9.child;
        }
        return t9;
      case 26:
        return f_(e9, t9), e9 === null ? (n9 = T8(t9.type, null, t9.pendingProps, null)) ? t9.memoizedState = n9 : A || (t9.stateNode = y6(t9.type, t9.pendingProps, st.current, t9)) : t9.memoizedState = T8(t9.type, e9.memoizedProps, t9.pendingProps, e9.memoizedState), null;
      case 27:
        return dt(t9), e9 === null && A && (r9 = t9.stateNode = g8(t9.type, t9.pendingProps, st.current), O = t9, lu = true, i9 = k, tb(t9.type) ? (p8 = i9, k = f8(r9.firstChild)) : k = i9), R(e9, t9, t9.pendingProps.children, n9), f_(e9, t9), e9 === null && (t9.flags |= 4194304), t9.child;
      case 5:
        return e9 === null && A && ((i9 = r9 = k) && ((r9 = o8(r9, t9.type, t9.pendingProps, lu)) === null ? i9 = false : (t9.stateNode = r9, O = t9, k = f8(r9.firstChild), lu = false, i9 = true)), i9 || du(t9)), dt(t9), i9 = t9.type, a9 = t9.pendingProps, o9 = e9 === null ? null : e9.memoizedProps, r9 = a9.children, b6(i9, a9) ? r9 = null : o9 !== null && b6(i9, o9) && (t9.flags |= 32), t9.memoizedState !== null && (i9 = wp(e9, t9, em, null, null, n9), wx._currentValue = i9), f_(e9, t9), R(e9, t9, r9, n9), t9.child;
      case 6:
        return e9 === null && A && ((e9 = n9 = k) && ((n9 = s8(n9, t9.pendingProps, lu)) === null ? e9 = false : (t9.stateNode = n9, O = t9, k = null, e9 = true)), e9 || du(t9)), null;
      case 13:
        return b_(e9, t9, n9);
      case 4:
        return lt(t9, t9.stateNode.containerInfo), r9 = t9.pendingProps, e9 === null ? t9.child = ff(t9, null, r9, n9) : R(e9, t9, r9, n9), t9.child;
      case 11:
        return r_(e9, t9, t9.type, t9.pendingProps, n9);
      case 7:
        return r9 = t9.pendingProps, f_(e9, t9), R(e9, t9, r9, n9), t9.child;
      case 8:
      case 12:
        return R(e9, t9, t9.pendingProps.children, n9), t9.child;
      case 10:
        return n1(e9, t9, n9);
      case 9:
        return i9 = t9.type._context, r9 = t9.pendingProps.children, ed(t9), i9 = td(i9), r9 = r9(i9), t9.flags |= 1, R(e9, t9, r9, n9), t9.child;
      case 14:
        return i_(e9, t9, t9.type, t9.pendingProps, n9);
      case 15:
        return a_(e9, t9, t9.type, t9.pendingProps, n9);
      case 19:
        return t1(e9, t9, n9);
      case 31:
        return d_(e9, t9, n9);
      case 22:
        return o_(e9, t9, n9, t9.pendingProps);
      case 24:
        return ed(t9), r9 = td(j), e9 === null ? ((i9 = yd()) === null && (i9 = G, a9 = sd(), i9.pooledCache = a9, a9.refCount++, a9 !== null && (i9.pooledCacheLanes |= n9), i9 = a9), t9.memoizedState = { parent: r9, cache: i9 }, hf(t9), xu(t9, j, i9)) : ((e9.lanes & n9) !== 0 && (gf(e9, t9), Cf(t9, null, null, n9), Sf()), i9 = e9.memoizedState, a9 = t9.memoizedState, i9.parent === r9 ? (r9 = a9.cache, xu(t9, j, r9), r9 !== i9.cache && wu(t9, [j], n9, true)) : (i9 = { parent: r9, cache: r9 }, t9.memoizedState = i9, t9.lanes === 0 && (t9.memoizedState = t9.updateQueue.baseState = i9), xu(t9, j, r9))), R(e9, t9, t9.pendingProps.children, n9), t9.child;
      case 30:
        return t9.stateNode === null && (t9.stateNode = { autoName: null, paired: null, clones: null, ref: null }), (r9 = t9.pendingProps).name != null && r9.name !== `auto` ? t9.flags |= e9 === null ? 18882560 : 18874368 : A && au(t9), e9 !== null && e9.memoizedProps.name !== r9.name ? t9.flags |= 4194816 : f_(e9, t9), R(e9, t9, r9.children, n9), t9.child;
      case 29:
        throw t9.pendingProps;
    }
    throw Error(s2(156, t9.tag));
  }
  function o1(e9) {
    e9.flags |= 4;
  }
  function s1(e9, t9, n9, r9, i9) {
    var a9;
    if ((a9 = !!(e9.mode & 32)) && (a9 = n9 === null ? fx(t9, r9) : fx(t9, r9) && (r9.src !== n9.src || r9.srcSet !== n9.srcSet)), a9) {
      if (e9.flags |= 16777216, (i9 & 335544128) === i9) {
        if (e9.stateNode.complete) e9.flags |= 8192;
        else if (r4()) e9.flags |= 8192;
        else throw nf = Td, Cd;
      }
    } else e9.flags &= -16777217;
  }
  function c1(e9, t9) {
    if (t9.type !== `stylesheet` || t9.state.loading & 4) e9.flags &= -16777217;
    else if (e9.flags |= 16777216, !px(t9)) {
      if (r4()) e9.flags |= 8192;
      else throw nf = Td, Cd;
    }
  }
  function l1(e9, t9) {
    t9 !== null && (e9.flags |= 4), e9.flags & 16384 && (t9 = e9.tag === 22 ? 536870912 : Sn(), e9.lanes |= t9, Ty |= t9);
  }
  function u1(e9, t9) {
    if (!A) switch (e9.tailMode) {
      case `visible`:
        break;
      case `collapsed`:
        for (var n9 = e9.tail, r9 = null; n9 !== null; ) n9.alternate !== null && (r9 = n9), n9 = n9.sibling;
        r9 === null ? t9 || e9.tail === null ? e9.tail = null : e9.tail.sibling = null : r9.sibling = null;
        break;
      default:
        for (t9 = e9.tail, n9 = null; t9 !== null; ) t9.alternate !== null && (n9 = t9), t9 = t9.sibling;
        n9 === null ? e9.tail = null : n9.sibling = null;
    }
  }
  function z(e9) {
    var t9 = e9.alternate !== null && e9.alternate.child === e9.child, n9 = 0, r9 = 0;
    if (t9) for (var i9 = e9.child; i9 !== null; ) n9 |= i9.lanes | i9.childLanes, r9 |= i9.subtreeFlags & 1206910976, r9 |= i9.flags & 1206910976, i9.return = e9, i9 = i9.sibling;
    else for (i9 = e9.child; i9 !== null; ) n9 |= i9.lanes | i9.childLanes, r9 |= i9.subtreeFlags, r9 |= i9.flags, i9.return = e9, i9 = i9.sibling;
    return e9.subtreeFlags |= r9, e9.childLanes = n9, t9;
  }
  function d1(e9, t9, n9) {
    var r9 = t9.pendingProps;
    switch (ou(t9), t9.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
      case 1:
        return z(t9), null;
      case 3:
        return n9 = t9.stateNode, r9 = null, e9 !== null && (r9 = e9.memoizedState.cache), t9.memoizedState.cache !== r9 && (t9.flags |= 2048), Su(j), ut(), n9.pendingContext && (n9.context = n9.pendingContext, n9.pendingContext = null), (e9 === null || e9.child === null) && (mu(t9) ? o1(t9) : e9 === null || e9.memoizedState.isDehydrated && !(t9.flags & 256) || (t9.flags |= 1024, gu())), z(t9), null;
      case 26:
        var i9 = t9.type, a9 = t9.memoizedState;
        return e9 === null ? (o1(t9), a9 === null ? (z(t9), s1(t9, i9, null, r9, n9)) : (z(t9), c1(t9, a9))) : a9 ? a9 === e9.memoizedState ? (z(t9), t9.flags &= -16777217) : (o1(t9), z(t9), c1(t9, a9)) : ((e9 = e9.memoizedProps) !== r9 && o1(t9), z(t9), s1(t9, i9, e9, r9, n9)), null;
      case 27:
        if (ft(t9), n9 = st.current, i9 = t9.type, e9 !== null && t9.stateNode != null) e9.memoizedProps !== r9 && o1(t9);
        else {
          if (!r9) {
            if (t9.stateNode === null) throw Error(s2(166));
            return z(t9), t9.subtreeFlags &= -33554433, null;
          }
          e9 = at.current, mu(t9) ? fu(t9, e9) : (e9 = g8(i9, r9, n9), t9.stateNode = e9, o1(t9));
        }
        return z(t9), t9.subtreeFlags &= -33554433, null;
      case 5:
        if (ft(t9), i9 = t9.type, e9 !== null && t9.stateNode != null) e9.memoizedProps !== r9 && o1(t9);
        else {
          if (!r9) {
            if (t9.stateNode === null) throw Error(s2(166));
            return z(t9), t9.subtreeFlags &= -33554433, null;
          }
          if (a9 = at.current, mu(t9)) fu(t9, a9);
          else {
            var o9 = g6(st.current);
            switch (a9) {
              case 1:
                a9 = o9.createElementNS(`http://www.w3.org/2000/svg`, i9);
                break;
              case 2:
                a9 = o9.createElementNS(`http://www.w3.org/1998/Math/MathML`, i9);
                break;
              default:
                switch (i9) {
                  case `svg`:
                    a9 = o9.createElementNS(`http://www.w3.org/2000/svg`, i9);
                    break;
                  case `math`:
                    a9 = o9.createElementNS(`http://www.w3.org/1998/Math/MathML`, i9);
                    break;
                  case `script`:
                    a9 = o9.createElement(`div`), a9.innerHTML = `<script><\/script>`, a9 = a9.removeChild(a9.firstChild);
                    break;
                  case `select`:
                    a9 = typeof r9.is == `string` ? o9.createElement(`select`, { is: r9.is }) : o9.createElement(`select`), r9.multiple ? a9.multiple = true : r9.size && (a9.size = r9.size);
                    break;
                  default:
                    a9 = typeof r9.is == `string` ? o9.createElement(i9, { is: r9.is }) : o9.createElement(i9);
                }
            }
            a9[or] = t9, a9[sr] = r9;
            e: for (o9 = t9.child; o9 !== null; ) {
              if (o9.tag === 5 || o9.tag === 6) a9.appendChild(o9.stateNode);
              else if (o9.tag !== 4 && o9.tag !== 27 && o9.child !== null) {
                o9.child.return = o9, o9 = o9.child;
                continue;
              }
              if (o9 === t9) break;
              for (; o9.sibling === null; ) {
                if (o9.return === null || o9.return === t9) break e;
                o9 = o9.return;
              }
              o9.sibling.return = o9.return, o9 = o9.sibling;
            }
            switch (t9.stateNode = a9, u6(a9, i9, r9), i9) {
              case `button`:
              case `input`:
              case `select`:
              case `textarea`:
                r9 = !!r9.autoFocus;
                break;
              case `img`:
                r9 = true;
                break;
              default:
                r9 = false;
            }
            r9 && o1(t9);
          }
        }
        return z(t9), t9.subtreeFlags &= -33554433, s1(t9, t9.type, e9 === null ? null : e9.memoizedProps, t9.pendingProps, n9), null;
      case 6:
        if (e9 && t9.stateNode != null) e9.memoizedProps !== r9 && o1(t9);
        else {
          if (typeof r9 != `string` && t9.stateNode === null) throw Error(s2(166));
          if (e9 = st.current, mu(t9)) {
            if (e9 = t9.stateNode, n9 = t9.memoizedProps, r9 = null, (i9 = O) !== null) switch (i9.tag) {
              case 27:
              case 5:
                r9 = i9.memoizedProps;
            }
            e9[or] = t9, (e9 = !!(e9.nodeValue === n9 || r9 !== null && true === r9.suppressHydrationWarning || c6(e9.nodeValue, n9))) || du(t9, true);
          } else e9 = g6(e9).createTextNode(r9), e9[or] = t9, t9.stateNode = e9;
        }
        return z(t9), null;
      case 31:
        if (n9 = t9.memoizedState, e9 === null || e9.memoizedState !== null) {
          if (r9 = mu(t9), n9 !== null) {
            if (e9 === null) {
              if (!r9) throw Error(s2(318));
              if (e9 = t9.memoizedState, !(e9 = e9 === null ? null : e9.dehydrated)) throw Error(s2(557));
              e9[or] = t9;
            } else hu(), !(t9.flags & 128) && (t9.memoizedState = null), t9.flags |= 4;
            z(t9), e9 = false;
          } else n9 = gu(), e9 !== null && e9.memoizedState !== null && (e9.memoizedState.hydrationErrors = n9), e9 = true;
          if (!e9) return t9.flags & 256 ? (up(t9), t9) : (up(t9), null);
          if (t9.flags & 128) throw Error(s2(558));
        }
        return z(t9), null;
      case 13:
        if (r9 = t9.memoizedState, e9 === null || e9.memoizedState !== null && e9.memoizedState.dehydrated !== null) {
          if (i9 = mu(t9), r9 !== null && r9.dehydrated !== null) {
            if (e9 === null) {
              if (!i9) throw Error(s2(318));
              if (i9 = t9.memoizedState, !(i9 = i9 === null ? null : i9.dehydrated)) throw Error(s2(317));
              i9[or] = t9;
            } else hu(), !(t9.flags & 128) && (t9.memoizedState = null), t9.flags |= 4;
            z(t9), i9 = false;
          } else i9 = gu(), e9 !== null && e9.memoizedState !== null && (e9.memoizedState.hydrationErrors = i9), i9 = true;
          if (!i9) return t9.flags & 256 ? (up(t9), t9) : (up(t9), null);
        }
        return up(t9), t9.flags & 128 ? (t9.lanes = n9, t9) : (n9 = r9 !== null, e9 = e9 !== null && e9.memoizedState !== null, n9 && (r9 = t9.child, i9 = null, r9.alternate !== null && r9.alternate.memoizedState !== null && r9.alternate.memoizedState.cachePool !== null && (i9 = r9.alternate.memoizedState.cachePool.pool), a9 = null, r9.memoizedState !== null && r9.memoizedState.cachePool !== null && (a9 = r9.memoizedState.cachePool.pool), a9 !== i9 && (r9.flags |= 2048)), n9 !== e9 && n9 && (t9.child.flags |= 8192), l1(t9, t9.updateQueue), z(t9), null);
      case 4:
        return ut(), e9 === null && T3(t9.stateNode.containerInfo), t9.flags |= 67108864, z(t9), null;
      case 10:
        return Su(t9.type), z(t9), null;
      case 19:
        if (pp(t9), (r9 = t9.memoizedState) === null) return z(t9), null;
        if (i9 = !!(t9.flags & 128), (a9 = r9.rendering) === null) {
          if (i9) u1(r9, false);
          else {
            if (Y !== 0 || e9 !== null && e9.flags & 128) for (e9 = t9.child; e9 !== null; ) {
              if ((a9 = mp(e9)) !== null) {
                for (t9.flags |= 128, u1(r9, false), e9 = a9.updateQueue, t9.updateQueue = e9, l1(t9, e9), t9.subtreeFlags = 0, e9 = n9, n9 = t9.child; n9 !== null; ) pl(n9, e9), n9 = n9.sibling;
                return fp(t9, dp.current & 1 | 2), A && ru(t9, r9.treeForkCount), t9.child;
              }
              e9 = e9.sibling;
            }
            r9.tail !== null && Tt() > i22 && (t9.flags |= 128, i9 = true, u1(r9, false), t9.lanes = 4194304);
          }
        } else {
          if (!i9) {
            if ((e9 = mp(a9)) !== null) {
              if (t9.flags |= 128, i9 = true, e9 = e9.updateQueue, t9.updateQueue = e9, l1(t9, e9), u1(r9, true), r9.tail === null && r9.tailMode !== `collapsed` && r9.tailMode !== `visible` && !a9.alternate && !A) return z(t9), null;
            } else 2 * Tt() - r9.renderingStartTime > i22 && n9 !== 536870912 && (t9.flags |= 128, i9 = true, u1(r9, false), t9.lanes = 4194304);
          }
          r9.isBackwards ? (a9.sibling = t9.child, t9.child = a9) : ((e9 = r9.last) === null ? t9.child = a9 : e9.sibling = a9, r9.last = a9);
        }
        if (r9.tail !== null) {
          e9 = r9.tail;
          e: {
            for (n9 = e9; n9 !== null; ) {
              if (n9.alternate !== null) {
                n9 = false;
                break e;
              }
              n9 = n9.sibling;
            }
            n9 = true;
          }
          return r9.rendering = e9, r9.tail = e9.sibling, r9.renderingStartTime = Tt(), e9.sibling = null, a9 = dp.current, a9 = i9 ? a9 & 1 | 2 : a9 & 1, r9.tailMode === `visible` || r9.tailMode === `collapsed` || !n9 || A ? fp(t9, a9) : (n9 = a9, T(ip, t9), T(dp, n9), ap === null && (ap = t9)), A && ru(t9, r9.treeForkCount), e9;
        }
        return z(t9), null;
      case 22:
      case 23:
        return up(t9), rp(), r9 = t9.memoizedState !== null, e9 === null ? r9 && (t9.flags |= 8192) : e9.memoizedState !== null !== r9 && (t9.flags |= 8192), r9 ? n9 & 536870912 && !(t9.flags & 128) && (z(t9), t9.subtreeFlags & 6 && (t9.flags |= 8192)) : z(t9), (n9 = t9.updateQueue) !== null && l1(t9, n9.retryQueue), n9 = null, e9 !== null && e9.memoizedState !== null && e9.memoizedState.cachePool !== null && (n9 = e9.memoizedState.cachePool.pool), r9 = null, t9.memoizedState !== null && t9.memoizedState.cachePool !== null && (r9 = t9.memoizedState.cachePool.pool), r9 !== n9 && (t9.flags |= 2048), e9 !== null && it(vd), null;
      case 24:
        return n9 = null, e9 !== null && (n9 = e9.memoizedState.cache), t9.memoizedState.cache !== n9 && (t9.flags |= 2048), Su(j), z(t9), null;
      case 25:
        return null;
      case 30:
        return t9.flags |= 33554432, z(t9), null;
    }
    throw Error(s2(156, t9.tag));
  }
  function f1(e9, t9) {
    switch (ou(t9), t9.tag) {
      case 1:
        return (e9 = t9.flags) & 65536 ? (t9.flags = e9 & -65537 | 128, t9) : null;
      case 3:
        return Su(j), ut(), (e9 = t9.flags) & 65536 && !(e9 & 128) ? (t9.flags = e9 & -65537 | 128, t9) : null;
      case 26:
      case 27:
      case 5:
        return ft(t9), null;
      case 31:
        if (t9.memoizedState !== null) {
          if (up(t9), t9.alternate === null) throw Error(s2(340));
          hu();
        }
        return (e9 = t9.flags) & 65536 ? (t9.flags = e9 & -65537 | 128, t9) : null;
      case 13:
        if (up(t9), (e9 = t9.memoizedState) !== null && e9.dehydrated !== null) {
          if (t9.alternate === null) throw Error(s2(340));
          hu();
        }
        return (e9 = t9.flags) & 65536 ? (t9.flags = e9 & -65537 | 128, t9) : null;
      case 19:
        return pp(t9), (e9 = t9.flags) & 65536 ? (t9.flags = e9 & -65537 | 128, (e9 = t9.memoizedState) !== null && (e9.rendering = null, e9.tail = null), t9.flags |= 4, t9) : null;
      case 4:
        return ut(), null;
      case 10:
        return Su(t9.type), null;
      case 22:
      case 23:
        return up(t9), rp(), e9 !== null && it(vd), (e9 = t9.flags) & 65536 ? (t9.flags = e9 & -65537 | 128, t9) : null;
      case 24:
        return Su(j), null;
      default:
        return null;
    }
  }
  function p1(e9, t9) {
    switch (ou(t9), t9.tag) {
      case 3:
        Su(j), ut();
        break;
      case 26:
      case 27:
      case 5:
        ft(t9);
        break;
      case 4:
        ut();
        break;
      case 31:
        t9.memoizedState !== null && up(t9);
        break;
      case 13:
        up(t9);
        break;
      case 19:
        pp(t9);
        break;
      case 10:
        Su(t9.type);
        break;
      case 22:
      case 23:
        up(t9), rp(), e9 !== null && it(vd);
        break;
      case 24:
        Su(j);
    }
  }
  function m1(e9, t9) {
    try {
      var n9 = t9.updateQueue, r9 = n9 === null ? null : n9.lastEffect;
      if (r9 !== null) {
        var i9 = r9.next;
        n9 = i9;
        do {
          if ((n9.tag & e9) === e9) {
            r9 = void 0;
            var a9 = n9.create, o9 = n9.inst;
            r9 = a9(), o9.destroy = r9;
          }
          n9 = n9.next;
        } while (n9 !== i9);
      }
    } catch (e10) {
      Z(t9, t9.return, e10);
    }
  }
  function h1(e9, t9, n9) {
    try {
      var r9 = t9.updateQueue, i9 = r9 === null ? null : r9.lastEffect;
      if (i9 !== null) {
        var a9 = i9.next;
        r9 = a9;
        do {
          if ((r9.tag & e9) === e9) {
            var o9 = r9.inst, s9 = o9.destroy;
            if (s9 !== void 0) {
              o9.destroy = void 0, i9 = t9;
              var c9 = n9, l9 = s9;
              try {
                l9();
              } catch (e10) {
                Z(i9, c9, e10);
              }
            }
          }
          r9 = r9.next;
        } while (r9 !== a9);
      }
    } catch (e10) {
      Z(t9, t9.return, e10);
    }
  }
  function g1(e9) {
    var t9 = e9.updateQueue;
    if (t9 !== null) {
      var n9 = e9.stateNode;
      try {
        Tf(t9, n9);
      } catch (t10) {
        Z(e9, e9.return, t10);
      }
    }
  }
  function _1(e9, t9, n9) {
    n9.props = yg(e9.type, e9.memoizedProps), n9.state = e9.memoizedState;
    try {
      n9.componentWillUnmount();
    } catch (n10) {
      Z(e9, t9, n10);
    }
  }
  function v1(e9, t9) {
    try {
      var n9 = e9.ref;
      if (n9 !== null) {
        switch (e9.tag) {
          case 26:
          case 27:
          case 5:
            var r9 = e9.stateNode;
            break;
          case 30:
            var i9 = e9.stateNode, a9 = Sc(e9.memoizedProps, i9);
            (i9.ref === null || i9.ref.name !== a9) && (i9.ref = fb(a9)), r9 = i9.ref;
            break;
          case 7:
            if (e9.stateNode === null) {
              var o9 = new pb(e9);
              m(e9.child, false, t8, o9, void 0, void 0), e9.stateNode = o9;
            }
            r9 = e9.stateNode;
            break;
          default:
            r9 = e9.stateNode;
        }
        typeof n9 == `function` ? e9.refCleanup = n9(r9) : n9.current = r9;
      }
    } catch (n10) {
      Z(e9, t9, n10);
    }
  }
  function y1(e9, t9) {
    var n9 = e9.ref, r9 = e9.refCleanup;
    if (n9 !== null) {
      if (typeof r9 == `function`) try {
        r9();
      } catch (n10) {
        Z(e9, t9, n10);
      } finally {
        e9.refCleanup = null, (e9 = e9.alternate) != null && (e9.refCleanup = null);
      }
      else if (typeof n9 == `function`) try {
        n9(null);
      } catch (n10) {
        Z(e9, t9, n10);
      }
      else n9.current = null;
    }
  }
  function b1(e9, t9) {
    if ((e9.tag === 5 || e9.tag === 27 || e9.tag === 6) && e9.alternate === null && t9 !== null) for (var n9 = 0; n9 < t9.length; n9++) r8(e9.stateNode, t9[n9]);
  }
  function x1(e9) {
    for (var t9 = e9.return; t9 !== null && (w1(t9) && r8(e9.stateNode, t9.stateNode), !C1(t9)); ) t9 = t9.return;
  }
  function S1(e9) {
    for (var t9 = e9.return; t9 !== null && (w1(t9) && i8(e9.stateNode, t9.stateNode), !C1(t9)); ) t9 = t9.return;
  }
  function C1(e9) {
    return e9.tag === 5 || e9.tag === 3 || e9.tag === 27;
  }
  function w1(e9) {
    return e9 && e9.tag === 7 && e9.stateNode !== null;
  }
  function T1(e9) {
    var t9 = e9.type, n9 = e9.memoizedProps, r9 = e9.stateNode;
    try {
      switch (t9) {
        case `button`:
        case `input`:
        case `select`:
        case `textarea`:
          n9.autoFocus && r9.focus();
          break;
        case `img`:
          n9.src ? r9.src = n9.src : n9.srcSet && (r9.srcset = n9.srcSet);
      }
    } catch (t10) {
      Z(e9, e9.return, t10);
    }
  }
  function E1(e9, t9, n9) {
    try {
      var r9 = e9.stateNode;
      f6(r9, e9.type, n9, t9), r9[sr] = t9;
    } catch (t10) {
      Z(e9, e9.return, t10);
    }
  }
  function e0(e9) {
    return e9.tag === 5 || e9.tag === 3 || e9.tag === 26 || e9.tag === 27 && tb(e9.type) || e9.tag === 4;
  }
  function t0(e9) {
    e: for (; ; ) {
      for (; e9.sibling === null; ) {
        if (e9.return === null || e0(e9.return)) return null;
        e9 = e9.return;
      }
      for (e9.sibling.return = e9.return, e9 = e9.sibling; e9.tag !== 5 && e9.tag !== 6 && e9.tag !== 18; ) {
        if (e9.tag === 27 && tb(e9.type) || e9.flags & 2 || e9.child === null || e9.tag === 4) continue e;
        e9.child.return = e9, e9 = e9.child;
      }
      if (!(e9.flags & 2)) return e9.stateNode;
    }
  }
  function n0(e9, t9, n9, r9) {
    var i9 = e9.tag;
    if (i9 === 5 || i9 === 6) i9 = e9.stateNode, t9 ? (n9.nodeType === 9 ? n9.body : n9.nodeName === `HTML` ? n9.ownerDocument.body : n9).insertBefore(i9, t9) : ((t9 = n9.nodeType === 9 ? n9.body : n9.nodeName === `HTML` ? n9.ownerDocument.body : n9).appendChild(i9), (n9 = n9._reactRootContainer) != null || t9.onclick !== null || (t9.onclick = Ti)), b1(e9, r9), D = true;
    else if (i9 !== 4 && (i9 === 27 && (b1(e9, r9), r9 = null, tb(e9.type) && (n9 = e9.stateNode, t9 = null)), (e9 = e9.child) !== null)) for (n0(e9, t9, n9, r9), e9 = e9.sibling; e9 !== null; ) n0(e9, t9, n9, r9), e9 = e9.sibling;
  }
  function r0(e9, t9, n9, r9) {
    var i9 = e9.tag;
    if (i9 === 5 || i9 === 6) i9 = e9.stateNode, t9 ? n9.insertBefore(i9, t9) : n9.appendChild(i9), b1(e9, r9), D = true;
    else if (i9 !== 4 && (i9 === 27 && (b1(e9, r9), r9 = null, tb(e9.type) && (n9 = e9.stateNode)), (e9 = e9.child) !== null)) for (r0(e9, t9, n9, r9), e9 = e9.sibling; e9 !== null; ) r0(e9, t9, n9, r9), e9 = e9.sibling;
  }
  function i0(e9) {
    var t9 = e9.stateNode, n9 = e9.memoizedProps;
    try {
      for (var r9 = e9.type, i9 = t9.attributes; i9.length; ) t9.removeAttributeNode(i9[0]);
      u6(t9, r9, n9), t9[or] = e9, t9[sr] = n9;
    } catch (t10) {
      Z(e9, e9.return, t10);
    }
  }
  var a0 = false, o0 = null;
  function s0(e9) {
    (e9.tag === 30 || e9.subtreeFlags & 33554432) && (a0 = true);
  }
  var c0 = null;
  function l0() {
    var e9 = c0;
    return c0 = null, e9;
  }
  var u0 = 0;
  function d0(e9, t9, n9, r9, i9) {
    return u0 = 0, f0(e9.child, t9, n9, r9, i9);
  }
  function f0(e9, t9, n9, r9, i9) {
    for (var a9 = false; e9 !== null; ) {
      if (e9.tag === 5) {
        var o9 = e9.stateNode;
        if (r9 !== null) {
          var s9 = sb(o9);
          r9.push(s9), s9.view && (a9 = true);
        } else a9 || sb(o9).view && (a9 = true);
        a0 = true, ib(o9, u0 === 0 ? t9 : t9 + `_` + u0, n9), u0++;
      } else e9.tag === 22 && e9.memoizedState !== null || e9.tag === 30 && i9 || f0(e9.child, t9, n9, r9, i9) && (a9 = true);
      e9 = e9.sibling;
    }
    return a9;
  }
  function p0(e9, t9) {
    for (; e9 !== null; ) e9.tag === 5 ? ab(e9.stateNode, e9.memoizedProps) : e9.tag === 22 && e9.memoizedState !== null || e9.tag === 30 && t9 || p0(e9.child, t9), e9 = e9.sibling;
  }
  function m0(e9) {
    if (e9.subtreeFlags & 18874368) for (e9 = e9.child; e9 !== null; ) {
      if ((e9.tag !== 22 || e9.memoizedState === null) && (m0(e9), e9.tag === 30 && e9.flags & 18874368 && e9.stateNode.paired)) {
        var t9 = e9.memoizedProps;
        if (t9.name == null || t9.name === `auto`) throw Error(s2(544));
        var n9 = t9.name;
        (t9 = wc(t9.default, t9.share)) !== `none` && (d0(e9, n9, t9, null, false) || p0(e9.child, false));
      }
      e9 = e9.sibling;
    }
  }
  function h0(e9, t9) {
    if (e9.tag === 30) {
      var n9 = e9.stateNode, r9 = e9.memoizedProps, i9 = Sc(r9, n9), a9 = wc(r9.default, n9.paired ? r9.share : r9.enter);
      a9 === `none` ? m0(e9) : d0(e9, i9, a9, null, false) ? (m0(e9), n9.paired || t9 || b2(e9, r9.onEnter)) : p0(e9.child, false);
    } else if (e9.subtreeFlags & 33554432) for (e9 = e9.child; e9 !== null; ) h0(e9, t9), e9 = e9.sibling;
    else m0(e9);
  }
  function g0(e9) {
    if (o0 !== null && o0.size !== 0) {
      var t9 = o0;
      if (e9.subtreeFlags & 18874368) for (e9 = e9.child; e9 !== null; ) {
        if (e9.tag !== 22 || e9.memoizedState === null) {
          if (e9.tag === 30 && e9.flags & 18874368) {
            var n9 = e9.memoizedProps, r9 = n9.name;
            if (r9 != null && r9 !== `auto`) {
              var i9 = t9.get(r9);
              if (i9 !== void 0) {
                var a9 = wc(n9.default, n9.share);
                if (a9 !== `none` && (d0(e9, r9, a9, null, false) ? (a9 = e9.stateNode, i9.paired = a9, a9.paired = i9, b2(e9, n9.onShare)) : p0(e9.child, false)), t9.delete(r9), t9.size === 0) break;
              }
            }
          }
          g0(e9);
        }
        e9 = e9.sibling;
      }
    }
  }
  function _0(e9) {
    if (e9.tag === 30) {
      var t9 = e9.memoizedProps, n9 = Sc(t9, e9.stateNode), r9 = o0 === null ? void 0 : o0.get(n9), i9 = wc(t9.default, r9 === void 0 ? t9.exit : t9.share);
      i9 !== `none` && (d0(e9, n9, i9, null, false) ? r9 === void 0 ? b2(e9, t9.onExit) : (i9 = e9.stateNode, r9.paired = i9, i9.paired = r9, o0.delete(n9), b2(e9, t9.onShare)) : p0(e9.child, false)), o0 !== null && g0(e9);
    } else if (e9.subtreeFlags & 33554432) for (e9 = e9.child; e9 !== null; ) _0(e9), e9 = e9.sibling;
    else o0 !== null && g0(e9);
  }
  function v0(e9) {
    for (e9 = e9.child; e9 !== null; ) {
      if (e9.tag === 30) {
        var t9 = e9.memoizedProps, n9 = Sc(t9, e9.stateNode);
        t9 = wc(t9.default, t9.update), e9.flags &= -5, t9 !== `none` && d0(e9, n9, t9, e9.memoizedState = [], false);
      } else e9.subtreeFlags & 33554432 && v0(e9);
      e9 = e9.sibling;
    }
  }
  function y0(e9) {
    if (e9.subtreeFlags & 18874368) for (e9 = e9.child; e9 !== null; ) {
      if (e9.tag !== 22 || e9.memoizedState === null) {
        if (e9.tag === 30 && e9.flags & 18874368) {
          var t9 = e9.stateNode;
          t9.paired !== null && (t9.paired = null, p0(e9.child, false));
        }
        y0(e9);
      }
      e9 = e9.sibling;
    }
  }
  function b0(e9) {
    if (e9.tag === 30) e9.stateNode.paired = null, p0(e9.child, false), y0(e9);
    else if (e9.subtreeFlags & 33554432) for (e9 = e9.child; e9 !== null; ) b0(e9), e9 = e9.sibling;
    else y0(e9);
  }
  function x0(e9) {
    for (e9 = e9.child; e9 !== null; ) e9.tag === 30 ? p0(e9.child, false) : e9.subtreeFlags & 33554432 && x0(e9), e9 = e9.sibling;
  }
  function S0(e9, t9, n9, r9, i9, a9, o9) {
    for (var s9 = false; t9 !== null; ) {
      if (t9.tag === 5) {
        var c9 = t9.stateNode;
        if (a9 !== null && u0 < a9.length) {
          var l9 = a9[u0], u9 = sb(c9);
          (l9.view || u9.view) && (s9 = true);
          var d7;
          if (d7 = !(e9.flags & 4)) {
            if (u9.clip) d7 = true;
            else {
              d7 = l9.rect;
              var f7 = u9.rect;
              d7 = d7.y !== f7.y || d7.x !== f7.x || d7.height !== f7.height || d7.width !== f7.width;
            }
          }
          d7 && (e9.flags |= 4), u9.abs ? u9 = !l9.abs : (l9 = l9.rect, u9 = u9.rect, u9 = l9.height !== u9.height || l9.width !== u9.width), u9 && (e9.flags |= 32);
        } else e9.flags |= 32;
        e9.flags & 4 && ib(c9, u0 === 0 ? n9 : n9 + `_` + u0, i9), s9 && e9.flags & 4 || (c0 === null && (c0 = []), c0.push(c9, u0 === 0 ? r9 : r9 + `_` + u0, t9.memoizedProps)), u0++;
      } else (t9.tag !== 22 || t9.memoizedState === null) && (t9.tag === 30 && o9 ? e9.flags |= t9.flags & 32 : S0(e9, t9.child, n9, r9, i9, a9, o9) && (s9 = true));
      t9 = t9.sibling;
    }
    return s9;
  }
  function C0(e9, t9) {
    for (e9 = e9.child; e9 !== null; ) {
      if (e9.tag === 30) {
        var n9 = e9.memoizedProps, r9 = e9.stateNode, i9 = Sc(n9, r9), a9 = wc(n9.default, n9.update);
        if (t9) {
          r9 = r9.clones;
          var o9 = r9 === null ? null : r9.map(cb);
        } else o9 = e9.memoizedState, e9.memoizedState = null;
        r9 = e9;
        var s9 = e9.child;
        u0 = 0, i9 = S0(r9, s9, i9, i9, a9, o9, false), e9.flags & 4 && i9 && (t9 || b2(e9, n9.onUpdate));
      } else e9.subtreeFlags & 33554432 && C0(e9, t9);
      e9 = e9.sibling;
    }
  }
  var B = false, V = false, w0 = false, T0 = false, E0 = typeof WeakSet == `function` ? WeakSet : Set, H = null, ev = false, tv = false, nv = false, rv = false;
  function iv(e9, t9, n9) {
    if (e9 = e9.containerInfo, m6 = o5, e9 = Ts(e9), Es(e9)) {
      if (`selectionStart` in e9) var r9 = { start: e9.selectionStart, end: e9.selectionEnd };
      else e: {
        r9 = (r9 = e9.ownerDocument) && r9.defaultView || window;
        var i9 = r9.getSelection && r9.getSelection();
        if (i9 && i9.rangeCount !== 0) {
          r9 = i9.anchorNode;
          var a9 = i9.anchorOffset, o9 = i9.focusNode;
          i9 = i9.focusOffset;
          try {
            r9.nodeType, o9.nodeType;
          } catch {
            r9 = null;
            break e;
          }
          var s9 = 0, c9 = -1, l9 = -1, u9 = 0, d7 = 0, f7 = e9, p7 = null;
          t: for (; ; ) {
            for (var m7; f7 !== r9 || a9 !== 0 && f7.nodeType !== 3 || (c9 = s9 + a9), f7 !== o9 || i9 !== 0 && f7.nodeType !== 3 || (l9 = s9 + i9), f7.nodeType === 3 && (s9 += f7.nodeValue.length), (m7 = f7.firstChild) !== null; ) p7 = f7, f7 = m7;
            for (; ; ) {
              if (f7 === e9) break t;
              if (p7 === r9 && ++u9 === a9 && (c9 = s9), p7 === o9 && ++d7 === i9 && (l9 = s9), (m7 = f7.nextSibling) !== null) break;
              f7 = p7, p7 = f7.parentNode;
            }
            f7 = m7;
          }
          r9 = c9 === -1 || l9 === -1 ? null : { start: c9, end: l9 };
        } else r9 = null;
      }
      r9 || (r9 = { start: 0, end: 0 });
    } else r9 = null;
    for (h6 = { focusedElem: e9, selectionRange: r9 }, o5 = false, n9 = (n9 & 335544064) === n9, H = t9, t9 = n9 ? 9270 : 1024; H !== null; ) {
      if (e9 = H, n9 && (r9 = e9.deletions) !== null) for (a9 = 0; a9 < r9.length; a9++) n9 && _0(r9[a9]);
      if (e9.alternate === null && e9.flags & 2) n9 && s0(e9), av(n9);
      else {
        if (e9.tag === 22) {
          if (r9 = e9.alternate, e9.memoizedState !== null) {
            r9 !== null && r9.memoizedState === null && n9 && _0(r9), av(n9);
            continue;
          }
          if (r9 !== null && r9.memoizedState !== null) {
            n9 && s0(e9), av(n9);
            continue;
          }
        }
        r9 = e9.child, (e9.subtreeFlags & t9) !== 0 && r9 !== null ? (r9.return = e9, H = r9) : (n9 && v0(e9), av(n9));
      }
    }
    o0 = null;
  }
  function av(e9) {
    for (; H !== null; ) {
      var t9 = H, n9 = e9, r9 = t9.alternate, i9 = t9.flags;
      switch (t9.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if (i9 & 1024 && r9 !== null) {
            n9 = void 0, i9 = r9.memoizedProps, r9 = r9.memoizedState;
            var a9 = t9.stateNode;
            try {
              var o9 = yg(t9.type, i9);
              n9 = a9.getSnapshotBeforeUpdate(o9, r9), a9.__reactInternalSnapshotBeforeUpdate = n9;
            } catch (e10) {
              Z(t9, t9.return, e10);
            }
          }
          break;
        case 3:
          if (i9 & 1024) {
            if (r9 = t9.stateNode.containerInfo, (n9 = r9.nodeType) === 9) a8(r9);
            else if (n9 === 1) switch (r9.nodeName) {
              case `HEAD`:
              case `HTML`:
              case `BODY`:
                a8(r9);
                break;
              default:
                r9.textContent = ``;
            }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          n9 && r9 !== null && (n9 = Sc(r9.memoizedProps, r9.stateNode), i9 = t9.memoizedProps, (i9 = wc(i9.default, i9.update)) !== `none` && d0(r9, n9, i9, r9.memoizedState = [], true));
          break;
        default:
          if (i9 & 1024) throw Error(s2(163));
      }
      if ((r9 = t9.sibling) !== null) {
        r9.return = t9.return, H = r9;
        break;
      }
      H = t9.return;
    }
  }
  function ov(e9, t9, n9) {
    var r9 = n9.flags;
    switch (n9.tag) {
      case 0:
      case 11:
      case 15:
        wv(e9, n9), r9 & 4 && m1(5, n9);
        break;
      case 1:
        if (wv(e9, n9), r9 & 4) {
          if (e9 = n9.stateNode, t9 === null) try {
            e9.componentDidMount();
          } catch (e10) {
            Z(n9, n9.return, e10);
          }
          else {
            var i9 = yg(n9.type, t9.memoizedProps);
            t9 = t9.memoizedState;
            try {
              e9.componentDidUpdate(i9, t9, e9.__reactInternalSnapshotBeforeUpdate);
            } catch (e10) {
              Z(n9, n9.return, e10);
            }
          }
        }
        r9 & 64 && g1(n9), r9 & 512 && v1(n9, n9.return);
        break;
      case 3:
        if (wv(e9, n9), r9 & 64 && (e9 = n9.updateQueue) !== null) {
          if (t9 = null, n9.child !== null) switch (n9.child.tag) {
            case 27:
            case 5:
            case 1:
              t9 = n9.child.stateNode;
          }
          try {
            Tf(e9, t9);
          } catch (e10) {
            Z(n9, n9.return, e10);
          }
        }
        break;
      case 27:
        t9 === null && r9 & 4 && i0(n9);
      case 26:
      case 5:
        wv(e9, n9), t9 === null && r9 & 4 && T1(n9), r9 & 512 && v1(n9, n9.return);
        break;
      case 12:
        wv(e9, n9);
        break;
      case 31:
        wv(e9, n9), r9 & 4 && mv(e9, n9);
        break;
      case 13:
        wv(e9, n9), r9 & 4 && hv(e9, n9), r9 & 64 && (e9 = n9.memoizedState) !== null && (e9 = e9.dehydrated) !== null && (n9 = t3.bind(null, n9), d8(e9, n9));
        break;
      case 22:
        if (!(r9 = n9.memoizedState !== null || B)) {
          var a9 = t9 !== null && t9.memoizedState !== null || V;
          t9 = B, i9 = V, B = r9, (V = a9) && !i9 ? (r9 = 2, n9.subtreeFlags & 8772 && (r9 |= 1), Ev(e9, n9, r9)) : wv(e9, n9), B = t9, V = i9;
        }
        break;
      case 30:
        wv(e9, n9), r9 & 512 && v1(n9, n9.return);
        break;
      case 7:
        r9 & 512 && v1(n9, n9.return);
      default:
        wv(e9, n9);
    }
  }
  function sv(e9, t9) {
    for (e9 = e9.child; e9 !== null; ) cv(e9, t9), e9 = e9.sibling;
  }
  function cv(e9, t9) {
    switch (e9.tag) {
      case 5:
      case 26:
        try {
          var n9 = e9.stateNode;
          if (t9) {
            var r9 = n9.style;
            typeof r9.setProperty == `function` ? r9.setProperty(`display`, `none`, `important`) : r9.display = `none`;
          } else {
            var i9 = e9.stateNode, a9 = e9.memoizedProps.style, o9 = a9 != null && a9.hasOwnProperty(`display`) ? a9.display : null;
            i9.style.display = o9 == null || typeof o9 == `boolean` ? `` : (`` + o9).trim();
          }
        } catch (t10) {
          Z(e9, e9.return, t10);
        }
        lv(e9, t9);
        break;
      case 6:
        try {
          e9.stateNode.nodeValue = t9 ? `` : e9.memoizedProps, D = true;
        } catch (t10) {
          Z(e9, e9.return, t10);
        }
        break;
      case 18:
        try {
          var s9 = e9.stateNode;
          t9 ? rb(s9, true) : rb(e9.stateNode, false);
        } catch (t10) {
          Z(e9, e9.return, t10);
        }
        break;
      case 22:
      case 23:
        e9.memoizedState === null && sv(e9, t9);
        break;
      default:
        sv(e9, t9);
    }
  }
  function lv(e9, t9) {
    if (e9.subtreeFlags & 67108864) for (e9 = e9.child; e9 !== null; ) {
      e: {
        var n9 = e9, r9 = t9;
        switch (n9.tag) {
          case 4:
            cv(n9, r9);
            break e;
          case 22:
            n9.memoizedState === null && lv(n9, r9);
            break e;
          default:
            lv(n9, r9);
        }
      }
      e9 = e9.sibling;
    }
  }
  function uv(e9) {
    var t9 = e9.alternate;
    t9 !== null && (e9.alternate = null, uv(t9)), e9.child = null, e9.deletions = null, e9.sibling = null, e9.tag === 5 && (t9 = e9.stateNode) !== null && hr(t9), e9.stateNode = null, e9.return = null, e9.dependencies = null, e9.memoizedProps = null, e9.memoizedState = null, e9.pendingProps = null, e9.stateNode = null, e9.updateQueue = null;
  }
  var U = null, dv = false;
  function fv(e9, t9, n9) {
    for (n9 = n9.child; n9 !== null; ) pv(e9, t9, n9), n9 = n9.sibling;
  }
  function pv(e9, t9, n9) {
    if (ln && typeof ln.onCommitFiberUnmount == `function`) try {
      ln.onCommitFiberUnmount(cn, n9);
    } catch {
    }
    switch (n9.tag) {
      case 26:
        V || y1(n9, t9), fv(e9, t9, n9), n9.memoizedState ? n9.memoizedState.count-- : n9.stateNode && !V && (n9 = n9.stateNode).parentNode.removeChild(n9);
        break;
      case 27:
        V || y1(n9, t9), S1(n9);
        var r9 = U, i9 = dv;
        tb(n9.type) && (U = n9.stateNode, dv = false), fv(e9, t9, n9), _8(n9.stateNode, n9.type, n9.memoizedProps), U = r9, dv = i9;
        break;
      case 5:
        V || y1(n9, t9), S1(n9);
      case 6:
        if (n9.tag === 6 && S1(n9), r9 = U, i9 = dv, U = null, fv(e9, t9, n9), U = r9, dv = i9, U !== null) {
          if (dv) try {
            (U.nodeType === 9 ? U.body : U.nodeName === `HTML` ? U.ownerDocument.body : U).removeChild(n9.stateNode), D = true;
          } catch (e10) {
            Z(n9, t9, e10);
          }
          else try {
            U.removeChild(n9.stateNode), D = true;
          } catch (e10) {
            Z(n9, t9, e10);
          }
        }
        break;
      case 18:
        U !== null && (dv ? (e9 = U, nb(e9.nodeType === 9 ? e9.body : e9.nodeName === `HTML` ? e9.ownerDocument.body : e9, n9.stateNode), i7(e9)) : nb(U, n9.stateNode));
        break;
      case 4:
        r9 = U, i9 = dv, U = n9.stateNode.containerInfo, dv = true, fv(e9, t9, n9), U = r9, dv = i9;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        h1(2, n9, t9), V || h1(4, n9, t9), fv(e9, t9, n9);
        break;
      case 1:
        V || (y1(n9, t9), typeof (r9 = n9.stateNode).componentWillUnmount == `function` && _1(n9, t9, r9)), fv(e9, t9, n9);
        break;
      case 21:
        fv(e9, t9, n9);
        break;
      case 22:
        V = (r9 = V) || n9.memoizedState !== null, fv(e9, t9, n9), V = r9;
        break;
      case 30:
        y1(n9, t9), fv(e9, t9, n9);
        break;
      case 7:
        V || y1(n9, t9), fv(e9, t9, n9);
        break;
      default:
        fv(e9, t9, n9);
    }
  }
  function mv(e9, t9) {
    if (t9.memoizedState === null && (e9 = t9.alternate) !== null && (e9 = e9.memoizedState) !== null) {
      e9 = e9.dehydrated;
      try {
        i7(e9);
      } catch (e10) {
        Z(t9, t9.return, e10);
      }
    }
  }
  function hv(e9, t9) {
    if (t9.memoizedState === null && (e9 = t9.alternate) !== null && (e9 = e9.memoizedState) !== null && (e9 = e9.dehydrated) !== null) try {
      i7(e9);
    } catch (e10) {
      Z(t9, t9.return, e10);
    }
  }
  function gv(e9, t9) {
    var n9 = (function(e10) {
      switch (e10.tag) {
        case 31:
        case 13:
        case 19:
          var t10 = e10.stateNode;
          return t10 === null && (t10 = e10.stateNode = new E0()), t10;
        case 22:
          return e10 = e10.stateNode, (t10 = e10._retryCache) === null && (t10 = e10._retryCache = new E0()), t10;
        default:
          throw Error(s2(435, e10.tag));
      }
    })(e9);
    t9.forEach(function(t10) {
      if (!n9.has(t10)) {
        n9.add(t10);
        var r9 = n3.bind(null, e9, t10);
        t10.then(r9, r9);
      }
    });
  }
  function _v(e9, t9, n9) {
    var r9 = t9.deletions;
    if (r9 !== null) for (var i9 = 0; i9 < r9.length; i9++) {
      var a9 = r9[i9], o9 = e9, c9 = t9, l9 = c9;
      e: for (; l9 !== null; ) {
        switch (l9.tag) {
          case 27:
            if (tb(l9.type)) {
              U = l9.stateNode, dv = false;
              break e;
            }
            break;
          case 5:
            U = l9.stateNode, dv = false;
            break e;
          case 3:
          case 4:
            U = l9.stateNode.containerInfo, dv = true;
            break e;
        }
        l9 = l9.return;
      }
      if (U === null) throw Error(s2(160));
      pv(o9, c9, a9), U = null, dv = false, (o9 = a9.alternate) !== null && (o9.return = null), a9.return = null;
    }
    if (t9.subtreeFlags & 13886) for (t9 = t9.child; t9 !== null; ) yv(t9, e9, n9), t9 = t9.sibling;
  }
  var vv = null;
  function yv(e9, t9, n9) {
    var r9 = e9.alternate, i9 = e9.flags;
    switch (e9.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (i9 & 4 && (r9 = e9.updateQueue, (r9 = r9 === null ? null : r9.events) !== null)) for (var a9 = 0; a9 < r9.length; a9++) {
          var o9 = r9[a9];
          o9.ref.impl = o9.nextImpl;
        }
        _v(t9, e9, n9), bv(e9), i9 & 4 && (h1(3, e9, e9.return), m1(3, e9), h1(5, e9, e9.return));
        break;
      case 1:
        _v(t9, e9, n9), bv(e9), i9 & 512 && (V || r9 === null || y1(r9, r9.return)), i9 & 64 && B && (e9 = e9.updateQueue) !== null && (t9 = e9.callbacks) !== null && (n9 = e9.shared.hiddenCallbacks, e9.shared.hiddenCallbacks = n9 === null ? t9 : n9.concat(t9));
        break;
      case 26:
        if (a9 = vv, _v(t9, e9, n9), bv(e9), i9 & 512 && (V || r9 === null || y1(r9, r9.return)), i9 & 4) {
          if (i9 = r9 === null ? null : r9.memoizedState, n9 = e9.memoizedState, r9 === null) {
            if (n9 === null) {
              if (e9.stateNode === null) {
                if (B) e9.stateNode = y6(e9.type, e9.memoizedProps, t9.containerInfo, e9);
                else {
                  e: {
                    t9 = e9.type, n9 = e9.memoizedProps, i9 = a9.ownerDocument || a9;
                    t: switch (t9) {
                      case `title`:
                        (!(r9 = i9.getElementsByTagName(`title`)[0]) || r9[pr] || r9[or] || r9.namespaceURI === `http://www.w3.org/2000/svg` || r9.hasAttribute(`itemprop`)) && (r9 = i9.createElement(t9), i9.head.insertBefore(r9, i9.querySelector(`head > title`))), u6(r9, t9, n9), r9[or] = e9, E(r9), t9 = r9;
                        break e;
                      case `link`:
                        if (a9 = ux(`link`, `href`, i9).get(t9 + (n9.href || ``))) {
                          for (o9 = 0; o9 < a9.length; o9++) if ((r9 = a9[o9]).getAttribute(`href`) === (n9.href == null || n9.href === `` ? null : n9.href) && r9.getAttribute(`rel`) === (n9.rel == null ? null : n9.rel) && r9.getAttribute(`title`) === (n9.title == null ? null : n9.title) && r9.getAttribute(`crossorigin`) === (n9.crossOrigin == null ? null : n9.crossOrigin)) {
                            a9.splice(o9, 1);
                            break t;
                          }
                        }
                        r9 = i9.createElement(t9), u6(r9, t9, n9), i9.head.appendChild(r9);
                        break;
                      case `meta`:
                        if (a9 = ux(`meta`, `content`, i9).get(t9 + (n9.content || ``))) {
                          for (o9 = 0; o9 < a9.length; o9++) if ((r9 = a9[o9]).getAttribute(`content`) === (n9.content == null ? null : `` + n9.content) && r9.getAttribute(`name`) === (n9.name == null ? null : n9.name) && r9.getAttribute(`property`) === (n9.property == null ? null : n9.property) && r9.getAttribute(`http-equiv`) === (n9.httpEquiv == null ? null : n9.httpEquiv) && r9.getAttribute(`charset`) === (n9.charSet == null ? null : n9.charSet)) {
                            a9.splice(o9, 1);
                            break t;
                          }
                        }
                        r9 = i9.createElement(t9), u6(r9, t9, n9), i9.head.appendChild(r9);
                        break;
                      default:
                        throw Error(s2(468, t9));
                    }
                    r9[or] = e9, E(r9), t9 = r9;
                  }
                  e9.stateNode = t9;
                }
              } else B || dx(a9, e9.type, e9.stateNode);
            } else e9.stateNode = ax(a9, n9, e9.memoizedProps);
          } else i9 === n9 ? n9 === null && e9.stateNode !== null && E1(e9, e9.memoizedProps, r9.memoizedProps) : (i9 === null ? (t9 = r9.stateNode) === null || V || t9.parentNode.removeChild(t9) : i9.count--, n9 === null ? B || dx(a9, e9.type, e9.stateNode) : ax(a9, n9, e9.memoizedProps));
        }
        break;
      case 27:
        _v(t9, e9, n9), bv(e9), i9 & 512 && (V || r9 === null || y1(r9, r9.return)), r9 !== null && i9 & 4 && E1(e9, e9.memoizedProps, r9.memoizedProps);
        break;
      case 5:
        if (a9 = w0, w0 = false, _v(t9, e9, n9), w0 = a9, bv(e9), i9 & 512 && (V || r9 === null || y1(r9, r9.return)), e9.flags & 32) {
          t9 = e9.stateNode;
          try {
            _i(t9, ``), D = true;
          } catch (t10) {
            Z(e9, e9.return, t10);
          }
        }
        i9 & 4 && e9.stateNode != null && (t9 = e9.memoizedProps, E1(e9, t9, r9 === null ? t9 : r9.memoizedProps)), i9 & 1024 && (T0 = true);
        break;
      case 6:
        if (_v(t9, e9, n9), bv(e9), i9 & 4) {
          if (e9.stateNode === null) throw Error(s2(162));
          t9 = e9.memoizedProps, n9 = e9.stateNode;
          try {
            n9.nodeValue = t9, D = true;
          } catch (t10) {
            Z(e9, e9.return, t10);
          }
        }
        break;
      case 3:
        if (D = false, lx = null, a9 = vv, vv = x8(t9.containerInfo), _v(t9, e9, n9), vv = a9, bv(e9), i9 & 4 && r9 !== null && r9.memoizedState.isDehydrated) try {
          i7(t9.containerInfo);
        } catch (t10) {
          Z(e9, e9.return, t10);
        }
        T0 && (T0 = false, xv(e9)), D = false;
        break;
      case 4:
        i9 = w0, w0 = B, r9 = ti(), a9 = vv, vv = x8(e9.stateNode.containerInfo), _v(t9, e9, n9), bv(e9), vv = a9, D && tv && (nv = true), D = r9, w0 = i9;
        break;
      case 12:
        _v(t9, e9, n9), bv(e9);
        break;
      case 31:
        _v(t9, e9, n9), bv(e9), i9 & 4 && (t9 = e9.updateQueue) !== null && (e9.updateQueue = null, gv(e9, t9));
        break;
      case 13:
        _v(t9, e9, n9), bv(e9), e9.child.flags & 8192 && e9.memoizedState !== null != (r9 !== null && r9.memoizedState !== null) && (n2 = Tt()), i9 & 4 && (t9 = e9.updateQueue) !== null && (e9.updateQueue = null, gv(e9, t9));
        break;
      case 22:
        a9 = e9.memoizedState !== null, o9 = r9 !== null && r9.memoizedState !== null;
        var c9 = B, l9 = V, u9 = w0;
        B = c9 || a9, w0 = u9 || a9, V = l9 || o9, _v(t9, e9, n9), V = l9, w0 = u9, B = c9, bv(e9), i9 & 8192 && (t9 = e9.stateNode, t9._visibility = a9 ? t9._visibility & -2 : t9._visibility | 1, !a9 || r9 === null || o9 || B || V || (t9 = o9 || V, n9 = B, r9 = V, B = a9 || B, V = t9, Tv(e9, 2), B = n9, V = r9), !a9 && w0 || sv(e9, a9)), i9 & 4 && (t9 = e9.updateQueue) !== null && (n9 = t9.retryQueue) !== null && (t9.retryQueue = null, gv(e9, n9));
        break;
      case 19:
        _v(t9, e9, n9), bv(e9), i9 & 4 && (t9 = e9.updateQueue) !== null && (e9.updateQueue = null, gv(e9, t9));
        break;
      case 30:
        i9 & 512 && (V || r9 === null || y1(r9, r9.return)), i9 = ti(), a9 = tv, o9 = (n9 & 335544064) === n9, c9 = e9.memoizedProps, tv = o9 && wc(c9.default, c9.update) !== `none`, _v(t9, e9, n9), bv(e9), o9 && r9 !== null && D && (e9.flags |= 4), tv = a9, D = i9;
        break;
      case 21:
        break;
      case 7:
        i9 & 512 && (V || r9 === null || y1(r9, r9.return)), r9 && r9.stateNode !== null && (r9.stateNode._fragmentFiber = e9);
      default:
        _v(t9, e9, n9), bv(e9);
    }
  }
  function bv(e9) {
    var t9 = e9.flags;
    if (t9 & 2) {
      try {
        for (var n9, r9 = e9.return; r9 !== null; ) {
          if (e0(r9)) {
            n9 = r9;
            break;
          }
          r9 = r9.return;
        }
        r9 = null;
        for (var i9 = e9.return; i9 !== null; ) {
          if (w1(i9)) {
            var a9 = i9.stateNode;
            r9 === null ? r9 = [a9] : r9.push(a9);
          }
          if (C1(i9)) break;
          i9 = i9.return;
        }
        var o9 = r9;
        if (n9 == null) throw Error(s2(160));
        switch (n9.tag) {
          case 27:
            var c9 = n9.stateNode;
            r0(e9, t0(e9), c9, o9);
            break;
          case 5:
            var l9 = n9.stateNode;
            n9.flags & 32 && (_i(l9, ``), n9.flags &= -33), r0(e9, t0(e9), l9, o9);
            break;
          case 3:
          case 4:
            var u9 = n9.stateNode.containerInfo;
            n0(e9, t0(e9), u9, o9);
            break;
          default:
            throw Error(s2(161));
        }
      } catch (t10) {
        Z(e9, e9.return, t10);
      }
      e9.flags &= -3;
    }
    t9 & 4096 && (e9.flags &= -4097);
  }
  function xv(e9) {
    if (e9.subtreeFlags & 1024) for (e9 = e9.child; e9 !== null; ) {
      var t9 = e9;
      xv(t9), t9.tag === 5 && t9.flags & 1024 && (t9 = t9.stateNode, o5 = true, t9.reset(), o5 = false), e9 = e9.sibling;
    }
  }
  function Sv(e9, t9) {
    if (t9.subtreeFlags & 9270) for (t9 = t9.child; t9 !== null; ) Cv(t9, e9), t9 = t9.sibling;
    else C0(t9, false);
  }
  function Cv(e9, t9) {
    var n9 = e9.alternate;
    if (n9 === null) h0(e9, false);
    else switch (e9.tag) {
      case 3:
        if (rv = ev = false, l0(), Sv(t9, e9), !ev && !nv) {
          if ((e9 = c0) !== null) for (var r9 = 0; r9 < e9.length; r9 += 3) {
            n9 = e9[r9];
            var i9 = e9[r9 + 1];
            ab(n9, e9[r9 + 2]), (n9 = n9.ownerDocument.documentElement) !== null && n9.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(` + i9 + `)` });
          }
          e9 = t9.containerInfo, (e9 = e9.nodeType === 9 ? e9.documentElement : e9.ownerDocument.documentElement) !== null && e9.style.viewTransitionName === `` && (e9.style.viewTransitionName = `none`, e9.animate({ opacity: [0, 0], pointerEvents: [`none`, `none`] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition-group(root)` }), e9.animate({ width: [0, 0], height: [0, 0] }, { duration: 0, fill: `forwards`, pseudoElement: `::view-transition` })), rv = true;
        }
        c0 = null;
        break;
      case 5:
        Sv(t9, e9);
        break;
      case 4:
        r9 = ev, ev = false, Sv(t9, e9), ev && (nv = true), ev = r9;
        break;
      case 22:
        e9.memoizedState === null && (n9.memoizedState === null ? Sv(t9, e9) : h0(e9, false));
        break;
      case 30:
        r9 = ev, i9 = l0(), ev = false, Sv(t9, e9), ev && (e9.flags |= 4);
        var a9 = e9.memoizedProps, o9 = e9.stateNode;
        t9 = Sc(a9, o9), o9 = Sc(n9.memoizedProps, o9);
        var s9 = wc(a9.default, a9.update);
        s9 === `none` ? t9 = false : (a9 = n9.memoizedState, n9.memoizedState = null, n9 = e9.child, u0 = 0, t9 = S0(e9, n9, t9, o9, s9, a9, true), u0 !== (a9 === null ? 0 : a9.length) && (e9.flags |= 32)), e9.flags & 4 && t9 ? (b2(e9, e9.memoizedProps.onUpdate), c0 = i9) : i9 !== null && (i9.push.apply(i9, c0), c0 = i9), ev = e9.flags & 32 ? true : r9;
        break;
      default:
        Sv(t9, e9);
    }
  }
  function wv(e9, t9) {
    if (t9.subtreeFlags & 8772) for (t9 = t9.child; t9 !== null; ) ov(e9, t9.alternate, t9), t9 = t9.sibling;
  }
  function Tv(e9, t9) {
    for (e9 = e9.child; e9 !== null; ) {
      var n9 = e9, r9 = t9;
      switch (n9.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          h1(4, n9, n9.return), Tv(n9, r9);
          break;
        case 1:
          y1(n9, n9.return);
          var i9 = n9.stateNode;
          typeof i9.componentWillUnmount == `function` && _1(n9, n9.return, i9), Tv(n9, r9);
          break;
        case 27:
          r9 & 2 && _8(n9.stateNode, n9.type, n9.memoizedProps);
        case 5:
          y1(n9, n9.return), n9.tag !== 5 && n9.tag !== 27 || S1(n9), Tv(n9, r9);
          break;
        case 6:
          S1(n9);
          break;
        case 26:
          y1(n9, n9.return), i9 = n9.stateNode, n9.memoizedState !== null || i9 === null || V || i9.parentNode.removeChild(i9), Tv(n9, r9);
          break;
        case 22:
          n9.memoizedState === null && Tv(n9, r9);
          break;
        case 30:
          y1(n9, n9.return), Tv(n9, r9);
          break;
        case 7:
          y1(n9, n9.return);
        default:
          Tv(n9, r9);
      }
      e9 = e9.sibling;
    }
  }
  function Ev(e9, t9, n9) {
    for (n9 = t9.subtreeFlags & 8772 ? n9 : n9 & -2, t9 = t9.child; t9 !== null; ) {
      var r9 = t9.alternate, i9 = e9, a9 = t9, o9 = a9.flags, s9 = !!(n9 & 1);
      switch (a9.tag) {
        case 0:
        case 11:
        case 15:
          Ev(i9, a9, n9), m1(4, a9);
          break;
        case 1:
          if (Ev(i9, a9, n9), r9 = a9, typeof (i9 = r9.stateNode).componentDidMount == `function`) try {
            i9.componentDidMount();
          } catch (e10) {
            Z(r9, r9.return, e10);
          }
          if (r9 = a9, (i9 = r9.updateQueue) !== null) {
            var c9 = r9.stateNode;
            try {
              var l9 = i9.shared.hiddenCallbacks;
              if (l9 !== null) for (i9.shared.hiddenCallbacks = null, i9 = 0; i9 < l9.length; i9++) wf(l9[i9], c9);
            } catch (e10) {
              Z(r9, r9.return, e10);
            }
          }
          s9 && o9 & 64 && g1(a9), v1(a9, a9.return);
          break;
        case 27:
          n9 & 2 && i0(a9);
        case 5:
          a9.tag !== 5 && a9.tag !== 27 || x1(a9), Ev(i9, a9, n9), s9 && r9 === null && o9 & 4 && T1(a9), v1(a9, a9.return);
          break;
        case 6:
          x1(a9);
          break;
        case 26:
          c9 = a9.stateNode, a9.memoizedState !== null || c9 === null || B || dx(x8(c9.ownerDocument), a9.type, c9), Ev(i9, a9, n9), s9 && r9 === null && o9 & 4 && T1(a9), v1(a9, a9.return);
          break;
        case 12:
          Ev(i9, a9, n9);
          break;
        case 31:
          Ev(i9, a9, n9), s9 && o9 & 4 && mv(i9, a9);
          break;
        case 13:
          Ev(i9, a9, n9), s9 && o9 & 4 && hv(i9, a9);
          break;
        case 22:
          a9.memoizedState === null && Ev(i9, a9, n9), v1(a9, a9.return);
          break;
        case 30:
          Ev(i9, a9, n9), v1(a9, a9.return);
          break;
        case 7:
          v1(a9, a9.return);
        default:
          Ev(i9, a9, n9);
      }
      t9 = t9.sibling;
    }
  }
  function ey(e9, t9) {
    var n9 = null;
    e9 !== null && e9.memoizedState !== null && e9.memoizedState.cachePool !== null && (n9 = e9.memoizedState.cachePool.pool), e9 = null, t9.memoizedState !== null && t9.memoizedState.cachePool !== null && (e9 = t9.memoizedState.cachePool.pool), e9 !== n9 && (e9 != null && e9.refCount++, n9 != null && cd(n9));
  }
  function ty(e9, t9) {
    e9 = null, t9.alternate !== null && (e9 = t9.alternate.memoizedState.cache), (t9 = t9.memoizedState.cache) !== e9 && (t9.refCount++, e9 != null && cd(e9));
  }
  function ny(e9, t9, n9, r9) {
    var i9 = (n9 & 335544064) === n9;
    if (t9.subtreeFlags & (i9 ? 10262 : 10256)) for (t9 = t9.child; t9 !== null; ) ry(e9, t9, n9, r9), t9 = t9.sibling;
    else i9 && x0(t9);
  }
  function ry(e9, t9, n9, r9) {
    var i9 = (n9 & 335544064) === n9;
    i9 && t9.alternate === null && t9.return !== null && t9.return.alternate !== null && b0(t9);
    var a9 = t9.flags;
    switch (t9.tag) {
      case 0:
      case 11:
      case 15:
        ny(e9, t9, n9, r9), a9 & 2048 && m1(9, t9);
        break;
      case 1:
        ny(e9, t9, n9, r9);
        break;
      case 3:
        ny(e9, t9, n9, r9), i9 && rv && (e9 = e9.containerInfo, (e9 = e9.nodeType === 9 ? e9.body : e9.nodeName === `HTML` ? e9.ownerDocument.body : e9).style.viewTransitionName === `root` && (e9.style.viewTransitionName = ``), (e9 = e9.ownerDocument.documentElement) !== null && e9.style.viewTransitionName === `none` && (e9.style.viewTransitionName = ``)), a9 & 2048 && (a9 = null, t9.alternate !== null && (a9 = t9.alternate.memoizedState.cache), (t9 = t9.memoizedState.cache) !== a9 && (t9.refCount++, a9 != null && cd(a9)));
        break;
      case 12:
        if (a9 & 2048) {
          ny(e9, t9, n9, r9), a9 = t9.stateNode;
          try {
            var o9 = t9.memoizedProps, s9 = o9.id, c9 = o9.onPostCommit;
            typeof c9 == `function` && c9(s9, t9.alternate === null ? `mount` : `update`, a9.passiveEffectDuration, -0);
          } catch (e10) {
            Z(t9, t9.return, e10);
          }
        } else ny(e9, t9, n9, r9);
        break;
      case 31:
      case 13:
        ny(e9, t9, n9, r9);
        break;
      case 23:
        break;
      case 22:
        o9 = t9.stateNode, s9 = t9.alternate, t9.memoizedState === null ? (i9 && s9 !== null && s9.memoizedState !== null && b0(t9), o9._visibility & 2 ? ny(e9, t9, n9, r9) : (o9._visibility |= 2, iy(e9, t9, n9, r9, !!(t9.subtreeFlags & 10256)))) : (i9 && s9 !== null && s9.memoizedState === null && b0(s9), o9._visibility & 2 ? ny(e9, t9, n9, r9) : ay(e9, t9)), a9 & 2048 && ey(s9, t9);
        break;
      case 24:
        ny(e9, t9, n9, r9), a9 & 2048 && ty(t9.alternate, t9);
        break;
      case 30:
        i9 && (a9 = t9.alternate) !== null && (p0(a9.child, true), p0(t9.child, true)), ny(e9, t9, n9, r9);
        break;
      default:
        ny(e9, t9, n9, r9);
    }
  }
  function iy(e9, t9, n9, r9, i9) {
    for (i9 && (i9 = !!(t9.subtreeFlags & 10256)), t9 = t9.child; t9 !== null; ) {
      var a9 = e9, o9 = t9, s9 = n9, c9 = r9, l9 = o9.flags;
      switch (o9.tag) {
        case 0:
        case 11:
        case 15:
          iy(a9, o9, s9, c9, i9), m1(8, o9);
          break;
        case 23:
          break;
        case 22:
          var u9 = o9.stateNode;
          o9.memoizedState === null ? (u9._visibility |= 2, iy(a9, o9, s9, c9, i9)) : u9._visibility & 2 ? iy(a9, o9, s9, c9, i9) : ay(a9, o9), i9 && l9 & 2048 && ey(o9.alternate, o9);
          break;
        case 24:
          iy(a9, o9, s9, c9, i9), i9 && l9 & 2048 && ty(o9.alternate, o9);
          break;
        default:
          iy(a9, o9, s9, c9, i9);
      }
      t9 = t9.sibling;
    }
  }
  function ay(e9, t9) {
    if (t9.subtreeFlags & 10256) for (t9 = t9.child; t9 !== null; ) {
      var n9 = e9, r9 = t9, i9 = r9.flags;
      switch (r9.tag) {
        case 22:
          ay(n9, r9), i9 & 2048 && ey(r9.alternate, r9);
          break;
        case 24:
          ay(n9, r9), i9 & 2048 && ty(r9.alternate, r9);
          break;
        default:
          ay(n9, r9);
      }
      t9 = t9.sibling;
    }
  }
  var oy = 8192;
  function sy(e9, t9, n9) {
    if (e9.subtreeFlags & oy) for (e9 = e9.child; e9 !== null; ) cy(e9, t9, n9), e9 = e9.sibling;
  }
  function cy(e9, t9, n9) {
    switch (e9.tag) {
      case 26:
        sy(e9, t9, n9), e9.flags & oy && (e9.memoizedState === null ? (e9 = e9.stateNode, (t9 & 335544128) === t9 && hx(n9, e9)) : gx(n9, vv, e9.memoizedState, e9.memoizedProps));
        break;
      case 5:
        sy(e9, t9, n9), e9.flags & oy && (e9 = e9.stateNode, (t9 & 335544128) === t9 && hx(n9, e9));
        break;
      case 3:
      case 4:
        var r9 = vv;
        vv = x8(e9.stateNode.containerInfo), sy(e9, t9, n9), vv = r9;
        break;
      case 22:
        e9.memoizedState === null && ((r9 = e9.alternate) !== null && r9.memoizedState !== null ? (r9 = oy, oy = 16777216, sy(e9, t9, n9), oy = r9) : sy(e9, t9, n9));
        break;
      case 30:
        if ((e9.flags & oy) !== 0 && (r9 = e9.memoizedProps.name) != null && r9 !== `auto`) {
          var i9 = e9.stateNode;
          i9.paired = null, o0 === null && (o0 = /* @__PURE__ */ new Map()), o0.set(r9, i9);
        }
        sy(e9, t9, n9);
        break;
      default:
        sy(e9, t9, n9);
    }
  }
  function ly(e9) {
    var t9 = e9.alternate;
    if (t9 !== null && (e9 = t9.child) !== null) {
      t9.child = null;
      do
        t9 = e9.sibling, e9.sibling = null, e9 = t9;
      while (e9 !== null);
    }
  }
  function uy(e9) {
    var t9 = e9.deletions;
    if (e9.flags & 16) {
      if (t9 !== null) for (var n9 = 0; n9 < t9.length; n9++) {
        var r9 = t9[n9];
        H = r9, py(r9, e9);
      }
      ly(e9);
    }
    if (e9.subtreeFlags & 10256) for (e9 = e9.child; e9 !== null; ) dy(e9), e9 = e9.sibling;
  }
  function dy(e9) {
    switch (e9.tag) {
      case 0:
      case 11:
      case 15:
        uy(e9), e9.flags & 2048 && h1(9, e9, e9.return);
        break;
      case 3:
      case 12:
        uy(e9);
        break;
      case 22:
        var t9 = e9.stateNode;
        e9.memoizedState !== null && t9._visibility & 2 && (e9.return === null || e9.return.tag !== 13) ? (t9._visibility &= -3, fy(e9)) : uy(e9);
        break;
      default:
        uy(e9);
    }
  }
  function fy(e9) {
    var t9 = e9.deletions;
    if (e9.flags & 16) {
      if (t9 !== null) for (var n9 = 0; n9 < t9.length; n9++) {
        var r9 = t9[n9];
        H = r9, py(r9, e9);
      }
      ly(e9);
    }
    for (e9 = e9.child; e9 !== null; ) {
      switch ((t9 = e9).tag) {
        case 0:
        case 11:
        case 15:
          h1(8, t9, t9.return), fy(t9);
          break;
        case 22:
          (n9 = t9.stateNode)._visibility & 2 && (n9._visibility &= -3, fy(t9));
          break;
        default:
          fy(t9);
      }
      e9 = e9.sibling;
    }
  }
  function py(e9, t9) {
    for (; H !== null; ) {
      var n9 = H;
      switch (n9.tag) {
        case 0:
        case 11:
        case 15:
          h1(8, n9, t9);
          break;
        case 23:
        case 22:
          if (n9.memoizedState !== null && n9.memoizedState.cachePool !== null) {
            var r9 = n9.memoizedState.cachePool.pool;
            r9 != null && r9.refCount++;
          }
          break;
        case 24:
          cd(n9.memoizedState.cache);
      }
      if ((r9 = n9.child) !== null) r9.return = n9, H = r9;
      else for (n9 = e9; H !== null; ) {
        r9 = H;
        var i9 = r9.sibling, a9 = r9.return;
        if (uv(r9), r9 === n9) {
          H = null;
          break;
        }
        if (i9 !== null) {
          i9.return = a9, H = i9;
          break;
        }
        H = a9;
      }
    }
  }
  var my = { getCacheForType: function(e9) {
    var t9 = td(j), n9 = t9.data.get(e9);
    return n9 === void 0 && (n9 = e9(), t9.data.set(e9, n9)), n9;
  }, cacheSignal: function() {
    return td(j).controller.signal;
  } }, hy = typeof WeakMap == `function` ? WeakMap : Map, W = 0, G = null, K = null, q = 0, J = 0, gy = null, _y = false, vy = false, yy = false, by = 0, Y = 0, xy = 0, Sy = 0, Cy = 0, wy = 0, Ty = 0, Ey = null, e22 = null, t22 = false, n2 = 0, r2 = 0, i22 = 1 / 0, a2 = null, o22 = null, X = 0, s22 = null, c22 = null, l22 = 0, u22 = 0, d22 = null, f2 = null, p2 = null, m2 = null, h2 = null, g2 = 0, _2 = null;
  function v2() {
    return W & 2 && q !== 0 ? q & -q : S.T === null ? rr() : g3();
  }
  function y2() {
    if (wy === 0) {
      if (!(q & 536870912) || A) {
        var e9 = hn;
        !((hn <<= 1) & 3932160) && (hn = 262144), wy = e9;
      } else wy = 536870912;
    }
    return (e9 = ip.current) !== null && (e9.flags |= 32), wy;
  }
  function b2(e9, t9) {
    if (t9 != null) {
      var n9 = e9.stateNode, r9 = n9.ref;
      r9 === null && (r9 = n9.ref = fb(Sc(e9.memoizedProps, n9))), m2 === null && (m2 = []), m2.push(t9.bind(null, r9));
    }
  }
  function x2(e9, t9, n9) {
    (e9 === G && (J === 2 || J === 9) || e9.cancelPendingCommit !== null) && (t4(e9, 0), T2(e9, q, wy, false)), wn(e9, n9), W & 2 && e9 === G || (e9 === G && (!(W & 2) && (Sy |= n9), Y === 4 && T2(e9, q, wy, false)), l3(e9));
  }
  function S2(e9, t9, n9) {
    if (W & 6) throw Error(s2(327));
    var r9 = !n9 && !(t9 & 127) && (t9 & e9.expiredLanes) === 0 || yn(e9, t9), i9 = r9 ? (function(e10, t10) {
      var n10 = W;
      W |= 2;
      var r10 = i4(), i10 = a4();
      G !== e10 || q !== t10 ? (a2 = null, i22 = Tt() + 500, t4(e10, t10)) : vy = yn(e10, t10);
      e: do
        try {
          if (J !== 0 && K !== null) {
            t10 = K;
            var a10 = gy;
            t: switch (J) {
              case 1:
                J = 0, gy = null, f4(e10, t10, a10, 1);
                break;
              case 2:
              case 9:
                if (Ed(a10)) {
                  J = 0, gy = null, d4(t10);
                  break;
                }
                t10 = function() {
                  J !== 2 && J !== 9 || G !== e10 || (J = 7), l3(e10);
                }, a10.then(t10, t10);
                break e;
              case 3:
                J = 7;
                break e;
              case 4:
                J = 5;
                break e;
              case 7:
                Ed(a10) ? (J = 0, gy = null, d4(t10)) : (J = 0, gy = null, f4(e10, t10, a10, 7));
                break;
              case 5:
                var o10 = null;
                switch (K.tag) {
                  case 26:
                    o10 = K.memoizedState;
                  case 5:
                  case 27:
                    var c10 = K;
                    if (o10 ? px(o10) : c10.stateNode.complete) {
                      J = 0, gy = null;
                      var l10 = c10.sibling;
                      if (l10 !== null) K = l10;
                      else {
                        var u9 = c10.return;
                        u9 === null ? K = null : (K = u9, p4(u9));
                      }
                      break t;
                    }
                }
                J = 0, gy = null, f4(e10, t10, a10, 5);
                break;
              case 6:
                J = 0, gy = null, f4(e10, t10, a10, 6);
                break;
              case 8:
                e4(), Y = 6;
                break e;
              default:
                throw Error(s2(462));
            }
          }
          l4();
          break;
        } catch (t11) {
          n4(e10, t11);
        }
      while (1);
      return bu = yu = null, S.H = r10, S.A = i10, W = n10, K === null ? (G = null, q = 0, nl(), Y) : 0;
    })(e9, t9) : s4(e9, t9, true), a9 = r9;
    do {
      if (i9 === 0) {
        vy && !r9 && T2(e9, t9, 0, false);
        break;
      }
      if (n9 = e9.current.alternate, a9 && !w2(n9)) i9 = s4(e9, t9, false), a9 = false;
      else {
        if (i9 === 2) {
          if (a9 = t9, e9.errorRecoveryDisabledLanes & a9) var o9 = 0;
          else o9 = e9.pendingLanes & -536870913, o9 = o9 === 0 ? o9 & 536870912 ? 536870912 : 0 : o9;
          if (o9 !== 0) {
            t9 = o9;
            e: {
              var c9 = e9;
              i9 = Ey;
              var l9 = c9.current.memoizedState.isDehydrated;
              if (l9 && (t4(c9, o9).flags |= 256), (o9 = s4(c9, o9, false)) !== 2 && o9 !== 6) {
                if (yy && !l9) {
                  c9.errorRecoveryDisabledLanes |= a9, Sy |= a9, i9 = 4;
                  break e;
                }
                a9 = e22, e22 = i9, a9 !== null && (e22 === null ? e22 = a9 : e22.push.apply(e22, a9));
              }
              i9 = o9;
            }
            if (a9 = false, i9 !== 2) continue;
          }
        }
        if (i9 === 1) {
          t4(e9, 0), T2(e9, t9, 0, true);
          break;
        }
        e: {
          switch (r9 = e9, a9 = i9) {
            case 0:
            case 1:
              throw Error(s2(345));
            case 4:
              if ((t9 & 4194048) !== t9 && (t9 & 62914560) !== t9) break;
            case 6:
              T2(r9, t9, wy, !_y);
              break e;
            case 2:
              e22 = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(s2(329));
          }
          if ((t9 & 62914560) === t9 && (i9 = n2 + 300 - Tt(), 10 < i9)) {
            if (T2(r9, t9, wy, !_y), vn(r9, 0, true) !== 0) break e;
            l22 = t9, r9.timeoutHandle = S6(C2.bind(null, r9, n9, e22, a2, t22, t9, wy, Sy, Ty, _y, a9, `Throttled`, -0, 0), i9);
            break e;
          }
          C2(r9, n9, e22, a2, t22, t9, wy, Sy, Ty, _y, a9, null, -0, 0);
        }
        break;
      }
    } while (1);
    l3(e9);
  }
  function C2(e9, t9, n9, r9, i9, a9, o9, s9, c9, l9, u9, d7, f7, p7) {
    e9.timeoutHandle = -1;
    var m7 = t9.subtreeFlags, h7 = (a9 & 335544064) === a9;
    d7 = null, (h7 || m7 & 8192 || (m7 & 16785408) == 16785408) && (d7 = { stylesheets: null, count: 0, imgCount: 0, imgBytes: 0, suspenseyImages: [], waitingForImages: true, waitingForViewTransition: false, unsuspend: Ti }, o0 = null, cy(t9, a9, d7), h7 && (m7 = d7, h7 = e9.containerInfo, (h7 = (h7.nodeType === 9 ? h7 : h7.ownerDocument).__reactViewTransition) != null && (m7.count++, m7.waitingForViewTransition = true, m7 = yx.bind(m7), h7.finished.then(m7, m7))), m7 = (a9 & 62914560) === a9 ? n2 - Tt() : (a9 & 4194048) === a9 ? r2 - Tt() : 0, (m7 = (function(e10, t10) {
      return e10.stylesheets && e10.count === 0 && Sx(e10, e10.stylesheets), 0 < e10.count || 0 < e10.imgCount ? function(n10) {
        var r10 = setTimeout(function() {
          if (e10.stylesheets && Sx(e10, e10.stylesheets), e10.unsuspend) {
            var t11 = e10.unsuspend;
            e10.unsuspend = null, t11();
          }
        }, 6e4 + t10);
        0 < e10.imgBytes && _x === 0 && (_x = 62500 * (function() {
          if (typeof performance.getEntriesByType == `function`) {
            for (var e11 = 0, t11 = 0, n11 = performance.getEntriesByType(`resource`), r11 = 0; r11 < n11.length; r11++) {
              var i11 = n11[r11], a10 = i11.transferSize, o10 = i11.initiatorType, s10 = i11.duration;
              if (a10 && s10 && p6(o10)) {
                for (o10 = 0, s10 = i11.responseEnd, r11 += 1; r11 < n11.length; r11++) {
                  var c10 = n11[r11], l10 = c10.startTime;
                  if (l10 > s10) break;
                  var u10 = c10.transferSize, d9 = c10.initiatorType;
                  u10 && p6(d9) && (c10 = c10.responseEnd, o10 += u10 * (c10 < s10 ? 1 : (s10 - l10) / (c10 - l10)));
                }
                if (--r11, t11 += 8 * (a10 + o10) / (i11.duration / 1e3), e11++, 10 < e11) break;
              }
            }
            if (0 < e11) return t11 / e11 / 1e6;
          }
          return navigator.connection && typeof (e11 = navigator.connection.downlink) == `number` ? e11 : 5;
        })());
        var i10 = setTimeout(function() {
          if (e10.waitingForImages = false, e10.count === 0 && (e10.stylesheets && Sx(e10, e10.stylesheets), e10.unsuspend)) {
            var t11 = e10.unsuspend;
            e10.unsuspend = null, t11();
          }
        }, (e10.imgBytes > _x ? 50 : 800) + t10);
        return e10.unsuspend = n10, function() {
          e10.unsuspend = null, clearTimeout(r10), clearTimeout(i10);
        };
      } : null;
    })(d7, m7)) !== null) ? (l22 = a9, e9.cancelPendingCommit = m7(h4.bind(null, e9, t9, a9, n9, r9, i9, o9, s9, c9, l9, u9, d7, null, f7, p7)), T2(e9, a9, o9, !l9)) : h4(e9, t9, a9, n9, r9, i9, o9, s9, c9, l9, u9, d7);
  }
  function w2(e9) {
    for (var t9 = e9; ; ) {
      var n9 = t9.tag;
      if ((n9 === 0 || n9 === 11 || n9 === 15) && t9.flags & 16384 && (n9 = t9.updateQueue) !== null && (n9 = n9.stores) !== null) for (var r9 = 0; r9 < n9.length; r9++) {
        var i9 = n9[r9], a9 = i9.getSnapshot;
        i9 = i9.value;
        try {
          if (!ys(a9(), i9)) return false;
        } catch {
          return false;
        }
      }
      if (n9 = t9.child, t9.subtreeFlags & 16384 && n9 !== null) n9.return = t9, t9 = n9;
      else {
        if (t9 === e9) break;
        for (; t9.sibling === null; ) {
          if (t9.return === null || t9.return === e9) return true;
          t9 = t9.return;
        }
        t9.sibling.return = t9.return, t9 = t9.sibling;
      }
    }
    return true;
  }
  function T2(e9, t9, n9, r9) {
    t9 = bn(e9, t9), t9 &= ~Cy, t9 &= ~Sy, e9.suspendedLanes |= t9, e9.pingedLanes &= ~t9, r9 && (e9.warmLanes |= t9), r9 = e9.expirationTimes;
    for (var i9 = t9; 0 < i9; ) {
      var a9 = 31 - dn(i9), o9 = 1 << a9;
      r9[a9] = -1, i9 &= ~o9;
    }
    n9 !== 0 && Tn(e9, n9, t9);
  }
  function E2() {
    return W & 6 ? true : (u3(0, false), false);
  }
  function e4() {
    if (K !== null) {
      if (J === 0) var e9 = K.return;
      else e9 = K, bu = yu = null, rm(e9), of = null, sf = 0, e9 = K;
      for (; e9 !== null; ) p1(e9.alternate, e9), e9 = e9.return;
      K = null;
    }
  }
  function t4(e9, t9) {
    var n9 = e9.timeoutHandle;
    return n9 !== -1 && (e9.timeoutHandle = -1, C6(n9)), (n9 = e9.cancelPendingCommit) !== null && (e9.cancelPendingCommit = null, n9()), l22 = 0, e4(), G = e9, K = n9 = fl(e9.current, null), q = t9, J = 0, gy = null, _y = false, vy = yn(e9, t9), yy = false, Ty = wy = Cy = Sy = xy = Y = 0, e22 = Ey = null, t22 = false, by = bn(e9, t9), nl(), n9;
  }
  function n4(e9, t9) {
    M = null, S.H = dg, t9 === Sd || t9 === wd ? (t9 = rf(), J = 3) : t9 === Cd ? (t9 = rf(), J = 4) : J = t9 === n_ ? 8 : typeof t9 == `object` && t9 && typeof t9.then == `function` ? 6 : 1, gy = t9, K === null && (Y = 1, Cg(e9, bl(t9, e9.current)));
  }
  function r4() {
    var e9 = ip.current;
    return e9 === null ? true : (q & 4194048) === q ? ap === null : (q & 62914560) === q || q & 536870912 ? e9 === ap : false;
  }
  function i4() {
    var e9 = S.H;
    return S.H = dg, e9 === null ? dg : e9;
  }
  function a4() {
    var e9 = S.A;
    return S.A = my, e9;
  }
  function o4() {
    Y = 4, _y || (q & 4194048) !== q && ip.current !== null || (vy = true), !(xy & 134217727) && !(Sy & 134217727) || G === null || T2(G, q, wy, false);
  }
  function s4(e9, t9, n9) {
    var r9 = W;
    W |= 2;
    var i9 = i4(), a9 = a4();
    (G !== e9 || q !== t9) && (a2 = null, t4(e9, t9)), t9 = false;
    var o9 = Y;
    e: do
      try {
        if (J !== 0 && K !== null) {
          var s9 = K, c9 = gy;
          switch (J) {
            case 8:
              e4(), o9 = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              ip.current === null && (t9 = true);
              var l9 = J;
              if (J = 0, gy = null, f4(e9, s9, c9, l9), n9 && vy) {
                o9 = 0;
                break e;
              }
              break;
            default:
              l9 = J, J = 0, gy = null, f4(e9, s9, c9, l9);
          }
        }
        c4(), o9 = Y;
        break;
      } catch (t10) {
        n4(e9, t10);
      }
    while (1);
    return t9 && e9.shellSuspendCounter++, bu = yu = null, W = r9, S.H = i9, S.A = a9, K === null && (G = null, q = 0, nl()), o9;
  }
  function c4() {
    for (; K !== null; ) u4(K);
  }
  function l4() {
    for (; K !== null && !Ct(); ) u4(K);
  }
  function u4(e9) {
    var t9 = a1(e9.alternate, e9, by);
    e9.memoizedProps = e9.pendingProps, t9 === null ? p4(e9) : K = t9;
  }
  function d4(e9) {
    var t9 = e9, n9 = t9.alternate;
    switch (t9.tag) {
      case 15:
      case 0:
        t9 = m_(n9, t9, t9.pendingProps, t9.type, void 0, q);
        break;
      case 11:
        t9 = m_(n9, t9, t9.pendingProps, t9.type.render, t9.ref, q);
        break;
      case 5:
        rm(t9);
        var r9 = t9;
        r9 === O && (A ? (pu(r9), r9.tag === 5 && r9.stateNode != null && (k = r9.stateNode)) : (pu(r9), A = true));
      default:
        p1(n9, t9), t9 = K = pl(t9, by), t9 = a1(n9, t9, by);
    }
    e9.memoizedProps = e9.pendingProps, t9 === null ? p4(e9) : K = t9;
  }
  function f4(e9, t9, n9, r9) {
    bu = yu = null, rm(t9), of = null, sf = 0;
    var i9 = t9.return;
    try {
      if (t_(e9, i9, t9, n9, q)) {
        Y = 1, Cg(e9, bl(n9, e9.current)), K = null;
        return;
      }
    } catch (t10) {
      if (i9 !== null) throw K = i9, t10;
      Y = 1, Cg(e9, bl(n9, e9.current)), K = null;
      return;
    }
    t9.flags & 32768 ? (A || r9 === 1 ? e9 = true : vy || q & 536870912 ? e9 = false : (_y = e9 = true, (r9 === 2 || r9 === 9 || r9 === 3 || r9 === 6) && (r9 = ip.current) !== null && r9.tag === 13 && (r9.flags |= 16384)), m4(t9, e9)) : p4(t9);
  }
  function p4(e9) {
    var t9 = e9;
    do {
      if (t9.flags & 32768) {
        m4(t9, _y);
        return;
      }
      e9 = t9.return;
      var n9 = d1(t9.alternate, t9, by);
      if (n9 !== null) {
        K = n9;
        return;
      }
      if ((t9 = t9.sibling) !== null) {
        K = t9;
        return;
      }
      K = t9 = e9;
    } while (t9 !== null);
    Y === 0 && (Y = 5);
  }
  function m4(e9, t9) {
    do {
      var n9 = f1(e9.alternate, e9);
      if (n9 !== null) {
        n9.flags &= 32767, K = n9;
        return;
      }
      if ((n9 = e9.return) !== null && (n9.flags |= 32768, n9.subtreeFlags = 0, n9.deletions = null), !t9 && (e9 = e9.sibling) !== null) {
        K = e9;
        return;
      }
      K = e9 = n9;
    } while (e9 !== null);
    Y = 6, K = null;
  }
  function h4(e9, t9, n9, r9, i9, a9, o9, c9, l9, u9, d7, f7) {
    e9.cancelPendingCommit = null;
    do
      S4();
    while (X !== 0);
    if (W & 6) throw Error(s2(327));
    if (t9 !== null) {
      if (t9 === e9.current) throw Error(s2(177));
      e9 === G && (K = G = null, q = 0), c22 = t9, s22 = e9, l22 = n9, d22 = i9, f2 = r9, (function(e10, t10, n10, r10, i10, a10, o10) {
        var s9 = t10.lanes | t10.childLanes;
        if (u22 = s9, s9 |= tl, (function(e11, t11, n11, r11, i11, a11) {
          var o11 = e11.pendingLanes;
          e11.pendingLanes = n11, e11.suspendedLanes = 0, e11.pingedLanes = 0, e11.warmLanes = 0, e11.expiredLanes &= n11, e11.entangledLanes &= n11, e11.errorRecoveryDisabledLanes &= n11, e11.shellSuspendCounter = 0;
          var s10 = e11.entanglements, c10 = e11.expirationTimes, l10 = e11.hiddenUpdates;
          for (n11 = o11 & ~n11; 0 < n11; ) {
            var u10 = 31 - dn(n11), d9 = 1 << u10;
            s10[u10] = 0, c10[u10] = -1;
            var f9 = l10[u10];
            if (f9 !== null) for (l10[u10] = null, u10 = 0; u10 < f9.length; u10++) {
              var p7 = f9[u10];
              p7 !== null && (p7.lane &= -536870913);
            }
            n11 &= ~d9;
          }
          r11 !== 0 && Tn(e11, r11, 0), a11 !== 0 && i11 === 0 && e11.tag !== 0 && (e11.suspendedLanes |= a11 & ~(o11 & ~t11));
        })(e10, n10, s9, r10, i10, a10), m2 = null, (n10 & 335544064) === n10 ? (h2 = (function(e11) {
          var t11 = e11.transitionTypes;
          return e11.transitionTypes = null, t11;
        })(e10), r10 = 10262) : (h2 = null, r10 = 10256), (t10.subtreeFlags & r10) !== 0 || (t10.flags & r10) !== 0 ? (e10.callbackNode = null, e10.callbackPriority = 0, (function(e11, t11) {
          return xt(e11, t11);
        })(nn, function() {
          return C4(), null;
        })) : (e10.callbackNode = null, e10.callbackPriority = 0), a0 = false, r10 = !!(t10.flags & 13878), t10.subtreeFlags & 13878 || r10) {
          r10 = S.T, S.T = null, i10 = C.p, C.p = 2, a10 = W, W |= 4;
          try {
            iv(e10, t10, n10);
          } finally {
            W = a10, C.p = i10, S.T = r10;
          }
        }
        X = 1, a0 ? p2 = (function(e11, t11, n11, r11, i11, a11, o11, s10, c10) {
          var l10 = t11.nodeType === 9 ? t11 : t11.ownerDocument;
          try {
            var u10 = l10.startViewTransition({ update: function() {
              var t12 = l10.defaultView, n12 = t12.navigation && t12.navigation.transition, o12 = l10.fonts.status;
              r11();
              var s11 = [];
              if (o12 === `loaded` && (lb(l10), l10.fonts.status === `loading` && s11.push(l10.fonts.ready)), o12 = s11.length, e11 !== null) for (var c11 = e11.suspenseyImages, u11 = 0, d10 = 0; d10 < c11.length; d10++) {
                var f9 = c11[d10];
                if (!f9.complete) {
                  var p7 = f9.getBoundingClientRect();
                  if (0 < p7.bottom && 0 < p7.right && p7.top < t12.innerHeight && p7.left < t12.innerWidth) {
                    if ((u11 += mx(f9)) > _x) {
                      s11.length = o12;
                      break;
                    }
                    f9 = new Promise(ub.bind(f9)), s11.push(f9);
                  }
                }
              }
              if (0 < s11.length) return t12 = Promise.race([Promise.all(s11), new Promise(function(e12) {
                return setTimeout(e12, 500);
              })]).then(i11, i11), (n12 ? Promise.allSettled([n12.finished, t12]) : t12).then(a11, a11);
              if (i11(), n12) return n12.finished.then(a11, a11);
              a11();
            }, types: n11 });
            l10.__reactViewTransition = u10;
            var d9 = [];
            return u10.ready.then(function() {
              for (var e12 = l10.documentElement.getAnimations({ subtree: true }), t12 = 0; t12 < e12.length; t12++) {
                var n12 = e12[t12], r12 = n12.effect, i12 = r12.pseudoElement;
                if (i12 != null && i12.startsWith(`::view-transition`)) {
                  d9.push(n12), n12 = r12.getKeyframes();
                  for (var a12 = i12 = void 0, s11 = true, c11 = 0; c11 < n12.length; c11++) {
                    var u11 = n12[c11], f9 = u11.width;
                    if (i12 === void 0) i12 = f9;
                    else if (i12 !== f9) {
                      s11 = false;
                      break;
                    }
                    if (f9 = u11.height, a12 === void 0) a12 = f9;
                    else if (a12 !== f9) {
                      s11 = false;
                      break;
                    }
                    delete u11.width, delete u11.height, u11.transform === `none` && delete u11.transform;
                  }
                  s11 && i12 !== void 0 && a12 !== void 0 && (r12.setKeyframes(n12), (s11 = getComputedStyle(r12.target, r12.pseudoElement)).width !== i12 || s11.height !== a12) && (s11 = n12[0], s11.width = i12, s11.height = a12, s11 = n12[n12.length - 1], s11.width = i12, s11.height = a12, r12.setKeyframes(n12));
                }
              }
              o11();
            }, function(e12) {
              l10.__reactViewTransition === u10 && (l10.__reactViewTransition = null);
              try {
                if (typeof e12 == `object` && e12) switch (e12.name) {
                  case `InvalidStateError`:
                    (e12.message === `View transition was skipped because document visibility state is hidden.` || e12.message === `Skipping view transition because document visibility state has become hidden.` || e12.message === `Skipping view transition because viewport size changed.` || e12.message === `Transition was aborted because of invalid state`) && (e12 = null);
                }
                e12 !== null && c10(e12);
              } finally {
                r11(), i11(), o11();
              }
            }), u10.finished.finally(function() {
              for (var e12 = 0; e12 < d9.length; e12++) d9[e12].cancel();
              l10.__reactViewTransition === u10 && (l10.__reactViewTransition = null), s10();
            }), u10;
          } catch {
            return r11(), i11(), o11(), null;
          }
        })(o10, e10.containerInfo, h2, v4, y4, _4, b4, C4, g4, null, null) : (v4(), y4(), b4());
      })(e9, t9, n9, o9, c9, l9, f7);
    }
  }
  function g4(e9) {
    X !== 0 && (0, s22.onRecoverableError)(e9, { componentStack: null });
  }
  function _4() {
    X === 3 && (X = 0, Cv(c22, s22), X = 4);
  }
  function v4() {
    if (X === 1) {
      X = 0;
      var e9 = s22, t9 = c22, n9 = l22, r9 = !!(t9.flags & 13878);
      if (t9.subtreeFlags & 13878 || r9) {
        r9 = S.T, S.T = null;
        var i9 = C.p;
        C.p = 2;
        var a9 = W;
        W |= 4;
        try {
          tv = nv = false, yv(t9, e9, n9), n9 = h6;
          var o9 = Ts(e9.containerInfo), s9 = n9.focusedElem, c9 = n9.selectionRange;
          if (o9 !== s9 && s9 && s9.ownerDocument && ws(s9.ownerDocument.documentElement, s9)) {
            if (c9 !== null && Es(s9)) {
              var l9 = c9.start, u9 = c9.end;
              if (u9 === void 0 && (u9 = l9), `selectionStart` in s9) s9.selectionStart = l9, s9.selectionEnd = Math.min(u9, s9.value.length);
              else {
                var d7 = s9.ownerDocument || document, f7 = d7 && d7.defaultView || window;
                if (f7.getSelection) {
                  var p7 = f7.getSelection(), m7 = s9.textContent.length, h7 = Math.min(c9.start, m7), g7 = c9.end === void 0 ? h7 : Math.min(c9.end, m7);
                  !p7.extend && h7 > g7 && (o9 = g7, g7 = h7, h7 = o9);
                  var _7 = Cs(s9, h7), v7 = Cs(s9, g7);
                  if (_7 && v7 && (p7.rangeCount !== 1 || p7.anchorNode !== _7.node || p7.anchorOffset !== _7.offset || p7.focusNode !== v7.node || p7.focusOffset !== v7.offset)) {
                    var y7 = d7.createRange();
                    y7.setStart(_7.node, _7.offset), p7.removeAllRanges(), h7 > g7 ? (p7.addRange(y7), p7.extend(v7.node, v7.offset)) : (y7.setEnd(v7.node, v7.offset), p7.addRange(y7));
                  }
                }
              }
            }
            for (d7 = [], p7 = s9; p7 = p7.parentNode; ) p7.nodeType === 1 && d7.push({ element: p7, left: p7.scrollLeft, top: p7.scrollTop });
            for (typeof s9.focus == `function` && s9.focus(), s9 = 0; s9 < d7.length; s9++) {
              var b7 = d7[s9];
              b7.element.scrollLeft = b7.left, b7.element.scrollTop = b7.top;
            }
          }
          o5 = !!m6, h6 = m6 = null;
        } finally {
          W = a9, C.p = i9, S.T = r9;
        }
      }
      e9.current = t9, X = 2;
    }
  }
  function y4() {
    if (X === 2) {
      X = 0;
      var e9 = s22, t9 = c22, n9 = !!(t9.flags & 8772);
      if (t9.subtreeFlags & 8772 || n9) {
        n9 = S.T, S.T = null;
        var r9 = C.p;
        C.p = 2;
        var i9 = W;
        W |= 4;
        try {
          ov(e9, t9.alternate, t9);
        } finally {
          W = i9, C.p = r9, S.T = n9;
        }
      }
      X = 3;
    }
  }
  function b4() {
    if (X === 4 || X === 3) {
      X = 0;
      var e9 = p2;
      p2 = null, wt();
      var t9 = s22, n9 = c22, r9 = l22, i9 = f2, a9 = (r9 & 335544064) === r9 ? 10262 : 10256;
      if ((n9.subtreeFlags & a9) !== 0 || (n9.flags & a9) !== 0 ? X = 5 : (X = 0, c22 = s22 = null, x4(t9, t9.pendingLanes)), (a9 = t9.pendingLanes) === 0 && (o22 = null), nr(r9), n9 = n9.stateNode, ln && typeof ln.onCommitFiberRoot == `function`) try {
        ln.onCommitFiberRoot(cn, n9, void 0, (n9.current.flags & 128) == 128);
      } catch {
      }
      if (i9 !== null) {
        n9 = S.T, a9 = C.p, C.p = 2, S.T = null;
        try {
          for (var o9 = t9.onRecoverableError, s9 = 0; s9 < i9.length; s9++) {
            var c9 = i9[s9];
            o9(c9.value, { componentStack: c9.stack });
          }
        } finally {
          S.T = n9, C.p = a9;
        }
      }
      if (i9 = m2, o9 = h2, h2 = null, i9 !== null && (m2 = null, o9 === null && (o9 = []), e9 !== null)) for (c9 = 0; c9 < i9.length; c9++) (n9 = (0, i9[c9])(o9)) !== void 0 && e9.finished.finally(n9);
      l22 & 3 && S4(), l3(t9), a9 = t9.pendingLanes, r9 & 261930 && a9 & 42 ? t9 === _2 ? g2++ : (g2 = 0, _2 = t9) : (g2 = 0, _2 = null), u3(0, false);
    }
  }
  function x4(e9, t9) {
    (e9.pooledCacheLanes &= t9) === 0 && (t9 = e9.pooledCache) != null && (e9.pooledCache = null, cd(t9));
  }
  function S4() {
    return p2 !== null && (p2.skipTransition(), p2 = null), v4(), y4(), b4(), C4();
  }
  function C4() {
    if (X !== 5) return false;
    var e9 = s22, t9 = u22;
    u22 = 0;
    var n9 = nr(l22), r9 = S.T, i9 = C.p;
    try {
      C.p = 32 > n9 ? 32 : n9, S.T = null, n9 = d22, d22 = null;
      var a9 = s22, o9 = l22;
      if (X = 0, c22 = s22 = null, l22 = 0, W & 6) throw Error(s2(331));
      var c9 = W;
      if (W |= 4, dy(a9.current), ry(a9, a9.current, o9, n9), W = c9, u3(0, false), ln && typeof ln.onPostCommitFiberRoot == `function`) try {
        ln.onPostCommitFiberRoot(cn, a9);
      } catch {
      }
      return true;
    } finally {
      C.p = i9, S.T = r9, x4(e9, t9);
    }
  }
  function w4(e9, t9, n9) {
    t9 = bl(n9, t9), t9 = Tg(e9.stateNode, t9, 2), (e9 = vf(e9, t9, 2)) !== null && (wn(e9, 2), l3(e9));
  }
  function Z(e9, t9, n9) {
    if (e9.tag === 3) w4(e9, e9, n9);
    else for (; t9 !== null; ) {
      if (t9.tag === 3) {
        w4(t9, e9, n9);
        break;
      }
      if (t9.tag === 1) {
        var r9 = t9.stateNode;
        if (typeof t9.type.getDerivedStateFromError == `function` || typeof r9.componentDidCatch == `function` && (o22 === null || !o22.has(r9))) {
          e9 = bl(n9, e9), n9 = Eg(2), (r9 = vf(t9, n9, 2)) !== null && (e_(n9, r9, t9, e9), wn(r9, 2), l3(r9));
          break;
        }
      }
      t9 = t9.return;
    }
  }
  function T4(e9, t9, n9) {
    var r9 = e9.pingCache;
    if (r9 === null) {
      r9 = e9.pingCache = new hy();
      var i9 = /* @__PURE__ */ new Set();
      r9.set(t9, i9);
    } else (i9 = r9.get(t9)) === void 0 && (i9 = /* @__PURE__ */ new Set(), r9.set(t9, i9));
    i9.has(n9) || (yy = true, i9.add(n9), e9 = E4.bind(null, e9, t9, n9), t9.then(e9, e9));
  }
  function E4(e9, t9, n9) {
    var r9 = e9.pingCache;
    r9 !== null && r9.delete(t9), e9.pingedLanes |= e9.suspendedLanes & n9, e9.warmLanes &= ~n9, G === e9 && (q & n9) === n9 && (Y === 4 || Y === 3 && (q & 62914560) === q && 300 > Tt() - n2 ? W & 2 ? Cy |= n9 : t4(e9, 0) : Cy |= n9, Ty === q && (Ty = 0)), l3(e9);
  }
  function e3(e9, t9) {
    t9 === 0 && (t9 = Sn()), (e9 = al(e9, t9)) !== null && (wn(e9, t9), l3(e9));
  }
  function t3(e9) {
    var t9 = e9.memoizedState, n9 = 0;
    t9 !== null && (n9 = t9.retryLane), e3(e9, n9);
  }
  function n3(e9, t9) {
    var n9 = 0;
    switch (e9.tag) {
      case 31:
      case 13:
        var r9 = e9.stateNode, i9 = e9.memoizedState;
        i9 !== null && (n9 = i9.retryLane);
        break;
      case 19:
        r9 = e9.stateNode;
        break;
      case 22:
        r9 = e9.stateNode._retryCache;
        break;
      default:
        throw Error(s2(314));
    }
    r9 !== null && r9.delete(t9), e3(e9, n9);
  }
  var r3 = null, i3 = null, a3 = false, o3 = false, s3 = false, c3 = 0;
  function l3(e9) {
    e9 !== i3 && e9.next === null && (i3 === null ? r3 = i3 = e9 : i3 = i3.next = e9), o3 = true, a3 || (a3 = true, E6(function() {
      W & 6 ? xt(en, d3) : f3();
    }));
  }
  function u3(e9, t9) {
    if (!s3 && o3) {
      s3 = true;
      do
        for (var n9 = false, r9 = r3; r9 !== null; ) {
          if (!t9) {
            if (e9 !== 0) {
              var i9 = r9.pendingLanes;
              if (i9 === 0) var a9 = 0;
              else {
                var o9 = r9.suspendedLanes, s9 = r9.pingedLanes;
                a9 = (1 << 31 - dn(42 | e9) + 1) - 1, a9 &= i9 & ~(o9 & ~s9), a9 = a9 & 201326741 ? a9 & 201326741 | 1 : a9 ? a9 | 2 : 0;
              }
              a9 !== 0 && (n9 = true, h3(r9, a9));
            } else a9 = q, !((a9 = vn(r9, r9 === G ? a9 : 0, r9.cancelPendingCommit !== null || r9.timeoutHandle !== -1)) & 3) || yn(r9, a9) || (n9 = true, h3(r9, a9));
          }
          r9 = r9.next;
        }
      while (n9);
      s3 = false;
    }
  }
  function d3() {
    f3();
  }
  function f3() {
    o3 = a3 = false;
    var e9 = 0;
    c3 !== 0 && (function() {
      var e10 = window.event;
      return e10 && e10.type === `popstate` ? e10 !== x6 && (x6 = e10, true) : (x6 = null, false);
    })() && (e9 = c3);
    for (var t9 = Tt(), n9 = null, r9 = r3; r9 !== null; ) {
      var i9 = r9.next, a9 = p3(r9, t9);
      a9 === 0 ? (r9.next = null, n9 === null ? r3 = i9 : n9.next = i9, i9 === null && (i3 = n9)) : (n9 = r9, (e9 !== 0 || a9 & 3) && (o3 = true)), r9 = i9;
    }
    X !== 0 && X !== 5 || u3(e9, false), c3 !== 0 && (c3 = 0);
  }
  function p3(e9, t9) {
    for (var n9 = e9.suspendedLanes, r9 = e9.pingedLanes, i9 = e9.expirationTimes, a9 = e9.pendingLanes & -62914561; 0 < a9; ) {
      var o9 = 31 - dn(a9), s9 = 1 << o9, c9 = i9[o9];
      c9 === -1 ? ((s9 & n9) === 0 || (s9 & r9) !== 0) && (i9[o9] = xn(s9, t9)) : c9 <= t9 && (e9.expiredLanes |= s9), a9 &= ~s9;
    }
    if (t9 = G, n9 = q, n9 = vn(e9, e9 === t9 ? n9 : 0, e9.cancelPendingCommit !== null || e9.timeoutHandle !== -1), r9 = e9.callbackNode, n9 === 0 || e9 === t9 && (J === 2 || J === 9) || e9.cancelPendingCommit !== null) return r9 !== null && r9 !== null && St(r9), e9.callbackNode = null, e9.callbackPriority = 0;
    if (!(n9 & 3) || yn(e9, n9)) {
      if ((t9 = n9 & -n9) === e9.callbackPriority) return t9;
      switch (r9 !== null && St(r9), nr(n9)) {
        case 2:
        case 8:
          n9 = tn;
          break;
        case 32:
          n9 = nn;
          break;
        case 268435456:
          n9 = an;
          break;
        default:
          n9 = nn;
      }
      return r9 = m3.bind(null, e9), n9 = xt(n9, r9), e9.callbackPriority = t9, e9.callbackNode = n9, t9;
    }
    return r9 !== null && r9 !== null && St(r9), e9.callbackPriority = 2, e9.callbackNode = null, 2;
  }
  function m3(e9, t9) {
    if (X !== 0 && X !== 5) return e9.callbackNode = null, e9.callbackPriority = 0, null;
    var n9 = e9.callbackNode;
    if (S4() && e9.callbackNode !== n9) return null;
    var r9 = q;
    return (r9 = vn(e9, e9 === G ? r9 : 0, e9.cancelPendingCommit !== null || e9.timeoutHandle !== -1)) === 0 ? null : (S2(e9, r9, t9), p3(e9, Tt()), e9.callbackNode != null && e9.callbackNode === n9 ? m3.bind(null, e9) : null);
  }
  function h3(e9, t9) {
    if (S4()) return null;
    S2(e9, t9, true);
  }
  function g3() {
    if (c3 === 0) {
      var e9 = pd;
      e9 === 0 && (e9 = mn, !((mn <<= 1) & 261888) && (mn = 256)), c3 = e9;
    }
    return c3;
  }
  function _3(e9) {
    return e9 == null || typeof e9 == `symbol` || typeof e9 == `boolean` ? null : typeof e9 == `function` ? e9 : wi(e9);
  }
  for (var v3 = 0; v3 < yc.length; v3++) {
    var y3 = yc[v3];
    bc(y3.toLowerCase(), `on` + (y3[0].toUpperCase() + y3.slice(1)));
  }
  bc(dc, `onAnimationEnd`), bc(fc, `onAnimationIteration`), bc(pc, `onAnimationStart`), bc(`dblclick`, `onDoubleClick`), bc(`focusin`, `onFocus`), bc(`focusout`, `onBlur`), bc(mc, `onTransitionRun`), bc(hc, `onTransitionStart`), bc(gc, `onTransitionCancel`), bc(_c, `onTransitionEnd`), wr(`onMouseEnter`, [`mouseout`, `mouseover`]), wr(`onMouseLeave`, [`mouseout`, `mouseover`]), wr(`onPointerEnter`, [`pointerout`, `pointerover`]), wr(`onPointerLeave`, [`pointerout`, `pointerover`]), Cr(`onChange`, `change click focusin focusout input keydown keyup selectionchange`.split(` `)), Cr(`onSelect`, `focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange`.split(` `)), Cr(`onBeforeInput`, [`compositionend`, `keypress`, `textInput`, `paste`]), Cr(`onCompositionEnd`, `compositionend focusout keydown keypress keyup mousedown`.split(` `)), Cr(`onCompositionStart`, `compositionstart focusout keydown keypress keyup mousedown`.split(` `)), Cr(`onCompositionUpdate`, `compositionupdate focusout keydown keypress keyup mousedown`.split(` `));
  var b3 = `abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting`.split(` `), x3 = new Set(`beforetoggle cancel close invalid load scroll scrollend toggle`.split(` `).concat(b3));
  function S3(e9, t9) {
    t9 = !!(t9 & 4);
    for (var n9 = 0; n9 < e9.length; n9++) {
      var r9 = e9[n9], i9 = r9.event;
      r9 = r9.listeners;
      e: {
        var a9 = void 0;
        if (t9) for (var o9 = r9.length - 1; 0 <= o9; o9--) {
          var s9 = r9[o9], c9 = s9.instance, l9 = s9.currentTarget;
          if (s9 = s9.listener, c9 !== a9 && i9.isPropagationStopped()) break e;
          a9 = s9, i9.currentTarget = l9;
          try {
            a9(i9);
          } catch (e10) {
            Tc(e10);
          }
          i9.currentTarget = null, a9 = c9;
        }
        else for (o9 = 0; o9 < r9.length; o9++) {
          if (s9 = r9[o9], c9 = s9.instance, l9 = s9.currentTarget, s9 = s9.listener, c9 !== a9 && i9.isPropagationStopped()) break e;
          a9 = s9, i9.currentTarget = l9;
          try {
            a9(i9);
          } catch (e10) {
            Tc(e10);
          }
          i9.currentTarget = null, a9 = c9;
        }
      }
    }
  }
  function Q(e9, t9) {
    var n9 = t9[lr];
    n9 === void 0 && (n9 = t9[lr] = /* @__PURE__ */ new Set());
    var r9 = e9 + `__bubble`;
    n9.has(r9) || (E3(t9, e9, 2, false), n9.add(r9));
  }
  function C3(e9, t9, n9) {
    var r9 = 0;
    t9 && (r9 |= 4), E3(n9, e9, r9, t9);
  }
  var w3 = `_reactListening` + Math.random().toString(36).slice(2);
  function T3(e9) {
    if (!e9[w3]) {
      e9[w3] = true, xr.forEach(function(t10) {
        t10 !== `selectionchange` && (x3.has(t10) || C3(t10, false, e9), C3(t10, true, e9));
      });
      var t9 = e9.nodeType === 9 ? e9 : e9.ownerDocument;
      t9 === null || t9[w3] || (t9[w3] = true, C3(`selectionchange`, false, t9));
    }
  }
  function E3(e9, t9, n9, r9) {
    switch (p5(t9)) {
      case 2:
        var i9 = s5;
        break;
      case 8:
        i9 = c5;
        break;
      default:
        i9 = l5;
    }
    n9 = i9.bind(null, t9, n9, e9), i9 = void 0, !ca || t9 !== `touchstart` && t9 !== `touchmove` && t9 !== `wheel` || (i9 = true), r9 ? i9 === void 0 ? e9.addEventListener(t9, n9, true) : e9.addEventListener(t9, n9, { capture: true, passive: i9 }) : i9 === void 0 ? e9.addEventListener(t9, n9, false) : e9.addEventListener(t9, n9, { passive: i9 });
  }
  function e6(e9, t9, n9, r9, i9) {
    var a9 = r9;
    if (!(t9 & 1) && !(t9 & 2) && r9 !== null) e: for (; ; ) {
      if (r9 === null) return;
      var o9 = r9.tag;
      if (o9 === 3 || o9 === 4) {
        var s9 = r9.stateNode.containerInfo;
        if (s9 === i9) break;
        if (o9 === 4) for (o9 = r9.return; o9 !== null; ) {
          var c9 = o9.tag;
          if ((c9 === 3 || c9 === 4) && o9.stateNode.containerInfo === i9) return;
          o9 = o9.return;
        }
        for (; s9 !== null; ) {
          if ((o9 = gr(s9)) === null) return;
          if ((c9 = o9.tag) === 5 || c9 === 6 || c9 === 26 || c9 === 27) {
            r9 = a9 = o9;
            continue e;
          }
          s9 = s9.parentNode;
        }
      }
      r9 = r9.return;
    }
    aa(function() {
      var r10 = a9, i10 = ea(n9), o10 = [];
      e: {
        var s10 = vc.get(e9);
        if (s10 !== void 0) {
          var c10 = ya, u9 = e9;
          switch (e9) {
            case `keypress`:
              if (ma(n9) === 0) break e;
            case `keydown`:
            case `keyup`:
              c10 = uo;
              break;
            case `focusin`:
              u9 = `focus`, c10 = to;
              break;
            case `focusout`:
              u9 = `blur`, c10 = to;
              break;
            case `beforeblur`:
            case `afterblur`:
              c10 = to;
              break;
            case `click`:
              if (n9.button === 2) break e;
            case `auxclick`:
            case `dblclick`:
            case `mousedown`:
            case `mousemove`:
            case `mouseup`:
            case `mouseout`:
            case `mouseover`:
            case `contextmenu`:
              c10 = Ea;
              break;
            case `drag`:
            case `dragend`:
            case `dragenter`:
            case `dragexit`:
            case `dragleave`:
            case `dragover`:
            case `dragstart`:
            case `drop`:
              c10 = eo;
              break;
            case `touchcancel`:
            case `touchend`:
            case `touchmove`:
            case `touchstart`:
              c10 = mo;
              break;
            case dc:
            case fc:
            case pc:
              c10 = no;
              break;
            case _c:
              c10 = ho;
              break;
            case `scroll`:
            case `scrollend`:
              c10 = xa;
              break;
            case `wheel`:
              c10 = go;
              break;
            case `copy`:
            case `cut`:
            case `paste`:
              c10 = ro;
              break;
            case `gotpointercapture`:
            case `lostpointercapture`:
            case `pointercancel`:
            case `pointerdown`:
            case `pointermove`:
            case `pointerout`:
            case `pointerover`:
            case `pointerup`:
              c10 = fo;
              break;
            case `submit`:
              c10 = po;
              break;
            case `toggle`:
            case `beforetoggle`:
              c10 = _o;
          }
          var d7 = !!(t9 & 4), f7 = !d7 && (e9 === `scroll` || e9 === `scrollend`), p7 = d7 ? s10 === null ? null : s10 + `Capture` : s10;
          d7 = [];
          for (var m7 = r10, h7; m7 !== null; ) {
            var g7 = m7;
            if (h7 = g7.stateNode, (g7 = g7.tag) !== 5 && g7 !== 26 && g7 !== 27 || h7 === null || p7 === null || (g7 = oa(m7, p7)) != null && d7.push(t6(m7, g7, h7)), f7) break;
            m7 = m7.return;
          }
          0 < d7.length && (s10 = new c10(s10, u9, null, n9, i10), o10.push({ event: s10, listeners: d7 }));
        }
      }
      if (!(t9 & 7)) {
        e: {
          if (c10 = e9 === `mouseover` || e9 === `pointerover`, s10 = e9 === `mouseout` || e9 === `pointerout`, c10 && n9 !== Ei && (u9 = n9.relatedTarget || n9.fromElement) && (gr(u9) || u9[cr])) break e;
          (s10 || c10) && (u9 = i10.window === i10 ? i10 : (c10 = i10.ownerDocument) ? c10.defaultView || c10.parentWindow : window, s10 ? (c10 = n9.relatedTarget || n9.toElement, s10 = r10, (c10 = c10 ? gr(c10) : null) !== null && (f7 = l2(c10), d7 = c10.tag, c10 !== f7 || d7 !== 5 && d7 !== 27 && d7 !== 6) && (c10 = null)) : (s10 = null, c10 = r10), s10 !== c10 && (d7 = Ea, g7 = `onMouseLeave`, p7 = `onMouseEnter`, m7 = `mouse`, (e9 === `pointerout` || e9 === `pointerover`) && (d7 = fo, g7 = `onPointerLeave`, p7 = `onPointerEnter`, m7 = `pointer`), f7 = s10 == null ? u9 : vr(s10), h7 = c10 == null ? u9 : vr(c10), u9 = new d7(g7, m7 + `leave`, s10, n9, i10), u9.target = f7, u9.relatedTarget = h7, g7 = null, gr(i10) === r10 && (d7 = new d7(p7, m7 + `enter`, c10, n9, i10), d7.target = h7, d7.relatedTarget = f7, g7 = d7), f7 = g7, d7 = s10 && c10 ? ie(s10, c10, r6) : null, s10 !== null && i6(o10, u9, s10, d7, false), c10 !== null && f7 !== null && i6(o10, f7, c10, d7, true)));
        }
        e: {
          if (s10 = r10 ? vr(r10) : window, (c10 = s10.nodeName && s10.nodeName.toLowerCase()) === `select` || c10 === `input` && s10.type === `file`) var _7 = cs;
          else if (ns(s10)) {
            if (ls) _7 = vs;
            else {
              _7 = gs;
              var v7 = hs;
            }
          } else !(c10 = s10.nodeName) || c10.toLowerCase() !== `input` || s10.type !== `checkbox` && s10.type !== `radio` ? r10 && xi(r10.elementType) && (_7 = cs) : _7 = _s;
          if (_7 && (_7 = _7(e9, r10))) {
            rs(o10, _7, n9, i10);
            break e;
          }
          v7 && v7(e9, s10, r10);
        }
        switch (v7 = r10 ? vr(r10) : window, e9) {
          case `focusin`:
            (ns(v7) || v7.contentEditable === `true`) && (tc = v7, nc = r10, rc = null);
            break;
          case `focusout`:
            rc = nc = tc = null;
            break;
          case `mousedown`:
            ic = true;
            break;
          case `contextmenu`:
          case `mouseup`:
          case `dragend`:
            ic = false, ac(o10, n9, i10);
            break;
          case `selectionchange`:
            if (ec) break;
          case `keydown`:
          case `keyup`:
            ac(o10, n9, i10);
        }
        var y7;
        if (yo) e: {
          switch (e9) {
            case `compositionstart`:
              var b7 = `onCompositionStart`;
              break e;
            case `compositionend`:
              b7 = `onCompositionEnd`;
              break e;
            case `compositionupdate`:
              b7 = `onCompositionUpdate`;
              break e;
          }
          b7 = void 0;
        }
        else es ? To(e9, n9) && (b7 = `onCompositionEnd`) : e9 === `keydown` && n9.keyCode === 229 && (b7 = `onCompositionStart`);
        b7 && (So && n9.locale !== `ko` && (es || b7 !== `onCompositionStart` ? b7 === `onCompositionEnd` && es && (y7 = pa()) : (ua = i10, da = `value` in ua ? ua.value : ua.textContent, es = true)), v7 = n6(r10, b7), 0 < v7.length && (b7 = new io(b7, e9, null, n9, i10), o10.push({ event: b7, listeners: v7 }), (y7 || (y7 = Eo(n9)) !== null) && (b7.data = y7))), (y7 = xo ? (function(e10, t10) {
          switch (e10) {
            case `compositionend`:
              return Eo(t10);
            case `keypress`:
              return t10.which === 32 ? (wo = true, Co) : null;
            case `textInput`:
              return (e10 = t10.data) === Co && wo ? null : e10;
            default:
              return null;
          }
        })(e9, n9) : (function(e10, t10) {
          if (es) return e10 === `compositionend` || !yo && To(e10, t10) ? (e10 = pa(), fa = da = ua = null, es = false, e10) : null;
          switch (e10) {
            case `paste`:
              return null;
            case `keypress`:
              if (!(t10.ctrlKey || t10.altKey || t10.metaKey) || t10.ctrlKey && t10.altKey) {
                if (t10.char && 1 < t10.char.length) return t10.char;
                if (t10.which) return String.fromCharCode(t10.which);
              }
              return null;
            case `compositionend`:
              return So && t10.locale !== `ko` ? null : t10.data;
            default:
              return null;
          }
        })(e9, n9)) && (b7 = n6(r10, `onBeforeInput`), 0 < b7.length && (v7 = new io(`onBeforeInput`, `beforeinput`, null, n9, i10), o10.push({ event: v7, listeners: b7 }), v7.data = y7)), (function(e10, t10, n10, r11, i11) {
          if (t10 === `submit` && n10 && n10.stateNode === i11) {
            var a10 = _3((i11[sr] || null).action), o11 = r11.submitter;
            o11 && (t10 = (t10 = o11[sr] || null) ? _3(t10.formAction) : o11.getAttribute(`formAction`)) !== null && (a10 = t10, o11 = null);
            var s11 = new ya(`action`, `action`, null, r11, i11);
            e10.push({ event: s11, listeners: [{ instance: null, listener: function() {
              if (r11.defaultPrevented) {
                if (c3 !== 0) {
                  var e11 = new FormData(i11, o11);
                  wh(n10, { pending: true, data: e11, method: i11.method, action: a10 }, null, e11);
                }
              } else typeof a10 == `function` && (s11.preventDefault(), e11 = new FormData(i11, o11), wh(n10, { pending: true, data: e11, method: i11.method, action: a10 }, a10, e11));
            }, currentTarget: i11 }] });
          }
        })(o10, e9, r10, n9, i10);
      }
      S3(o10, t9);
    });
  }
  function t6(e9, t9, n9) {
    return { instance: e9, listener: t9, currentTarget: n9 };
  }
  function n6(e9, t9) {
    for (var n9 = t9 + `Capture`, r9 = []; e9 !== null; ) {
      var i9 = e9, a9 = i9.stateNode;
      if ((i9 = i9.tag) !== 5 && i9 !== 26 && i9 !== 27 || a9 === null || ((i9 = oa(e9, n9)) != null && r9.unshift(t6(e9, i9, a9)), (i9 = oa(e9, t9)) != null && r9.push(t6(e9, i9, a9))), e9.tag === 3) return r9;
      e9 = e9.return;
    }
    return [];
  }
  function r6(e9) {
    if (e9 === null) return null;
    do
      e9 = e9.return;
    while (e9 && e9.tag !== 5 && e9.tag !== 27);
    return e9 || null;
  }
  function i6(e9, t9, n9, r9, i9) {
    for (var a9 = t9._reactName, o9 = []; n9 !== null && n9 !== r9; ) {
      var s9 = n9, c9 = s9.alternate, l9 = s9.stateNode;
      if (s9 = s9.tag, c9 !== null && c9 === r9) break;
      s9 !== 5 && s9 !== 26 && s9 !== 27 || l9 === null || (c9 = l9, i9 ? (l9 = oa(n9, a9)) != null && o9.unshift(t6(n9, l9, c9)) : i9 || (l9 = oa(n9, a9)) != null && o9.push(t6(n9, l9, c9))), n9 = n9.return;
    }
    o9.length !== 0 && e9.push({ event: t9, listeners: o9 });
  }
  var a6 = /\r\n?/g, o6 = /\u0000|\uFFFD/g;
  function s6(e9) {
    return (typeof e9 == `string` ? e9 : `` + e9).replace(a6, `
`).replace(o6, ``);
  }
  function c6(e9, t9) {
    return t9 = s6(t9), s6(e9) === t9;
  }
  function $(e9, t9, n9, r9, i9, a9) {
    switch (n9) {
      case `children`:
        if (typeof r9 == `string`) t9 === `body` || t9 === `textarea` && r9 === `` || _i(e9, r9);
        else if (typeof r9 == `number` || typeof r9 == `bigint`) t9 !== `body` && _i(e9, `` + r9);
        else return;
        break;
      case `className`:
        ri(e9, `class`, r9);
        break;
      case `tabIndex`:
        ri(e9, `tabindex`, r9);
        break;
      case `dir`:
      case `role`:
      case `viewBox`:
      case `width`:
      case `height`:
        ri(e9, n9, r9);
        break;
      case `style`:
        bi(e9, r9, a9);
        return;
      case `data`:
        if (t9 !== `object`) {
          ri(e9, `data`, r9);
          break;
        }
      case `src`:
      case `href`:
        if (r9 === `` && (t9 !== `a` || n9 !== `href`) || r9 == null || typeof r9 == `function` || typeof r9 == `symbol` || typeof r9 == `boolean`) {
          e9.removeAttribute(n9);
          break;
        }
        r9 = wi(r9), e9.setAttribute(n9, r9);
        break;
      case `action`:
      case `formAction`:
        if (typeof r9 == `function`) {
          e9.setAttribute(n9, `javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')`);
          break;
        }
        if (typeof a9 == `function` && (n9 === `formAction` ? (t9 !== `input` && $(e9, t9, `name`, i9.name, i9, null), $(e9, t9, `formEncType`, i9.formEncType, i9, null), $(e9, t9, `formMethod`, i9.formMethod, i9, null), $(e9, t9, `formTarget`, i9.formTarget, i9, null)) : ($(e9, t9, `encType`, i9.encType, i9, null), $(e9, t9, `method`, i9.method, i9, null), $(e9, t9, `target`, i9.target, i9, null))), r9 == null || typeof r9 == `symbol` || typeof r9 == `boolean`) {
          e9.removeAttribute(n9);
          break;
        }
        r9 = wi(r9), e9.setAttribute(n9, r9);
        break;
      case `onClick`:
        r9 != null && (e9.onclick = Ti);
        return;
      case `onScroll`:
        r9 != null && Q(`scroll`, e9);
        return;
      case `onScrollEnd`:
        r9 != null && Q(`scrollend`, e9);
        return;
      case `dangerouslySetInnerHTML`:
        if (r9 != null) {
          if (typeof r9 != `object` || !(`__html` in r9)) throw Error(s2(61));
          if ((n9 = r9.__html) != null) {
            if (i9.children != null) throw Error(s2(60));
            (a9 == null ? void 0 : a9.__html) !== n9 && (e9.innerHTML = n9);
          }
        }
        break;
      case `multiple`:
        e9.multiple = r9 && typeof r9 != `function` && typeof r9 != `symbol`;
        break;
      case `muted`:
        e9.muted = r9 && typeof r9 != `function` && typeof r9 != `symbol`;
        break;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `defaultValue`:
      case `defaultChecked`:
      case `innerHTML`:
      case `ref`:
      case `autoFocus`:
        break;
      case `xlinkHref`:
        if (r9 == null || typeof r9 == `function` || typeof r9 == `boolean` || typeof r9 == `symbol`) {
          e9.removeAttribute(`xlink:href`);
          break;
        }
        n9 = wi(r9), e9.setAttributeNS(`http://www.w3.org/1999/xlink`, `xlink:href`, n9);
        break;
      case `contentEditable`:
      case `spellCheck`:
      case `draggable`:
      case `value`:
      case `autoReverse`:
      case `externalResourcesRequired`:
      case `focusable`:
      case `preserveAlpha`:
        r9 != null && typeof r9 != `function` && typeof r9 != `symbol` ? e9.setAttribute(n9, r9) : e9.removeAttribute(n9);
        break;
      case `inert`:
      case `allowFullScreen`:
      case `async`:
      case `autoPlay`:
      case `controls`:
      case `credentialless`:
      case `default`:
      case `defer`:
      case `disabled`:
      case `disablePictureInPicture`:
      case `disableRemotePlayback`:
      case `formNoValidate`:
      case `hidden`:
      case `loop`:
      case `noModule`:
      case `noValidate`:
      case `open`:
      case `playsInline`:
      case `readOnly`:
      case `required`:
      case `reversed`:
      case `scoped`:
      case `seamless`:
      case `itemScope`:
        r9 && typeof r9 != `function` && typeof r9 != `symbol` ? e9.setAttribute(n9, ``) : e9.removeAttribute(n9);
        break;
      case `capture`:
      case `download`:
        true === r9 ? e9.setAttribute(n9, ``) : false !== r9 && r9 != null && typeof r9 != `function` && typeof r9 != `symbol` ? e9.setAttribute(n9, r9) : e9.removeAttribute(n9);
        break;
      case `cols`:
      case `rows`:
      case `size`:
      case `span`:
        r9 != null && typeof r9 != `function` && typeof r9 != `symbol` && !isNaN(r9) && 1 <= r9 ? e9.setAttribute(n9, r9) : e9.removeAttribute(n9);
        break;
      case `rowSpan`:
      case `start`:
        r9 == null || typeof r9 == `function` || typeof r9 == `symbol` || isNaN(r9) ? e9.removeAttribute(n9) : e9.setAttribute(n9, r9);
        break;
      case `popover`:
        Q(`beforetoggle`, e9), Q(`toggle`, e9), ni(e9, `popover`, r9);
        break;
      case `xlinkActuate`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:actuate`, r9);
        break;
      case `xlinkArcrole`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:arcrole`, r9);
        break;
      case `xlinkRole`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:role`, r9);
        break;
      case `xlinkShow`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:show`, r9);
        break;
      case `xlinkTitle`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:title`, r9);
        break;
      case `xlinkType`:
        ii(e9, `http://www.w3.org/1999/xlink`, `xlink:type`, r9);
        break;
      case `xmlBase`:
        ii(e9, `http://www.w3.org/XML/1998/namespace`, `xml:base`, r9);
        break;
      case `xmlLang`:
        ii(e9, `http://www.w3.org/XML/1998/namespace`, `xml:lang`, r9);
        break;
      case `xmlSpace`:
        ii(e9, `http://www.w3.org/XML/1998/namespace`, `xml:space`, r9);
        break;
      case `is`:
        ni(e9, `is`, r9);
        break;
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!(2 < n9.length) || n9[0] !== `o` && n9[0] !== `O` || n9[1] !== `n` && n9[1] !== `N`) n9 = Si.get(n9) || n9, ni(e9, n9, r9);
        else return;
    }
    D = true;
  }
  function l6(e9, t9, n9, r9, i9, a9) {
    switch (n9) {
      case `style`:
        bi(e9, r9, a9);
        return;
      case `dangerouslySetInnerHTML`:
        if (r9 != null) {
          if (typeof r9 != `object` || !(`__html` in r9)) throw Error(s2(61));
          if ((n9 = r9.__html) != null) {
            if (i9.children != null) throw Error(s2(60));
            (a9 == null ? void 0 : a9.__html) !== n9 && (e9.innerHTML = n9);
          }
        }
        break;
      case `children`:
        if (typeof r9 == `string`) _i(e9, r9);
        else if (typeof r9 == `number` || typeof r9 == `bigint`) _i(e9, `` + r9);
        else return;
        break;
      case `onScroll`:
        r9 != null && Q(`scroll`, e9);
        return;
      case `onScrollEnd`:
        r9 != null && Q(`scrollend`, e9);
        return;
      case `onClick`:
        r9 != null && (e9.onclick = Ti);
        return;
      case `suppressContentEditableWarning`:
      case `suppressHydrationWarning`:
      case `innerHTML`:
      case `ref`:
      case `innerText`:
      case `textContent`:
        return;
      default:
        if (!Sr.hasOwnProperty(n9)) e: {
          if (n9[0] === `o` && n9[1] === `n` && (i9 = n9.endsWith(`Capture`), a9 = n9.slice(2, i9 ? n9.length - 7 : void 0), t9 = e9[sr] || null, typeof (t9 = t9 == null ? null : t9[n9]) == `function` && e9.removeEventListener(a9, t9, i9), typeof r9 == `function`)) {
            typeof t9 != `function` && t9 !== null && (n9 in e9 ? e9[n9] = null : e9.hasAttribute(n9) && e9.removeAttribute(n9)), e9.addEventListener(a9, r9, i9);
            break e;
          }
          D = true, n9 in e9 ? e9[n9] = r9 : true === r9 ? e9.setAttribute(n9, ``) : ni(e9, n9, r9);
        }
        return;
    }
    D = true;
  }
  function u6(e9, t9, n9) {
    switch (t9) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `img`:
        Q(`error`, e9), Q(`load`, e9);
        var r9 = false, i9 = false, a9;
        for (a9 in n9) if (n9.hasOwnProperty(a9)) {
          var o9 = n9[a9];
          if (o9 != null) switch (a9) {
            case `src`:
              r9 = true;
              break;
            case `srcSet`:
              i9 = true;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              throw Error(s2(137, t9));
            default:
              $(e9, t9, a9, o9, n9, null);
          }
        }
        i9 && $(e9, t9, `srcSet`, n9.srcSet, n9, null), r9 && $(e9, t9, `src`, n9.src, n9, null);
        return;
      case `input`:
        Q(`invalid`, e9);
        var c9 = a9 = o9 = i9 = null, l9 = null, u9 = null;
        for (r9 in n9) if (n9.hasOwnProperty(r9)) {
          var d7 = n9[r9];
          if (d7 != null) switch (r9) {
            case `name`:
              i9 = d7;
              break;
            case `type`:
              o9 = d7;
              break;
            case `checked`:
              l9 = d7;
              break;
            case `defaultChecked`:
              u9 = d7;
              break;
            case `value`:
              a9 = d7;
              break;
            case `defaultValue`:
              c9 = d7;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (d7 != null) throw Error(s2(137, t9));
              break;
            default:
              $(e9, t9, r9, d7, n9, null);
          }
        }
        fi(e9, a9, c9, l9, u9, o9, i9, false);
        return;
      case `select`:
        for (i9 in Q(`invalid`, e9), r9 = o9 = a9 = null, n9) if (n9.hasOwnProperty(i9) && (c9 = n9[i9]) != null) switch (i9) {
          case `value`:
            a9 = c9;
            break;
          case `defaultValue`:
            o9 = c9;
            break;
          case `multiple`:
            r9 = c9;
          default:
            $(e9, t9, i9, c9, n9, null);
        }
        t9 = a9, n9 = o9, e9.multiple = !!r9, t9 == null ? n9 != null && mi(e9, !!r9, n9, true) : mi(e9, !!r9, t9, false);
        return;
      case `textarea`:
        for (o9 in Q(`invalid`, e9), a9 = i9 = r9 = null, n9) if (n9.hasOwnProperty(o9) && (c9 = n9[o9]) != null) switch (o9) {
          case `value`:
            r9 = c9;
            break;
          case `defaultValue`:
            i9 = c9;
            break;
          case `children`:
            a9 = c9;
            break;
          case `dangerouslySetInnerHTML`:
            if (c9 != null) throw Error(s2(91));
            break;
          default:
            $(e9, t9, o9, c9, n9, null);
        }
        gi(e9, r9, i9, a9);
        return;
      case `option`:
        for (l9 in n9) n9.hasOwnProperty(l9) && (r9 = n9[l9]) != null && (l9 === `selected` ? e9.selected = r9 && typeof r9 != `function` && typeof r9 != `symbol` : $(e9, t9, l9, r9, n9, null));
        return;
      case `dialog`:
        Q(`beforetoggle`, e9), Q(`toggle`, e9), Q(`cancel`, e9), Q(`close`, e9);
        break;
      case `iframe`:
      case `object`:
        Q(`load`, e9);
        break;
      case `video`:
      case `audio`:
        for (r9 = 0; r9 < b3.length; r9++) Q(b3[r9], e9);
        break;
      case `image`:
        Q(`error`, e9), Q(`load`, e9);
        break;
      case `details`:
        Q(`toggle`, e9);
        break;
      case `embed`:
      case `source`:
      case `link`:
        Q(`error`, e9), Q(`load`, e9);
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (u9 in n9) if (n9.hasOwnProperty(u9) && (r9 = n9[u9]) != null) switch (u9) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            throw Error(s2(137, t9));
          default:
            $(e9, t9, u9, r9, n9, null);
        }
        return;
      default:
        if (xi(t9)) {
          for (d7 in n9) n9.hasOwnProperty(d7) && (r9 = n9[d7]) !== void 0 && l6(e9, t9, d7, r9, n9, void 0);
          return;
        }
    }
    for (c9 in n9) n9.hasOwnProperty(c9) && (r9 = n9[c9]) != null && $(e9, t9, c9, r9, n9, null);
  }
  var d6 = {};
  function f6(e9, t9, n9, r9) {
    switch (t9) {
      case `div`:
      case `span`:
      case `svg`:
      case `path`:
      case `a`:
      case `g`:
      case `p`:
      case `li`:
        break;
      case `input`:
        var i9 = null, a9 = null, o9 = null, c9 = null, l9 = null, u9 = null, d7 = null;
        for (m7 in n9) {
          var f7 = n9[m7];
          if (n9.hasOwnProperty(m7) && f7 != null) switch (m7) {
            case `checked`:
            case `value`:
              break;
            case `defaultValue`:
              l9 = f7;
            default:
              r9.hasOwnProperty(m7) || $(e9, t9, m7, null, r9, f7);
          }
        }
        for (var p7 in r9) {
          var m7 = r9[p7];
          if (f7 = n9[p7], r9.hasOwnProperty(p7) && (m7 != null || f7 != null)) switch (p7) {
            case `type`:
              m7 !== f7 && (D = true), a9 = m7;
              break;
            case `name`:
              m7 !== f7 && (D = true), i9 = m7;
              break;
            case `checked`:
              m7 !== f7 && (D = true), u9 = m7;
              break;
            case `defaultChecked`:
              m7 !== f7 && (D = true), d7 = m7;
              break;
            case `value`:
              m7 !== f7 && (D = true), o9 = m7;
              break;
            case `defaultValue`:
              m7 !== f7 && (D = true), c9 = m7;
              break;
            case `children`:
            case `dangerouslySetInnerHTML`:
              if (m7 != null) throw Error(s2(137, t9));
              break;
            default:
              m7 !== f7 && $(e9, t9, p7, m7, r9, f7);
          }
        }
        di(e9, o9, c9, l9, u9, d7, a9, i9);
        return;
      case `select`:
        for (a9 in m7 = o9 = c9 = p7 = null, n9) if (l9 = n9[a9], n9.hasOwnProperty(a9) && l9 != null) switch (a9) {
          case `value`:
            break;
          case `multiple`:
            m7 = l9;
          default:
            r9.hasOwnProperty(a9) || $(e9, t9, a9, null, r9, l9);
        }
        for (i9 in r9) if (a9 = r9[i9], l9 = n9[i9], r9.hasOwnProperty(i9) && (a9 != null || l9 != null)) switch (i9) {
          case `value`:
            a9 !== l9 && (D = true), p7 = a9;
            break;
          case `defaultValue`:
            a9 !== l9 && (D = true), c9 = a9;
            break;
          case `multiple`:
            a9 !== l9 && (D = true), o9 = a9;
          default:
            a9 !== l9 && $(e9, t9, i9, a9, r9, l9);
        }
        t9 = c9, n9 = o9, r9 = m7, p7 == null ? !!r9 != !!n9 && (t9 == null ? mi(e9, !!n9, n9 ? [] : ``, false) : mi(e9, !!n9, t9, true)) : mi(e9, !!n9, p7, false);
        return;
      case `textarea`:
        for (c9 in m7 = p7 = null, n9) if (i9 = n9[c9], n9.hasOwnProperty(c9) && i9 != null && !r9.hasOwnProperty(c9)) switch (c9) {
          case `value`:
          case `children`:
            break;
          default:
            $(e9, t9, c9, null, r9, i9);
        }
        for (o9 in r9) if (i9 = r9[o9], a9 = n9[o9], r9.hasOwnProperty(o9) && (i9 != null || a9 != null)) switch (o9) {
          case `value`:
            i9 !== a9 && (D = true), p7 = i9;
            break;
          case `defaultValue`:
            i9 !== a9 && (D = true), m7 = i9;
            break;
          case `children`:
            break;
          case `dangerouslySetInnerHTML`:
            if (i9 != null) throw Error(s2(91));
            break;
          default:
            i9 !== a9 && $(e9, t9, o9, i9, r9, a9);
        }
        hi(e9, p7, m7);
        return;
      case `option`:
        for (var h7 in n9) p7 = n9[h7], n9.hasOwnProperty(h7) && p7 != null && !r9.hasOwnProperty(h7) && (h7 === `selected` ? e9.selected = false : $(e9, t9, h7, null, r9, p7));
        for (l9 in r9) p7 = r9[l9], m7 = n9[l9], r9.hasOwnProperty(l9) && p7 !== m7 && (p7 != null || m7 != null) && (l9 === `selected` ? (p7 !== m7 && (D = true), e9.selected = p7 && typeof p7 != `function` && typeof p7 != `symbol`) : $(e9, t9, l9, p7, r9, m7));
        return;
      case `img`:
      case `link`:
      case `area`:
      case `base`:
      case `br`:
      case `col`:
      case `embed`:
      case `hr`:
      case `keygen`:
      case `meta`:
      case `param`:
      case `source`:
      case `track`:
      case `wbr`:
      case `menuitem`:
        for (var g7 in n9) p7 = n9[g7], n9.hasOwnProperty(g7) && p7 != null && !r9.hasOwnProperty(g7) && $(e9, t9, g7, null, r9, p7);
        for (u9 in r9) if (p7 = r9[u9], m7 = n9[u9], r9.hasOwnProperty(u9) && p7 !== m7 && (p7 != null || m7 != null)) switch (u9) {
          case `children`:
          case `dangerouslySetInnerHTML`:
            if (p7 != null) throw Error(s2(137, t9));
            break;
          default:
            $(e9, t9, u9, p7, r9, m7);
        }
        return;
      default:
        if (xi(t9)) {
          for (var _7 in n9) p7 = n9[_7], n9.hasOwnProperty(_7) && p7 !== void 0 && !r9.hasOwnProperty(_7) && l6(e9, t9, _7, void 0, r9, p7);
          for (d7 in r9) p7 = r9[d7], m7 = n9[d7], !r9.hasOwnProperty(d7) || p7 === m7 || p7 === void 0 && m7 === void 0 || l6(e9, t9, d7, p7, r9, m7);
          return;
        }
    }
    for (var v7 in n9) p7 = n9[v7], n9.hasOwnProperty(v7) && p7 != null && !r9.hasOwnProperty(v7) && $(e9, t9, v7, null, r9, p7);
    for (f7 in r9) p7 = r9[f7], m7 = n9[f7], !r9.hasOwnProperty(f7) || p7 === m7 || p7 == null && m7 == null || $(e9, t9, f7, p7, r9, m7);
  }
  function p6(e9) {
    switch (e9) {
      case `css`:
      case `script`:
      case `font`:
      case `img`:
      case `image`:
      case `input`:
      case `link`:
        return true;
      default:
        return false;
    }
  }
  var m6 = null, h6 = null;
  function g6(e9) {
    return e9.nodeType === 9 ? e9 : e9.ownerDocument;
  }
  function _6(e9) {
    switch (e9) {
      case `http://www.w3.org/2000/svg`:
        return 1;
      case `http://www.w3.org/1998/Math/MathML`:
        return 2;
      default:
        return 0;
    }
  }
  function v6(e9, t9) {
    if (e9 === 0) switch (t9) {
      case `svg`:
        return 1;
      case `math`:
        return 2;
      default:
        return 0;
    }
    return e9 === 1 && t9 === `foreignObject` ? 0 : e9;
  }
  function y6(e9, t9, n9, r9) {
    return n9 = g6(n9).createElement(e9), n9[or] = r9, n9[sr] = t9, u6(n9, e9, t9), E(n9), n9;
  }
  function b6(e9, t9) {
    return e9 === `textarea` || e9 === `noscript` || typeof t9.children == `string` || typeof t9.children == `number` || typeof t9.children == `bigint` || typeof t9.dangerouslySetInnerHTML == `object` && t9.dangerouslySetInnerHTML !== null && t9.dangerouslySetInnerHTML.__html != null;
  }
  var x6 = null, S6 = typeof setTimeout == `function` ? setTimeout : void 0, C6 = typeof clearTimeout == `function` ? clearTimeout : void 0, w6 = typeof Promise == `function` ? Promise : void 0, T6 = typeof requestAnimationFrame == `function` ? requestAnimationFrame : S6, E6 = typeof queueMicrotask == `function` ? queueMicrotask : w6 === void 0 ? S6 : function(e9) {
    return w6.resolve(null).then(e9).catch(eb);
  };
  function eb(e9) {
    setTimeout(function() {
      throw e9;
    });
  }
  function tb(e9) {
    return e9 === `head`;
  }
  function nb(e9, t9) {
    var n9 = t9, r9 = 0;
    do {
      var i9 = n9.nextSibling;
      if (e9.removeChild(n9), i9 && i9.nodeType === 8) {
        if ((n9 = i9.data) === `/$` || n9 === `/&`) {
          if (r9 === 0) {
            e9.removeChild(i9), i7(t9);
            return;
          }
          r9--;
        } else if (n9 === `$` || n9 === `$?` || n9 === `$~` || n9 === `$!` || n9 === `&`) r9++;
        else if (n9 === `html`) v8(e9.ownerDocument.documentElement);
        else if (n9 === `head`) {
          n9 = e9.ownerDocument.head, v8(n9);
          for (var a9 = n9.firstChild; a9; ) {
            var o9 = a9.nextSibling, s9 = a9.nodeName;
            a9[pr] || s9 === `SCRIPT` || s9 === `STYLE` || s9 === `LINK` && a9.rel.toLowerCase() === `stylesheet` || n9.removeChild(a9), a9 = o9;
          }
        } else n9 === `body` && v8(e9.ownerDocument.body);
      }
      n9 = i9;
    } while (n9);
    i7(t9);
  }
  function rb(e9, t9) {
    var n9 = e9;
    e9 = 0;
    do {
      var r9 = n9.nextSibling;
      if (n9.nodeType === 1 ? t9 ? (n9._stashedDisplay = n9.style.display, n9.style.display = `none`) : (n9.style.display = n9._stashedDisplay || ``, n9.getAttribute(`style`) === `` && n9.removeAttribute(`style`)) : n9.nodeType === 3 && (t9 ? (n9._stashedText = n9.nodeValue, n9.nodeValue = ``) : n9.nodeValue = n9._stashedText || ``), r9 && r9.nodeType === 8) {
        if ((n9 = r9.data) === `/$`) {
          if (e9 === 0) break;
          e9--;
        } else n9 !== `$` && n9 !== `$?` && n9 !== `$~` && n9 !== `$!` || e9++;
      }
      n9 = r9;
    } while (n9);
  }
  function ib(e9, t9, n9) {
    if (t9 = CSS.escape(t9) === t9 ? t9 : `r-` + btoa(t9).replace(/=/g, ``), e9.style.viewTransitionName = t9, n9 != null && (e9.style.viewTransitionClass = n9), (n9 = getComputedStyle(e9)).display === `inline`) {
      if ((t9 = e9.getClientRects()).length === 1) var r9 = 1;
      else for (var i9 = r9 = 0; i9 < t9.length; i9++) {
        var a9 = t9[i9];
        0 < a9.width && 0 < a9.height && r9++;
      }
      r9 === 1 && (e9 = e9.style, e9.display = t9.length === 1 ? `inline-block` : `block`, e9.marginTop = `-` + n9.paddingTop, e9.marginBottom = `-` + n9.paddingBottom);
    }
  }
  function ab(e9, t9) {
    e9 = e9.style, t9 = t9.style;
    var n9 = t9 == null ? null : t9.hasOwnProperty(`viewTransitionName`) ? t9.viewTransitionName : t9.hasOwnProperty(`view-transition-name`) ? t9[`view-transition-name`] : null;
    e9.viewTransitionName = n9 == null || typeof n9 == `boolean` ? `` : (`` + n9).trim(), n9 = t9 == null ? null : t9.hasOwnProperty(`viewTransitionClass`) ? t9.viewTransitionClass : t9.hasOwnProperty(`view-transition-class`) ? t9[`view-transition-class`] : null, e9.viewTransitionClass = n9 == null || typeof n9 == `boolean` ? `` : (`` + n9).trim(), e9.display === `inline-block` && (t9 == null ? e9.display = e9.margin = `` : (n9 = t9.display, e9.display = n9 == null || typeof n9 == `boolean` ? `` : n9, (n9 = t9.margin) == null ? (n9 = t9.hasOwnProperty(`marginTop`) ? t9.marginTop : t9[`margin-top`], e9.marginTop = n9 == null || typeof n9 == `boolean` ? `` : n9, t9 = t9.hasOwnProperty(`marginBottom`) ? t9.marginBottom : t9[`margin-bottom`], e9.marginBottom = t9 == null || typeof t9 == `boolean` ? `` : t9) : e9.margin = n9));
  }
  function ob(e9, t9, n9) {
    return n9 = n9.ownerDocument.defaultView, { rect: e9, abs: t9.position === `absolute` || t9.position === `fixed`, clip: t9.clipPath !== `none` || t9.overflow !== `visible` || t9.filter !== `none` || t9.mask !== `none` || t9.mask !== `none` || t9.borderRadius !== `0px`, view: 0 <= e9.bottom && 0 <= e9.right && e9.top <= n9.innerHeight && e9.left <= n9.innerWidth };
  }
  function sb(e9) {
    return ob(e9.getBoundingClientRect(), getComputedStyle(e9), e9);
  }
  function cb(e9) {
    var t9 = e9.getBoundingClientRect();
    t9 = new DOMRect(t9.x + 2e4, t9.y + 2e4, t9.width, t9.height);
    var n9 = getComputedStyle(e9);
    return ob(t9, n9, e9);
  }
  function lb(e9) {
    return e9.documentElement.clientHeight;
  }
  function ub(e9) {
    this.addEventListener(`load`, e9), this.addEventListener(`error`, e9);
  }
  function db(e9, t9) {
    this._scope = document.documentElement, this._selector = `::view-transition-` + e9 + `(` + t9 + `)`;
  }
  function fb(e9) {
    return { name: e9, group: new db(`group`, e9), imagePair: new db(`image-pair`, e9), old: new db(`old`, e9), new: new db(`new`, e9) };
  }
  function pb(e9) {
    this._fragmentFiber = e9, this._observers = this._eventListeners = null;
  }
  function mb(e9, t9, n9, r9) {
    return y(e9).addEventListener(t9, n9, r9), false;
  }
  function hb(e9, t9, n9, r9) {
    return y(e9).removeEventListener(t9, n9, r9), false;
  }
  function gb(e9) {
    return e9 != null && typeof e9 != `boolean` && (true === e9.once || e9.signal instanceof AbortSignal) ? { capture: e9.capture, passive: e9.passive } : e9;
  }
  function _b(e9) {
    return e9 == null ? `c=0` : typeof e9 == `boolean` ? `c=` + (e9 ? `1` : `0`) : `c=` + (e9.capture ? `1` : `0`);
  }
  function vb(e9, t9, n9, r9) {
    if (e9.length === 0) return -1;
    r9 = _b(r9);
    for (var i9 = 0; i9 < e9.length; i9++) {
      var a9 = e9[i9];
      if (a9.type === t9 && a9.listener === n9 && _b(a9.optionsOrUseCapture) === r9) return i9;
    }
    return -1;
  }
  function yb(e9, t9) {
    return e9.tag !== 6 && (e9 = y(e9), (function(e10, t10) {
      function n9() {
        r9 = true;
      }
      if (e10.ownerDocument.activeElement === e10) return true;
      var r9 = false;
      try {
        e10.ownerDocument.addEventListener(`focus`, n9, true), (e10.focus || HTMLElement.prototype.focus).call(e10, t10);
      } finally {
        e10.ownerDocument.removeEventListener(`focus`, n9, true);
      }
      return r9;
    })(e9, t9));
  }
  function bb(e9, t9) {
    return t9.push(e9), false;
  }
  function xb(e9, t9) {
    return e9.tag === 6 ? false : (e9 = y(e9)) === t9 || e9.contains(t9) ? (t9.blur(), true) : false;
  }
  function Sb(e9, t9) {
    return e9.tag === 6 || (e9 = y(e9), t9.observe(e9)), false;
  }
  db.prototype.animate = function(e9, t9) {
    return t9 = typeof t9 == `number` ? { duration: t9 } : x({}, t9), t9.pseudoElement = this._selector, this._scope.animate(e9, t9);
  }, db.prototype.getAnimations = function() {
    for (var e9 = this._scope, t9 = this._selector, n9 = e9.getAnimations({ subtree: true }), r9 = [], i9 = 0; i9 < n9.length; i9++) {
      var a9 = n9[i9].effect;
      a9 !== null && a9.target === e9 && a9.pseudoElement === t9 && r9.push(n9[i9]);
    }
    return r9;
  }, db.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  }, pb.prototype.addEventListener = function(e9, t9, n9) {
    var r9 = null, i9 = null;
    if (!(n9 != null && typeof n9 != `boolean` && (r9 = n9.signal || null) !== null && r9.aborted)) {
      this._eventListeners === null && (this._eventListeners = []);
      var a9 = this._eventListeners;
      if (vb(a9, e9, t9, n9) === -1) {
        var o9 = this, s9 = t9;
        n9 != null && typeof n9 != `boolean` && true === n9.once && (s9 = function(r10) {
          o9.removeEventListener(e9, t9, n9), typeof t9 == `function` ? t9.call(this, r10) : t9.handleEvent(r10);
        }), r9 !== null && (i9 = o9.removeEventListener.bind(o9, e9, t9, n9), r9.addEventListener(`abort`, i9, { once: true }), i9 = r9.removeEventListener.bind(r9, `abort`, i9)), r9 = gb(n9), a9.push({ type: e9, listener: t9, optionsOrUseCapture: n9, attachedListener: s9, cleanup: i9 }), m(this._fragmentFiber.child, false, mb, e9, s9, r9);
      }
      this._eventListeners = a9;
    }
  }, pb.prototype.removeEventListener = function(e9, t9, n9) {
    var r9 = this._eventListeners;
    if (r9 !== null && (t9 = vb(r9, e9, t9, n9)) !== -1) {
      var i9 = r9[t9];
      n9 = i9.attachedListener;
      var a9 = i9.cleanup;
      i9 = gb(i9.optionsOrUseCapture), m(this._fragmentFiber.child, false, hb, e9, n9, i9), r9.splice(t9, 1), a9 !== null && a9();
    }
  }, pb.prototype.dispatchEvent = function(e9) {
    var t9 = h(this._fragmentFiber);
    if (t9 === null) return true;
    t9 = y(t9);
    var n9 = this._eventListeners;
    if (n9 !== null && 0 < n9.length || !e9.bubbles) {
      var r9 = t9.nodeType === 9 ? t9.createComment(``) : document.createTextNode(``);
      if (n9) for (var i9 = 0; i9 < n9.length; i9++) {
        var a9 = n9[i9];
        r9.addEventListener(a9.type, a9.attachedListener, gb(a9.optionsOrUseCapture));
      }
      if (t9.appendChild(r9), e9 = r9.dispatchEvent(e9), n9) for (i9 = 0; i9 < n9.length; i9++) a9 = n9[i9], r9.removeEventListener(a9.type, a9.attachedListener, gb(a9.optionsOrUseCapture));
      return t9.removeChild(r9), e9;
    }
    return t9.dispatchEvent(e9);
  }, pb.prototype.focus = function(e9) {
    m(this._fragmentFiber.child, true, yb, e9, void 0, void 0);
  }, pb.prototype.focusLast = function(e9) {
    var t9 = [];
    m(this._fragmentFiber.child, true, bb, t9, void 0, void 0);
    for (var n9 = t9.length - 1; 0 <= n9 && !yb(t9[n9], e9); n9--) ;
  }, pb.prototype.blur = function() {
    var e9 = h(this._fragmentFiber);
    e9 !== null && (e9 = y(e9), (e9 = g6(e9).activeElement) !== null && m(this._fragmentFiber.child, false, xb, e9, void 0, void 0));
  }, pb.prototype.observeUsing = function(e9) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e9), m(this._fragmentFiber.child, false, Sb, e9, void 0, void 0);
  }, pb.prototype.unobserveUsing = function(e9) {
    var t9 = this._observers;
    if (t9 !== null && t9.has(e9)) {
      t9.delete(e9), m(this._fragmentFiber.child, false, Cb, e9, void 0, void 0);
      for (var n9 = t9 = 0; n9 < wb.length; n9++) {
        var r9 = wb[n9];
        r9.fragmentInstance === this && r9.observer === e9 ? e9.unobserve(r9.instance) : wb[t9++] = r9;
      }
      wb.length = t9;
    }
  };
  function Cb(e9, t9) {
    return e9.tag === 6 || (e9 = y(e9), t9.unobserve(e9)), false;
  }
  var wb = [], Tb = false;
  function Eb(e9, t9) {
    if (e9.tag === 6) {
      e9 = e9.stateNode;
      var n9 = e9.ownerDocument.createRange();
      n9.selectNodeContents(e9), t9.push.apply(t9, n9.getClientRects());
    } else e9 = y(e9), t9.push.apply(t9, e9.getClientRects());
    return false;
  }
  function e8(e9, t9) {
    var n9 = e9.ownerDocument.createRange();
    n9.selectNodeContents(e9), e9 = n9.getBoundingClientRect(), window.scrollTo(window.scrollX + e9.left, t9 ? window.scrollY + e9.top : window.scrollY + e9.bottom - window.innerHeight);
  }
  pb.prototype.getClientRects = function() {
    var e9 = [];
    return m(this._fragmentFiber.child, false, Eb, e9, void 0, void 0), e9;
  }, pb.prototype.getRootNode = function(e9) {
    var t9 = h(this._fragmentFiber);
    return t9 === null ? this : y(t9).getRootNode(e9);
  }, pb.prototype.compareDocumentPosition = function(e9) {
    var t9 = h(this._fragmentFiber);
    if (t9 === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n9 = [];
    m(this._fragmentFiber.child, false, bb, n9, void 0, void 0);
    var r9 = y(t9);
    if (n9.length === 0) {
      if (n9 = r9, g(this._fragmentFiber)) {
        e: {
          for (t9 = this._fragmentFiber.return; t9 !== null; ) {
            if (t9.tag === 4) {
              t9 = t9.stateNode.containerInfo;
              break e;
            }
            if (t9.tag === 3 || t9.tag === 5 || t9.tag === 27) break;
            t9 = t9.return;
          }
          t9 = null;
        }
        t9 != null && (n9 = t9);
      }
      t9 = this._fragmentFiber;
      var i9 = r9 = n9.compareDocumentPosition(e9);
      return n9 === e9 ? i9 = Node.DOCUMENT_POSITION_CONTAINS : r9 & Node.DOCUMENT_POSITION_CONTAINED_BY && ((n9 = _(t9)[1]) === null ? i9 = Node.DOCUMENT_POSITION_PRECEDING : (e9 = y(n9).compareDocumentPosition(e9), i9 = e9 === 0 || e9 & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), i9 |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t9 = y(n9[0]), i9 = y(n9[n9.length - 1]);
    var a9 = g(this._fragmentFiber) ? t9.parentElement : r9;
    if (a9 == null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    r9 = a9.compareDocumentPosition(t9) & Node.DOCUMENT_POSITION_CONTAINED_BY, a9 = a9.compareDocumentPosition(i9) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var o9 = t9.compareDocumentPosition(e9), s9 = i9.compareDocumentPosition(e9), c9 = o9 & Node.DOCUMENT_POSITION_CONTAINED_BY || s9 & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return s9 = r9 && a9 && o9 & Node.DOCUMENT_POSITION_FOLLOWING && s9 & Node.DOCUMENT_POSITION_PRECEDING, (t9 = r9 && t9 === e9 || a9 && i9 === e9 || c9 || s9 ? Node.DOCUMENT_POSITION_CONTAINED_BY : !r9 && t9 === e9 || !a9 && i9 === e9 ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : o9) & Node.DOCUMENT_POSITION_DISCONNECTED || t9 & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || (function(e10, t10, n10, r10, i10) {
      var a10 = gr(i10);
      if (e10 & Node.DOCUMENT_POSITION_CONTAINED_BY) {
        if (n10 = !!a10) e: {
          for (; a10 !== null; ) {
            if (a10.tag === 7 && (a10 === t10 || a10.alternate === t10)) {
              n10 = true;
              break e;
            }
            a10 = a10.return;
          }
          n10 = false;
        }
        return n10;
      }
      if (e10 & Node.DOCUMENT_POSITION_CONTAINS) {
        if (a10 === null) return a10 = i10.ownerDocument, i10 === a10 || i10 === a10.documentElement || i10 === a10.body;
        e: {
          for (a10 = t10, t10 = h(t10); a10 !== null; ) {
            if (!(a10.tag !== 5 && a10.tag !== 3 && a10.tag !== 27 || a10 !== t10 && a10.alternate !== t10)) {
              a10 = true;
              break e;
            }
            a10 = a10.return;
          }
          a10 = false;
        }
        return a10;
      }
      return e10 & Node.DOCUMENT_POSITION_PRECEDING ? ((t10 = !!a10) && !(t10 = a10 === n10) && ((t10 = ie(n10, a10, re)) === null ? t10 = false : (m(t10, true, te, a10, n10), a10 = b, b = null, t10 = a10 !== null)), t10) : e10 & Node.DOCUMENT_POSITION_FOLLOWING ? ((t10 = !!a10) && !(t10 = a10 === r10) && ((t10 = ie(r10, a10, re)) === null ? t10 = false : (m(t10, true, ne, a10, r10), a10 = b, ee = b = null, t10 = a10 !== null)), t10) : false;
    })(t9, this._fragmentFiber, n9[0], n9[n9.length - 1], e9) ? t9 : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  }, pb.prototype.scrollIntoView = function(e9) {
    if (typeof e9 == `object`) throw Error(s2(566));
    var t9 = [];
    m(this._fragmentFiber.child, false, bb, t9, void 0, void 0);
    var n9 = false !== e9;
    if (t9.length === 0) {
      var r9 = _(this._fragmentFiber);
      if ((r9 = n9 ? r9[1] || r9[0] || h(this._fragmentFiber) : r9[0] || r9[1]) === null) return;
      if (r9.tag === 6) {
        e9 = y(r9), e8(e9, n9);
        return;
      }
      if ((r9 = y(r9)).nodeType !== 9) {
        if (r9.nodeType === 11) {
          (n9 = `host` in r9 ? r9.host : null) !== null && n9.scrollIntoView(e9);
          return;
        }
        r9.scrollIntoView(e9);
      }
    }
    for (r9 = n9 ? t9.length - 1 : 0; r9 !== (n9 ? -1 : t9.length); ) {
      var i9 = t9[r9];
      i9.tag === 6 ? (i9 = y(i9), e8(i9, n9)) : y(i9).scrollIntoView(e9), r9 += n9 ? -1 : 1;
    }
  };
  function t8(e9, t9) {
    return e9 = y(e9), n8(e9, t9), false;
  }
  function n8(e9, t9) {
    e9.reactFragments ?? (e9.reactFragments = /* @__PURE__ */ new Set()), e9.reactFragments.add(t9);
  }
  function r8(e9, t9) {
    var n9 = t9._eventListeners;
    if (n9 !== null) for (var r9 = 0; r9 < n9.length; r9++) {
      var i9 = n9[r9];
      e9.addEventListener(i9.type, i9.attachedListener, gb(i9.optionsOrUseCapture));
    }
    e9.nodeType !== 3 && ((n9 = t9._observers) !== null && n9.forEach(function(n10) {
      for (var r10 = 0, i10 = 0; i10 < wb.length; i10++) {
        var a9 = wb[i10];
        (a9.fragmentInstance !== t9 || a9.observer !== n10 || a9.instance !== e9) && (wb[r10++] = a9);
      }
      wb.length = r10, n10.observe(e9);
    }), n8(e9, t9));
  }
  function i8(e9, t9) {
    var n9 = t9._eventListeners;
    if (n9 !== null) for (var r9 = 0; r9 < n9.length; r9++) {
      var i9 = n9[r9];
      e9.removeEventListener(i9.type, i9.attachedListener, gb(i9.optionsOrUseCapture));
    }
    e9.nodeType !== 3 && ((n9 = t9._observers) !== null && n9.forEach(function(n10) {
      typeof n10.rootMargin == `string` ? (function(e10, t10, n11) {
        wb.push({ fragmentInstance: e10, observer: t10, instance: n11 }), Tb || (Tb = true, (function(e11) {
          T6(function() {
            T6(function(t11) {
              return e11(t11);
            });
          });
        })(function() {
          Tb = false;
          var e11 = wb;
          wb = [];
          for (var t11 = 0; t11 < e11.length; t11++) {
            var n12 = e11[t11];
            n12.observer.unobserve(n12.instance);
          }
        }));
      })(t9, n10, e9) : n10.unobserve(e9);
    }), e9.reactFragments != null && e9.reactFragments.delete(t9));
  }
  function a8(e9) {
    var t9 = e9.firstChild;
    for (t9 && t9.nodeType === 10 && (t9 = t9.nextSibling); t9; ) {
      var n9 = t9;
      switch (t9 = t9.nextSibling, n9.nodeName) {
        case `HTML`:
        case `HEAD`:
        case `BODY`:
          a8(n9), hr(n9);
          continue;
        case `SCRIPT`:
        case `STYLE`:
          continue;
        case `LINK`:
          if (n9.rel.toLowerCase() === `stylesheet`) continue;
      }
      e9.removeChild(n9);
    }
  }
  function o8(e9, t9, n9, r9) {
    for (; e9.nodeType === 1; ) {
      var i9 = n9;
      if (e9.nodeName.toLowerCase() !== t9.toLowerCase()) {
        if (!r9 && (e9.nodeName !== `INPUT` || e9.type !== `hidden`)) break;
      } else if (!r9) {
        if (t9 === `input` && e9.type === `hidden`) {
          var a9 = i9.name == null ? null : `` + i9.name;
          if (i9.type === `hidden` && e9.getAttribute(`name`) === a9) return e9;
        } else return e9;
      } else if (!e9[pr]) switch (t9) {
        case `meta`:
          if (!e9.hasAttribute(`itemprop`)) break;
          return e9;
        case `link`:
          if ((a9 = e9.getAttribute(`rel`)) === `stylesheet` && e9.hasAttribute(`data-precedence`) || a9 !== i9.rel || e9.getAttribute(`href`) !== (i9.href == null || i9.href === `` ? null : i9.href) || e9.getAttribute(`crossorigin`) !== (i9.crossOrigin == null ? null : i9.crossOrigin) || e9.getAttribute(`title`) !== (i9.title == null ? null : i9.title)) break;
          return e9;
        case `style`:
          if (e9.hasAttribute(`data-precedence`)) break;
          return e9;
        case `script`:
          if (((a9 = e9.getAttribute(`src`)) !== (i9.src == null ? null : i9.src) || e9.getAttribute(`type`) !== (i9.type == null ? null : i9.type) || e9.getAttribute(`crossorigin`) !== (i9.crossOrigin == null ? null : i9.crossOrigin)) && a9 && e9.hasAttribute(`async`) && !e9.hasAttribute(`itemprop`)) break;
          return e9;
        default:
          return e9;
      }
      if ((e9 = f8(e9.nextSibling)) === null) break;
    }
    return null;
  }
  function s8(e9, t9, n9) {
    if (t9 === ``) return null;
    for (; e9.nodeType !== 3; ) if ((e9.nodeType !== 1 || e9.nodeName !== `INPUT` || e9.type !== `hidden`) && !n9 || (e9 = f8(e9.nextSibling)) === null) return null;
    return e9;
  }
  function c8(e9, t9) {
    for (; e9.nodeType !== 8; ) if ((e9.nodeType !== 1 || e9.nodeName !== `INPUT` || e9.type !== `hidden`) && !t9 || (e9 = f8(e9.nextSibling)) === null) return null;
    return e9;
  }
  function l8(e9) {
    return e9.data === `$?` || e9.data === `$~`;
  }
  function u8(e9) {
    return e9.data === `$!` || e9.data === `$?` && e9.ownerDocument.readyState !== `loading`;
  }
  function d8(e9, t9) {
    var n9 = e9.ownerDocument;
    if (e9.data === `$~`) e9._reactRetry = t9;
    else if (e9.data !== `$?` || n9.readyState !== `loading`) t9();
    else {
      var r9 = function() {
        t9(), n9.removeEventListener(`DOMContentLoaded`, r9);
      };
      n9.addEventListener(`DOMContentLoaded`, r9), e9._reactRetry = r9;
    }
  }
  function f8(e9) {
    for (; e9 != null; e9 = e9.nextSibling) {
      var t9 = e9.nodeType;
      if (t9 === 1 || t9 === 3) break;
      if (t9 === 8) {
        if ((t9 = e9.data) === `$` || t9 === `$!` || t9 === `$?` || t9 === `$~` || t9 === `&` || t9 === `F!` || t9 === `F`) break;
        if (t9 === `/$` || t9 === `/&`) return null;
      }
    }
    return e9;
  }
  var p8 = null;
  function m8(e9) {
    e9 = e9.nextSibling;
    for (var t9 = 0; e9; ) {
      if (e9.nodeType === 8) {
        var n9 = e9.data;
        if (n9 === `/$` || n9 === `/&`) {
          if (t9 === 0) return f8(e9.nextSibling);
          t9--;
        } else n9 !== `$` && n9 !== `$!` && n9 !== `$?` && n9 !== `$~` && n9 !== `&` || t9++;
      }
      e9 = e9.nextSibling;
    }
    return null;
  }
  function h8(e9) {
    e9 = e9.previousSibling;
    for (var t9 = 0; e9; ) {
      if (e9.nodeType === 8) {
        var n9 = e9.data;
        if (n9 === `$` || n9 === `$!` || n9 === `$?` || n9 === `$~` || n9 === `&`) {
          if (t9 === 0) return e9;
          t9--;
        } else n9 !== `/$` && n9 !== `/&` || t9++;
      }
      e9 = e9.previousSibling;
    }
    return null;
  }
  function g8(e9, t9, n9) {
    switch (t9 = g6(n9), e9) {
      case `html`:
        if (!(e9 = t9.documentElement)) throw Error(s2(452));
        return e9;
      case `head`:
        if (!(e9 = t9.head)) throw Error(s2(453));
        return e9;
      case `body`:
        if (!(e9 = t9.body)) throw Error(s2(454));
        return e9;
      default:
        throw Error(s2(451));
    }
  }
  function _8(e9, t9, n9) {
    for (var r9 in n9) {
      var i9 = n9[r9];
      n9.hasOwnProperty(r9) && i9 != null && $(e9, t9, r9, null, d6, i9);
    }
    n9.dangerouslySetInnerHTML != null && (e9.textContent = ``), e9.onclick === Ti && (e9.onclick = null), hr(e9);
  }
  function v8(e9) {
    for (var t9 = e9.attributes; t9.length; ) e9.removeAttributeNode(t9[0]);
    hr(e9);
  }
  var y8 = /* @__PURE__ */ new Map(), b8 = /* @__PURE__ */ new Set();
  function x8(e9) {
    if (typeof e9.getRootNode == `function`) {
      var t9 = e9.getRootNode();
      if (t9.nodeType === 9 || t9.nodeType === 11) return t9;
    }
    return e9.nodeType === 9 ? e9 : e9.ownerDocument;
  }
  var S8 = C.d;
  C.d = { f: function() {
    var e9 = S8.f(), t9 = E2();
    return e9 || t9;
  }, r: function(e9) {
    var t9 = _r(e9);
    t9 !== null && t9.tag === 5 && t9.type === `form` ? Eh(t9) : S8.r(e9);
  }, D: function(e9) {
    S8.D(e9), w8(`dns-prefetch`, e9, null);
  }, C: function(e9, t9) {
    S8.C(e9, t9), w8(`preconnect`, e9, t9);
  }, L: function(e9, t9, n9) {
    S8.L(e9, t9, n9);
    var r9 = C8;
    if (r9 && e9 && t9) {
      var i9 = `link[rel="preload"][as="` + ui(t9) + `"]`;
      t9 === `image` && n9 && n9.imageSrcSet ? (i9 += `[imagesrcset="` + ui(n9.imageSrcSet) + `"]`, typeof n9.imageSizes == `string` && (i9 += `[imagesizes="` + ui(n9.imageSizes) + `"]`)) : i9 += `[href="` + ui(e9) + `"]`;
      var a9 = i9;
      switch (t9) {
        case `style`:
          a9 = E8(e9);
          break;
        case `script`:
          a9 = rx(e9);
      }
      if (!(y8.has(a9) || (e9 = x({ rel: `preload`, href: t9 === `image` && n9 && n9.imageSrcSet ? void 0 : e9, as: t9 }, n9), y8.set(a9, e9), r9.querySelector(i9) !== null || t9 === `style` && r9.querySelector(ex(a9)) || t9 === `script` && r9.querySelector(ix(a9))))) {
        var o9 = r9.createElement(`link`);
        u6(o9, `link`, e9), t9 === `style` && (o9[mr] = true, o9.onload = o9.onerror = function() {
          br(o9);
        }), E(o9), r9.head.appendChild(o9);
      }
    }
  }, m: function(e9, t9) {
    S8.m(e9, t9);
    var n9 = C8;
    if (n9 && e9) {
      var r9 = t9 && typeof t9.as == `string` ? t9.as : `script`, i9 = `link[rel="modulepreload"][as="` + ui(r9) + `"][href="` + ui(e9) + `"]`, a9 = i9;
      switch (r9) {
        case `audioworklet`:
        case `paintworklet`:
        case `serviceworker`:
        case `sharedworker`:
        case `worker`:
        case `script`:
          a9 = rx(e9);
      }
      if (!y8.has(a9) && (e9 = x({ rel: `modulepreload`, href: e9 }, t9), y8.set(a9, e9), n9.querySelector(i9) === null)) {
        switch (r9) {
          case `audioworklet`:
          case `paintworklet`:
          case `serviceworker`:
          case `sharedworker`:
          case `worker`:
          case `script`:
            if (n9.querySelector(ix(a9))) return;
        }
        r9 = n9.createElement(`link`), u6(r9, `link`, e9), E(r9), n9.head.appendChild(r9);
      }
    }
  }, X: function(e9, t9) {
    S8.X(e9, t9);
    var n9 = C8;
    if (n9 && e9) {
      var r9 = yr(n9).hoistableScripts, i9 = rx(e9), a9 = r9.get(i9);
      a9 || ((a9 = n9.querySelector(ix(i9))) || (e9 = x({ src: e9, async: true }, t9), (t9 = y8.get(i9)) && cx(e9, t9), a9 = n9.createElement(`script`), E(a9), u6(a9, `link`, e9), n9.head.appendChild(a9)), a9 = { type: `script`, instance: a9, count: 1, state: null }, r9.set(i9, a9));
    }
  }, S: function(e9, t9, n9) {
    S8.S(e9, t9, n9);
    var r9 = C8;
    if (r9 && e9) {
      var i9 = yr(r9).hoistableStyles, a9 = E8(e9);
      t9 || (t9 = `default`);
      var o9 = i9.get(a9);
      if (!o9) {
        var s9 = { loading: 0, preload: null };
        if (o9 = r9.querySelector(ex(a9))) s9.loading = 5;
        else {
          e9 = x({ rel: `stylesheet`, href: e9, "data-precedence": t9 }, n9), (n9 = y8.get(a9)) && sx(e9, n9);
          var c9 = o9 = r9.createElement(`link`);
          E(c9), u6(c9, `link`, e9), c9._p = new Promise(function(e10, t10) {
            c9.onload = e10, c9.onerror = t10;
          }), c9.addEventListener(`load`, function() {
            s9.loading |= 1;
          }), c9.addEventListener(`error`, function() {
            s9.loading |= 2;
          }), s9.loading |= 4, ox(o9, t9, r9);
        }
        o9 = { type: `stylesheet`, instance: o9, count: 1, state: s9 }, i9.set(a9, o9);
      }
    }
  }, M: function(e9, t9) {
    S8.M(e9, t9);
    var n9 = C8;
    if (n9 && e9) {
      var r9 = yr(n9).hoistableScripts, i9 = rx(e9), a9 = r9.get(i9);
      a9 || ((a9 = n9.querySelector(ix(i9))) || (e9 = x({ src: e9, async: true, type: `module` }, t9), (t9 = y8.get(i9)) && cx(e9, t9), a9 = n9.createElement(`script`), E(a9), u6(a9, `link`, e9), n9.head.appendChild(a9)), a9 = { type: `script`, instance: a9, count: 1, state: null }, r9.set(i9, a9));
    }
  } };
  var C8 = typeof document > `u` ? null : document;
  function w8(e9, t9, n9) {
    var r9 = C8;
    if (r9 && typeof t9 == `string` && t9) {
      var i9 = ui(t9);
      i9 = `link[rel="` + e9 + `"][href="` + i9 + `"]`, typeof n9 == `string` && (i9 += `[crossorigin="` + n9 + `"]`), b8.has(i9) || (b8.add(i9), e9 = { rel: e9, crossOrigin: n9, href: t9 }, r9.querySelector(i9) === null && (t9 = r9.createElement(`link`), u6(t9, `link`, e9), E(t9), r9.head.appendChild(t9)));
    }
  }
  function T8(e9, t9, n9, r9) {
    var i9 = (i9 = st.current) ? x8(i9) : null;
    if (!i9) throw Error(s2(446));
    switch (e9) {
      case `meta`:
      case `title`:
        return null;
      case `style`:
        return typeof n9.precedence == `string` && typeof n9.href == `string` ? (n9 = E8(n9.href), t9 = yr(i9).hoistableStyles, (r9 = t9.get(n9)) || (r9 = { type: `style`, instance: null, count: 0, state: null }, t9.set(n9, r9)), r9) : { type: `void`, instance: null, count: 0, state: null };
      case `link`:
        if (n9.rel === `stylesheet` && typeof n9.href == `string` && typeof n9.precedence == `string`) {
          e9 = E8(n9.href);
          var a9 = yr(i9).hoistableStyles, o9 = a9.get(e9);
          if (o9 || (i9 = i9.ownerDocument || i9, o9 = { type: `stylesheet`, instance: null, count: 0, state: { loading: 0, preload: null } }, a9.set(e9, o9), (a9 = i9.querySelector(ex(e9))) ? a9._p || (o9.instance = a9, o9.state.loading = 5) : ((a9 = y8.get(e9)) || (a9 = { rel: `preload`, as: `style`, href: n9.href, crossOrigin: n9.crossOrigin, integrity: n9.integrity, media: n9.media, hrefLang: n9.hrefLang, referrerPolicy: n9.referrerPolicy }, y8.set(e9, a9)), nx(i9, e9, a9, o9.state))), t9 && r9 === null) throw Error(s2(528, ``));
          return o9;
        }
        if (t9 && r9 !== null) throw Error(s2(529, ``));
        return null;
      case `script`:
        return t9 = n9.async, typeof (n9 = n9.src) == `string` && t9 && typeof t9 != `function` && typeof t9 != `symbol` ? (n9 = rx(n9), t9 = yr(i9).hoistableScripts, (r9 = t9.get(n9)) || (r9 = { type: `script`, instance: null, count: 0, state: null }, t9.set(n9, r9)), r9) : { type: `void`, instance: null, count: 0, state: null };
      default:
        throw Error(s2(444, e9));
    }
  }
  function E8(e9) {
    return `href="` + ui(e9) + `"`;
  }
  function ex(e9) {
    return `link[rel="stylesheet"][` + e9 + `]`;
  }
  function tx(e9) {
    return x({}, e9, { "data-precedence": e9.precedence, precedence: null });
  }
  function nx(e9, t9, n9, r9) {
    if (t9 = e9.querySelector(`link[rel="preload"][as="style"][` + t9 + `]`)) {
      if (true !== t9[mr]) {
        r9.loading = 1;
        return;
      }
    } else t9 = e9.createElement(`link`), t9[mr] = true, t9.onload = t9.onerror = br.bind(null, t9), u6(t9, `link`, n9), E(t9), e9.head.appendChild(t9);
    r9.preload = t9, t9.addEventListener(`load`, function() {
      return r9.loading |= 1;
    }), t9.addEventListener(`error`, function() {
      return r9.loading |= 2;
    });
  }
  function rx(e9) {
    return `[src="` + ui(e9) + `"]`;
  }
  function ix(e9) {
    return `script[async]` + e9;
  }
  function ax(e9, t9, n9) {
    if (t9.count++, t9.instance === null) switch (t9.type) {
      case `style`:
        var r9 = e9.querySelector(`style[data-href~="` + ui(n9.href) + `"]`);
        if (r9) return t9.instance = r9, E(r9), r9;
        var i9 = x({}, n9, { "data-href": n9.href, "data-precedence": n9.precedence, href: null, precedence: null });
        return r9 = (e9.ownerDocument || e9).createElement(`style`), E(r9), u6(r9, `style`, i9), ox(r9, n9.precedence, e9), t9.instance = r9;
      case `stylesheet`:
        i9 = E8(n9.href);
        var a9 = e9.querySelector(ex(i9));
        if (a9) return t9.state.loading |= 4, t9.instance = a9, E(a9), a9;
        r9 = tx(n9), (i9 = y8.get(i9)) && sx(r9, i9), a9 = (e9.ownerDocument || e9).createElement(`link`), E(a9);
        var o9 = a9;
        return o9._p = new Promise(function(e10, t10) {
          o9.onload = e10, o9.onerror = t10;
        }), u6(a9, `link`, r9), t9.state.loading |= 4, ox(a9, n9.precedence, e9), t9.instance = a9;
      case `script`:
        return a9 = rx(n9.src), (i9 = e9.querySelector(ix(a9))) ? (t9.instance = i9, E(i9), i9) : (r9 = n9, (i9 = y8.get(a9)) && (r9 = x({}, n9), cx(r9, i9)), e9 = e9.ownerDocument || e9, i9 = e9.createElement(`script`), E(i9), u6(i9, `link`, r9), e9.head.appendChild(i9), t9.instance = i9);
      case `void`:
        return null;
      default:
        throw Error(s2(443, t9.type));
    }
    else t9.type === `stylesheet` && !(t9.state.loading & 4) && (r9 = t9.instance, t9.state.loading |= 4, ox(r9, n9.precedence, e9));
    return t9.instance;
  }
  function ox(e9, t9, n9) {
    for (var r9 = n9.querySelectorAll(`link[rel="stylesheet"][data-precedence],style[data-precedence]`), i9 = r9.length ? r9[r9.length - 1] : null, a9 = i9, o9 = 0; o9 < r9.length; o9++) {
      var s9 = r9[o9];
      if (s9.dataset.precedence === t9) a9 = s9;
      else if (a9 !== i9) break;
    }
    a9 ? a9.parentNode.insertBefore(e9, a9.nextSibling) : (t9 = n9.nodeType === 9 ? n9.head : n9).insertBefore(e9, t9.firstChild);
  }
  function sx(e9, t9) {
    e9.crossOrigin ?? (e9.crossOrigin = t9.crossOrigin), e9.referrerPolicy ?? (e9.referrerPolicy = t9.referrerPolicy), e9.title ?? (e9.title = t9.title);
  }
  function cx(e9, t9) {
    e9.crossOrigin ?? (e9.crossOrigin = t9.crossOrigin), e9.referrerPolicy ?? (e9.referrerPolicy = t9.referrerPolicy), e9.integrity ?? (e9.integrity = t9.integrity);
  }
  var lx = null;
  function ux(e9, t9, n9) {
    if (lx === null) {
      var r9 = /* @__PURE__ */ new Map(), i9 = lx = /* @__PURE__ */ new Map();
      i9.set(n9, r9);
    } else i9 = lx, (r9 = i9.get(n9)) || (r9 = /* @__PURE__ */ new Map(), i9.set(n9, r9));
    if (r9.has(e9)) return r9;
    for (r9.set(e9, null), n9 = n9.getElementsByTagName(e9), i9 = 0; i9 < n9.length; i9++) {
      var a9 = n9[i9];
      if (!(a9[pr] || a9[or] || e9 === `link` && a9.getAttribute(`rel`) === `stylesheet`) && a9.namespaceURI !== `http://www.w3.org/2000/svg`) {
        var o9 = a9.getAttribute(t9) || ``;
        o9 = e9 + o9;
        var s9 = r9.get(o9);
        s9 ? s9.push(a9) : r9.set(o9, [a9]);
      }
    }
    return r9;
  }
  function dx(e9, t9, n9) {
    (e9 = e9.ownerDocument || e9).head.insertBefore(n9, t9 === `title` ? e9.querySelector(`head > title`) : null);
  }
  function fx(e9, t9) {
    return e9 === `img` && t9.src != null && t9.src !== `` && t9.onLoad == null && t9.loading !== `lazy`;
  }
  function px(e9) {
    return !(e9.type === `stylesheet` && !(e9.state.loading & 3));
  }
  function mx(e9) {
    return (e9.width || 100) * (e9.height || 100) * (typeof devicePixelRatio == `number` ? devicePixelRatio : 1) * 0.25;
  }
  function hx(e9, t9) {
    typeof t9.decode == `function` && (e9.imgCount++, t9.complete || (e9.imgBytes += mx(t9), e9.suspenseyImages.push(t9)), e9 = bx.bind(e9), t9.decode().then(e9, e9));
  }
  function gx(e9, t9, n9, r9) {
    if (n9.type === `stylesheet` && (typeof r9.media != `string` || false !== matchMedia(r9.media).matches) && !(n9.state.loading & 4)) {
      if (n9.instance === null) {
        var i9 = E8(r9.href), a9 = t9.querySelector(ex(i9));
        if (a9) {
          typeof (t9 = a9._p) == `object` && t9 && typeof t9.then == `function` && (e9.count++, e9 = yx.bind(e9), t9.then(e9, e9)), n9.state.loading |= 4, n9.instance = a9, E(a9);
          return;
        }
        a9 = t9.ownerDocument || t9, r9 = tx(r9), (i9 = y8.get(i9)) && sx(r9, i9), a9 = a9.createElement(`link`), E(a9);
        var o9 = a9;
        o9._p = new Promise(function(e10, t10) {
          o9.onload = e10, o9.onerror = t10;
        }), u6(a9, `link`, r9), n9.instance = a9;
      }
      e9.stylesheets === null && (e9.stylesheets = /* @__PURE__ */ new Map()), e9.stylesheets.set(n9, t9), (t9 = n9.state.preload) && !(n9.state.loading & 3) && (e9.count++, n9 = yx.bind(e9), t9.addEventListener(`load`, n9), t9.addEventListener(`error`, n9));
    }
  }
  var _x = 0;
  function vx(e9) {
    if (e9.count === 0 && (e9.imgCount === 0 || !e9.waitingForImages)) {
      if (e9.stylesheets) Sx(e9, e9.stylesheets);
      else if (e9.unsuspend) {
        var t9 = e9.unsuspend;
        e9.unsuspend = null, t9();
      }
    }
  }
  function yx() {
    this.count--, vx(this);
  }
  function bx() {
    this.imgCount--, vx(this);
  }
  var xx = null;
  function Sx(e9, t9) {
    e9.stylesheets = null, e9.unsuspend !== null && (e9.count++, xx = /* @__PURE__ */ new Map(), t9.forEach(Cx, e9), xx = null, yx.call(e9));
  }
  function Cx(e9, t9) {
    if (!(t9.state.loading & 4)) {
      var n9 = xx.get(e9);
      if (n9) var r9 = n9.get(null);
      else {
        n9 = /* @__PURE__ */ new Map(), xx.set(e9, n9);
        for (var i9 = e9.querySelectorAll(`link[data-precedence],style[data-precedence]`), a9 = 0; a9 < i9.length; a9++) {
          var o9 = i9[a9];
          (o9.nodeName === `LINK` || o9.getAttribute(`media`) !== `not all`) && (n9.set(o9.dataset.precedence, o9), r9 = o9);
        }
        r9 && n9.set(null, r9);
      }
      i9 = t9.instance, o9 = i9.getAttribute(`data-precedence`), (a9 = n9.get(o9) || r9) === r9 && n9.set(null, i9), n9.set(o9, i9), this.count++, r9 = yx.bind(this), i9.addEventListener(`load`, r9), i9.addEventListener(`error`, r9), a9 ? a9.parentNode.insertBefore(i9, a9.nextSibling) : (e9 = e9.nodeType === 9 ? e9.head : e9).insertBefore(i9, e9.firstChild), t9.state.loading |= 4;
    }
  }
  var wx = { $$typeof: fe, Provider: null, Consumer: null, _currentValue: tt, _currentValue2: tt, _threadCount: 0 };
  function Tx(e9, t9, n9, r9, i9, a9, o9, s9, c9) {
    this.tag = 1, this.containerInfo = e9, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Cn(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Cn(0), this.hiddenUpdates = Cn(null), this.identifierPrefix = r9, this.onUncaughtError = i9, this.onCaughtError = a9, this.onRecoverableError = o9, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = c9, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ex(e9, t9, n9, r9, i9, a9, o9, s9, c9, l9, u9, d7) {
    return e9 = new Tx(e9, t9, n9, o9, c9, l9, u9, d7, s9), t9 = 1, true === a9 && (t9 |= 24), a9 = ul(3, null, null, t9), e9.current = a9, a9.stateNode = e9, t9 = sd(), t9.refCount++, e9.pooledCache = t9, t9.refCount++, a9.memoizedState = { element: r9, isDehydrated: n9, cache: t9 }, hf(a9), e9;
  }
  function e5(e9) {
    return e9 ? e9 = cl : cl;
  }
  function t5(e9, t9, n9, r9, i9, a9) {
    i9 = e5(i9), r9.context === null ? r9.context = i9 : r9.pendingContext = i9, r9 = _f(t9), r9.payload = { element: n9 }, (a9 = a9 === void 0 ? null : a9) !== null && (r9.callback = a9), (n9 = vf(e9, r9, t9)) !== null && (x2(n9, e9, t9), yf(n9, e9, t9));
  }
  function n5(e9, t9) {
    if ((e9 = e9.memoizedState) !== null && e9.dehydrated !== null) {
      var n9 = e9.retryLane;
      e9.retryLane = n9 !== 0 && n9 < t9 ? n9 : t9;
    }
  }
  function r5(e9, t9) {
    n5(e9, t9), (e9 = e9.alternate) && n5(e9, t9);
  }
  function i5(e9) {
    if (e9.tag === 13 || e9.tag === 31) {
      var t9 = al(e9, 67108864);
      t9 !== null && x2(t9, e9, 67108864), r5(e9, 67108864);
    }
  }
  function a5(e9) {
    if (e9.tag === 13 || e9.tag === 31) {
      var t9 = v2();
      t9 = tr(t9);
      var n9 = al(e9, t9);
      n9 !== null && x2(n9, e9, t9), r5(e9, t9);
    }
  }
  var o5 = true;
  function s5(e9, t9, n9, r9) {
    var i9 = S.T;
    S.T = null;
    var a9 = C.p;
    try {
      C.p = 2, l5(e9, t9, n9, r9);
    } finally {
      C.p = a9, S.T = i9;
    }
  }
  function c5(e9, t9, n9, r9) {
    var i9 = S.T;
    S.T = null;
    var a9 = C.p;
    try {
      C.p = 8, l5(e9, t9, n9, r9);
    } finally {
      C.p = a9, S.T = i9;
    }
  }
  function l5(e9, t9, n9, r9) {
    if (o5) {
      var i9 = u5(r9);
      if (i9 === null) e6(e9, t9, r9, d5, n9), S5(e9, r9);
      else if ((function(e10, t10, n10, r10, i10) {
        switch (t10) {
          case `focusin`:
            return h5 = C5(h5, e10, t10, n10, r10, i10), true;
          case `dragenter`:
            return g5 = C5(g5, e10, t10, n10, r10, i10), true;
          case `mouseover`:
            return _5 = C5(_5, e10, t10, n10, r10, i10), true;
          case `pointerover`:
            var a10 = i10.pointerId;
            return v5.set(a10, C5(v5.get(a10) || null, e10, t10, n10, r10, i10)), true;
          case `gotpointercapture`:
            return a10 = i10.pointerId, y5.set(a10, C5(y5.get(a10) || null, e10, t10, n10, r10, i10)), true;
        }
        return false;
      })(i9, e9, t9, n9, r9)) r9.stopPropagation();
      else if (S5(e9, r9), t9 & 4 && -1 < x5.indexOf(e9)) {
        for (; i9 !== null; ) {
          var a9 = _r(i9);
          if (a9 !== null) switch (a9.tag) {
            case 3:
              if ((a9 = a9.stateNode).current.memoizedState.isDehydrated) {
                var o9 = _n(a9.pendingLanes);
                if (o9 !== 0) {
                  var s9 = a9;
                  for (s9.pendingLanes |= 2, s9.entangledLanes |= 2; o9; ) {
                    var c9 = 1 << 31 - dn(o9);
                    s9.entanglements[1] |= c9, o9 &= ~c9;
                  }
                  l3(a9), !(W & 6) && (i22 = Tt() + 500, u3(0, false));
                }
              }
              break;
            case 31:
            case 13:
              (s9 = al(a9, 2)) !== null && x2(s9, a9, 2), E2(), r5(a9, 2);
          }
          if ((a9 = u5(r9)) === null && e6(e9, t9, r9, d5, n9), a9 === i9) break;
          i9 = a9;
        }
        i9 !== null && r9.stopPropagation();
      } else e6(e9, t9, r9, null, n9);
    }
  }
  function u5(e9) {
    return e9 = ea(e9), f5(e9);
  }
  var d5 = null;
  function f5(e9) {
    if (d5 = null, (e9 = gr(e9)) !== null) {
      var t9 = l2(e9);
      if (t9 === null) e9 = null;
      else {
        var n9 = t9.tag;
        if (n9 === 13) {
          if ((e9 = u2(t9)) !== null) return e9;
          e9 = null;
        } else if (n9 === 31) {
          if ((e9 = d2(t9)) !== null) return e9;
          e9 = null;
        } else if (n9 === 3) {
          if (t9.stateNode.current.memoizedState.isDehydrated) return t9.tag === 3 ? t9.stateNode.containerInfo : null;
          e9 = null;
        } else t9 !== e9 && (e9 = null);
      }
    }
    return d5 = e9, null;
  }
  function p5(e9) {
    switch (e9) {
      case `beforetoggle`:
      case `cancel`:
      case `click`:
      case `close`:
      case `contextmenu`:
      case `copy`:
      case `cut`:
      case `auxclick`:
      case `dblclick`:
      case `dragend`:
      case `dragstart`:
      case `drop`:
      case `focusin`:
      case `focusout`:
      case `input`:
      case `invalid`:
      case `keydown`:
      case `keypress`:
      case `keyup`:
      case `mousedown`:
      case `mouseup`:
      case `paste`:
      case `pause`:
      case `play`:
      case `pointercancel`:
      case `pointerdown`:
      case `pointerup`:
      case `ratechange`:
      case `reset`:
      case `seeked`:
      case `submit`:
      case `toggle`:
      case `touchcancel`:
      case `touchend`:
      case `touchstart`:
      case `volumechange`:
      case `change`:
      case `selectionchange`:
      case `textInput`:
      case `compositionstart`:
      case `compositionend`:
      case `compositionupdate`:
      case `beforeblur`:
      case `afterblur`:
      case `beforeinput`:
      case `blur`:
      case `fullscreenchange`:
      case `fullscreenerror`:
      case `focus`:
      case `hashchange`:
      case `popstate`:
      case `select`:
      case `selectstart`:
        return 2;
      case `drag`:
      case `dragenter`:
      case `dragexit`:
      case `dragleave`:
      case `dragover`:
      case `mousemove`:
      case `mouseout`:
      case `mouseover`:
      case `pointermove`:
      case `pointerout`:
      case `pointerover`:
      case `resize`:
      case `scroll`:
      case `touchmove`:
      case `wheel`:
      case `mouseenter`:
      case `mouseleave`:
      case `pointerenter`:
      case `pointerleave`:
        return 8;
      case `message`:
        switch (Et()) {
          case en:
            return 2;
          case tn:
            return 8;
          case nn:
          case rn:
            return 32;
          case an:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var m5 = false, h5 = null, g5 = null, _5 = null, v5 = /* @__PURE__ */ new Map(), y5 = /* @__PURE__ */ new Map(), b5 = [], x5 = `mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset`.split(` `);
  function S5(e9, t9) {
    switch (e9) {
      case `focusin`:
      case `focusout`:
        h5 = null;
        break;
      case `dragenter`:
      case `dragleave`:
        g5 = null;
        break;
      case `mouseover`:
      case `mouseout`:
        _5 = null;
        break;
      case `pointerover`:
      case `pointerout`:
        v5.delete(t9.pointerId);
        break;
      case `gotpointercapture`:
      case `lostpointercapture`:
        y5.delete(t9.pointerId);
    }
  }
  function C5(e9, t9, n9, r9, i9, a9) {
    return e9 === null || e9.nativeEvent !== a9 ? (e9 = { blockedOn: t9, domEventName: n9, eventSystemFlags: r9, nativeEvent: a9, targetContainers: [i9] }, t9 !== null && (t9 = _r(t9)) !== null && i5(t9)) : (e9.eventSystemFlags |= r9, t9 = e9.targetContainers, i9 !== null && t9.indexOf(i9) === -1 && t9.push(i9)), e9;
  }
  function w5(e9) {
    var t9 = gr(e9.target);
    if (t9 !== null) {
      var n9 = l2(t9);
      if (n9 !== null) {
        if ((t9 = n9.tag) === 13) {
          if ((t9 = u2(n9)) !== null) {
            e9.blockedOn = t9, ir(e9.priority, function() {
              a5(n9);
            });
            return;
          }
        } else if (t9 === 31) {
          if ((t9 = d2(n9)) !== null) {
            e9.blockedOn = t9, ir(e9.priority, function() {
              a5(n9);
            });
            return;
          }
        } else if (t9 === 3 && n9.stateNode.current.memoizedState.isDehydrated) {
          e9.blockedOn = n9.tag === 3 ? n9.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e9.blockedOn = null;
  }
  function T5(e9) {
    if (e9.blockedOn !== null) return false;
    for (var t9 = e9.targetContainers; 0 < t9.length; ) {
      var n9 = u5(e9.nativeEvent);
      if (n9 === null) {
        n9 = e9.nativeEvent;
        var r9 = new n9.constructor(n9.type, n9);
        Ei = r9, n9.target.dispatchEvent(r9), Ei = null;
      } else return (t9 = _r(n9)) !== null && i5(t9), e9.blockedOn = n9, false;
      t9.shift();
    }
    return true;
  }
  function E5(e9, t9, n9) {
    T5(e9) && n9.delete(t9);
  }
  function e7() {
    m5 = false, h5 !== null && T5(h5) && (h5 = null), g5 !== null && T5(g5) && (g5 = null), _5 !== null && T5(_5) && (_5 = null), v5.forEach(E5), y5.forEach(E5);
  }
  function t7(e9, t9) {
    e9.blockedOn === t9 && (e9.blockedOn = null, m5 || (m5 = true, w.unstable_scheduleCallback(w.unstable_NormalPriority, e7)));
  }
  var n7 = null;
  function r7(e9) {
    n7 !== e9 && (n7 = e9, w.unstable_scheduleCallback(w.unstable_NormalPriority, function() {
      n7 === e9 && (n7 = null);
      for (var t9 = 0; t9 < e9.length; t9 += 3) {
        var n9 = e9[t9], r9 = e9[t9 + 1], i9 = e9[t9 + 2];
        if (typeof r9 != `function`) {
          if (f5(r9 || n9) === null) continue;
          break;
        }
        var a9 = _r(n9);
        a9 !== null && (e9.splice(t9, 3), t9 -= 3, wh(a9, { pending: true, data: i9, method: n9.method, action: r9 }, r9, i9));
      }
    }));
  }
  function i7(e9) {
    function t9(t10) {
      return t7(t10, e9);
    }
    h5 !== null && t7(h5, e9), g5 !== null && t7(g5, e9), _5 !== null && t7(_5, e9), v5.forEach(t9), y5.forEach(t9);
    for (var n9 = 0; n9 < b5.length; n9++) {
      var r9 = b5[n9];
      r9.blockedOn === e9 && (r9.blockedOn = null);
    }
    for (; 0 < b5.length && (n9 = b5[0]).blockedOn === null; ) w5(n9), n9.blockedOn === null && b5.shift();
    if ((n9 = (e9.ownerDocument || e9).$$reactFormReplay) != null) for (r9 = 0; r9 < n9.length; r9 += 3) {
      var i9 = n9[r9], a9 = n9[r9 + 1], o9 = i9[sr] || null;
      if (typeof a9 == `function`) o9 || r7(n9);
      else if (o9) {
        var s9 = null;
        if (a9 && a9.hasAttribute(`formAction`)) {
          if (i9 = a9, o9 = a9[sr] || null) s9 = o9.formAction;
          else if (f5(i9) !== null) continue;
        } else s9 = o9.action;
        typeof s9 == `function` ? n9[r9 + 1] = s9 : (n9.splice(r9, 3), r9 -= 3), r7(n9);
      }
    }
  }
  function a7() {
    function e9(e10) {
      e10.canIntercept && e10.info === `react-transition` && e10.intercept({ handler: function() {
        return new Promise(function(e11) {
          return i9 = e11;
        });
      }, focusReset: `manual`, scroll: `manual` });
    }
    function t9() {
      i9 !== null && (i9(), i9 = null), r9 || setTimeout(n9, 20);
    }
    function n9() {
      if (!r9 && !navigation.transition) {
        var e10 = navigation.currentEntry;
        e10 && e10.url != null && navigation.navigate(e10.url, { state: e10.getState(), info: `react-transition`, history: `replace` });
      }
    }
    if (typeof navigation == `object`) {
      var r9 = false, i9 = null;
      return navigation.addEventListener(`navigate`, e9), navigation.addEventListener(`navigatesuccess`, t9), navigation.addEventListener(`navigateerror`, t9), setTimeout(n9, 100), function() {
        r9 = true, navigation.removeEventListener(`navigate`, e9), navigation.removeEventListener(`navigatesuccess`, t9), navigation.removeEventListener(`navigateerror`, t9), i9 !== null && (i9(), i9 = null);
      };
    }
  }
  function o7(e9) {
    this._internalRoot = e9;
  }
  function s7(e9) {
    this._internalRoot = e9;
  }
  s7.prototype.render = o7.prototype.render = function(e9) {
    var t9 = this._internalRoot;
    if (t9 === null) throw Error(s2(409));
    t5(t9.current, v2(), e9, t9, null, null);
  }, s7.prototype.unmount = o7.prototype.unmount = function() {
    var e9 = this._internalRoot;
    if (e9 !== null) {
      this._internalRoot = null;
      var t9 = e9.containerInfo;
      t5(e9.current, 2, null, e9, null, null), E2(), t9[cr] = null;
    }
  }, s7.prototype.unstable_scheduleHydration = function(e9) {
    if (e9) {
      var t9 = rr();
      e9 = { blockedOn: null, target: e9, priority: t9 };
      for (var n9 = 0; n9 < b5.length && t9 !== 0 && t9 < b5[n9].priority; n9++) ;
      b5.splice(n9, 0, e9), n9 === 0 && w5(e9);
    }
  };
  var c7 = t2.version;
  if (c7 !== `19.3.1`) throw Error(s2(527, c7, `19.3.1`));
  C.findDOMNode = function(e9) {
    var t9 = e9._reactInternals;
    if (t9 === void 0) throw typeof e9.render == `function` ? Error(s2(188)) : (e9 = Object.keys(e9).join(`,`), Error(s2(268, e9)));
    return e9 = (function(e10) {
      var t10 = e10.alternate;
      if (!t10) {
        if ((t10 = l2(e10)) === null) throw Error(s2(188));
        return t10 === e10 ? e10 : null;
      }
      for (var n9 = e10, r9 = t10; ; ) {
        var i9 = n9.return;
        if (i9 === null) break;
        var a9 = i9.alternate;
        if (a9 === null) {
          if ((r9 = i9.return) !== null) {
            n9 = r9;
            continue;
          }
          break;
        }
        if (i9.child === a9.child) {
          for (a9 = i9.child; a9; ) {
            if (a9 === n9) return f(i9), e10;
            if (a9 === r9) return f(i9), t10;
            a9 = a9.sibling;
          }
          throw Error(s2(188));
        }
        if (n9.return !== r9.return) n9 = i9, r9 = a9;
        else {
          for (var o9 = false, c9 = i9.child; c9; ) {
            if (c9 === n9) {
              o9 = true, n9 = i9, r9 = a9;
              break;
            }
            if (c9 === r9) {
              o9 = true, r9 = i9, n9 = a9;
              break;
            }
            c9 = c9.sibling;
          }
          if (!o9) {
            for (c9 = a9.child; c9; ) {
              if (c9 === n9) {
                o9 = true, n9 = a9, r9 = i9;
                break;
              }
              if (c9 === r9) {
                o9 = true, r9 = a9, n9 = i9;
                break;
              }
              c9 = c9.sibling;
            }
            if (!o9) throw Error(s2(189));
          }
        }
        if (n9.alternate !== r9) throw Error(s2(190));
      }
      if (n9.tag !== 3) throw Error(s2(188));
      return n9.stateNode.current === n9 ? e10 : t10;
    })(t9), e9 = e9 === null ? null : p(e9), e9 = e9 === null ? null : e9.stateNode;
  };
  var l7 = { bundleType: 0, version: `19.3.1`, rendererPackageName: `react-dom`, currentDispatcherRef: S, reconcilerVersion: `19.3.1` };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u`) {
    var u7 = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!u7.isDisabled && u7.supportsFiber) try {
      cn = u7.inject(l7), ln = u7;
    } catch {
    }
  }
  e2.createRoot = function(e9, t9) {
    if (!c2(e9)) throw Error(s2(299));
    var n9 = false, r9 = ``, i9 = bg, a9 = xg, o9 = Sg;
    return t9 != null && (true === t9.unstable_strictMode && (n9 = true), t9.identifierPrefix !== void 0 && (r9 = t9.identifierPrefix), t9.onUncaughtError !== void 0 && (i9 = t9.onUncaughtError), t9.onCaughtError !== void 0 && (a9 = t9.onCaughtError), t9.onRecoverableError !== void 0 && (o9 = t9.onRecoverableError)), t9 = Ex(e9, 1, false, null, null, n9, r9, null, i9, a9, o9, a7), e9[cr] = t9.current, T3(e9), new o7(t9);
  }, e2.hydrateRoot = function(e9, t9, n9) {
    if (!c2(e9)) throw Error(s2(299));
    var r9 = false, i9 = ``, a9 = bg, o9 = xg, l9 = Sg, u9 = null;
    return n9 != null && (true === n9.unstable_strictMode && (r9 = true), n9.identifierPrefix !== void 0 && (i9 = n9.identifierPrefix), n9.onUncaughtError !== void 0 && (a9 = n9.onUncaughtError), n9.onCaughtError !== void 0 && (o9 = n9.onCaughtError), n9.onRecoverableError !== void 0 && (l9 = n9.onRecoverableError), n9.formState !== void 0 && (u9 = n9.formState)), t9 = Ex(e9, 1, true, t9, n9 ?? null, r9, i9, u9, a9, o9, l9, a7), t9.context = e5(null), n9 = t9.current, r9 = v2(), r9 = tr(r9), i9 = _f(r9), i9.callback = null, vf(n9, i9, r9), n9 = r9, t9.current.lanes = n9, wn(t9, n9), l3(t9), e9[cr] = t9.current, T3(e9), new s7(t9);
  }, e2.version = `19.3.1`;
})), s = e(t(((e2, t2) => {
  function n2() {
    if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < `u` && typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE == `function`) try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n2);
    } catch (e3) {
      console.error(e3);
    }
  }
  n2(), t2.exports = o();
}))()), c = s.createRoot, l = s.hydrateRoot, u = s.version, d = Reflect.get(s, `default`) ?? s;
export {
  c as createRoot,
  d as default,
  l as hydrateRoot,
  u as version
};
