import { n as e } from "./rolldown-runtime-BLXQ4ufn.js";
import { A as t, a as n, g as r, w as i } from "./_virtual_mf___mfe_internal__opensmartcity__mf_owner__228900398095717__loadShare__shared-B3MXDj4a.js";
var a = r(null);
function o() {
  return i(a);
}
function s(e2, t2) {
  return typeof t2 == `function` ? t2(e2) : { ...e2, ...t2 };
}
function c(e2) {
  let { children: r2, theme: i2 } = e2, c2 = o(), l2 = t(() => c2 === null ? { ...i2 } : s(c2, i2), [i2, c2]);
  return n(a.Provider, { value: l2, children: r2 });
}
var l = e({ ThemeProvider: () => c, useTheme: () => o }), u = l, d = u.ThemeProvider, f = u.useTheme, p = Reflect.get(l, `default`) ?? l;
export {
  d as ThemeProvider,
  p as default,
  f as useTheme
};
