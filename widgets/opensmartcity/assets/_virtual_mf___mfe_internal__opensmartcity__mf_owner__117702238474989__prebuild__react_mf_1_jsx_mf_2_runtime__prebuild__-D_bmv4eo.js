import { r, t } from "./rolldown-runtime-BLXQ4ufn.js";
var n = t(((r2) => {
  var t2 = /* @__PURE__ */ Symbol.for(`react.transitional.element`);
  function n2(r3, n3, e2) {
    var i2 = null;
    if (e2 !== void 0 && (i2 = `` + e2), n3.key !== void 0 && (i2 = `` + n3.key), `key` in n3) for (var a2 in e2 = {}, n3) a2 !== `key` && (e2[a2] = n3[a2]);
    else e2 = n3;
    return n3 = e2.ref, { $$typeof: t2, type: r3, key: i2, ref: n3 === void 0 ? null : n3, props: e2 };
  }
  r2.Fragment = /* @__PURE__ */ Symbol.for(`react.fragment`), r2.jsx = n2, r2.jsxs = n2;
})), e = r(t(((r2, t2) => {
  t2.exports = n();
}))()), i = Reflect.get(e, `default`) ?? e, a = i.Fragment, o = i.jsx, s = i.jsxs;
export {
  a as Fragment,
  i as default,
  o as jsx,
  s as jsxs
};
