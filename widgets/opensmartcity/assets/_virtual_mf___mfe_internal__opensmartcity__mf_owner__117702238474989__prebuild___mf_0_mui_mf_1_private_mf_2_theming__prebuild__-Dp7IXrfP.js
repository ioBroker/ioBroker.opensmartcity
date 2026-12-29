import { n } from "./rolldown-runtime-BLXQ4ufn.js";
import { C as t, _ as e, i, l } from "./_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js";
var a = l(null);
function o() {
  return e(a);
}
function s(n2) {
  let { children: e2, theme: l2 } = n2, s2 = o(), c2 = t(() => s2 === null ? { ...l2 } : (function(n3, t2) {
    return typeof t2 == `function` ? t2(n3) : { ...n3, ...t2 };
  })(s2, l2), [l2, s2]);
  return i(a.Provider, { value: c2, children: e2 });
}
var c = n({ ThemeProvider: () => s, useTheme: () => o }), r = c.ThemeProvider, u = c.useTheme, d = Reflect.get(c, `default`) ?? c;
export {
  r as ThemeProvider,
  d as default,
  u as useTheme
};
