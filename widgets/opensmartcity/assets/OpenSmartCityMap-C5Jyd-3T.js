import { r as e, t } from "./rolldown-runtime-BLXQ4ufn.js";
import { d as s, i as fr, m as i } from "./_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js";
var a = t(((e19, t7) => {
  t7.exports = `SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED`;
})), o = t(((e19, t7) => {
  var n7 = a();
  function r7() {
  }
  function i7() {
  }
  i7.resetWarningCache = r7, t7.exports = function() {
    function e20(e21, t10, r9, i9, a9, o7) {
      if (o7 !== n7) {
        var s7 = Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
        throw s7.name = `Invariant Violation`, s7;
      }
    }
    e20.isRequired = e20;
    function t9() {
      return e20;
    }
    var a7 = { array: e20, bigint: e20, bool: e20, func: e20, number: e20, object: e20, string: e20, symbol: e20, any: e20, arrayOf: t9, element: e20, elementType: e20, instanceOf: t9, node: e20, objectOf: t9, oneOf: t9, oneOfType: t9, shape: t9, exact: t9, checkPropTypes: i7, resetWarningCache: r7 };
    return a7.PropTypes = a7, a7;
  };
})), n = e(t(((e19, t7) => {
  t7.exports = o()();
}))(), 1), c = { ADD: `add`, REMOVE: `remove` }, l = { PROPERTYCHANGE: `propertychange` };
function u(e19) {
  for (let t7 in e19) delete e19[t7];
}
function d(e19) {
  let t7;
  for (t7 in e19) return false;
  return !t7;
}
function f(e19, t7, n7, r7, i7) {
  if (i7) {
    let i9 = n7;
    n7 = function(a9) {
      return e19.removeEventListener(t7, n7), i9.call(r7 ?? this, a9);
    };
  } else r7 && r7 !== e19 && (n7 = n7.bind(r7));
  let a7 = { target: e19, type: t7, listener: n7 };
  return e19.addEventListener(t7, n7), a7;
}
function p(e19, t7, n7, r7) {
  return f(e19, t7, n7, r7, true);
}
function m(e19) {
  e19 && e19.target && (e19.target.removeEventListener(e19.type, e19.listener), u(e19));
}
var h = { CHANGE: `change`, ERROR: `error`, BLUR: `blur`, CLEAR: `clear`, CONTEXTMENU: `contextmenu`, CLICK: `click`, DBLCLICK: `dblclick`, DRAGENTER: `dragenter`, DRAGOVER: `dragover`, DROP: `drop`, FOCUS: `focus`, KEYDOWN: `keydown`, KEYPRESS: `keypress`, KEYUP: `keyup`, LOAD: `load`, RESIZE: `resize`, TOUCHMOVE: `touchmove`, WHEEL: `wheel` }, g = class {
  constructor() {
    this.disposed = false;
  }
  dispose() {
    this.disposed || (this.disposed = true, this.disposeInternal());
  }
  disposeInternal() {
  }
};
function _(e19, t7) {
  return e19 > t7 ? 1 : e19 < t7 ? -1 : 0;
}
function v(e19, t7) {
  return e19 < t7 ? 1 : e19 > t7 ? -1 : 0;
}
function y(e19, t7, n7) {
  if (e19[0] <= t7) return 0;
  let r7 = e19.length;
  if (t7 <= e19[r7 - 1]) return r7 - 1;
  if (typeof n7 == `function`) {
    for (let i7 = 1; i7 < r7; ++i7) {
      let r9 = e19[i7];
      if (r9 === t7) return i7;
      if (r9 < t7) return n7(t7, e19[i7 - 1], r9) > 0 ? i7 - 1 : i7;
    }
    return r7 - 1;
  }
  if (n7 > 0) {
    for (let n9 = 1; n9 < r7; ++n9) if (e19[n9] < t7) return n9 - 1;
    return r7 - 1;
  }
  if (n7 < 0) {
    for (let n9 = 1; n9 < r7; ++n9) if (e19[n9] <= t7) return n9;
    return r7 - 1;
  }
  for (let n9 = 1; n9 < r7; ++n9) {
    if (e19[n9] == t7) return n9;
    if (e19[n9] < t7) return e19[n9 - 1] - t7 < t7 - e19[n9] ? n9 - 1 : n9;
  }
  return r7 - 1;
}
function b(e19, t7, n7) {
  for (; t7 < n7; ) {
    let r7 = e19[t7];
    e19[t7] = e19[n7], e19[n7] = r7, ++t7, --n7;
  }
}
function x(e19, t7) {
  let n7 = Array.isArray(t7) ? t7 : [t7], r7 = n7.length;
  for (let t9 = 0; t9 < r7; t9++) e19[e19.length] = n7[t9];
}
function S(e19, t7) {
  let n7 = e19.length;
  if (n7 !== t7.length) return false;
  for (let r7 = 0; r7 < n7; r7++) if (e19[r7] !== t7[r7]) return false;
  return true;
}
function C() {
  throw Error(`Unimplemented abstract method.`);
}
var w = 0;
function T(e19) {
  return e19.ol_uid || (e19.ol_uid = String(++w));
}
function E(e19) {
  return !!e19 && typeof e19.then == `function` && typeof e19.catch == `function`;
}
function D() {
  return true;
}
function O() {
  return false;
}
function k() {
}
function A(e19) {
  let t7, n7, r7;
  return function() {
    let i7 = Array.prototype.slice.call(arguments);
    return n7 && this === r7 && S(i7, n7) || (r7 = this, n7 = i7, t7 = e19.apply(this, i7)), t7;
  };
}
var j = class {
  constructor(e19) {
    this.propagationStopped, this.defaultPrevented, this.type = e19, this.target = null;
  }
  preventDefault() {
    this.defaultPrevented = true;
  }
  stopPropagation() {
    this.propagationStopped = true;
  }
}, M = class extends g {
  constructor(e19) {
    super(), this.eventTarget_ = e19, this.pendingRemovals_ = null, this.dispatching_ = null, this.listeners_ = null;
  }
  addEventListener(e19, t7) {
    if (!e19 || !t7) return;
    let n7 = this.listeners_ || (this.listeners_ = {}), r7 = n7[e19] || (n7[e19] = []);
    r7.includes(t7) || r7.push(t7);
  }
  dispatchEvent(e19) {
    let t7 = typeof e19 == `string`, n7 = t7 ? e19 : e19.type, r7 = this.listeners_ && this.listeners_[n7];
    if (!r7) return;
    let i7 = t7 ? new j(e19) : e19;
    i7.target || (i7.target = this.eventTarget_ || this);
    let a7 = this.dispatching_ || (this.dispatching_ = {}), o7 = this.pendingRemovals_ || (this.pendingRemovals_ = {}), s7;
    n7 in a7 || (a7[n7] = 0, o7[n7] = 0), ++a7[n7];
    for (let e20 = 0, t9 = r7.length; e20 < t9; ++e20) if ((s7 = `handleEvent` in r7[e20] ? r7[e20].handleEvent(i7) : r7[e20].call(this, i7)) === false || i7.propagationStopped) {
      s7 = false;
      break;
    }
    if (--a7[n7] === 0) {
      let e20 = o7[n7];
      for (delete o7[n7]; e20--; ) this.removeEventListener(n7, k);
      delete a7[n7];
    }
    return s7;
  }
  disposeInternal() {
    this.listeners_ && u(this.listeners_);
  }
  getListeners(e19) {
    return this.listeners_ && this.listeners_[e19] || void 0;
  }
  hasListener(e19) {
    return this.listeners_ ? e19 ? e19 in this.listeners_ : Object.keys(this.listeners_).length > 0 : false;
  }
  removeEventListener(e19, t7) {
    if (!this.listeners_) return;
    let n7 = this.listeners_[e19];
    if (!n7) return;
    let r7 = n7.indexOf(t7);
    r7 !== -1 && (this.pendingRemovals_ && e19 in this.pendingRemovals_ ? (n7[r7] = k, ++this.pendingRemovals_[e19]) : (n7.splice(r7, 1), n7.length === 0 && delete this.listeners_[e19]));
  }
}, ee = class extends M {
  constructor() {
    super(), this.on = this.onInternal, this.once = this.onceInternal, this.un = this.unInternal, this.revision_ = 0;
  }
  changed() {
    ++this.revision_, this.dispatchEvent(h.CHANGE);
  }
  getRevision() {
    return this.revision_;
  }
  onInternal(e19, t7) {
    if (Array.isArray(e19)) {
      let n7 = e19.length, r7 = Array(n7);
      for (let i7 = 0; i7 < n7; ++i7) r7[i7] = f(this, e19[i7], t7);
      return r7;
    }
    return f(this, e19, t7);
  }
  onceInternal(e19, t7) {
    let n7;
    if (Array.isArray(e19)) {
      let r7 = e19.length;
      n7 = Array(r7);
      for (let i7 = 0; i7 < r7; ++i7) n7[i7] = p(this, e19[i7], t7);
    } else n7 = p(this, e19, t7);
    return t7.ol_key = n7, n7;
  }
  unInternal(e19, t7) {
    let n7 = t7.ol_key;
    if (n7) {
      if (Array.isArray(n7)) for (let e20 = 0, t9 = n7.length; e20 < t9; ++e20) m(n7[e20]);
      else m(n7);
    } else if (Array.isArray(e19)) for (let n9 = 0, r7 = e19.length; n9 < r7; ++n9) this.removeEventListener(e19[n9], t7);
    else this.removeEventListener(e19, t7);
  }
};
ee.prototype.on, ee.prototype.once, ee.prototype.un;
var te = class extends j {
  constructor(e19, t7, n7) {
    super(e19), this.key = t7, this.oldValue = n7;
  }
}, ne = class extends ee {
  constructor(e19) {
    super(), this.on, this.once, this.un, T(this), this.values_ = null, e19 !== void 0 && this.setProperties(e19);
  }
  get(e19) {
    let t7;
    return this.values_ && this.values_.hasOwnProperty(e19) && (t7 = this.values_[e19]), t7;
  }
  getKeys() {
    return this.values_ && Object.keys(this.values_) || [];
  }
  getProperties() {
    return this.values_ && Object.assign({}, this.values_) || {};
  }
  getPropertiesInternal() {
    return this.values_;
  }
  hasProperties() {
    return !!this.values_;
  }
  notify(e19, t7) {
    let n7;
    n7 = `change:${e19}`, this.hasListener(n7) && this.dispatchEvent(new te(n7, e19, t7)), n7 = l.PROPERTYCHANGE, this.hasListener(n7) && this.dispatchEvent(new te(n7, e19, t7));
  }
  addChangeListener(e19, t7) {
    this.addEventListener(`change:${e19}`, t7);
  }
  removeChangeListener(e19, t7) {
    this.removeEventListener(`change:${e19}`, t7);
  }
  set(e19, t7, n7) {
    let r7 = this.values_ || (this.values_ = {});
    if (n7) r7[e19] = t7;
    else {
      let n9 = r7[e19];
      r7[e19] = t7, n9 !== t7 && this.notify(e19, n9);
    }
  }
  setProperties(e19, t7) {
    for (let n7 in e19) this.set(n7, e19[n7], t7);
  }
  applyProperties(e19) {
    e19.values_ && Object.assign(this.values_ || (this.values_ = {}), e19.values_);
  }
  unset(e19, t7) {
    if (this.values_ && e19 in this.values_) {
      let n7 = this.values_[e19];
      delete this.values_[e19], d(this.values_) && (this.values_ = null), t7 || this.notify(e19, n7);
    }
  }
}, re = { LENGTH: `length` }, ie = class extends j {
  constructor(e19, t7, n7) {
    super(e19), this.element = t7, this.index = n7;
  }
}, N = class extends ne {
  constructor(e19, t7) {
    if (super(), this.on, this.once, this.un, t7 || (t7 = {}), this.unique_ = !!t7.unique, this.array_ = e19 ?? [], this.unique_) for (let e20 = 1, t9 = this.array_.length; e20 < t9; ++e20) this.assertUnique_(this.array_[e20], e20);
    this.updateLength_();
  }
  clear() {
    for (; this.getLength() > 0; ) this.pop();
  }
  extend(e19) {
    for (let t7 = 0, n7 = e19.length; t7 < n7; ++t7) this.push(e19[t7]);
    return this;
  }
  forEach(e19) {
    let t7 = this.array_;
    for (let n7 = 0, r7 = t7.length; n7 < r7; ++n7) e19(t7[n7], n7, t7);
  }
  getArray() {
    return this.array_;
  }
  item(e19) {
    return this.array_[e19];
  }
  getLength() {
    return this.get(re.LENGTH);
  }
  insertAt(e19, t7) {
    if (e19 < 0 || e19 > this.getLength()) throw Error(`Index out of bounds: ` + e19);
    this.unique_ && this.assertUnique_(t7), this.array_.splice(e19, 0, t7), this.updateLength_(), this.dispatchEvent(new ie(c.ADD, t7, e19));
  }
  pop() {
    return this.removeAt(this.getLength() - 1);
  }
  push(e19) {
    let t7 = this.getLength();
    return this.insertAt(t7, e19), this.getLength();
  }
  remove(e19) {
    let t7 = this.array_;
    for (let n7 = 0, r7 = t7.length; n7 < r7; ++n7) if (t7[n7] === e19) return this.removeAt(n7);
  }
  removeAt(e19) {
    if (e19 < 0 || e19 >= this.getLength()) return;
    let t7 = this.array_[e19];
    return this.array_.splice(e19, 1), this.updateLength_(), this.dispatchEvent(new ie(c.REMOVE, t7, e19)), t7;
  }
  setAt(e19, t7) {
    if (e19 >= this.getLength()) {
      this.insertAt(e19, t7);
      return;
    }
    if (e19 < 0) throw Error(`Index out of bounds: ` + e19);
    this.unique_ && this.assertUnique_(t7, e19);
    let n7 = this.array_[e19];
    this.array_[e19] = t7, this.dispatchEvent(new ie(c.REMOVE, n7, e19)), this.dispatchEvent(new ie(c.ADD, t7, e19));
  }
  updateLength_() {
    this.set(re.LENGTH, this.array_.length);
  }
  assertUnique_(e19, t7) {
    let n7 = this.array_;
    for (let r7 = 0, i7 = n7.length; r7 < i7; ++r7) if (n7[r7] === e19 && r7 !== t7) throw Error(`Duplicate item added to a unique collection`);
  }
};
function P(e19, t7) {
  if (!e19) throw Error(t7);
}
var ae = class e2 extends ne {
  constructor(e19) {
    super(), this.on, this.once, this.un, this.id_ = void 0, this.geometryName_ = `geometry`, this.style_ = null, this.styleFunction_ = void 0, this.geometryChangeKey_ = null, this.addChangeListener(this.geometryName_, this.handleGeometryChanged_), e19 && (typeof e19.getSimplifiedGeometry == `function` ? this.setGeometry(e19) : this.setProperties(e19));
  }
  clone() {
    let t7 = new e2(), n7 = this.geometryName_;
    t7.setGeometryName(n7);
    let r7 = this.getPropertiesInternal();
    if (r7) {
      let e19 = this.getGeometry();
      for (let i9 in r7) i9 === n7 && e19 ? t7.set(i9, e19.clone()) : t7.set(i9, r7[i9], true);
    }
    let i7 = this.getStyle();
    return i7 && t7.setStyle(i7), t7;
  }
  getGeometry() {
    return this.get(this.geometryName_);
  }
  getId() {
    return this.id_;
  }
  getGeometryName() {
    return this.geometryName_;
  }
  getStyle() {
    return this.style_;
  }
  getStyleFunction() {
    return this.styleFunction_;
  }
  handleGeometryChange_() {
    this.changed();
  }
  handleGeometryChanged_() {
    this.geometryChangeKey_ && (this.geometryChangeKey_ = (m(this.geometryChangeKey_), null));
    let e19 = this.getGeometry();
    e19 && (this.geometryChangeKey_ = f(e19, h.CHANGE, this.handleGeometryChange_, this)), this.changed();
  }
  setGeometry(e19) {
    this.set(this.geometryName_, e19);
  }
  setStyle(e19) {
    this.style_ = e19 ?? null, this.styleFunction_ = e19 ? (function(e20) {
      if (typeof e20 == `function`) return e20;
      let t7;
      return Array.isArray(e20) ? t7 = e20 : (P(typeof e20.getZIndex == `function`, "Expected an `ol/style/Style` or an array of `ol/style/Style.js`"), t7 = [e20]), function() {
        return t7;
      };
    })(e19) : void 0, this.changed();
  }
  setId(e19) {
    this.id_ = e19, this.changed();
  }
  setGeometryName(e19) {
    e19 !== this.geometryName_ && (this.removeChangeListener(this.geometryName_, this.handleGeometryChanged_), this.geometryName_ = e19, this.addChangeListener(this.geometryName_, this.handleGeometryChanged_), this.handleGeometryChanged_());
  }
}, F = { UNKNOWN: 0, INTERSECTING: 1, ABOVE: 2, RIGHT: 4, BELOW: 8, LEFT: 16 };
function oe(e19) {
  let t7 = me();
  for (let n7 = 0, r7 = e19.length; n7 < r7; ++n7) rt(t7, e19[n7]);
  return t7;
}
function se(e19, t7, n7) {
  return n7 ? (n7[0] = e19[0] - t7, n7[1] = e19[1] - t7, n7[2] = e19[2] + t7, n7[3] = e19[3] + t7, n7) : [e19[0] - t7, e19[1] - t7, e19[2] + t7, e19[3] + t7];
}
function ce(e19, t7) {
  return t7 ? (t7[0] = e19[0], t7[1] = e19[1], t7[2] = e19[2], t7[3] = e19[3], t7) : e19.slice();
}
function le(e19, t7, n7) {
  let r7, i7;
  return r7 = t7 < e19[0] ? e19[0] - t7 : e19[2] < t7 ? t7 - e19[2] : 0, i7 = n7 < e19[1] ? e19[1] - n7 : e19[3] < n7 ? n7 - e19[3] : 0, r7 * r7 + i7 * i7;
}
function ue(e19, t7) {
  return fe(e19, t7[0], t7[1]);
}
function de(e19, t7) {
  return e19[0] <= t7[0] && t7[2] <= e19[2] && e19[1] <= t7[1] && t7[3] <= e19[3];
}
function fe(e19, t7, n7) {
  return e19[0] <= t7 && t7 <= e19[2] && e19[1] <= n7 && n7 <= e19[3];
}
function pe(e19, t7) {
  let n7 = e19[0], r7 = e19[1], i7 = e19[2], a7 = e19[3], o7 = t7[0], s7 = t7[1], c7 = F.UNKNOWN;
  return o7 < n7 ? c7 |= F.LEFT : o7 > i7 && (c7 |= F.RIGHT), s7 < r7 ? c7 |= F.BELOW : s7 > a7 && (c7 |= F.ABOVE), c7 === F.UNKNOWN && (c7 = F.INTERSECTING), c7;
}
function me() {
  return [1 / 0, 1 / 0, -1 / 0, -1 / 0];
}
function he(e19, t7, n7, r7, i7) {
  return i7 ? (i7[0] = e19, i7[1] = t7, i7[2] = n7, i7[3] = r7, i7) : [e19, t7, n7, r7];
}
function ge(e19) {
  return he(1 / 0, 1 / 0, -1 / 0, -1 / 0, e19);
}
function _e(e19, t7) {
  let n7 = e19[0], r7 = e19[1];
  return he(n7, r7, n7, r7, t7);
}
function et(e19, t7, n7, r7, i7) {
  return it(ge(i7), e19, t7, n7, r7);
}
function tt(e19, t7) {
  return e19[0] == t7[0] && e19[2] == t7[2] && e19[1] == t7[1] && e19[3] == t7[3];
}
function nt(e19, t7) {
  return t7[0] < e19[0] && (e19[0] = t7[0]), t7[2] > e19[2] && (e19[2] = t7[2]), t7[1] < e19[1] && (e19[1] = t7[1]), t7[3] > e19[3] && (e19[3] = t7[3]), e19;
}
function rt(e19, t7) {
  t7[0] < e19[0] && (e19[0] = t7[0]), t7[0] > e19[2] && (e19[2] = t7[0]), t7[1] < e19[1] && (e19[1] = t7[1]), t7[1] > e19[3] && (e19[3] = t7[1]);
}
function it(e19, t7, n7, r7, i7) {
  for (; n7 < r7; n7 += i7) at(e19, t7[n7], t7[n7 + 1]);
  return e19;
}
function at(e19, t7, n7) {
  e19[0] = Math.min(e19[0], t7), e19[1] = Math.min(e19[1], n7), e19[2] = Math.max(e19[2], t7), e19[3] = Math.max(e19[3], n7);
}
function ot(e19, t7) {
  let n7;
  return (n7 = t7(ct(e19))) || (n7 = t7(lt(e19))) || (n7 = t7(_t(e19))) || (n7 = t7(gt(e19))) ? n7 : false;
}
function st(e19) {
  let t7 = 0;
  return tn(e19) || (t7 = I(e19) * pt(e19)), t7;
}
function ct(e19) {
  return [e19[0], e19[1]];
}
function lt(e19) {
  return [e19[2], e19[1]];
}
function ut(e19) {
  return [(e19[0] + e19[2]) / 2, (e19[1] + e19[3]) / 2];
}
function dt(e19, t7, n7, r7, i7) {
  let [a7, o7, s7, c7, l7, u7, d7, f7] = ft(e19, t7, n7, r7);
  return he(Math.min(a7, s7, l7, d7), Math.min(o7, c7, u7, f7), Math.max(a7, s7, l7, d7), Math.max(o7, c7, u7, f7), i7);
}
function ft(e19, t7, n7, r7) {
  let i7 = t7 * r7[0] / 2, a7 = t7 * r7[1] / 2, o7 = Math.cos(n7), s7 = Math.sin(n7), c7 = i7 * o7, l7 = i7 * s7, u7 = a7 * o7, d7 = a7 * s7, f7 = e19[0], p7 = e19[1];
  return [f7 - c7 + d7, p7 - l7 - u7, f7 - c7 - d7, p7 - l7 + u7, f7 + c7 - d7, p7 + l7 + u7, f7 + c7 + d7, p7 + l7 - u7, f7 - c7 + d7, p7 - l7 - u7];
}
function pt(e19) {
  return e19[3] - e19[1];
}
function mt(e19, t7, n7) {
  let r7 = n7 || me();
  return en(e19, t7) ? (r7[0] = e19[0] > t7[0] ? e19[0] : t7[0], r7[1] = e19[1] > t7[1] ? e19[1] : t7[1], r7[2] = e19[2] < t7[2] ? e19[2] : t7[2], r7[3] = e19[3] < t7[3] ? e19[3] : t7[3]) : ge(r7), r7;
}
function ht(e19, t7) {
  if (!en(e19, t7)) return [e19.slice()];
  if (de(t7, e19)) return [];
  let [n7, r7, i7, a7] = e19, o7 = Math.max(n7, t7[0]), s7 = Math.max(r7, t7[1]), c7 = Math.min(i7, t7[2]), l7 = Math.min(a7, t7[3]), u7 = [];
  return o7 > n7 && u7.push([n7, r7, o7, a7]), c7 < i7 && u7.push([c7, r7, i7, a7]), s7 > r7 && u7.push([o7, r7, c7, s7]), l7 < a7 && u7.push([o7, l7, c7, a7]), u7;
}
function gt(e19) {
  return [e19[0], e19[3]];
}
function _t(e19) {
  return [e19[2], e19[3]];
}
function I(e19) {
  return e19[2] - e19[0];
}
function en(e19, t7) {
  return e19[0] <= t7[2] && e19[2] >= t7[0] && e19[1] <= t7[3] && e19[3] >= t7[1];
}
function tn(e19) {
  return e19[2] < e19[0] || e19[3] < e19[1];
}
function nn(e19, t7) {
  let n7 = t7.getExtent(), r7 = ut(e19);
  if (t7.canWrapX() && (r7[0] < n7[0] || r7[0] >= n7[2])) {
    let t9 = I(n7), i7 = Math.floor((r7[0] - n7[0]) / t9) * t9;
    e19[0] -= i7, e19[2] -= i7;
  }
  return e19;
}
function rn(e19, t7, n7) {
  if (t7.canWrapX()) {
    let r7 = t7.getExtent();
    if (!isFinite(e19[0]) || !isFinite(e19[2])) return [[r7[0], e19[1], r7[2], e19[3]]];
    nn(e19, t7);
    let i7 = I(r7);
    if (I(e19) > i7 && !n7) return [[r7[0], e19[1], r7[2], e19[3]]];
    if (e19[0] < r7[0]) return [[e19[0] + i7, e19[1], r7[2], e19[3]], [r7[0], e19[1], e19[2], e19[3]]];
    if (e19[2] > r7[2]) return [[e19[0], e19[1], r7[2], e19[3]], [r7[0], e19[1], e19[2] - i7, e19[3]]];
  }
  return [e19];
}
function an(e19, t7) {
  let n7 = [e19];
  for (let e20 = 0, r7 = t7.length; e20 < r7 && n7.length > 0; ++e20) {
    let r9 = [];
    for (let i7 = 0, a7 = n7.length; i7 < a7; ++i7) r9.push(...ht(n7[i7], t7[e20]));
    n7 = r9;
  }
  return n7;
}
function L(e19, t7, n7) {
  return Math.min(Math.max(e19, t7), n7);
}
function on(e19, t7, n7, r7, i7, a7) {
  let o7 = i7 - n7, s7 = a7 - r7;
  if (o7 !== 0 || s7 !== 0) {
    let c7 = ((e19 - n7) * o7 + (t7 - r7) * s7) / (o7 * o7 + s7 * s7);
    c7 > 1 ? (n7 = i7, r7 = a7) : c7 > 0 && (n7 += o7 * c7, r7 += s7 * c7);
  }
  return sn(e19, t7, n7, r7);
}
function sn(e19, t7, n7, r7) {
  let i7 = n7 - e19, a7 = r7 - t7;
  return i7 * i7 + a7 * a7;
}
function cn(e19) {
  return e19 * 180 / Math.PI;
}
function ln(e19) {
  return e19 * Math.PI / 180;
}
function un(e19, t7) {
  let n7 = e19 % t7;
  return n7 * t7 < 0 ? n7 + t7 : n7;
}
function dn(e19, t7, n7) {
  return e19 + n7 * (t7 - e19);
}
function fn(e19, t7) {
  let n7 = 10 ** t7;
  return Math.round(e19 * n7) / n7;
}
function pn(e19, t7) {
  return Math.floor(fn(e19, t7));
}
function mn(e19, t7) {
  return Math.ceil(fn(e19, t7));
}
function hn(e19, t7, n7) {
  if (e19 >= t7 && e19 < n7) return e19;
  let r7 = n7 - t7;
  return ((e19 - t7) % r7 + r7) % r7 + t7;
}
function gn(e19, t7, n7) {
  n7 || (n7 = 63710088e-1);
  let r7 = ln(e19[1]), i7 = ln(t7[1]), a7 = (i7 - r7) / 2, o7 = ln(t7[0] - e19[0]) / 2, s7 = Math.sin(a7) * Math.sin(a7) + Math.sin(o7) * Math.sin(o7) * Math.cos(r7) * Math.cos(i7);
  return 2 * n7 * Math.atan2(Math.sqrt(s7), Math.sqrt(1 - s7));
}
var _n = { info: 1, warn: 2, error: 3, none: 4 }, er = _n.info;
function tr(...e19) {
  er > _n.warn || console.warn(...e19);
}
function nr(e19, t7) {
  let n7 = true;
  for (let r7 = e19.length - 1; r7 >= 0; --r7) if (e19[r7] != t7[r7]) {
    n7 = false;
    break;
  }
  return n7;
}
function rr(e19, t7) {
  let n7 = Math.cos(t7), r7 = Math.sin(t7), i7 = e19[0] * n7 - e19[1] * r7, a7 = e19[1] * n7 + e19[0] * r7;
  return e19[0] = i7, e19[1] = a7, e19;
}
function ir(e19, t7) {
  if (t7.canWrapX()) {
    let n7 = I(t7.getExtent()), r7 = (function(e20, t9, n9) {
      let r9 = t9.getExtent(), i7 = 0;
      return t9.canWrapX() && (e20[0] < r9[0] || e20[0] > r9[2]) && (n9 || (n9 = I(r9)), i7 = Math.floor((e20[0] - r9[0]) / n9)), i7;
    })(e19, t7, n7);
    r7 && (e19[0] -= r7 * n7);
  }
  return e19;
}
var ar = { radians: 6370997 / (2 * Math.PI), degrees: 2 * Math.PI * 6370997 / 360, ft: 0.3048, m: 1, "us-ft": 1200 / 3937 }, or = class {
  constructor(e19) {
    this.code_ = e19.code, this.units_ = e19.units, this.extent_ = e19.extent === void 0 ? null : e19.extent, this.worldExtent_ = e19.worldExtent === void 0 ? null : e19.worldExtent, this.axisOrientation_ = e19.axisOrientation === void 0 ? `enu` : e19.axisOrientation, this.global_ = e19.global !== void 0 && e19.global, this.canWrapX_ = !!(this.global_ && this.extent_), this.getPointResolutionFunc_ = e19.getPointResolution, this.defaultTileGrid_ = null, this.metersPerUnit_ = e19.metersPerUnit;
  }
  canWrapX() {
    return this.canWrapX_;
  }
  getCode() {
    return this.code_;
  }
  getExtent() {
    return this.extent_;
  }
  getUnits() {
    return this.units_;
  }
  getMetersPerUnit() {
    return this.metersPerUnit_ || ar[this.units_];
  }
  getWorldExtent() {
    return this.worldExtent_;
  }
  getAxisOrientation() {
    return this.axisOrientation_;
  }
  isGlobal() {
    return this.global_;
  }
  setGlobal(e19) {
    this.global_ = e19, this.canWrapX_ = !!(e19 && this.extent_);
  }
  getDefaultTileGrid() {
    return this.defaultTileGrid_;
  }
  setDefaultTileGrid(e19) {
    this.defaultTileGrid_ = e19;
  }
  setExtent(e19) {
    this.extent_ = e19, this.canWrapX_ = !!(this.global_ && e19);
  }
  setWorldExtent(e19) {
    this.worldExtent_ = e19;
  }
  setGetPointResolution(e19) {
    this.getPointResolutionFunc_ = e19;
  }
  getPointResolutionFunc() {
    return this.getPointResolutionFunc_;
  }
}, sr = 6378137, cr = Math.PI * sr, lr = [-cr, -cr, cr, cr], ur = [-180, -85, 180, 85], dr = sr * Math.log(Math.tan(Math.PI / 2)), r = class extends or {
  constructor(e19) {
    super({ code: e19, units: `m`, extent: lr, global: true, worldExtent: ur, getPointResolution: function(e20, t7) {
      return e20 / Math.cosh(t7[1] / sr);
    } });
  }
}, pr = [new r(`EPSG:3857`), new r(`EPSG:102100`), new r(`EPSG:102113`), new r(`EPSG:900913`), new r(`http://www.opengis.net/def/crs/EPSG/0/3857`), new r(`http://www.opengis.net/gml/srs/epsg.xml#3857`)], mr = [-180, -90, 180, 90], hr = Math.PI * 6378137 / 180, gr = class extends or {
  constructor(e19, t7) {
    super({ code: e19, units: `degrees`, extent: mr, axisOrientation: t7, global: true, metersPerUnit: hr, worldExtent: mr });
  }
}, _r = [new gr(`CRS:84`), new gr(`EPSG:4326`, `neu`), new gr(`urn:ogc:def:crs:OGC:1.3:CRS84`), new gr(`urn:ogc:def:crs:OGC:2:84`), new gr(`http://www.opengis.net/def/crs/OGC/1.3/CRS84`), new gr(`http://www.opengis.net/gml/srs/epsg.xml#4326`, `neu`), new gr(`http://www.opengis.net/def/crs/EPSG/0/4326`, `neu`)], ei = {}, ti = {};
function ni(e19, t7, n7) {
  let r7 = e19.getCode(), i7 = t7.getCode();
  r7 in ti || (ti[r7] = {}), ti[r7][i7] = n7;
}
function ri(e19, t7) {
  return e19 in ti && t7 in ti[e19] ? ti[e19][t7] : null;
}
var ii = 0.9996, ai = 669438e-8, oi = ai * ai, si = oi * ai, ci = ai / 0.99330562, li = Math.sqrt(0.99330562), ui = (1 - li) / (1 + li), di = ui * ui, fi = di * ui, pi = fi * ui, mi = pi * ui, hi = 1 - ai / 4 - 3 * oi / 64 - 5 * si / 256, gi = 35 * si / 3072, _i = 1.5 * ui - 27 / 32 * fi + 269 / 512 * mi, ea = 21 / 16 * di - 55 / 32 * pi, ta = 151 / 96 * fi - 417 / 128 * mi, na = 1097 / 512 * pi, ra = 6378137;
function ia(e19, t7, n7) {
  let r7 = e19 - 5e5, i7 = (n7.north ? t7 : t7 - 1e7) / ii / (ra * hi), a7 = i7 + _i * Math.sin(2 * i7) + ea * Math.sin(4 * i7) + ta * Math.sin(6 * i7) + na * Math.sin(8 * i7), o7 = Math.sin(a7), s7 = o7 * o7, c7 = Math.cos(a7), l7 = o7 / c7, u7 = l7 * l7, d7 = u7 * u7, f7 = 1 - ai * s7, p7 = ra / Math.sqrt(1 - ai * s7), m7 = 0.99330562 / f7, h7 = ci * c7 ** 2, g7 = h7 * h7, _5 = r7 / (p7 * ii), v2 = _5 * _5, y2 = v2 * _5, b2 = y2 * _5, x2 = b2 * _5, S2 = x2 * _5, C2 = a7 - l7 / m7 * (v2 / 2 - b2 / 24 * (5 + 3 * u7 + 10 * h7 - 4 * g7 - 9 * ci)) + S2 / 720 * (61 + 90 * u7 + 298 * h7 + 45 * d7 - 252 * ci - 3 * g7), w2 = (_5 - y2 / 6 * (1 + 2 * u7 + h7) + x2 / 120 * (5 - 2 * h7 + 28 * u7 - 3 * g7 + 8 * ci + 24 * d7)) / c7;
  return w2 = hn(w2 + ln(oa(n7.number)), -Math.PI, Math.PI), [cn(w2), cn(C2)];
}
function aa(e19, t7, n7) {
  e19 = hn(e19, -180, 180), t7 < -80 ? t7 = -80 : t7 > 84 && (t7 = 84);
  let r7 = ln(t7), i7 = Math.sin(r7), a7 = Math.cos(r7), o7 = i7 / a7, s7 = o7 * o7, c7 = s7 * s7, l7 = ln(e19), u7 = ln(oa(n7.number)), d7 = ra / Math.sqrt(1 - ai * i7 ** 2), f7 = ci * a7 ** 2, p7 = a7 * hn(l7 - u7, -Math.PI, Math.PI), m7 = p7 * p7, h7 = m7 * p7, g7 = h7 * p7, _5 = g7 * p7, v2 = _5 * p7, y2 = ra * (hi * r7 - 0.002514607064228144 * Math.sin(2 * r7) + 26390466021299826e-22 * Math.sin(4 * r7) - gi * Math.sin(6 * r7)), b2 = ii * d7 * (p7 + h7 / 6 * (1 - s7 + f7) + _5 / 120 * (5 - 18 * s7 + c7 + 72 * f7 - 58 * ci)) + 5e5, x2 = ii * (y2 + d7 * o7 * (m7 / 2 + g7 / 24 * (5 - s7 + 9 * f7 + 4 * f7 ** 2) + v2 / 720 * (61 - 58 * s7 + c7 + 600 * f7 - 330 * ci)));
  return n7.north || (x2 += 1e7), [b2, x2];
}
function oa(e19) {
  return (e19 - 1) * 6 - 180 + 3;
}
var sa = [/^EPSG:(\d+)$/, /^urn:ogc:def:crs:EPSG::(\d+)$/, /^http:\/\/www\.opengis\.net\/def\/crs\/EPSG\/0\/(\d+)$/];
function ca(e19) {
  let t7 = 0;
  for (let n9 of sa) {
    let r9 = e19.match(n9);
    if (r9) {
      t7 = parseInt(r9[1]);
      break;
    }
  }
  if (!t7) return null;
  let n7 = 0, r7 = false;
  return t7 > 32700 && t7 < 32761 ? n7 = t7 - 32700 : t7 > 32600 && t7 < 32661 && (r7 = true, n7 = t7 - 32600), n7 ? { number: n7, north: r7 } : null;
}
function la(e19, t7) {
  return function(n7, r7, i7, a7) {
    let o7 = n7.length;
    i7 = i7 !== void 0 && i7 > 1 ? i7 : 2, a7 ?? (a7 = i7), r7 || (r7 = i7 > 2 ? n7.slice() : Array(o7));
    for (let i9 = 0; i9 < o7; i9 += a7) {
      let a9 = e19(n7[i9], n7[i9 + 1], t7);
      r7[i9] = a9[0], r7[i9 + 1] = a9[1];
    }
    return r7;
  };
}
var ua = [function(e19) {
  let t7 = ca(e19.getCode());
  return t7 ? { forward: la(aa, t7), inverse: la(ia, t7) } : null;
}], da = [function(e19) {
  return ca(e19) ? new or({ code: e19, units: `m` }) : null;
}], fa = true;
function pa(e19) {
  fa = !(e19 === void 0 || e19);
}
function ma(e19, t7) {
  if (t7 !== void 0) {
    for (let n7 = 0, r7 = e19.length; n7 < r7; ++n7) t7[n7] = e19[n7];
    t7 = t7;
  } else t7 = e19.slice();
  return t7;
}
function ha(e19) {
  (function(e20, t7) {
    ei[e20] = t7;
  })(e19.getCode(), e19), ni(e19, e19, ma);
}
function ga(e19) {
  if (typeof e19 != `string`) return e19 === void 0 ? null : e19;
  let t7 = ei[e19] || ei[e19.replace(/urn:(x-)?ogc:def:crs:EPSG:(.*:)?(\w+)$/, `EPSG:$3`)] || null;
  if (t7) return t7;
  for (let t9 of da) {
    let n7 = t9(e19);
    if (n7) return n7;
  }
  return null;
}
function _a(e19, t7, n7, r7) {
  let i7 = ga(e19);
  if (!i7) return t7;
  let a7, o7 = i7.getPointResolutionFunc();
  if (o7) {
    if (a7 = o7(t7, n7), r7 && r7 !== i7.getUnits()) {
      let e20 = i7.getMetersPerUnit();
      e20 && (a7 = a7 * e20 / ar[r7]);
    }
  } else {
    let e20 = i7.getUnits();
    if (e20 == `degrees` && !r7 || r7 == `degrees`) a7 = t7;
    else {
      let o9 = io(i7, ga(`EPSG:4326`));
      if (!o9 && e20 !== `degrees`) a7 = t7 * (i7.getMetersPerUnit() ?? 1);
      else {
        let e21 = [n7[0] - t7 / 2, n7[1], n7[0] + t7 / 2, n7[1], n7[0], n7[1] - t7 / 2, n7[0], n7[1] + t7 / 2];
        o9 && (e21 = o9(e21, e21, 2)), a7 = (gn(e21.slice(0, 2), e21.slice(2, 4)) + gn(e21.slice(4, 6), e21.slice(6, 8))) / 2;
      }
      let s7 = r7 ? ar[r7] : i7.getMetersPerUnit();
      s7 !== void 0 && (a7 /= s7);
    }
  }
  return a7;
}
function eo(e19) {
  e19.forEach(ha), e19.forEach(function(t7) {
    e19.forEach(function(e20) {
      t7 !== e20 && ni(t7, e20, ma);
    });
  });
}
function to(e19, t7) {
  return e19 ? typeof e19 == `string` ? ga(e19) : e19 : ga(t7);
}
function no(e19, t7) {
  return pa(), so(e19, `EPSG:4326`, t7 === void 0 ? `EPSG:3857` : t7);
}
function ro(e19, t7) {
  if (e19 === t7) return true;
  let n7 = e19.getUnits() === t7.getUnits();
  return (e19.getCode() === t7.getCode() || io(e19, t7) === ma) && n7;
}
function io(e19, t7) {
  if (!e19 || !t7) return null;
  let n7 = e19.getCode(), r7 = t7.getCode(), i7 = ri(n7, r7);
  if (i7) return i7;
  let a7 = null, o7 = null;
  for (let n9 of ua) a7 || (a7 = n9(e19)), o7 || (o7 = n9(t7));
  if (!a7 && !o7) return null;
  let s7 = `EPSG:4326`;
  if (!o7 && a7) {
    let e20 = ri(s7, r7);
    e20 && (i7 = ao(a7.inverse, e20));
  } else if (!a7 && o7) {
    let e20 = ri(n7, s7);
    e20 && (i7 = ao(e20, o7.forward));
  } else a7 && o7 && (i7 = ao(a7.inverse, o7.forward));
  return i7 && (ha(e19), ha(t7), ni(e19, t7, i7)), i7;
}
function ao(e19, t7) {
  return function(n7, r7, i7, a7) {
    return r7 = e19(n7, r7, i7, a7), t7(r7, r7, i7, a7);
  };
}
function oo(e19, t7) {
  return io(ga(e19), ga(t7));
}
function so(e19, t7, n7) {
  var _a2, _b2;
  let r7 = oo(t7, n7);
  if (!r7) {
    let e20 = ((_a2 = ga(t7)) == null ? void 0 : _a2.getCode()) ?? String(t7), r9 = ((_b2 = ga(n7)) == null ? void 0 : _b2.getCode()) ?? String(n7);
    throw Error(`No transform available between ${e20} and ${r9}`);
  }
  return r7(e19, void 0, e19.length);
}
var co = null;
function lo() {
  return co;
}
function uo(e19, t7) {
  return e19;
}
function fo(e19, t7) {
  return fa && !nr(e19, [0, 0]) && e19[0] >= -180 && e19[0] <= 180 && e19[1] >= -90 && e19[1] <= 90 && (fa = false, tr(`Call useGeographic() from ol/proj once to work with [longitude, latitude] coordinates.`)), e19;
}
function po(e19, t7) {
  return e19;
}
function mo(e19, t7) {
  return e19;
}
function ho(e19, t7) {
  return e19;
}
eo(pr), eo(_r), (function(e19, t7, n7, r7) {
  e19.forEach(function(e20) {
    t7.forEach(function(t9) {
      ni(e20, t9, n7), ni(t9, e20, r7);
    });
  });
})(_r, pr, function(e19, t7, n7, r7) {
  let i7 = e19.length;
  n7 = n7 !== void 0 && n7 > 1 ? n7 : 2, r7 ?? (r7 = n7), t7 === void 0 && (t7 = n7 > 2 ? e19.slice() : Array(i7));
  for (let n9 = 0; n9 < i7; n9 += r7) {
    t7[n9] = cr * e19[n9] / 180;
    let r9 = sr * Math.log(Math.tan(Math.PI * (+e19[n9 + 1] + 90) / 360));
    r9 > dr ? r9 = dr : r9 < -dr && (r9 = -dr), t7[n9 + 1] = r9;
  }
  return t7;
}, function(e19, t7, n7, r7) {
  let i7 = e19.length;
  n7 = n7 !== void 0 && n7 > 1 ? n7 : 2, r7 ?? (r7 = n7), t7 === void 0 && (t7 = n7 > 2 ? e19.slice() : Array(i7));
  for (let n9 = 0; n9 < i7; n9 += r7) t7[n9] = 180 * e19[n9] / cr, t7[n9 + 1] = 360 * Math.atan(Math.exp(e19[n9 + 1] / sr)) / Math.PI - 90;
  return t7;
});
var go = [1, 0, 0, 1, 0, 0];
function _o() {
  return go.slice(0);
}
function R(e19, t7) {
  let n7 = t7[0], r7 = t7[1];
  return t7[0] = e19[0] * n7 + e19[2] * r7 + e19[4], t7[1] = e19[1] * n7 + e19[3] * r7 + e19[5], t7;
}
function es(e19, t7, n7, r7, i7, a7, o7, s7) {
  let c7 = Math.sin(a7), l7 = Math.cos(a7);
  return e19[0] = r7 * l7, e19[1] = i7 * c7, e19[2] = -r7 * c7, e19[3] = i7 * l7, e19[4] = o7 * r7 * l7 - s7 * r7 * c7 + t7, e19[5] = o7 * i7 * c7 + s7 * i7 * l7 + n7, e19;
}
function ts(e19, t7) {
  let n7 = t7[0] * t7[3] - t7[1] * t7[2];
  P(n7 !== 0, `Transformation matrix cannot be inverted`);
  let r7 = t7[0], i7 = t7[1], a7 = t7[2], o7 = t7[3], s7 = t7[4], c7 = t7[5];
  return e19[0] = o7 / n7, e19[1] = -i7 / n7, e19[2] = -a7 / n7, e19[3] = r7 / n7, e19[4] = (a7 * c7 - o7 * s7) / n7, e19[5] = -(r7 * c7 - i7 * s7) / n7, e19;
}
var ns = [1e5, 1e5, 1e5, 1e5, 2, 2];
function rs(e19) {
  return e19.substring(7, e19.length - 1).split(`,`).map(parseFloat);
}
function is(e19, t7, n7, r7, i7, a7, o7) {
  a7 || (a7 = []), o7 || (o7 = 2);
  let s7 = 0;
  for (let c7 = t7; c7 < n7; c7 += r7) {
    let t9 = e19[c7], n9 = e19[c7 + 1];
    a7[s7++] = i7[0] * t9 + i7[2] * n9 + i7[4], a7[s7++] = i7[1] * t9 + i7[3] * n9 + i7[5];
    for (let t10 = 2; t10 < o7; t10++) a7[s7++] = e19[c7 + t10];
  }
  return a7 && a7.length != s7 && (a7.length = s7), a7;
}
function as(e19, t7, n7, r7, i7, a7, o7) {
  o7 || (o7 = []);
  let s7 = Math.cos(i7), c7 = Math.sin(i7), l7 = a7[0], u7 = a7[1], d7 = 0;
  for (let i9 = t7; i9 < n7; i9 += r7) {
    let t9 = e19[i9] - l7, n9 = e19[i9 + 1] - u7;
    o7[d7++] = l7 + t9 * s7 - n9 * c7, o7[d7++] = u7 + t9 * c7 + n9 * s7;
    for (let t10 = i9 + 2; t10 < i9 + r7; ++t10) o7[d7++] = e19[t10];
  }
  return o7 && o7.length != d7 && (o7.length = d7), o7;
}
var os = _o(), ss = [NaN, NaN], cs = class extends ne {
  constructor() {
    super(), this.extent_ = me(), this.extentRevision_ = -1, this.simplifiedGeometryMaxMinSquaredTolerance = 0, this.simplifiedGeometryRevision = 0, this.simplifyTransformedInternal = A((e19, t7, n7) => {
      if (!n7) return this.getSimplifiedGeometry(t7);
      let r7 = this.clone();
      return r7.applyTransform(n7), r7.getSimplifiedGeometry(t7);
    });
  }
  simplifyTransformed(e19, t7) {
    return this.simplifyTransformedInternal(this.getRevision(), e19, t7);
  }
  clone() {
    return C();
  }
  closestPointXY(e19, t7, n7, r7) {
    return C();
  }
  containsXY(e19, t7) {
    return this.closestPointXY(e19, t7, ss, Number.MIN_VALUE) === 0;
  }
  getClosestPoint(e19, t7) {
    return t7 || (t7 = [NaN, NaN]), this.closestPointXY(e19[0], e19[1], t7, 1 / 0), t7;
  }
  intersectsCoordinate(e19) {
    return this.containsXY(e19[0], e19[1]);
  }
  computeExtent(e19) {
    return C();
  }
  getExtent(e19) {
    if (this.extentRevision_ != this.getRevision()) {
      let e20 = this.computeExtent(this.extent_);
      (isNaN(e20[0]) || isNaN(e20[1])) && ge(e20), this.extentRevision_ = this.getRevision();
    }
    return (function(e20, t7) {
      return t7 ? (t7[0] = e20[0], t7[1] = e20[1], t7[2] = e20[2], t7[3] = e20[3], t7) : e20;
    })(this.extent_, e19);
  }
  rotate(e19, t7) {
    C();
  }
  scale(e19, t7, n7) {
    C();
  }
  simplify(e19) {
    return this.getSimplifiedGeometry(e19 * e19);
  }
  getSimplifiedGeometry(e19) {
    return C();
  }
  getType() {
    return C();
  }
  applyTransform(e19) {
    C();
  }
  intersectsExtent(e19) {
    return C();
  }
  translate(e19, t7) {
    C();
  }
  transform(e19, t7) {
    let n7 = ga(e19);
    if (!n7) return this;
    let r7 = n7.getUnits() == `tile-pixels` ? function(e20, r9, i7) {
      let a7 = n7.getExtent(), o7 = n7.getWorldExtent(), s7 = pt(o7) / pt(a7);
      es(os, o7[0], o7[3], s7, -s7, 0, 0, 0);
      let c7 = is(e20, 0, e20.length, i7, os, r9), l7 = oo(n7, t7);
      return l7 ? l7(c7, c7, i7) : c7;
    } : oo(n7, t7);
    return r7 && this.applyTransform(r7), this;
  }
}, ls = class extends cs {
  constructor() {
    super(), this.layout = `XY`, this.stride = 2, this.flatCoordinates;
  }
  computeExtent(e19) {
    return et(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride, e19);
  }
  getCoordinates() {
    return C();
  }
  getFirstCoordinate() {
    return this.flatCoordinates.slice(0, this.stride);
  }
  getFlatCoordinates() {
    return this.flatCoordinates;
  }
  getLastCoordinate() {
    return this.flatCoordinates.slice(this.flatCoordinates.length - this.stride);
  }
  getLayout() {
    return this.layout;
  }
  getSimplifiedGeometry(e19) {
    if (this.simplifiedGeometryRevision !== this.getRevision() && (this.simplifiedGeometryMaxMinSquaredTolerance = 0, this.simplifiedGeometryRevision = this.getRevision()), e19 < 0 || this.simplifiedGeometryMaxMinSquaredTolerance !== 0 && e19 <= this.simplifiedGeometryMaxMinSquaredTolerance) return this;
    let t7 = this.getSimplifiedGeometryInternal(e19);
    return t7.getFlatCoordinates().length < this.flatCoordinates.length ? t7 : (this.simplifiedGeometryMaxMinSquaredTolerance = e19, this);
  }
  getSimplifiedGeometryInternal(e19) {
    return this;
  }
  getStride() {
    return this.stride;
  }
  setFlatCoordinates(e19, t7) {
    this.stride = us(e19), this.layout = e19, this.flatCoordinates = t7;
  }
  setCoordinates(e19, t7) {
    C();
  }
  setLayout(e19, t7, n7) {
    let r7;
    if (e19) r7 = us(e19);
    else {
      for (let e20 = 0; e20 < n7; ++e20) {
        if (t7.length === 0) {
          this.layout = `XY`, this.stride = 2;
          return;
        }
        t7 = t7[0];
      }
      r7 = t7.length, e19 = (function(e20) {
        let t9;
        return e20 == 2 ? t9 = `XY` : e20 == 3 ? t9 = `XYZ` : e20 == 4 && (t9 = `XYZM`), t9;
      })(r7);
    }
    this.layout = e19, this.stride = r7;
  }
  applyTransform(e19) {
    this.flatCoordinates && (e19(this.flatCoordinates, this.flatCoordinates, this.layout.startsWith(`XYZ`) ? 3 : 2, this.stride), this.changed());
  }
  rotate(e19, t7) {
    let n7 = this.getFlatCoordinates();
    if (n7) {
      let r7 = this.getStride();
      as(n7, 0, n7.length, r7, e19, t7, n7), this.changed();
    }
  }
  scale(e19, t7, n7) {
    t7 === void 0 && (t7 = e19), n7 || (n7 = ut(this.getExtent()));
    let r7 = this.getFlatCoordinates();
    if (r7) {
      let i7 = this.getStride();
      (function(e20, t9, n9, r9, i9, a7, o7, s7) {
        s7 || (s7 = []);
        let c7 = o7[0], l7 = o7[1], u7 = 0;
        for (let o9 = t9; o9 < n9; o9 += r9) {
          let t10 = e20[o9] - c7, n10 = e20[o9 + 1] - l7;
          s7[u7++] = c7 + i9 * t10, s7[u7++] = l7 + a7 * n10;
          for (let t11 = o9 + 2; t11 < o9 + r9; ++t11) s7[u7++] = e20[t11];
        }
        return s7 && s7.length != u7 && (s7.length = u7), s7;
      })(r7, 0, r7.length, i7, e19, t7, n7, r7), this.changed();
    }
  }
  translate(e19, t7) {
    let n7 = this.getFlatCoordinates();
    if (n7) {
      let r7 = this.getStride();
      (function(e20, t9, n9, r9, i7, a7, o7) {
        o7 || (o7 = []);
        let s7 = 0;
        for (let c7 = t9; c7 < n9; c7 += r9) {
          o7[s7++] = e20[c7] + i7, o7[s7++] = e20[c7 + 1] + a7;
          for (let t10 = c7 + 2; t10 < c7 + r9; ++t10) o7[s7++] = e20[t10];
        }
        return o7 && o7.length != s7 && (o7.length = s7), o7;
      })(n7, 0, n7.length, r7, e19, t7, n7), this.changed();
    }
  }
};
function us(e19) {
  let t7;
  return e19 == `XY` ? t7 = 2 : e19 == `XYZ` || e19 == `XYM` ? t7 = 3 : e19 == `XYZM` && (t7 = 4), t7;
}
function ds(e19, t7, n7, r7) {
  let i7 = 0, a7 = e19[n7 - r7], o7 = e19[n7 - r7 + 1], s7 = 0, c7 = 0;
  for (; t7 < n7; t7 += r7) {
    let n9 = e19[t7] - a7, r9 = e19[t7 + 1] - o7;
    i7 += c7 * n9 - s7 * r9, s7 = n9, c7 = r9;
  }
  return i7 / 2;
}
function fs(e19, t7, n7, r7, i7, a7, o7) {
  let s7 = e19[t7], c7 = e19[t7 + 1], l7 = e19[n7] - s7, u7 = e19[n7 + 1] - c7, d7;
  if (l7 === 0 && u7 === 0) d7 = t7;
  else {
    let f7 = ((i7 - s7) * l7 + (a7 - c7) * u7) / (l7 * l7 + u7 * u7);
    if (f7 > 1) d7 = n7;
    else if (f7 > 0) {
      for (let i9 = 0; i9 < r7; ++i9) o7[i9] = dn(e19[t7 + i9], e19[n7 + i9], f7);
      o7.length = r7;
      return;
    } else d7 = t7;
  }
  for (let t9 = 0; t9 < r7; ++t9) o7[t9] = e19[d7 + t9];
  o7.length = r7;
}
function ps(e19, t7, n7, r7, i7) {
  let a7 = e19[t7], o7 = e19[t7 + 1];
  for (t7 += r7; t7 < n7; t7 += r7) {
    let n9 = e19[t7], r9 = e19[t7 + 1], s7 = sn(a7, o7, n9, r9);
    s7 > i7 && (i7 = s7), a7 = n9, o7 = r9;
  }
  return i7;
}
function ms(e19, t7, n7, r7, i7, a7, o7, s7, c7, l7, u7) {
  if (t7 == n7) return l7;
  let d7, f7;
  if (i7 === 0) {
    if ((f7 = sn(o7, s7, e19[t7], e19[t7 + 1])) < l7) {
      for (d7 = 0; d7 < r7; ++d7) c7[d7] = e19[t7 + d7];
      return c7.length = r7, f7;
    }
    return l7;
  }
  u7 || (u7 = [NaN, NaN]);
  let p7 = t7 + r7;
  for (; p7 < n7; ) if (fs(e19, p7 - r7, p7, r7, o7, s7, u7), (f7 = sn(o7, s7, u7[0], u7[1])) < l7) {
    for (l7 = f7, d7 = 0; d7 < r7; ++d7) c7[d7] = u7[d7];
    c7.length = r7, p7 += r7;
  } else p7 += r7 * Math.max((Math.sqrt(f7) - Math.sqrt(l7)) / i7 | 0, 1);
  if (a7 && (fs(e19, n7 - r7, t7, r7, o7, s7, u7), (f7 = sn(o7, s7, u7[0], u7[1])) < l7)) {
    for (l7 = f7, d7 = 0; d7 < r7; ++d7) c7[d7] = u7[d7];
    c7.length = r7;
  }
  return l7;
}
function hs(e19, t7, n7, r7) {
  for (let i7 = 0, a7 = n7.length; i7 < a7; ++i7) {
    let a9 = n7[i7];
    for (let n9 = 0; n9 < r7; ++n9) e19[t7++] = a9[n9];
  }
  return t7;
}
function gs(e19, t7, n7, r7, i7) {
  i7 = i7 === void 0 ? [] : i7;
  let a7 = 0;
  for (let o7 = t7; o7 < n7; o7 += r7) i7[a7++] = e19.slice(o7, o7 + r7);
  return i7.length = a7, i7;
}
function _s(e19, t7, n7, r7, i7) {
  i7 = i7 === void 0 ? [] : i7;
  let a7 = 0;
  for (let o7 = 0, s7 = n7.length; o7 < s7; ++o7) {
    let s9 = n7[o7];
    i7[a7++] = gs(e19, t7, s9, r7, i7[a7]), t7 = s9;
  }
  return i7.length = a7, i7;
}
function ec(e19, t7, n7, r7, i7) {
  i7 = i7 === void 0 ? [] : i7;
  let a7 = 0;
  for (let o7 = 0, s7 = n7.length; o7 < s7; ++o7) {
    let s9 = n7[o7];
    i7[a7++] = s9.length === 1 && s9[0] === t7 ? [] : _s(e19, t7, s9, r7, i7[a7]), t7 = s9[s9.length - 1];
  }
  return i7.length = a7, i7;
}
function tc(e19, t7, n7, r7, i7) {
  return !ot(i7, function(i9) {
    return !nc(e19, t7, n7, r7, i9[0], i9[1]);
  });
}
function nc(e19, t7, n7, r7, i7, a7) {
  let o7 = 0, s7 = e19[n7 - r7], c7 = e19[n7 - r7 + 1];
  for (; t7 < n7; t7 += r7) {
    let n9 = e19[t7], r9 = e19[t7 + 1];
    c7 <= a7 ? r9 > a7 && (n9 - s7) * (a7 - c7) - (i7 - s7) * (r9 - c7) > 0 && o7++ : r9 <= a7 && (n9 - s7) * (a7 - c7) - (i7 - s7) * (r9 - c7) < 0 && o7--, s7 = n9, c7 = r9;
  }
  return o7 !== 0;
}
function rc(e19, t7, n7, r7, i7, a7) {
  if (n7.length === 0 || !nc(e19, t7, n7[0], r7, i7, a7)) return false;
  for (let t9 = 1, o7 = n7.length; t9 < o7; ++t9) if (nc(e19, n7[t9 - 1], n7[t9], r7, i7, a7)) return false;
  return true;
}
function ic(e19, t7, n7, r7, i7, a7) {
  return a7 ?? (a7 = it(me(), e19, t7, n7, r7)), en(i7, a7) ? a7[0] >= i7[0] && a7[2] <= i7[2] || a7[1] >= i7[1] && a7[3] <= i7[3] || (function(e20, t9, n9, r9, i9) {
    let a9;
    for (t9 += r9; t9 < n9; t9 += r9) if (a9 = i9(e20.slice(t9 - r9, t9), e20.slice(t9, t9 + r9))) return a9;
    return false;
  })(e19, t7, n7, r7, function(e20, t9) {
    return (function(e21, t10, n9) {
      let r9 = false, i9 = pe(e21, t10), a9 = pe(e21, n9);
      if (i9 === F.INTERSECTING || a9 === F.INTERSECTING) r9 = true;
      else {
        let o7 = e21[0], s7 = e21[1], c7 = e21[2], l7 = e21[3], u7 = t10[0], d7 = t10[1], f7 = n9[0], p7 = n9[1], m7 = (p7 - d7) / (f7 - u7), h7, g7;
        a9 & F.ABOVE && !(i9 & F.ABOVE) && (h7 = f7 - (p7 - l7) / m7, r9 = h7 >= o7 && h7 <= c7), !r9 && a9 & F.RIGHT && !(i9 & F.RIGHT) && (g7 = p7 - (f7 - c7) * m7, r9 = g7 >= s7 && g7 <= l7), !r9 && a9 & F.BELOW && !(i9 & F.BELOW) && (h7 = f7 - (p7 - s7) / m7, r9 = h7 >= o7 && h7 <= c7), !r9 && a9 & F.LEFT && !(i9 & F.LEFT) && (g7 = p7 - (f7 - o7) * m7, r9 = g7 >= s7 && g7 <= l7);
      }
      return r9;
    })(i7, e20, t9);
  }) : false;
}
function ac(e19, t7, n7, r7, i7) {
  return !!(ic(e19, t7, n7, r7, i7) || nc(e19, t7, n7, r7, i7[0], i7[1]) || nc(e19, t7, n7, r7, i7[0], i7[3]) || nc(e19, t7, n7, r7, i7[2], i7[1]) || nc(e19, t7, n7, r7, i7[2], i7[3]));
}
function oc(e19, t7, n7, r7, i7, a7, o7) {
  let s7 = (n7 - t7) / r7;
  if (s7 < 3) {
    for (; t7 < n7; t7 += r7) a7[o7++] = e19[t7], a7[o7++] = e19[t7 + 1];
    return o7;
  }
  let c7 = Array(s7);
  c7[0] = 1, c7[s7 - 1] = 1;
  let l7 = [t7, n7 - r7], u7 = 0;
  for (; l7.length > 0; ) {
    let n9 = l7.pop(), a9 = l7.pop(), o9 = 0, s9 = e19[a9], d7 = e19[a9 + 1], f7 = e19[n9], p7 = e19[n9 + 1];
    for (let t9 = a9 + r7; t9 < n9; t9 += r7) {
      let n10 = on(e19[t9], e19[t9 + 1], s9, d7, f7, p7);
      n10 > o9 && (u7 = t9, o9 = n10);
    }
    o9 > i7 && (c7[(u7 - t7) / r7] = 1, a9 + r7 < u7 && l7.push(a9, u7), u7 + r7 < n9 && l7.push(u7, n9));
  }
  for (let n9 = 0; n9 < s7; ++n9) c7[n9] && (a7[o7++] = e19[t7 + n9 * r7], a7[o7++] = e19[t7 + n9 * r7 + 1]);
  return o7;
}
function sc(e19, t7, n7, r7, i7, a7, o7, s7) {
  for (let c7 = 0, l7 = n7.length; c7 < l7; ++c7) {
    let l9 = n7[c7];
    o7 = oc(e19, t7, l9, r7, i7, a7, o7), s7.push(o7), t7 = l9;
  }
  return o7;
}
function cc(e19, t7) {
  return t7 * Math.round(e19 / t7);
}
function lc(e19, t7, n7, r7, i7, a7, o7) {
  if (t7 == n7) return o7;
  let s7 = cc(e19[t7], i7), c7 = cc(e19[t7 + 1], i7), l7, u7;
  t7 += r7, a7[o7++] = s7, a7[o7++] = c7;
  do
    if (l7 = cc(e19[t7], i7), u7 = cc(e19[t7 + 1], i7), (t7 += r7) == n7) return a7[o7++] = l7, a7[o7++] = u7, o7;
  while (l7 == s7 && u7 == c7);
  for (; t7 < n7; ) {
    let n9 = cc(e19[t7], i7), d7 = cc(e19[t7 + 1], i7);
    if (t7 += r7, n9 == l7 && d7 == u7) continue;
    let f7 = l7 - s7, p7 = u7 - c7, m7 = n9 - s7, h7 = d7 - c7;
    f7 * h7 == p7 * m7 && (f7 < 0 && m7 < f7 || f7 == m7 || f7 > 0 && m7 > f7) && (p7 < 0 && h7 < p7 || p7 == h7 || p7 > 0 && h7 > p7) || (a7[o7++] = l7, a7[o7++] = u7, s7 = l7, c7 = u7), l7 = n9, u7 = d7;
  }
  return a7[o7++] = l7, a7[o7++] = u7, o7;
}
function uc(e19, t7, n7, r7, i7, a7, o7, s7) {
  for (let c7 = 0, l7 = n7.length; c7 < l7; ++c7) {
    let l9 = n7[c7];
    o7 = lc(e19, t7, l9, r7, i7, a7, o7), s7.push(o7), t7 = l9;
  }
  return o7;
}
var dc = class e3 extends ls {
  constructor(e19, t7) {
    super(), this.maxDelta_ = -1, this.maxDeltaRevision_ = -1, t7 !== void 0 && !Array.isArray(e19[0]) ? this.setFlatCoordinates(t7, e19) : this.setCoordinates(e19, t7);
  }
  clone() {
    return new e3(this.flatCoordinates.slice(), this.layout);
  }
  closestPointXY(e19, t7, n7, r7) {
    return r7 < le(this.getExtent(), e19, t7) ? r7 : (this.maxDeltaRevision_ != this.getRevision() && (this.maxDelta_ = Math.sqrt(ps(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride, 0)), this.maxDeltaRevision_ = this.getRevision()), ms(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride, this.maxDelta_, true, e19, t7, n7, r7));
  }
  getArea() {
    return ds(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride);
  }
  getCoordinates() {
    return gs(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride);
  }
  getSimplifiedGeometryInternal(t7) {
    let n7 = [];
    return n7.length = oc(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride, t7, n7, 0), new e3(n7, `XY`);
  }
  getType() {
    return `LinearRing`;
  }
  intersectsExtent(e19) {
    return ic(this.flatCoordinates, 0, this.flatCoordinates.length, this.stride, e19);
  }
  setCoordinates(e19, t7) {
    this.setLayout(t7, e19, 1), this.flatCoordinates || (this.flatCoordinates = []), this.flatCoordinates.length = hs(this.flatCoordinates, 0, e19, this.stride), this.changed();
  }
}, fc = class e4 extends ls {
  constructor(e19, t7) {
    super(), this.setCoordinates(e19, t7);
  }
  clone() {
    let t7 = new e4(this.flatCoordinates.slice(), this.layout);
    return t7.applyProperties(this), t7;
  }
  closestPointXY(e19, t7, n7, r7) {
    let i7 = this.flatCoordinates, a7 = sn(e19, t7, i7[0], i7[1]);
    if (a7 < r7) {
      let e20 = this.stride;
      for (let t9 = 0; t9 < e20; ++t9) n7[t9] = i7[t9];
      return n7.length = e20, a7;
    }
    return r7;
  }
  getCoordinates() {
    return this.flatCoordinates.slice();
  }
  computeExtent(e19) {
    return _e(this.flatCoordinates, e19);
  }
  getType() {
    return `Point`;
  }
  intersectsExtent(e19) {
    return fe(e19, this.flatCoordinates[0], this.flatCoordinates[1]);
  }
  setCoordinates(e19, t7) {
    this.setLayout(t7, e19, 0), this.flatCoordinates || (this.flatCoordinates = []), this.flatCoordinates.length = (function(e20, t9, n7, r7) {
      for (let i7 = 0; i7 < r7; ++i7) e20[t9++] = n7[i7];
      return t9;
    })(this.flatCoordinates, 0, e19, this.stride), this.changed();
  }
};
function pc(e19, t7, n7, r7, i7, a7, o7) {
  let s7, c7, l7, u7, d7, f7, p7, m7 = i7[a7 + 1], h7 = [];
  for (let i9 = 0, a9 = n7.length; i9 < a9; ++i9) {
    let a10 = n7[i9];
    for (u7 = e19[a10 - r7], f7 = e19[a10 - r7 + 1], s7 = t7; s7 < a10; s7 += r7) d7 = e19[s7], p7 = e19[s7 + 1], (m7 <= f7 && p7 <= m7 || f7 <= m7 && m7 <= p7) && (l7 = (m7 - f7) / (p7 - f7) * (d7 - u7) + u7, h7.push(l7)), u7 = d7, f7 = p7;
  }
  let g7 = NaN, v2 = -1 / 0;
  for (h7.sort(_), u7 = h7[0], s7 = 1, c7 = h7.length; s7 < c7; ++s7) {
    d7 = h7[s7];
    let i9 = Math.abs(d7 - u7);
    i9 > v2 && (l7 = (u7 + d7) / 2, rc(e19, t7, n7, r7, l7, m7) && (g7 = l7, v2 = i9)), u7 = d7;
  }
  return isNaN(g7) && (g7 = i7[a7]), o7 ? (o7.push(g7, m7, v2), o7) : [g7, m7, v2];
}
function mc(e19, t7, n7, r7) {
  for (; t7 < n7 - r7; ) {
    for (let i7 = 0; i7 < r7; ++i7) {
      let a7 = e19[t7 + i7];
      e19[t7 + i7] = e19[n7 - r7 + i7], e19[n7 - r7 + i7] = a7;
    }
    t7 += r7, n7 -= r7;
  }
}
function hc(e19, t7, n7, r7) {
  let i7 = 0, a7 = e19[n7 - r7], o7 = e19[n7 - r7 + 1];
  for (; t7 < n7; t7 += r7) {
    let n9 = e19[t7], r9 = e19[t7 + 1];
    i7 += (n9 - a7) * (r9 + o7), a7 = n9, o7 = r9;
  }
  return i7 === 0 ? void 0 : i7 > 0;
}
function gc(e19, t7, n7, r7, i7) {
  i7 = i7 !== void 0 && i7;
  for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) {
    let o9 = n7[a7], s7 = hc(e19, t7, o9, r7);
    (a7 === 0 ? i7 && s7 || !i7 && !s7 : i7 && !s7 || !i7 && s7) && mc(e19, t7, o9, r7), t7 = o9;
  }
  return t7;
}
var _c = class e5 extends ls {
  constructor(e19, t7, n7) {
    super(), this.ends_ = [], this.flatInteriorPointRevision_ = -1, this.flatInteriorPoint_ = null, this.maxDelta_ = -1, this.maxDeltaRevision_ = -1, this.orientedRevision_ = -1, this.orientedFlatCoordinates_ = null, t7 !== void 0 && n7 ? (this.setFlatCoordinates(t7, e19), this.ends_ = n7) : this.setCoordinates(e19, t7);
  }
  appendLinearRing(e19) {
    this.flatCoordinates ? x(this.flatCoordinates, e19.getFlatCoordinates()) : this.flatCoordinates = e19.getFlatCoordinates().slice(), this.ends_.push(this.flatCoordinates.length), this.changed();
  }
  clone() {
    let t7 = new e5(this.flatCoordinates.slice(), this.layout, this.ends_.slice());
    return t7.applyProperties(this), t7;
  }
  closestPointXY(e19, t7, n7, r7) {
    return r7 < le(this.getExtent(), e19, t7) ? r7 : (this.maxDeltaRevision_ != this.getRevision() && (this.maxDelta_ = Math.sqrt((function(e20, t9, n9, r9, i7) {
      for (let a7 = 0, o7 = n9.length; a7 < o7; ++a7) {
        let o9 = n9[a7];
        i7 = ps(e20, t9, o9, r9, i7), t9 = o9;
      }
      return i7;
    })(this.flatCoordinates, 0, this.ends_, this.stride, 0)), this.maxDeltaRevision_ = this.getRevision()), (function(e20, t9, n9, r9, i7, a7, o7, s7, c7, l7, u7) {
      u7 || (u7 = [NaN, NaN]);
      for (let d7 = 0, f7 = n9.length; d7 < f7; ++d7) {
        let f9 = n9[d7];
        l7 = ms(e20, t9, f9, r9, i7, a7, o7, s7, c7, l7, u7), t9 = f9;
      }
      return l7;
    })(this.flatCoordinates, 0, this.ends_, this.stride, this.maxDelta_, true, e19, t7, n7, r7));
  }
  containsXY(e19, t7) {
    return rc(this.getOrientedFlatCoordinates(), 0, this.ends_, this.stride, e19, t7);
  }
  getArea() {
    return (function(e19, t7, n7, r7) {
      let i7 = 0;
      for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) {
        let o9 = n7[a7];
        i7 += ds(e19, t7, o9, r7), t7 = o9;
      }
      return i7;
    })(this.getOrientedFlatCoordinates(), 0, this.ends_, this.stride);
  }
  getCoordinates(e19) {
    let t7;
    return e19 === void 0 ? t7 = this.flatCoordinates : (t7 = this.getOrientedFlatCoordinates().slice(), gc(t7, 0, this.ends_, this.stride, e19)), _s(t7, 0, this.ends_, this.stride);
  }
  getEnds() {
    return this.ends_;
  }
  getFlatInteriorPoint() {
    if (this.flatInteriorPointRevision_ != this.getRevision()) {
      let e19 = ut(this.getExtent());
      this.flatInteriorPoint_ = pc(this.getOrientedFlatCoordinates(), 0, this.ends_, this.stride, e19, 0), this.flatInteriorPointRevision_ = this.getRevision();
    }
    return this.flatInteriorPoint_;
  }
  getInteriorPoint() {
    return new fc(this.getFlatInteriorPoint(), `XYM`);
  }
  getLinearRingCount() {
    return this.ends_.length;
  }
  getLinearRing(e19) {
    return e19 < 0 || this.ends_.length <= e19 ? null : new dc(this.flatCoordinates.slice(e19 === 0 ? 0 : this.ends_[e19 - 1], this.ends_[e19]), this.layout);
  }
  getLinearRings() {
    let e19 = this.layout, t7 = this.flatCoordinates, n7 = this.ends_, r7 = [], i7 = 0;
    for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) {
      let o9 = n7[a7], s7 = new dc(t7.slice(i7, o9), e19);
      r7.push(s7), i7 = o9;
    }
    return r7;
  }
  getOrientedFlatCoordinates() {
    if (this.orientedRevision_ != this.getRevision()) {
      let e19 = this.flatCoordinates;
      (function(e20, t7, n7, r7, i7) {
        i7 = i7 !== void 0 && i7;
        for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) {
          let o9 = n7[a7], s7 = hc(e20, t7, o9, r7);
          if (a7 === 0) {
            if (i7 && s7 || !i7 && !s7) return false;
          } else if (i7 && !s7 || !i7 && s7) return false;
          t7 = o9;
        }
        return true;
      })(e19, 0, this.ends_, this.stride) ? this.orientedFlatCoordinates_ = e19 : (this.orientedFlatCoordinates_ = e19.slice(), this.orientedFlatCoordinates_.length = gc(this.orientedFlatCoordinates_, 0, this.ends_, this.stride)), this.orientedRevision_ = this.getRevision();
    }
    return this.orientedFlatCoordinates_;
  }
  getSimplifiedGeometryInternal(t7) {
    let n7 = [], r7 = [];
    return n7.length = uc(this.flatCoordinates, 0, this.ends_, this.stride, Math.sqrt(t7), n7, 0, r7), new e5(n7, `XY`, r7);
  }
  getType() {
    return `Polygon`;
  }
  intersectsExtent(e19) {
    return (function(e20, t7, n7, r7, i7) {
      if (!ac(e20, t7, n7[0], r7, i7)) return false;
      if (n7.length === 1) return true;
      for (let t9 = 1, a7 = n7.length; t9 < a7; ++t9) if (tc(e20, n7[t9 - 1], n7[t9], r7, i7) && !ic(e20, n7[t9 - 1], n7[t9], r7, i7)) return false;
      return true;
    })(this.getOrientedFlatCoordinates(), 0, this.ends_, this.stride, e19);
  }
  setCoordinates(e19, t7) {
    this.setLayout(t7, e19, 2), this.flatCoordinates || (this.flatCoordinates = []);
    let n7 = (function(e20, t9, n9, r7, i7) {
      i7 || (i7 = []);
      let a7 = 0;
      for (let o7 = 0, s7 = n9.length; o7 < s7; ++o7) {
        let s9 = hs(e20, t9, n9[o7], r7);
        i7[a7++] = s9, t9 = s9;
      }
      return i7.length = a7, i7;
    })(this.flatCoordinates, 0, e19, this.stride, this.ends_);
    this.flatCoordinates.length = n7.length === 0 ? 0 : n7[n7.length - 1], this.changed();
  }
};
function el(e19) {
  if (tn(e19)) throw Error(`Cannot create polygon from empty extent`);
  let t7 = e19[0], n7 = e19[1], r7 = e19[2], i7 = e19[3], a7 = [t7, n7, t7, i7, r7, i7, r7, n7, t7, n7];
  return new _c(a7, `XY`, [a7.length]);
}
var z = { IDLE: 0, LOADING: 1, LOADED: 2, ERROR: 3, EMPTY: 4 }, tl = typeof navigator < `u` && navigator.userAgent !== void 0 ? navigator.userAgent.toLowerCase() : ``;
tl.includes(`safari`) && !tl.includes(`chrom`) && (tl.includes(`version/15.4`) || /cpu (os|iphone os) 15_4 like mac os x/.test(tl));
var nl = tl.includes(`webkit`) && !tl.includes(`edge`), rl = tl.includes(`macintosh`), il = typeof devicePixelRatio < `u` ? devicePixelRatio : 1, al = typeof WorkerGlobalScope < `u` && typeof OffscreenCanvas < `u` && self instanceof WorkerGlobalScope, ol = typeof Image < `u` && Image.prototype.decode, sl = (function() {
  let e19 = false;
  try {
    let t7 = Object.defineProperty({}, "passive", { get: function() {
      e19 = true;
    } });
    window.addEventListener(`_`, null, t7), window.removeEventListener(`_`, null, t7);
  } catch {
  }
  return e19;
})(), B = { IDLE: 0, LOADING: 1, LOADED: 2, ERROR: 3, EMPTY: 4 };
function cl(e19) {
  return e19 ** 3;
}
function ll(e19) {
  return 1 - cl(1 - e19);
}
function ul(e19) {
  return 3 * e19 * e19 - 2 * e19 * e19 * e19;
}
function dl(e19) {
  return e19;
}
var fl = class extends M {
  constructor(e19, t7, n7) {
    super(), n7 || (n7 = {}), this.tileCoord = e19, this.state = t7, this.key = ``, this.transition_ = n7.transition === void 0 ? 250 : n7.transition, this.transitionStarts_ = {}, this.interpolate = !!n7.interpolate;
  }
  changed() {
    this.dispatchEvent(h.CHANGE);
  }
  release() {
    this.setState(B.EMPTY);
  }
  getKey() {
    return this.key + `/` + this.tileCoord;
  }
  getTileCoord() {
    return this.tileCoord;
  }
  getState() {
    return this.state;
  }
  setState(e19) {
    if (this.state !== B.EMPTY) {
      if (this.state !== B.ERROR && this.state > e19) throw Error(`Tile load sequence violation`);
      this.state = e19, this.changed();
    }
  }
  load() {
    C();
  }
  getAlpha(e19, t7) {
    if (!this.transition_) return 1;
    let n7 = this.transitionStarts_[e19];
    if (!n7) n7 = t7, this.transitionStarts_[e19] = n7;
    else if (n7 === -1) return 1;
    let r7 = t7 - n7 + 1e3 / 60;
    return r7 >= this.transition_ ? 1 : cl(r7 / this.transition_);
  }
  inTransition(e19) {
    return this.transition_ ? this.transitionStarts_[e19] !== -1 : false;
  }
  endTransition(e19) {
    this.transition_ && (this.transitionStarts_[e19] = -1);
  }
  disposeInternal() {
    this.release(), super.disposeInternal();
  }
};
function V(e19, t7, n7, r7) {
  let i7;
  return i7 = n7 && n7.length ? n7.shift() : al ? new class extends OffscreenCanvas {
    style = {};
  }(e19 ?? 300, t7 ?? 150) : document.createElement(`canvas`), e19 && (i7.width = e19), t7 && (i7.height = t7), i7.getContext(`2d`, r7);
}
var pl;
function ml() {
  return pl || (pl = V(1, 1));
}
function hl(e19) {
  let t7 = e19.canvas;
  t7.width = 1, t7.height = 1, e19.clearRect(0, 0, 1, 1);
}
function gl(e19, t7) {
  let n7 = t7.parentNode;
  n7 && n7.replaceChild(e19, t7);
}
function _l() {
  return new Proxy({ childNodes: [], appendChild: function(e19) {
    return this.childNodes.push(e19), e19;
  }, remove: function() {
  }, removeChild: function(e19) {
    let t7 = this.childNodes.indexOf(e19);
    if (t7 === -1) throw Error(`Node to remove was not found`);
    return this.childNodes.splice(t7, 1), e19;
  }, insertBefore: function(e19, t7) {
    let n7 = this.childNodes.indexOf(t7);
    if (n7 === -1) throw Error(`Reference node not found`);
    return this.childNodes.splice(n7, 0, e19), e19;
  }, style: {} }, { get(e19, t7, n7) {
    return t7 === `firstElementChild` ? e19.childNodes.length > 0 ? e19.childNodes[0] : null : Reflect.get(e19, t7, n7);
  } });
}
function eu(e19) {
  return typeof HTMLCanvasElement < `u` && e19 instanceof HTMLCanvasElement || typeof OffscreenCanvas < `u` && e19 instanceof OffscreenCanvas;
}
var tu = class extends fl {
  constructor(e19, t7, n7, r7, i7, a7) {
    super(e19, t7, a7), this.crossOrigin_ = r7 == null ? void 0 : r7.crossOrigin, this.referrerPolicy_ = r7 == null ? void 0 : r7.referrerPolicy, this.src_ = n7, this.key = n7, this.image_, al ? this.image_ = new OffscreenCanvas(1, 1) : (this.image_ = new Image(), this.crossOrigin_ !== null && this.crossOrigin_ !== void 0 && (this.image_.crossOrigin = this.crossOrigin_), this.referrerPolicy_ !== void 0 && (this.image_.referrerPolicy = this.referrerPolicy_)), this.unlisten_ = null, this.tileLoadFunction_ = i7;
  }
  getImage() {
    return this.image_;
  }
  setImage(e19) {
    this.image_ = e19, this.state = B.LOADED, this.unlistenImage_(), this.changed();
  }
  getCrossOrigin() {
    return this.crossOrigin_ ?? null;
  }
  getReferrerPolicy() {
    return this.referrerPolicy_;
  }
  handleImageError_() {
    this.state = B.ERROR, this.unlistenImage_(), this.image_ = (function() {
      let e19 = V(1, 1);
      return e19.fillStyle = `rgba(0,0,0,0)`, e19.fillRect(0, 0, 1, 1), e19.canvas;
    })(), this.changed();
  }
  handleImageLoad_() {
    if (al) this.state = B.LOADED;
    else {
      let e19 = this.image_;
      this.state = e19.naturalWidth && e19.naturalHeight ? B.LOADED : B.EMPTY;
    }
    this.unlistenImage_(), this.changed();
  }
  load() {
    if (this.state == B.ERROR && (this.state = B.IDLE, this.image_ = new Image(), this.crossOrigin_ !== null && this.crossOrigin_ !== void 0 && (this.image_.crossOrigin = this.crossOrigin_), this.referrerPolicy_ !== void 0 && (this.image_.referrerPolicy = this.referrerPolicy_)), this.state == B.IDLE) {
      this.state = B.LOADING, this.changed(), this.tileLoadFunction_(this, this.src_);
      let e19 = this.image_;
      e19 && (this.unlisten_ = (function(e20, t7, n7) {
        let r7 = true, i7 = false, a7 = false, o7 = [p(e20, h.LOAD, function() {
          a7 = true, i7 || t7();
        })];
        return e20.src && ol ? (i7 = true, e20.decode().then(function() {
          r7 && t7();
        }).catch(function(e21) {
          r7 && (a7 ? t7() : n7());
        })) : o7.push(p(e20, h.ERROR, n7)), function() {
          r7 = false, o7.forEach(m);
        };
      })(e19, this.handleImageLoad_.bind(this), this.handleImageError_.bind(this)));
    }
  }
  unlistenImage_() {
    this.unlisten_ && (this.unlisten_ = (this.unlisten_(), null));
  }
  disposeInternal() {
    this.unlistenImage_(), this.image_ = null, super.disposeInternal();
  }
}, nu = class {
  constructor(e19, t7, n7) {
    this.decay_ = e19, this.minVelocity_ = t7, this.delay_ = n7, this.points_ = [], this.angle_ = 0, this.initialVelocity_ = 0;
  }
  begin() {
    this.points_.length = 0, this.angle_ = 0, this.initialVelocity_ = 0;
  }
  update(e19, t7) {
    this.points_.push(e19, t7, Date.now());
  }
  end() {
    if (this.points_.length < 6) return false;
    let e19 = Date.now() - this.delay_, t7 = this.points_.length - 3;
    if (this.points_[t7 + 2] < e19) return false;
    let n7 = t7 - 3;
    for (; n7 > 0 && this.points_[n7 + 2] > e19; ) n7 -= 3;
    let r7 = this.points_[t7 + 2] - this.points_[n7 + 2];
    if (r7 < 1e3 / 60) return false;
    let i7 = this.points_[t7] - this.points_[n7], a7 = this.points_[t7 + 1] - this.points_[n7 + 1];
    return this.angle_ = Math.atan2(a7, i7), this.initialVelocity_ = Math.sqrt(i7 * i7 + a7 * a7) / r7, this.initialVelocity_ > this.minVelocity_;
  }
  getDistance() {
    return (this.minVelocity_ - this.initialVelocity_) / this.decay_;
  }
  getAngle() {
    return this.angle_;
  }
};
function ru(e19, t7, n7, r7, i7, a7, o7) {
  let s7, c7, l7 = (n7 - t7) / r7;
  if (l7 === 1) s7 = t7;
  else if (l7 === 2) s7 = t7, c7 = i7;
  else if (l7 !== 0) {
    let a9 = e19[t7], o9 = e19[t7 + 1], l9 = 0, u7 = [0];
    for (let i9 = t7 + r7; i9 < n7; i9 += r7) {
      let t9 = e19[i9], n9 = e19[i9 + 1];
      l9 += Math.sqrt((t9 - a9) * (t9 - a9) + (n9 - o9) * (n9 - o9)), u7.push(l9), a9 = t9, o9 = n9;
    }
    let d7 = i7 * l9, f7 = (function(e20, t9, n9) {
      let r9, i9;
      n9 || (n9 = _);
      let a10 = 0, o10 = e20.length, s9 = false;
      for (; a10 < o10; ) r9 = a10 + (o10 - a10 >> 1), (i9 = +n9(e20[r9], t9)) < 0 ? a10 = r9 + 1 : (o10 = r9, s9 = !i9);
      return s9 ? a10 : ~a10;
    })(u7, d7);
    f7 < 0 ? (c7 = (d7 - u7[-f7 - 2]) / (u7[-f7 - 1] - u7[-f7 - 2]), s7 = t7 + (-f7 - 2) * r7) : s7 = t7 + f7 * r7;
  }
  o7 = o7 !== void 0 && o7 > 1 ? o7 : 2, a7 || (a7 = Array(o7));
  for (let t9 = 0; t9 < o7; ++t9) a7[t9] = s7 === void 0 ? NaN : c7 === void 0 ? e19[s7 + t9] : dn(e19[s7 + t9], e19[s7 + r7 + t9], c7);
  return a7;
}
function iu(e19, t7, n7, r7) {
  let i7 = e19[t7], a7 = e19[t7 + 1], o7 = 0;
  for (let s7 = t7 + r7; s7 < n7; s7 += r7) {
    let t9 = e19[s7], n9 = e19[s7 + 1];
    o7 += Math.sqrt((t9 - i7) * (t9 - i7) + (n9 - a7) * (n9 - a7)), i7 = t9, a7 = n9;
  }
  return o7;
}
var au = [NaN, NaN, NaN, 0], ou, su = /^rgba?\(\s*(\d+%?)\s+(\d+%?)\s+(\d+%?)(?:\s*\/\s*(\d+%|\d*\.\d+|[01]))?\s*\)$/i, cu = /^rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*(\d+%|\d*\.\d+|[01]))?\s*\)$/i, lu = /^rgba?\(\s*(\d+%)\s*,\s*(\d+%)\s*,\s*(\d+%)(?:\s*,\s*(\d+%|\d*\.\d+|[01]))?\s*\)$/i, uu = /^#([\da-f]{3,4}|[\da-f]{6}|[\da-f]{8})$/i;
function du(e19, t7) {
  return e19.endsWith(`%`) ? Number(e19.substring(0, e19.length - 1)) / t7 : Number(e19);
}
function fu(e19) {
  throw Error(`failed to parse "` + e19 + `" as color`);
}
function pu(e19) {
  if (e19.toLowerCase().startsWith(`rgb`)) {
    let t9 = e19.match(cu) || e19.match(su) || e19.match(lu);
    if (t9) {
      let e20 = t9[4], n9 = 100 / 255;
      return [L(du(t9[1], n9) + 0.5 | 0, 0, 255), L(du(t9[2], n9) + 0.5 | 0, 0, 255), L(du(t9[3], n9) + 0.5 | 0, 0, 255), e20 === void 0 ? 1 : L(du(e20, 100), 0, 1)];
    }
    fu(e19);
  }
  if (e19.startsWith(`#`)) {
    if (uu.test(e19)) {
      let t9 = e19.substring(1), n9 = t9.length <= 4 ? 1 : 2, r9 = [0, 0, 0, 255];
      for (let e20 = 0, i9 = t9.length; e20 < i9; e20 += n9) {
        let i10 = parseInt(t9.substring(e20, e20 + n9), 16);
        n9 === 1 && (i10 += i10 << 4), r9[e20 / n9] = i10;
      }
      return r9[3] /= 255, r9;
    }
    fu(e19);
  }
  let t7 = ou || (ou = V(1, 1, void 0, { willReadFrequently: true, desynchronized: true }));
  t7.fillStyle = `#abcdef`;
  let n7 = t7.fillStyle;
  t7.fillStyle = e19, t7.fillStyle === n7 && (t7.fillStyle = `#fedcba`, n7 = t7.fillStyle, t7.fillStyle = e19, t7.fillStyle === n7 && fu(e19));
  let r7 = t7.fillStyle;
  if (r7.startsWith(`#`) || r7.startsWith(`rgba`)) return pu(r7);
  t7.clearRect(0, 0, 1, 1), t7.fillRect(0, 0, 1, 1);
  let i7 = Array.from(t7.getImageData(0, 0, 1, 1).data);
  return i7[3] = fn(i7[3] / 255, 3), i7;
}
var mu = 1024, hu = {}, gu = 0;
function _u(e19) {
  if (e19.length === 4) return e19;
  let t7 = e19.slice();
  return t7[3] = 1, t7;
}
function ed(e19) {
  return e19 > 31308e-7 ? e19 ** (1 / 2.4) * 269.025 - 14.025 : e19 * 3294.6;
}
function td(e19) {
  return e19 > 0.2068965 ? e19 ** 3 : (e19 - 4 / 29) * (108 / 841);
}
function nd(e19) {
  return e19 > 10.314724 ? ((e19 + 14.025) / 269.025) ** 2.4 : e19 / 3294.6;
}
function rd(e19) {
  return e19 > 88564e-7 ? e19 ** (1 / 3) : e19 / (108 / 841) + 4 / 29;
}
function id(e19) {
  let t7 = nd(e19[0]), n7 = nd(e19[1]), r7 = nd(e19[2]), i7 = rd(t7 * 0.222488403 + n7 * 0.716873169 + r7 * 0.06060791), a7 = 500 * (rd(t7 * 0.452247074 + n7 * 0.399439023 + r7 * 0.148375274) - i7), o7 = 200 * (i7 - rd(t7 * 0.016863605 + n7 * 0.117638439 + r7 * 0.865350722)), s7 = 180 / Math.PI * Math.atan2(o7, a7);
  return [116 * i7 - 16, Math.sqrt(a7 * a7 + o7 * o7), s7 < 0 ? s7 + 360 : s7, e19[3]];
}
function ad(e19) {
  if (e19 === `none`) return au;
  if (hu.hasOwnProperty(e19)) return hu[e19];
  if (gu >= mu) {
    let e20 = 0;
    for (let t9 in hu) e20++ & 3 || (delete hu[t9], --gu);
  }
  let t7 = pu(e19);
  t7.length !== 4 && fu(e19);
  for (let n7 of t7) isNaN(n7) && fu(e19);
  return hu[e19] = t7, ++gu, t7;
}
function od(e19) {
  return Array.isArray(e19) ? e19 : ad(e19);
}
function sd(e19) {
  let t7 = e19[0];
  t7 != (t7 | 0) && (t7 = t7 + 0.5 | 0);
  let n7 = e19[1];
  n7 != (n7 | 0) && (n7 = n7 + 0.5 | 0);
  let r7 = e19[2];
  r7 != (r7 | 0) && (r7 = r7 + 0.5 | 0);
  let i7 = e19[3] === void 0 ? 1 : Math.round(e19[3] * 1e3) / 1e3;
  return `rgba(` + t7 + `,` + n7 + `,` + r7 + `,` + i7 + `)`;
}
function cd(e19, t7) {
  let n7 = t7 ? od(t7) : `null`;
  return e19 + `:` + n7;
}
var ld = new class {
  constructor() {
    this.cache_ = {}, this.patternCache_ = {}, this.cacheSize_ = 0, this.maxCacheSize_ = 1024;
  }
  clear() {
    this.cache_ = {}, this.patternCache_ = {}, this.cacheSize_ = 0;
  }
  canExpireCache() {
    return this.cacheSize_ > this.maxCacheSize_;
  }
  expire() {
    if (this.canExpireCache()) {
      let e19 = 0;
      for (let t7 in this.cache_) {
        let n7 = this.cache_[t7];
        !(e19++ & 3) && !n7.hasListener() && (delete this.cache_[t7], delete this.patternCache_[t7], --this.cacheSize_);
      }
    }
  }
  get(e19, t7) {
    let n7 = cd(e19, t7);
    return n7 in this.cache_ ? this.cache_[n7] : null;
  }
  getPattern(e19, t7) {
    let n7 = cd(e19, t7);
    return n7 in this.patternCache_ ? this.patternCache_[n7] : null;
  }
  set(e19, t7, n7, r7) {
    let i7 = cd(e19, t7), a7 = i7 in this.cache_;
    if (n7 && (this.cache_[i7] = n7), r7 && n7) {
      if (n7.getImageState() === z.IDLE && n7.load(), n7.getImageState() === z.LOADING) n7.ready().then(() => {
        let e20 = ml().createPattern(n7.getImage(1), `repeat`);
        e20 && (this.patternCache_[i7] = e20);
      });
      else {
        let e20 = ml().createPattern(n7.getImage(1), `repeat`);
        e20 && (this.patternCache_[i7] = e20);
      }
    }
    a7 || ++this.cacheSize_;
  }
  setSize(e19) {
    this.maxCacheSize_ = e19, this.expire();
  }
}(), ud = null, dd = class extends M {
  constructor(e19, t7, n7, r7, i7) {
    super(), this.hitDetectionImage_ = null, this.image_ = e19, this.crossOrigin_ = (n7 == null ? void 0 : n7.crossOrigin) ?? null, this.referrerPolicy_ = n7 == null ? void 0 : n7.referrerPolicy, this.canvas_ = {}, this.color_ = i7, this.imageState_ = r7 === void 0 ? z.IDLE : r7, this.size_ = e19 && e19.width && e19.height ? [e19.width, e19.height] : null, this.src_ = t7, this.tainted_, this.ready_ = null;
  }
  initializeImage_() {
    this.image_ = new Image(), this.crossOrigin_ !== null && (this.image_.crossOrigin = this.crossOrigin_), this.referrerPolicy_ !== void 0 && (this.image_.referrerPolicy = this.referrerPolicy_);
  }
  isTainted_() {
    if (this.tainted_ === void 0 && this.imageState_ === z.LOADED) {
      let e19 = this.image_;
      if (!e19) return false;
      (ud || (ud = V(1, 1, void 0, { willReadFrequently: true }))).drawImage(e19, 0, 0);
      try {
        ud.getImageData(0, 0, 1, 1), this.tainted_ = false;
      } catch {
        ud = null, this.tainted_ = true;
      }
    }
    return this.tainted_ === true;
  }
  dispatchChangeEvent_() {
    this.dispatchEvent(h.CHANGE);
  }
  handleImageError_() {
    this.imageState_ = z.ERROR, this.dispatchChangeEvent_();
  }
  handleImageLoad_() {
    this.imageState_ = z.LOADED;
    let e19 = this.image_;
    e19 && `width` in e19 && `height` in e19 && (this.size_ = [e19.width, e19.height]), this.dispatchChangeEvent_();
  }
  getImage(e19) {
    this.image_ || this.initializeImage_(), this.replaceColor_(e19);
    let t7 = this.image_;
    return this.canvas_[e19] ? this.canvas_[e19] : t7;
  }
  setImage(e19) {
    this.image_ = e19;
  }
  getPixelRatio(e19) {
    return this.replaceColor_(e19), this.canvas_[e19] ? e19 : 1;
  }
  getImageState() {
    return this.imageState_;
  }
  getHitDetectionImage() {
    if (this.image_ || this.initializeImage_(), !this.hitDetectionImage_) {
      if (this.isTainted_()) {
        let e19 = this.size_;
        if (!e19) return this.image_;
        let t7 = e19[0], n7 = e19[1], r7 = V(t7, n7);
        r7.fillRect(0, 0, t7, n7), this.hitDetectionImage_ = r7.canvas;
      } else this.hitDetectionImage_ = this.image_;
    }
    return this.hitDetectionImage_;
  }
  getSize() {
    return this.size_;
  }
  getSrc() {
    return this.src_;
  }
  load() {
    if (this.imageState_ === z.IDLE) {
      this.image_ || this.initializeImage_(), this.imageState_ = z.LOADING;
      try {
        this.src_ !== void 0 && (this.image_.src = this.src_);
      } catch {
        this.handleImageError_();
      }
      this.image_ instanceof HTMLImageElement && (function(e19, t7) {
        return t7 && (e19.src = t7), e19.src && ol ? new Promise((t9, n7) => e19.decode().then(() => t9(e19)).catch((r7) => e19.complete && e19.width ? t9(e19) : n7(r7))) : (function(e20, t9) {
          return new Promise((t10, n7) => {
            function r7() {
              a7(), t10(e20);
            }
            function i7() {
              a7(), n7(Error(`Image load error`));
            }
            function a7() {
              e20.removeEventListener(`load`, r7), e20.removeEventListener(`error`, i7);
            }
            e20.addEventListener(`load`, r7), e20.addEventListener(`error`, i7);
          });
        })(e19);
      })(this.image_, this.src_).then((e19) => {
        this.image_ = e19, this.handleImageLoad_();
      }).catch(this.handleImageError_.bind(this));
    }
  }
  replaceColor_(e19) {
    var t7;
    if (!this.color_ || this.canvas_[e19] || this.imageState_ !== z.LOADED) return;
    let n7 = this.image_;
    if (!n7) return;
    let r7 = V(Math.ceil(n7.width * e19), Math.ceil(n7.height * e19)), i7 = r7.canvas;
    r7.scale(e19, e19), r7.drawImage(n7, 0, 0), r7.globalCompositeOperation = `multiply`, r7.fillStyle = typeof (t7 = this.color_) == `string` ? t7 : sd(t7), r7.fillRect(0, 0, i7.width / e19, i7.height / e19), r7.globalCompositeOperation = `destination-in`, r7.drawImage(n7, 0, 0), this.canvas_[e19] = i7;
  }
  ready() {
    return this.ready_ || (this.ready_ = new Promise((e19) => {
      if (this.imageState_ === z.LOADED || this.imageState_ === z.ERROR) e19();
      else {
        let t7 = () => {
          (this.imageState_ === z.LOADED || this.imageState_ === z.ERROR) && (this.removeEventListener(h.CHANGE, t7), e19());
        };
        this.addEventListener(h.CHANGE, t7);
      }
    })), this.ready_;
  }
};
function fd(e19, t7, n7, r7, i7, a7) {
  let o7 = t7 === void 0 ? void 0 : ld.get(t7, i7);
  return o7 || (o7 = new dd(e19, e19 && `src` in e19 ? e19.src || void 0 : t7, n7, r7, i7), t7 !== void 0 && ld.set(t7, i7, o7, a7)), a7 && o7 && t7 !== void 0 && !ld.getPattern(t7, i7) && ld.set(t7, i7, o7, a7), o7;
}
function pd(e19) {
  return e19 ? Array.isArray(e19) ? sd(e19) : typeof e19 == `object` && `src` in e19 ? (function(e20) {
    if (!e20.offset || !e20.size) return ld.getPattern(e20.src, e20.color ?? null);
    let t7 = e20.src + `:` + e20.offset, n7 = ld.getPattern(t7, e20.color ?? null);
    if (n7) return n7;
    let r7 = ld.get(e20.src, null);
    if (!r7 || r7.getImageState() !== z.LOADED) return null;
    let i7 = V(e20.size[0], e20.size[1]);
    return i7.drawImage(r7.getImage(1), e20.offset[0], e20.offset[1], e20.size[0], e20.size[1], 0, 0, e20.size[0], e20.size[1]), fd(i7.canvas, t7, {}, z.LOADED, e20.color ?? null, true), ld.getPattern(t7, e20.color ?? null);
  })(e19) : e19 : null;
}
function md(e19, t7, n7, r7, i7, a7, o7, s7) {
  o7 ?? (o7 = []), s7 ?? (s7 = r7);
  let c7 = e19[t7 + r7], l7 = e19[t7 + r7 + 1], u7 = e19[n7 - 2 * r7], d7 = e19[n7 - 2 * r7 + 1], f7, p7, m7, h7, g7, _5, v2, y2, b2 = 0;
  for (let x2 = t7; x2 < n7; x2 += r7) {
    m7 = f7, h7 = p7, _5 = g7 = void 0, x2 + r7 < n7 && (g7 = e19[x2 + r7], _5 = e19[x2 + r7 + 1]), a7 && x2 === t7 && (m7 = u7, h7 = d7), a7 && x2 === n7 - r7 && (g7 = c7, _5 = l7), f7 = e19[x2], p7 = e19[x2 + 1], [v2, y2] = hd(f7, p7, m7, h7, g7, _5, i7), o7[b2++] = v2, o7[b2++] = y2;
    for (let t9 = 2; t9 < s7; t9++) o7[b2++] = e19[x2 + t9];
  }
  return o7.length != b2 && (o7.length = b2), o7;
}
function hd(e19, t7, n7, r7, i7, a7, o7) {
  let s7, c7;
  n7 !== void 0 && r7 !== void 0 ? (s7 = e19 - n7, c7 = t7 - r7) : i7 !== void 0 && a7 !== void 0 ? (s7 = i7 - e19, c7 = a7 - t7) : (s7 = 1, c7 = 0);
  let l7 = Math.hypot(s7, c7), u7 = s7 / l7, d7 = c7 / l7;
  if (s7 = -d7, c7 = u7, n7 === void 0 || r7 === void 0 || i7 === void 0 || a7 === void 0) return [e19 + s7 * o7, t7 + c7 * o7];
  let f7 = (function(e20, t9, n9) {
    let r9 = Math.sqrt((t9[0] - e20[0]) * (t9[0] - e20[0]) + (t9[1] - e20[1]) * (t9[1] - e20[1])), i9 = [(t9[0] - e20[0]) / r9, (t9[1] - e20[1]) / r9], a9 = [-i9[1], i9[0]], o9 = Math.sqrt((n9[0] - e20[0]) * (n9[0] - e20[0]) + (n9[1] - e20[1]) * (n9[1] - e20[1])), s9 = [(n9[0] - e20[0]) / o9, (n9[1] - e20[1]) / o9], c9 = r9 === 0 || o9 === 0 ? 0 : Math.acos(L(s9[0] * i9[0] + s9[1] * i9[1], -1, 1));
    return c9 = Math.max(c9, 1e-5), s9[0] * a9[0] + s9[1] * a9[1] > 0 ? c9 : Math.PI * 2 - c9;
  })([e19, t7], [n7, r7], [i7, a7]);
  if (Math.cos(f7) > 0.998) return [e19 + u7 * o7, t7 + d7 * o7];
  let p7 = Math.cos(f7 / 2), m7 = Math.sin(f7 / 2), h7 = m7 * s7 + p7 * c7, g7 = -p7 * s7 + m7 * c7, _5 = 1 / m7 * h7, v2 = 1 / m7 * g7;
  return [e19 + _5 * o7, t7 + v2 * o7];
}
function gd(e19, t7, n7 = false) {
  for (let r7 = 0, i7 = e19.length - 2; r7 < i7; r7 += t7) {
    let i9 = n7 && r7 === 0 ? e19.length - 3 * t7 : e19.length - 2 * t7;
    for (let n9 = i9; n9 > r7 + t7; n9 -= t7) {
      let i10 = e19[r7], a7 = e19[r7 + 1], o7 = e19[r7 + t7], s7 = e19[r7 + t7 + 1], c7 = e19[n9], l7 = e19[n9 + 1], u7 = e19[n9 + t7], d7 = e19[n9 + t7 + 1], f7 = (d7 - l7) * (o7 - i10) - (u7 - c7) * (s7 - a7);
      if (f7 === 0) continue;
      let p7 = ((u7 - c7) * (a7 - l7) - (d7 - l7) * (i10 - c7)) / f7, m7 = ((o7 - i10) * (a7 - l7) - (s7 - a7) * (i10 - c7)) / f7;
      if (p7 > 0 && p7 < 1 && m7 > 0 && m7 < 1) {
        let c9 = i10 + p7 * (o7 - i10), l9 = a7 + p7 * (s7 - a7);
        e19[r7 + t7] = c9, e19[r7 + t7 + 1] = l9, e19.splice(r7 + 2 * t7, n9 - r7 - t7);
        break;
      }
    }
  }
  return e19;
}
var _d = class {
  drawCustom(e19, t7, n7, r7, i7) {
  }
  drawGeometry(e19) {
  }
  setStyle(e19) {
  }
  drawCircle(e19, t7, n7) {
  }
  drawFeature(e19, t7, n7) {
  }
  drawGeometryCollection(e19, t7, n7) {
  }
  drawLineString(e19, t7, n7) {
  }
  drawMultiLineString(e19, t7, n7) {
  }
  drawMultiPoint(e19, t7, n7) {
  }
  drawMultiPolygon(e19, t7, n7) {
  }
  drawPoint(e19, t7, n7) {
  }
  drawPolygon(e19, t7, n7) {
  }
  drawText(e19, t7, n7) {
  }
  setFillStrokeStyle(e19, t7) {
  }
  setImageStyle(e19, t7) {
  }
  setTextStyle(e19, t7) {
  }
}, ef = `ol-hidden`, tf = `ol-unselectable`, nf = `ol-control`, rf = `ol-collapsed`, af = RegExp(`^\\s*(?=(?:(?:[-a-z]+\\s*){0,2}(italic|oblique))?)(?=(?:(?:[-a-z]+\\s*){0,2}(small-caps))?)(?=(?:(?:[-a-z]+\\s*){0,2}(bold(?:er)?|lighter|[1-9]00 ))?)(?:(?:normal|\\1|\\2|\\3)\\s*){0,3}((?:xx?-)?(?:small|large)|medium|smaller|larger|[\\.\\d]+(?:\\%|in|[cem]m|ex|p[ctx]))(?:\\s*\\/\\s*(normal|[\\.\\d]+(?:\\%|in|[cem]m|ex|p[ctx])?))?\\s*([-,\\"\\'\\sa-z0-9]+?)\\s*$`, `i`), of = [`style`, `variant`, `weight`, `size`, `lineHeight`, `family`], sf = { normal: 400, bold: 700 }, cf = function(e19) {
  let t7 = e19.match(af);
  if (!t7) return null;
  let n7 = { lineHeight: `normal`, size: `1.2em`, style: `normal`, weight: `400`, variant: `normal` };
  for (let e20 = 0, r7 = of.length; e20 < r7; ++e20) {
    let r9 = t7[e20 + 1];
    r9 !== void 0 && (n7[of[e20]] = typeof r9 == `string` ? r9.trim() : r9);
  }
  return isNaN(Number(n7.weight)) && n7.weight in sf && (n7.weight = sf[n7.weight]), n7.families = n7.family.split(/,\s?/).map((e20) => e20.trim().replace(/^['"]|['"]$/g, ``)), n7;
}, lf = `10px sans-serif`, uf = `#000`, df = `round`, ff = [], pf = `round`, mf = `#000`, hf = `center`, gf = `middle`, _f = [0, 0, 0, 0], ep = new ne(), tp = null, np, rp = {}, ip = /* @__PURE__ */ new Set([`serif`, `sans-serif`, `monospace`, `cursive`, `fantasy`, `system-ui`, `ui-serif`, `ui-sans-serif`, `ui-monospace`, `ui-rounded`, `emoji`, `math`, `fangsong`]);
function ap(e19, t7, n7) {
  return `${e19} ${t7} 16px "${n7}"`;
}
var op = /* @__PURE__ */ (function() {
  let e19, t7;
  async function n7(e20) {
    await t7.ready;
    let n9 = cf(e20);
    if (!n9) return false;
    let r9 = n9.families[0].toLowerCase(), i7 = n9.weight, a7 = [];
    return t7.forEach((e21) => {
      let t9 = e21.family.replace(/^['"]|['"]$/g, ``).toLowerCase(), o7 = sf[e21.weight] || e21.weight;
      t9 === r9 && e21.style === n9.style && o7 == i7 && a7.push(e21);
    }), a7.length !== 0 && (await Promise.all(a7.map((e21) => e21.load().then(() => true, () => false)))).some((e21) => e21);
  }
  async function r7() {
    await t7.ready;
    let i7 = true, a7 = ep.getProperties(), o7 = Object.keys(a7).filter((e20) => a7[e20] < 100);
    for (let e20 = o7.length - 1; e20 >= 0; --e20) {
      let t9 = o7[e20], r9 = a7[t9];
      r9 < 100 && (await n7(t9) ? (u(rp), ep.set(t9, 100)) : (r9 += 10, ep.set(t9, r9, true), r9 < 100 && (i7 = false)));
    }
    e19 = void 0, i7 || (e19 = setTimeout(r7, 100));
  }
  return async function(n9) {
    t7 || (t7 = al ? self.fonts : document.fonts);
    let i7 = cf(n9);
    if (!i7) return;
    let a7 = i7.families, o7 = false;
    for (let e20 of a7) {
      if (ip.has(e20)) continue;
      let t9 = ap(i7.style, i7.weight, e20);
      ep.get(t9) === void 0 && (ep.set(t9, 0, true), o7 = true);
    }
    o7 && (clearTimeout(e19), e19 = setTimeout(r7, 100));
  };
})(), sp = /* @__PURE__ */ (function() {
  let e19;
  return function(t7) {
    let n7 = rp[t7];
    if (n7 == null) {
      if (al) {
        let e20 = cf(t7), r7 = cp(t7, `\u017Dg`);
        n7 = (!e20 || isNaN(Number(e20.lineHeight)) ? 1.2 : Number(e20.lineHeight)) * (r7.actualBoundingBoxAscent + r7.actualBoundingBoxDescent);
      } else e19 || (e19 = document.createElement(`div`), e19.innerHTML = `M`, e19.style.minHeight = `0`, e19.style.maxHeight = `none`, e19.style.height = `auto`, e19.style.padding = `0`, e19.style.border = `none`, e19.style.position = `absolute`, e19.style.display = `block`, e19.style.left = `-99999px`), e19.style.font = t7, document.body.appendChild(e19), n7 = e19.offsetHeight, document.body.removeChild(e19);
      rp[t7] = n7;
    }
    return n7;
  };
})();
function cp(e19, t7) {
  return tp || (tp = V(1, 1)), e19 != np && (tp.font = e19, np = tp.font), tp.measureText(t7);
}
function lp(e19, t7) {
  return cp(e19, t7).width;
}
function up(e19, t7, n7) {
  if (t7 in n7) return n7[t7];
  let r7 = t7.split(`
`).reduce((t9, n9) => Math.max(t9, lp(e19, n9)), 0);
  return n7[t7] = r7, r7;
}
var dp = class extends _d {
  constructor(e19, t7, n7, r7, i7, a7, o7) {
    super(), this.context_ = e19, this.pixelRatio_ = t7, this.extent_ = n7, this.transform_ = r7, this.transformRotation_ = r7 ? fn(Math.atan2(r7[1], r7[0]), 10) : 0, this.viewRotation_ = i7, this.squaredTolerance_ = a7, this.userTransform_ = o7, this.contextFillState_ = null, this.contextStrokeState_ = null, this.contextTextState_ = null, this.fillState_ = null, this.strokeState_ = null, this.image_ = null, this.imageAnchorX_ = 0, this.imageAnchorY_ = 0, this.imageHeight_ = 0, this.imageOpacity_ = 0, this.imageOriginX_ = 0, this.imageOriginY_ = 0, this.imageRotateWithView_ = false, this.imageRotation_ = 0, this.imageScale_ = [0, 0], this.imageWidth_ = 0, this.text_ = ``, this.textOffsetX_ = 0, this.textOffsetY_ = 0, this.textRotateWithView_ = false, this.textRotation_ = 0, this.textScale_ = [0, 0], this.textFillState_ = null, this.textStrokeState_ = null, this.textState_ = null, this.pixelCoordinates_ = [], this.tmpLocalTransform_ = _o();
  }
  drawImages_(e19, t7, n7, r7) {
    if (!this.image_) return;
    let i7 = is(e19, t7, n7, r7, this.transform_, this.pixelCoordinates_), a7 = this.context_, o7 = this.tmpLocalTransform_, s7 = a7.globalAlpha;
    this.imageOpacity_ != 1 && (a7.globalAlpha = s7 * this.imageOpacity_);
    let c7 = this.imageRotation_;
    this.transformRotation_ === 0 && (c7 -= this.viewRotation_), this.imageRotateWithView_ && (c7 += this.viewRotation_);
    for (let e20 = 0, t9 = i7.length; e20 < t9; e20 += 2) {
      let t10 = i7[e20] - this.imageAnchorX_, n9 = i7[e20 + 1] - this.imageAnchorY_;
      if (c7 !== 0 || this.imageScale_[0] != 1 || this.imageScale_[1] != 1) {
        let e21 = t10 + this.imageAnchorX_, r9 = n9 + this.imageAnchorY_;
        es(o7, e21, r9, 1, 1, c7, -e21, -r9), a7.save(), a7.transform.apply(a7, o7), a7.translate(e21, r9), a7.scale(this.imageScale_[0], this.imageScale_[1]), a7.drawImage(this.image_, this.imageOriginX_, this.imageOriginY_, this.imageWidth_, this.imageHeight_, -this.imageAnchorX_, -this.imageAnchorY_, this.imageWidth_, this.imageHeight_), a7.restore();
      } else a7.drawImage(this.image_, this.imageOriginX_, this.imageOriginY_, this.imageWidth_, this.imageHeight_, t10, n9, this.imageWidth_, this.imageHeight_);
    }
    this.imageOpacity_ != 1 && (a7.globalAlpha = s7);
  }
  drawText_(e19, t7, n7, r7) {
    if (!this.textState_ || this.text_ === ``) return;
    this.textFillState_ && this.setContextFillState_(this.textFillState_), this.textStrokeState_ && this.setContextStrokeState_(this.textStrokeState_), this.setContextTextState_(this.textState_);
    let i7 = is(e19, t7, n7, r7, this.transform_, this.pixelCoordinates_), a7 = this.context_, o7 = this.textRotation_;
    for (this.transformRotation_ === 0 && (o7 -= this.viewRotation_), this.textRotateWithView_ && (o7 += this.viewRotation_); t7 < n7; t7 += r7) {
      let e20 = i7[t7] + this.textOffsetX_, n9 = i7[t7 + 1] + this.textOffsetY_;
      o7 !== 0 || this.textScale_[0] != 1 || this.textScale_[1] != 1 ? (a7.save(), a7.translate(e20 - this.textOffsetX_, n9 - this.textOffsetY_), a7.rotate(o7), a7.translate(this.textOffsetX_, this.textOffsetY_), a7.scale(this.textScale_[0], this.textScale_[1]), this.textStrokeState_ && a7.strokeText(this.text_, 0, 0), this.textFillState_ && a7.fillText(this.text_, 0, 0), a7.restore()) : (this.textStrokeState_ && a7.strokeText(this.text_, e20, n9), this.textFillState_ && a7.fillText(this.text_, e20, n9));
    }
  }
  moveToLineTo_(e19, t7, n7, r7, i7, a7) {
    let o7 = this.context_, s7 = a7 ?? 0, c7 = is(e19, t7, n7, r7, this.transform_, this.pixelCoordinates_);
    if (Math.abs(s7) > 0) {
      let e20 = c7.length, t9 = i7 || Math.abs(c7[0] - c7[e20 - 2]) < 1e-6 && Math.abs(c7[1] - c7[e20 - 1]) < 1e-6;
      c7 = md(c7, 0, e20, 2, s7, t9, c7), gd(c7, 2, t9);
    }
    o7.moveTo(c7[0], c7[1]);
    let l7 = c7.length;
    i7 && (l7 -= 2);
    for (let e20 = 2; e20 < l7; e20 += 2) o7.lineTo(c7[e20], c7[e20 + 1]);
    return i7 && o7.closePath(), n7;
  }
  drawRings_(e19, t7, n7, r7, i7) {
    for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) t7 = this.moveToLineTo_(e19, t7, n7[a7], r7, true, i7);
    return t7;
  }
  drawCircle(e19) {
    if (this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_)), en(this.extent_, e19.getExtent())) {
      if (this.fillState_ || this.strokeState_) {
        this.fillState_ && this.setContextFillState_(this.fillState_), this.strokeState_ && this.setContextStrokeState_(this.strokeState_);
        let t7 = (function(e20, t9, n9) {
          let r9 = e20.getFlatCoordinates();
          if (!r9) return null;
          let i9 = e20.getStride();
          return is(r9, 0, r9.length, i9, t9, n9);
        })(e19, this.transform_, this.pixelCoordinates_);
        if (!t7) return;
        let n7 = t7[2] - t7[0], r7 = t7[3] - t7[1], i7 = Math.sqrt(n7 * n7 + r7 * r7), a7 = this.context_;
        a7.beginPath(), a7.arc(t7[0], t7[1], i7, 0, 2 * Math.PI), this.fillState_ && a7.fill(), this.strokeState_ && a7.stroke();
      }
      this.text_ !== `` && this.drawText_(e19.getCenter(), 0, 2, 2);
    }
  }
  setStyle(e19) {
    this.setFillStrokeStyle(e19.getFill() ?? null, e19.getStroke() ?? null), this.setImageStyle(e19.getImage() ?? null), this.setTextStyle(e19.getText() ?? null);
  }
  setTransform(e19) {
    this.transform_ = e19;
  }
  drawGeometry(e19) {
    switch (e19.getType()) {
      case `Point`:
        this.drawPoint(e19);
        break;
      case `LineString`:
        this.drawLineString(e19);
        break;
      case `Polygon`:
        this.drawPolygon(e19);
        break;
      case `MultiPoint`:
        this.drawMultiPoint(e19);
        break;
      case `MultiLineString`:
        this.drawMultiLineString(e19);
        break;
      case `MultiPolygon`:
        this.drawMultiPolygon(e19);
        break;
      case `GeometryCollection`:
        this.drawGeometryCollection(e19);
        break;
      case `Circle`:
        this.drawCircle(e19);
    }
  }
  drawFeature(e19, t7) {
    let n7 = t7.getGeometryFunction()(e19);
    n7 && (this.setStyle(t7), this.drawGeometry(n7));
  }
  drawGeometryCollection(e19) {
    let t7 = e19.getGeometriesArray();
    for (let e20 = 0, n7 = t7.length; e20 < n7; ++e20) this.drawGeometry(t7[e20]);
  }
  drawPoint(e19) {
    this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_));
    let t7 = e19.getFlatCoordinates(), n7 = e19.getStride();
    this.image_ && this.drawImages_(t7, 0, t7.length, n7), this.text_ !== `` && this.drawText_(t7, 0, t7.length, n7);
  }
  drawMultiPoint(e19) {
    this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_));
    let t7 = e19.getFlatCoordinates(), n7 = e19.getStride();
    this.image_ && this.drawImages_(t7, 0, t7.length, n7), this.text_ !== `` && this.drawText_(t7, 0, t7.length, n7);
  }
  drawLineString(e19) {
    if (this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_)), en(this.extent_, e19.getExtent())) {
      if (this.strokeState_) {
        this.setContextStrokeState_(this.strokeState_);
        let t7 = this.context_, n7 = e19.getFlatCoordinates();
        t7.beginPath(), this.moveToLineTo_(n7, 0, n7.length, e19.getStride(), false, this.strokeState_.strokeOffset), t7.stroke();
      }
      if (this.text_ !== ``) {
        let t7 = e19.getFlatMidpoint();
        this.drawText_(t7, 0, 2, 2);
      }
    }
  }
  drawMultiLineString(e19) {
    this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_));
    let t7 = e19.getExtent();
    if (en(this.extent_, t7)) {
      if (this.strokeState_) {
        this.setContextStrokeState_(this.strokeState_);
        let t9 = this.context_, n7 = e19.getFlatCoordinates(), r7 = 0, i7 = e19.getEnds(), a7 = e19.getStride();
        t9.beginPath();
        for (let e20 = 0, t10 = i7.length; e20 < t10; ++e20) r7 = this.moveToLineTo_(n7, r7, i7[e20], a7, false, this.strokeState_.strokeOffset);
        t9.stroke();
      }
      if (this.text_ !== ``) {
        let t9 = e19.getFlatMidpoints();
        this.drawText_(t9, 0, t9.length, 2);
      }
    }
  }
  drawPolygon(e19) {
    var _a2;
    if (this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_)), en(this.extent_, e19.getExtent())) {
      if (this.strokeState_ || this.fillState_) {
        this.fillState_ && this.setContextFillState_(this.fillState_), this.strokeState_ && this.setContextStrokeState_(this.strokeState_);
        let t7 = this.context_;
        t7.beginPath(), this.drawRings_(e19.getOrientedFlatCoordinates(), 0, e19.getEnds(), e19.getStride(), (_a2 = this.strokeState_) == null ? void 0 : _a2.strokeOffset), this.fillState_ && t7.fill(), this.strokeState_ && t7.stroke();
      }
      if (this.text_ !== ``) {
        let t7 = e19.getFlatInteriorPoint();
        this.drawText_(t7, 0, 2, 2);
      }
    }
  }
  drawMultiPolygon(e19) {
    var _a2;
    if (this.squaredTolerance_ && (e19 = e19.simplifyTransformed(this.squaredTolerance_, this.userTransform_)), en(this.extent_, e19.getExtent())) {
      if (this.strokeState_ || this.fillState_) {
        this.fillState_ && this.setContextFillState_(this.fillState_), this.strokeState_ && this.setContextStrokeState_(this.strokeState_);
        let t7 = this.context_, n7 = e19.getOrientedFlatCoordinates(), r7 = 0, i7 = e19.getEndss(), a7 = e19.getStride();
        t7.beginPath();
        for (let e20 = 0, t9 = i7.length; e20 < t9; ++e20) {
          let t10 = i7[e20];
          r7 = this.drawRings_(n7, r7, t10, a7, (_a2 = this.strokeState_) == null ? void 0 : _a2.strokeOffset);
        }
        this.fillState_ && t7.fill(), this.strokeState_ && t7.stroke();
      }
      if (this.text_ !== ``) {
        let t7 = e19.getFlatInteriorPoints();
        this.drawText_(t7, 0, t7.length, 2);
      }
    }
  }
  setContextFillState_(e19) {
    let t7 = this.context_, n7 = this.contextFillState_;
    n7 ? n7.fillStyle != e19.fillStyle && (n7.fillStyle = e19.fillStyle, t7.fillStyle = e19.fillStyle) : (t7.fillStyle = e19.fillStyle, this.contextFillState_ = { fillStyle: e19.fillStyle });
  }
  setContextStrokeState_(e19) {
    let t7 = this.context_, n7 = this.contextStrokeState_;
    n7 ? (n7.lineCap != e19.lineCap && (n7.lineCap = e19.lineCap, t7.lineCap = e19.lineCap), S(n7.lineDash, e19.lineDash) || t7.setLineDash(n7.lineDash = e19.lineDash), n7.lineDashOffset != e19.lineDashOffset && (n7.lineDashOffset = e19.lineDashOffset, t7.lineDashOffset = e19.lineDashOffset), n7.lineJoin != e19.lineJoin && (n7.lineJoin = e19.lineJoin, t7.lineJoin = e19.lineJoin), n7.lineWidth != e19.lineWidth && (n7.lineWidth = e19.lineWidth, t7.lineWidth = e19.lineWidth), n7.miterLimit != e19.miterLimit && (n7.miterLimit = e19.miterLimit, t7.miterLimit = e19.miterLimit), n7.strokeStyle != e19.strokeStyle && (n7.strokeStyle = e19.strokeStyle, t7.strokeStyle = e19.strokeStyle)) : (t7.lineCap = e19.lineCap, t7.setLineDash(e19.lineDash), t7.lineDashOffset = e19.lineDashOffset, t7.lineJoin = e19.lineJoin, t7.lineWidth = e19.lineWidth, t7.miterLimit = e19.miterLimit, t7.strokeStyle = e19.strokeStyle, this.contextStrokeState_ = { lineCap: e19.lineCap, lineDash: e19.lineDash, lineDashOffset: e19.lineDashOffset, lineJoin: e19.lineJoin, lineWidth: e19.lineWidth, miterLimit: e19.miterLimit, strokeStyle: e19.strokeStyle });
  }
  setContextTextState_(e19) {
    let t7 = this.context_, n7 = this.contextTextState_, r7 = e19.textAlign ? e19.textAlign : hf;
    n7 ? (n7.font != e19.font && (n7.font = e19.font, t7.font = e19.font), n7.textAlign != r7 && (n7.textAlign = r7, t7.textAlign = r7), n7.textBaseline != e19.textBaseline && (n7.textBaseline = e19.textBaseline, t7.textBaseline = e19.textBaseline)) : (t7.font = e19.font, t7.textAlign = r7, t7.textBaseline = e19.textBaseline, this.contextTextState_ = { font: e19.font, textAlign: r7, textBaseline: e19.textBaseline });
  }
  setFillStrokeStyle(e19, t7) {
    if (!e19) this.fillState_ = null;
    else {
      let t9 = e19.getColor();
      this.fillState_ = { fillStyle: pd(t9 || `#000`) || `#000` };
    }
    if (!t7) this.strokeState_ = null;
    else {
      let e20 = t7.getColor(), n7 = t7.getLineCap(), r7 = t7.getLineDash(), i7 = t7.getLineDashOffset(), a7 = t7.getLineJoin(), o7 = t7.getWidth(), s7 = t7.getMiterLimit(), c7 = r7 || ff, l7 = t7.getOffset();
      this.strokeState_ = { lineCap: n7 === void 0 ? df : n7, lineDash: this.pixelRatio_ === 1 ? c7 : c7.map((e21) => e21 * this.pixelRatio_), lineDashOffset: (i7 || 0) * this.pixelRatio_, lineJoin: a7 === void 0 ? pf : a7, lineWidth: (o7 === void 0 ? 1 : o7) * this.pixelRatio_, miterLimit: s7 === void 0 ? 10 : s7, strokeStyle: pd(e20 || `#000`) || `#000`, strokeOffset: (l7 ?? 0) * this.pixelRatio_ };
    }
  }
  setImageStyle(e19) {
    let t7;
    if (!e19 || !(t7 = e19.getSize())) {
      this.image_ = null;
      return;
    }
    let n7 = e19.getPixelRatio(this.pixelRatio_), r7 = e19.getAnchor(), i7 = e19.getOrigin();
    if (!r7 || !i7) {
      this.image_ = null;
      return;
    }
    this.image_ = e19.getImage(this.pixelRatio_), this.imageAnchorX_ = r7[0] * n7, this.imageAnchorY_ = r7[1] * n7, this.imageHeight_ = t7[1] * n7, this.imageOpacity_ = e19.getOpacity(), this.imageOriginX_ = i7[0], this.imageOriginY_ = i7[1], this.imageRotateWithView_ = e19.getRotateWithView(), this.imageRotation_ = e19.getRotation();
    let a7 = e19.getScaleArray();
    this.imageScale_ = [a7[0] * this.pixelRatio_ / n7, a7[1] * this.pixelRatio_ / n7], this.imageWidth_ = t7[0] * n7;
  }
  setTextStyle(e19) {
    if (!e19) this.text_ = ``;
    else {
      let t7 = e19.getFill();
      if (!t7) this.textFillState_ = null;
      else {
        let e20 = t7.getColor();
        this.textFillState_ = { fillStyle: pd(e20 || `#000`) || `#000` };
      }
      let n7 = e19.getStroke();
      if (!n7) this.textStrokeState_ = null;
      else {
        let e20 = n7.getColor(), t9 = n7.getLineCap(), r9 = n7.getLineDash(), i9 = n7.getLineDashOffset(), a9 = n7.getLineJoin(), o9 = n7.getWidth(), s9 = n7.getMiterLimit();
        this.textStrokeState_ = { lineCap: t9 === void 0 ? df : t9, lineDash: r9 || ff, lineDashOffset: i9 || 0, lineJoin: a9 === void 0 ? pf : a9, lineWidth: o9 === void 0 ? 1 : o9, miterLimit: s9 === void 0 ? 10 : s9, strokeStyle: pd(e20 || `#000`) || `#000` };
      }
      let r7 = e19.getFont(), i7 = e19.getOffsetX(), a7 = e19.getOffsetY(), o7 = e19.getRotateWithView(), s7 = e19.getRotation(), c7 = e19.getScaleArray(), l7 = e19.getText(), u7 = e19.getTextAlign(), d7 = e19.getTextBaseline();
      this.textState_ = { font: r7 === void 0 ? lf : r7, textAlign: u7 === void 0 ? hf : u7, textBaseline: d7 === void 0 ? gf : d7 }, this.text_ = l7 === void 0 ? `` : Array.isArray(l7) ? l7.reduce((e20, t9, n9) => e20 += n9 % 2 ? ` ` : t9, ``) : l7, this.textOffsetX_ = i7 === void 0 ? 0 : this.pixelRatio_ * i7, this.textOffsetY_ = a7 === void 0 ? 0 : this.pixelRatio_ * a7, this.textRotateWithView_ = o7 !== void 0 && o7, this.textRotation_ = s7 === void 0 ? 0 : s7, this.textScale_ = [this.pixelRatio_ * c7[0], this.pixelRatio_ * c7[1]];
    }
  }
}, fp = 0.5, pp = { Point: function(e19, t7, n7, r7, i7, a7) {
  let o7 = n7.getImage(), s7 = n7.getText(), c7 = s7 && s7.getText(), l7 = a7 && o7 && c7 ? {} : void 0;
  if (o7) {
    if (o7.getImageState() != z.LOADED) return;
    let a9 = e19.getBuilder(n7.getZIndex(), `Image`);
    a9.setImageStyle(o7, l7), a9.drawPoint(t7, r7, i7);
  }
  if (c7) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(s7, l7), a9.drawText(t7, r7, i7);
  }
}, LineString: function(e19, t7, n7, r7, i7) {
  let a7 = n7.getStroke();
  if (a7) {
    let o9 = e19.getBuilder(n7.getZIndex(), `LineString`);
    o9.setFillStrokeStyle(null, a7), o9.drawLineString(t7, r7, i7);
  }
  let o7 = n7.getText();
  if (o7 && o7.getText()) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(o7), a9.drawText(t7, r7, i7);
  }
}, Polygon: function(e19, t7, n7, r7, i7) {
  let a7 = n7.getFill(), o7 = n7.getStroke();
  if (a7 || o7) {
    let s9 = e19.getBuilder(n7.getZIndex(), `Polygon`);
    s9.setFillStrokeStyle(a7, o7), s9.drawPolygon(t7, r7, i7);
  }
  let s7 = n7.getText();
  if (s7 && s7.getText()) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(s7), a9.drawText(t7, r7, i7);
  }
}, MultiPoint: function(e19, t7, n7, r7, i7, a7) {
  let o7 = n7.getImage(), s7 = o7 && o7.getOpacity() !== 0, c7 = n7.getText(), l7 = c7 && c7.getText(), u7 = a7 && s7 && l7 ? {} : void 0;
  if (s7) {
    if (o7.getImageState() != z.LOADED) return;
    let a9 = e19.getBuilder(n7.getZIndex(), `Image`);
    a9.setImageStyle(o7, u7), a9.drawMultiPoint(t7, r7, i7);
  }
  if (l7) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(c7, u7), a9.drawText(t7, r7, i7);
  }
}, MultiLineString: function(e19, t7, n7, r7, i7) {
  let a7 = n7.getStroke();
  if (a7) {
    let o9 = e19.getBuilder(n7.getZIndex(), `LineString`);
    o9.setFillStrokeStyle(null, a7), o9.drawMultiLineString(t7, r7, i7);
  }
  let o7 = n7.getText();
  if (o7 && o7.getText()) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(o7), a9.drawText(t7, r7, i7);
  }
}, MultiPolygon: function(e19, t7, n7, r7, i7) {
  let a7 = n7.getFill(), o7 = n7.getStroke();
  if (o7 || a7) {
    let s9 = e19.getBuilder(n7.getZIndex(), `Polygon`);
    s9.setFillStrokeStyle(a7, o7), s9.drawMultiPolygon(t7, r7, i7);
  }
  let s7 = n7.getText();
  if (s7 && s7.getText()) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(s7), a9.drawText(t7, r7, i7);
  }
}, GeometryCollection: function(e19, t7, n7, r7, i7, a7) {
  let o7 = t7.getGeometriesArray(), s7, c7;
  for (s7 = 0, c7 = o7.length; s7 < c7; ++s7) (0, pp[o7[s7].getType()])(e19, o7[s7], n7, r7, i7, a7);
}, Circle: function(e19, t7, n7, r7, i7) {
  let a7 = n7.getFill(), o7 = n7.getStroke();
  if (a7 || o7) {
    let s9 = e19.getBuilder(n7.getZIndex(), `Circle`);
    s9.setFillStrokeStyle(a7, o7), s9.drawCircle(t7, r7, i7);
  }
  let s7 = n7.getText();
  if (s7 && s7.getText()) {
    let a9 = e19.getBuilder(n7.getZIndex(), `Text`);
    a9.setTextStyle(s7), a9.drawText(t7, r7, i7);
  }
} };
function mp(e19, t7) {
  return parseInt(T(e19), 10) - parseInt(T(t7), 10);
}
function hp(e19, t7) {
  let n7 = gp(e19, t7);
  return n7 * n7;
}
function gp(e19, t7) {
  return fp * e19 / t7;
}
function _p(e19, t7, n7, r7, i7, a7, o7, s7) {
  let c7 = [], l7 = n7.getImage();
  if (l7) {
    let e20 = true, t9 = l7.getImageState();
    t9 == z.LOADED || t9 == z.ERROR ? e20 = false : t9 == z.IDLE && l7.load(), e20 && c7.push(l7.ready());
  }
  let u7 = n7.getFill();
  u7 && u7.loading() && c7.push(u7.ready());
  let d7 = c7.length > 0;
  return d7 && Promise.all(c7).then(() => i7(null)), (function(e20, t9, n9, r9, i9, a9, o9) {
    let s9 = n9.getGeometryFunction()(t9);
    if (!s9) return;
    let c9 = s9.simplifyTransformed(r9, i9);
    n9.getRenderer() ? em(e20, c9, n9, t9, o9) : (0, pp[c9.getType()])(e20, c9, n9, t9, o9, a9);
  })(e19, t7, n7, r7, a7, o7, s7), d7;
}
function em(e19, t7, n7, r7, i7) {
  if (t7.getType() == `GeometryCollection`) {
    let a7 = t7.getGeometries();
    for (let t9 = 0, o7 = a7.length; t9 < o7; ++t9) em(e19, a7[t9], n7, r7, i7);
  } else e19.getBuilder(n7.getZIndex(), `Default`).drawCustom(t7, r7, n7.getRenderer(), n7.getHitDetectionRenderer(), i7);
}
var tm = { PRERENDER: `prerender`, POSTRENDER: `postrender`, PRECOMPOSE: `precompose`, POSTCOMPOSE: `postcompose`, RENDERCOMPLETE: `rendercomplete` }, nm = false;
function rm(e19, t7) {
  return function(n7, r7, i7, a7, o7) {
    (function(e20, t9, n9, r9, i9, a9, o9) {
      let s7 = new XMLHttpRequest();
      s7.open(`GET`, typeof e20 == `function` ? e20(n9, r9, i9) : e20, true), t9.getType() == `arraybuffer` && (s7.responseType = `arraybuffer`), s7.withCredentials = nm, s7.onload = function(e21) {
        if (!s7.status || s7.status >= 200 && s7.status < 300) {
          let e23 = t9.getType();
          try {
            let r10;
            e23 == `text` || e23 == `json` ? r10 = s7.responseText : e23 == `xml` ? r10 = s7.responseXML || s7.responseText : e23 == `arraybuffer` && (r10 = s7.response), r10 ? a9(t9.readFeatures(r10, { extent: n9, featureProjection: i9 }), t9.readProjection(r10)) : o9();
          } catch {
            o9();
          }
        } else o9();
      }, s7.onerror = o9, s7.send();
    })(e19, t7, n7, r7, i7, (e20, t9) => {
      this.addFeatures(e20), a7 !== void 0 && a7(e20);
    }, () => {
      this.changed(), o7 !== void 0 && o7();
    });
  };
}
function im(e19, t7) {
  return [[-1 / 0, -1 / 0, 1 / 0, 1 / 0]];
}
var am = _o(), om = class e6 {
  constructor(e19, t7, n7, r7, i7, a7) {
    this.styleFunction, this.extent_, this.id_ = a7, this.type_ = e19, this.flatCoordinates_ = t7, this.flatInteriorPoints_ = null, this.flatMidpoints_ = null, this.ends_ = n7 || null, this.properties_ = i7, this.squaredTolerance_, this.stride_ = r7, this.simplifiedGeometry_;
  }
  get(e19) {
    return this.properties_[e19];
  }
  getExtent() {
    return this.extent_ || (this.extent_ = this.type_ === `Point` ? _e(this.flatCoordinates_) : et(this.flatCoordinates_, 0, this.flatCoordinates_.length, this.stride_)), this.extent_;
  }
  getFlatInteriorPoint() {
    if (!this.flatInteriorPoints_) {
      let e19 = ut(this.getExtent());
      this.flatInteriorPoints_ = pc(this.flatCoordinates_, 0, this.ends_, this.stride_, e19, 0);
    }
    return this.flatInteriorPoints_;
  }
  getFlatInteriorPoints() {
    if (!this.flatInteriorPoints_) {
      let e19 = (function(e20, t9) {
        let n7 = [], r7 = 0, i7 = 0, a7;
        for (let o7 = 0, s7 = t9.length; o7 < s7; ++o7) {
          let s9 = t9[o7], c7 = hc(e20, r7, s9, 2);
          if (a7 === void 0 && (a7 = c7), c7 === a7) n7.push(t9.slice(i7, o7 + 1));
          else {
            if (n7.length === 0) continue;
            n7[n7.length - 1].push(t9[i7]);
          }
          i7 = o7 + 1, r7 = s9;
        }
        return n7;
      })(this.flatCoordinates_, this.ends_), t7 = (function(e20, t9, n7, r7) {
        let i7 = [], a7 = me();
        for (let o7 = 0, s7 = n7.length; o7 < s7; ++o7) {
          let s9 = n7[o7];
          a7 = et(e20, t9, s9[0], r7), i7.push((a7[0] + a7[2]) / 2, (a7[1] + a7[3]) / 2), t9 = s9[s9.length - 1];
        }
        return i7;
      })(this.flatCoordinates_, 0, e19, this.stride_);
      this.flatInteriorPoints_ = (function(e20, t9, n7, r7, i7) {
        let a7 = [];
        for (let o7 = 0, s7 = n7.length; o7 < s7; ++o7) {
          let s9 = n7[o7];
          a7 = pc(e20, t9, s9, r7, i7, 2 * o7, a7), t9 = s9[s9.length - 1];
        }
        return a7;
      })(this.flatCoordinates_, 0, e19, this.stride_, t7);
    }
    return this.flatInteriorPoints_;
  }
  getFlatMidpoint() {
    return this.flatMidpoints_ || (this.flatMidpoints_ = ru(this.flatCoordinates_, 0, this.flatCoordinates_.length, this.stride_, 0.5)), this.flatMidpoints_;
  }
  getFlatMidpoints() {
    if (!this.flatMidpoints_) {
      this.flatMidpoints_ = [];
      let e19 = this.flatCoordinates_, t7 = 0, n7 = this.ends_;
      for (let r7 = 0, i7 = n7.length; r7 < i7; ++r7) {
        let i9 = n7[r7], a7 = ru(e19, t7, i9, this.stride_, 0.5);
        x(this.flatMidpoints_, a7), t7 = i9;
      }
    }
    return this.flatMidpoints_;
  }
  getId() {
    return this.id_;
  }
  getOrientedFlatCoordinates() {
    return this.flatCoordinates_;
  }
  getGeometry() {
    return this;
  }
  getSimplifiedGeometry(e19) {
    return this;
  }
  simplifyTransformed(e19, t7) {
    return this;
  }
  getProperties() {
    return this.properties_;
  }
  getPropertiesInternal() {
    return this.properties_;
  }
  getStride() {
    return this.stride_;
  }
  getStyleFunction() {
    return this.styleFunction;
  }
  getType() {
    return this.type_;
  }
  transform(e19) {
    e19 = ga(e19);
    let t7 = e19.getExtent(), n7 = e19.getWorldExtent();
    if (t7 && n7) {
      let e20 = pt(n7) / pt(t7);
      es(am, n7[0], n7[3], e20, -e20, 0, 0, 0), is(this.flatCoordinates_, 0, this.flatCoordinates_.length, this.stride_, am, this.flatCoordinates_);
    }
  }
  applyTransform(e19) {
    e19(this.flatCoordinates_, this.flatCoordinates_, this.stride_);
  }
  clone() {
    var _a2;
    return new e6(this.type_, this.flatCoordinates_.slice(), (_a2 = this.ends_) == null ? void 0 : _a2.slice(), this.stride_, Object.assign({}, this.properties_), this.id_);
  }
  getEnds() {
    return this.ends_;
  }
  enableSimplifyTransformed() {
    return this.simplifyTransformed = A((t7, n7) => {
      if (t7 === this.squaredTolerance_) return this.simplifiedGeometry_;
      this.simplifiedGeometry_ = this.clone(), n7 && this.simplifiedGeometry_.applyTransform(n7);
      let r7 = this.simplifiedGeometry_.getFlatCoordinates(), i7;
      switch (this.type_) {
        case `LineString`:
          r7.length = oc(r7, 0, this.simplifiedGeometry_.flatCoordinates_.length, this.simplifiedGeometry_.stride_, t7, r7, 0), i7 = [r7.length];
          break;
        case `MultiLineString`:
          i7 = [], r7.length = sc(r7, 0, this.simplifiedGeometry_.ends_, this.simplifiedGeometry_.stride_, t7, r7, 0, i7);
          break;
        case `Polygon`:
          i7 = [], r7.length = uc(r7, 0, this.simplifiedGeometry_.ends_, this.simplifiedGeometry_.stride_, Math.sqrt(t7), r7, 0, i7);
      }
      return i7 && (this.simplifiedGeometry_ = new e6(this.type_, r7, i7, this.stride_, this.properties_, this.id_)), this.squaredTolerance_ = t7, this.simplifiedGeometry_;
    }), this;
  }
};
om.prototype.getFlatCoordinates = om.prototype.getOrientedFlatCoordinates;
function sm(e19, t7, n7 = 0, r7 = e19.length - 1, i7 = lm) {
  for (; r7 > n7; ) {
    if (r7 - n7 > 600) {
      let a9 = r7 - n7 + 1, o9 = t7 - n7 + 1, s9 = Math.log(a9), c7 = 0.5 * Math.exp(2 * s9 / 3), l7 = 0.5 * Math.sqrt(s9 * c7 * (a9 - c7) / a9) * (o9 - a9 / 2 < 0 ? -1 : 1);
      sm(e19, t7, Math.max(n7, Math.floor(t7 - o9 * c7 / a9 + l7)), Math.min(r7, Math.floor(t7 + (a9 - o9) * c7 / a9 + l7)), i7);
    }
    let a7 = e19[t7], o7 = n7, s7 = r7;
    for (cm(e19, n7, t7), i7(e19[r7], a7) > 0 && cm(e19, n7, r7); o7 < s7; ) {
      for (cm(e19, o7, s7), o7++, s7--; i7(e19[o7], a7) < 0; ) o7++;
      for (; i7(e19[s7], a7) > 0; ) s7--;
    }
    i7(e19[n7], a7) === 0 ? cm(e19, n7, s7) : (s7++, cm(e19, s7, r7)), s7 <= t7 && (n7 = s7 + 1), t7 <= s7 && (r7 = s7 - 1);
  }
}
function cm(e19, t7, n7) {
  let r7 = e19[t7];
  e19[t7] = e19[n7], e19[n7] = r7;
}
function lm(e19, t7) {
  return e19 < t7 ? -1 : +(e19 > t7);
}
var um = class {
  constructor(e19 = 9) {
    this._maxEntries = Math.max(4, e19), this._minEntries = Math.max(2, Math.ceil(this._maxEntries * 0.4)), this.clear();
  }
  all() {
    return this._all(this.data, []);
  }
  search(e19) {
    let t7 = this.data, n7 = [];
    if (!ih(e19, t7)) return n7;
    let r7 = this.toBBox, i7 = [];
    for (; t7; ) {
      for (let a7 = 0; a7 < t7.children.length; a7++) {
        let o7 = t7.children[a7], s7 = t7.leaf ? r7(o7) : o7;
        ih(e19, s7) && (t7.leaf ? n7.push(o7) : rh(e19, s7) ? this._all(o7, n7) : i7.push(o7));
      }
      t7 = i7.pop();
    }
    return n7;
  }
  collides(e19) {
    let t7 = this.data;
    if (!ih(e19, t7)) return false;
    let n7 = [];
    for (; t7; ) {
      for (let r7 = 0; r7 < t7.children.length; r7++) {
        let i7 = t7.children[r7], a7 = t7.leaf ? this.toBBox(i7) : i7;
        if (ih(e19, a7)) {
          if (t7.leaf || rh(e19, a7)) return true;
          n7.push(i7);
        }
      }
      t7 = n7.pop();
    }
    return false;
  }
  load(e19) {
    if (!(e19 && e19.length)) return this;
    if (e19.length < this._minEntries) {
      for (let t9 = 0; t9 < e19.length; t9++) this.insert(e19[t9]);
      return this;
    }
    let t7 = this._build(e19.slice(), 0, e19.length - 1, 0);
    if (!this.data.children.length) this.data = t7;
    else if (this.data.height === t7.height) this._splitRoot(this.data, t7);
    else {
      if (this.data.height < t7.height) {
        let e20 = this.data;
        this.data = t7, t7 = e20;
      }
      this._insert(t7, this.data.height - t7.height - 1, true);
    }
    return this;
  }
  insert(e19) {
    return e19 && this._insert(e19, this.data.height - 1), this;
  }
  clear() {
    return this.data = ah([]), this;
  }
  remove(e19, t7) {
    if (!e19) return this;
    let n7 = this.data, r7 = this.toBBox(e19), i7 = [], a7 = [], o7, s7, c7;
    for (; n7 || i7.length; ) {
      if (n7 || (n7 = i7.pop(), s7 = i7[i7.length - 1], o7 = a7.pop(), c7 = true), n7.leaf) {
        let r9 = dm(e19, n7.children, t7);
        if (r9 !== -1) return n7.children.splice(r9, 1), i7.push(n7), this._condense(i7), this;
      }
      !c7 && !n7.leaf && rh(n7, r7) ? (i7.push(n7), a7.push(o7), o7 = 0, s7 = n7, n7 = n7.children[0]) : s7 ? (o7++, n7 = s7.children[o7], c7 = false) : n7 = null;
    }
    return this;
  }
  toBBox(e19) {
    return e19;
  }
  compareMinX(e19, t7) {
    return e19.minX - t7.minX;
  }
  compareMinY(e19, t7) {
    return e19.minY - t7.minY;
  }
  toJSON() {
    return this.data;
  }
  fromJSON(e19) {
    return this.data = e19, this;
  }
  _all(e19, t7) {
    let n7 = [];
    for (; e19; ) e19.leaf ? t7.push(...e19.children) : n7.push(...e19.children), e19 = n7.pop();
    return t7;
  }
  _build(e19, t7, n7, r7) {
    let i7 = n7 - t7 + 1, a7 = this._maxEntries, o7;
    if (i7 <= a7) return o7 = ah(e19.slice(t7, n7 + 1)), fm(o7, this.toBBox), o7;
    r7 || (r7 = Math.ceil(Math.log(i7) / Math.log(a7)), a7 = Math.ceil(i7 / a7 ** (r7 - 1))), o7 = ah([]), o7.leaf = false, o7.height = r7;
    let s7 = Math.ceil(i7 / a7), c7 = s7 * Math.ceil(Math.sqrt(a7));
    oh(e19, t7, n7, c7, this.compareMinX);
    for (let i9 = t7; i9 <= n7; i9 += c7) {
      let t9 = Math.min(i9 + c7 - 1, n7);
      oh(e19, i9, t9, s7, this.compareMinY);
      for (let n9 = i9; n9 <= t9; n9 += s7) {
        let i10 = Math.min(n9 + s7 - 1, t9);
        o7.children.push(this._build(e19, n9, i10, r7 - 1));
      }
    }
    return fm(o7, this.toBBox), o7;
  }
  _chooseSubtree(e19, t7, n7, r7) {
    for (; r7.push(t7), !(t7.leaf || r7.length - 1 === n7); ) {
      let n9 = 1 / 0, r9 = 1 / 0, i7;
      for (let a7 = 0; a7 < t7.children.length; a7++) {
        let o7 = t7.children[a7], s7 = _m(o7), c7 = th(e19, o7) - s7;
        c7 < r9 ? (r9 = c7, n9 = s7 < n9 ? s7 : n9, i7 = o7) : c7 === r9 && s7 < n9 && (n9 = s7, i7 = o7);
      }
      t7 = i7 || t7.children[0];
    }
    return t7;
  }
  _insert(e19, t7, n7) {
    let r7 = n7 ? e19 : this.toBBox(e19), i7 = [], a7 = this._chooseSubtree(r7, this.data, t7, i7);
    for (a7.children.push(e19), mm(a7, r7); t7 >= 0 && i7[t7].children.length > this._maxEntries; ) this._split(i7, t7), t7--;
    this._adjustParentBBoxes(r7, i7, t7);
  }
  _split(e19, t7) {
    let n7 = e19[t7], r7 = n7.children.length, i7 = this._minEntries;
    this._chooseSplitAxis(n7, i7, r7);
    let a7 = this._chooseSplitIndex(n7, i7, r7), o7 = ah(n7.children.splice(a7, n7.children.length - a7));
    o7.height = n7.height, o7.leaf = n7.leaf, fm(n7, this.toBBox), fm(o7, this.toBBox), t7 ? e19[t7 - 1].children.push(o7) : this._splitRoot(n7, o7);
  }
  _splitRoot(e19, t7) {
    this.data = ah([e19, t7]), this.data.height = e19.height + 1, this.data.leaf = false, fm(this.data, this.toBBox);
  }
  _chooseSplitIndex(e19, t7, n7) {
    let r7, i7 = 1 / 0, a7 = 1 / 0;
    for (let o7 = t7; o7 <= n7 - t7; o7++) {
      let t9 = pm(e19, 0, o7, this.toBBox), s7 = pm(e19, o7, n7, this.toBBox), c7 = nh(t9, s7), l7 = _m(t9) + _m(s7);
      c7 < i7 ? (i7 = c7, r7 = o7, a7 = l7 < a7 ? l7 : a7) : c7 === i7 && l7 < a7 && (a7 = l7, r7 = o7);
    }
    return r7 || n7 - t7;
  }
  _chooseSplitAxis(e19, t7, n7) {
    let r7 = e19.leaf ? this.compareMinX : hm, i7 = e19.leaf ? this.compareMinY : gm;
    this._allDistMargin(e19, t7, n7, r7) < this._allDistMargin(e19, t7, n7, i7) && e19.children.sort(r7);
  }
  _allDistMargin(e19, t7, n7, r7) {
    e19.children.sort(r7);
    let i7 = this.toBBox, a7 = pm(e19, 0, t7, i7), o7 = pm(e19, n7 - t7, n7, i7), s7 = eh(a7) + eh(o7);
    for (let r9 = t7; r9 < n7 - t7; r9++) {
      let t9 = e19.children[r9];
      mm(a7, e19.leaf ? i7(t9) : t9), s7 += eh(a7);
    }
    for (let r9 = n7 - t7 - 1; r9 >= t7; r9--) {
      let t9 = e19.children[r9];
      mm(o7, e19.leaf ? i7(t9) : t9), s7 += eh(o7);
    }
    return s7;
  }
  _adjustParentBBoxes(e19, t7, n7) {
    for (let r7 = n7; r7 >= 0; r7--) mm(t7[r7], e19);
  }
  _condense(e19) {
    for (let t7 = e19.length - 1, n7; t7 >= 0; t7--) e19[t7].children.length === 0 ? t7 > 0 ? (n7 = e19[t7 - 1].children, n7.splice(n7.indexOf(e19[t7]), 1)) : this.clear() : fm(e19[t7], this.toBBox);
  }
};
function dm(e19, t7, n7) {
  if (!n7) return t7.indexOf(e19);
  for (let r7 = 0; r7 < t7.length; r7++) if (n7(e19, t7[r7])) return r7;
  return -1;
}
function fm(e19, t7) {
  pm(e19, 0, e19.children.length, t7, e19);
}
function pm(e19, t7, n7, r7, i7) {
  i7 || (i7 = ah(null)), i7.minX = 1 / 0, i7.minY = 1 / 0, i7.maxX = -1 / 0, i7.maxY = -1 / 0;
  for (let a7 = t7; a7 < n7; a7++) {
    let t9 = e19.children[a7];
    mm(i7, e19.leaf ? r7(t9) : t9);
  }
  return i7;
}
function mm(e19, t7) {
  return e19.minX = Math.min(e19.minX, t7.minX), e19.minY = Math.min(e19.minY, t7.minY), e19.maxX = Math.max(e19.maxX, t7.maxX), e19.maxY = Math.max(e19.maxY, t7.maxY), e19;
}
function hm(e19, t7) {
  return e19.minX - t7.minX;
}
function gm(e19, t7) {
  return e19.minY - t7.minY;
}
function _m(e19) {
  return (e19.maxX - e19.minX) * (e19.maxY - e19.minY);
}
function eh(e19) {
  return e19.maxX - e19.minX + (e19.maxY - e19.minY);
}
function th(e19, t7) {
  return (Math.max(t7.maxX, e19.maxX) - Math.min(t7.minX, e19.minX)) * (Math.max(t7.maxY, e19.maxY) - Math.min(t7.minY, e19.minY));
}
function nh(e19, t7) {
  let n7 = Math.max(e19.minX, t7.minX), r7 = Math.max(e19.minY, t7.minY), i7 = Math.min(e19.maxX, t7.maxX), a7 = Math.min(e19.maxY, t7.maxY);
  return Math.max(0, i7 - n7) * Math.max(0, a7 - r7);
}
function rh(e19, t7) {
  return e19.minX <= t7.minX && e19.minY <= t7.minY && t7.maxX <= e19.maxX && t7.maxY <= e19.maxY;
}
function ih(e19, t7) {
  return t7.minX <= e19.maxX && t7.minY <= e19.maxY && t7.maxX >= e19.minX && t7.maxY >= e19.minY;
}
function ah(e19) {
  return { children: e19, height: 1, leaf: true, minX: 1 / 0, minY: 1 / 0, maxX: -1 / 0, maxY: -1 / 0 };
}
function oh(e19, t7, n7, r7, i7) {
  let a7 = [t7, n7];
  for (; a7.length; ) {
    if (n7 = a7.pop(), t7 = a7.pop(), n7 - t7 <= r7) continue;
    let o7 = t7 + Math.ceil((n7 - t7) / r7 / 2) * r7;
    sm(e19, o7, t7, n7, i7), a7.push(t7, o7, o7, n7);
  }
}
var sh = class {
  constructor(e19) {
    this.rbush_ = new um(e19), this.items_ = {};
  }
  insert(e19, t7) {
    let n7 = { minX: e19[0], minY: e19[1], maxX: e19[2], maxY: e19[3], value: t7 };
    this.rbush_.insert(n7), this.items_[T(t7)] = n7;
  }
  load(e19, t7) {
    let n7 = Array(t7.length);
    for (let r7 = 0, i7 = t7.length; r7 < i7; r7++) {
      let i9 = e19[r7], a7 = t7[r7], o7 = { minX: i9[0], minY: i9[1], maxX: i9[2], maxY: i9[3], value: a7 };
      n7[r7] = o7, this.items_[T(a7)] = o7;
    }
    this.rbush_.load(n7);
  }
  remove(e19) {
    let t7 = T(e19), n7 = this.items_[t7];
    return delete this.items_[t7], this.rbush_.remove(n7) !== null;
  }
  update(e19, t7) {
    let n7 = this.items_[T(t7)];
    tt([n7.minX, n7.minY, n7.maxX, n7.maxY], e19) || (this.remove(t7), this.insert(e19, t7));
  }
  getAll() {
    return this.rbush_.all().map(function(e19) {
      return e19.value;
    });
  }
  getInExtent(e19) {
    let t7 = { minX: e19[0], minY: e19[1], maxX: e19[2], maxY: e19[3] };
    return this.rbush_.search(t7).map(function(e20) {
      return e20.value;
    });
  }
  forEach(e19) {
    return this.forEach_(this.getAll(), e19);
  }
  forEachInExtent(e19, t7) {
    return this.forEach_(this.getInExtent(e19), t7);
  }
  forEach_(e19, t7) {
    let n7;
    for (let r7 = 0, i7 = e19.length; r7 < i7; r7++) if (n7 = t7(e19[r7])) return n7;
    return n7;
  }
  isEmpty() {
    return d(this.items_);
  }
  clear() {
    this.rbush_.clear(), this.items_ = {};
  }
  getExtent(e19) {
    let t7 = this.rbush_.toJSON();
    return he(t7.minX, t7.minY, t7.maxX, t7.maxY, e19);
  }
  concat(e19) {
    this.rbush_.load(e19.rbush_.all());
    for (let t7 in e19.items_) this.items_[t7] = e19.items_[t7];
  }
}, ch = class extends ne {
  constructor(e19) {
    super(), this.projection = ga(e19.projection), this.attributions_ = lh(e19.attributions), this.attributionsCollapsible_ = e19.attributionsCollapsible ?? true, this.loading = false, this.canRotate = false, this.state_ = e19.state === void 0 ? `ready` : e19.state, this.wrapX_ = e19.wrapX !== void 0 && e19.wrapX, this.interpolate_ = !!e19.interpolate, this.viewResolver = null, this.viewRejector = null;
    let t7 = this;
    this.viewPromise_ = new Promise(function(e20, n7) {
      t7.viewResolver = e20, t7.viewRejector = n7;
    });
  }
  getAttributions() {
    return this.attributions_;
  }
  getAttributionsCollapsible() {
    return this.attributionsCollapsible_;
  }
  getProjection() {
    return this.projection;
  }
  getResolutions(e19) {
    return null;
  }
  getView() {
    return this.viewPromise_;
  }
  ready() {
    let e19 = this.getState();
    return e19 === `ready` ? Promise.resolve() : e19 === `error` ? Promise.reject(Error(`Source failed to load`)) : new Promise((e20, t7) => {
      let n7 = () => {
        let r7 = this.getState();
        r7 === `ready` ? (this.un(`change`, n7), e20()) : r7 === `error` && (this.un(`change`, n7), t7(Error(`Source failed to load`)));
      };
      this.on(`change`, n7);
    });
  }
  getState() {
    return this.state_;
  }
  getWrapX() {
    return this.wrapX_;
  }
  getInterpolate() {
    return this.interpolate_;
  }
  refresh() {
    this.changed();
  }
  setAttributions(e19) {
    this.attributions_ = lh(e19), this.changed();
  }
  setState(e19) {
    this.state_ = e19, this.changed();
  }
};
function lh(e19) {
  return e19 ? typeof e19 == `function` ? e19 : (Array.isArray(e19) || (e19 = [e19]), (t7) => e19) : null;
}
var uh = { ADDFEATURE: `addfeature`, CHANGEFEATURE: `changefeature`, CLEAR: `clear`, REMOVEFEATURE: `removefeature`, FEATURESLOADSTART: `featuresloadstart`, FEATURESLOADEND: `featuresloadend`, FEATURESLOADERROR: `featuresloaderror` }, dh = class extends j {
  constructor(e19, t7, n7) {
    super(e19), this.feature = t7, this.features = n7;
  }
}, fh = class extends ch {
  constructor(e19) {
    e19 || (e19 = {}), super({ attributions: e19.attributions, interpolate: true, projection: void 0, state: `ready`, wrapX: e19.wrapX === void 0 || e19.wrapX }), this.canRotate = true, this.on, this.once, this.un, this.loader_ = k, this.format_ = e19.format || null, this.overlaps_ = e19.overlaps === void 0 || e19.overlaps, this.url_ = e19.url, e19.loader === void 0 ? this.url_ !== void 0 && (P(this.format_, "`format` must be set when `url` is set"), this.loader_ = rm(this.url_, this.format_)) : this.loader_ = e19.loader, this.strategy_ = e19.strategy === void 0 ? im : e19.strategy;
    let t7 = e19.useSpatialIndex === void 0 || e19.useSpatialIndex, n7, r7;
    this.featuresRtree_ = t7 ? new sh() : null, this.loadedExtentsRtree_ = new sh(), this.nullGeometryFeatures_ = {}, this.idIndex_ = {}, this.uidIndex_ = {}, this.featureChangeKeys_ = {}, this.featuresCollection_ = null, Array.isArray(e19.features) ? r7 = e19.features : e19.features && (n7 = e19.features, r7 = n7.getArray()), !t7 && n7 === void 0 && (n7 = new N(r7)), r7 !== void 0 && this.addFeaturesInternal(r7), n7 !== void 0 && this.bindFeaturesCollection_(n7);
  }
  addFeature(e19) {
    this.addFeatureInternal(e19), this.changed();
  }
  addFeatureInternal(e19) {
    let t7 = T(e19);
    if (!this.addToIndex_(t7, e19)) {
      this.featuresCollection_ && this.featuresCollection_.remove(e19);
      return;
    }
    this.setupChangeEvents_(t7, e19);
    let n7 = e19.getGeometry();
    if (n7) {
      let t9 = n7.getExtent();
      this.featuresRtree_ && this.featuresRtree_.insert(t9, e19);
    } else this.nullGeometryFeatures_[t7] = e19;
    this.dispatchEvent(new dh(uh.ADDFEATURE, e19));
  }
  setupChangeEvents_(e19, t7) {
    t7 instanceof om || (this.featureChangeKeys_[e19] = [f(t7, h.CHANGE, this.handleFeatureChange_, this), f(t7, l.PROPERTYCHANGE, this.handleFeatureChange_, this)]);
  }
  addToIndex_(e19, t7) {
    let n7 = true;
    if (t7.getId() !== void 0) {
      let e20 = String(t7.getId());
      if (!(e20 in this.idIndex_)) this.idIndex_[e20] = t7;
      else if (t7 instanceof om) {
        let r7 = this.idIndex_[e20];
        r7 instanceof om ? Array.isArray(r7) ? r7.push(t7) : this.idIndex_[e20] = [r7, t7] : n7 = false;
      } else n7 = false;
    }
    return n7 && (P(!(e19 in this.uidIndex_), "The passed `feature` was already added to the source"), this.uidIndex_[e19] = t7), n7;
  }
  addFeatures(e19) {
    this.addFeaturesInternal(e19), this.changed();
  }
  addFeaturesInternal(e19) {
    let t7 = [], n7 = [], r7 = [];
    for (let t9 = 0, r9 = e19.length; t9 < r9; t9++) {
      let r10 = e19[t9], i7 = T(r10);
      this.addToIndex_(i7, r10) && n7.push(r10);
    }
    for (let e20 = 0, i7 = n7.length; e20 < i7; e20++) {
      let i9 = n7[e20], a7 = T(i9);
      this.setupChangeEvents_(a7, i9);
      let o7 = i9.getGeometry();
      if (o7) {
        let e21 = o7.getExtent();
        t7.push(e21), r7.push(i9);
      } else this.nullGeometryFeatures_[a7] = i9;
    }
    if (this.featuresRtree_ && this.featuresRtree_.load(t7, r7), this.hasListener(uh.ADDFEATURE)) for (let e20 = 0, t9 = n7.length; e20 < t9; e20++) this.dispatchEvent(new dh(uh.ADDFEATURE, n7[e20]));
  }
  bindFeaturesCollection_(e19) {
    let t7 = false;
    this.addEventListener(uh.ADDFEATURE, (function(n7) {
      !t7 && n7.feature && (t7 = true, e19.push(n7.feature), t7 = false);
    })), this.addEventListener(uh.REMOVEFEATURE, (function(n7) {
      !t7 && n7.feature && (t7 = true, e19.remove(n7.feature), t7 = false);
    })), e19.addEventListener(c.ADD, ((e20) => {
      t7 || (t7 = (t7 = true, this.addFeature(e20.element), false));
    })), e19.addEventListener(c.REMOVE, ((e20) => {
      t7 || (t7 = (t7 = true, this.removeFeature(e20.element), false));
    })), this.featuresCollection_ = e19;
  }
  clear(e19) {
    if (e19) {
      for (let e20 in this.featureChangeKeys_) this.featureChangeKeys_[e20].forEach(m);
      this.featuresCollection_ || (this.featureChangeKeys_ = {}, this.idIndex_ = {}, this.uidIndex_ = {});
    } else if (this.featuresRtree_) {
      this.featuresRtree_.forEach((e20) => {
        this.removeFeatureInternal(e20);
      });
      for (let e20 in this.nullGeometryFeatures_) this.removeFeatureInternal(this.nullGeometryFeatures_[e20]);
    }
    this.featuresCollection_ && this.featuresCollection_.clear(), this.featuresRtree_ && this.featuresRtree_.clear(), this.nullGeometryFeatures_ = {};
    let t7 = new dh(uh.CLEAR);
    this.dispatchEvent(t7), this.changed();
  }
  forEachFeature(e19) {
    if (this.featuresRtree_) return this.featuresRtree_.forEach(e19);
    this.featuresCollection_ && this.featuresCollection_.forEach(e19);
  }
  forEachFeatureAtCoordinateDirect(e19, t7) {
    let n7 = [e19[0], e19[1], e19[0], e19[1]];
    return this.forEachFeatureInExtent(n7, function(n9) {
      let r7 = n9.getGeometry();
      if (r7 instanceof om || r7 && r7.intersectsCoordinate(e19)) return t7(n9);
    });
  }
  forEachFeatureInExtent(e19, t7) {
    if (this.featuresRtree_) return this.featuresRtree_.forEachInExtent(e19, t7);
    this.featuresCollection_ && this.featuresCollection_.forEach(t7);
  }
  forEachFeatureIntersectingExtent(e19, t7) {
    return this.forEachFeatureInExtent(e19, function(n7) {
      let r7 = n7.getGeometry();
      if (r7 instanceof om || r7 && r7.intersectsExtent(e19)) {
        let e20 = t7(n7);
        if (e20) return e20;
      }
    });
  }
  getFeaturesCollection() {
    return this.featuresCollection_;
  }
  getFeatures() {
    let e19;
    return this.featuresCollection_ ? e19 = this.featuresCollection_.getArray().slice(0) : this.featuresRtree_ && (e19 = this.featuresRtree_.getAll(), d(this.nullGeometryFeatures_) || x(e19, Object.values(this.nullGeometryFeatures_))), e19 || [];
  }
  getFeaturesAtCoordinate(e19) {
    let t7 = [];
    return this.forEachFeatureAtCoordinateDirect(e19, function(e20) {
      t7.push(e20);
    }), t7;
  }
  getFeaturesInExtent(e19, t7) {
    if (this.featuresRtree_) {
      if (!(t7 && t7.canWrapX() && this.getWrapX())) return this.featuresRtree_.getInExtent(e19);
      let n7 = this.featuresRtree_;
      return rn(e19, t7).flatMap((e20) => n7.getInExtent(e20));
    }
    return this.featuresCollection_ ? this.featuresCollection_.getArray().slice(0) : [];
  }
  getClosestFeatureToCoordinate(e19, t7) {
    let n7 = e19[0], r7 = e19[1], i7 = null, a7 = [NaN, NaN], o7 = 1 / 0, s7 = [-1 / 0, -1 / 0, 1 / 0, 1 / 0];
    t7 || (t7 = D);
    let c7 = this.featuresRtree_;
    return c7 ? (c7.forEachInExtent(s7, function(e20) {
      if (t7(e20)) {
        let t9 = e20.getGeometry();
        if (!t9) return;
        let c9 = o7;
        if ((o7 = t9 instanceof om ? 0 : t9.closestPointXY(n7, r7, a7, o7)) < c9) {
          i7 = e20;
          let t10 = Math.sqrt(o7);
          s7[0] = n7 - t10, s7[1] = r7 - t10, s7[2] = n7 + t10, s7[3] = r7 + t10;
        }
      }
    }), i7) : null;
  }
  getExtent(e19) {
    var _a2;
    return ((_a2 = this.featuresRtree_) == null ? void 0 : _a2.getExtent(e19)) ?? null;
  }
  getFeatureById(e19) {
    let t7 = this.idIndex_[e19.toString()];
    return t7 === void 0 ? null : t7;
  }
  getFeatureByUid(e19) {
    let t7 = this.uidIndex_[e19];
    return t7 === void 0 ? null : t7;
  }
  getFormat() {
    return this.format_;
  }
  getOverlaps() {
    return this.overlaps_;
  }
  getUrl() {
    return this.url_;
  }
  handleFeatureChange_(e19) {
    let t7 = e19.target, n7 = T(t7), r7 = t7.getGeometry();
    if (!r7) n7 in this.nullGeometryFeatures_ || (this.featuresRtree_ && this.featuresRtree_.remove(t7), this.nullGeometryFeatures_[n7] = t7);
    else {
      let e20 = r7.getExtent();
      n7 in this.nullGeometryFeatures_ ? (delete this.nullGeometryFeatures_[n7], this.featuresRtree_ && this.featuresRtree_.insert(e20, t7)) : this.featuresRtree_ && this.featuresRtree_.update(e20, t7);
    }
    let i7 = t7.getId();
    if (i7 !== void 0) {
      let e20 = i7.toString();
      this.idIndex_[e20] !== t7 && (this.removeFromIdIndex_(t7), this.idIndex_[e20] = t7);
    } else this.removeFromIdIndex_(t7), this.uidIndex_[n7] = t7;
    this.changed(), this.dispatchEvent(new dh(uh.CHANGEFEATURE, t7));
  }
  hasFeature(e19) {
    let t7 = e19.getId();
    if (t7 !== void 0) {
      let n7 = this.idIndex_[String(t7)];
      return Array.isArray(n7) ? n7.includes(e19) : n7 === e19;
    }
    return T(e19) in this.uidIndex_;
  }
  isEmpty() {
    return this.featuresRtree_ ? this.featuresRtree_.isEmpty() && d(this.nullGeometryFeatures_) : !this.featuresCollection_ || this.featuresCollection_.getLength() === 0;
  }
  loadFeatures(e19, t7, n7) {
    let r7 = this.loadedExtentsRtree_, i7 = this.strategy_(e19, t7, n7);
    for (let e20 = 0, a7 = i7.length; e20 < a7; ++e20) {
      let a9 = i7[e20];
      if (!r7.forEachInExtent(a9, function(e21) {
        return de(e21.extent, a9);
      })) {
        this.loading = Number(this.loading) + 1, this.dispatchEvent(new dh(uh.FEATURESLOADSTART));
        let e21 = (e23) => {
          this.loading = Number(this.loading) - 1, this.dispatchEvent(new dh(uh.FEATURESLOADEND, void 0, e23));
        }, i9 = () => {
          this.changed(), this.loading = Number(this.loading) - 1, this.dispatchEvent(new dh(uh.FEATURESLOADERROR));
        }, o7 = false, s7 = this.loader_.call(this, a9, t7, n7, (t9) => o7 || e21(t9), () => o7 || i9());
        E(s7) ? (o7 = true, s7.then((t9) => {
          this.addFeatures(t9), e21(t9);
        }).catch(i9)) : this.loader_.length < 4 && (this.loading = false), r7.insert(a9, { extent: a9.slice() });
      }
    }
  }
  refresh() {
    this.clear(true), this.loadedExtentsRtree_.clear(), super.refresh();
  }
  removeLoadedExtent(e19) {
    let t7 = this.loadedExtentsRtree_, n7 = [];
    t7.forEachInExtent(e19, function(e20) {
      n7.push(e20);
    }), n7.forEach((n9) => {
      t7.remove(n9);
      let r7 = ht(n9.extent, e19);
      for (let e20 of r7) t7.insert(e20, { extent: e20 });
    });
  }
  removeFeatures(e19) {
    let t7 = false;
    for (let n7 = 0, r7 = e19.length; n7 < r7; ++n7) t7 = this.removeFeatureInternal(e19[n7]) || t7;
    t7 && this.changed();
  }
  removeFeature(e19) {
    e19 && this.removeFeatureInternal(e19) && this.changed();
  }
  removeFeatureInternal(e19) {
    var _a2;
    let t7 = T(e19);
    if (!(t7 in this.uidIndex_)) return false;
    t7 in this.nullGeometryFeatures_ ? delete this.nullGeometryFeatures_[t7] : this.featuresRtree_ && this.featuresRtree_.remove(e19), (_a2 = this.featureChangeKeys_[t7]) == null ? void 0 : _a2.forEach(m), delete this.featureChangeKeys_[t7];
    let n7 = e19.getId();
    if (n7 !== void 0) {
      let t9 = n7.toString(), r7 = this.idIndex_[t9];
      r7 === e19 ? delete this.idIndex_[t9] : Array.isArray(r7) && (r7.splice(r7.indexOf(e19), 1), r7.length === 1 && (this.idIndex_[t9] = r7[0]));
    }
    return delete this.uidIndex_[t7], this.hasListener(uh.REMOVEFEATURE) && this.dispatchEvent(new dh(uh.REMOVEFEATURE, e19)), true;
  }
  removeFromIdIndex_(e19) {
    for (let t7 in this.idIndex_) if (this.idIndex_[t7] === e19) {
      delete this.idIndex_[t7];
      break;
    }
  }
  setLoader(e19) {
    this.loader_ = e19;
  }
  setUrl(e19) {
    P(this.format_, "`format` must be set when `url` is set"), this.url_ = e19, this.setLoader(rm(e19, this.format_));
  }
  setOverlaps(e19) {
    this.overlaps_ = e19, this.changed();
  }
}, ph = class e7 {
  constructor(e19) {
    e19 || (e19 = {}), this.patternImage_ = null, this.color_ = null, e19.color !== void 0 && this.setColor(e19.color);
  }
  clone() {
    let t7 = this.getColor();
    return new e7({ color: Array.isArray(t7) ? t7.slice() : t7 || void 0 });
  }
  getColor() {
    return this.color_;
  }
  setColor(e19) {
    if (typeof e19 == `object` && e19 && `src` in e19) {
      let t7 = fd(null, e19.src, { crossOrigin: `anonymous` }, void 0, e19.offset ? null : e19.color ? e19.color : null, !(e19.offset && e19.size));
      t7.ready().then(() => {
        this.patternImage_ = null;
      }), t7.getImageState() === z.IDLE && t7.load(), t7.getImageState() === z.LOADING && (this.patternImage_ = t7);
    }
    this.color_ = e19;
  }
  getKey() {
    let e19 = this.getColor();
    return e19 ? e19 instanceof CanvasPattern || e19 instanceof CanvasGradient ? T(e19) : typeof e19 == `object` && `src` in e19 ? e19.src + `:` + e19.offset : od(e19).toString() : ``;
  }
  loading() {
    return !!this.patternImage_;
  }
  ready() {
    return this.patternImage_ ? this.patternImage_.ready() : Promise.resolve();
  }
}, mh = class e8 {
  constructor(e19) {
    e19 || (e19 = {}), this.color_ = e19.color === void 0 ? null : e19.color, this.lineCap_ = e19.lineCap, this.lineDash_ = e19.lineDash === void 0 ? null : e19.lineDash, this.lineDashOffset_ = e19.lineDashOffset, this.lineJoin_ = e19.lineJoin, this.miterLimit_ = e19.miterLimit, this.offset_ = e19.offset, this.width_ = e19.width;
  }
  clone() {
    var _a2;
    let t7 = this.getColor();
    return new e8({ color: Array.isArray(t7) ? t7.slice() : t7 || void 0, lineCap: this.getLineCap(), lineDash: (_a2 = this.getLineDash()) == null ? void 0 : _a2.slice(), lineDashOffset: this.getLineDashOffset(), lineJoin: this.getLineJoin(), miterLimit: this.getMiterLimit(), offset: this.getOffset(), width: this.getWidth() });
  }
  getColor() {
    return this.color_;
  }
  getLineCap() {
    return this.lineCap_;
  }
  getLineDash() {
    return this.lineDash_;
  }
  getLineDashOffset() {
    return this.lineDashOffset_;
  }
  getLineJoin() {
    return this.lineJoin_;
  }
  getMiterLimit() {
    return this.miterLimit_;
  }
  getOffset() {
    return this.offset_;
  }
  getWidth() {
    return this.width_;
  }
  setColor(e19) {
    this.color_ = e19;
  }
  setLineCap(e19) {
    this.lineCap_ = e19;
  }
  setLineDash(e19) {
    this.lineDash_ = e19;
  }
  setLineDashOffset(e19) {
    this.lineDashOffset_ = e19;
  }
  setLineJoin(e19) {
    this.lineJoin_ = e19;
  }
  setMiterLimit(e19) {
    this.miterLimit_ = e19;
  }
  setOffset(e19) {
    this.offset_ = e19;
  }
  setWidth(e19) {
    this.width_ = e19;
  }
};
function hh(e19) {
  return e19[0] > 0 && e19[1] > 0;
}
function gh(e19, t7) {
  return Array.isArray(e19) ? e19 : (t7 === void 0 ? t7 = [e19, e19] : (t7[0] = e19, t7[1] = e19), t7);
}
var _h = class e9 {
  constructor(e19) {
    this.opacity_ = e19.opacity, this.rotateWithView_ = e19.rotateWithView, this.rotation_ = e19.rotation, this.scale_ = e19.scale, this.scaleArray_ = gh(e19.scale), this.displacement_ = e19.displacement, this.declutterMode_ = e19.declutterMode;
  }
  clone() {
    let t7 = this.getScale();
    return new e9({ opacity: this.getOpacity(), scale: Array.isArray(t7) ? t7.slice() : t7, rotation: this.getRotation(), rotateWithView: this.getRotateWithView(), displacement: this.getDisplacement().slice(), declutterMode: this.getDeclutterMode() });
  }
  getOpacity() {
    return this.opacity_;
  }
  getRotateWithView() {
    return this.rotateWithView_;
  }
  getRotation() {
    return this.rotation_;
  }
  getScale() {
    return this.scale_;
  }
  getScaleArray() {
    return this.scaleArray_;
  }
  getDisplacement() {
    return this.displacement_;
  }
  getDeclutterMode() {
    return this.declutterMode_;
  }
  getAnchor() {
    return C();
  }
  getImage(e19) {
    return C();
  }
  getHitDetectionImage() {
    return C();
  }
  getPixelRatio(e19) {
    return 1;
  }
  getImageState() {
    return C();
  }
  getImageSize() {
    return C();
  }
  getOrigin() {
    return C();
  }
  getSize() {
    return C();
  }
  setDisplacement(e19) {
    this.displacement_ = e19;
  }
  setOpacity(e19) {
    this.opacity_ = e19;
  }
  setRotateWithView(e19) {
    this.rotateWithView_ = e19;
  }
  setRotation(e19) {
    this.rotation_ = e19;
  }
  setScale(e19) {
    this.scale_ = e19, this.scaleArray_ = gh(e19);
  }
  listenImageChange(e19) {
    C();
  }
  load() {
    C();
  }
  unlistenImageChange(e19) {
    C();
  }
  ready() {
    return Promise.resolve();
  }
}, eg = class e10 extends _h {
  constructor(e19) {
    super({ opacity: 1, rotateWithView: e19.rotateWithView !== void 0 && e19.rotateWithView, rotation: e19.rotation === void 0 ? 0 : e19.rotation, scale: e19.scale === void 0 ? 1 : e19.scale, displacement: e19.displacement === void 0 ? [0, 0] : e19.displacement, declutterMode: e19.declutterMode }), this.hitDetectionCanvas_ = null, this.fill_ = e19.fill === void 0 ? null : e19.fill, this.origin_ = [0, 0], this.points_ = e19.points, this.radius = e19.radius, this.radius2_ = e19.radius2, this.angle_ = e19.angle === void 0 ? 0 : e19.angle, this.stroke_ = e19.stroke === void 0 ? null : e19.stroke, this.size_, this.renderOptions_, this.imageState_ = this.fill_ && this.fill_.loading() ? z.LOADING : z.LOADED, this.imageState_ === z.LOADING && this.ready().then(() => this.imageState_ = z.LOADED), this.render();
  }
  clone() {
    var _a2, _b2;
    let t7 = this.getScale(), n7 = new e10({ fill: (_a2 = this.getFill()) == null ? void 0 : _a2.clone(), points: this.getPoints(), radius: this.getRadius(), radius2: this.getRadius2(), angle: this.getAngle(), stroke: (_b2 = this.getStroke()) == null ? void 0 : _b2.clone(), rotation: this.getRotation(), rotateWithView: this.getRotateWithView(), scale: Array.isArray(t7) ? t7.slice() : t7, displacement: this.getDisplacement().slice(), declutterMode: this.getDeclutterMode() });
    return n7.setOpacity(this.getOpacity()), n7;
  }
  getAnchor() {
    let e19 = this.size_, t7 = this.getDisplacement(), n7 = this.getScaleArray();
    return [e19[0] / 2 - t7[0] / n7[0], e19[1] / 2 + t7[1] / n7[1]];
  }
  getAngle() {
    return this.angle_;
  }
  getFill() {
    return this.fill_;
  }
  setFill(e19) {
    this.fill_ = e19, this.render();
  }
  getHitDetectionImage() {
    return this.hitDetectionCanvas_ || (this.hitDetectionCanvas_ = this.createHitDetectionCanvas_(this.renderOptions_)), this.hitDetectionCanvas_;
  }
  getImage(e19) {
    var _a2, _b2;
    let t7 = (_a2 = this.fill_) == null ? void 0 : _a2.getKey(), n7 = `${e19},${this.angle_},${this.radius},${this.radius2_},${this.points_},${t7}` + Object.values(this.renderOptions_).join(`,`), r7 = (_b2 = ld.get(n7, null)) == null ? void 0 : _b2.getImage(1);
    if (!r7) {
      let t9 = this.renderOptions_, i7 = Math.ceil(t9.size * e19), a7 = V(i7, i7);
      this.draw_(t9, a7, e19), r7 = a7.canvas;
      let o7 = new dd(r7, void 0, {}, z.LOADED, null);
      ld.set(n7, null, o7), createImageBitmap(r7).then((e20) => {
        o7.setImage(e20);
      });
    }
    return r7;
  }
  getPixelRatio(e19) {
    return e19;
  }
  getImageSize() {
    return this.size_;
  }
  getImageState() {
    return this.imageState_;
  }
  getOrigin() {
    return this.origin_;
  }
  getPoints() {
    return this.points_;
  }
  getRadius() {
    return this.radius;
  }
  setRadius(e19) {
    this.radius !== e19 && (this.radius = e19, this.render());
  }
  getRadius2() {
    return this.radius2_;
  }
  setRadius2(e19) {
    this.radius2_ !== e19 && (this.radius2_ = e19, this.render());
  }
  getSize() {
    return this.size_;
  }
  getStroke() {
    return this.stroke_;
  }
  setStroke(e19) {
    this.stroke_ = e19, this.render();
  }
  listenImageChange(e19) {
  }
  load() {
  }
  unlistenImageChange(e19) {
  }
  calculateLineJoinSize_(e19, t7, n7) {
    if (t7 === 0 || this.points_ === 1 / 0 || e19 !== `bevel` && e19 !== `miter`) return t7;
    let r7 = this.radius, i7 = this.radius2_ === void 0 ? r7 : this.radius2_;
    if (r7 < i7) {
      let e20 = r7;
      r7 = i7, i7 = e20;
    }
    let a7 = this.radius2_ === void 0 ? this.points_ : this.points_ * 2, o7 = 2 * Math.PI / a7, s7 = i7 * Math.sin(o7), c7 = Math.sqrt(i7 * i7 - s7 * s7), l7 = r7 - c7, u7 = Math.sqrt(s7 * s7 + l7 * l7), d7 = u7 / s7;
    if (e19 === `miter` && d7 <= n7) return d7 * t7;
    let f7 = t7 / 2 / d7, p7 = t7 / 2 * (l7 / u7), m7 = Math.sqrt((r7 + f7) * (r7 + f7) + p7 * p7) - r7;
    if (this.radius2_ === void 0 || e19 === `bevel`) return m7 * 2;
    let h7 = r7 * Math.sin(o7), g7 = Math.sqrt(r7 * r7 - h7 * h7), _5 = i7 - g7, v2 = Math.sqrt(h7 * h7 + _5 * _5) / h7;
    if (v2 <= n7) {
      let e20 = v2 * t7 / 2 - i7 - r7;
      return 2 * Math.max(m7, e20);
    }
    return m7 * 2;
  }
  createRenderOptions() {
    let e19 = df, t7 = pf, n7 = 0, r7 = null, i7 = 0, a7, o7 = 0;
    this.stroke_ && (a7 = pd(this.stroke_.getColor() ?? `#000`), o7 = this.stroke_.getWidth() ?? 1, r7 = this.stroke_.getLineDash(), i7 = this.stroke_.getLineDashOffset() ?? 0, t7 = this.stroke_.getLineJoin() ?? `round`, e19 = this.stroke_.getLineCap() ?? `round`, n7 = this.stroke_.getMiterLimit() ?? 10);
    let s7 = this.calculateLineJoinSize_(t7, o7, n7), c7 = Math.max(this.radius, this.radius2_ || 0), l7 = Math.ceil(2 * c7 + s7);
    return { strokeStyle: a7, strokeWidth: o7, size: l7, lineCap: e19, lineDash: r7, lineDashOffset: i7, lineJoin: t7, miterLimit: n7 };
  }
  render() {
    this.renderOptions_ = this.createRenderOptions();
    let e19 = this.renderOptions_.size;
    this.hitDetectionCanvas_ = null, this.size_ = [e19, e19];
  }
  draw_(e19, t7, n7) {
    if (t7.scale(n7, n7), t7.translate(e19.size / 2, e19.size / 2), this.createPath_(t7), this.fill_) {
      let e20 = this.fill_.getColor();
      e20 === null && (e20 = uf), t7.fillStyle = pd(e20), t7.fill();
    }
    e19.strokeStyle && (t7.strokeStyle = e19.strokeStyle, t7.lineWidth = e19.strokeWidth, e19.lineDash && (t7.setLineDash(e19.lineDash), t7.lineDashOffset = e19.lineDashOffset), t7.lineCap = e19.lineCap, t7.lineJoin = e19.lineJoin, t7.miterLimit = e19.miterLimit, t7.stroke());
  }
  createHitDetectionCanvas_(e19) {
    let t7;
    if (this.fill_) {
      let n7 = this.fill_.getColor(), r7 = 0;
      typeof n7 == `string` && (n7 = od(n7)), n7 === null ? r7 = 1 : Array.isArray(n7) && (r7 = n7.length === 4 ? n7[3] : 1), r7 === 0 && (t7 = V(e19.size, e19.size), this.drawHitDetectionCanvas_(e19, t7));
    }
    return t7 ? t7.canvas : this.getImage(1);
  }
  createPath_(e19) {
    let t7 = this.points_, n7 = this.radius;
    if (t7 === 1 / 0) e19.arc(0, 0, n7, 0, 2 * Math.PI);
    else {
      let r7 = this.radius2_ === void 0 ? n7 : this.radius2_;
      this.radius2_ !== void 0 && (t7 *= 2);
      let i7 = this.angle_ - Math.PI / 2, a7 = 2 * Math.PI / t7;
      for (let o7 = 0; o7 < t7; o7++) {
        let t9 = i7 + o7 * a7, s7 = o7 % 2 == 0 ? n7 : r7;
        e19.lineTo(s7 * Math.cos(t9), s7 * Math.sin(t9));
      }
      e19.closePath();
    }
  }
  drawHitDetectionCanvas_(e19, t7) {
    t7.translate(e19.size / 2, e19.size / 2), this.createPath_(t7), t7.fillStyle = uf, t7.fill(), e19.strokeStyle && (t7.strokeStyle = e19.strokeStyle, t7.lineWidth = e19.strokeWidth, e19.lineDash && (t7.setLineDash(e19.lineDash), t7.lineDashOffset = e19.lineDashOffset), t7.lineJoin = e19.lineJoin, t7.miterLimit = e19.miterLimit, t7.stroke());
  }
  ready() {
    return this.fill_ ? this.fill_.ready() : Promise.resolve();
  }
}, tg = class e11 extends eg {
  constructor(e19) {
    e19 || (e19 = { radius: 5 }), super({ points: 1 / 0, fill: e19.fill, radius: e19.radius, stroke: e19.stroke, scale: e19.scale === void 0 ? 1 : e19.scale, rotation: e19.rotation === void 0 ? 0 : e19.rotation, rotateWithView: e19.rotateWithView !== void 0 && e19.rotateWithView, displacement: e19.displacement === void 0 ? [0, 0] : e19.displacement, declutterMode: e19.declutterMode });
  }
  clone() {
    var _a2, _b2;
    let t7 = this.getScale(), n7 = new e11({ fill: (_a2 = this.getFill()) == null ? void 0 : _a2.clone(), stroke: (_b2 = this.getStroke()) == null ? void 0 : _b2.clone(), radius: this.getRadius(), scale: Array.isArray(t7) ? t7.slice() : t7, rotation: this.getRotation(), rotateWithView: this.getRotateWithView(), displacement: this.getDisplacement().slice(), declutterMode: this.getDeclutterMode() });
    return n7.setOpacity(this.getOpacity()), n7;
  }
}, ng = class e12 {
  constructor(e19) {
    e19 || (e19 = {}), this.geometry_ = null, this.geometryFunction_ = ag, e19.geometry !== void 0 && this.setGeometry(e19.geometry), this.fill_ = e19.fill === void 0 ? null : e19.fill, this.image_ = e19.image === void 0 ? null : e19.image, this.renderer_ = e19.renderer === void 0 ? null : e19.renderer, this.hitDetectionRenderer_ = e19.hitDetectionRenderer === void 0 ? null : e19.hitDetectionRenderer, this.stroke_ = e19.stroke === void 0 ? null : e19.stroke, this.text_ = e19.text === void 0 ? null : e19.text, this.zIndex_ = e19.zIndex;
  }
  clone() {
    var _a2, _b2, _c2, _d2;
    let t7 = this.getGeometry();
    return t7 && typeof t7 == `object` && (t7 = t7.clone()), new e12({ geometry: t7 ?? void 0, fill: (_a2 = this.getFill()) == null ? void 0 : _a2.clone(), image: (_b2 = this.getImage()) == null ? void 0 : _b2.clone(), renderer: this.getRenderer() ?? void 0, stroke: (_c2 = this.getStroke()) == null ? void 0 : _c2.clone(), text: (_d2 = this.getText()) == null ? void 0 : _d2.clone(), zIndex: this.getZIndex() });
  }
  getRenderer() {
    return this.renderer_;
  }
  setRenderer(e19) {
    this.renderer_ = e19;
  }
  setHitDetectionRenderer(e19) {
    this.hitDetectionRenderer_ = e19;
  }
  getHitDetectionRenderer() {
    return this.hitDetectionRenderer_;
  }
  getGeometry() {
    return this.geometry_;
  }
  getGeometryFunction() {
    return this.geometryFunction_;
  }
  getFill() {
    return this.fill_;
  }
  setFill(e19) {
    this.fill_ = e19;
  }
  getImage() {
    return this.image_;
  }
  setImage(e19) {
    this.image_ = e19;
  }
  getStroke() {
    return this.stroke_;
  }
  setStroke(e19) {
    this.stroke_ = e19;
  }
  getText() {
    return this.text_;
  }
  setText(e19) {
    this.text_ = e19;
  }
  getZIndex() {
    return this.zIndex_;
  }
  setGeometry(e19) {
    typeof e19 == `function` ? this.geometryFunction_ = e19 : typeof e19 == `string` ? this.geometryFunction_ = function(t7) {
      return t7.get(e19);
    } : e19 ? e19 !== void 0 && (this.geometryFunction_ = function() {
      return e19;
    }) : this.geometryFunction_ = ag, this.geometry_ = e19;
  }
  setZIndex(e19) {
    this.zIndex_ = e19;
  }
}, rg = null;
function ig(e19, t7) {
  if (!rg) {
    let e20 = new ph({ color: `rgba(255,255,255,0.4)` }), t9 = new mh({ color: `#3399CC`, width: 1.25 });
    rg = [new ng({ image: new tg({ fill: e20, stroke: t9, radius: 5 }), fill: e20, stroke: t9 })];
  }
  return rg;
}
function ag(e19) {
  return e19.getGeometry();
}
var og = `#333`, sg = class e13 {
  constructor(e19) {
    e19 || (e19 = {}), this.font_ = e19.font, this.rotation_ = e19.rotation, this.rotateWithView_ = e19.rotateWithView, this.keepUpright_ = e19.keepUpright, this.scale_ = e19.scale, this.scaleArray_ = gh(e19.scale === void 0 ? 1 : e19.scale), this.text_ = e19.text, this.textAlign_ = e19.textAlign, this.justify_ = e19.justify, this.repeat_ = e19.repeat, this.textBaseline_ = e19.textBaseline, this.fill_ = e19.fill === void 0 ? new ph({ color: og }) : e19.fill, this.maxAngle_ = e19.maxAngle === void 0 ? Math.PI / 4 : e19.maxAngle, this.placement_ = e19.placement === void 0 ? `point` : e19.placement, this.overflow_ = !!e19.overflow, this.stroke_ = e19.stroke === void 0 ? null : e19.stroke, this.offsetX_ = e19.offsetX === void 0 ? 0 : e19.offsetX, this.offsetY_ = e19.offsetY === void 0 ? 0 : e19.offsetY, this.backgroundFill_ = e19.backgroundFill ? e19.backgroundFill : null, this.backgroundStroke_ = e19.backgroundStroke ? e19.backgroundStroke : null, this.padding_ = e19.padding === void 0 ? null : e19.padding, this.declutterMode_ = e19.declutterMode;
  }
  clone() {
    var _a2, _b2, _c2;
    let t7 = this.getScale();
    return new e13({ font: this.getFont(), placement: this.getPlacement(), repeat: this.getRepeat(), maxAngle: this.getMaxAngle(), overflow: this.getOverflow(), rotation: this.getRotation(), rotateWithView: this.getRotateWithView(), keepUpright: this.getKeepUpright(), scale: Array.isArray(t7) ? t7.slice() : t7, text: this.getText(), textAlign: this.getTextAlign(), justify: this.getJustify(), textBaseline: this.getTextBaseline(), fill: this.getFill() instanceof ph ? this.getFill().clone() : this.getFill(), stroke: (_a2 = this.getStroke()) == null ? void 0 : _a2.clone(), offsetX: this.getOffsetX(), offsetY: this.getOffsetY(), backgroundFill: (_b2 = this.getBackgroundFill()) == null ? void 0 : _b2.clone(), backgroundStroke: (_c2 = this.getBackgroundStroke()) == null ? void 0 : _c2.clone(), padding: this.getPadding() || void 0, declutterMode: this.getDeclutterMode() });
  }
  getOverflow() {
    return this.overflow_;
  }
  getFont() {
    return this.font_;
  }
  getMaxAngle() {
    return this.maxAngle_;
  }
  getPlacement() {
    return this.placement_;
  }
  getRepeat() {
    return this.repeat_;
  }
  getOffsetX() {
    return this.offsetX_;
  }
  getOffsetY() {
    return this.offsetY_;
  }
  getFill() {
    return this.fill_;
  }
  getRotateWithView() {
    return this.rotateWithView_;
  }
  getKeepUpright() {
    return this.keepUpright_;
  }
  getRotation() {
    return this.rotation_;
  }
  getScale() {
    return this.scale_;
  }
  getScaleArray() {
    return this.scaleArray_;
  }
  getStroke() {
    return this.stroke_;
  }
  getText() {
    return this.text_;
  }
  getTextAlign() {
    return this.textAlign_;
  }
  getJustify() {
    return this.justify_;
  }
  getTextBaseline() {
    return this.textBaseline_;
  }
  getBackgroundFill() {
    return this.backgroundFill_;
  }
  getBackgroundStroke() {
    return this.backgroundStroke_;
  }
  getPadding() {
    return this.padding_;
  }
  getDeclutterMode() {
    return this.declutterMode_;
  }
  setOverflow(e19) {
    this.overflow_ = e19;
  }
  setFont(e19) {
    this.font_ = e19;
  }
  setMaxAngle(e19) {
    this.maxAngle_ = e19;
  }
  setOffsetX(e19) {
    this.offsetX_ = e19;
  }
  setOffsetY(e19) {
    this.offsetY_ = e19;
  }
  setPlacement(e19) {
    this.placement_ = e19;
  }
  setRepeat(e19) {
    this.repeat_ = e19;
  }
  setRotateWithView(e19) {
    this.rotateWithView_ = e19;
  }
  setKeepUpright(e19) {
    this.keepUpright_ = e19;
  }
  setFill(e19) {
    this.fill_ = e19;
  }
  setRotation(e19) {
    this.rotation_ = e19;
  }
  setScale(e19) {
    this.scale_ = e19, this.scaleArray_ = gh(e19 === void 0 ? 1 : e19);
  }
  setStroke(e19) {
    this.stroke_ = e19;
  }
  setText(e19) {
    this.text_ = e19;
  }
  setTextAlign(e19) {
    this.textAlign_ = e19;
  }
  setJustify(e19) {
    this.justify_ = e19;
  }
  setTextBaseline(e19) {
    this.textBaseline_ = e19;
  }
  setBackgroundFill(e19) {
    this.backgroundFill_ = e19;
  }
  setBackgroundStroke(e19) {
    this.backgroundStroke_ = e19;
  }
  setPadding(e19) {
    this.padding_ = e19;
  }
}, cg = { ANIMATING: 0, INTERACTING: 1 }, H = { BEGIN_GEOMETRY: 0, BEGIN_PATH: 1, CIRCLE: 2, CLOSE_PATH: 3, CUSTOM: 4, DRAW_CHARS: 5, DRAW_IMAGE: 6, END_GEOMETRY: 7, FILL: 8, MOVE_TO_LINE_TO: 9, SET_FILL_STYLE: 10, SET_STROKE_STYLE: 11, STROKE: 12 }, lg = [H.FILL], ug = [H.STROKE], dg = [H.BEGIN_PATH], fg = [H.CLOSE_PATH], pg = class extends _d {
  constructor(e19, t7, n7, r7) {
    super(), this.tolerance = e19, this.maxExtent = t7, this.pixelRatio = r7, this.maxLineWidth = 0, this.resolution = n7, this.beginGeometryInstruction1_ = null, this.beginGeometryInstruction2_ = null, this.bufferedMaxExtent_ = null, this.instructions = [], this.coordinates = [], this.tmpCoordinate_ = [], this.hitDetectionInstructions = [], this.state = {};
  }
  applyPixelRatio(e19) {
    let t7 = this.pixelRatio;
    return t7 == 1 ? e19 : e19.map(function(e20) {
      return e20 * t7;
    });
  }
  appendFlatPointCoordinates(e19, t7) {
    let n7 = this.getBufferedMaxExtent(), r7 = this.tmpCoordinate_, i7 = this.coordinates, a7 = i7.length;
    for (let o7 = 0, s7 = e19.length; o7 < s7; o7 += t7) r7[0] = e19[o7], r7[1] = e19[o7 + 1], ue(n7, r7) && (i7[a7++] = r7[0], i7[a7++] = r7[1]);
    return a7;
  }
  appendFlatLineCoordinates(e19, t7, n7, r7, i7, a7) {
    let o7 = this.coordinates, s7 = o7.length, c7 = this.getBufferedMaxExtent();
    a7 && (t7 += r7);
    let l7 = e19[t7], u7 = e19[t7 + 1], d7 = this.tmpCoordinate_, f7 = true, p7, m7, h7;
    for (p7 = t7 + r7; p7 < n7; p7 += r7) d7[0] = e19[p7], d7[1] = e19[p7 + 1], (h7 = pe(c7, d7)) === m7 ? h7 === F.INTERSECTING ? (o7[s7++] = d7[0], o7[s7++] = d7[1], f7 = false) : f7 = true : (f7 && (f7 = (o7[s7++] = l7, o7[s7++] = u7, false)), o7[s7++] = d7[0], o7[s7++] = d7[1]), l7 = d7[0], u7 = d7[1], m7 = h7;
    return (i7 && f7 || p7 === t7 + r7) && (o7[s7++] = l7, o7[s7++] = u7), s7;
  }
  drawCustomCoordinates_(e19, t7, n7, r7, i7) {
    for (let a7 = 0, o7 = n7.length; a7 < o7; ++a7) {
      let o9 = n7[a7], s7 = this.appendFlatLineCoordinates(e19, t7, o9, r7, false, false);
      i7.push(s7), t7 = o9;
    }
    return t7;
  }
  drawCustom(e19, t7, n7, r7, i7) {
    this.beginGeometry(e19, t7, i7);
    let a7 = e19.getType(), o7 = e19.getStride(), s7 = this.coordinates.length, c7, l7, u7, d7, f7;
    switch (a7) {
      case `MultiPolygon`:
        c7 = e19.getOrientedFlatCoordinates(), u7 = [];
        let t9 = e19.getEndss();
        f7 = 0;
        for (let e20 = 0, n9 = t9.length; e20 < n9; ++e20) {
          let n10 = [];
          f7 = this.drawCustomCoordinates_(c7, f7, t9[e20], o7, n10), u7.push(n10);
        }
        this.instructions.push([H.CUSTOM, s7, u7, e19, n7, ec, i7]), this.hitDetectionInstructions.push([H.CUSTOM, s7, u7, e19, r7 || n7, ec, i7]);
        break;
      case `Polygon`:
      case `MultiLineString`:
        d7 = [], c7 = a7 == `Polygon` ? e19.getOrientedFlatCoordinates() : e19.getFlatCoordinates(), f7 = this.drawCustomCoordinates_(c7, 0, e19.getEnds(), o7, d7), this.instructions.push([H.CUSTOM, s7, d7, e19, n7, _s, i7]), this.hitDetectionInstructions.push([H.CUSTOM, s7, d7, e19, r7 || n7, _s, i7]);
        break;
      case `LineString`:
      case `Circle`:
        c7 = e19.getFlatCoordinates(), l7 = this.appendFlatLineCoordinates(c7, 0, c7.length, o7, false, false), this.instructions.push([H.CUSTOM, s7, l7, e19, n7, gs, i7]), this.hitDetectionInstructions.push([H.CUSTOM, s7, l7, e19, r7 || n7, gs, i7]);
        break;
      case `MultiPoint`:
        c7 = e19.getFlatCoordinates(), (l7 = this.appendFlatPointCoordinates(c7, o7)) > s7 && (this.instructions.push([H.CUSTOM, s7, l7, e19, n7, gs, i7]), this.hitDetectionInstructions.push([H.CUSTOM, s7, l7, e19, r7 || n7, gs, i7]));
        break;
      case `Point`:
        c7 = e19.getFlatCoordinates(), this.coordinates.push(c7[0], c7[1]), l7 = this.coordinates.length, this.instructions.push([H.CUSTOM, s7, l7, e19, n7, void 0, i7]), this.hitDetectionInstructions.push([H.CUSTOM, s7, l7, e19, r7 || n7, void 0, i7]);
    }
    this.endGeometry(t7);
  }
  beginGeometry(e19, t7, n7) {
    this.beginGeometryInstruction1_ = [H.BEGIN_GEOMETRY, t7, 0, e19, n7], this.instructions.push(this.beginGeometryInstruction1_), this.beginGeometryInstruction2_ = [H.BEGIN_GEOMETRY, t7, 0, e19, n7], this.hitDetectionInstructions.push(this.beginGeometryInstruction2_);
  }
  finish() {
    return { instructions: this.instructions, hitDetectionInstructions: this.hitDetectionInstructions, coordinates: this.coordinates };
  }
  reverseHitDetectionInstructions() {
    let e19 = this.hitDetectionInstructions;
    e19.reverse();
    let t7, n7 = e19.length, r7, i7, a7 = -1;
    for (t7 = 0; t7 < n7; ++t7) r7 = e19[t7], (i7 = r7[0]) == H.END_GEOMETRY ? a7 = t7 : i7 == H.BEGIN_GEOMETRY && (r7[2] = t7, b(this.hitDetectionInstructions, a7, t7), a7 = -1);
  }
  fillStyleToState(e19, t7 = {}) {
    if (e19) {
      let n7 = e19.getColor();
      t7.fillPatternScale = n7 && typeof n7 == `object` && `src` in n7 ? this.pixelRatio : 1, t7.fillStyle = pd(n7 || `#000`) ?? void 0;
    } else t7.fillStyle = void 0;
    return t7;
  }
  strokeStyleToState(e19, t7 = {}) {
    if (e19) {
      t7.strokeStyle = pd(e19.getColor() || `#000`) ?? void 0;
      let n7 = e19.getLineCap();
      t7.lineCap = n7 === void 0 ? df : n7;
      let r7 = e19.getLineDash();
      t7.lineDash = r7 ? r7.slice() : ff, t7.lineDashOffset = e19.getLineDashOffset() || 0;
      let i7 = e19.getLineJoin();
      t7.lineJoin = i7 === void 0 ? pf : i7;
      let a7 = e19.getWidth();
      t7.lineWidth = a7 === void 0 ? 1 : a7;
      let o7 = e19.getMiterLimit();
      t7.miterLimit = o7 === void 0 ? 10 : o7, t7.strokeOffset = e19.getOffset() ?? 0, t7.lineWidth > this.maxLineWidth && (this.maxLineWidth = t7.lineWidth, this.bufferedMaxExtent_ = null);
    } else t7.strokeStyle = void 0, t7.lineCap = void 0, t7.lineDash = null, t7.lineDashOffset = void 0, t7.lineJoin = void 0, t7.lineWidth = void 0, t7.miterLimit = void 0, t7.strokeOffset = void 0;
    return t7;
  }
  setFillStrokeStyle(e19, t7) {
    let n7 = this.state;
    this.fillStyleToState(e19, n7), this.strokeStyleToState(t7, n7);
  }
  createFill(e19) {
    let t7 = e19.fillStyle, n7 = [H.SET_FILL_STYLE, t7];
    return typeof t7 != `string` && n7.push(e19.fillPatternScale), n7;
  }
  applyStroke(e19) {
    this.instructions.push(this.createStroke(e19));
  }
  createStroke(e19) {
    return [H.SET_STROKE_STYLE, e19.strokeStyle, e19.lineWidth * this.pixelRatio, e19.lineCap, e19.lineJoin, e19.miterLimit, e19.lineDash ? this.applyPixelRatio(e19.lineDash) : null, e19.lineDashOffset * this.pixelRatio];
  }
  updateFillStyle(e19, t7) {
    let n7 = e19.fillStyle;
    (n7 !== void 0 && typeof n7 != `string` || e19.currentFillStyle != n7) && (this.instructions.push(t7.call(this, e19)), e19.currentFillStyle = n7);
  }
  updateStrokeStyle(e19, t7) {
    let n7 = e19.strokeStyle, r7 = e19.lineCap, i7 = e19.lineDash, a7 = e19.lineDashOffset, o7 = e19.lineJoin, s7 = e19.lineWidth, c7 = e19.miterLimit, l7 = e19.strokeOffset;
    e19.currentStrokeStyle == n7 && e19.currentLineCap == r7 && (i7 == e19.currentLineDash || i7 && e19.currentLineDash && S(e19.currentLineDash, i7)) && e19.currentLineDashOffset == a7 && e19.currentLineJoin == o7 && e19.currentLineWidth == s7 && e19.currentMiterLimit == c7 && e19.currentStrokeOffset == l7 || (t7.call(this, e19), e19.currentStrokeStyle = n7, e19.currentLineCap = r7, e19.currentLineDash = i7, e19.currentLineDashOffset = a7, e19.currentLineJoin = o7, e19.currentLineWidth = s7, e19.currentMiterLimit = c7, e19.currentStrokeOffset = l7);
  }
  endGeometry(e19) {
    this.beginGeometryInstruction1_[2] = this.instructions.length, this.beginGeometryInstruction1_ = null, this.beginGeometryInstruction2_[2] = this.hitDetectionInstructions.length, this.beginGeometryInstruction2_ = null;
    let t7 = [H.END_GEOMETRY, e19];
    this.instructions.push(t7), this.hitDetectionInstructions.push(t7);
  }
  getBufferedMaxExtent() {
    if (!this.bufferedMaxExtent_ && (this.bufferedMaxExtent_ = ce(this.maxExtent), this.maxLineWidth > 0)) {
      let e19 = this.resolution * (this.maxLineWidth + 1) / 2;
      se(this.bufferedMaxExtent_, e19, this.bufferedMaxExtent_);
    }
    return this.bufferedMaxExtent_;
  }
}, mg = class extends pg {
  constructor(e19, t7, n7, r7) {
    super(e19, t7, n7, r7), this.hitDetectionImage_ = null, this.image_ = null, this.imagePixelRatio_ = void 0, this.anchorX_ = void 0, this.anchorY_ = void 0, this.height_ = void 0, this.opacity_ = void 0, this.originX_ = void 0, this.originY_ = void 0, this.rotateWithView_ = void 0, this.rotation_ = void 0, this.scale_ = void 0, this.width_ = void 0, this.declutterMode_ = void 0, this.declutterImageWithText_ = void 0;
  }
  drawPoint(e19, t7, n7) {
    if (!this.image_ || this.maxExtent && !ue(this.maxExtent, e19.getFlatCoordinates())) return;
    this.beginGeometry(e19, t7, n7 ?? 0);
    let r7 = e19.getFlatCoordinates(), i7 = e19.getStride(), a7 = this.coordinates.length, o7 = this.appendFlatPointCoordinates(r7, i7), s7 = this.imagePixelRatio_ ?? 1, c7 = this.anchorX_ ?? 0, l7 = this.anchorY_ ?? 0, u7 = this.height_ ?? 0, d7 = this.originX_ ?? 0, f7 = this.originY_ ?? 0, p7 = this.scale_ ?? [1, 1], m7 = this.width_ ?? 0;
    this.instructions.push([H.DRAW_IMAGE, a7, o7, this.image_, c7 * s7, l7 * s7, Math.ceil(u7 * s7), this.opacity_, d7 * s7, f7 * s7, this.rotateWithView_, this.rotation_, [p7[0] * this.pixelRatio / s7, p7[1] * this.pixelRatio / s7], Math.ceil(m7 * s7), this.declutterMode_, this.declutterImageWithText_]), this.hitDetectionInstructions.push([H.DRAW_IMAGE, a7, o7, this.hitDetectionImage_, this.anchorX_, this.anchorY_, this.height_, 1, this.originX_, this.originY_, this.rotateWithView_, this.rotation_, this.scale_, this.width_, this.declutterMode_, this.declutterImageWithText_]), this.endGeometry(t7);
  }
  drawMultiPoint(e19, t7, n7) {
    if (!this.image_) return;
    this.beginGeometry(e19, t7, n7 ?? 0);
    let r7 = e19.getFlatCoordinates(), i7 = [];
    for (let t9 = 0, n9 = r7.length; t9 < n9; t9 += e19.getStride()) (!this.maxExtent || ue(this.maxExtent, r7.slice(t9, t9 + 2))) && i7.push(r7[t9], r7[t9 + 1]);
    let a7 = this.coordinates.length, o7 = this.appendFlatPointCoordinates(i7, 2), s7 = this.imagePixelRatio_ ?? 1, c7 = this.anchorX_ ?? 0, l7 = this.anchorY_ ?? 0, u7 = this.height_ ?? 0, d7 = this.originX_ ?? 0, f7 = this.originY_ ?? 0, p7 = this.scale_ ?? [1, 1], m7 = this.width_ ?? 0;
    this.instructions.push([H.DRAW_IMAGE, a7, o7, this.image_, c7 * s7, l7 * s7, Math.ceil(u7 * s7), this.opacity_, d7 * s7, f7 * s7, this.rotateWithView_, this.rotation_, [p7[0] * this.pixelRatio / s7, p7[1] * this.pixelRatio / s7], Math.ceil(m7 * s7), this.declutterMode_, this.declutterImageWithText_]), this.hitDetectionInstructions.push([H.DRAW_IMAGE, a7, o7, this.hitDetectionImage_, this.anchorX_, this.anchorY_, this.height_, 1, this.originX_, this.originY_, this.rotateWithView_, this.rotation_, this.scale_, this.width_, this.declutterMode_, this.declutterImageWithText_]), this.endGeometry(t7);
  }
  finish() {
    return this.reverseHitDetectionInstructions(), this.anchorX_ = void 0, this.anchorY_ = void 0, this.hitDetectionImage_ = null, this.image_ = null, this.imagePixelRatio_ = void 0, this.height_ = void 0, this.scale_ = void 0, this.opacity_ = void 0, this.originX_ = void 0, this.originY_ = void 0, this.rotateWithView_ = void 0, this.rotation_ = void 0, this.width_ = void 0, super.finish();
  }
  setImageStyle(e19, t7) {
    let n7 = e19.getAnchor(), r7 = e19.getSize(), i7 = e19.getOrigin();
    n7 && r7 && i7 && (this.imagePixelRatio_ = e19.getPixelRatio(this.pixelRatio), this.anchorX_ = n7[0], this.anchorY_ = n7[1], this.hitDetectionImage_ = e19.getHitDetectionImage(), this.image_ = e19.getImage(this.pixelRatio), this.height_ = r7[1], this.opacity_ = e19.getOpacity(), this.originX_ = i7[0], this.originY_ = i7[1], this.rotateWithView_ = e19.getRotateWithView(), this.rotation_ = e19.getRotation(), this.scale_ = e19.getScaleArray(), this.width_ = r7[0], this.declutterMode_ = e19.getDeclutterMode(), this.declutterImageWithText_ = t7);
  }
}, hg = class extends pg {
  constructor(e19, t7, n7, r7) {
    super(e19, t7, n7, r7);
  }
  drawFlatCoordinates_(e19, t7, n7, r7, i7) {
    let a7 = (i7 ?? 0) * this.pixelRatio, o7 = this.coordinates.length, s7 = this.appendFlatLineCoordinates(e19, t7, n7, r7, false, false);
    return this.instructions.push([H.MOVE_TO_LINE_TO, o7, s7, a7]), this.hitDetectionInstructions.push([H.MOVE_TO_LINE_TO, o7, s7, i7 ?? 0]), n7;
  }
  drawLineString(e19, t7, n7) {
    let r7 = this.state;
    if (!r7) return;
    let i7 = r7.strokeStyle, a7 = r7.lineWidth, o7 = r7.strokeOffset;
    if (i7 === void 0 || a7 === void 0) return;
    this.updateStrokeStyle(r7, this.applyStroke), this.beginGeometry(e19, t7, n7 ?? 0), this.hitDetectionInstructions.push([H.SET_STROKE_STYLE, mf, r7.lineWidth, r7.lineCap, r7.lineJoin, r7.miterLimit, ff, 0], dg);
    let s7 = e19.getFlatCoordinates(), c7 = e19.getStride();
    this.drawFlatCoordinates_(s7, 0, s7.length, c7, o7), this.hitDetectionInstructions.push(ug), this.endGeometry(t7);
  }
  drawMultiLineString(e19, t7, n7) {
    let r7 = this.state;
    if (!r7) return;
    let i7 = r7.strokeStyle, a7 = r7.lineWidth, o7 = r7.strokeOffset;
    if (i7 === void 0 || a7 === void 0) return;
    this.updateStrokeStyle(r7, this.applyStroke), this.beginGeometry(e19, t7, n7 ?? 0), this.hitDetectionInstructions.push([H.SET_STROKE_STYLE, mf, r7.lineWidth, r7.lineCap, r7.lineJoin, r7.miterLimit, ff, 0], dg);
    let s7 = e19.getEnds() ?? [], c7 = e19.getFlatCoordinates(), l7 = e19.getStride(), u7 = 0;
    for (let e20 = 0, t9 = s7.length; e20 < t9; ++e20) u7 = this.drawFlatCoordinates_(c7, u7, s7[e20], l7, o7);
    this.hitDetectionInstructions.push(ug), this.endGeometry(t7);
  }
  finish() {
    let e19 = this.state;
    return e19 && e19.lastStroke != null && e19.lastStroke != this.coordinates.length && this.instructions.push(ug), this.reverseHitDetectionInstructions(), this.state = null, super.finish();
  }
  applyStroke(e19) {
    e19.lastStroke != null && e19.lastStroke != this.coordinates.length && (this.instructions.push(ug), e19.lastStroke = this.coordinates.length), e19.lastStroke = 0, super.applyStroke(e19), this.instructions.push(dg);
  }
}, gg = class extends pg {
  constructor(e19, t7, n7, r7) {
    super(e19, t7, n7, r7);
  }
  drawFlatCoordinatess_(e19, t7, n7, r7, i7) {
    let a7 = this.state, o7 = i7 ?? 0, s7 = a7.fillStyle !== void 0, c7 = a7.strokeStyle !== void 0, l7 = n7.length;
    this.instructions.push(dg), this.hitDetectionInstructions.push(dg);
    for (let i9 = 0; i9 < l7; ++i9) {
      let a9 = n7[i9], s9 = this.coordinates.length, l9 = this.appendFlatLineCoordinates(e19, t7, a9, r7, true, !c7);
      this.instructions.push([H.MOVE_TO_LINE_TO, s9, l9, o7 * this.pixelRatio, true]), this.hitDetectionInstructions.push([H.MOVE_TO_LINE_TO, s9, l9, o7, true]), c7 && (this.instructions.push(fg), this.hitDetectionInstructions.push(fg)), t7 = a9;
    }
    return s7 && (this.instructions.push(lg), this.hitDetectionInstructions.push(lg)), c7 && (this.instructions.push(ug), this.hitDetectionInstructions.push(ug)), t7;
  }
  drawCircle(e19, t7, n7) {
    let r7 = this.state;
    if (!r7) return;
    let i7 = r7.fillStyle, a7 = r7.strokeStyle, o7 = r7.strokeOffset;
    if (i7 === void 0 && a7 === void 0 || this.handleStrokeOffset_(() => this.drawCircle(e19, t7, n7))) return;
    this.setFillStrokeStyles_(), this.beginGeometry(e19, t7, n7 ?? 0), r7.fillStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_FILL_STYLE, uf]), r7.strokeStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_STROKE_STYLE, mf, r7.lineWidth, r7.lineCap, r7.lineJoin, r7.miterLimit, ff, 0]);
    let s7 = e19.getFlatCoordinates(), c7 = e19.getStride(), l7 = this.coordinates.length;
    this.appendFlatLineCoordinates(s7, 0, s7.length, c7, false, false);
    let u7 = [H.CIRCLE, l7, o7];
    this.instructions.push(dg, u7), this.hitDetectionInstructions.push(dg, u7), r7.fillStyle !== void 0 && (this.instructions.push(lg), this.hitDetectionInstructions.push(lg)), r7.strokeStyle !== void 0 && (this.instructions.push(ug), this.hitDetectionInstructions.push(ug)), this.endGeometry(t7);
  }
  drawPolygon(e19, t7, n7) {
    let r7 = this.state;
    if (!r7) return;
    let i7 = r7.fillStyle, a7 = r7.strokeStyle, o7 = r7.strokeOffset;
    if (i7 === void 0 && a7 === void 0 || this.handleStrokeOffset_(() => this.drawPolygon(e19, t7, n7))) return;
    this.setFillStrokeStyles_(), this.beginGeometry(e19, t7, n7 ?? 0), r7.fillStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_FILL_STYLE, uf]), r7.strokeStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_STROKE_STYLE, mf, r7.lineWidth, r7.lineCap, r7.lineJoin, r7.miterLimit, ff, 0]);
    let s7 = e19.getEnds(), c7 = e19.getOrientedFlatCoordinates(), l7 = e19.getStride();
    this.drawFlatCoordinatess_(c7, 0, s7, l7, o7), this.endGeometry(t7);
  }
  drawMultiPolygon(e19, t7, n7) {
    let r7 = this.state;
    if (!r7) return;
    let i7 = r7.fillStyle, a7 = r7.strokeStyle, o7 = r7.strokeOffset;
    if (i7 === void 0 && a7 === void 0 || this.handleStrokeOffset_(() => this.drawMultiPolygon(e19, t7, n7))) return;
    this.setFillStrokeStyles_(), this.beginGeometry(e19, t7, n7 ?? 0), r7.fillStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_FILL_STYLE, uf]), r7.strokeStyle !== void 0 && this.hitDetectionInstructions.push([H.SET_STROKE_STYLE, mf, r7.lineWidth, r7.lineCap, r7.lineJoin, r7.miterLimit, ff, 0]);
    let s7 = e19.getEndss(), c7 = e19.getOrientedFlatCoordinates(), l7 = e19.getStride(), u7 = 0;
    for (let e20 = 0, t9 = s7.length; e20 < t9; ++e20) u7 = this.drawFlatCoordinatess_(c7, u7, s7[e20], l7, o7);
    this.endGeometry(t7);
  }
  finish() {
    this.reverseHitDetectionInstructions(), this.state = null;
    let e19 = this.tolerance;
    if (e19 !== 0) {
      let t7 = this.coordinates;
      for (let n7 = 0, r7 = t7.length; n7 < r7; ++n7) t7[n7] = cc(t7[n7], e19);
    }
    return super.finish();
  }
  setFillStrokeStyles_() {
    let e19 = this.state;
    e19 && (this.updateFillStyle(e19, this.createFill), this.updateStrokeStyle(e19, this.applyStroke));
  }
  handleStrokeOffset_(e19) {
    let t7 = this.state, n7 = t7.fillStyle, r7 = t7.strokeStyle, i7 = t7.strokeOffset ?? 0;
    return Math.abs(i7) > 0 && n7 !== void 0 && r7 !== void 0 && (t7.strokeStyle = void 0, t7.strokeOffset = 0, e19(), t7.fillStyle = void 0, t7.strokeStyle = r7, t7.strokeOffset = i7, e19(), t7.fillStyle = n7, true);
  }
}, _g = 0, e_ = 1;
function t_(e19, t7, n7, r7, i7, a7, o7, s7) {
  let c7 = o7 - i7, l7 = s7 - a7, u7 = 0, d7 = 1;
  if (c7 === 0) {
    if (i7 < e19 || i7 > n7) return false;
  } else {
    let t9 = (e19 - i7) / c7, r9 = (n7 - i7) / c7;
    if (t9 > r9) {
      let e20 = t9;
      t9 = r9, r9 = e20;
    }
    if (t9 > u7 && (u7 = t9), r9 < d7 && (d7 = r9), u7 > d7) return false;
  }
  if (l7 === 0) {
    if (a7 < t7 || a7 > r7) return false;
  } else {
    let e20 = (t7 - a7) / l7, n9 = (r7 - a7) / l7;
    if (e20 > n9) {
      let t9 = e20;
      e20 = n9, n9 = t9;
    }
    if (e20 > u7 && (u7 = e20), n9 < d7 && (d7 = n9), u7 > d7) return false;
  }
  return _g = u7, e_ = d7, true;
}
function n_(e19, t7, n7, r7, i7) {
  let a7 = [], o7 = n7, s7 = 0, c7 = t7.slice(n7, 2);
  for (; s7 < e19 && o7 + i7 < r7; ) {
    let [n9, r9] = c7.slice(-2), l7 = t7[o7 + i7], u7 = t7[o7 + i7 + 1], d7 = Math.sqrt((l7 - n9) * (l7 - n9) + (u7 - r9) * (u7 - r9));
    if ((s7 += d7) >= e19) {
      let t9 = (e19 - s7 + d7) / d7, f7 = dn(n9, l7, t9), p7 = dn(r9, u7, t9);
      c7.push(f7, p7), a7.push(c7), c7 = [f7, p7], s7 == e19 && (o7 += i7), s7 = 0;
    } else if (s7 < e19) c7.push(t7[o7 + i7], t7[o7 + i7 + 1]), o7 += i7;
    else {
      let e20 = d7 - s7, t9 = dn(n9, l7, e20 / d7), f7 = dn(r9, u7, e20 / d7);
      c7.push(t9, f7), a7.push(c7), c7 = [t9, f7], s7 = 0, o7 += i7;
    }
  }
  return s7 > 0 && a7.push(c7), a7;
}
function r_(e19, t7, n7, r7, i7) {
  let a7 = n7, o7 = n7, s7 = 0, c7 = 0, l7 = n7, u7, d7, f7, p7, m7, h7, g7, _5, v2;
  for (u7 = n7; u7 < r7; u7 += i7) {
    let n9 = t7[u7], r9 = t7[u7 + 1];
    p7 !== void 0 && m7 !== void 0 && (_5 = n9 - p7, v2 = r9 - m7, f7 = Math.sqrt(_5 * _5 + v2 * v2), h7 !== void 0 && g7 !== void 0 && d7 !== void 0 && (c7 += d7, Math.acos((h7 * _5 + g7 * v2) / (d7 * f7)) > e19 && (c7 > s7 && (s7 = c7, a7 = l7, o7 = u7), c7 = 0, l7 = u7 - i7)), d7 = f7, h7 = _5, g7 = v2), p7 = n9, m7 = r9;
  }
  return (c7 += f7 || 0) > s7 ? [l7, u7] : [a7, o7];
}
var i_ = { left: 0, center: 0.5, right: 1, top: 0, middle: 0.5, hanging: 0.2, alphabetic: 0.8, ideographic: 0.8, bottom: 1 }, a_ = { Circle: gg, Default: pg, Image: mg, LineString: hg, Polygon: gg, Text: class extends pg {
  constructor(e19, t7, n7, r7) {
    super(e19, t7, n7, r7), this.labels_ = null, this.text_ = ``, this.textOffsetX_ = 0, this.textOffsetY_ = 0, this.textRotateWithView_ = void 0, this.textKeepUpright_ = void 0, this.textRotation_ = 0, this.textFillState_ = null, this.fillStates = {}, this.fillStates[uf] = { fillStyle: uf }, this.textStrokeState_ = null, this.strokeStates = {}, this.textState_ = {}, this.textStates = {}, this.textKey_ = ``, this.fillKey_ = ``, this.strokeKey_ = ``, this.declutterMode_ = void 0, this.declutterImageWithText_ = void 0;
  }
  finish() {
    let e19 = super.finish();
    return e19.textStates = this.textStates, e19.fillStates = this.fillStates, e19.strokeStates = this.strokeStates, e19;
  }
  drawText(e19, t7, n7) {
    let r7 = this.textFillState_, i7 = this.textStrokeState_, a7 = this.textState_;
    if (this.text_ === `` || !a7 || !r7 && !i7) return;
    let o7 = this.coordinates, s7 = o7.length, c7 = e19.getType(), l7 = null, u7 = e19.getStride();
    if (a7.placement === `line` && (c7 == `LineString` || c7 == `MultiLineString` || c7 == `Polygon` || c7 == `MultiPolygon`)) {
      let r9 = e19.getExtent();
      if (!en(this.maxExtent, r9)) return;
      let i9 = [];
      if (l7 = e19.getFlatCoordinates(), c7 == `LineString`) i9 = [l7.length];
      else if (c7 == `MultiLineString`) i9 = e19.getEnds();
      else if (c7 == `Polygon`) i9 = e19.getEnds().slice(0, 1);
      else if (c7 == `MultiPolygon`) {
        let t9 = e19.getEndss();
        i9 = [];
        for (let e20 = 0, n9 = t9.length; e20 < n9; ++e20) i9.push(t9[e20][0]);
      }
      if (a7.textAlign === void 0 && (c7 == `LineString` || c7 == `MultiLineString`) && !de(this.getBufferedMaxExtent(), r9)) {
        let e20 = (function(e21, t9, n9, r10) {
          let i10 = r10[0], a9 = r10[1], o9 = r10[2], s9 = r10[3], c9 = [], l9 = [], u9 = false, d9, f9, p9 = 0;
          for (let r11 = 0, m7 = t9.length; r11 < m7; ++r11) {
            let m9 = t9[r11], h7 = e21[p9], g7 = e21[p9 + 1], _5 = false;
            for (let t10 = p9 + n9; t10 < m9; t10 += n9) {
              let n10 = e21[t10], r12 = e21[t10 + 1];
              if (t_(i10, a9, o9, s9, h7, g7, n10, r12)) {
                let e23 = n10 - h7, t11 = r12 - g7, i11 = h7 + _g * e23, a10 = g7 + _g * t11, o10 = h7 + e_ * e23, s10 = g7 + e_ * t11;
                u9 && _5 && i11 === d9 && a10 === f9 ? c9.push(o10, s10) : (u9 && l9.push(c9.length), c9.push(i11, a10, o10, s10), u9 = true), d9 = o10, f9 = s10, _5 = true;
              }
              h7 = n10, g7 = r12;
            }
            p9 = m9;
          }
          return u9 && l9.push(c9.length), { flatCoordinates: c9, ends: l9 };
        })(l7, i9, u7, this.getBufferedMaxExtent());
        if (l7 = e20.flatCoordinates, i9 = e20.ends, u7 = 2, i9.length === 0) return;
      }
      this.beginGeometry(e19, t7, n7 ?? 0);
      let d7 = a7.repeat, f7 = d7 ? void 0 : a7.textAlign, p7 = 0;
      for (let e20 = 0, t9 = i9.length; e20 < t9; ++e20) {
        let t10;
        t10 = d7 ? n_(d7 * this.resolution, l7, p7, i9[e20], u7) : [l7.slice(p7, i9[e20])];
        for (let n9 = 0, r10 = t10.length; n9 < r10; ++n9) {
          let r11 = t10[n9], c9 = 0, l9 = r11.length;
          if (f7 == null) {
            let e21 = r_(a7.maxAngle ?? Math.PI / 4, r11, 0, r11.length, 2);
            c9 = e21[0], l9 = e21[1];
          }
          for (let e21 = c9; e21 < l9; e21 += u7) o7.push(r11[e21], r11[e21 + 1]);
          let d9 = o7.length;
          p7 = i9[e20], this.drawChars_(s7, d9), s7 = d9;
        }
      }
      this.endGeometry(t7);
    } else {
      let r9 = a7.overflow ? null : [];
      switch (c7) {
        case `Point`:
        case `MultiPoint`:
          l7 = e19.getFlatCoordinates();
          break;
        case `LineString`:
          l7 = e19.getFlatMidpoint();
          break;
        case `Circle`:
          l7 = e19.getCenter();
          break;
        case `MultiLineString`:
          l7 = e19.getFlatMidpoints(), u7 = 2;
          break;
        case `Polygon`:
          l7 = e19.getFlatInteriorPoint(), !a7.overflow && r9 && r9.push(l7[2] / this.resolution), u7 = 3;
          break;
        case `MultiPolygon`:
          let t9 = e19.getFlatInteriorPoints();
          l7 = [];
          for (let e20 = 0, n9 = t9.length; e20 < n9; e20 += 3) !a7.overflow && r9 && r9.push(t9[e20 + 2] / this.resolution), l7.push(t9[e20], t9[e20 + 1]);
          if (l7.length === 0) return;
          u7 = 2;
          break;
        default:
          return;
      }
      if (!l7) return;
      let i9 = this.appendFlatPointCoordinates(l7, u7);
      if (i9 === s7) return;
      if (r9 && (i9 - s7) / 2 !== l7.length / u7) {
        let e20 = l7, t9 = s7 / 2;
        r9 = r9.filter((n9, r10) => {
          let i10 = o7[(t9 + r10) * 2] === e20[r10 * u7] && o7[(t9 + r10) * 2 + 1] === e20[r10 * u7 + 1];
          return i10 || --t9, i10;
        });
      }
      this.saveTextStates_();
      let d7 = a7.backgroundFill ? this.createFill(this.fillStyleToState(a7.backgroundFill)) : null, f7 = a7.backgroundStroke ? this.createStroke(this.strokeStyleToState(a7.backgroundStroke)) : null;
      this.beginGeometry(e19, t7, n7 ?? 0);
      let p7 = a7.scale ?? [1, 1], m7 = a7.padding ?? _f;
      if (m7 != _f && (p7[0] < 0 || p7[1] < 0)) {
        let e20 = m7[0], t9 = m7[1], n9 = m7[2], r10 = m7[3];
        p7[0] < 0 && (t9 = -t9, r10 = -r10), p7[1] < 0 && (e20 = -e20, n9 = -n9), m7 = [e20, t9, n9, r10];
      }
      let h7 = this.pixelRatio;
      this.instructions.push([H.DRAW_IMAGE, s7, i9, null, NaN, NaN, NaN, 1, 0, 0, this.textRotateWithView_, this.textRotation_, [1, 1], NaN, this.declutterMode_, this.declutterImageWithText_, m7 == _f ? _f : m7.map(function(e20) {
        return e20 * h7;
      }), d7, f7, this.text_, this.textKey_, this.strokeKey_, this.fillKey_, this.textOffsetX_, this.textOffsetY_, r9]);
      let g7 = 1 / h7, _5 = d7 ? d7.slice(0) : null;
      _5 && (_5[1] = uf), this.hitDetectionInstructions.push([H.DRAW_IMAGE, s7, i9, null, NaN, NaN, NaN, 1, 0, 0, this.textRotateWithView_, this.textRotation_, [g7, g7], NaN, this.declutterMode_, this.declutterImageWithText_, m7, _5, f7, this.text_, this.textKey_, this.strokeKey_, this.fillKey_ ? uf : this.fillKey_, this.textOffsetX_, this.textOffsetY_, r9]), this.endGeometry(t7);
    }
  }
  saveTextStates_() {
    let e19 = this.textStrokeState_, t7 = this.textState_, n7 = this.textFillState_, r7 = this.strokeKey_;
    e19 && (r7 in this.strokeStates || (this.strokeStates[r7] = { strokeStyle: e19.strokeStyle, lineCap: e19.lineCap, lineDashOffset: e19.lineDashOffset, lineWidth: e19.lineWidth, lineJoin: e19.lineJoin, miterLimit: e19.miterLimit, lineDash: e19.lineDash }));
    let i7 = this.textKey_;
    i7 in this.textStates || (this.textStates[i7] = { font: t7.font, textAlign: t7.textAlign || `center`, justify: t7.justify, textBaseline: t7.textBaseline || `middle`, scale: t7.scale });
    let a7 = this.fillKey_;
    n7 && (a7 in this.fillStates || (this.fillStates[a7] = { fillStyle: n7.fillStyle }));
  }
  drawChars_(e19, t7) {
    let n7 = this.textStrokeState_, r7 = this.textState_, i7 = this.strokeKey_, a7 = this.textKey_, o7 = this.fillKey_;
    this.saveTextStates_();
    let s7 = this.pixelRatio, c7 = i_[r7.textBaseline || `middle`], l7 = this.textOffsetX_ * s7, u7 = this.textOffsetY_ * s7, d7 = this.text_, f7 = r7.scale ?? [1, 1], p7 = n7 ? n7.lineWidth * Math.abs(f7[0]) / 2 : 0;
    this.instructions.push([H.DRAW_CHARS, e19, t7, c7, r7.overflow, o7, r7.maxAngle, s7, u7, i7, p7 * s7, d7, a7, 1, this.declutterMode_, this.textKeepUpright_, l7]), this.hitDetectionInstructions.push([H.DRAW_CHARS, e19, t7, c7, r7.overflow, o7 && uf, r7.maxAngle, s7, u7, i7, p7 * s7, d7, a7, 1 / s7, this.declutterMode_, this.textKeepUpright_, l7]);
  }
  setTextStyle(e19, t7) {
    let n7, r7, i7;
    if (!e19) this.text_ = ``;
    else {
      let t9 = e19.getFill();
      t9 ? ((r7 = this.textFillState_) || (r7 = {}, this.textFillState_ = r7), r7.fillStyle = pd(t9.getColor() || `#000`) || `#000`) : (r7 = null, this.textFillState_ = r7);
      let a7 = e19.getStroke();
      if (!a7) i7 = null, this.textStrokeState_ = i7;
      else {
        (i7 = this.textStrokeState_) || (i7 = {}, this.textStrokeState_ = i7);
        let e20 = a7.getLineDash(), t10 = a7.getLineDashOffset(), n9 = a7.getWidth(), r9 = a7.getMiterLimit();
        i7.lineCap = a7.getLineCap() || `round`, i7.lineDash = e20 ? e20.slice() : ff, i7.lineDashOffset = t10 === void 0 ? 0 : t10, i7.lineJoin = a7.getLineJoin() || `round`, i7.lineWidth = n9 === void 0 ? 1 : n9, i7.miterLimit = r9 === void 0 ? 10 : r9, i7.strokeStyle = pd(a7.getColor() || `#000`) || `#000`;
      }
      n7 = this.textState_;
      let o7 = e19.getFont() || `10px sans-serif`;
      op(o7);
      let s7 = e19.getScaleArray();
      n7.overflow = e19.getOverflow(), n7.font = o7, n7.maxAngle = e19.getMaxAngle(), n7.placement = e19.getPlacement(), n7.textAlign = e19.getTextAlign(), n7.repeat = e19.getRepeat(), n7.justify = e19.getJustify(), n7.textBaseline = e19.getTextBaseline() || `middle`, n7.backgroundFill = e19.getBackgroundFill() ?? void 0, n7.backgroundStroke = e19.getBackgroundStroke() ?? void 0, n7.padding = e19.getPadding() || _f, n7.scale = s7 === void 0 ? [1, 1] : s7;
      let c7 = e19.getOffsetX(), l7 = e19.getOffsetY(), u7 = e19.getRotateWithView(), d7 = e19.getKeepUpright(), f7 = e19.getRotation();
      this.text_ = e19.getText() || ``, this.textOffsetX_ = c7 === void 0 ? 0 : c7, this.textOffsetY_ = l7 === void 0 ? 0 : l7, this.textRotateWithView_ = u7 !== void 0 && u7, this.textKeepUpright_ = d7 === void 0 || d7, this.textRotation_ = f7 === void 0 ? 0 : f7, this.strokeKey_ = i7 ? (typeof i7.strokeStyle == `string` ? i7.strokeStyle : T(i7.strokeStyle)) + i7.lineCap + i7.lineDashOffset + `|` + i7.lineWidth + i7.lineJoin + i7.miterLimit + `[` + i7.lineDash.join() + `]` : ``, this.textKey_ = n7.font + n7.scale + (n7.textAlign || `?`) + (n7.repeat || `?`) + (n7.justify || `?`) + (n7.textBaseline || `?`), this.fillKey_ = r7 && r7.fillStyle ? typeof r7.fillStyle == `string` ? r7.fillStyle : `|` + T(r7.fillStyle) : ``;
    }
    this.declutterMode_ = e19 ? e19.getDeclutterMode() : void 0, this.declutterImageWithText_ = t7;
  }
} }, o_ = class {
  constructor(e19, t7, n7, r7) {
    this.tolerance_ = e19, this.maxExtent_ = t7, this.pixelRatio_ = r7, this.resolution_ = n7, this.buildersByZIndex_ = {};
  }
  finish() {
    let e19 = {};
    for (let t7 in this.buildersByZIndex_) {
      e19[t7] = e19[t7] || {};
      let n7 = this.buildersByZIndex_[t7];
      for (let r7 in n7) {
        let i7 = n7[r7].finish();
        e19[t7][r7] = i7;
      }
    }
    return e19;
  }
  getBuilder(e19, t7) {
    let n7 = e19 === void 0 ? `0` : e19.toString(), r7 = this.buildersByZIndex_[n7];
    r7 === void 0 && (r7 = {}, this.buildersByZIndex_[n7] = r7);
    let i7 = r7[t7];
    return i7 === void 0 && (i7 = new a_[t7](this.tolerance_, this.maxExtent_, this.resolution_, this.pixelRatio_), r7[t7] = i7), i7;
  }
}, s_, c_ = RegExp(`[\u0591-\u08FF\uFB1D-\uFDFF\uFE70-\uFEFC\u0800-\u0FFF\uE800-\uEFFF]`);
function l_(e19, t7, n7, r7, i7, a7, o7, s7, c7, l7, u7, d7, f7 = true) {
  let p7 = e19[t7], m7 = e19[t7 + 1], h7 = 0, g7 = 0, _5 = 0, v2 = 0;
  function y2() {
    h7 = p7, g7 = m7, t7 += r7, p7 = e19[t7], m7 = e19[t7 + 1], v2 += _5, _5 = Math.sqrt((p7 - h7) * (p7 - h7) + (m7 - g7) * (m7 - g7));
  }
  do
    y2();
  while (t7 < n7 - r7 && v2 + _5 < a7);
  let b2 = _5 === 0 ? 0 : (a7 - v2) / _5, x2 = dn(h7, p7, b2), S2 = dn(g7, m7, b2), C2 = t7 - r7, w2 = v2, T2 = a7 + s7 * c7(l7, i7, u7);
  for (; t7 < n7 - r7 && v2 + _5 < T2; ) y2();
  b2 = _5 === 0 ? 0 : (T2 - v2) / _5;
  let E2 = dn(h7, p7, b2), D2 = dn(g7, m7, b2), O2 = false;
  if (f7) {
    if (d7) {
      let e20 = [x2, S2, E2, D2];
      as(e20, 0, 4, 2, d7, e20, e20), O2 = e20[0] > e20[2];
    } else O2 = x2 > E2;
  }
  let k2 = Math.PI, A2 = [], j2 = C2 + r7 === t7, M2;
  if (t7 = C2, _5 = 0, v2 = w2, p7 = e19[t7], m7 = e19[t7 + 1], j2) return y2(), M2 = Math.atan2(m7 - g7, p7 - h7), O2 && (M2 += M2 > 0 ? -k2 : k2), A2[0] = [(E2 + x2) / 2, (D2 + S2) / 2, (T2 - a7) / 2, M2, i7], A2;
  i7 = i7.replace(/\n/g, ` `);
  let ee2 = Array.from((s_ || (s_ = new Intl.Segmenter(void 0, { granularity: `grapheme` }))).segment(i7), (e20) => e20.segment), te2 = O2 !== c_.test(i7);
  for (let e20 = 0, i9 = ee2.length; e20 < i9; ) {
    y2();
    let d9 = Math.atan2(m7 - g7, p7 - h7);
    if (O2 && (d9 += d9 > 0 ? -k2 : k2), M2 !== void 0) {
      let e21 = d9 - M2;
      if (e21 += e21 > k2 ? -2 * k2 : e21 < -k2 ? 2 * k2 : 0, Math.abs(e21) > o7) return null;
    }
    M2 = d9;
    let f9 = e20, x3 = 0;
    for (; e20 < i9; ++e20) {
      let o9 = s7 * c7(l7, ee2[te2 ? i9 - e20 - 1 : e20], u7);
      if (t7 + r7 < n7 && v2 + _5 < a7 + x3 + o9 / 2) break;
      x3 += o9;
    }
    if (e20 === f9) continue;
    let S3 = (te2 ? ee2.slice(i9 - e20, i9 - f9) : ee2.slice(f9, e20)).join(``);
    b2 = _5 === 0 ? 0 : (a7 + x3 / 2 - v2) / _5;
    let C3 = dn(h7, p7, b2), w3 = dn(g7, m7, b2);
    A2.push([C3, w3, x3 / 2, d9, S3]), a7 += x3;
  }
  return A2;
}
var u_ = class {
  constructor() {
    this.instructions_ = [], this.zIndex = 0, this.offset_ = 0, this.pendingMethod_, this.context_ = new Proxy(ml(), { get: (e19, t7) => {
      if (typeof e19[t7] == `function`) return this.pendingMethod_ = t7, this.pushMethodArgs_;
    }, set: (e19, t7, n7) => (this.push_(t7, n7), true) });
  }
  push_(...e19) {
    let t7 = this.instructions_, n7 = this.zIndex + this.offset_;
    t7[n7] || (t7[n7] = []), t7[n7].push(...e19);
  }
  pushMethodArgs_ = (...e19) => {
    this.push_(this.pendingMethod_, e19);
  };
  pushFunction(e19) {
    this.push_(e19);
  }
  getContext() {
    return this.context_;
  }
  draw(e19) {
    this.instructions_.forEach((t7) => {
      for (let n7 = 0, r7 = t7.length; n7 < r7; ++n7) {
        let r9 = t7[n7];
        if (typeof r9 == `function`) {
          r9(e19);
          continue;
        }
        let i7 = t7[++n7];
        typeof e19[r9] == `function` ? e19[r9](...i7) : e19[r9] = typeof i7 == `function` ? i7(e19) : i7;
      }
    });
  }
  clear() {
    this.instructions_.length = 0, this.zIndex = 0, this.offset_ = 0;
  }
  offset() {
    this.offset_ = this.instructions_.length, this.zIndex = 0;
  }
}, d_ = me(), f_ = [], p_ = [], m_ = [], h_ = [];
function g_(e19) {
  return e19[3].declutterBox;
}
function __(e19, t7) {
  return t7 === `start` ? t7 = c_.test(e19) ? `right` : `left` : t7 === `end` && (t7 = c_.test(e19) ? `left` : `right`), i_[t7];
}
function e1(e19, t7, n7) {
  return n7 > 0 && e19.push(`
`, ``), e19.push(t7, ``), e19;
}
function t1(e19, t7, n7) {
  return n7 % 2 == 0 && (e19 += t7), e19;
}
var n1 = class {
  constructor(e19, t7, n7, r7, i7) {
    this.overlaps = n7, this.pixelRatio = t7, this.resolution = e19, this.alignAndScaleFill_, this.instructions = r7.instructions, this.coordinates = r7.coordinates, this.coordinateCache_ = {}, this.renderedTransform_ = _o(), this.hitDetectionInstructions = r7.hitDetectionInstructions, this.pixelCoordinates_ = null, this.viewRotation_ = 0, this.fillStates = r7.fillStates || {}, this.strokeStates = r7.strokeStates || {}, this.textStates = r7.textStates || {}, this.widths_ = {}, this.labels_ = {}, this.zIndexContext_ = i7 ? new u_() : null;
  }
  getZIndexContext() {
    return this.zIndexContext_;
  }
  createLabel(e19, t7, n7, r7) {
    let i7 = e19 + t7 + n7 + r7;
    if (this.labels_[i7]) return this.labels_[i7];
    let a7 = r7 ? this.strokeStates[r7] : null, o7 = n7 ? this.fillStates[n7] : null, s7 = this.textStates[t7], c7 = this.pixelRatio, l7 = [s7.scale[0] * c7, s7.scale[1] * c7], u7 = s7.justify ? i_[s7.justify] : __(Array.isArray(e19) ? e19[0] : e19, s7.textAlign || `center`), d7 = r7 && a7.lineWidth ? a7.lineWidth : 0, f7 = Array.isArray(e19) ? e19 : String(e19).split(`
`).reduce(e1, []), { width: p7, height: m7, widths: h7, heights: g7, lineWidths: _5 } = (function(e20, t9) {
      let n9 = [], r9 = [], i9 = [], a9 = 0, o9 = 0, s9 = 0, c9 = 0;
      for (let l9 = 0, u9 = t9.length; l9 <= u9; l9 += 2) {
        let d9 = t9[l9];
        if (d9 === `
` || l9 === u9) {
          a9 = Math.max(a9, o9), i9.push(o9), o9 = 0, s9 += c9, c9 = 0;
          continue;
        }
        let f9 = t9[l9 + 1] || e20.font, p9 = lp(f9, d9);
        n9.push(p9), o9 += p9;
        let m9 = sp(f9);
        r9.push(m9), c9 = Math.max(c9, m9);
      }
      return { width: a9, height: s9, widths: n9, heights: r9, lineWidths: i9 };
    })(s7, f7), v2 = p7 + d7, y2 = [], b2 = (v2 + 2) * l7[0], x2 = (m7 + d7) * l7[1], S2 = { width: b2 < 0 ? Math.floor(b2) : Math.ceil(b2), height: x2 < 0 ? Math.floor(x2) : Math.ceil(x2), contextInstructions: y2 };
    (l7[0] != 1 || l7[1] != 1) && y2.push(`scale`, l7), r7 && a7 && (y2.push(`strokeStyle`, a7.strokeStyle), y2.push(`lineWidth`, d7), y2.push(`lineCap`, a7.lineCap), y2.push(`lineJoin`, a7.lineJoin), y2.push(`miterLimit`, a7.miterLimit), y2.push(`setLineDash`, [a7.lineDash]), y2.push(`lineDashOffset`, a7.lineDashOffset)), n7 && o7 && y2.push(`fillStyle`, o7.fillStyle), y2.push(`textBaseline`, `middle`), y2.push(`textAlign`, `center`);
    let C2 = 0.5 - u7, w2 = u7 * v2 + C2 * d7, T2 = [], E2 = [], D2 = 0, O2 = 0, k2 = 0, A2 = 0, j2;
    for (let e20 = 0, t9 = f7.length; e20 < t9; e20 += 2) {
      let t10 = f7[e20];
      if (t10 === `
`) {
        O2 += D2, D2 = 0, w2 = u7 * v2 + C2 * d7, ++A2;
        continue;
      }
      let i9 = f7[e20 + 1] || s7.font;
      i9 !== j2 && (r7 && T2.push(`font`, i9), n7 && E2.push(`font`, i9), j2 = i9), D2 = Math.max(D2, g7[k2]);
      let a9 = [t10, w2 + C2 * h7[k2] + u7 * (h7[k2] - _5[A2]), 0.5 * (d7 + D2) + O2];
      w2 += h7[k2], r7 && T2.push(`strokeText`, a9), n7 && E2.push(`fillText`, a9), ++k2;
    }
    return Array.prototype.push.apply(y2, T2), Array.prototype.push.apply(y2, E2), this.labels_[i7] = S2, S2;
  }
  replayTextBackground_(e19, t7, n7, r7, i7, a7, o7) {
    e19.beginPath(), e19.moveTo.apply(e19, t7), e19.lineTo.apply(e19, n7), e19.lineTo.apply(e19, r7), e19.lineTo.apply(e19, i7), e19.lineTo.apply(e19, t7), a7 && (this.alignAndScaleFill_ = a7[2], e19.fillStyle = a7[1], this.fill_(e19)), o7 && (this.setStrokeStyle_(e19, o7), e19.stroke());
  }
  calculateImageOrLabelDimensions_(e19, t7, n7, r7, i7, a7, o7, s7, c7, l7, u7, d7, f7, p7, m7, h7) {
    o7 *= d7[0], s7 *= d7[1];
    let g7 = n7 - o7, _5 = r7 - s7, v2 = i7 + c7 > e19 ? e19 - c7 : i7, y2 = a7 + l7 > t7 ? t7 - l7 : a7, b2 = p7[3] + v2 * d7[0] + p7[1], x2 = p7[0] + y2 * d7[1] + p7[2], S2 = g7 - p7[3], C2 = _5 - p7[0], w2;
    return (m7 || u7 !== 0) && (f_[0] = S2, h_[0] = S2, f_[1] = C2, p_[1] = C2, p_[0] = S2 + b2, m_[0] = p_[0], m_[1] = C2 + x2, h_[1] = m_[1]), u7 === 0 ? he(Math.min(S2, S2 + b2), Math.min(C2, C2 + x2), Math.max(S2, S2 + b2), Math.max(C2, C2 + x2), d_) : (w2 = es(_o(), n7, r7, 1, 1, u7, -n7, -r7), R(w2, f_), R(w2, p_), R(w2, m_), R(w2, h_), he(Math.min(f_[0], p_[0], m_[0], h_[0]), Math.min(f_[1], p_[1], m_[1], h_[1]), Math.max(f_[0], p_[0], m_[0], h_[0]), Math.max(f_[1], p_[1], m_[1], h_[1]), d_)), f7 && (g7 = Math.round(g7), _5 = Math.round(_5)), { drawImageX: g7, drawImageY: _5, drawImageW: v2, drawImageH: y2, originX: c7, originY: l7, declutterBox: { minX: d_[0], minY: d_[1], maxX: d_[2], maxY: d_[3], value: h7 }, canvasTransform: w2, scale: d7 };
  }
  replayImageOrLabelArgs_(e19) {
    return this.replayImageOrLabel_(e19[0], e19[1], e19[2], e19[3], e19[4], e19[5], e19[6]);
  }
  replayImageOrLabel_(e19, t7, n7, r7, i7, a7, o7) {
    let s7 = !!(a7 || o7), c7 = r7.declutterBox, l7 = o7 ? o7[2] * r7.scale[0] / 2 : 0;
    return c7.minX - l7 <= t7[0] && c7.maxX + l7 >= 0 && c7.minY - l7 <= t7[1] && c7.maxY + l7 >= 0 && (s7 && this.replayTextBackground_(e19, f_, p_, m_, h_, a7, o7), (function(e20, t9, n9, r9, i9, a9, o9, s9, c9, l9, u7) {
      e20.save(), n9 !== 1 && (e20.globalAlpha === void 0 ? e20.globalAlpha = function(e21) {
        return e21.globalAlpha *= n9;
      } : e20.globalAlpha *= n9), t9 && e20.transform.apply(e20, t9), r9.contextInstructions ? (e20.translate(c9, l9), e20.scale(u7[0], u7[1]), (function(e21, t10) {
        let n10 = e21.contextInstructions;
        for (let e23 = 0, r10 = n10.length; e23 < r10; e23 += 2) if (Array.isArray(n10[e23 + 1])) t10[n10[e23]].apply(t10, n10[e23 + 1]);
        else {
          let r11 = n10[e23];
          t10[r11] = n10[e23 + 1];
        }
      })(r9, e20)) : u7[0] < 0 || u7[1] < 0 ? (e20.translate(c9, l9), e20.scale(u7[0], u7[1]), e20.drawImage(r9, i9, a9, o9, s9, 0, 0, o9, s9)) : e20.drawImage(r9, i9, a9, o9, s9, c9, l9, o9 * u7[0], s9 * u7[1]), e20.restore();
    })(e19, r7.canvasTransform, i7, n7, r7.originX, r7.originY, r7.drawImageW, r7.drawImageH, r7.drawImageX, r7.drawImageY, r7.scale)), true;
  }
  fill_(e19) {
    let t7 = this.alignAndScaleFill_;
    if (t7) {
      let n7 = R(this.renderedTransform_, [0, 0]), r7 = 512 * this.pixelRatio;
      e19.save(), e19.translate(n7[0] % r7, n7[1] % r7), t7 !== 1 && e19.scale(t7, t7);
    }
    e19.fill(), t7 && e19.restore();
  }
  setStrokeStyle_(e19, t7) {
    e19.strokeStyle = t7[1], t7[1] && (e19.lineWidth = t7[2], e19.lineCap = t7[3], e19.lineJoin = t7[4], e19.miterLimit = t7[5], e19.lineDashOffset = t7[7], e19.setLineDash(t7[6]));
  }
  drawLabelWithPointPlacement_(e19, t7, n7, r7) {
    let i7 = this.textStates[t7], a7 = this.createLabel(e19, t7, r7, n7), o7 = this.strokeStates[n7], s7 = this.pixelRatio, c7 = __(Array.isArray(e19) ? e19[0] : e19, i7.textAlign || `center`), l7 = i_[i7.textBaseline || `middle`], u7 = o7 && o7.lineWidth ? o7.lineWidth : 0;
    return { label: a7, anchorX: c7 * (a7.width / s7 - 2 * i7.scale[0]) + 2 * (0.5 - c7) * u7, anchorY: l7 * a7.height / s7 + 2 * (0.5 - l7) * u7 };
  }
  execute_(e19, t7, n7, r7, i7, a7, o7, s7) {
    let c7 = this.zIndexContext_, l7;
    this.pixelCoordinates_ && S(n7, this.renderedTransform_) ? l7 = this.pixelCoordinates_ : (this.pixelCoordinates_ || (this.pixelCoordinates_ = []), l7 = is(this.coordinates, 0, this.coordinates.length, 2, n7, this.pixelCoordinates_), (function(e20, t9) {
      return e20[0] = t9[0], e20[1] = t9[1], e20[2] = t9[2], e20[3] = t9[3], e20[4] = t9[4], e20[5] = t9[5], e20;
    })(this.renderedTransform_, n7));
    let u7 = 0, d7 = r7.length, f7 = 0, p7, m7 = [], h7, g7, _5, v2, y2, b2, x2, C2, w2, T2, E2, D2, O2, k2 = 0, A2 = 0, j2 = this.coordinateCache_, M2 = this.viewRotation_, ee2 = Math.round(Math.atan2(-n7[1], n7[0]) * 1e12) / 1e12, te2 = { context: e19, pixelRatio: this.pixelRatio, resolution: this.resolution, rotation: M2 }, ne2 = this.instructions != r7 || this.overlaps ? 0 : 200, re2, ie2, N2, P2;
    for (; u7 < d7; ) {
      let n9 = r7[u7];
      switch (n9[0]) {
        case H.BEGIN_GEOMETRY:
          re2 = n9[1], P2 = n9[3], re2.getGeometry() ? o7 !== void 0 && !en(o7, P2.getExtent()) ? u7 = n9[2] + 1 : ++u7 : u7 = n9[2], c7 && (c7.zIndex = n9[4]);
          break;
        case H.BEGIN_PATH:
          k2 > ne2 && (this.fill_(e19), k2 = 0), A2 > ne2 && (e19.stroke(), A2 = 0), !k2 && !A2 && (e19.beginPath(), b2 = y2 = NaN), ++u7;
          break;
        case H.CIRCLE:
          f7 = n9[1], _5 = n9[2] ?? 0;
          let r9 = l7[f7], d9 = l7[f7 + 1], S2 = l7[f7 + 2] - _5, ae2 = l7[f7 + 3] - _5, F2 = S2 - r9, oe2 = ae2 - d9, se2 = Math.sqrt(F2 * F2 + oe2 * oe2);
          e19.moveTo(r9 + se2, d9), e19.arc(r9, d9, se2, 0, 2 * Math.PI, true), ++u7;
          break;
        case H.CLOSE_PATH:
          e19.closePath(), ++u7;
          break;
        case H.CUSTOM:
          f7 = n9[1], p7 = n9[2];
          let ce2 = n9[3], le2 = n9[4], ue2 = n9[5];
          te2.geometry = ce2, te2.feature = re2, u7 in j2 || (j2[u7] = []);
          let de2 = j2[u7];
          ue2 ? ue2(l7, f7, p7, 2, de2) : (de2[0] = l7[f7], de2[1] = l7[f7 + 1], de2.length = 2), c7 && (c7.zIndex = n9[6]), le2(de2, te2), ++u7;
          break;
        case H.DRAW_IMAGE:
          f7 = n9[1], p7 = n9[2], w2 = n9[3], h7 = n9[4], g7 = n9[5];
          let fe2 = n9[6], pe2 = n9[7], me2 = n9[8], he2 = n9[9], ge2 = n9[10], _e2 = n9[11], et2 = n9[12], tt2 = n9[13];
          v2 = n9[14] || `declutter`;
          let nt2 = n9[15], rt2, it2, at2, ot2;
          if (!w2 && n9.length >= 20) {
            T2 = n9[19], E2 = n9[20], D2 = n9[21], O2 = n9[22];
            let e20 = this.drawLabelWithPointPlacement_(T2, E2, D2, O2);
            w2 = e20.label, n9[3] = w2;
            let t9 = n9[23];
            h7 = (e20.anchorX - t9) * this.pixelRatio, n9[4] = h7;
            let r10 = n9[24];
            g7 = (e20.anchorY - r10) * this.pixelRatio, n9[5] = g7, fe2 = w2.height, n9[6] = fe2, tt2 = w2.width, n9[13] = tt2;
          }
          n9.length > 25 && (rt2 = n9[25]), n9.length > 17 ? (it2 = n9[16], at2 = n9[17], ot2 = n9[18]) : (it2 = _f, at2 = null, ot2 = null), ge2 && ee2 ? _e2 += M2 : !ge2 && !ee2 && (_e2 -= M2);
          let st2 = 0;
          for (; f7 < p7; f7 += 2) {
            if (rt2 && rt2[st2++] < tt2 / this.pixelRatio) continue;
            let n10 = this.calculateImageOrLabelDimensions_(w2.width, w2.height, l7[f7], l7[f7 + 1], tt2, fe2, h7, g7, me2, he2, _e2, et2, i7, it2, !!at2 || !!ot2, re2), r10 = [e19, t7, w2, n10, pe2, at2, ot2];
            if (s7) {
              let e20, t9, i9, a9, o9;
              if (nt2) {
                let n11 = p7 - f7;
                if (!nt2[n11]) {
                  nt2[n11] = { args: r10, declutterMode: v2 };
                  continue;
                }
                let a10 = nt2[n11];
                e20 = a10.args, t9 = a10.declutterMode, delete nt2[n11], i9 = g_(e20);
              }
              if (e20 && (t9 !== `declutter` || !s7.collides(i9)) && (a9 = true), v2 === `declutter` && s7.collides(n10.declutterBox) || (o9 = true), t9 === `declutter` && v2 === `declutter`) {
                let e21 = a9 && o9;
                a9 = e21, o9 = e21;
              }
              a9 && (t9 !== `none` && s7.insert(i9), this.replayImageOrLabelArgs_(e20)), o9 && (v2 !== `none` && s7.insert(n10.declutterBox), this.replayImageOrLabelArgs_(r10));
            } else this.replayImageOrLabelArgs_(r10);
          }
          ++u7;
          break;
        case H.DRAW_CHARS:
          let ct2 = n9[1], lt2 = n9[2], ut2 = n9[3], dt2 = n9[4];
          O2 = n9[5];
          let ft2 = n9[6], pt2 = n9[7], mt2 = n9[8];
          D2 = n9[9];
          let ht2 = n9[10];
          T2 = n9[11], Array.isArray(T2) && (T2 = T2.reduce(t1, ``)), E2 = n9[12];
          let gt2 = [n9[13], n9[13]];
          v2 = n9[14] || `declutter`;
          let _t2 = n9[15], I2 = n9[16], tn2 = this.textStates[E2], nn2 = tn2.font, rn2 = [tn2.scale[0] * pt2, tn2.scale[1] * pt2], an2;
          nn2 in this.widths_ ? an2 = this.widths_[nn2] : (an2 = {}, this.widths_[nn2] = an2);
          let L2 = iu(l7, ct2, lt2, 2), on2 = Math.abs(rn2[0]) * up(nn2, T2, an2);
          if (dt2 || on2 <= L2) {
            let n10 = this.textStates[E2].textAlign, r10 = (L2 - on2) * __(T2, n10), i9 = l_(l7, ct2, lt2, 2, T2, r10, ft2, Math.abs(rn2[0]), up, nn2, an2, ee2 ? 0 : this.viewRotation_, _t2);
            e: if (i9) {
              let n11 = [], r11, a9, o9, c9, l9;
              if (D2) for (r11 = 0, a9 = i9.length; r11 < a9; ++r11) {
                l9 = i9[r11], o9 = l9[4], c9 = this.createLabel(o9, E2, ``, D2), h7 = l9[2] + (rn2[0] < 0 ? -ht2 : ht2) - I2, g7 = ut2 * c9.height + (0.5 - ut2) * 2 * ht2 * rn2[1] / rn2[0] - mt2;
                let a10 = this.calculateImageOrLabelDimensions_(c9.width, c9.height, l9[0], l9[1], c9.width, c9.height, h7, g7, 0, 0, l9[3], gt2, false, _f, false, re2);
                if (s7 && v2 === `declutter` && s7.collides(a10.declutterBox)) break e;
                n11.push([e19, t7, c9, a10, 1, null, null]);
              }
              if (O2) for (r11 = 0, a9 = i9.length; r11 < a9; ++r11) {
                l9 = i9[r11], o9 = l9[4], c9 = this.createLabel(o9, E2, O2, ``), h7 = l9[2] - I2, g7 = ut2 * c9.height - mt2;
                let a10 = this.calculateImageOrLabelDimensions_(c9.width, c9.height, l9[0], l9[1], c9.width, c9.height, h7, g7, 0, 0, l9[3], gt2, false, _f, false, re2);
                if (s7 && v2 === `declutter` && s7.collides(a10.declutterBox)) break e;
                n11.push([e19, t7, c9, a10, 1, null, null]);
              }
              s7 && v2 !== `none` && s7.load(n11.map(g_));
              for (let e20 = 0, t9 = n11.length; e20 < t9; ++e20) this.replayImageOrLabelArgs_(n11[e20]);
            }
          }
          ++u7;
          break;
        case H.END_GEOMETRY:
          if (a7 !== void 0) {
            re2 = n9[1];
            let e20 = a7(re2, P2, v2);
            if (e20) return e20;
          }
          ++u7;
          break;
        case H.FILL:
          ne2 ? k2++ : this.fill_(e19), ++u7;
          break;
        case H.MOVE_TO_LINE_TO:
          f7 = n9[1], p7 = n9[2], _5 = n9[3];
          let sn2, cn2, ln2;
          if (_5) {
            let e20 = (n9[4] ?? false) || Math.abs(l7[f7] - l7[p7 - 2]) < 1e-6 && Math.abs(l7[f7 + 1] - l7[p7 - 1]) < 1e-6;
            md(l7, f7, p7, 2, _5, e20, m7), gd(m7, 2, e20), sn2 = m7, cn2 = 0, ln2 = sn2.length;
          } else sn2 = l7, cn2 = f7, ln2 = p7;
          ie2 = sn2[cn2], N2 = sn2[cn2 + 1], e19.moveTo(ie2, N2), y2 = ie2 + 0.5 | 0, b2 = N2 + 0.5 | 0;
          for (let t9 = cn2 + 2; t9 < ln2; t9 += 2) ie2 = sn2[t9], N2 = sn2[t9 + 1], x2 = ie2 + 0.5 | 0, C2 = N2 + 0.5 | 0, (t9 == ln2 - 2 || x2 !== y2 || C2 !== b2) && (e19.lineTo(ie2, N2), y2 = x2, b2 = C2);
          ++u7;
          break;
        case H.SET_FILL_STYLE:
          this.alignAndScaleFill_ = n9[2], k2 ? (this.fill_(e19), k2 = 0, A2 && (A2 = (e19.stroke(), 0))) : A2 && n9[1] && (e19.stroke(), A2 = 0), e19.fillStyle = n9[1], ++u7;
          break;
        case H.SET_STROKE_STYLE:
          k2 && n9[1] && (this.fill_(e19), k2 = 0), A2 && (A2 = (e19.stroke(), 0)), this.setStrokeStyle_(e19, n9), ++u7;
          break;
        case H.STROKE:
          ne2 ? A2++ : e19.stroke(), ++u7;
          break;
        default:
          ++u7;
      }
    }
    k2 && this.fill_(e19), A2 && e19.stroke();
  }
  execute(e19, t7, n7, r7, i7, a7) {
    this.viewRotation_ = r7, this.execute_(e19, t7, n7, this.instructions, i7, void 0, void 0, a7);
  }
  executeHitDetection(e19, t7, n7, r7, i7) {
    return this.viewRotation_ = n7, this.execute_(e19, [e19.canvas.width, e19.canvas.height], t7, this.hitDetectionInstructions, true, r7, i7);
  }
}, r1 = [`Polygon`, `Circle`, `LineString`, `Image`, `Text`, `Default`], i1 = [`Image`, `Text`], a1 = r1.filter((e19) => !i1.includes(e19)), o1 = false, s1 = false, c1 = class {
  constructor(e19, t7, n7, r7, i7, a7, o7) {
    this.maxExtent_ = e19, this.overlaps_ = r7, this.pixelRatio_ = n7, this.resolution_ = t7, this.renderBuffer_ = a7, this.executorsByZIndex_ = {}, this.hitDetectionContext_ = null, this.hitDetectionTransform_ = _o(), this.renderedContext_ = null, this.deferredZIndexContexts_ = {}, this.createExecutors_(i7, !!o7);
  }
  clip(e19, t7) {
    let n7 = this.getClipCoords(t7);
    e19.beginPath(), e19.moveTo(n7[0], n7[1]), e19.lineTo(n7[2], n7[3]), e19.lineTo(n7[4], n7[5]), e19.lineTo(n7[6], n7[7]), e19.clip();
  }
  createExecutors_(e19, t7) {
    for (let n7 in e19) {
      let r7 = this.executorsByZIndex_[n7];
      r7 === void 0 && (r7 = {}, this.executorsByZIndex_[n7] = r7);
      let i7 = e19[n7];
      for (let e20 in i7) {
        let n9 = i7[e20];
        r7[e20] = new n1(this.resolution_, this.pixelRatio_, this.overlaps_, n9, t7);
      }
    }
  }
  hasExecutors(e19) {
    for (let t7 in this.executorsByZIndex_) {
      let n7 = this.executorsByZIndex_[t7];
      for (let t9 = 0, r7 = e19.length; t9 < r7; ++t9) if (e19[t9] in n7) return true;
    }
    return false;
  }
  forEachFeatureAtCoordinate(e19, t7, n7, r7, i7, a7) {
    s1 === false && (function() {
      let e20 = 0, t9 = (t10) => {
        let n9 = V(1, 1, null, { willReadFrequently: t10 }), r9 = 0, i9 = performance.now();
        for (; performance.now() - i9 < 50; ++r9) n9.fillStyle = `rgba(255,0,${r9 % 256},1)`, n9.fillRect(0, 0, 1, 1), n9.getImageData(0, 0, 1, 1);
        return e20 = r9 > e20 ? r9 : e20, r9;
      };
      o1 = { [t9(true)]: true, [t9(false)]: false, [t9(void 0)]: void 0 }[e20], s1 = true;
    })(), r7 = Math.round(r7);
    let o7 = r7 * 2 + 1, s7 = es(this.hitDetectionTransform_, r7 + 0.5, r7 + 0.5, 1 / t7, -1 / t7, -n7, -e19[0], -e19[1]), c7 = !this.hitDetectionContext_;
    c7 && (this.hitDetectionContext_ = V(o7, o7, null, { willReadFrequently: o1 }));
    let l7 = this.hitDetectionContext_, u7;
    l7.canvas.width !== o7 || l7.canvas.height !== o7 ? (l7.canvas.width = o7, l7.canvas.height = o7) : c7 || l7.clearRect(0, 0, o7, o7), this.renderBuffer_ !== void 0 && (u7 = me(), rt(u7, e19), se(u7, t7 * (this.renderBuffer_ + r7), u7));
    let d7 = (function(e20) {
      if (l1[e20] !== void 0) return l1[e20];
      let t9 = e20 * 2 + 1, n9 = e20 * e20, r9 = Array(n9 + 1);
      for (let i10 = 0; i10 <= e20; ++i10) for (let a9 = 0; a9 <= e20; ++a9) {
        let o9 = i10 * i10 + a9 * a9;
        if (o9 > n9) break;
        let s9 = r9[o9];
        s9 || (s9 = [], r9[o9] = s9), s9.push(((e20 + i10) * t9 + (e20 + a9)) * 4 + 3), i10 > 0 && s9.push(((e20 - i10) * t9 + (e20 + a9)) * 4 + 3), a9 > 0 && (s9.push(((e20 + i10) * t9 + (e20 - a9)) * 4 + 3), i10 > 0 && s9.push(((e20 - i10) * t9 + (e20 - a9)) * 4 + 3));
      }
      let i9 = [];
      for (let e21 = 0, t10 = r9.length; e21 < t10; ++e21) r9[e21] && i9.push(...r9[e21]);
      return l1[e20] = i9, i9;
    })(r7), f7, p7 = l7;
    function m7(e20, t9, n9) {
      let s9 = p7.getImageData(0, 0, o7, o7).data;
      for (let c9 = 0, l9 = d7.length; c9 < l9; c9++) if (s9[d7[c9]] > 0) {
        if (!a7 || n9 === `none` || f7 !== `Image` && f7 !== `Text` || a7.includes(e20)) {
          let n10 = (d7[c9] - 3) / 4, a9 = r7 - n10 % o7, s10 = r7 - (n10 / o7 | 0), l10 = i7(e20, t9, a9 * a9 + s10 * s10);
          if (l10) return l10;
        }
        p7.clearRect(0, 0, o7, o7);
        break;
      }
    }
    let h7 = Object.keys(this.executorsByZIndex_).map(Number), g7, v2, y2, b2, x2;
    for (h7.sort(_), g7 = h7.length - 1; g7 >= 0; --g7) {
      let e20 = h7[g7].toString();
      for (y2 = this.executorsByZIndex_[e20], v2 = r1.length - 1; v2 >= 0; --v2) if (f7 = r1[v2], (b2 = y2[f7]) !== void 0 && (x2 = b2.executeHitDetection(l7, s7, n7, m7, u7))) return x2;
    }
  }
  getClipCoords(e19) {
    let t7 = this.maxExtent_;
    if (!t7) return null;
    let n7 = t7[0], r7 = t7[1], i7 = t7[2], a7 = t7[3], o7 = [n7, r7, n7, a7, i7, a7, i7, r7];
    return is(o7, 0, 8, 2, e19, o7), o7;
  }
  isEmpty() {
    return d(this.executorsByZIndex_);
  }
  execute(e19, t7, n7, r7, i7, a7, o7) {
    let s7 = Object.keys(this.executorsByZIndex_).map(Number);
    s7.sort(o7 ? v : _), a7 || (a7 = r1);
    let c7 = r1.length;
    for (let l7 = 0, u7 = s7.length; l7 < u7; ++l7) {
      let u9 = s7[l7].toString(), d7 = this.executorsByZIndex_[u9];
      for (let u10 = 0, f7 = a7.length; u10 < f7; ++u10) {
        let f9 = a7[u10], p7 = d7[f9];
        if (p7 !== void 0) {
          let a9 = o7 === null ? void 0 : p7.getZIndexContext(), u11 = a9 ? a9.getContext() : e19, d9 = this.maxExtent_ && f9 !== `Image` && f9 !== `Text`;
          if (d9 && (u11.save(), this.clip(u11, n7)), !a9 || f9 === `Text` || f9 === `Image` ? p7.execute(u11, t7, n7, r7, i7, o7) : a9.pushFunction((e20) => p7.execute(e20, t7, n7, r7, i7, o7)), d9 && u11.restore(), a9) {
            a9.offset();
            let e20 = s7[l7] * c7 + r1.indexOf(f9);
            this.deferredZIndexContexts_[e20] || (this.deferredZIndexContexts_[e20] = []), this.deferredZIndexContexts_[e20].push(a9);
          }
        }
      }
    }
    this.renderedContext_ = e19;
  }
  getDeferredZIndexContexts() {
    return this.deferredZIndexContexts_;
  }
  getRenderedContext() {
    return this.renderedContext_;
  }
  renderDeferred() {
    let e19 = this.deferredZIndexContexts_, t7 = Object.keys(e19).map(Number).sort(_);
    for (let n7 = 0, r7 = t7.length; n7 < r7; ++n7) e19[t7[n7]].forEach((e20) => {
      e20.draw(this.renderedContext_), e20.clear();
    }), e19[t7[n7]].length = 0;
  }
}, l1 = {};
function u1(e19, t7, n7, r7) {
  return n7 !== void 0 && r7 !== void 0 ? [n7 / e19, r7 / t7] : n7 === void 0 ? r7 === void 0 ? 1 : r7 / t7 : n7 / e19;
}
var d1 = class e14 extends _h {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = e19.opacity === void 0 ? 1 : e19.opacity, n7 = e19.rotation === void 0 ? 0 : e19.rotation, r7 = e19.scale === void 0 ? 1 : e19.scale, i7 = e19.rotateWithView !== void 0 && e19.rotateWithView;
    super({ opacity: t7, rotation: n7, scale: r7, displacement: e19.displacement === void 0 ? [0, 0] : e19.displacement, rotateWithView: i7, declutterMode: e19.declutterMode }), this.anchor_ = e19.anchor === void 0 ? [0.5, 0.5] : e19.anchor, this.normalizedAnchor_ = null, this.anchorOrigin_ = e19.anchorOrigin === void 0 ? `top-left` : e19.anchorOrigin, this.anchorXUnits_ = e19.anchorXUnits === void 0 ? `fraction` : e19.anchorXUnits, this.anchorYUnits_ = e19.anchorYUnits === void 0 ? `fraction` : e19.anchorYUnits, this.crossOrigin_ = e19.crossOrigin === void 0 ? null : e19.crossOrigin, this.referrerPolicy_ = e19.referrerPolicy;
    let a7 = e19.img === void 0 ? null : e19.img, o7 = e19.src, s7;
    if (P(!(o7 !== void 0 && a7), "`image` and `src` cannot be provided at the same time"), (o7 === void 0 || o7.length === 0) && a7 && (o7 = a7.src || T(a7)), P(o7 !== void 0 && o7.length > 0, "A defined and non-empty `src` or `image` must be provided"), P(e19.width === void 0 && e19.height === void 0 || e19.scale === void 0, "`width` or `height` cannot be provided together with `scale`"), e19.src === void 0 ? a7 !== void 0 && (s7 = `complete` in a7 ? a7.complete ? a7.src ? z.LOADED : z.IDLE : z.LOADING : z.LOADED) : s7 = z.IDLE, this.color_ = e19.color === void 0 ? null : od(e19.color), this.iconImage_ = fd(a7, o7, { crossOrigin: this.crossOrigin_, referrerPolicy: this.referrerPolicy_ }, s7, this.color_), this.offset_ = e19.offset === void 0 ? [0, 0] : e19.offset, this.offsetOrigin_ = e19.offsetOrigin === void 0 ? `top-left` : e19.offsetOrigin, this.origin_ = null, this.size_ = e19.size === void 0 ? null : e19.size, this.initialOptions_, e19.width !== void 0 || e19.height !== void 0) {
      let t9, n9;
      if (e19.size) [t9, n9] = e19.size;
      else {
        let r9 = this.getImage(1);
        if (r9.width && r9.height) t9 = r9.width, n9 = r9.height;
        else if (r9 instanceof HTMLImageElement) {
          this.initialOptions_ = e19;
          let t10 = () => {
            if (this.unlistenImageChange(t10), !this.initialOptions_) return;
            let n10 = this.iconImage_.getSize();
            n10 && this.setScale(u1(n10[0], n10[1], e19.width, e19.height));
          };
          this.listenImageChange(t10);
          return;
        }
      }
      t9 !== void 0 && this.setScale(u1(t9, n9, e19.width, e19.height));
    }
  }
  clone() {
    let t7, n7, r7;
    return this.initialOptions_ ? (n7 = this.initialOptions_.width, r7 = this.initialOptions_.height) : (t7 = this.getScale(), t7 = Array.isArray(t7) ? t7.slice() : t7), new e14({ anchor: this.anchor_.slice(), anchorOrigin: this.anchorOrigin_, anchorXUnits: this.anchorXUnits_, anchorYUnits: this.anchorYUnits_, color: this.color_ && this.color_.slice ? this.color_.slice() : this.color_ || void 0, crossOrigin: this.crossOrigin_, referrerPolicy: this.referrerPolicy_, offset: this.offset_.slice(), offsetOrigin: this.offsetOrigin_, opacity: this.getOpacity(), rotateWithView: this.getRotateWithView(), rotation: this.getRotation(), scale: t7, width: n7, height: r7, size: this.size_ === null ? void 0 : this.size_.slice(), src: this.getSrc(), displacement: this.getDisplacement().slice(), declutterMode: this.getDeclutterMode() });
  }
  getAnchor() {
    let e19 = this.normalizedAnchor_;
    if (!e19) {
      e19 = this.anchor_;
      let t9 = this.getSize();
      if (this.anchorXUnits_ == `fraction` || this.anchorYUnits_ == `fraction`) {
        if (!t9) return null;
        e19 = this.anchor_.slice(), this.anchorXUnits_ == `fraction` && (e19[0] *= t9[0]), this.anchorYUnits_ == `fraction` && (e19[1] *= t9[1]);
      }
      if (this.anchorOrigin_ != `top-left`) {
        if (!t9) return null;
        e19 === this.anchor_ && (e19 = this.anchor_.slice()), (this.anchorOrigin_ == `top-right` || this.anchorOrigin_ == `bottom-right`) && (e19[0] = -e19[0] + t9[0]), (this.anchorOrigin_ == `bottom-left` || this.anchorOrigin_ == `bottom-right`) && (e19[1] = -e19[1] + t9[1]);
      }
      this.normalizedAnchor_ = e19;
    }
    let t7 = this.getDisplacement(), n7 = this.getScaleArray();
    return [e19[0] - t7[0] / n7[0], e19[1] + t7[1] / n7[1]];
  }
  setAnchor(e19) {
    this.anchor_ = e19, this.normalizedAnchor_ = null;
  }
  getColor() {
    return this.color_;
  }
  setColor(e19) {
    let t7 = e19 ? od(e19) : null;
    if (this.color_ === t7 || this.color_ && t7 && this.color_.length === t7.length && this.color_.every((e20, n9) => e20 === t7[n9])) return;
    this.color_ = t7;
    let n7 = this.getSrc(), r7 = n7 === void 0 ? this.getHitDetectionImage() : null, i7 = n7 === void 0 ? this.iconImage_.getImageState() : z.IDLE;
    this.iconImage_ = fd(r7, n7, { crossOrigin: this.crossOrigin_, referrerPolicy: this.referrerPolicy_ }, i7, this.color_);
  }
  getImage(e19) {
    return this.iconImage_.getImage(e19);
  }
  getPixelRatio(e19) {
    return this.iconImage_.getPixelRatio(e19);
  }
  getImageSize() {
    return this.iconImage_.getSize();
  }
  getImageState() {
    return this.iconImage_.getImageState();
  }
  getHitDetectionImage() {
    return this.iconImage_.getHitDetectionImage();
  }
  getOrigin() {
    if (this.origin_) return this.origin_;
    let e19 = this.offset_;
    if (this.offsetOrigin_ != `top-left`) {
      let t7 = this.getSize(), n7 = this.iconImage_.getSize();
      if (!t7 || !n7) return null;
      e19 = e19.slice(), (this.offsetOrigin_ == `top-right` || this.offsetOrigin_ == `bottom-right`) && (e19[0] = n7[0] - t7[0] - e19[0]), (this.offsetOrigin_ == `bottom-left` || this.offsetOrigin_ == `bottom-right`) && (e19[1] = n7[1] - t7[1] - e19[1]);
    }
    return this.origin_ = e19, this.origin_;
  }
  getSrc() {
    return this.iconImage_.getSrc();
  }
  setSrc(e19) {
    this.iconImage_ = fd(null, e19, { crossOrigin: this.crossOrigin_, referrerPolicy: this.referrerPolicy_ }, z.IDLE, this.color_);
  }
  getSize() {
    return this.size_ ? this.size_ : this.iconImage_.getSize();
  }
  getWidth() {
    let e19 = this.getScaleArray();
    if (this.size_) return this.size_[0] * e19[0];
    if (this.iconImage_.getImageState() == z.LOADED) {
      let t7 = this.iconImage_.getSize();
      if (t7) return t7[0] * e19[0];
    }
  }
  getHeight() {
    let e19 = this.getScaleArray();
    if (this.size_) return this.size_[1] * e19[1];
    if (this.iconImage_.getImageState() == z.LOADED) {
      let t7 = this.iconImage_.getSize();
      if (t7) return t7[1] * e19[1];
    }
  }
  setScale(e19) {
    delete this.initialOptions_, super.setScale(e19);
  }
  listenImageChange(e19) {
    this.iconImage_.addEventListener(h.CHANGE, e19);
  }
  load() {
    this.iconImage_.load();
  }
  unlistenImageChange(e19) {
    this.iconImage_.removeEventListener(h.CHANGE, e19);
  }
  ready() {
    return this.iconImage_.ready();
  }
}, f1 = 0.5, p1 = class extends j {
  constructor(e19, t7, n7, r7) {
    super(e19), this.inversePixelTransform = t7, this.frameState = n7, this.context = r7 ?? void 0;
  }
}, m1 = 5, h1 = class extends ee {
  constructor(e19) {
    super(), this.ready = true, this.boundHandleImageChange_ = this.handleImageChange_.bind(this), this.layer_ = e19, this.staleKeys_ = [], this.maxStaleKeys = m1, this.renderedSourceKey_;
  }
  getStaleKeys() {
    return this.staleKeys_;
  }
  prependStaleKey(e19) {
    this.staleKeys_.unshift(e19), this.staleKeys_.length > this.maxStaleKeys && (this.staleKeys_.length = this.maxStaleKeys);
  }
  updateStaleKeys(e19) {
    this.renderedSourceKey_ ? this.renderedSourceKey_ !== e19 && (this.prependStaleKey(this.renderedSourceKey_), this.renderedSourceKey_ = e19) : this.renderedSourceKey_ = e19;
  }
  getFeatures(e19) {
    return C();
  }
  getData(e19) {
    return null;
  }
  prepareFrame(e19) {
    return C();
  }
  renderFrame(e19, t7) {
    return C();
  }
  forEachFeatureAtCoordinate(e19, t7, n7, r7, i7) {
  }
  getLayer() {
    return this.layer_;
  }
  handleFontsChanged() {
  }
  handleImageChange_(e19) {
    let t7 = e19.target;
    (t7.getState() === z.LOADED || t7.getState() === z.ERROR) && this.renderIfReadyAndVisible();
  }
  loadImage(e19) {
    let t7 = e19.getState();
    return t7 != z.LOADED && t7 != z.ERROR && e19.addEventListener(h.CHANGE, this.boundHandleImageChange_), t7 == z.IDLE && (e19.load(), t7 = e19.getState()), t7 == z.LOADED;
  }
  renderIfReadyAndVisible() {
    let e19 = this.getLayer();
    e19 && e19.getVisible() && e19.getSourceState() === `ready` && e19.changed();
  }
  renderDeferred(e19) {
  }
  disposeInternal() {
    this.layer_ = void 0, super.disposeInternal();
  }
}, g1 = [], _1 = null, e0 = class extends h1 {
  constructor(e19) {
    super(e19), this.wantRotation = false, this.container = null, this.renderedResolution, this.tempTransform = _o(), this.pixelTransform = _o(), this.inversePixelTransform = _o(), this.context = null, this.deferredContext_ = null, this.containerReused = false, this.frameState = null;
  }
  getImageData(e19, t7, n7) {
    _1 || (_1 = V(1, 1, void 0, { willReadFrequently: true }));
    let r7 = _1, i7;
    if (!r7) return null;
    r7.clearRect(0, 0, 1, 1);
    try {
      r7.drawImage(e19, t7, n7, 1, 1, 0, 0, 1, 1), i7 = r7.getImageData(0, 0, 1, 1).data;
    } catch {
      return _1 = null, null;
    }
    return i7;
  }
  getBackground(e19) {
    let t7 = this.getLayer().getBackground();
    return typeof t7 == `function` && (t7 = t7(e19.viewState.resolution)), t7 || void 0;
  }
  useContainer(e19, t7, n7, r7, i7) {
    if (eu(e19) && this.pixelTransform[1] === 0 && this.pixelTransform[2] === 0 && this.pixelTransform[4] === 0 && this.pixelTransform[5] === 0 && e19.width === r7 && e19.height === i7) {
      let t9 = e19.getContext(`2d`);
      if (t9) {
        this.container = e19, this.context = t9, this.containerReused = true, n7 && (t9.fillStyle = n7, t9.fillRect(0, 0, e19.width, e19.height));
        return;
      }
    }
    let a7 = this.getLayer().getClassName(), o7, s7;
    if (e19 && e19.className === a7 && (!n7 || e19 && e19.style.backgroundColor && S(od(e19.style.backgroundColor), od(n7)))) {
      let t9 = e19.firstElementChild;
      eu(t9) && (s7 = t9.getContext(`2d`));
    }
    if (s7 && (function(e20, t9) {
      let n9 = rs(e20), r9 = rs(t9);
      for (let e21 = 0; e21 < 6; ++e21) if (Math.round((n9[e21] - r9[e21]) * ns[e21]) !== 0) return false;
      return true;
    })(s7.canvas.style.transform, t7) ? (this.container = e19, this.context = s7, this.containerReused = true) : this.containerReused ? (this.container = null, this.context = null, this.containerReused = false) : this.container && (this.container.style.backgroundColor = null), !this.container) {
      o7 = al ? _l() : document.createElement(`div`), o7.className = a7;
      let e20 = o7.style;
      e20.position = `absolute`, e20.width = `100%`, e20.height = `100%`, s7 = V();
      let t9 = s7.canvas;
      o7.appendChild(t9), e20 = t9.style, e20.position = `absolute`, e20.left = `0`, e20.transformOrigin = `top left`, this.container = o7, this.context = s7;
    }
    !this.containerReused && n7 && !this.container.style.backgroundColor && (this.container.style.backgroundColor = n7);
  }
  clipUnrotated(e19, t7, n7) {
    let r7 = gt(n7), i7 = _t(n7), a7 = lt(n7), o7 = ct(n7);
    R(t7.coordinateToPixelTransform, r7), R(t7.coordinateToPixelTransform, i7), R(t7.coordinateToPixelTransform, a7), R(t7.coordinateToPixelTransform, o7);
    let s7 = this.inversePixelTransform;
    R(s7, r7), R(s7, i7), R(s7, a7), R(s7, o7), e19.save(), e19.beginPath(), e19.moveTo(Math.round(r7[0]), Math.round(r7[1])), e19.lineTo(Math.round(i7[0]), Math.round(i7[1])), e19.lineTo(Math.round(a7[0]), Math.round(a7[1])), e19.lineTo(Math.round(o7[0]), Math.round(o7[1])), e19.clip();
  }
  prepareContainer(e19, t7) {
    let n7 = e19.extent, r7 = e19.viewState.resolution, i7 = this.sourceRotates(), a7 = i7 ? 0 : e19.viewState.rotation, o7 = e19.pixelRatio, s7 = Math.round(i7 ? e19.size[0] * o7 : I(n7) / r7 * o7), c7 = Math.round(i7 ? e19.size[1] * o7 : pt(n7) / r7 * o7);
    es(this.pixelTransform, e19.size[0] / 2, e19.size[1] / 2, 1 / o7, 1 / o7, a7, -s7 / 2, -c7 / 2), ts(this.inversePixelTransform, this.pixelTransform);
    let l7 = (function(e20) {
      return `matrix(` + e20.join(`, `) + `)`;
    })(this.pixelTransform), u7 = this.getBackground(e19);
    if (this.useContainer(t7, l7, u7, s7, c7), !this.containerReused) {
      let e20 = this.context.canvas;
      e20.width != s7 || e20.height != c7 ? (e20.width = s7, e20.height = c7) : this.context.clearRect(0, 0, s7, c7), l7 !== e20.style.transform && (e20.style.transform = l7);
    }
  }
  dispatchRenderEvent_(e19, t7, n7) {
    let r7 = this.getLayer();
    if (r7.hasListener(e19)) {
      let i7 = new p1(e19, this.inversePixelTransform, n7, t7);
      r7.dispatchEvent(i7);
    }
  }
  preRender(e19, t7) {
    this.frameState = t7, t7.declutter || this.dispatchRenderEvent_(tm.PRERENDER, e19, t7);
  }
  postRender(e19, t7) {
    t7.declutter || this.dispatchRenderEvent_(tm.POSTRENDER, e19, t7);
  }
  renderDeferredInternal(e19) {
  }
  getRenderContext(e19) {
    return e19.declutter && !this.deferredContext_ && (this.deferredContext_ = new u_()), e19.declutter ? this.deferredContext_.getContext() : this.context;
  }
  getCanvasContext() {
    let e19 = this.context;
    if (!e19) throw Error(`Canvas context not initialized`);
    return e19;
  }
  getContainerElement() {
    let e19 = this.container;
    if (!e19) throw Error(`Canvas container not initialized`);
    return e19;
  }
  renderDeferred(e19) {
    e19.declutter && (this.dispatchRenderEvent_(tm.PRERENDER, this.context, e19), e19.declutter && this.deferredContext_ && (this.deferredContext_.draw(this.context), this.deferredContext_.clear()), this.renderDeferredInternal(e19), this.dispatchRenderEvent_(tm.POSTRENDER, this.context, e19));
  }
  getRenderTransform(e19, t7, n7, r7, i7, a7, o7) {
    let s7 = i7 / 2, c7 = a7 / 2, l7 = r7 / t7, u7 = -l7, d7 = -e19[0] + o7, f7 = -e19[1];
    return es(this.tempTransform, s7, c7, l7, u7, -n7, d7, f7);
  }
  sourceRotates() {
    var _a2;
    return this.wantRotation && !!((_a2 = this.getLayer().getSource()) == null ? void 0 : _a2.canRotate);
  }
  disposeInternal() {
    delete this.frameState, super.disposeInternal();
  }
}, t0 = class extends e0 {
  constructor(e19, t7) {
    super(e19), this.boundHandleStyleImageChange_ = this.handleStyleImageChange_.bind(this), this.animatingOrInteracting_, this.hitDetectionImageData_ = null, this.clipExtent_ = null, this.extendX_ = false, this.renderedFeatures_ = null, this.renderedRevision_ = -1, this.renderedResolution_ = NaN, this.renderedExtent_ = me(), this.wrappedRenderedExtent_ = me(), this.renderedRotation_, this.renderedCenter_ = null, this.renderedProjection_ = null, this.renderedPixelRatio_ = 1, this.renderedRenderOrder_ = null, this.renderedFrameDeclutter_, this.replayGroup_ = null, this.replayGroupChanged = true, this.clipping = true, this.targetContext_ = null, this.opacity_ = 1, (t7 == null ? void 0 : t7.wantRotation) !== void 0 && (this.wantRotation = t7.wantRotation);
  }
  renderWorlds(e19, t7, n7) {
    let r7 = t7.extent, i7 = t7.viewState, a7 = i7.center, o7 = i7.resolution, s7 = i7.projection, c7 = i7.rotation, l7 = s7.getExtent(), u7 = this.getLayer().getSource(), d7 = this.getLayer().getDeclutter(), f7 = t7.pixelRatio, p7 = t7.viewHints, m7 = !(p7[cg.ANIMATING] || p7[cg.INTERACTING]), h7 = this.context, g7 = h7.canvas.width, _5 = h7.canvas.height, v2 = u7.getWrapX() && s7.canWrapX(), y2 = v2 ? I(l7) : null, b2 = v2 ? Math.ceil((r7[2] - l7[2]) / y2) + (this.extendX_ ? 2 : 1) : 1, x2 = v2 ? Math.floor((r7[0] - l7[0]) / y2) - +!!this.extendX_ : 0;
    do {
      let r9 = this.getRenderTransform(a7, o7, this.sourceRotates() ? c7 : 0, f7, g7, _5, x2 * y2);
      t7.declutter && (r9 = r9.slice(0)), e19.execute(h7, [h7.canvas.width, h7.canvas.height], r9, c7, m7, n7 === void 0 ? r1 : n7 ? i1 : a1, n7 ? d7 && t7.declutter[d7] : void 0);
    } while (++x2 < b2);
  }
  setDrawContext_() {
    this.opacity_ !== 1 && (this.targetContext_ = this.context, this.context = V(this.context.canvas.width, this.context.canvas.height, g1));
  }
  resetDrawContext_() {
    if (this.opacity_ !== 1 && this.targetContext_) {
      let e19 = this.targetContext_.globalAlpha;
      this.targetContext_.globalAlpha = this.opacity_, this.targetContext_.drawImage(this.context.canvas, 0, 0), this.targetContext_.globalAlpha = e19, hl(this.context), g1.push(this.context.canvas), this.context = this.targetContext_, this.targetContext_ = null;
    }
  }
  renderDeclutter(e19) {
    this.replayGroup_ && this.getLayer().getDeclutter() && this.renderWorlds(this.replayGroup_, e19, true);
  }
  renderDeferredInternal(e19) {
    this.replayGroup_ && (this.clipExtent_ && this.clipUnrotated(this.context, e19, this.clipExtent_), this.replayGroup_.renderDeferred(), this.clipExtent_ && (this.clipExtent_ = (this.context.restore(), null)), this.resetDrawContext_());
  }
  renderFrame(e19, t7) {
    let n7 = e19.layerStatesArray[e19.layerIndex];
    this.opacity_ = n7.opacity;
    let r7 = e19.viewState;
    this.prepareContainer(e19, t7);
    let i7 = this.context, a7 = this.replayGroup_, o7 = a7 && !a7.isEmpty();
    if (!o7 && !(this.getLayer().hasListener(tm.PRERENDER) || this.getLayer().hasListener(tm.POSTRENDER))) return this.container;
    this.setDrawContext_(), this.preRender(i7, e19);
    let s7 = r7.projection;
    this.clipExtent_ = null;
    let c7 = false;
    if (o7 && n7.extent && this.clipping) {
      let t9 = mo(n7.extent, s7);
      (o7 = en(t9, e19.extent)) && !de(t9, e19.extent) && (e19.declutter ? this.clipExtent_ = t9 : (this.clipUnrotated(i7, e19, t9), c7 = true));
    }
    return o7 && this.renderWorlds(a7, e19, !this.getLayer().getDeclutter() && void 0), c7 && i7.restore(), this.postRender(i7, e19), this.renderedRotation_ !== r7.rotation && (this.renderedRotation_ = r7.rotation, this.hitDetectionImageData_ = null), e19.declutter || this.resetDrawContext_(), this.container;
  }
  getFeatures(e19) {
    return new Promise((t7) => {
      if (this.frameState && !this.hitDetectionImageData_ && !this.animatingOrInteracting_) {
        let e20 = this.frameState.size.slice(), t9 = this.renderedCenter_, n7 = this.renderedResolution_, r7 = this.renderedRotation_, i7 = this.renderedProjection_, a7 = this.wrappedRenderedExtent_, o7 = this.getLayer(), s7 = [], c7 = e20[0] * f1, l7 = e20[1] * f1;
        s7.push(this.getRenderTransform(t9, n7, r7, f1, c7, l7, 0).slice());
        let u7 = o7.getSource(), d7 = i7.getExtent();
        if (u7.getWrapX() && i7.canWrapX() && !de(d7, a7)) {
          let e21 = a7[0], i9 = I(d7), o9 = 0, u9;
          for (; e21 < d7[0]; ) --o9, u9 = i9 * o9, s7.push(this.getRenderTransform(t9, n7, r7, f1, c7, l7, u9).slice()), e21 += i9;
          for (o9 = 0, e21 = a7[2]; e21 > d7[2]; ) ++o9, u9 = i9 * o9, s7.push(this.getRenderTransform(t9, n7, r7, f1, c7, l7, u9).slice()), e21 -= i9;
        }
        let f7 = lo();
        this.hitDetectionImageData_ = (function(e21, t10, n9, r9, i9, a9, o9, s9, c9) {
          let l9 = c9 ? po(i9, c9) : i9, u9 = V(e21[0] * f1, e21[1] * f1);
          u9.imageSmoothingEnabled = false;
          let d9 = u9.canvas, f9 = new dp(u9, f1, i9, [1, 0, 0, 1, 0, 0], o9, s9 ?? 0, c9 ? io(lo(), c9) ?? void 0 : void 0), p7 = n9.length, m7 = Math.floor(16777215 / p7), h7 = {};
          for (let e23 = 1; e23 <= p7; ++e23) {
            let t11 = n9[e23 - 1], i10 = t11.getStyleFunction() || r9;
            if (!i10) continue;
            let o10 = i10(t11, a9);
            if (!o10) continue;
            Array.isArray(o10) || (o10 = [o10]);
            let s10 = (e23 * m7).toString(16).padStart(7, `#00000`);
            for (let e24 = 0, n10 = o10.length; e24 < n10; ++e24) {
              let n11 = o10[e24], r10 = n11.getGeometryFunction()(t11);
              if (!r10 || !en(l9, r10.getExtent())) continue;
              let i11 = n11.clone(), a10 = i11.getFill();
              a10 && a10.setColor(s10);
              let c10 = i11.getStroke();
              c10 && (c10.setColor(s10), c10.setLineDash(null)), i11.setText(null);
              let u10 = n11.getImage();
              if (u10) {
                let e25 = u10.getImageSize();
                if (!e25) continue;
                let t12 = V(e25[0], e25[1], void 0, { alpha: false }), n12 = t12.canvas;
                t12.fillStyle = s10, t12.fillRect(0, 0, n12.width, n12.height), i11.setImage(new d1({ img: n12, anchor: u10.getAnchor() ?? void 0, anchorXUnits: `pixels`, anchorYUnits: `pixels`, offset: u10.getOrigin() ?? void 0, opacity: 1, size: u10.getSize() ?? void 0, scale: u10.getScale(), rotation: u10.getRotation(), rotateWithView: u10.getRotateWithView() }));
              }
              let d10 = i11.getZIndex() || 0, f10 = h7[d10];
              f10 || (f10 = {}, h7[d10] = f10, f10.Polygon = [], f10.Circle = [], f10.LineString = [], f10.Point = []);
              let p9 = r10.getType();
              if (p9 === `GeometryCollection`) {
                let e25 = r10.getGeometriesArrayRecursive();
                for (let t12 = 0, n12 = e25.length; t12 < n12; ++t12) {
                  let n13 = e25[t12];
                  f10[n13.getType().replace(`Multi`, ``)].push(n13, i11);
                }
              } else f10[p9.replace(`Multi`, ``)].push(r10, i11);
            }
          }
          let g7 = Object.keys(h7).map(Number).sort(_);
          for (let e23 = 0, n10 = g7.length; e23 < n10; ++e23) {
            let n11 = h7[g7[e23]];
            for (let e24 in n11) {
              let r10 = n11[e24];
              for (let e25 = 0, n12 = r10.length; e25 < n12; e25 += 2) {
                f9.setStyle(r10[e25 + 1]);
                for (let n13 = 0, i10 = t10.length; n13 < i10; ++n13) f9.setTransform(t10[n13]), f9.drawGeometry(r10[e25]);
              }
            }
          }
          return u9.getImageData(0, 0, d9.width, d9.height);
        })(e20, s7, this.renderedFeatures_, o7.getStyleFunction(), a7, n7, r7, hp(n7, this.renderedPixelRatio_), f7 ? i7 : null);
      }
      t7((function(e20, t9, n7) {
        let r7 = [];
        if (n7) {
          let i7 = Math.floor(Math.round(e20[0]) * f1), a7 = Math.floor(Math.round(e20[1]) * f1), o7 = (L(i7, 0, n7.width - 1) + L(a7, 0, n7.height - 1) * n7.width) * 4, s7 = n7.data[o7], c7 = n7.data[o7 + 1], l7 = n7.data[o7 + 2] + 256 * (c7 + 256 * s7), u7 = Math.floor(16777215 / t9.length);
          l7 && l7 % u7 === 0 && r7.push(t9[l7 / u7 - 1]);
        }
        return r7;
      })(e19, this.renderedFeatures_, this.hitDetectionImageData_));
    });
  }
  forEachFeatureAtCoordinate(e19, t7, n7, r7, i7) {
    var _a2, _b2;
    if (!this.replayGroup_) return;
    let a7 = t7.viewState.resolution, o7 = t7.viewState.rotation, s7 = this.getLayer(), c7 = {}, l7 = function(e20, t9, n9) {
      let a9 = T(e20), o9 = c7[a9];
      if (!o9) {
        if (n9 === 0) return c7[a9] = true, r7(e20, s7, t9);
        i7.push(c7[a9] = { feature: e20, layer: s7, geometry: t9, distanceSq: n9, callback: r7 });
      } else if (o9 !== true && n9 < o9.distanceSq) {
        if (n9 === 0) return c7[a9] = true, i7.splice(i7.lastIndexOf(o9), 1), r7(e20, s7, t9);
        o9.geometry = t9, o9.distanceSq = n9;
      }
    }, u7 = this.getLayer().getDeclutter();
    return this.replayGroup_.forEachFeatureAtCoordinate(e19, a7, o7, n7, l7, u7 ? (_b2 = (_a2 = t7.declutter) == null ? void 0 : _a2[u7]) == null ? void 0 : _b2.all().map((e20) => e20.value) : null);
  }
  handleFontsChanged() {
    let e19 = this.getLayer();
    e19.getVisible() && this.replayGroup_ && e19.changed();
  }
  handleStyleImageChange_(e19) {
    this.renderIfReadyAndVisible();
  }
  prepareFrame(e19) {
    let t7 = this.getLayer(), n7 = t7.getSource();
    if (!n7) return false;
    let r7 = e19.viewHints[cg.ANIMATING], i7 = e19.viewHints[cg.INTERACTING], a7 = t7.getUpdateWhileAnimating(), o7 = t7.getUpdateWhileInteracting();
    if (this.ready && !a7 && r7 || !o7 && i7) return this.animatingOrInteracting_ = true, true;
    this.animatingOrInteracting_ = false;
    let s7 = e19.extent, c7 = e19.viewState, l7 = c7.projection, u7 = c7.resolution, d7 = e19.pixelRatio, f7 = t7.getRevision(), p7 = t7.getRenderBuffer(), m7 = t7.getRenderOrder();
    m7 === void 0 && (m7 = mp);
    let h7 = c7.center.slice(), g7 = se(s7, p7 * u7), _5 = g7.slice(), v2 = [g7.slice()], y2 = l7.getExtent(), b2 = n7.getWrapX() && l7.canWrapX();
    if (this.extendX_ = false, b2) {
      let e20 = n7.getExtent();
      e20 && !tn(e20) && (this.extendX_ = e20[0] < y2[0] || e20[2] > y2[2]);
    }
    if (b2 && (!de(y2, e19.extent) || this.extendX_)) {
      let e20 = I(y2), t9 = Math.max(I(g7) / 2, e20), n9 = y2[0], r9 = y2[2];
      this.extendX_ && (n9 -= e20, r9 += e20), g7[0] = n9 - t9, g7[2] = r9 + t9, ir(h7, l7);
      let i9 = nn(v2[0], l7);
      i9[0] < y2[0] && i9[2] < y2[2] ? v2.push([i9[0] + e20, i9[1], i9[2] + e20, i9[3]]) : i9[0] > y2[0] && i9[2] > y2[2] && v2.push([i9[0] - e20, i9[1], i9[2] - e20, i9[3]]);
    }
    if (this.ready && this.renderedResolution_ == u7 && this.renderedPixelRatio_ === d7 && this.renderedRevision_ == f7 && this.renderedRenderOrder_ == m7 && this.renderedFrameDeclutter_ === !!e19.declutter && de(this.wrappedRenderedExtent_, g7)) return S(this.renderedExtent_, _5) || (this.hitDetectionImageData_ = null, this.renderedExtent_ = _5), this.renderedCenter_ = h7, this.replayGroupChanged = false, true;
    this.replayGroup_ = null;
    let x2 = new o_(gp(u7, d7), g7, u7, d7), C2 = lo(), w2;
    if (C2) {
      for (let e20 = 0, t9 = v2.length; e20 < t9; ++e20) {
        let t10 = po(v2[e20], l7);
        n7.loadFeatures(t10, ho(u7, l7), C2);
      }
      w2 = io(C2, l7);
    } else for (let e20 = 0, t9 = v2.length; e20 < t9; ++e20) n7.loadFeatures(v2[e20], u7, l7);
    let T2 = hp(u7, d7), E2 = true, D2 = (e20, n9) => {
      let r9, i9 = e20.getStyleFunction() || t7.getStyleFunction();
      if (i9 && (r9 = i9(e20, u7)), r9) {
        let t9 = this.renderFeature(e20, T2, r9, x2, w2, this.getLayer().getDeclutter(), n9);
        E2 && (E2 = !t9);
      }
    }, O2 = po(g7, l7), k2 = n7.getFeaturesInExtent(O2);
    m7 && k2.sort(m7);
    for (let e20 = 0, t9 = k2.length; e20 < t9; ++e20) D2(k2[e20], e20);
    this.renderedFeatures_ = k2, this.ready = E2;
    let A2 = x2.finish(), j2 = new c1(g7, u7, d7, n7.getOverlaps(), A2, t7.getRenderBuffer(), !!e19.declutter);
    return this.renderedResolution_ = u7, this.renderedRevision_ = f7, this.renderedRenderOrder_ = m7, this.renderedFrameDeclutter_ = !!e19.declutter, this.renderedExtent_ = _5, this.wrappedRenderedExtent_ = g7, this.renderedCenter_ = h7, this.renderedProjection_ = l7, this.renderedPixelRatio_ = d7, this.replayGroup_ = j2, this.hitDetectionImageData_ = null, this.replayGroupChanged = true, true;
  }
  renderFeature(e19, t7, n7, r7, i7, a7, o7) {
    if (!n7) return false;
    let s7 = false;
    if (Array.isArray(n7)) for (let c7 = 0, l7 = n7.length; c7 < l7; ++c7) s7 = _p(r7, e19, n7[c7], t7, this.boundHandleStyleImageChange_, i7, a7, o7) || s7;
    else s7 = _p(r7, e19, n7, t7, this.boundHandleStyleImageChange_, i7, a7, o7);
    return s7;
  }
}, n0 = 0, r0 = 1 << n0++, U = 1 << n0++, i0 = 1 << n0++, a0 = 1 << n0++, o0 = 1 << n0++, s0 = 1 << n0++, c0 = 2 ** n0 - 1, l0 = { [r0]: `boolean`, [U]: `number`, [i0]: `string`, [a0]: `color`, [o0]: `number[]`, [s0]: `size` }, u0 = Object.keys(l0).map(Number).sort(_);
function d0(e19) {
  let t7 = [];
  for (let n7 of u0) f0(e19, n7) && t7.push(l0[n7]);
  return t7.length === 0 ? `untyped` : t7.length < 3 ? t7.join(` or `) : t7.slice(0, -1).join(`, `) + `, or ` + t7[t7.length - 1];
}
function f0(e19, t7) {
  return (e19 & t7) === t7;
}
function p0(e19, t7) {
  return !!(e19 & t7);
}
function m0(e19, t7) {
  return e19 === t7;
}
function h0(e19) {
  return e19 instanceof Error ? e19.message : String(e19);
}
var W = class {
  constructor(e19, t7) {
    if (!(e19 in l0)) throw Error(`literal expressions must have a specific type, got ${d0(e19)}`);
    this.type = e19, this.value = t7;
  }
}, g0 = class {
  constructor(e19, t7, ...n7) {
    this.type = e19, this.operator = t7, this.args = n7;
  }
};
function _0(e19) {
  return { variables: /* @__PURE__ */ new Map(), properties: /* @__PURE__ */ new Map(), featureId: false, geometryType: false, mCoordinate: false, mapState: false, inputVariables: e19 };
}
function G(e19, t7, n7) {
  switch (typeof e19) {
    case `boolean`:
      if (m0(t7, i0)) return new W(i0, e19 ? `true` : `false`);
      if (!f0(t7, r0)) throw Error(`got a boolean, but expected ${d0(t7)}`);
      return new W(r0, e19);
    case `number`:
      if (m0(t7, s0)) return new W(s0, gh(e19));
      if (m0(t7, r0)) return new W(r0, !!e19);
      if (m0(t7, i0)) return new W(i0, e19.toString());
      if (!f0(t7, U)) throw Error(`got a number, but expected ${d0(t7)}`);
      return new W(U, e19);
    case `string`:
      if (m0(t7, a0)) return new W(a0, ad(e19));
      if (m0(t7, r0)) return new W(r0, !!e19);
      if (!f0(t7, i0)) throw Error(`got a string, but expected ${d0(t7)}`);
      return new W(i0, e19);
  }
  if (!Array.isArray(e19)) throw Error(`expression must be an array or a primitive value`);
  if (e19.length === 0) throw Error(`empty expression`);
  if (typeof e19[0] == `string`) return (function(e20, t9, n9) {
    let r7 = e20[0], i7 = ev[r7];
    if (!i7) throw Error(`unknown operator: ${r7}`);
    return i7(e20, t9, n9);
  })(e19, t7, n7);
  for (let t9 of e19) if (typeof t9 != `number`) throw Error(`expected an array of numbers`);
  if (m0(t7, s0)) {
    if (e19.length !== 2) throw Error(`expected an array of two values for a size, got ${e19.length}`);
    return new W(s0, e19);
  }
  if (m0(t7, a0)) {
    if (e19.length === 3) return new W(a0, [...e19, 1]);
    if (e19.length === 4) return new W(a0, e19);
    throw Error(`expected an array of 3 or 4 values for a color, got ${e19.length}`);
  }
  if (!f0(t7, o0)) throw Error(`got an array of numbers, but expected ${d0(t7)}`);
  return new W(o0, e19);
}
var K = { Get: `get`, Var: `var`, Concat: `concat`, GeometryType: `geometry-type`, LineMetric: `line-metric`, Any: `any`, All: `all`, Not: `!`, Resolution: `resolution`, Zoom: `zoom`, Time: `time`, Equal: `==`, NotEqual: `!=`, GreaterThan: `>`, GreaterThanOrEqualTo: `>=`, LessThan: `<`, LessThanOrEqualTo: `<=`, Multiply: `*`, Divide: `/`, Add: `+`, Subtract: `-`, Clamp: `clamp`, Mod: `%`, Pow: `^`, Abs: `abs`, Floor: `floor`, Ceil: `ceil`, Round: `round`, Sin: `sin`, Cos: `cos`, Atan: `atan`, Sqrt: `sqrt`, Match: `match`, Between: `between`, Interpolate: `interpolate`, InterpolateHcl: `interpolate-hcl`, Coalesce: `coalesce`, Case: `case`, In: `in`, Number: `number`, String: `string`, Array: `array`, Color: `color`, Id: `id`, Band: `band`, Palette: `palette`, ToString: `to-string`, Has: `has` }, ev = { [K.Get]: Y(q(1, 1 / 0), tv), [K.Var]: function(e19, t7, n7) {
  var _a2;
  let r7 = e19[1];
  if (typeof r7 != `string`) throw Error(`expected a string argument for var operation`);
  let i7 = t7, a7 = (_a2 = n7.inputVariables) == null ? void 0 : _a2[r7];
  if (a7 !== void 0) {
    let e20 = G(a7, c0, n7);
    if (!(e20 instanceof W)) throw Error(`style variables should only be literal values (no expressions!), variable name: ${r7}`);
    let o7 = e20.type;
    if (typeof a7 == `string` && p0(i7, a0) && !p0(i7, i0) ? o7 = a0 : Array.isArray(a7) && a7.length === 2 && p0(i7, s0) && !p0(i7, o0) && (o7 = s0), (i7 &= o7) === 0) throw Error(`the type expected from the var operator (${d0(t7)}) did not have any overlap with the type of the corresponding style variables (${d0(o7)}), variable name: ${r7}`);
  }
  if (n7.variables.has(r7)) {
    let e20 = n7.variables.get(r7);
    if ((i7 &= e20) === 0) throw Error(`a new type expected from the var operator (${d0(t7)}) did not have any overlap with the previous type expected for it (${d0(e20)}), variable name: ${r7}`);
  }
  return n7.variables.set(r7, i7), new g0(i7, `var`, new W(i0, r7));
}, [K.Has]: Y(q(1, 1 / 0), tv), [K.Id]: Y(function(e19, t7, n7) {
  n7.featureId = true;
}, rv), [K.Concat]: Y(q(2, 1 / 0), J(i0)), [K.GeometryType]: Y(function(e19, t7, n7) {
  n7.geometryType = true;
}, rv), [K.LineMetric]: Y(function(e19, t7, n7) {
  n7.mCoordinate = true;
}, rv), [K.Resolution]: Y(nv, rv), [K.Zoom]: Y(nv, rv), [K.Time]: Y(nv, rv), [K.Any]: Y(q(2, 1 / 0), J(r0)), [K.All]: Y(q(2, 1 / 0), J(r0)), [K.Not]: Y(q(1, 1), J(r0)), [K.Equal]: Y(q(2, 2), av()), [K.NotEqual]: Y(q(2, 2), av()), [K.GreaterThan]: Y(q(2, 2), J(U)), [K.GreaterThanOrEqualTo]: Y(q(2, 2), J(U)), [K.LessThan]: Y(q(2, 2), J(U)), [K.LessThanOrEqualTo]: Y(q(2, 2), J(U)), [K.Multiply]: Y(q(2, 1 / 0), iv), [K.Coalesce]: Y(q(2, 1 / 0), iv), [K.Divide]: Y(q(2, 2), J(U)), [K.Add]: Y(q(2, 1 / 0), J(U)), [K.Subtract]: Y(q(2, 2), J(U)), [K.Clamp]: Y(q(3, 3), J(U)), [K.Mod]: Y(q(2, 2), J(U)), [K.Pow]: Y(q(2, 2), J(U)), [K.Abs]: Y(q(1, 1), J(U)), [K.Floor]: Y(q(1, 1), J(U)), [K.Ceil]: Y(q(1, 1), J(U)), [K.Round]: Y(q(1, 1), J(U)), [K.Sin]: Y(q(1, 1), J(U)), [K.Cos]: Y(q(1, 1), J(U)), [K.Atan]: Y(q(1, 2), J(U)), [K.Sqrt]: Y(q(1, 1), J(U)), [K.Match]: Y(q(4, 1 / 0), ov, function(e19, t7, n7) {
  let r7 = e19.length - 1, i7 = G(e19[e19.length - 1], t7, n7), a7 = i0 | U | r0, o7 = Array(r7 - 2);
  for (let t9 = 0; t9 < r7 - 2; t9 += 2) {
    try {
      let r9 = G(e19[t9 + 2], a7, n7);
      a7 &= r9.type;
    } catch (e20) {
      let n9 = h0(e20);
      throw Error(`failed to parse argument ${t9 + 1} of match expression: ${n9}`);
    }
    if (a7 === 0) throw Error(`no common type was found among the arguments of match expression`);
  }
  for (let t9 = 0; t9 < r7 - 2; t9 += 2) {
    try {
      let r9 = G(e19[t9 + 2], a7, n7);
      o7[t9] = r9;
    } catch (e20) {
      let n9 = h0(e20);
      throw Error(`failed to parse argument ${t9 + 1} of match expression: ${n9}`);
    }
    try {
      let r9 = G(e19[t9 + 3], i7.type, n7);
      o7[t9 + 1] = r9;
    } catch (e20) {
      throw Error(`failed to parse argument ${t9 + 2} of match expression: ${h0(e20)}`);
    }
  }
  return [G(e19[1], a7, n7), ...o7, i7];
}), [K.Between]: Y(q(3, 3), J(U)), [K.Interpolate]: Y(q(6, 1 / 0), ov, sv), [K.InterpolateHcl]: Y(q(6, 1 / 0), ov, function(e19, t7, n7) {
  if (!f0(t7, a0)) throw Error(`the ${e19[0]} operator can only return a color, got ${d0(t7)}`);
}, sv), [K.Case]: Y(q(3, 1 / 0), function(e19, t7, n7) {
  let r7 = e19[0], i7 = e19.length - 1;
  if (i7 % 2 == 0) throw Error(`expected an odd number of arguments for ${r7}, got ${i7} instead`);
}, function(e19, t7, n7) {
  let r7 = G(e19[e19.length - 1], t7, n7), i7 = Array(e19.length - 1);
  for (let t9 = 0; t9 < i7.length - 1; t9 += 2) {
    try {
      let r9 = G(e19[t9 + 1], r0, n7);
      i7[t9] = r9;
    } catch (e20) {
      throw Error(`failed to parse argument ${t9} of case expression: ${h0(e20)}`);
    }
    try {
      let a7 = G(e19[t9 + 2], r7.type, n7);
      i7[t9 + 1] = a7;
    } catch (e20) {
      throw Error(`failed to parse argument ${t9 + 1} of case expression: ${h0(e20)}`);
    }
  }
  return i7[i7.length - 1] = r7, i7;
}), [K.In]: Y(q(2, 2), function(e19, t7, n7) {
  let r7 = e19[2], i7;
  if (!Array.isArray(r7)) throw Error(`the second argument for the "in" operator must be an array`);
  if (r7[0] === `literal`) {
    if (r7 = r7[1], !Array.isArray(r7)) throw Error(`failed to parse "in" expression: the literal operator must be followed by an array`);
  } else if (typeof r7[0] == `string`) throw Error(`for the "in" operator, a string array should be wrapped in a "literal" operator to disambiguate from expressions`);
  i7 = typeof r7[0] == `string` ? i0 : U;
  let a7 = Array(r7.length);
  for (let e20 = 0; e20 < a7.length; e20++) try {
    let t9 = G(r7[e20], i7, n7);
    a7[e20] = t9;
  } catch (t9) {
    throw Error(`failed to parse haystack item ${e20} for "in" expression: ${h0(t9)}`);
  }
  return [G(e19[1], i7, n7), ...a7];
}), [K.Number]: Y(q(1, 1 / 0), J(c0)), [K.String]: Y(q(1, 1 / 0), J(c0)), [K.Array]: Y(q(1, 1 / 0), J(U)), [K.Color]: Y(q(1, 4), J(U)), [K.Band]: Y(q(1, 3), J(U)), [K.Palette]: Y(q(2, 2), function(e19, t7, n7) {
  let r7;
  try {
    r7 = G(e19[1], U, n7);
  } catch (e20) {
    throw Error(`failed to parse first argument in palette expression: ${h0(e20)}`);
  }
  let i7 = e19[2];
  if (!Array.isArray(i7)) throw Error(`the second argument of palette must be an array`);
  let a7 = Array(i7.length);
  for (let e20 = 0; e20 < a7.length; e20++) {
    let t9;
    try {
      t9 = G(i7[e20], a0, n7);
    } catch (t10) {
      throw Error(`failed to parse color at index ${e20} in palette expression: ${h0(t10)}`);
    }
    if (!(t9 instanceof W)) throw Error(`the palette color at index ${e20} must be a literal value`);
    a7[e20] = t9;
  }
  return [r7, ...a7];
}), [K.ToString]: Y(q(1, 1), J(r0 | U | i0 | a0)) };
function tv(e19, t7, n7) {
  let r7 = e19.length - 1, i7 = Array(r7);
  for (let a7 = 0; a7 < r7; ++a7) {
    let r9 = e19[a7 + 1];
    switch (typeof r9) {
      case `number`:
        i7[a7] = new W(U, r9);
        break;
      case `string`:
        i7[a7] = new W(i0, r9);
        break;
      default:
        throw Error(`expected a string key or numeric array index for a get operation, got ${r9}`);
    }
    a7 === 0 && n7.properties.set(String(r9), t7);
  }
  return i7;
}
function nv(e19, t7, n7) {
  n7.mapState = true;
}
function rv(e19, t7, n7) {
  let r7 = e19[0];
  if (e19.length !== 1) throw Error(`expected no arguments for ${r7} operation`);
  return [];
}
function q(e19, t7) {
  return function(n7, r7, i7) {
    let a7 = n7[0], o7 = n7.length - 1;
    if (e19 === t7) {
      if (o7 !== e19) throw Error(`expected ${e19} argument${e19 === 1 ? `` : `s`} for ${a7}, got ${o7}`);
    } else if (o7 < e19 || o7 > t7) {
      let n9 = t7 === 1 / 0 ? `${e19} or more` : `${e19} to ${t7}`;
      throw Error(`expected ${n9} arguments for ${a7}, got ${o7}`);
    }
  };
}
function iv(e19, t7, n7) {
  let r7 = e19.length - 1, i7 = Array(r7);
  for (let a7 = 0; a7 < r7; ++a7) {
    let r9 = G(e19[a7 + 1], t7, n7);
    i7[a7] = r9;
  }
  return i7;
}
function J(e19) {
  return function(t7, n7, r7) {
    let i7 = t7.length - 1, a7 = Array(i7);
    for (let n9 = 0; n9 < i7; ++n9) {
      let i9 = G(t7[n9 + 1], e19, r7);
      a7[n9] = i9;
    }
    return a7;
  };
}
function av() {
  return function(e19, t7, n7) {
    let r7 = e19[0], i7 = e19.length - 1, a7 = Array(i7), o7 = c0;
    for (let t9 = 0; t9 < i7; ++t9) {
      let r9 = G(e19[t9 + 1], o7, n7);
      o7 &= r9.type;
    }
    if (o7 === 0) throw Error(`no common type was found among the arguments of ${r7}`);
    for (let t9 = 0; t9 < i7; ++t9) {
      let r9 = G(e19[t9 + 1], o7, n7);
      a7[t9] = r9;
    }
    return a7;
  };
}
function ov(e19, t7, n7) {
  let r7 = e19[0], i7 = e19.length - 1;
  if (i7 % 2 == 1) throw Error(`expected an even number of arguments for operation ${r7}, got ${i7} instead`);
}
function sv(e19, t7, n7) {
  let r7 = e19[1], i7;
  switch (r7[0]) {
    case `linear`:
      i7 = 1;
      break;
    case `exponential`:
      let e20 = r7[1];
      if (typeof e20 != `number` || e20 <= 0) throw Error(`expected a number base for exponential interpolation, got ${JSON.stringify(e20)} instead`);
      i7 = e20;
      break;
    default:
      throw Error(`invalid interpolation type: ${JSON.stringify(r7)}`);
  }
  let a7 = new W(U, i7), o7;
  try {
    o7 = G(e19[2], U, n7);
  } catch (e20) {
    throw Error(`failed to parse argument 1 in interpolate expression: ${h0(e20)}`);
  }
  let s7 = Array(e19.length - 3);
  for (let r9 = 0; r9 < s7.length; r9 += 2) {
    try {
      let t9 = G(e19[r9 + 3], U, n7);
      s7[r9] = t9;
    } catch (e20) {
      throw Error(`failed to parse argument ${r9 + 2} for interpolate expression: ${h0(e20)}`);
    }
    try {
      let i9 = G(e19[r9 + 4], t7, n7);
      s7[r9 + 1] = i9;
    } catch (e20) {
      throw Error(`failed to parse argument ${r9 + 3} for interpolate expression: ${h0(e20)}`);
    }
  }
  return [a7, o7, ...s7];
}
function Y(...e19) {
  return function(t7, n7, r7) {
    let i7 = t7[0], a7 = [];
    for (let i9 = 0; i9 < e19.length; i9++) {
      let o7 = e19[i9](t7, n7, r7);
      if (i9 == e19.length - 1) {
        if (!o7) throw Error(`expected last argument validator to return the parsed args`);
        a7 = o7;
      }
    }
    return new g0(n7, i7, ...a7);
  };
}
function cv(e19) {
  if (!e19) return ``;
  let t7 = e19.getType();
  switch (t7) {
    case `Point`:
    case `LineString`:
    case `Polygon`:
      return t7;
    case `MultiPoint`:
    case `MultiLineString`:
    case `MultiPolygon`:
      return t7.substring(5);
    case `Circle`:
      return `Polygon`;
    case `GeometryCollection`:
      return cv(e19.getGeometries()[0]);
    default:
      return ``;
  }
}
function lv() {
  return { variables: {}, properties: {}, resolution: NaN, featureId: null, geometryType: `` };
}
function uv(e19, t7, n7) {
  return dv(G(e19, t7, n7), n7);
}
function dv(e19, t7) {
  if (e19 instanceof W) {
    if (e19.type === a0 && typeof e19.value == `string`) {
      let t9 = ad(e19.value);
      return function() {
        return t9;
      };
    }
    return function() {
      return e19.value;
    };
  }
  let n7 = e19.operator;
  switch (n7) {
    case K.Number:
    case K.String:
    case K.Coalesce:
      return mv(e19, t7);
    case K.Get:
    case K.Var:
    case K.Has:
      return hv(e19, t7);
    case K.Id:
      return (e20) => e20.featureId ?? ``;
    case K.GeometryType:
      return (e20) => e20.geometryType;
    case K.Concat: {
      let n9 = e19.args.map((e20) => dv(e20, t7));
      return (e20) => ``.concat(...n9.map((t9) => (t9(e20) ?? ``).toString()));
    }
    case K.Resolution:
      return (e20) => e20.resolution;
    case K.Any:
    case K.All:
    case K.Between:
    case K.In:
    case K.Not:
      return _v(e19, t7);
    case K.Equal:
    case K.NotEqual:
    case K.LessThan:
    case K.LessThanOrEqualTo:
    case K.GreaterThan:
    case K.GreaterThanOrEqualTo:
      return gv(e19, t7);
    case K.Multiply:
    case K.Divide:
    case K.Add:
    case K.Subtract:
    case K.Clamp:
    case K.Mod:
    case K.Pow:
    case K.Abs:
    case K.Floor:
    case K.Ceil:
    case K.Round:
    case K.Sin:
    case K.Cos:
    case K.Atan:
    case K.Sqrt:
      return ey(e19, t7);
    case K.Case:
      return ty(e19, t7);
    case K.Match:
      return ny(e19, t7);
    case K.Interpolate:
    case K.InterpolateHcl:
      return ry(e19, t7);
    case K.ToString:
      return iy(e19, t7);
    case K.Array:
      return fv(e19, t7);
    case K.Color:
      return pv(e19, t7);
    default:
      throw Error(`Unsupported operator ${n7}`);
  }
}
function fv(e19, t7) {
  let n7 = e19.args.length, r7 = Array(n7);
  for (let i7 = 0; i7 < n7; ++i7) r7[i7] = dv(e19.args[i7], t7);
  if (e19.type === a0 && (n7 === 3 || n7 === 4)) {
    let e20 = n7 === 4 ? r7[3] : null;
    return (t9) => [r7[0](t9) * 255, r7[1](t9) * 255, r7[2](t9) * 255, e20 ? e20(t9) : 1];
  }
  return (e20) => {
    let t9 = Array(n7);
    for (let i7 = 0; i7 < n7; ++i7) t9[i7] = r7[i7](e20);
    return t9;
  };
}
function pv(e19, t7) {
  let n7 = e19.args.length, r7 = Array(n7);
  for (let i9 = 0; i9 < n7; ++i9) r7[i9] = dv(e19.args[i9], t7);
  if (n7 < 3) {
    let e20 = n7 === 2 ? r7[1] : null;
    return (t9) => {
      let n9 = r7[0](t9);
      return [n9, n9, n9, e20 ? e20(t9) : 1];
    };
  }
  let i7 = n7 === 4 ? r7[3] : null;
  return (e20) => [r7[0](e20), r7[1](e20), r7[2](e20), i7 ? i7(e20) : 1];
}
function mv(e19, t7) {
  let n7 = e19.operator, r7 = e19.args.length, i7 = Array(r7);
  for (let n9 = 0; n9 < r7; ++n9) i7[n9] = dv(e19.args[n9], t7);
  switch (n7) {
    case K.Coalesce:
      return (e20) => {
        for (let t9 = 0; t9 < r7; ++t9) {
          let n9 = i7[t9](e20);
          if (n9 != null) return n9;
        }
        throw Error(`Expected one of the values to be non-null`);
      };
    case K.Number:
    case K.String:
      return (e20) => {
        for (let t9 = 0; t9 < r7; ++t9) {
          let r9 = i7[t9](e20);
          if (typeof r9 === n7) return r9;
        }
        throw Error(`Expected one of the values to be a ${n7}`);
      };
    default:
      throw Error(`Unsupported assertion operator ${n7}`);
  }
}
function hv(e19, t7) {
  let n7 = e19.args[0].value;
  switch (e19.operator) {
    case K.Get:
      return (t9) => {
        let r7 = e19.args, i7 = t9.properties[n7];
        for (let e20 = 1, t10 = r7.length; e20 < t10; ++e20) {
          let t11 = r7[e20].value;
          i7 = i7[t11];
        }
        return i7;
      };
    case K.Var:
      return (e20) => e20.variables[n7];
    case K.Has:
      return (t9) => {
        let r7 = e19.args;
        if (!(n7 in t9.properties)) return false;
        let i7 = t9.properties[n7];
        for (let e20 = 1, t10 = r7.length; e20 < t10; ++e20) {
          let t11 = r7[e20].value;
          if (!i7 || !Object.hasOwn(i7, t11)) return false;
          i7 = i7[t11];
        }
        return true;
      };
    default:
      throw Error(`Unsupported accessor operator ${e19.operator}`);
  }
}
function gv(e19, t7) {
  let n7 = e19.operator, r7 = dv(e19.args[0], t7), i7 = dv(e19.args[1], t7);
  switch (n7) {
    case K.Equal:
      return (e20) => r7(e20) === i7(e20);
    case K.NotEqual:
      return (e20) => r7(e20) !== i7(e20);
    case K.LessThan:
      return (e20) => r7(e20) < i7(e20);
    case K.LessThanOrEqualTo:
      return (e20) => r7(e20) <= i7(e20);
    case K.GreaterThan:
      return (e20) => r7(e20) > i7(e20);
    case K.GreaterThanOrEqualTo:
      return (e20) => r7(e20) >= i7(e20);
    default:
      throw Error(`Unsupported comparison operator ${n7}`);
  }
}
function _v(e19, t7) {
  let n7 = e19.operator, r7 = e19.args.length, i7 = Array(r7);
  for (let n9 = 0; n9 < r7; ++n9) i7[n9] = dv(e19.args[n9], t7);
  switch (n7) {
    case K.Any:
      return (e20) => {
        for (let t9 = 0; t9 < r7; ++t9) if (i7[t9](e20)) return true;
        return false;
      };
    case K.All:
      return (e20) => {
        for (let t9 = 0; t9 < r7; ++t9) if (!i7[t9](e20)) return false;
        return true;
      };
    case K.Between:
      return (e20) => {
        let t9 = i7[0](e20), n9 = i7[1](e20), r9 = i7[2](e20);
        return t9 >= n9 && t9 <= r9;
      };
    case K.In:
      return (e20) => {
        let t9 = i7[0](e20);
        for (let n9 = 1; n9 < r7; ++n9) if (t9 === i7[n9](e20)) return true;
        return false;
      };
    case K.Not:
      return (e20) => !i7[0](e20);
    default:
      throw Error(`Unsupported logical operator ${n7}`);
  }
}
function ey(e19, t7) {
  let n7 = e19.operator, r7 = e19.args.length, i7 = Array(r7);
  for (let n9 = 0; n9 < r7; ++n9) i7[n9] = dv(e19.args[n9], t7);
  switch (n7) {
    case K.Multiply:
      return (e20) => {
        let t9 = 1;
        for (let n9 = 0; n9 < r7; ++n9) t9 *= i7[n9](e20);
        return t9;
      };
    case K.Divide:
      return (e20) => i7[0](e20) / i7[1](e20);
    case K.Add:
      return (e20) => {
        let t9 = 0;
        for (let n9 = 0; n9 < r7; ++n9) t9 += i7[n9](e20);
        return t9;
      };
    case K.Subtract:
      return (e20) => i7[0](e20) - i7[1](e20);
    case K.Clamp:
      return (e20) => {
        let t9 = i7[0](e20), n9 = i7[1](e20);
        if (t9 < n9) return n9;
        let r9 = i7[2](e20);
        return t9 > r9 ? r9 : t9;
      };
    case K.Mod:
      return (e20) => i7[0](e20) % i7[1](e20);
    case K.Pow:
      return (e20) => i7[0](e20) ** +i7[1](e20);
    case K.Abs:
      return (e20) => Math.abs(i7[0](e20));
    case K.Floor:
      return (e20) => Math.floor(i7[0](e20));
    case K.Ceil:
      return (e20) => Math.ceil(i7[0](e20));
    case K.Round:
      return (e20) => Math.round(i7[0](e20));
    case K.Sin:
      return (e20) => Math.sin(i7[0](e20));
    case K.Cos:
      return (e20) => Math.cos(i7[0](e20));
    case K.Atan:
      return r7 === 2 ? (e20) => Math.atan2(i7[0](e20), i7[1](e20)) : (e20) => Math.atan(i7[0](e20));
    case K.Sqrt:
      return (e20) => Math.sqrt(i7[0](e20));
    default:
      throw Error(`Unsupported numeric operator ${n7}`);
  }
}
function ty(e19, t7) {
  let n7 = e19.args.length, r7 = Array(n7);
  for (let i7 = 0; i7 < n7; ++i7) r7[i7] = dv(e19.args[i7], t7);
  return (e20) => {
    for (let t9 = 0; t9 < n7 - 1; t9 += 2) if (r7[t9](e20)) return r7[t9 + 1](e20);
    return r7[n7 - 1](e20);
  };
}
function ny(e19, t7) {
  let n7 = e19.args.length, r7 = Array(n7);
  for (let i7 = 0; i7 < n7; ++i7) r7[i7] = dv(e19.args[i7], t7);
  return (e20) => {
    let t9 = r7[0](e20);
    for (let i7 = 1; i7 < n7 - 1; i7 += 2) if (t9 === r7[i7](e20)) return r7[i7 + 1](e20);
    return r7[n7 - 1](e20);
  };
}
function ry(e19, t7) {
  let n7 = e19.args.length, r7 = Array(n7);
  for (let i9 = 0; i9 < n7; ++i9) r7[i9] = dv(e19.args[i9], t7);
  let i7 = e19.operator === K.InterpolateHcl ? sy : oy;
  return (e20) => {
    let t9 = r7[0](e20), a7 = r7[1](e20), o7, s7;
    for (let c7 = 2; c7 < n7; c7 += 2) {
      let n9 = r7[c7](e20), l7 = r7[c7 + 1](e20), u7 = Array.isArray(l7);
      if (u7 && (l7 = _u(l7)), n9 >= a7) return c7 === 2 ? l7 : u7 ? i7(t9, a7, o7, s7, n9, l7) : ay(t9, a7, o7, s7, n9, l7);
      o7 = n9, s7 = l7;
    }
    return s7;
  };
}
function iy(e19, t7) {
  let n7 = e19.operator, r7 = e19.args.length, i7 = Array(r7);
  for (let n9 = 0; n9 < r7; ++n9) i7[n9] = dv(e19.args[n9], t7);
  if (n7 === K.ToString) return (t9) => {
    let n9 = i7[0](t9);
    return e19.args[0].type === a0 ? sd(n9) : n9.toString();
  };
  throw Error(`Unsupported convert operator ${n7}`);
}
function ay(e19, t7, n7, r7, i7, a7) {
  let o7 = i7 - n7;
  if (o7 === 0) return r7;
  let s7 = t7 - n7;
  return r7 + (e19 === 1 ? s7 / o7 : (e19 ** +s7 - 1) / (e19 ** +o7 - 1)) * (a7 - r7);
}
function oy(e19, t7, n7, r7, i7, a7) {
  return i7 - n7 === 0 ? r7 : [ay(e19, t7, n7, r7[0], i7, a7[0]), ay(e19, t7, n7, r7[1], i7, a7[1]), ay(e19, t7, n7, r7[2], i7, a7[2]), ay(e19, t7, n7, r7[3], i7, a7[3])];
}
function sy(e19, t7, n7, r7, i7, a7) {
  if (i7 - n7 === 0) return r7;
  let o7 = id(r7), s7 = id(a7), c7 = s7[2] - o7[2];
  return c7 > 180 ? c7 -= 360 : c7 < -180 && (c7 += 360), (function(e20) {
    let t9 = (e20[0] + 16) / 116, n9 = e20[1], r9 = e20[2] * Math.PI / 180, i9 = td(t9), a9 = td(t9 + n9 / 500 * Math.cos(r9)), o9 = td(t9 - n9 / 200 * Math.sin(r9)), s9 = ed(a9 * 3.021973625 - i9 * 1.617392459 - o9 * 0.404875592), c9 = ed(a9 * -0.943766287 + i9 * 1.916279586 + o9 * 0.027607165), l7 = ed(a9 * 0.069407491 - i9 * 0.22898585 + o9 * 1.159737864);
    return [L(s9 + 0.5 | 0, 0, 255), L(c9 + 0.5 | 0, 0, 255), L(l7 + 0.5 | 0, 0, 255), e20[3]];
  })([ay(e19, t7, n7, o7[0], i7, s7[0]), ay(e19, t7, n7, o7[1], i7, s7[1]), o7[2] + ay(e19, t7, n7, 0, i7, c7), ay(e19, t7, n7, r7[3], i7, a7[3])]);
}
function cy(e19) {
  return true;
}
function ly(e19, t7) {
  t7 ?? (t7 = _0());
  let n7 = e19.length, r7 = Array(n7);
  for (let i9 = 0; i9 < n7; ++i9) r7[i9] = uy(e19[i9], t7);
  let i7 = lv(), a7 = Array(n7);
  return function(e20, o7) {
    if (i7.properties = e20.getPropertiesInternal() ?? {}, i7.resolution = o7, t7.featureId) {
      let t9 = e20.getId();
      t9 === void 0 ? i7.featureId = null : i7.featureId = t9;
    }
    if (t7.geometryType) {
      let t9 = e20.getGeometry();
      t9 && (i7.geometryType = cv(t9));
    }
    let s7 = 0;
    for (let e21 = 0; e21 < n7; ++e21) {
      let t9 = r7[e21](i7);
      t9 && (a7[s7] = t9, s7 += 1);
    }
    return a7.length = s7, a7;
  };
}
function uy(e19, t7) {
  let n7 = dy(e19, ``, t7), r7 = fy(e19, ``, t7), i7 = (function(e20, t9) {
    let n9 = `text-`, r9 = py(e20, `text-value`, t9);
    if (!r9) return null;
    let i9 = dy(e20, n9, t9), a9 = dy(e20, `text-background-`, t9), o9 = fy(e20, n9, t9), s9 = fy(e20, `text-background-`, t9), c7 = py(e20, `text-font`, t9), l7 = Z(e20, `text-max-angle`, t9), u7 = Z(e20, `text-offset-x`, t9), d7 = Z(e20, `text-offset-y`, t9), f7 = my(e20, `text-overflow`, t9), p7 = py(e20, `text-placement`, t9), m7 = Z(e20, `text-repeat`, t9), h7 = t2(e20, `text-scale`, t9), g7 = my(e20, `text-rotate-with-view`, t9), _5 = Z(e20, `text-rotation`, t9), v2 = py(e20, `text-align`, t9), y2 = py(e20, `text-justify`, t9), b2 = py(e20, `text-baseline`, t9), x2 = my(e20, `text-keep-upright`, t9), S2 = gy(e20, `text-padding`, t9), C2 = new sg({ declutterMode: a2(e20, `text-declutter-mode`) });
    return function(e21) {
      if (C2.setText(r9(e21)), i9 && C2.setFill(i9(e21)), a9 && C2.setBackgroundFill(a9(e21)), o9 && C2.setStroke(o9(e21)), s9 && C2.setBackgroundStroke(s9(e21)), c7 && C2.setFont(c7(e21)), l7 && C2.setMaxAngle(l7(e21)), u7 && C2.setOffsetX(u7(e21)), d7 && C2.setOffsetY(d7(e21)), f7 && C2.setOverflow(f7(e21)), p7) {
        let t10 = p7(e21);
        if (t10 !== `point` && t10 !== `line`) throw Error(`Expected point or line for text-placement`);
        C2.setPlacement(t10);
      }
      if (m7 && C2.setRepeat(m7(e21)), h7 && C2.setScale(h7(e21)), g7 && C2.setRotateWithView(g7(e21)), _5 && C2.setRotation(_5(e21)), v2) {
        let t10 = v2(e21);
        if (t10 !== `left` && t10 !== `center` && t10 !== `right` && t10 !== `end` && t10 !== `start`) throw Error(`Expected left, right, center, start, or end for text-align`);
        C2.setTextAlign(t10);
      }
      if (y2) {
        let t10 = y2(e21);
        if (t10 !== `left` && t10 !== `right` && t10 !== `center`) throw Error(`Expected left, right, or center for text-justify`);
        C2.setJustify(t10);
      }
      if (b2) {
        let t10 = b2(e21);
        if (t10 !== `bottom` && t10 !== `top` && t10 !== `middle` && t10 !== `alphabetic` && t10 !== `hanging`) throw Error(`Expected bottom, top, middle, alphabetic, or hanging for text-baseline`);
        C2.setTextBaseline(t10);
      }
      return S2 && C2.setPadding(S2(e21)), x2 && C2.setKeepUpright(x2(e21)), C2;
    };
  })(e19, t7), a7 = `icon-src` in e19 ? (function(e20, t9) {
    let n9 = `icon-src`, r9 = s2(X(e20, n9), n9), i9 = _y(e20, `icon-anchor`, t9), a9 = t2(e20, `icon-scale`, t9), o9 = Z(e20, `icon-opacity`, t9), s9 = _y(e20, `icon-displacement`, t9), c7 = Z(e20, `icon-rotation`, t9), l7 = my(e20, `icon-rotate-with-view`, t9), u7 = r2(e20, `icon-anchor-origin`), d7 = i2(e20, `icon-anchor-x-units`), f7 = i2(e20, `icon-anchor-y-units`), p7 = X(e20, `icon-color`), m7, h7 = null;
    p7 !== void 0 && (Array.isArray(p7) && p7.length > 0 && typeof p7[0] == `string` ? h7 = hy(e20, `icon-color`, t9) : m7 = l2(p7, `icon-color`));
    let g7 = (function(e21, t10) {
      let n10 = X(e21, t10);
      if (n10 !== void 0) {
        if (typeof n10 != `string`) throw Error(`Expected a string for ${t10}`);
        return n10;
      }
    })(e20, `icon-cross-origin`), _5 = (function(e21, t10) {
      let n10 = X(e21, t10);
      if (n10 !== void 0) return o2(n10, t10);
    })(e20, `icon-offset`), v2 = r2(e20, `icon-offset-origin`), y2 = n2(e20, `icon-width`), b2 = { src: r9, anchorOrigin: u7, anchorXUnits: d7, anchorYUnits: f7, crossOrigin: g7, offset: _5, offsetOrigin: v2, height: n2(e20, `icon-height`), width: y2, size: (function(e21, t10) {
      let n10 = X(e21, t10);
      if (n10 !== void 0) {
        if (typeof n10 == `number`) return gh(n10);
        if (!Array.isArray(n10) || n10.length !== 2 || typeof n10[0] != `number` || typeof n10[1] != `number`) throw Error(`Expected a number or size array for ${t10}`);
        return n10;
      }
    })(e20, `icon-size`), declutterMode: a2(e20, `icon-declutter-mode`) }, x2 = null;
    return function(e21) {
      if (x2) h7 && x2.setColor(h7(e21));
      else {
        let t10 = h7 ? h7(e21) : m7;
        x2 = new d1(t10 === void 0 ? Object.assign({}, b2) : Object.assign({}, b2, { color: t10 }));
      }
      return o9 && x2.setOpacity(o9(e21)), s9 && x2.setDisplacement(s9(e21)), c7 && x2.setRotation(c7(e21)), l7 && x2.setRotateWithView(l7(e21)), a9 && x2.setScale(a9(e21)), i9 && x2.setAnchor(i9(e21)), x2;
    };
  })(e19, t7) : `shape-points` in e19 ? (function(e20, t9) {
    let n9 = `shape-`, r9 = `shape-points`, i9 = `shape-radius`, a9 = c2(X(e20, r9), r9);
    if (!(i9 in e20)) throw Error(`Expected a number for ${i9}`);
    let o9 = Z(e20, i9, t9), s9 = X(e20, i9), c7 = typeof s9 == `number` ? s9 : 5, l7 = `shape-radius2`, u7 = Z(e20, l7, t9), d7 = X(e20, l7), f7 = typeof d7 == `number` ? d7 : void 0, p7 = dy(e20, n9, t9), m7 = fy(e20, n9, t9), h7 = t2(e20, `shape-scale`, t9), g7 = _y(e20, `shape-displacement`, t9), _5 = Z(e20, `shape-rotation`, t9), v2 = my(e20, `shape-rotate-with-view`, t9), y2 = new eg({ points: a9, radius: c7, radius2: f7, angle: n2(e20, `shape-angle`), declutterMode: a2(e20, `shape-declutter-mode`) });
    return function(e21) {
      return o9 && y2.setRadius(o9(e21)), u7 && y2.setRadius2(u7(e21)), p7 && y2.setFill(p7(e21)), m7 && y2.setStroke(m7(e21)), g7 && y2.setDisplacement(g7(e21)), _5 && y2.setRotation(_5(e21)), v2 && y2.setRotateWithView(v2(e21)), h7 && y2.setScale(h7(e21)), y2;
    };
  })(e19, t7) : `circle-radius` in e19 ? (function(e20, t9) {
    let n9 = `circle-`, r9 = dy(e20, n9, t9), i9 = fy(e20, n9, t9), a9 = Z(e20, `circle-radius`, t9), o9 = t2(e20, `circle-scale`, t9), s9 = _y(e20, `circle-displacement`, t9), c7 = Z(e20, `circle-rotation`, t9), l7 = my(e20, `circle-rotate-with-view`, t9), u7 = new tg({ radius: 5, declutterMode: a2(e20, `circle-declutter-mode`) });
    return function(e21) {
      return a9 && u7.setRadius(a9(e21)), r9 && u7.setFill(r9(e21)), i9 && u7.setStroke(i9(e21)), s9 && u7.setDisplacement(s9(e21)), c7 && u7.setRotation(c7(e21)), l7 && u7.setRotateWithView(l7(e21)), o9 && u7.setScale(o9(e21)), u7;
    };
  })(e19, t7) : null, o7 = Z(e19, `z-index`, t7);
  if (!n7 && !r7 && !i7 && !a7 && !d(e19)) throw Error(`No fill, stroke, point, or text symbolizer properties in style: ` + JSON.stringify(e19));
  let s7 = new ng();
  return function(e20) {
    let t9 = true;
    if (n7) {
      let r9 = n7(e20);
      r9 && (t9 = false), s7.setFill(r9);
    }
    if (r7) {
      let n9 = r7(e20);
      n9 && (t9 = false), s7.setStroke(n9);
    }
    if (i7) {
      let n9 = i7(e20);
      n9 && (t9 = false), s7.setText(n9);
    }
    if (a7) {
      let n9 = a7(e20);
      n9 && (t9 = false), s7.setImage(n9);
    }
    return o7 && s7.setZIndex(o7(e20)), t9 ? null : s7;
  };
}
function dy(e19, t7, n7) {
  let r7;
  if (t7 + `fill-pattern-src` in e19) r7 = (function(e20, t9, n9) {
    let r9 = py(e20, t9 + `pattern-src`, n9), i9 = e22(e20, t9 + `pattern-offset`, n9), a7 = e22(e20, t9 + `pattern-size`, n9), o7 = hy(e20, t9 + `color`, n9);
    return function(e21) {
      return r9 ? { src: r9(e21), offset: i9 ? i9(e21) : null, size: a7 ? a7(e21) : null, color: o7 ? o7(e21) : null } : null;
    };
  })(e19, t7 + `fill-`, n7);
  else {
    if (X(e19, t7 + `fill-color`) === `none`) return (e20) => null;
    r7 = hy(e19, t7 + `fill-color`, n7);
  }
  if (!r7) return null;
  let i7 = new ph();
  return function(e20) {
    let t9 = r7(e20);
    return t9 === au ? null : (i7.setColor(t9), i7);
  };
}
function fy(e19, t7, n7) {
  let r7 = Z(e19, t7 + `stroke-width`, n7), i7 = hy(e19, t7 + `stroke-color`, n7);
  if (!r7 && !i7) return null;
  let a7 = py(e19, t7 + `stroke-line-cap`, n7), o7 = py(e19, t7 + `stroke-line-join`, n7), s7 = gy(e19, t7 + `stroke-line-dash`, n7), c7 = Z(e19, t7 + `stroke-line-dash-offset`, n7), l7 = Z(e19, t7 + `stroke-miter-limit`, n7), u7 = Z(e19, t7 + `stroke-offset`, n7), d7 = new mh();
  return function(e20) {
    if (i7) {
      let t9 = i7(e20);
      if (t9 === au) return null;
      d7.setColor(t9);
    }
    if (r7 && d7.setWidth(r7(e20)), a7) {
      let t9 = a7(e20);
      if (t9 !== `butt` && t9 !== `round` && t9 !== `square`) throw Error(`Expected butt, round, or square line cap`);
      d7.setLineCap(t9);
    }
    if (o7) {
      let t9 = o7(e20);
      if (t9 !== `bevel` && t9 !== `round` && t9 !== `miter`) throw Error(`Expected bevel, round, or miter line join`);
      d7.setLineJoin(t9);
    }
    return s7 && d7.setLineDash(s7(e20)), c7 && d7.setLineDashOffset(c7(e20)), l7 && d7.setMiterLimit(l7(e20)), u7 && d7.setOffset(u7(e20)), d7;
  };
}
function X(e19, t7) {
  if (!(t7 in e19)) return;
  let n7 = e19[t7];
  return n7 === void 0 ? void 0 : n7;
}
function Z(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return;
  let i7 = uv(r7, U, n7);
  return function(e20) {
    return c2(i7(e20), t7);
  };
}
function py(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, i0, n7);
  return function(e20) {
    return s2(i7(e20), t7);
  };
}
function my(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, r0, n7);
  return function(e20) {
    let n9 = i7(e20);
    if (typeof n9 != `boolean`) throw Error(`Expected a boolean for ${t7}`);
    return n9;
  };
}
function hy(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, a0, n7);
  return function(e20) {
    return l2(i7(e20), t7);
  };
}
function gy(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  if (Array.isArray(r7) && (r7.length === 0 || typeof r7[0] != `string`)) {
    let e20 = r7.map((e21, r9) => {
      if (typeof e21 == `number`) return () => e21;
      let i9 = uv(e21, U, n7);
      return function(e23) {
        return c2(i9(e23), `${t7}[${r9}]`);
      };
    });
    return function(t9) {
      let n9 = Array(e20.length);
      for (let r9 = 0; r9 < e20.length; ++r9) n9[r9] = e20[r9](t9);
      return n9;
    };
  }
  let i7 = uv(r7, o0, n7);
  return function(e20) {
    return o2(i7(e20), t7);
  };
}
function _y(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, o0, n7);
  return function(e20) {
    let n9 = o2(i7(e20), t7);
    if (n9.length !== 2) throw Error(`Expected two numbers for ${t7}`);
    return n9;
  };
}
function e22(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, o0, n7);
  return function(e20) {
    return u2(i7(e20), t7);
  };
}
function t2(e19, t7, n7) {
  let r7 = X(e19, t7);
  if (r7 === void 0) return null;
  let i7 = uv(r7, o0 | U, n7);
  return function(e20) {
    return (function(e21, t9) {
      return typeof e21 == `number` ? e21 : u2(e21, t9);
    })(i7(e20), t7);
  };
}
function n2(e19, t7) {
  let n7 = X(e19, t7);
  if (n7 !== void 0) {
    if (typeof n7 != `number`) throw Error(`Expected a number for ${t7}`);
    return n7;
  }
}
function r2(e19, t7) {
  let n7 = X(e19, t7);
  if (n7 !== void 0) {
    if (n7 !== `bottom-left` && n7 !== `bottom-right` && n7 !== `top-left` && n7 !== `top-right`) throw Error(`Expected bottom-left, bottom-right, top-left, or top-right for ${t7}`);
    return n7;
  }
}
function i2(e19, t7) {
  let n7 = X(e19, t7);
  if (n7 !== void 0) {
    if (n7 !== `pixels` && n7 !== `fraction`) throw Error(`Expected pixels or fraction for ${t7}`);
    return n7;
  }
}
function a2(e19, t7) {
  let n7 = X(e19, t7);
  if (n7 !== void 0) {
    if (typeof n7 != `string`) throw Error(`Expected a string for ${t7}`);
    if (n7 !== `declutter` && n7 !== `obstacle` && n7 !== `none`) throw Error(`Expected declutter, obstacle, or none for ${t7}`);
    return n7;
  }
}
function o2(e19, t7) {
  if (!Array.isArray(e19)) throw Error(`Expected an array for ${t7}`);
  let n7 = e19.length;
  for (let r7 = 0; r7 < n7; ++r7) if (typeof e19[r7] != `number`) throw Error(`Expected an array of numbers for ${t7}`);
  return e19;
}
function s2(e19, t7) {
  if (typeof e19 != `string`) throw Error(`Expected a string for ${t7}`);
  return e19;
}
function c2(e19, t7) {
  if (typeof e19 != `number`) throw Error(`Expected a number for ${t7}`);
  return e19;
}
function l2(e19, t7) {
  if (typeof e19 == `string`) return e19;
  let n7 = o2(e19, t7), r7 = n7.length;
  if (r7 < 3 || r7 > 4) throw Error(`Expected a color with 3 or 4 values for ${t7}`);
  return n7;
}
function u2(e19, t7) {
  let n7 = o2(e19, t7);
  if (n7.length !== 2) throw Error(`Expected an array of two numbers for ${t7}`);
  return n7;
}
var d2 = { CENTER: `center`, RESOLUTION: `resolution`, ROTATION: `rotation` };
function f2(e19, t7, n7) {
  return (function(r7, i7, a7, o7, s7) {
    if (!r7) return;
    if (!i7 && !t7) return r7;
    let c7 = t7 ? 0 : a7[0] * (i7 ?? 0), l7 = t7 ? 0 : a7[1] * (i7 ?? 0), u7 = s7 ? s7[0] : 0, d7 = s7 ? s7[1] : 0, f7 = e19[0] + c7 / 2 + u7, p7 = e19[2] - c7 / 2 + u7, m7 = e19[1] + l7 / 2 + d7, h7 = e19[3] - l7 / 2 + d7;
    f7 > p7 && (p7 = f7 = (p7 + f7) / 2), m7 > h7 && (h7 = m7 = (h7 + m7) / 2);
    let g7 = L(r7[0], f7, p7), _5 = L(r7[1], m7, h7);
    if (o7 && n7 && i7) {
      let e20 = 30 * i7;
      g7 += -e20 * Math.log(1 + Math.max(0, f7 - r7[0]) / e20) + e20 * Math.log(1 + Math.max(0, r7[0] - p7) / e20), _5 += -e20 * Math.log(1 + Math.max(0, m7 - r7[1]) / e20) + e20 * Math.log(1 + Math.max(0, r7[1] - h7) / e20);
    }
    return [g7, _5];
  });
}
function p2(e19) {
  return e19;
}
function m2(e19, t7, n7, r7) {
  let i7 = I(t7) / n7[0], a7 = pt(t7) / n7[1];
  return r7 ? Math.min(e19, Math.max(i7, a7)) : Math.min(e19, Math.min(i7, a7));
}
function h2(e19, t7, n7) {
  let r7 = Math.min(e19, t7);
  return r7 *= Math.log(1 + 50 * Math.max(0, e19 / t7 - 1)) / 50 + 1, n7 && (r7 = Math.max(r7, n7), r7 /= Math.log(1 + 50 * Math.max(0, n7 / e19 - 1)) / 50 + 1), L(r7, n7 / 2, t7 * 2);
}
function g2(e19, t7, n7, r7, i7) {
  return n7 = n7 === void 0 || n7, (function(a7, o7, s7, c7) {
    if (a7 !== void 0) {
      let o9 = r7 ? m2(e19, r7, s7, !!i7) : e19;
      return !n7 || !c7 ? L(a7, t7, o9) : h2(a7, o9, t7);
    }
  });
}
function _2(e19) {
  if (e19 !== void 0) return 0;
}
function e42(e19) {
  if (e19 !== void 0) return e19;
}
var t4 = 0, n4 = class extends ne {
  constructor(e19) {
    super(), this.on, this.once, this.un, e19 = Object.assign({}, e19), this.hints_ = [0, 0], this.animations_ = [], this.updateAnimationKey_, this.projection_ = to(e19.projection, `EPSG:3857`), this.viewportSize_ = [100, 100], this.targetCenter_ = null, this.targetResolution_, this.targetRotation_, this.nextCenter_ = null, this.nextResolution_, this.nextRotation_, this.cancelAnchor_ = void 0, e19.projection && pa(), e19.center && (e19.center = fo(e19.center, this.projection_)), e19.extent && (e19.extent = mo(e19.extent, this.projection_)), this.applyOptions_(e19);
  }
  applyOptions_(e19) {
    let t7 = Object.assign({}, e19);
    for (let e20 in d2) delete t7[e20];
    this.setProperties(t7, true);
    let n7 = (function(e20) {
      let t9, n9, r9, i9 = e20.minZoom === void 0 ? t4 : e20.minZoom, a9 = e20.maxZoom === void 0 ? 28 : e20.maxZoom, o7 = e20.zoomFactor === void 0 ? 2 : e20.zoomFactor, s7 = e20.multiWorld !== void 0 && e20.multiWorld, c7 = e20.smoothResolutionConstraint === void 0 || e20.smoothResolutionConstraint, l7 = e20.showFullExtent !== void 0 && e20.showFullExtent, u7 = to(e20.projection, `EPSG:3857`), d7 = u7.getExtent(), f7 = e20.constrainOnlyCenter, p7 = e20.extent;
      if (!s7 && !p7 && u7.isGlobal() && (f7 = false, p7 = d7), e20.resolutions !== void 0) {
        let o9 = e20.resolutions;
        n9 = o9[i9], r9 = o9[a9] === void 0 ? o9[o9.length - 1] : o9[a9], t9 = e20.constrainResolution ? (function(e21, t10, n10, r10) {
          return t10 = t10 === void 0 || t10, (function(i10, a10, o10, s9) {
            if (i10 !== void 0) {
              let c9 = e21[0], l9 = e21[e21.length - 1], u9 = n10 ? m2(c9, n10, o10, !!r10) : c9;
              if (s9) return t10 ? h2(i10, u9, l9) : L(i10, l9, u9);
              let d9 = Math.floor(y(e21, Math.min(u9, i10), a10));
              return e21[d9] > u9 && d9 < e21.length - 1 ? e21[d9 + 1] : e21[d9];
            }
          });
        })(o9, c7, !f7 && p7, l7) : g2(n9, r9, c7, !f7 && p7, l7);
      } else {
        let s9 = (d7 ? Math.max(I(d7), pt(d7)) : 360 * ar.degrees / u7.getMetersPerUnit()) / 256 / 2 ** t4, m7 = s9 / 2 ** 28;
        (n9 = e20.maxResolution) === void 0 ? n9 = s9 / o7 ** +i9 : i9 = 0, (r9 = e20.minResolution) === void 0 && (r9 = e20.maxZoom === void 0 ? m7 : e20.maxResolution === void 0 ? s9 / o7 ** +a9 : n9 / o7 ** +a9), a9 = i9 + Math.floor(Math.log(n9 / r9) / Math.log(o7)), r9 = n9 / o7 ** +(a9 - i9), t9 = e20.constrainResolution ? (function(e21, t10, n10, r10, i10, a10) {
          return r10 = r10 === void 0 || r10, n10 = n10 === void 0 ? 0 : n10, (function(o9, s10, c9, l9) {
            if (o9 !== void 0) {
              let u9 = i10 ? m2(t10, i10, c9, !!a10) : t10;
              if (l9) return r10 ? h2(o9, u9, n10) : L(o9, n10, u9);
              let d9 = Math.ceil(Math.log(t10 / u9) / Math.log(e21) - 1e-9), f9 = -s10 * 0.499999999 + 0.5, p9 = Math.floor(Math.log(t10 / Math.min(u9, o9)) / Math.log(e21) + f9);
              return L(t10 / e21 ** +Math.max(d9, p9), n10, u9);
            }
          });
        })(o7, n9, r9, c7, !f7 && p7, l7) : g2(n9, r9, c7, !f7 && p7, l7);
      }
      return { constraint: t9, maxResolution: n9, minResolution: r9, minZoom: i9, zoomFactor: o7 };
    })(e19);
    this.maxResolution_ = n7.maxResolution, this.minResolution_ = n7.minResolution, this.zoomFactor_ = n7.zoomFactor, this.resolutions_ = e19.resolutions, this.padding_ = e19.padding, this.minZoom_ = n7.minZoom;
    let r7 = (function(e20) {
      if (e20.extent !== void 0) {
        let t10 = e20.smoothExtentConstraint === void 0 || e20.smoothExtentConstraint;
        return f2(e20.extent, e20.constrainOnlyCenter, t10);
      }
      let t9 = to(e20.projection, `EPSG:3857`);
      if (e20.multiWorld !== true && t9.isGlobal()) {
        let e21 = t9.getExtent().slice();
        return e21[0] = -1 / 0, e21[2] = 1 / 0, f2(e21, false, false);
      }
      return p2;
    })(e19), i7 = n7.constraint, a7 = (function(e20) {
      if (e20.enableRotation === void 0 || e20.enableRotation) {
        let t9 = e20.constrainRotation;
        return t9 === void 0 || t9 === true ? (function(e21) {
          let t10 = ln(5);
          return (function(e23, n9) {
            return n9 || e23 === void 0 ? e23 : Math.abs(e23) <= t10 ? 0 : e23;
          });
        })() : t9 === false ? e42 : typeof t9 == `number` ? (function(e21) {
          let t10 = 2 * Math.PI / e21;
          return (function(e23, n9) {
            if (n9) return e23;
            if (e23 !== void 0) return e23 = Math.floor(e23 / t10 + 0.5) * t10;
          });
        })(t9) : e42;
      }
      return _2;
    })(e19);
    this.constraints_ = { center: r7, resolution: i7, rotation: a7 }, this.setRotation(e19.rotation === void 0 ? 0 : e19.rotation), this.setCenterInternal(e19.center === void 0 ? null : e19.center), e19.resolution === void 0 ? e19.zoom !== void 0 && this.setZoom(e19.zoom) : this.setResolution(e19.resolution);
  }
  get padding() {
    return this.padding_;
  }
  set padding(e19) {
    let t7 = this.padding_;
    this.padding_ = e19;
    let n7 = this.getCenterInternal();
    if (n7) {
      let r7 = e19 || [0, 0, 0, 0];
      t7 || (t7 = [0, 0, 0, 0]);
      let i7 = this.getResolution(), a7 = i7 / 2 * (r7[3] - t7[3] + t7[1] - r7[1]), o7 = i7 / 2 * (r7[0] - t7[0] + t7[2] - r7[2]);
      this.setCenterInternal([n7[0] + a7, n7[1] - o7]);
    }
  }
  getUpdatedOptions_(e19) {
    let t7 = this.getProperties();
    return t7.resolution === void 0 ? t7.zoom = this.getZoom() : t7.resolution = this.getResolution(), t7.center = this.getCenterInternal(), t7.rotation = this.getRotation(), Object.assign({}, t7, e19);
  }
  animate(e19) {
    this.isDef() && !this.getAnimating() && this.resolveConstraints(0);
    let t7 = Array(arguments.length);
    for (let e20 = 0; e20 < t7.length; ++e20) {
      let n7 = arguments[e20];
      n7.center && (n7 = Object.assign({}, n7), n7.center = fo(n7.center, this.getProjection())), n7.anchor && (n7 = Object.assign({}, n7), n7.anchor = fo(n7.anchor, this.getProjection())), t7[e20] = n7;
    }
    this.animateInternal.apply(this, t7);
  }
  animateInternal(e19) {
    let t7 = arguments.length, n7;
    t7 > 1 && typeof arguments[t7 - 1] == `function` && (n7 = arguments[t7 - 1], --t7);
    let r7 = 0;
    for (; r7 < t7 && !this.isDef(); ++r7) {
      let e20 = arguments[r7];
      e20.center && this.setCenterInternal(e20.center), e20.zoom === void 0 ? e20.resolution && this.setResolution(e20.resolution) : this.setZoom(e20.zoom), e20.rotation !== void 0 && this.setRotation(e20.rotation);
    }
    if (r7 === t7) {
      n7 && r4(n7, true);
      return;
    }
    let i7 = Date.now(), a7 = this.targetCenter_.slice(), o7 = this.targetResolution_, s7 = this.targetRotation_, c7 = [];
    for (; r7 < t7; ++r7) {
      let e20 = arguments[r7], t9 = { start: i7, complete: false, anchor: e20.anchor, duration: e20.duration === void 0 ? 1e3 : e20.duration, easing: e20.easing || ul, callback: n7 };
      if (e20.center && (t9.sourceCenter = a7, t9.targetCenter = e20.center.slice(), a7 = t9.targetCenter), e20.zoom === void 0 ? e20.resolution && (t9.sourceResolution = o7, t9.targetResolution = e20.resolution, o7 = t9.targetResolution) : (t9.sourceResolution = o7, t9.targetResolution = this.getResolutionForZoom(e20.zoom), o7 = t9.targetResolution), e20.rotation !== void 0) {
        t9.sourceRotation = s7;
        let n9 = un(e20.rotation - s7 + Math.PI, 2 * Math.PI) - Math.PI;
        t9.targetRotation = s7 + n9, s7 = t9.targetRotation;
      }
      i4(t9) ? t9.complete = true : i7 += t9.duration, c7.push(t9);
    }
    this.animations_.push(c7), this.setHint(cg.ANIMATING, 1), this.updateAnimations_();
  }
  getAnimating() {
    return this.hints_[cg.ANIMATING] > 0;
  }
  getInteracting() {
    return this.hints_[cg.INTERACTING] > 0;
  }
  cancelAnimations() {
    this.setHint(cg.ANIMATING, -this.hints_[cg.ANIMATING]);
    let e19;
    for (let t7 = 0, n7 = this.animations_.length; t7 < n7; ++t7) {
      let n9 = this.animations_[t7];
      if (n9[0].callback && r4(n9[0].callback, false), !e19) for (let t9 = 0, r7 = n9.length; t9 < r7; ++t9) {
        let r9 = n9[t9];
        if (!r9.complete) {
          e19 = r9.anchor;
          break;
        }
      }
    }
    this.animations_.length = 0, this.cancelAnchor_ = e19, this.nextCenter_ = null, this.nextResolution_ = NaN, this.nextRotation_ = NaN;
  }
  updateAnimations_() {
    if (this.updateAnimationKey_ !== void 0 && (cancelAnimationFrame(this.updateAnimationKey_), this.updateAnimationKey_ = void 0), !this.getAnimating()) return;
    let e19 = Date.now(), t7 = false;
    for (let n7 = this.animations_.length - 1; n7 >= 0; --n7) {
      let r7 = this.animations_[n7], i7 = true;
      for (let n9 = 0, a7 = r7.length; n9 < a7; ++n9) {
        let a9 = r7[n9];
        if (a9.complete) continue;
        let o7 = e19 - a9.start, s7 = a9.duration > 0 ? o7 / a9.duration : 1;
        s7 >= 1 ? (a9.complete = true, s7 = 1) : i7 = false;
        let c7 = a9.easing(s7);
        if (a9.sourceCenter) {
          let e20 = a9.sourceCenter[0], t9 = a9.sourceCenter[1], n10 = a9.targetCenter[0], r9 = a9.targetCenter[1];
          this.nextCenter_ = a9.targetCenter;
          let i9 = e20 + c7 * (n10 - e20), o9 = t9 + c7 * (r9 - t9);
          this.targetCenter_ = [i9, o9];
        }
        if (a9.sourceResolution && a9.targetResolution) {
          let e20 = c7 === 1 ? a9.targetResolution : a9.sourceResolution + c7 * (a9.targetResolution - a9.sourceResolution);
          if (a9.anchor) {
            let t9 = this.getViewportSize_(this.getRotation()), n10 = this.constraints_.resolution(e20, 0, t9, true);
            this.targetCenter_ = this.calculateCenterZoom(n10, a9.anchor);
          }
          this.nextResolution_ = a9.targetResolution, this.targetResolution_ = e20, this.applyTargetState_(true);
        }
        if (a9.sourceRotation !== void 0 && a9.targetRotation !== void 0) {
          let e20 = c7 === 1 ? un(a9.targetRotation + Math.PI, 2 * Math.PI) - Math.PI : a9.sourceRotation + c7 * (a9.targetRotation - a9.sourceRotation);
          if (a9.anchor) {
            let t9 = this.constraints_.rotation(e20, true);
            this.targetCenter_ = this.calculateCenterRotate(t9, a9.anchor);
          }
          this.nextRotation_ = a9.targetRotation, this.targetRotation_ = e20;
        }
        if (this.applyTargetState_(true), t7 = true, !a9.complete) break;
      }
      if (i7) {
        this.animations_[n7] = null, this.setHint(cg.ANIMATING, -1), this.nextCenter_ = null, this.nextResolution_ = NaN, this.nextRotation_ = NaN;
        let e20 = r7[0].callback;
        e20 && r4(e20, true);
      }
    }
    this.animations_ = this.animations_.filter(Boolean), t7 && this.updateAnimationKey_ === void 0 && (this.updateAnimationKey_ = requestAnimationFrame(this.updateAnimations_.bind(this)));
  }
  calculateCenterRotate(e19, t7) {
    let n7, r7 = this.getCenterInternal();
    return r7 !== void 0 && (n7 = [r7[0] - t7[0], r7[1] - t7[1]], rr(n7, e19 - this.getRotation()), (function(e20, t9) {
      return e20[0] += +t9[0], e20[1] += +t9[1], e20;
    })(n7, t7)), n7;
  }
  calculateCenterZoom(e19, t7) {
    let n7, r7 = this.getCenterInternal(), i7 = this.getResolution();
    return r7 !== void 0 && i7 !== void 0 && (n7 = [t7[0] - e19 * (t7[0] - r7[0]) / i7, t7[1] - e19 * (t7[1] - r7[1]) / i7]), n7;
  }
  getViewportSize_(e19) {
    let t7 = this.viewportSize_;
    if (e19) {
      let n7 = t7[0], r7 = t7[1];
      return [Math.abs(n7 * Math.cos(e19)) + Math.abs(r7 * Math.sin(e19)), Math.abs(n7 * Math.sin(e19)) + Math.abs(r7 * Math.cos(e19))];
    }
    return t7;
  }
  setViewportSize(e19) {
    this.viewportSize_ = Array.isArray(e19) ? e19.slice() : [100, 100], this.getAnimating() || this.resolveConstraints(0);
  }
  getCenter() {
    let e19 = this.getCenterInternal();
    return e19 && uo(e19, this.getProjection());
  }
  getCenterInternal() {
    return this.get(d2.CENTER);
  }
  getConstraints() {
    return this.constraints_;
  }
  getConstrainResolution() {
    return this.get(`constrainResolution`);
  }
  getHints(e19) {
    return e19 === void 0 ? this.hints_.slice() : (e19[0] = this.hints_[0], e19[1] = this.hints_[1], e19);
  }
  calculateExtent(e19) {
    return po(this.calculateExtentInternal(e19), this.getProjection());
  }
  calculateExtentInternal(e19) {
    e19 || (e19 = this.getViewportSizeMinusPadding_());
    let t7 = this.getCenterInternal();
    P(t7, `The view center is not defined`);
    let n7 = this.getResolution();
    P(n7 !== void 0, `The view resolution is not defined`);
    let r7 = this.getRotation();
    return P(r7 !== void 0, `The view rotation is not defined`), dt(t7, n7, r7, e19);
  }
  getMaxResolution() {
    return this.maxResolution_;
  }
  getMinResolution() {
    return this.minResolution_;
  }
  getMaxZoom() {
    return this.getZoomForResolution(this.minResolution_);
  }
  setMaxZoom(e19) {
    this.applyOptions_(this.getUpdatedOptions_({ maxZoom: e19 }));
  }
  getMinZoom() {
    return this.getZoomForResolution(this.maxResolution_);
  }
  setMinZoom(e19) {
    this.applyOptions_(this.getUpdatedOptions_({ minZoom: e19 }));
  }
  setConstrainResolution(e19) {
    this.applyOptions_(this.getUpdatedOptions_({ constrainResolution: e19 }));
  }
  getProjection() {
    return this.projection_;
  }
  getResolution() {
    return this.get(d2.RESOLUTION);
  }
  getResolutions() {
    return this.resolutions_;
  }
  getResolutionForExtent(e19, t7) {
    return this.getResolutionForExtentInternal(mo(e19, this.getProjection()), t7);
  }
  getResolutionForExtentInternal(e19, t7) {
    t7 || (t7 = this.getViewportSizeMinusPadding_());
    let n7 = I(e19) / t7[0], r7 = pt(e19) / t7[1];
    return Math.max(n7, r7);
  }
  getResolutionForValueFunction(e19) {
    e19 || (e19 = 2);
    let t7 = this.getConstrainedResolution(this.maxResolution_), n7 = this.minResolution_, r7 = Math.log(t7 / n7) / Math.log(e19);
    return (function(n9) {
      return t7 / e19 ** +(n9 * r7);
    });
  }
  getRotation() {
    return this.get(d2.ROTATION);
  }
  getValueForResolutionFunction(e19) {
    let t7 = Math.log(e19 || 2), n7 = this.getConstrainedResolution(this.maxResolution_), r7 = this.minResolution_, i7 = Math.log(n7 / r7) / t7;
    return (function(e20) {
      return Math.log(n7 / e20) / t7 / i7;
    });
  }
  getViewportSizeMinusPadding_(e19) {
    let t7 = this.getViewportSize_(e19), n7 = this.padding_;
    return n7 && (t7 = [t7[0] - n7[1] - n7[3], t7[1] - n7[0] - n7[2]]), t7;
  }
  getState() {
    let e19 = this.getProjection(), t7 = this.getResolution(), n7 = this.getRotation(), r7 = this.getCenterInternal(), i7 = this.padding_;
    if (i7) {
      let e20 = this.getViewportSizeMinusPadding_();
      r7 = a4(r7, this.getViewportSize_(), [e20[0] / 2 + i7[3], e20[1] / 2 + i7[0]], t7, n7);
    }
    return { center: r7.slice(0), projection: e19 === void 0 ? null : e19, resolution: t7, nextCenter: this.nextCenter_, nextResolution: this.nextResolution_, nextRotation: this.nextRotation_, rotation: n7, zoom: this.getZoom() };
  }
  getViewStateAndExtent() {
    return { viewState: this.getState(), extent: this.calculateExtent() };
  }
  getZoom() {
    let e19, t7 = this.getResolution();
    return t7 !== void 0 && (e19 = this.getZoomForResolution(t7)), e19;
  }
  getZoomForResolution(e19) {
    let t7 = this.minZoom_ || 0, n7, r7;
    if (this.resolutions_) {
      let i7 = y(this.resolutions_, e19, 1);
      t7 = i7, n7 = this.resolutions_[i7], r7 = i7 == this.resolutions_.length - 1 ? 2 : n7 / this.resolutions_[i7 + 1];
    } else n7 = this.maxResolution_, r7 = this.zoomFactor_;
    return t7 + Math.log(n7 / e19) / Math.log(r7);
  }
  getResolutionForZoom(e19) {
    var _a2;
    if ((_a2 = this.resolutions_) == null ? void 0 : _a2.length) {
      if (this.resolutions_.length === 1) return this.resolutions_[0];
      let t7 = L(Math.floor(e19), 0, this.resolutions_.length - 2), n7 = this.resolutions_[t7] / this.resolutions_[t7 + 1];
      return this.resolutions_[t7] / n7 ** +L(e19 - t7, 0, 1);
    }
    return this.maxResolution_ / this.zoomFactor_ ** +(e19 - this.minZoom_);
  }
  fit(e19, t7) {
    let n7;
    if (P(Array.isArray(e19) || typeof e19.getSimplifiedGeometry == `function`, "Invalid extent or geometry provided as `geometry`"), Array.isArray(e19)) P(!tn(e19), "Cannot fit empty extent provided as `geometry`"), n7 = el(mo(e19, this.getProjection()));
    else if (e19.getType() === `Circle`) {
      let t9 = mo(e19.getExtent(), this.getProjection());
      (n7 = el(t9)).rotate(this.getRotation(), ut(t9));
    } else {
      let t9 = lo();
      n7 = t9 ? e19.clone().transform(t9, this.getProjection()) : e19;
    }
    this.fitInternal(n7, t7);
  }
  rotatedExtentForGeometry(e19) {
    let t7 = this.getRotation(), n7 = Math.cos(t7), r7 = Math.sin(-t7), i7 = e19.getFlatCoordinates(), a7 = e19.getStride(), o7 = 1 / 0, s7 = 1 / 0, c7 = -1 / 0, l7 = -1 / 0;
    for (let e20 = 0, t9 = i7.length; e20 < t9; e20 += a7) {
      let t10 = i7[e20] * n7 - i7[e20 + 1] * r7, a9 = i7[e20] * r7 + i7[e20 + 1] * n7;
      o7 = Math.min(o7, t10), s7 = Math.min(s7, a9), c7 = Math.max(c7, t10), l7 = Math.max(l7, a9);
    }
    return [o7, s7, c7, l7];
  }
  fitInternal(e19, t7) {
    t7 || (t7 = {});
    let n7 = t7.size;
    n7 || (n7 = this.getViewportSizeMinusPadding_());
    let r7 = t7.padding === void 0 ? [0, 0, 0, 0] : t7.padding, i7 = t7.nearest !== void 0 && t7.nearest, a7;
    a7 = t7.minResolution === void 0 ? t7.maxZoom === void 0 ? 0 : this.getResolutionForZoom(t7.maxZoom) : t7.minResolution;
    let o7 = this.rotatedExtentForGeometry(e19), s7 = this.getResolutionForExtentInternal(o7, [n7[0] - r7[1] - r7[3], n7[1] - r7[0] - r7[2]]);
    s7 = isNaN(s7) ? a7 : Math.max(s7, a7), s7 = this.getConstrainedResolution(s7, +!i7);
    let c7 = this.getRotation(), l7 = Math.sin(c7), u7 = Math.cos(c7), d7 = ut(o7);
    d7[0] += (r7[1] - r7[3]) / 2 * s7, d7[1] += (r7[0] - r7[2]) / 2 * s7;
    let f7 = d7[0] * u7 - d7[1] * l7, p7 = d7[1] * u7 + d7[0] * l7, m7 = this.getConstrainedCenter([f7, p7], s7), h7 = t7.callback ? t7.callback : k;
    t7.duration === void 0 ? (this.targetResolution_ = s7, this.targetCenter_ = m7, this.applyTargetState_(false, true), r4(h7, true)) : this.animateInternal({ resolution: s7, center: m7, duration: t7.duration, easing: t7.easing }, h7);
  }
  centerOn(e19, t7, n7) {
    this.centerOnInternal(fo(e19, this.getProjection()), t7, n7);
  }
  centerOnInternal(e19, t7, n7) {
    this.setCenterInternal(a4(e19, t7, n7, this.getResolution(), this.getRotation()));
  }
  calculateCenterShift(e19, t7, n7, r7) {
    let i7, a7 = this.padding_;
    if (a7 && e19) {
      let o7 = this.getViewportSizeMinusPadding_(-n7), s7 = a4(e19, r7, [o7[0] / 2 + a7[3], o7[1] / 2 + a7[0]], t7, n7);
      i7 = [e19[0] - s7[0], e19[1] - s7[1]];
    }
    return i7;
  }
  isDef() {
    return !!this.getCenterInternal() && this.getResolution() !== void 0;
  }
  adjustCenter(e19) {
    let t7 = uo(this.targetCenter_, this.getProjection());
    this.setCenter([t7[0] + e19[0], t7[1] + e19[1]]);
  }
  adjustCenterInternal(e19) {
    let t7 = this.targetCenter_;
    this.setCenterInternal([t7[0] + e19[0], t7[1] + e19[1]]);
  }
  adjustResolution(e19, t7) {
    t7 && (t7 = fo(t7, this.getProjection())), this.adjustResolutionInternal(e19, t7);
  }
  adjustResolutionInternal(e19, t7) {
    let n7 = this.getAnimating() || this.getInteracting(), r7 = this.getViewportSize_(this.getRotation()), i7 = this.constraints_.resolution(this.targetResolution_ * e19, 0, r7, n7);
    t7 && (this.targetCenter_ = this.calculateCenterZoom(i7, t7)), this.targetResolution_ *= e19, this.applyTargetState_();
  }
  adjustZoom(e19, t7) {
    this.adjustResolution(this.zoomFactor_ ** +-e19, t7);
  }
  adjustRotation(e19, t7) {
    t7 && (t7 = fo(t7, this.getProjection())), this.adjustRotationInternal(e19, t7);
  }
  adjustRotationInternal(e19, t7) {
    let n7 = this.getAnimating() || this.getInteracting(), r7 = this.constraints_.rotation(this.targetRotation_ + e19, n7);
    t7 && (this.targetCenter_ = this.calculateCenterRotate(r7, t7)), this.targetRotation_ += e19, this.applyTargetState_();
  }
  setCenter(e19) {
    this.setCenterInternal(e19 && fo(e19, this.getProjection()));
  }
  setCenterInternal(e19) {
    this.targetCenter_ = e19, this.applyTargetState_();
  }
  setHint(e19, t7) {
    return this.hints_[e19] += t7, this.changed(), this.hints_[e19];
  }
  setResolution(e19) {
    this.targetResolution_ = e19, this.applyTargetState_();
  }
  setRotation(e19) {
    this.targetRotation_ = e19, this.applyTargetState_();
  }
  setZoom(e19) {
    this.setResolution(this.getResolutionForZoom(e19));
  }
  applyTargetState_(e19, t7) {
    let n7 = this.getAnimating() || this.getInteracting() || t7, r7 = this.constraints_.rotation(this.targetRotation_, n7), i7 = this.getViewportSize_(r7), a7 = this.constraints_.resolution(this.targetResolution_, 0, i7, n7), o7 = this.constraints_.center(this.targetCenter_, a7, i7, n7, this.calculateCenterShift(this.targetCenter_, a7, r7, i7));
    this.get(d2.ROTATION) !== r7 && this.set(d2.ROTATION, r7), this.get(d2.RESOLUTION) !== a7 && (this.set(d2.RESOLUTION, a7), this.set(`zoom`, this.getZoom(), true)), o7 && this.get(d2.CENTER) && nr(this.get(d2.CENTER), o7) || this.set(d2.CENTER, o7), this.getAnimating() && !e19 && this.cancelAnimations(), this.cancelAnchor_ = void 0;
  }
  resolveConstraints(e19, t7, n7) {
    e19 = e19 === void 0 ? 200 : e19;
    let r7 = t7 || 0, i7 = this.constraints_.rotation(this.targetRotation_), a7 = this.getViewportSize_(i7), o7 = this.constraints_.resolution(this.targetResolution_, r7, a7), s7 = this.constraints_.center(this.targetCenter_, o7, a7, false, this.calculateCenterShift(this.targetCenter_, o7, i7, a7));
    e19 === 0 && !this.cancelAnchor_ ? (this.targetResolution_ = o7, this.targetRotation_ = i7, this.targetCenter_ = s7, this.applyTargetState_()) : (n7 || (n7 = e19 === 0 ? this.cancelAnchor_ : void 0), this.cancelAnchor_ = void 0, this.getResolution() === o7 && this.getRotation() === i7 && this.getCenterInternal() && nr(this.getCenterInternal(), s7) || (this.getAnimating() && this.cancelAnimations(), this.animateInternal({ rotation: i7, center: s7, resolution: o7, duration: e19, easing: ll, anchor: n7 })));
  }
  beginInteraction() {
    this.resolveConstraints(0), this.setHint(cg.INTERACTING, 1);
  }
  endInteraction(e19, t7, n7) {
    n7 && (n7 = fo(n7, this.getProjection())), this.endInteractionInternal(e19, t7, n7);
  }
  endInteractionInternal(e19, t7, n7) {
    this.getInteracting() && (this.setHint(cg.INTERACTING, -1), this.resolveConstraints(e19, t7, n7));
  }
  getConstrainedCenter(e19, t7) {
    let n7 = this.getViewportSize_(this.getRotation());
    return this.constraints_.center(e19, t7 || this.getResolution(), n7);
  }
  getConstrainedZoom(e19, t7) {
    let n7 = this.getResolutionForZoom(e19);
    return this.getZoomForResolution(this.getConstrainedResolution(n7, t7));
  }
  getConstrainedResolution(e19, t7) {
    t7 || (t7 = 0);
    let n7 = this.getViewportSize_(this.getRotation());
    return this.constraints_.resolution(e19, t7, n7);
  }
};
function r4(e19, t7) {
  setTimeout(function() {
    e19(t7);
  }, 0);
}
function i4(e19) {
  return !(e19.sourceCenter && e19.targetCenter && !nr(e19.sourceCenter, e19.targetCenter) || e19.sourceResolution !== e19.targetResolution || e19.sourceRotation !== e19.targetRotation);
}
function a4(e19, t7, n7, r7, i7) {
  let a7 = Math.cos(-i7), o7 = Math.sin(-i7), s7 = e19[0] * a7 - e19[1] * o7, c7 = e19[1] * a7 + e19[0] * o7;
  return s7 += (t7[0] / 2 - n7[0]) * r7, c7 += (n7[1] - t7[1] / 2) * r7, o7 = -o7, [s7 * a7 - c7 * o7, c7 * a7 + s7 * o7];
}
var Q = { OPACITY: `opacity`, VISIBLE: `visible`, EXTENT: `extent`, Z_INDEX: `zIndex`, MAX_RESOLUTION: `maxResolution`, MIN_RESOLUTION: `minResolution`, MAX_ZOOM: `maxZoom`, MIN_ZOOM: `minZoom`, SOURCE: `source`, MAP: `map` }, o4 = class extends ne {
  constructor(e19) {
    super(), this.on, this.once, this.un, this.background_ = e19.background;
    let t7 = Object.assign({}, e19);
    typeof e19.properties == `object` && (delete t7.properties, Object.assign(t7, e19.properties)), t7[Q.OPACITY] = e19.opacity === void 0 ? 1 : e19.opacity, P(typeof t7[Q.OPACITY] == `number`, `Layer opacity must be a number`), t7[Q.VISIBLE] = e19.visible === void 0 || e19.visible, t7[Q.Z_INDEX] = e19.zIndex, t7[Q.MAX_RESOLUTION] = e19.maxResolution === void 0 ? 1 / 0 : e19.maxResolution, t7[Q.MIN_RESOLUTION] = e19.minResolution === void 0 ? 0 : e19.minResolution, t7[Q.MIN_ZOOM] = e19.minZoom === void 0 ? -1 / 0 : e19.minZoom, t7[Q.MAX_ZOOM] = e19.maxZoom === void 0 ? 1 / 0 : e19.maxZoom, this.className_ = t7.className === void 0 ? `ol-layer` : t7.className, delete t7.className, this.setProperties(t7), this.state_ = null;
  }
  getBackground() {
    return this.background_;
  }
  getClassName() {
    return this.className_;
  }
  getLayerState(e19) {
    let t7 = this.state_ || { layer: this, managed: e19 === void 0 || e19 }, n7 = this.getZIndex();
    return t7.opacity = L(Math.round(this.getOpacity() * 100) / 100, 0, 1), t7.visible = this.getVisible(), t7.extent = this.getExtent(), t7.zIndex = n7 === void 0 && !t7.managed ? 1 / 0 : n7, t7.maxResolution = this.getMaxResolution(), t7.minResolution = Math.max(this.getMinResolution(), 0), t7.minZoom = this.getMinZoom(), t7.maxZoom = this.getMaxZoom(), this.state_ = t7, t7;
  }
  getLayersArray(e19) {
    return C();
  }
  getLayerStatesArray(e19) {
    return C();
  }
  getExtent() {
    return this.get(Q.EXTENT);
  }
  getMaxResolution() {
    return this.get(Q.MAX_RESOLUTION);
  }
  getMinResolution() {
    return this.get(Q.MIN_RESOLUTION);
  }
  getMinZoom() {
    return this.get(Q.MIN_ZOOM);
  }
  getMaxZoom() {
    return this.get(Q.MAX_ZOOM);
  }
  getOpacity() {
    return this.get(Q.OPACITY);
  }
  getSourceState() {
    return C();
  }
  getVisible() {
    return this.get(Q.VISIBLE);
  }
  getZIndex() {
    return this.get(Q.Z_INDEX);
  }
  setBackground(e19) {
    this.background_ = e19, this.changed();
  }
  setExtent(e19) {
    this.set(Q.EXTENT, e19);
  }
  setMaxResolution(e19) {
    this.set(Q.MAX_RESOLUTION, e19);
  }
  setMinResolution(e19) {
    this.set(Q.MIN_RESOLUTION, e19);
  }
  setMaxZoom(e19) {
    this.set(Q.MAX_ZOOM, e19);
  }
  setMinZoom(e19) {
    this.set(Q.MIN_ZOOM, e19);
  }
  setOpacity(e19) {
    P(typeof e19 == `number`, `Layer opacity must be a number`), this.set(Q.OPACITY, e19);
  }
  setVisible(e19) {
    this.set(Q.VISIBLE, e19);
  }
  setZIndex(e19) {
    this.set(Q.Z_INDEX, e19);
  }
  disposeInternal() {
    this.state_ && (this.state_ = (this.state_.layer = null, null)), super.disposeInternal();
  }
}, s4 = class extends o4 {
  constructor(e19) {
    let t7 = Object.assign({}, e19);
    delete t7.source, super(t7), this.on, this.once, this.un, this.mapPrecomposeKey_ = null, this.mapRenderKey_ = null, this.sourceChangeKey_ = null, this.renderer_ = null, this.sourceReady_ = false, this.rendered = false, e19.render && (this.render = e19.render), e19.map && this.setMap(e19.map), this.addChangeListener(Q.SOURCE, this.handleSourcePropertyChange_);
    let n7 = e19.source ? e19.source : null;
    this.setSource(n7);
  }
  getLayersArray(e19) {
    return (e19 || (e19 = [])).push(this), e19;
  }
  getLayerStatesArray(e19) {
    return (e19 || (e19 = [])).push(this.getLayerState()), e19;
  }
  getSource() {
    return this.get(Q.SOURCE) || null;
  }
  getRenderSource() {
    return this.getSource();
  }
  getSourceState() {
    let e19 = this.getSource();
    return e19 ? e19.getState() : `undefined`;
  }
  handleSourceChange_() {
    this.changed();
    let e19 = this.getSource();
    e19 && !this.sourceReady_ && e19.getState() === `ready` && (this.sourceReady_ = true, this.dispatchEvent(`sourceready`));
  }
  handleSourcePropertyChange_() {
    this.sourceChangeKey_ && (this.sourceChangeKey_ = (m(this.sourceChangeKey_), null)), this.sourceReady_ = false;
    let e19 = this.getSource();
    e19 && (this.sourceChangeKey_ = f(e19, h.CHANGE, this.handleSourceChange_, this), e19.getState() === `ready` && (this.sourceReady_ = true, setTimeout(() => {
      this.dispatchEvent(`sourceready`);
    }, 0))), this.changed();
  }
  getFeatures(e19) {
    return this.renderer_ ? this.renderer_.getFeatures(e19) : Promise.resolve([]);
  }
  getData(e19) {
    return !this.renderer_ || !this.rendered ? null : this.renderer_.getData(e19);
  }
  isVisible(e19) {
    let t7, n7 = this.getMapInternal();
    !e19 && n7 && (e19 = n7.getView()), t7 = e19 instanceof n4 ? { viewState: e19.getState(), extent: e19.calculateExtent() } : e19;
    let r7 = t7, i7;
    if (!r7.layerStatesArray && n7 && (r7.layerStatesArray = n7.getLayerGroup().getLayerStatesArray()), r7.layerStatesArray) {
      if (!(i7 = r7.layerStatesArray.find((e20) => e20.layer === this))) return false;
    } else i7 = this.getLayerState();
    let a7 = this.getExtent();
    return c4(i7, r7.viewState) && (!a7 || en(a7, r7.extent));
  }
  getAttributions(e19) {
    var _a2;
    if (!this.isVisible(e19)) return [];
    let t7 = (_a2 = this.getSource()) == null ? void 0 : _a2.getAttributions();
    if (!t7) return [];
    let n7 = t7(e19 instanceof n4 ? e19.getViewStateAndExtent() : e19);
    return Array.isArray(n7) || (n7 = [n7]), n7;
  }
  render(e19, t7) {
    let n7 = this.getRenderer();
    return n7.prepareFrame(e19) ? (this.rendered = true, n7.renderFrame(e19, t7)) : null;
  }
  unrender() {
    this.rendered = false;
  }
  getDeclutter() {
  }
  renderDeclutter(e19, t7) {
  }
  renderDeferred(e19) {
    let t7 = this.getRenderer();
    t7 && t7.renderDeferred(e19);
  }
  setMapInternal(e19) {
    e19 || this.unrender(), this.set(Q.MAP, e19);
  }
  getMapInternal() {
    return this.get(Q.MAP);
  }
  setMap(e19) {
    this.mapPrecomposeKey_ && (this.mapPrecomposeKey_ = (m(this.mapPrecomposeKey_), null)), e19 || this.changed(), this.mapRenderKey_ && (this.mapRenderKey_ = (m(this.mapRenderKey_), null)), e19 && (this.mapPrecomposeKey_ = f(e19, tm.PRECOMPOSE, this.handlePrecompose_, this), this.mapRenderKey_ = f(this, h.CHANGE, e19.render, e19), this.changed());
  }
  handlePrecompose_(e19) {
    var _a2;
    let t7 = (_a2 = e19.frameState) == null ? void 0 : _a2.layerStatesArray;
    if (!t7) return;
    let n7 = this.getLayerState(false);
    P(!t7.some((e20) => e20.layer === n7.layer), "A layer can only be added to the map once. Use either `layer.setMap()` or `map.addLayer()`, not both."), t7.push(n7);
  }
  setSource(e19) {
    this.set(Q.SOURCE, e19);
  }
  getRenderer() {
    return this.renderer_ || (this.renderer_ = this.createRenderer()), this.renderer_;
  }
  hasRenderer() {
    return !!this.renderer_;
  }
  createRenderer() {
    return null;
  }
  clearRenderer() {
    this.renderer_ && (this.renderer_.dispose(), delete this.renderer_);
  }
  disposeInternal() {
    this.clearRenderer(), this.setSource(null), super.disposeInternal();
  }
};
function c4(e19, t7) {
  if (!e19.visible) return false;
  let n7 = t7.resolution;
  if (n7 < e19.minResolution || n7 >= e19.maxResolution) return false;
  let r7 = t7.zoom;
  return r7 > e19.minZoom && r7 <= e19.maxZoom;
}
var l4 = { RENDER_ORDER: `renderOrder` }, u4 = class extends s4 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = Object.assign({}, e19);
    delete t7.style, delete t7.renderBuffer, delete t7.updateWhileAnimating, delete t7.updateWhileInteracting, super(t7), this.declutter_ = e19.declutter ? String(e19.declutter) : void 0, this.renderBuffer_ = e19.renderBuffer === void 0 ? 100 : e19.renderBuffer, this.style_ = null, this.styleFunction_ = void 0, this.setStyle(e19.style), this.updateWhileAnimating_ = e19.updateWhileAnimating !== void 0 && e19.updateWhileAnimating, this.updateWhileInteracting_ = e19.updateWhileInteracting !== void 0 && e19.updateWhileInteracting;
  }
  getDeclutter() {
    return this.declutter_;
  }
  getFeatures(e19) {
    return super.getFeatures(e19);
  }
  getRenderBuffer() {
    return this.renderBuffer_;
  }
  getRenderOrder() {
    return this.get(l4.RENDER_ORDER);
  }
  getStyle() {
    return this.style_;
  }
  getStyleFunction() {
    return this.styleFunction_;
  }
  getUpdateWhileAnimating() {
    return this.updateWhileAnimating_;
  }
  getUpdateWhileInteracting() {
    return this.updateWhileInteracting_;
  }
  renderDeclutter(e19, t7) {
    let n7 = this.getDeclutter();
    if (!n7) return;
    e19.declutter || (e19.declutter = {}), n7 in e19.declutter || (e19.declutter[n7] = new um(9));
    let r7 = this.getRenderer();
    r7 && r7.renderDeclutter(e19, t7);
  }
  setRenderOrder(e19) {
    this.set(l4.RENDER_ORDER, e19);
  }
  setStyle(e19) {
    this.style_ = e19 === void 0 ? ig : e19 ?? null;
    let t7 = (function(e20) {
      if (e20 === void 0) return ig;
      if (!e20) return null;
      if (typeof e20 == `function` || e20 instanceof ng) return e20;
      if (Array.isArray(e20) && e20.length === 0) return [];
      if (Array.isArray(e20) && e20[0] instanceof ng) {
        let t9 = e20.length, n7 = Array(t9);
        for (let r7 = 0; r7 < t9; ++r7) {
          let t10 = e20[r7];
          if (!(t10 instanceof ng)) throw Error(`Expected a list of style instances`);
          n7[r7] = t10;
        }
        return n7;
      }
      return (function(e21, t9) {
        if (t9 ?? (t9 = _0()), !Array.isArray(e21)) return ly([e21], t9);
        let n7 = e21.length;
        if (`style` in e21[0]) {
          let r7 = Array(n7);
          for (let t10 = 0; t10 < n7; ++t10) {
            let n9 = e21[t10];
            if (!(`style` in n9)) throw Error(`Expected a list of rules with a style property`);
            r7[t10] = n9;
          }
          return (function(e23, t10) {
            t10 ?? (t10 = _0());
            let n9 = (function(e24, t11) {
              let n10 = e24.length, r10 = Array(n10);
              for (let i7 = 0; i7 < n10; ++i7) {
                let n11 = e24[i7], a7 = `filter` in n11 && n11.filter !== void 0 ? uv(n11.filter, r0, t11) : cy, o7;
                if (Array.isArray(n11.style)) {
                  let e25 = n11.style.length;
                  o7 = Array(e25);
                  for (let r11 = 0; r11 < e25; ++r11) o7[r11] = uy(n11.style[r11], t11);
                } else o7 = [uy(n11.style, t11)];
                r10[i7] = { filter: a7, styles: o7 };
              }
              return function(t12) {
                let i7 = [], a7 = false;
                for (let o7 = 0; o7 < n10; ++o7) if ((0, r10[o7].filter)(t12) && !(e24[o7].else && a7)) {
                  a7 = true;
                  for (let e25 of r10[o7].styles) {
                    let n11 = e25(t12);
                    n11 && i7.push(n11);
                  }
                }
                return i7;
              };
            })(e23, t10), r9 = lv();
            return function(e24, i7) {
              if (r9.properties = e24.getPropertiesInternal() ?? {}, r9.resolution = i7, t10.featureId) {
                let t11 = e24.getId();
                t11 === void 0 ? r9.featureId = null : r9.featureId = t11;
              }
              if (t10.geometryType) {
                let t11 = e24.getGeometry();
                t11 && (r9.geometryType = cv(t11));
              }
              return n9(r9);
            };
          })(r7, t9);
        }
        return ly(e21, t9);
      })(e20);
    })(e19);
    this.styleFunction_ = e19 === null || t7 === null ? void 0 : (function(e20) {
      let t9;
      if (typeof e20 == `function`) t9 = e20;
      else {
        let n7;
        Array.isArray(e20) ? n7 = e20 : (P(typeof e20.getZIndex == `function`, "Expected an `Style` or an array of `Style`"), n7 = [e20]), t9 = function() {
          return n7;
        };
      }
      return t9;
    })(t7), this.changed();
  }
  setDeclutter(e19) {
    this.declutter_ = e19 ? String(e19) : void 0, this.changed();
  }
}, d4 = class extends u4 {
  constructor(e19) {
    super(e19);
  }
  createRenderer() {
    return new t0(this);
  }
}, f4 = class extends j {
  constructor(e19, t7, n7) {
    super(e19), this.map = t7, this.frameState = n7 === void 0 ? null : n7;
  }
}, p4 = class extends f4 {
  constructor(e19, t7, n7, r7, i7, a7) {
    super(e19, t7, i7), this.originalEvent = n7, this.pixel_ = null, this.coordinate_ = null, this.dragging = r7 !== void 0 && r7, this.activePointers = a7, this.ctrlKey = false;
  }
  get pixel() {
    return this.pixel_ || (this.pixel_ = this.map.getEventPixel(this.originalEvent)), this.pixel_;
  }
  set pixel(e19) {
    this.pixel_ = e19;
  }
  get coordinate() {
    return this.coordinate_ || (this.coordinate_ = this.map.getCoordinateFromPixel(this.pixel)), this.coordinate_;
  }
  set coordinate(e19) {
    this.coordinate_ = e19;
  }
  preventDefault() {
    super.preventDefault(), `preventDefault` in this.originalEvent && this.originalEvent.preventDefault();
  }
  stopPropagation() {
    super.stopPropagation(), `stopPropagation` in this.originalEvent && this.originalEvent.stopPropagation();
  }
}, $ = { SINGLECLICK: `singleclick`, CLICK: h.CLICK, DBLCLICK: h.DBLCLICK, POINTERDRAG: `pointerdrag`, POINTERMOVE: `pointermove`, POINTERDOWN: `pointerdown`, POINTERUP: `pointerup`, POINTEROVER: `pointerover`, POINTEROUT: `pointerout`, POINTERENTER: `pointerenter`, POINTERLEAVE: `pointerleave`, POINTERCANCEL: `pointercancel` }, m4 = { POINTERMOVE: `pointermove`, POINTERDOWN: `pointerdown`, POINTERUP: `pointerup`, POINTEROVER: `pointerover`, POINTEROUT: `pointerout`, POINTERENTER: `pointerenter`, POINTERLEAVE: `pointerleave`, POINTERCANCEL: `pointercancel` }, h4 = class extends M {
  constructor(e19, t7) {
    super(e19), this.map_ = e19, this.clickTimeoutId_, this.emulateClicks_ = false, this.dragging_ = false, this.dragListenerKeys_ = [], this.moveTolerance_ = t7 === void 0 ? 1 : t7, this.down_ = null;
    let n7 = this.map_.getViewport();
    if (!n7) throw Error(`Map viewport is required`);
    this.activePointers_ = [], this.trackedTouches_ = {}, this.element_ = n7, this.pointerdownListenerKey_ = f(n7, m4.POINTERDOWN, this.handlePointerDown_, this), this.originalPointerMoveEvent_, this.relayedListenerKey_ = f(n7, m4.POINTERMOVE, this.relayMoveEvent_, this), this.boundHandleTouchMove_ = this.handleTouchMove_.bind(this), this.element_.addEventListener(h.TOUCHMOVE, this.boundHandleTouchMove_, sl ? { passive: false } : false);
  }
  emulateClick_(e19) {
    let t7 = new p4($.CLICK, this.map_, e19);
    this.dispatchEvent(t7), this.clickTimeoutId_ === void 0 ? this.clickTimeoutId_ = setTimeout(() => {
      this.clickTimeoutId_ = void 0;
      let t9 = new p4($.SINGLECLICK, this.map_, e19);
      this.dispatchEvent(t9);
    }, 250) : (clearTimeout(this.clickTimeoutId_), this.clickTimeoutId_ = void 0, t7 = new p4($.DBLCLICK, this.map_, e19), this.dispatchEvent(t7));
  }
  updateActivePointers_(e19) {
    let t7 = e19.pointerId;
    if (e19.type == $.POINTERUP || e19.type == $.POINTERCANCEL) {
      delete this.trackedTouches_[t7];
      for (let t9 in this.trackedTouches_) if (this.trackedTouches_[t9].target !== e19.target) {
        delete this.trackedTouches_[t9];
        break;
      }
    } else (e19.type == $.POINTERDOWN || e19.type == $.POINTERMOVE) && (this.trackedTouches_[t7] = e19);
    this.activePointers_ = Object.values(this.trackedTouches_);
  }
  handlePointerUp_(e19) {
    this.updateActivePointers_(e19);
    let t7 = new p4($.POINTERUP, this.map_, e19, void 0, void 0, this.activePointers_);
    this.dispatchEvent(t7), this.emulateClicks_ && !t7.defaultPrevented && !this.dragging_ && this.isMouseActionButton_(e19) && this.down_ && this.emulateClick_(this.down_), this.activePointers_.length === 0 && (this.dragListenerKeys_.forEach(m), this.dragListenerKeys_.length = 0, this.dragging_ = false, this.down_ = null);
  }
  isMouseActionButton_(e19) {
    return e19.button === 0;
  }
  handlePointerDown_(e19) {
    this.emulateClicks_ = this.activePointers_.length === 0, this.updateActivePointers_(e19);
    let t7 = new p4($.POINTERDOWN, this.map_, e19, void 0, void 0, this.activePointers_);
    if (this.dispatchEvent(t7), this.down_ = new PointerEvent(e19.type, e19), Object.defineProperty(this.down_, "target", { writable: false, value: e19.target }), this.dragListenerKeys_.length === 0) {
      let e20 = this.map_.getOwnerDocument(), t9 = this.element_;
      if (!t9) return;
      if (this.dragListenerKeys_.push(f(e20, $.POINTERMOVE, this.handlePointerMove_, this), f(e20, $.POINTERUP, this.handlePointerUp_, this), f(t9, $.POINTERCANCEL, this.handlePointerUp_, this)), t9.getRootNode && t9.getRootNode() !== e20) {
        let e21 = t9.getRootNode();
        this.dragListenerKeys_.push(f(e21, $.POINTERUP, this.handlePointerUp_, this));
      }
    }
  }
  handlePointerMove_(e19) {
    if (this.isMoving_(e19)) {
      this.updateActivePointers_(e19), this.dragging_ = true;
      let t7 = new p4($.POINTERDRAG, this.map_, e19, this.dragging_, void 0, this.activePointers_);
      this.dispatchEvent(t7);
    }
  }
  relayMoveEvent_(e19) {
    this.originalPointerMoveEvent_ = e19;
    let t7 = !!(this.down_ && this.isMoving_(e19));
    this.dispatchEvent(new p4($.POINTERMOVE, this.map_, e19, t7));
  }
  handleTouchMove_(e19) {
    let t7 = this.originalPointerMoveEvent_;
    t7 && !t7.defaultPrevented || typeof e19.cancelable == `boolean` && e19.cancelable !== true || e19.preventDefault();
  }
  isMoving_(e19) {
    let t7 = this.down_;
    return this.dragging_ || t7 !== null && (Math.abs(e19.clientX - t7.clientX) > this.moveTolerance_ || Math.abs(e19.clientY - t7.clientY) > this.moveTolerance_);
  }
  disposeInternal() {
    let e19 = this.element_;
    this.relayedListenerKey_ && (this.relayedListenerKey_ = (m(this.relayedListenerKey_), void 0)), e19 && e19.removeEventListener(h.TOUCHMOVE, this.boundHandleTouchMove_), this.pointerdownListenerKey_ && (this.pointerdownListenerKey_ = (m(this.pointerdownListenerKey_), void 0)), this.dragListenerKeys_.forEach(m), this.dragListenerKeys_.length = 0, this.element_ = void 0, super.disposeInternal();
  }
}, g4 = { POSTRENDER: `postrender`, MOVESTART: `movestart`, MOVEEND: `moveend`, LOADSTART: `loadstart`, LOADEND: `loadend` }, _4 = { LAYERGROUP: `layergroup`, SIZE: `size`, TARGET: `target`, VIEW: `view` }, e32 = 1 / 0, t3 = class {
  constructor(e19, t7) {
    this.priorityFunction_ = e19, this.keyFunction_ = t7, this.elements_ = [], this.priorities_ = [], this.queuedElements_ = {};
  }
  clear() {
    this.elements_.length = 0, this.priorities_.length = 0, u(this.queuedElements_);
  }
  dequeue() {
    let e19 = this.elements_, t7 = this.priorities_, n7 = e19[0];
    e19.length == 1 ? (e19.length = 0, t7.length = 0) : (e19[0] = e19.pop(), t7[0] = t7.pop(), this.siftUp_(0));
    let r7 = this.keyFunction_(n7);
    return delete this.queuedElements_[r7], n7;
  }
  enqueue(e19) {
    P(!(this.keyFunction_(e19) in this.queuedElements_), "Tried to enqueue an `element` that was already added to the queue");
    let t7 = this.priorityFunction_(e19);
    return t7 != 1 / 0 && (this.elements_.push(e19), this.priorities_.push(t7), this.queuedElements_[this.keyFunction_(e19)] = true, this.siftDown_(0, this.elements_.length - 1), true);
  }
  getCount() {
    return this.elements_.length;
  }
  getLeftChildIndex_(e19) {
    return e19 * 2 + 1;
  }
  getRightChildIndex_(e19) {
    return e19 * 2 + 2;
  }
  getParentIndex_(e19) {
    return e19 - 1 >> 1;
  }
  heapify_() {
    let e19;
    for (e19 = (this.elements_.length >> 1) - 1; e19 >= 0; e19--) this.siftUp_(e19);
  }
  isEmpty() {
    return this.elements_.length === 0;
  }
  isKeyQueued(e19) {
    return e19 in this.queuedElements_;
  }
  isQueued(e19) {
    return this.isKeyQueued(this.keyFunction_(e19));
  }
  siftUp_(e19) {
    let t7 = this.elements_, n7 = this.priorities_, r7 = t7.length, i7 = t7[e19], a7 = n7[e19], o7 = e19;
    for (; e19 < r7 >> 1; ) {
      let i9 = this.getLeftChildIndex_(e19), a9 = this.getRightChildIndex_(e19), o9 = a9 < r7 && n7[a9] < n7[i9] ? a9 : i9;
      t7[e19] = t7[o9], n7[e19] = n7[o9], e19 = o9;
    }
    t7[e19] = i7, n7[e19] = a7, this.siftDown_(o7, e19);
  }
  siftDown_(e19, t7) {
    let n7 = this.elements_, r7 = this.priorities_, i7 = n7[t7], a7 = r7[t7];
    for (; t7 > e19; ) {
      let e20 = this.getParentIndex_(t7);
      if (r7[e20] > a7) n7[t7] = n7[e20], r7[t7] = r7[e20], t7 = e20;
      else break;
    }
    n7[t7] = i7, r7[t7] = a7;
  }
  reprioritize() {
    let e19 = this.priorityFunction_, t7 = this.elements_, n7 = this.priorities_, r7 = 0, i7 = t7.length, a7, o7, s7;
    for (o7 = 0; o7 < i7; ++o7) a7 = t7[o7], (s7 = e19(a7)) == 1 / 0 ? delete this.queuedElements_[this.keyFunction_(a7)] : (n7[r7] = s7, t7[r7++] = a7);
    t7.length = r7, n7.length = r7, this.heapify_();
  }
}, n3 = class extends t3 {
  constructor(e19, t7) {
    super((t9) => e19.apply(null, t9), (e20) => e20[0].getKey()), this.boundHandleTileChange_ = this.handleTileChange.bind(this), this.tileChangeCallback_ = t7, this.tilesLoading_ = 0, this.tilesLoadingKeys_ = {};
  }
  enqueue(e19) {
    let t7 = super.enqueue(e19);
    return t7 && e19[0].addEventListener(h.CHANGE, this.boundHandleTileChange_), t7;
  }
  getTilesLoading() {
    return this.tilesLoading_;
  }
  handleTileChange(e19) {
    let t7 = e19.target, n7 = t7.getState();
    if (n7 === B.LOADED || n7 === B.ERROR || n7 === B.EMPTY) {
      n7 !== B.ERROR && t7.removeEventListener(h.CHANGE, this.boundHandleTileChange_);
      let e20 = t7.getKey();
      e20 in this.tilesLoadingKeys_ && (delete this.tilesLoadingKeys_[e20], --this.tilesLoading_), this.tileChangeCallback_();
    }
  }
  loadMoreTiles(e19, t7) {
    let n7 = 0;
    for (; this.tilesLoading_ < e19 && n7 < t7 && this.getCount() > 0; ) {
      let e20 = this.dequeue()[0], t9 = e20.getKey();
      e20.getState() === B.IDLE && !(t9 in this.tilesLoadingKeys_) && (this.tilesLoadingKeys_[t9] = true, ++this.tilesLoading_, ++n7, e20.load());
    }
  }
}, r3 = class extends ne {
  constructor(e19) {
    super();
    let t7 = e19.element;
    t7 && !e19.target && !t7.style.pointerEvents && (t7.style.pointerEvents = `auto`), this.element = t7 || null, this.target_ = null, this.map_ = null, this.listenerKeys = [], e19.render && (this.render = e19.render), e19.target && this.setTarget(e19.target);
  }
  disposeInternal() {
    var _a2;
    (_a2 = this.element) == null ? void 0 : _a2.remove(), super.disposeInternal();
  }
  getMap() {
    return this.map_;
  }
  setMap(e19) {
    var _a2;
    this.map_ && ((_a2 = this.element) == null ? void 0 : _a2.remove());
    for (let e20 = 0, t7 = this.listenerKeys.length; e20 < t7; ++e20) m(this.listenerKeys[e20]);
    if (this.listenerKeys.length = 0, this.map_ = e19, e19) {
      let t7 = this.target_ ?? e19.getOverlayContainerStopEvent();
      this.element && t7 && t7.appendChild(this.element), this.render !== k && this.listenerKeys.push(f(e19, g4.POSTRENDER, this.render, this)), e19.render();
    }
  }
  render(e19) {
  }
  setTarget(e19) {
    this.target_ = typeof e19 == `string` ? document.getElementById(e19) : e19;
  }
}, i3 = class extends r3 {
  constructor(e19) {
    e19 || (e19 = {}), super({ element: document.createElement(`div`), render: e19.render, target: e19.target }), this.ulElement_ = document.createElement(`ul`), this.collapsed_ = e19.collapsed === void 0 || e19.collapsed, this.userCollapsed_ = this.collapsed_, this.overrideCollapsible_ = e19.collapsible !== void 0, this.collapsible_ = e19.collapsible === void 0 || e19.collapsible, this.collapsible_ || (this.collapsed_ = false), this.attributions_ = e19.attributions;
    let t7 = e19.className === void 0 ? `ol-attribution` : e19.className, n7 = e19.tipLabel === void 0 ? `Attributions` : e19.tipLabel, r7 = e19.expandClassName === void 0 ? t7 + `-expand` : e19.expandClassName, i7 = e19.collapseLabel === void 0 ? `\u203A` : e19.collapseLabel, a7 = e19.collapseClassName === void 0 ? t7 + `-collapse` : e19.collapseClassName;
    typeof i7 == `string` ? (this.collapseLabel_ = document.createElement(`span`), this.collapseLabel_.textContent = i7, this.collapseLabel_.className = a7) : this.collapseLabel_ = i7;
    let o7 = e19.label === void 0 ? `i` : e19.label;
    typeof o7 == `string` ? (this.label_ = document.createElement(`span`), this.label_.textContent = o7, this.label_.className = r7) : this.label_ = o7;
    let s7 = this.collapsible_ && !this.collapsed_ ? this.collapseLabel_ : this.label_;
    this.toggleButton_ = document.createElement(`button`), this.toggleButton_.setAttribute(`type`, `button`), this.toggleButton_.setAttribute(`aria-expanded`, String(!this.collapsed_)), this.toggleButton_.title = n7, this.toggleButton_.appendChild(s7), this.toggleButton_.addEventListener(h.CLICK, this.handleClick_.bind(this), false);
    let c7 = t7 + ` ` + tf + ` ` + nf + (this.collapsed_ && this.collapsible_ ? ` ` + rf : ``) + (this.collapsible_ ? `` : ` ol-uncollapsible`), l7 = this.element;
    l7.className = c7, l7.appendChild(this.toggleButton_), l7.appendChild(this.ulElement_), this.renderedAttributions_ = [], this.renderedVisible_ = true;
  }
  collectSourceAttributions_(e19) {
    let t7 = this.getMap();
    if (!t7) return [];
    let n7 = t7.getAllLayers(), r7 = new Set(n7.flatMap((t9) => t9.getAttributions(e19)));
    if (this.attributions_ !== void 0 && (Array.isArray(this.attributions_) ? this.attributions_.forEach((e20) => r7.add(e20)) : r7.add(this.attributions_)), !this.overrideCollapsible_) {
      let e20 = !n7.some((e21) => {
        var _a2;
        return ((_a2 = e21.getSource()) == null ? void 0 : _a2.getAttributionsCollapsible()) === false;
      });
      this.setCollapsible(e20);
    }
    return Array.from(r7);
  }
  async updateElement_(e19) {
    let t7 = this.element;
    if (!t7) return;
    if (!e19) {
      this.renderedVisible_ && (this.renderedVisible_ = (t7.style.display = `none`, false));
      return;
    }
    let n7 = await Promise.all(this.collectSourceAttributions_(e19).map((e20) => (function(e21) {
      return (function() {
        let t9;
        try {
          t9 = e21();
        } catch (e23) {
          return Promise.reject(e23);
        }
        return E(t9) ? t9 : Promise.resolve(t9);
      })();
    })(() => e20))), r7 = n7.length > 0;
    if (this.renderedVisible_ != r7 && (t7.style.display = r7 ? `` : `none`, this.renderedVisible_ = r7), !S(n7, this.renderedAttributions_)) {
      {
        let e20 = this.ulElement_;
        for (; e20.lastChild; ) e20.lastChild.remove();
      }
      for (let e20 = 0, t9 = n7.length; e20 < t9; ++e20) {
        let t10 = document.createElement(`li`);
        t10.innerHTML = n7[e20], this.ulElement_.appendChild(t10);
      }
      this.renderedAttributions_ = n7;
    }
  }
  handleClick_(e19) {
    e19.preventDefault(), this.handleToggle_(), this.userCollapsed_ = this.collapsed_;
  }
  handleToggle_() {
    let e19 = this.element;
    e19 && (e19.classList.toggle(rf), this.collapsed_ ? gl(this.collapseLabel_, this.label_) : gl(this.label_, this.collapseLabel_), this.collapsed_ = !this.collapsed_, this.toggleButton_.setAttribute(`aria-expanded`, String(!this.collapsed_)));
  }
  getCollapsible() {
    return this.collapsible_;
  }
  setCollapsible(e19) {
    if (this.collapsible_ === e19) return;
    this.collapsible_ = e19;
    let t7 = this.element;
    t7 && (t7.classList.toggle(`ol-uncollapsible`), this.userCollapsed_ && this.handleToggle_());
  }
  setCollapsed(e19) {
    this.userCollapsed_ = e19, this.collapsible_ && this.collapsed_ !== e19 && this.handleToggle_();
  }
  getCollapsed() {
    return this.collapsed_;
  }
  render(e19) {
    this.updateElement_(e19.frameState);
  }
}, a3 = class extends r3 {
  constructor(e19) {
    e19 || (e19 = {}), super({ element: document.createElement(`div`), render: e19.render, target: e19.target });
    let t7 = e19.className === void 0 ? `ol-rotate` : e19.className, n7 = e19.label === void 0 ? `\u21E7` : e19.label, r7 = e19.compassClassName === void 0 ? `ol-compass` : e19.compassClassName;
    this.label_, typeof n7 == `string` ? (this.label_ = document.createElement(`span`), this.label_.className = r7, this.label_.textContent = n7) : (this.label_ = n7, this.label_.classList.add(r7));
    let i7 = e19.tipLabel ? e19.tipLabel : `Reset rotation`, a7 = document.createElement(`button`);
    a7.className = t7 + `-reset`, a7.setAttribute(`type`, `button`), a7.title = i7, a7.appendChild(this.label_), a7.addEventListener(h.CLICK, this.handleClick_.bind(this), false);
    let o7 = t7 + ` ` + tf + ` ` + nf, s7 = this.element;
    s7.className = o7, s7.appendChild(a7), this.callResetNorth_ = e19.resetNorth ? e19.resetNorth : void 0, this.duration_ = e19.duration === void 0 ? 250 : e19.duration, this.autoHide_ = e19.autoHide === void 0 || e19.autoHide, this.rotation_ = void 0, this.autoHide_ && this.element.classList.add(ef);
  }
  handleClick_(e19) {
    e19.preventDefault(), this.callResetNorth_ === void 0 ? this.resetNorth_() : this.callResetNorth_();
  }
  resetNorth_() {
    let e19 = this.getMap();
    if (!e19) return;
    let t7 = e19.getView();
    if (!t7) return;
    let n7 = t7.getRotation();
    n7 !== void 0 && (this.duration_ > 0 && n7 % (2 * Math.PI) != 0 ? t7.animate({ rotation: 0, duration: this.duration_, easing: ll }) : t7.setRotation(0));
  }
  render(e19) {
    let t7 = e19.frameState;
    if (!t7) return;
    let n7 = t7.viewState.rotation;
    if (n7 != this.rotation_) {
      let e20 = `rotate(` + n7 + `rad)`, t9 = this.element;
      if (this.autoHide_ && t9) {
        let e21 = t9.classList.contains(ef);
        !e21 && n7 === 0 ? t9.classList.add(ef) : e21 && n7 !== 0 && t9.classList.remove(ef);
      }
      this.label_.style.transform = e20;
    }
    this.rotation_ = n7;
  }
}, o3 = class extends r3 {
  constructor(e19) {
    e19 || (e19 = {}), super({ element: document.createElement(`div`), target: e19.target });
    let t7 = e19.className === void 0 ? `ol-zoom` : e19.className, n7 = e19.delta === void 0 ? 1 : e19.delta, r7 = e19.zoomInClassName === void 0 ? t7 + `-in` : e19.zoomInClassName, i7 = e19.zoomOutClassName === void 0 ? t7 + `-out` : e19.zoomOutClassName, a7 = e19.zoomInLabel === void 0 ? `+` : e19.zoomInLabel, o7 = e19.zoomOutLabel === void 0 ? `\u2013` : e19.zoomOutLabel, s7 = e19.zoomInTipLabel === void 0 ? `Zoom in` : e19.zoomInTipLabel, c7 = e19.zoomOutTipLabel === void 0 ? `Zoom out` : e19.zoomOutTipLabel, l7 = document.createElement(`button`);
    l7.className = r7, l7.setAttribute(`type`, `button`), l7.title = s7, l7.appendChild(typeof a7 == `string` ? document.createTextNode(a7) : a7), l7.addEventListener(h.CLICK, this.handleClick_.bind(this, n7), false);
    let u7 = document.createElement(`button`);
    u7.className = i7, u7.setAttribute(`type`, `button`), u7.title = c7, u7.appendChild(typeof o7 == `string` ? document.createTextNode(o7) : o7), u7.addEventListener(h.CLICK, this.handleClick_.bind(this, -n7), false);
    let d7 = t7 + ` ` + tf + ` ` + nf, f7 = this.element;
    f7.className = d7, f7.appendChild(l7), f7.appendChild(u7), this.duration_ = e19.duration === void 0 ? 250 : e19.duration;
  }
  handleClick_(e19, t7) {
    t7.preventDefault(), this.zoomByDelta_(e19);
  }
  zoomByDelta_(e19) {
    let t7 = this.getMap();
    if (!t7) return;
    let n7 = t7.getView();
    if (!n7) return;
    let r7 = n7.getZoom();
    if (r7 !== void 0) {
      let t9 = n7.getConstrainedZoom(r7 + e19);
      if (t9 === void 0) return;
      this.duration_ > 0 ? (n7.getAnimating() && n7.cancelAnimations(), n7.animate({ zoom: t9, duration: this.duration_, easing: ll })) : n7.setZoom(t9);
    }
  }
}, s3 = { ACTIVE: `active` }, c3 = class extends ne {
  constructor(e19) {
    super(), this.on, this.once, this.un, e19 && e19.handleEvent && (this.handleEvent = e19.handleEvent), this.map_ = null, this.setActive(true);
  }
  getActive() {
    return this.get(s3.ACTIVE);
  }
  getMap() {
    return this.map_;
  }
  handleEvent(e19) {
    return true;
  }
  setActive(e19) {
    this.set(s3.ACTIVE, e19);
  }
  setMap(e19) {
    this.map_ = e19;
  }
};
function l3(e19, t7, n7, r7) {
  let i7 = e19.getZoom();
  if (i7 === void 0) return;
  let a7 = e19.getConstrainedZoom(i7 + t7);
  if (a7 === void 0) return;
  let o7 = e19.getResolutionForZoom(a7);
  o7 !== void 0 && (e19.getAnimating() && e19.cancelAnimations(), e19.animate({ resolution: o7, anchor: n7, duration: r7 === void 0 ? 250 : r7, easing: ll }));
}
var u3 = class extends c3 {
  constructor(e19) {
    super(), e19 || (e19 = {}), this.delta_ = e19.delta ? e19.delta : 1, this.duration_ = e19.duration === void 0 ? 250 : e19.duration;
  }
  handleEvent(e19) {
    let t7 = false;
    if (e19.type == $.DBLCLICK) {
      let n7 = e19.originalEvent, r7 = e19.map, i7 = e19.coordinate, a7 = n7.shiftKey ? -this.delta_ : this.delta_;
      l3(r7.getView(), a7, i7, this.duration_), n7.preventDefault(), t7 = true;
    }
    return !t7;
  }
};
function d3(e19) {
  let t7 = arguments;
  return function(e20) {
    let n7 = true;
    for (let r7 = 0, i7 = t7.length; r7 < i7 && (n7 && (n7 = t7[r7](e20))); ++r7) ;
    return n7;
  };
}
var f3 = function(e19) {
  let t7 = e19.originalEvent;
  return t7.altKey && !(t7.metaKey || t7.ctrlKey) && t7.shiftKey;
}, p3 = function(e19) {
  let t7 = e19.map.getTargetElement();
  if (!t7) return false;
  let n7 = t7.getRootNode(), r7 = e19.map.getOwnerDocument().activeElement;
  return n7 instanceof ShadowRoot ? n7.host.contains(r7) : t7.contains(r7);
}, m3 = function(e19) {
  let t7 = e19.map.getTargetElement();
  if (!t7) return true;
  let n7 = t7.getRootNode();
  return !(n7 instanceof ShadowRoot ? n7.host : t7).hasAttribute(`tabindex`) || p3(e19);
}, h3 = D, g3 = function(e19) {
  let t7 = e19.originalEvent;
  return `pointerId` in t7 && t7.button == 0 && !(nl && rl && t7.ctrlKey);
}, _3 = function(e19) {
  let t7 = e19.originalEvent;
  return !t7.altKey && !(t7.metaKey || t7.ctrlKey) && !t7.shiftKey;
}, e62 = function(e19) {
  let t7 = e19.originalEvent;
  return rl ? t7.metaKey : t7.ctrlKey;
}, t6 = function(e19) {
  let t7 = e19.originalEvent;
  return !t7.altKey && !(t7.metaKey || t7.ctrlKey) && t7.shiftKey;
}, n6 = function(e19) {
  let t7 = e19.originalEvent, n7 = t7.target.tagName;
  return n7 !== `INPUT` && n7 !== `SELECT` && n7 !== `TEXTAREA` && !t7.target.isContentEditable;
}, r6 = function(e19) {
  let t7 = e19.originalEvent;
  return `pointerId` in t7 && t7.pointerType == `mouse`;
}, i6 = function(e19) {
  let t7 = e19.originalEvent;
  return `pointerId` in t7 && t7.isPrimary && t7.button === 0;
}, a6 = class extends c3 {
  constructor(e19) {
    e19 || (e19 = {}), super(e19), e19.handleDownEvent && (this.handleDownEvent = e19.handleDownEvent), e19.handleDragEvent && (this.handleDragEvent = e19.handleDragEvent), e19.handleMoveEvent && (this.handleMoveEvent = e19.handleMoveEvent), e19.handleUpEvent && (this.handleUpEvent = e19.handleUpEvent), e19.stopDown && (this.stopDown = e19.stopDown), this.handlingDownUpSequence = false, this.targetPointers = [];
  }
  getPointerCount() {
    return this.targetPointers.length;
  }
  handleDownEvent(e19) {
    return false;
  }
  handleDragEvent(e19) {
  }
  handleEvent(e19) {
    if (!e19.originalEvent) return true;
    let t7 = false;
    if (this.updateTrackedPointers_(e19), this.handlingDownUpSequence) {
      if (e19.type == $.POINTERDRAG) this.handleDragEvent(e19), e19.originalEvent.preventDefault();
      else if (e19.type == $.POINTERUP) {
        let t9 = this.handleUpEvent(e19);
        this.handlingDownUpSequence = t9 && this.targetPointers.length > 0;
      }
    } else if (e19.type == $.POINTERDOWN) {
      let n7 = this.handleDownEvent(e19);
      this.handlingDownUpSequence = n7, t7 = this.stopDown(n7);
    } else e19.type == $.POINTERMOVE && this.handleMoveEvent(e19);
    return !t7;
  }
  handleMoveEvent(e19) {
  }
  handleUpEvent(e19) {
    return false;
  }
  stopDown(e19) {
    return e19;
  }
  updateTrackedPointers_(e19) {
    e19.activePointers && (this.targetPointers = e19.activePointers);
  }
};
function o6(e19) {
  let t7 = e19.length, n7 = 0, r7 = 0;
  for (let i7 = 0; i7 < t7; i7++) n7 += e19[i7].clientX, r7 += e19[i7].clientY;
  return { clientX: n7 / t7, clientY: r7 / t7 };
}
var s6 = class extends a6 {
  constructor(e19) {
    super({ stopDown: O }), e19 || (e19 = {}), this.kinetic_ = e19.kinetic, this.lastCentroid = null, this.lastPointersCount_, this.panning_ = false;
    let t7 = e19.condition ? e19.condition : d3(_3, i6);
    this.condition_ = e19.onFocusOnly ? d3(m3, t7) : t7, this.noKinetic_ = false;
  }
  handleDragEvent(e19) {
    let t7 = e19.map;
    this.panning_ || (this.panning_ = true, t7.getView().beginInteraction());
    let n7 = this.targetPointers, r7 = t7.getEventPixel(o6(n7));
    if (n7.length == this.lastPointersCount_) {
      if (this.kinetic_ && this.kinetic_.update(r7[0], r7[1]), this.lastCentroid) {
        let t9 = [this.lastCentroid[0] - r7[0], r7[1] - this.lastCentroid[1]], n9 = e19.map.getView(), i7 = n9.getResolution();
        i7 !== void 0 && ((function(e20, t10) {
          return e20[0] *= t10, e20[1] *= t10, e20;
        })(t9, i7), rr(t9, n9.getRotation()), n9.adjustCenterInternal(t9));
      }
    } else this.kinetic_ && this.kinetic_.begin();
    this.lastCentroid = r7, this.lastPointersCount_ = n7.length, e19.originalEvent.preventDefault();
  }
  handleUpEvent(e19) {
    let t7 = e19.map, n7 = t7.getView();
    if (this.targetPointers.length === 0) {
      if (!this.noKinetic_ && this.kinetic_ && this.kinetic_.end()) {
        let e20 = this.kinetic_.getDistance(), r7 = this.kinetic_.getAngle(), i7 = n7.getCenterInternal();
        if (i7) {
          let a7 = t7.getPixelFromCoordinateInternal(i7), o7 = t7.getCoordinateFromPixelInternal([a7[0] - e20 * Math.cos(r7), a7[1] - e20 * Math.sin(r7)]);
          n7.animateInternal({ center: n7.getConstrainedCenter(o7), duration: 500, easing: ll });
        }
      }
      return this.panning_ && (this.panning_ = false, n7.endInteraction()), false;
    }
    return this.kinetic_ && this.kinetic_.begin(), this.lastCentroid = null, true;
  }
  handleDownEvent(e19) {
    if (this.targetPointers.length > 0 && this.condition_(e19)) {
      let t7 = e19.map.getView();
      return this.lastCentroid = null, t7.getAnimating() && t7.cancelAnimations(), this.kinetic_ && this.kinetic_.begin(), this.noKinetic_ = this.targetPointers.length > 1, true;
    }
    return false;
  }
}, c6 = class extends a6 {
  constructor(e19) {
    e19 || (e19 = {}), super({ stopDown: O }), this.condition_ = e19.condition ? e19.condition : f3, this.lastAngle_ = void 0, this.duration_ = e19.duration === void 0 ? 250 : e19.duration;
  }
  handleDragEvent(e19) {
    if (!r6(e19)) return;
    let t7 = e19.map, n7 = t7.getView();
    if (n7.getConstraints().rotation === _2) return;
    let r7 = t7.getSize();
    if (!r7) return;
    let i7 = e19.pixel, a7 = Math.atan2(r7[1] / 2 - i7[1], i7[0] - r7[0] / 2);
    if (this.lastAngle_ !== void 0) {
      let e20 = a7 - this.lastAngle_;
      n7.adjustRotationInternal(-e20);
    }
    this.lastAngle_ = a7;
  }
  handleUpEvent(e19) {
    return !r6(e19) || (e19.map.getView().endInteraction(this.duration_), false);
  }
  handleDownEvent(e19) {
    return r6(e19) && g3(e19) && this.condition_(e19) ? (e19.map.getView().beginInteraction(), this.lastAngle_ = void 0, true) : false;
  }
}, l6 = class extends g {
  constructor(e19) {
    super(), this.geometry_ = null, this.element_ = document.createElement(`div`), this.element_.style.position = `absolute`, this.element_.style.pointerEvents = `auto`, this.element_.className = `ol-box ` + e19, this.map_ = null, this.startPixel_ = null, this.endPixel_ = null;
  }
  disposeInternal() {
    this.setMap(null);
  }
  render_() {
    let e19 = this.startPixel_, t7 = this.endPixel_;
    if (!e19 || !t7) return;
    let n7 = this.element_.style;
    n7.left = Math.min(e19[0], t7[0]) + `px`, n7.top = Math.min(e19[1], t7[1]) + `px`, n7.width = Math.abs(t7[0] - e19[0]) + `px`, n7.height = Math.abs(t7[1] - e19[1]) + `px`;
  }
  setMap(e19) {
    if (this.map_) {
      let e20 = this.map_.getOverlayContainer();
      e20 && e20.removeChild(this.element_);
      let t7 = this.element_.style;
      t7.left = `inherit`, t7.top = `inherit`, t7.width = `inherit`, t7.height = `inherit`;
    }
    if (this.map_ = e19, this.map_) {
      let e20 = this.map_.getOverlayContainer();
      e20 && e20.appendChild(this.element_);
    }
  }
  setPixels(e19, t7) {
    this.startPixel_ = e19, this.endPixel_ = t7, this.createOrUpdateGeometry(), this.render_();
  }
  createOrUpdateGeometry() {
    if (!this.map_) return;
    let e19 = this.startPixel_, t7 = this.endPixel_;
    if (!e19 || !t7) return;
    let n7 = [e19, [e19[0], t7[1]], t7, [t7[0], e19[1]]], r7 = this.map_, i7 = n7.map((e20) => r7.getCoordinateFromPixelInternal(e20)), a7 = i7[0];
    a7 && (i7[4] = a7.slice(), this.geometry_ ? this.geometry_.setCoordinates([i7]) : this.geometry_ = new _c([i7]));
  }
  getGeometry() {
    return this.geometry_;
  }
}, u6 = { BOXSTART: `boxstart`, BOXDRAG: `boxdrag`, BOXEND: `boxend`, BOXCANCEL: `boxcancel` }, d6 = class extends j {
  constructor(e19, t7, n7) {
    super(e19), this.coordinate = t7, this.mapBrowserEvent = n7;
  }
}, f6 = class extends a6 {
  constructor(e19) {
    super(), this.on, this.once, this.un, e19 ?? (e19 = {}), this.box_ = new l6(e19.className || `ol-dragbox`), this.minArea_ = e19.minArea ?? 64, e19.onBoxEnd && (this.onBoxEnd = e19.onBoxEnd), this.startPixel_ = null, this.condition_ = e19.condition ?? g3, this.boxEndCondition_ = e19.boxEndCondition ?? this.defaultBoxEndCondition;
  }
  defaultBoxEndCondition(e19, t7, n7) {
    let r7 = n7[0] - t7[0], i7 = n7[1] - t7[1];
    return r7 * r7 + i7 * i7 >= this.minArea_;
  }
  getGeometry() {
    return this.box_.getGeometry();
  }
  handleDragEvent(e19) {
    this.startPixel_ && (this.box_.setPixels(this.startPixel_, e19.pixel), this.dispatchEvent(new d6(u6.BOXDRAG, e19.coordinate, e19)));
  }
  handleUpEvent(e19) {
    if (!this.startPixel_) return false;
    let t7 = this.boxEndCondition_(e19, this.startPixel_, e19.pixel);
    return t7 && this.onBoxEnd(e19), this.dispatchEvent(new d6(t7 ? u6.BOXEND : u6.BOXCANCEL, e19.coordinate, e19)), this.box_.setMap(null), this.startPixel_ = null, false;
  }
  handleDownEvent(e19) {
    return this.condition_(e19) ? (this.startPixel_ = e19.pixel, this.box_.setMap(e19.map), this.box_.setPixels(this.startPixel_, this.startPixel_), this.dispatchEvent(new d6(u6.BOXSTART, e19.coordinate, e19)), true) : false;
  }
  onBoxEnd(e19) {
  }
  setActive(e19) {
    e19 || (this.box_.setMap(null), this.startPixel_ && (this.startPixel_ = (this.dispatchEvent(new d6(u6.BOXCANCEL, this.startPixel_, null)), null))), super.setActive(e19);
  }
  setMap(e19) {
    this.getMap() && (this.box_.setMap(null), this.startPixel_ && (this.startPixel_ = (this.dispatchEvent(new d6(u6.BOXCANCEL, this.startPixel_, null)), null))), super.setMap(e19);
  }
}, p6 = class extends f6 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = e19.condition ? e19.condition : t6;
    super({ condition: t7, className: e19.className || `ol-dragzoom`, minArea: e19.minArea }), this.duration_ = e19.duration === void 0 ? 200 : e19.duration, this.out_ = e19.out !== void 0 && e19.out;
  }
  onBoxEnd(e19) {
    let t7 = this.getMap();
    if (!t7) return;
    let n7 = t7.getView(), r7 = this.getGeometry();
    if (this.out_) {
      let e20 = n7.rotatedExtentForGeometry(r7), t9 = n7.getResolutionForExtentInternal(e20), i7 = n7.getResolution();
      if (t9 === void 0 || i7 === void 0) return;
      let a7 = i7 / t9;
      (r7 = r7.clone()).scale(a7 * a7);
    }
    n7.fitInternal(r7, { duration: this.duration_, easing: ll });
  }
}, m6 = { LEFT: `ArrowLeft`, UP: `ArrowUp`, RIGHT: `ArrowRight`, DOWN: `ArrowDown` }, h6 = class extends c3 {
  constructor(e19) {
    super(), e19 || (e19 = {}), this.defaultCondition_ = function(e20) {
      return _3(e20) && n6(e20);
    }, this.condition_ = e19.condition === void 0 ? this.defaultCondition_ : e19.condition, this.duration_ = e19.duration === void 0 ? 100 : e19.duration, this.pixelDelta_ = e19.pixelDelta === void 0 ? 128 : e19.pixelDelta;
  }
  handleEvent(e19) {
    let t7 = false;
    if (e19.type == h.KEYDOWN) {
      let n7 = e19.originalEvent, r7 = n7.key;
      if (this.condition_(e19) && (r7 == m6.DOWN || r7 == m6.LEFT || r7 == m6.RIGHT || r7 == m6.UP)) {
        let i7 = e19.map.getView(), a7 = i7.getResolution();
        if (a7 === void 0) return true;
        let o7 = a7 * this.pixelDelta_, s7 = 0, c7 = 0;
        r7 == m6.DOWN ? c7 = -o7 : r7 == m6.LEFT ? s7 = -o7 : r7 == m6.RIGHT ? s7 = o7 : c7 = o7;
        let l7 = [s7, c7];
        rr(l7, i7.getRotation()), (function(e20, t9, n9) {
          let r9 = e20.getCenterInternal();
          if (r9) {
            let i9 = [r9[0] + t9[0], r9[1] + t9[1]];
            e20.animateInternal({ duration: n9 === void 0 ? 250 : n9, easing: dl, center: e20.getConstrainedCenter(i9) });
          }
        })(i7, l7, this.duration_), n7.preventDefault(), t7 = true;
      }
    }
    return !t7;
  }
}, g6 = class extends c3 {
  constructor(e19) {
    super(), e19 || (e19 = {}), this.condition_ = e19.condition ? e19.condition : function(e20) {
      return !e62(e20) && n6(e20);
    }, this.delta_ = e19.delta ? e19.delta : 1, this.duration_ = e19.duration === void 0 ? 100 : e19.duration;
  }
  handleEvent(e19) {
    let t7 = false;
    if (e19.type == h.KEYDOWN || e19.type == h.KEYPRESS) {
      let n7 = e19.originalEvent, r7 = n7.key;
      if (this.condition_(e19) && (r7 === `+` || r7 === `-`)) {
        let i7 = e19.map, a7 = r7 === `+` ? this.delta_ : -this.delta_;
        l3(i7.getView(), a7, void 0, this.duration_), n7.preventDefault(), t7 = true;
      }
    }
    return !t7;
  }
}, _6 = 40, eb = 300, tb = 3, nb = class extends c3 {
  constructor(e19) {
    e19 || (e19 = {}), super(e19), this.totalDelta_ = 0, this.lastDelta_ = 0, this.maxDelta_ = e19.maxDelta === void 0 ? 1 : e19.maxDelta, this.duration_ = e19.duration === void 0 ? 250 : e19.duration, this.timeout_ = e19.timeout === void 0 ? 80 : e19.timeout, this.useAnchor_ = e19.useAnchor === void 0 || e19.useAnchor, this.constrainResolution_ = e19.constrainResolution !== void 0 && e19.constrainResolution;
    let t7 = e19.condition ? e19.condition : h3;
    this.condition_ = e19.onFocusOnly ? d3(m3, t7) : t7, this.lastAnchor_ = null, this.startTime_ = void 0, this.timeoutId_, this.mode_ = void 0, this.trackpadEventGap_ = 400, this.trackpadTimeoutId_, this.deltaPerZoom_ = 300;
  }
  endInteraction_() {
    this.trackpadTimeoutId_ = void 0;
    let e19 = this.getMap();
    if (!e19) return;
    let t7 = e19.getView(), n7 = this.lastDelta_ ? this.lastDelta_ > 0 ? 1 : -1 : 0;
    t7.endInteraction(this.constrainResolution_ || t7.getConstrainResolution() ? 100 : void 0, n7, this.lastAnchor_ ? e19.getCoordinateFromPixel(this.lastAnchor_) : void 0);
  }
  handleEvent(e19) {
    if (!this.condition_(e19) || e19.type !== h.WHEEL) return true;
    let t7 = e19.map, n7 = e19.originalEvent;
    n7.preventDefault();
    let r7 = n7.ctrlKey && !e19.ctrlKey;
    this.useAnchor_ && (this.lastAnchor_ = e19.pixel);
    let i7 = n7.deltaY;
    switch (n7.deltaMode) {
      case WheelEvent.DOM_DELTA_LINE:
        i7 *= _6;
        break;
      case WheelEvent.DOM_DELTA_PAGE:
        i7 *= eb;
    }
    if (i7 === 0) return false;
    this.lastDelta_ = i7;
    let a7 = Date.now();
    this.startTime_ === void 0 && (this.startTime_ = a7), (!this.mode_ || a7 - this.startTime_ > this.trackpadEventGap_) && (this.mode_ = Math.abs(i7) < 4 ? `trackpad` : `wheel`);
    let o7 = t7.getView();
    if (this.mode_ === `trackpad`) return this.trackpadTimeoutId_ ? clearTimeout(this.trackpadTimeoutId_) : (o7.getAnimating() && o7.cancelAnimations(), o7.beginInteraction()), this.trackpadTimeoutId_ = setTimeout(this.endInteraction_.bind(this), this.timeout_), r7 && (i7 *= tb), o7.adjustZoom(-i7 / this.deltaPerZoom_, this.lastAnchor_ ? t7.getCoordinateFromPixel(this.lastAnchor_) : void 0), this.startTime_ = a7, false;
    this.totalDelta_ += i7;
    let s7 = Math.max(this.timeout_ - (a7 - this.startTime_), 0);
    return clearTimeout(this.timeoutId_), this.timeoutId_ = setTimeout(this.handleWheelZoom_.bind(this, t7), s7), false;
  }
  handleWheelZoom_(e19) {
    let t7 = e19.getView();
    t7.getAnimating() && t7.cancelAnimations();
    let n7 = -L(this.totalDelta_, -this.maxDelta_ * this.deltaPerZoom_, this.maxDelta_ * this.deltaPerZoom_) / this.deltaPerZoom_;
    (t7.getConstrainResolution() || this.constrainResolution_) && (n7 = n7 ? n7 > 0 ? 1 : -1 : 0), l3(t7, n7, this.lastAnchor_ ? e19.getCoordinateFromPixel(this.lastAnchor_) : void 0, this.duration_), this.mode_ = void 0, this.totalDelta_ = 0, this.lastAnchor_ = null, this.startTime_ = void 0, this.timeoutId_ = void 0;
  }
  setMouseAnchor(e19) {
    this.useAnchor_ = e19, e19 || (this.lastAnchor_ = null);
  }
}, rb = class extends a6 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = e19;
    t7.stopDown || (t7.stopDown = O), super(t7), this.anchor_ = null, this.lastAngle_ = void 0, this.rotating_ = false, this.rotationDelta_ = 0, this.threshold_ = e19.threshold === void 0 ? 0.3 : e19.threshold, this.duration_ = e19.duration === void 0 ? 250 : e19.duration;
  }
  handleDragEvent(e19) {
    let t7 = 0, n7 = this.targetPointers[0], r7 = this.targetPointers[1], i7 = Math.atan2(r7.clientY - n7.clientY, r7.clientX - n7.clientX);
    if (this.lastAngle_ !== void 0) {
      let e20 = i7 - this.lastAngle_;
      this.rotationDelta_ += e20, !this.rotating_ && Math.abs(this.rotationDelta_) > this.threshold_ && (this.rotating_ = true), t7 = e20;
    }
    this.lastAngle_ = i7;
    let a7 = e19.map, o7 = a7.getView();
    o7.getConstraints().rotation !== _2 && (this.anchor_ = a7.getCoordinateFromPixelInternal(a7.getEventPixel(o6(this.targetPointers))) ?? null, this.rotating_ && (a7.render(), o7.adjustRotationInternal(t7, this.anchor_ ?? void 0)));
  }
  handleUpEvent(e19) {
    return this.targetPointers.length < 2 ? (e19.map.getView().endInteraction(this.duration_), false) : true;
  }
  handleDownEvent(e19) {
    if (this.targetPointers.length >= 2) {
      let t7 = e19.map;
      return this.anchor_ = null, this.lastAngle_ = void 0, this.rotating_ = false, this.rotationDelta_ = 0, this.handlingDownUpSequence || t7.getView().beginInteraction(), true;
    }
    return false;
  }
}, ib = class extends a6 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = e19;
    t7.stopDown || (t7.stopDown = O), super(t7), this.anchor_ = null, this.duration_ = e19.duration === void 0 ? 400 : e19.duration, this.lastDistance_ = void 0, this.lastScaleDelta_ = 1;
  }
  handleDragEvent(e19) {
    let t7 = 1, n7 = this.targetPointers[0], r7 = this.targetPointers[1], i7 = n7.clientX - r7.clientX, a7 = n7.clientY - r7.clientY, o7 = Math.sqrt(i7 * i7 + a7 * a7);
    this.lastDistance_ !== void 0 && (t7 = this.lastDistance_ / o7), this.lastDistance_ = o7;
    let s7 = e19.map, c7 = s7.getView();
    t7 != 1 && (this.lastScaleDelta_ = t7), this.anchor_ = s7.getCoordinateFromPixelInternal(s7.getEventPixel(o6(this.targetPointers))) ?? null, s7.render(), c7.adjustResolutionInternal(t7, this.anchor_ ?? void 0);
  }
  handleUpEvent(e19) {
    if (this.targetPointers.length < 2) {
      let t7 = e19.map.getView(), n7 = this.lastScaleDelta_ > 1 ? 1 : -1;
      return t7.endInteraction(this.duration_, n7), false;
    }
    return true;
  }
  handleDownEvent(e19) {
    if (this.targetPointers.length >= 2) {
      let t7 = e19.map;
      return this.anchor_ = null, this.lastDistance_ = void 0, this.lastScaleDelta_ = 1, this.handlingDownUpSequence || t7.getView().beginInteraction(), true;
    }
    return false;
  }
}, ab = { ADDLAYER: `addlayer`, REMOVELAYER: `removelayer` }, ob = class extends j {
  constructor(e19, t7) {
    super(e19), this.layer = t7;
  }
}, sb = { LAYERS: `layers` }, cb = class e15 extends o4 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = Object.assign({}, e19);
    delete t7.layers;
    let n7 = e19.layers;
    super(t7), this.on, this.once, this.un, this.layersListenerKeys_ = [], this.listenerKeys_ = {}, this.addChangeListener(sb.LAYERS, this.handleLayersChanged_), n7 ? Array.isArray(n7) ? n7 = new N(n7.slice(), { unique: true }) : P(typeof n7.getArray == `function`, "Expected `layers` to be an array or a `Collection`") : n7 = new N(void 0, { unique: true }), this.setLayers(n7);
  }
  handleLayerChange_() {
    this.changed();
  }
  handleLayersChanged_() {
    this.layersListenerKeys_.forEach(m), this.layersListenerKeys_.length = 0;
    let e19 = this.getLayers();
    this.layersListenerKeys_.push(f(e19, c.ADD, this.handleLayersAdd_, this), f(e19, c.REMOVE, this.handleLayersRemove_, this));
    for (let e20 in this.listenerKeys_) this.listenerKeys_[e20].forEach(m);
    u(this.listenerKeys_);
    let t7 = e19.getArray();
    for (let e20 = 0, n7 = t7.length; e20 < n7; e20++) {
      let n9 = t7[e20];
      this.registerLayerListeners_(n9), this.dispatchEvent(new ob(ab.ADDLAYER, n9));
    }
    this.changed();
  }
  registerLayerListeners_(t7) {
    let n7 = [f(t7, l.PROPERTYCHANGE, this.handleLayerChange_, this), f(t7, h.CHANGE, this.handleLayerChange_, this)];
    t7 instanceof e15 && n7.push(f(t7, ab.ADDLAYER, this.handleLayerGroupAdd_, this), f(t7, ab.REMOVELAYER, this.handleLayerGroupRemove_, this)), this.listenerKeys_[T(t7)] = n7;
  }
  handleLayerGroupAdd_(e19) {
    this.dispatchEvent(new ob(ab.ADDLAYER, e19.layer));
  }
  handleLayerGroupRemove_(e19) {
    this.dispatchEvent(new ob(ab.REMOVELAYER, e19.layer));
  }
  handleLayersAdd_(e19) {
    let t7 = e19.element;
    this.registerLayerListeners_(t7), this.dispatchEvent(new ob(ab.ADDLAYER, t7)), this.changed();
  }
  handleLayersRemove_(e19) {
    let t7 = e19.element, n7 = T(t7);
    this.listenerKeys_[n7].forEach(m), delete this.listenerKeys_[n7], this.dispatchEvent(new ob(ab.REMOVELAYER, t7)), this.changed();
  }
  getLayers() {
    return this.get(sb.LAYERS);
  }
  setLayers(e19) {
    let t7 = this.getLayers();
    if (t7) {
      let e20 = t7.getArray();
      for (let t9 = 0, n7 = e20.length; t9 < n7; ++t9) this.dispatchEvent(new ob(ab.REMOVELAYER, e20[t9]));
    }
    this.set(sb.LAYERS, e19);
  }
  getLayersArray(e19) {
    return e19 = e19 === void 0 ? [] : e19, this.getLayers().forEach(function(t7) {
      t7.getLayersArray(e19);
    }), e19;
  }
  getLayerStatesArray(e19) {
    let t7 = e19 === void 0 ? [] : e19, n7 = t7.length;
    this.getLayers().forEach(function(e20) {
      e20.getLayerStatesArray(t7);
    });
    let r7 = this.getLayerState(), i7 = r7.zIndex;
    !e19 && r7.zIndex === void 0 && (i7 = 0);
    for (let e20 = n7, a7 = t7.length; e20 < a7; e20++) {
      let n9 = t7[e20];
      n9.opacity *= r7.opacity, n9.visible = n9.visible && r7.visible, n9.maxResolution = Math.min(n9.maxResolution, r7.maxResolution), n9.minResolution = Math.max(n9.minResolution, r7.minResolution), n9.minZoom = Math.max(n9.minZoom, r7.minZoom), n9.maxZoom = Math.min(n9.maxZoom, r7.maxZoom), r7.extent !== void 0 && (n9.extent = n9.extent === void 0 ? r7.extent : mt(n9.extent, r7.extent)), n9.zIndex === void 0 && (n9.zIndex = i7);
    }
    return t7;
  }
  getSourceState() {
    return `ready`;
  }
}, lb = class extends g {
  constructor(e19) {
    super(), this.map_ = e19;
  }
  dispatchRenderEvent(e19, t7) {
    C();
  }
  calculateMatrices2D(e19) {
    let t7 = e19.viewState, n7 = e19.coordinateToPixelTransform, r7 = e19.pixelToCoordinateTransform;
    es(n7, e19.size[0] / 2, e19.size[1] / 2, 1 / t7.resolution, -1 / t7.resolution, -t7.rotation, -t7.center[0], -t7.center[1]), ts(r7, n7);
  }
  forEachFeatureAtCoordinate(e19, t7, n7, r7, i7, a7, o7, s7) {
    let c7, l7 = t7.viewState;
    function u7(e20, t9, n9, r9) {
      return i7.call(a7, t9, e20 ? n9 : null, r9);
    }
    let d7 = l7.projection, f7 = ir(e19.slice(), d7), p7 = [[0, 0]];
    if (d7.canWrapX() && r7) {
      let e20 = I(d7.getExtent());
      p7.push([-e20, 0], [e20, 0]);
    }
    let m7 = t7.layerStatesArray, h7 = m7.length, g7 = [], _5 = [];
    for (let r9 = 0; r9 < p7.length; r9++) for (let i9 = h7 - 1; i9 >= 0; --i9) {
      let a9 = m7[i9], d9 = a9.layer;
      if (d9.hasRenderer() && c4(a9, l7) && o7.call(s7, d9)) {
        let i10 = d9.getRenderer(), o9 = d9.getSource();
        if (i10 && o9) {
          let s9 = o9.getWrapX() ? f7 : e19, l9 = u7.bind(null, a9.managed);
          _5[0] = s9[0] + p7[r9][0], _5[1] = s9[1] + p7[r9][1], c7 = i10.forEachFeatureAtCoordinate(_5, t7, n7, l9, g7);
        }
        if (c7) return c7;
      }
    }
    if (g7.length === 0) return;
    let v2 = 1 / g7.length;
    return g7.forEach((e20, t9) => e20.distanceSq += t9 * v2), g7.sort((e20, t9) => e20.distanceSq - t9.distanceSq), g7.some((e20) => c7 = e20.callback(e20.feature, e20.layer, e20.geometry)), c7;
  }
  hasFeatureAtCoordinate(e19, t7, n7, r7, i7, a7) {
    return this.forEachFeatureAtCoordinate(e19, t7, n7, r7, D, this, i7, a7) !== void 0;
  }
  getMap() {
    return this.map_;
  }
  renderFrame(e19) {
    C();
  }
  scheduleExpireIconCache(e19) {
    ld.canExpireCache() && e19.postRenderFunctions.push(ub);
  }
};
function ub(e19, t7) {
  ld.expire();
}
var db = class extends lb {
  constructor(e19) {
    super(e19), this.fontChangeListenerKey_ = f(ep, l.PROPERTYCHANGE, e19.redrawText, e19), this.element_ = al ? _l() : document.createElement(`div`);
    let t7 = this.element_.style;
    t7.position = `absolute`, t7.width = `100%`, t7.height = `100%`, t7.zIndex = `0`, this.element_.className = tf + ` ol-layers`;
    let n7 = e19.getViewport();
    n7 && n7.insertBefore(this.element_, n7.firstChild || null), this.children_ = [], this.renderedVisible_ = true;
  }
  dispatchRenderEvent(e19, t7) {
    let n7 = this.getMap();
    if (n7.hasListener(e19)) {
      let r7 = new p1(e19, void 0, t7);
      n7.dispatchEvent(r7);
    }
  }
  disposeInternal() {
    m(this.fontChangeListenerKey_), this.element_.remove(), super.disposeInternal();
  }
  renderFrame(e19) {
    if (!e19) {
      this.renderedVisible_ && (this.renderedVisible_ = (this.element_.style.display = `none`, false));
      return;
    }
    this.calculateMatrices2D(e19), this.dispatchRenderEvent(tm.PRECOMPOSE, e19);
    let t7 = e19.layerStatesArray.sort((e20, t9) => e20.zIndex - t9.zIndex);
    t7.some((e20) => e20.layer instanceof u4 && e20.layer.getDeclutter()) && (e19.declutter = {});
    let n7 = e19.viewState;
    this.children_.length = 0;
    let r7 = this.getMap().getTargetElement(), i7;
    eu(r7) && ((i7 = r7.getContext(`2d`)).setTransform(1, 0, 0, 1, 0, 0), i7.clearRect(0, 0, r7.width, r7.height));
    let a7 = [], o7 = i7 ? r7 : null;
    for (let r9 = 0, i9 = t7.length; r9 < i9; ++r9) {
      let i10 = t7[r9];
      e19.layerIndex = r9;
      let s7 = i10.layer, c7 = s7.getSourceState();
      if (!c4(i10, n7) || c7 != `ready` && c7 != `undefined`) {
        s7.unrender();
        continue;
      }
      let l7 = s7.render(e19, o7);
      l7 && (l7 !== o7 && (this.children_.push(l7), o7 = l7), a7.push(i10));
    }
    if (this.declutter(e19, a7), (function(e20, t9) {
      let n9 = e20.childNodes;
      for (let r9 = 0; ; ++r9) {
        let i9 = n9[r9], a9 = t9[r9];
        if (!i9 && !a9) break;
        i9 !== a9 && (i9 ? a9 ? e20.insertBefore(a9, i9) : (e20.removeChild(i9), --r9) : e20.appendChild(a9));
      }
    })(this.element_, this.children_), i7) for (let e20 of this.children_) {
      let t9 = e20.firstElementChild || e20, n9 = e20.style.backgroundColor;
      if (n9 && (!eu(t9) || t9.width > 0) && (i7.fillStyle = n9, i7.fillRect(0, 0, i7.canvas.width, i7.canvas.height)), !eu(t9) || t9.width === 0) continue;
      i7.save();
      let r9 = e20.style.opacity || t9.style.opacity;
      i7.globalAlpha = r9 === `` ? 1 : Number(r9);
      let a9 = t9.style.transform;
      if (a9) i7.transform(...rs(a9));
      else {
        let e21 = parseFloat(t9.style.width) / t9.width, n10 = parseFloat(t9.style.height) / t9.height;
        i7.transform(e21, 0, 0, n10, 0, 0);
      }
      i7.drawImage(t9, 0, 0), i7.restore();
    }
    this.dispatchRenderEvent(tm.POSTCOMPOSE, e19), this.renderedVisible_ || (this.renderedVisible_ = (this.element_.style.display = ``, true)), this.scheduleExpireIconCache(e19);
  }
  declutter(e19, t7) {
    if (e19.declutter) {
      for (let n7 = t7.length - 1; n7 >= 0; --n7) {
        let r7 = t7[n7], i7 = r7.layer;
        i7.getDeclutter() && i7.renderDeclutter(e19, r7);
      }
      t7.forEach((t9) => {
        var _a2;
        return (_a2 = t9.layer) == null ? void 0 : _a2.renderDeferred(e19);
      });
    }
  }
};
function fb(e19) {
  e19 instanceof s4 ? e19.setMapInternal(null) : e19 instanceof cb && e19.getLayers().forEach(fb);
}
function pb(e19, t7) {
  if (e19 instanceof s4) e19.setMapInternal(t7);
  else if (e19 instanceof cb) {
    let n7 = e19.getLayers().getArray();
    for (let e20 = 0, r7 = n7.length; e20 < r7; ++e20) pb(n7[e20], t7);
  }
}
var mb = class extends ne {
  constructor(e19) {
    super(), e19 || (e19 = {}), this.on, this.once, this.un;
    let t7 = (function(e20) {
      let t9 = null;
      e20.keyboardEventTarget !== void 0 && (t9 = typeof e20.keyboardEventTarget == `string` ? document.getElementById(e20.keyboardEventTarget) : e20.keyboardEventTarget);
      let n9 = {}, r7 = e20.layers && typeof e20.layers.getLayers == `function` ? e20.layers : new cb({ layers: e20.layers }), i7, a7, o7;
      return n9[_4.LAYERGROUP] = r7, n9[_4.TARGET] = e20.target, n9[_4.VIEW] = e20.view instanceof n4 ? e20.view : new n4(), e20.controls !== void 0 && (Array.isArray(e20.controls) ? i7 = new N(e20.controls.slice()) : (P(typeof e20.controls.getArray == `function`, "Expected `controls` to be an array or an `ol/Collection.js`"), i7 = e20.controls)), e20.interactions !== void 0 && (Array.isArray(e20.interactions) ? a7 = new N(e20.interactions.slice()) : (P(typeof e20.interactions.getArray == `function`, "Expected `interactions` to be an array or an `ol/Collection.js`"), a7 = e20.interactions)), e20.overlays === void 0 ? o7 = new N() : Array.isArray(e20.overlays) ? o7 = new N(e20.overlays.slice()) : (P(typeof e20.overlays.getArray == `function`, "Expected `overlays` to be an array or an `ol/Collection.js`"), o7 = e20.overlays), { controls: i7, interactions: a7, keyboardEventTarget: t9, overlays: o7, values: n9 };
    })(e19);
    this.renderComplete_ = false, this.loaded_ = true, this.boundHandleBrowserEvent_ = this.handleBrowserEvent.bind(this), this.ctrlKey_ = false, this.boundHandleCtrlKey_ = this.handleCtrlKey_.bind(this), this.maxTilesLoading_ = e19.maxTilesLoading === void 0 ? 16 : e19.maxTilesLoading, this.pixelRatio_ = e19.pixelRatio === void 0 ? il : e19.pixelRatio, this.postRenderTimeoutHandle_, this.animationDelayKey_, this.animationDelay_ = this.animationDelay_.bind(this), this.coordinateToPixelTransform_ = _o(), this.pixelToCoordinateTransform_ = _o(), this.frameIndex_ = 0, this.frameState_ = null, this.previousExtent_ = null, this.viewPropertyListenerKey_ = null, this.viewChangeListenerKey_ = null, this.layerGroupPropertyListenerKeys_ = null, this.viewport_, this.overlayContainer_, this.overlayContainerStopEvent_, al || (this.viewport_ = document.createElement(`div`), this.viewport_.className = `ol-viewport` + (`ontouchstart` in window ? ` ol-touch` : ``), this.viewport_.style.position = `relative`, this.viewport_.style.overflow = `hidden`, this.viewport_.style.width = `100%`, this.viewport_.style.height = `100%`, this.overlayContainer_ = document.createElement(`div`), this.overlayContainer_.style.position = `absolute`, this.overlayContainer_.style.zIndex = `0`, this.overlayContainer_.style.width = `100%`, this.overlayContainer_.style.height = `100%`, this.overlayContainer_.style.pointerEvents = `none`, this.overlayContainer_.className = `ol-overlaycontainer`, this.viewport_.appendChild(this.overlayContainer_), this.overlayContainerStopEvent_ = document.createElement(`div`), this.overlayContainerStopEvent_.style.position = `absolute`, this.overlayContainerStopEvent_.style.zIndex = `0`, this.overlayContainerStopEvent_.style.width = `100%`, this.overlayContainerStopEvent_.style.height = `100%`, this.overlayContainerStopEvent_.style.pointerEvents = `none`, this.overlayContainerStopEvent_.className = `ol-overlaycontainer-stopevent`, this.viewport_.appendChild(this.overlayContainerStopEvent_)), this.mapBrowserEventHandler_ = null, this.moveTolerance_ = e19.moveTolerance, this.keyboardEventTarget_ = t7.keyboardEventTarget, this.targetChangeHandlerKeys_ = null, this.targetElement_ = null, al || (this.resizeObserver_ = new ResizeObserver(() => this.updateSize())), this.controls = t7.controls || (al ? new N() : (function(e20) {
      e20 || (e20 = {});
      let t9 = new N();
      return (e20.zoom === void 0 || e20.zoom) && t9.push(new o3(e20.zoomOptions)), (e20.rotate === void 0 || e20.rotate) && t9.push(new a3(e20.rotateOptions)), (e20.attribution === void 0 || e20.attribution) && t9.push(new i3(e20.attributionOptions)), t9;
    })()), this.interactions = t7.interactions || (al ? new N() : (function(e20) {
      e20 || (e20 = {});
      let t9 = new N(), n9 = new nu(-5e-3, 0.05, 100);
      return (e20.altShiftDragRotate === void 0 || e20.altShiftDragRotate) && t9.push(new c6()), (e20.doubleClickZoom === void 0 || e20.doubleClickZoom) && t9.push(new u3({ delta: e20.zoomDelta, duration: e20.zoomDuration })), (e20.dragPan === void 0 || e20.dragPan) && t9.push(new s6({ onFocusOnly: e20.onFocusOnly, kinetic: n9 })), (e20.pinchRotate === void 0 || e20.pinchRotate) && t9.push(new rb()), (e20.pinchZoom === void 0 || e20.pinchZoom) && t9.push(new ib({ duration: e20.zoomDuration })), (e20.keyboard === void 0 || e20.keyboard) && (t9.push(new h6()), t9.push(new g6({ delta: e20.zoomDelta, duration: e20.zoomDuration }))), (e20.mouseWheelZoom === void 0 || e20.mouseWheelZoom) && t9.push(new nb({ onFocusOnly: e20.onFocusOnly, duration: e20.zoomDuration })), (e20.shiftDragZoom === void 0 || e20.shiftDragZoom) && t9.push(new p6({ duration: e20.zoomDuration })), t9;
    })({ onFocusOnly: true })), this.overlays_ = t7.overlays, this.overlayIdIndex_ = {}, this.renderer_ = null, this.postRenderFunctions_ = [], this.tileQueue_ = new n3(this.getTilePriority.bind(this), this.handleTileChange_.bind(this)), this.addChangeListener(_4.LAYERGROUP, this.handleLayerGroupChanged_), this.addChangeListener(_4.VIEW, this.handleViewChanged_), this.addChangeListener(_4.SIZE, this.handleSizeChanged_), this.addChangeListener(_4.TARGET, this.handleTargetChanged_), this.setProperties(t7.values);
    let n7 = this;
    e19.view && !(e19.view instanceof n4) && e19.view.then(function(e20) {
      n7.setView(new n4(e20));
    }), this.controls.addEventListener(c.ADD, ((e20) => {
      e20.element.setMap(this);
    })), this.controls.addEventListener(c.REMOVE, ((e20) => {
      e20.element.setMap(null);
    })), this.interactions.addEventListener(c.ADD, ((e20) => {
      e20.element.setMap(this);
    })), this.interactions.addEventListener(c.REMOVE, ((e20) => {
      e20.element.setMap(null);
    })), this.overlays_.addEventListener(c.ADD, ((e20) => {
      this.addOverlayInternal_(e20.element);
    })), this.overlays_.addEventListener(c.REMOVE, ((e20) => {
      let t9 = e20.element.getId();
      t9 !== void 0 && delete this.overlayIdIndex_[t9.toString()], e20.element.setMap(null);
    })), this.controls.forEach((e20) => {
      e20.setMap(this);
    }), this.interactions.forEach((e20) => {
      e20.setMap(this);
    }), this.overlays_.forEach(this.addOverlayInternal_.bind(this));
  }
  addControl(e19) {
    this.getControls().push(e19);
  }
  addInteraction(e19) {
    this.getInteractions().push(e19);
  }
  addLayer(e19) {
    this.getLayerGroup().getLayers().push(e19);
  }
  handleLayerAdd_(e19) {
    pb(e19.layer, this);
  }
  addOverlay(e19) {
    this.getOverlays().push(e19);
  }
  addOverlayInternal_(e19) {
    let t7 = e19.getId();
    t7 !== void 0 && (this.overlayIdIndex_[t7.toString()] = e19), e19.setMap(this);
  }
  disposeInternal() {
    var _a2;
    this.controls.clear(), this.interactions.clear(), this.overlays_.clear(), (_a2 = this.resizeObserver_) == null ? void 0 : _a2.disconnect(), this.setTarget(null), super.disposeInternal();
  }
  forEachFeatureAtPixel(e19, t7, n7) {
    if (!this.frameState_ || !this.renderer_) return;
    let r7 = this.getCoordinateFromPixelInternal(e19);
    n7 = n7 === void 0 ? {} : n7;
    let i7 = n7.hitTolerance === void 0 ? 0 : n7.hitTolerance, a7 = n7.layerFilter === void 0 ? D : n7.layerFilter, o7 = n7.checkWrapped !== false;
    return this.renderer_.forEachFeatureAtCoordinate(r7, this.frameState_, i7, o7, t7, null, a7, null);
  }
  getFeaturesAtPixel(e19, t7) {
    let n7 = [];
    return this.forEachFeatureAtPixel(e19, function(e20) {
      n7.push(e20);
    }, t7), n7;
  }
  getAllLayers() {
    let e19 = [];
    function t7(n7) {
      n7.forEach(function(n9) {
        n9 instanceof cb ? t7(n9.getLayers()) : e19.push(n9);
      });
    }
    return t7(this.getLayers()), e19;
  }
  hasFeatureAtPixel(e19, t7) {
    if (!this.frameState_ || !this.renderer_) return false;
    let n7 = this.getCoordinateFromPixelInternal(e19);
    t7 = t7 === void 0 ? {} : t7;
    let r7 = t7.layerFilter === void 0 ? D : t7.layerFilter, i7 = t7.hitTolerance === void 0 ? 0 : t7.hitTolerance, a7 = t7.checkWrapped !== false;
    return this.renderer_.hasFeatureAtCoordinate(n7, this.frameState_, i7, a7, r7, null);
  }
  getEventCoordinate(e19) {
    return this.getCoordinateFromPixel(this.getEventPixel(e19));
  }
  getEventCoordinateInternal(e19) {
    return this.getCoordinateFromPixelInternal(this.getEventPixel(e19));
  }
  getEventPixel(e19) {
    let t7 = this.viewport_.getBoundingClientRect(), n7 = this.getSize(), r7 = t7.width / n7[0], i7 = t7.height / n7[1], a7 = `changedTouches` in e19 ? e19.changedTouches[0] : e19;
    return [(a7.clientX - t7.left) / r7, (a7.clientY - t7.top) / i7];
  }
  getTarget() {
    return this.get(_4.TARGET);
  }
  getTargetElement() {
    return this.targetElement_;
  }
  getCoordinateFromPixel(e19, t7) {
    let n7 = uo(this.getCoordinateFromPixelInternal(e19), this.getView().getProjection());
    return (t7 == null ? void 0 : t7.wrapX) && n7 && ir(n7, lo() || this.getView().getProjection()), n7;
  }
  getCoordinateFromPixelInternal(e19) {
    let t7 = this.frameState_;
    return t7 ? R(t7.pixelToCoordinateTransform, e19.slice()) : null;
  }
  getControls() {
    return this.controls;
  }
  getOverlays() {
    return this.overlays_;
  }
  getOverlayById(e19) {
    let t7 = this.overlayIdIndex_[e19.toString()];
    return t7 === void 0 ? null : t7;
  }
  getInteractions() {
    return this.interactions;
  }
  getLayerGroup() {
    return this.get(_4.LAYERGROUP);
  }
  setLayers(e19) {
    let t7 = this.getLayerGroup();
    if (e19 instanceof N) {
      t7.setLayers(e19);
      return;
    }
    let n7 = t7.getLayers();
    n7.clear(), n7.extend(e19);
  }
  getLayers() {
    return this.getLayerGroup().getLayers();
  }
  updateRenderComplete_() {
    this.renderComplete_ = (this.hasListener(g4.LOADSTART) || this.hasListener(g4.LOADEND) || this.hasListener(tm.RENDERCOMPLETE)) && !this.tileQueue_.getTilesLoading() && !this.tileQueue_.getCount() && !this.getLoadingOrNotReady();
  }
  getLoadingOrNotReady() {
    let e19 = this.getLayerGroup().getLayerStatesArray();
    for (let t7 = 0, n7 = e19.length; t7 < n7; ++t7) {
      let n9 = e19[t7];
      if (!n9.visible) continue;
      let r7 = n9.layer.getRenderer();
      if (r7 && !r7.ready) return true;
      let i7 = n9.layer.getSource();
      if (i7 && i7.loading) return true;
    }
    return false;
  }
  getPixelFromCoordinate(e19, t7) {
    let n7 = this.getView().getProjection(), r7 = fo(e19, n7);
    return (t7 == null ? void 0 : t7.wrapX) && this.frameState_ && (r7 = (function(e20, t9, n9) {
      if (t9.canWrapX()) {
        let r9 = I(t9.getExtent()), i7 = Math.round((n9 - e20[0]) / r9);
        i7 !== 0 && (e20[0] += i7 * r9);
      }
      return e20;
    })(r7.slice(), n7, this.frameState_.viewState.center[0])), this.getPixelFromCoordinateInternal(r7);
  }
  getPixelFromCoordinateInternal(e19) {
    let t7 = this.frameState_;
    return t7 ? R(t7.coordinateToPixelTransform, e19.slice(0, 2)) : null;
  }
  getPixelRatio() {
    return this.pixelRatio_;
  }
  setPixelRatio(e19) {
    this.pixelRatio_ !== e19 && (this.pixelRatio_ = e19, this.render());
  }
  getRenderer() {
    return this.renderer_;
  }
  getSize() {
    return this.get(_4.SIZE);
  }
  getView() {
    return this.get(_4.VIEW);
  }
  getViewport() {
    return this.viewport_;
  }
  getOverlayContainer() {
    return this.overlayContainer_;
  }
  getOverlayContainerStopEvent() {
    return this.overlayContainerStopEvent_;
  }
  getOwnerDocument() {
    let e19 = this.getTargetElement();
    return e19 ? e19.ownerDocument : document;
  }
  getTilePriority(e19, t7, n7, r7) {
    return (function(e20, t9, n9, r9, i7) {
      if (!e20 || !(n9 in e20.wantedTiles) || !e20.wantedTiles[n9][t9.getKey()]) return e32;
      let a7 = e20.viewState.center, o7 = r9[0] - a7[0], s7 = r9[1] - a7[1];
      return 65536 * Math.log(i7) + Math.sqrt(o7 * o7 + s7 * s7) / i7;
    })(this.frameState_, e19, t7, n7, r7);
  }
  handleBrowserEvent(e19, t7) {
    t7 || (t7 = e19.type);
    let n7 = new p4(t7, this, e19);
    this.handleMapBrowserEvent(n7);
  }
  handleCtrlKey_(e19) {
    this.ctrlKey_ = e19.key === `Control` ? e19.type === h.KEYDOWN : e19.ctrlKey;
  }
  handleMapBrowserEvent(e19) {
    if (e19.originalEvent.ctrlKey === false && (this.ctrlKey_ = false), e19.ctrlKey = this.ctrlKey_, !this.frameState_) return;
    let t7 = e19.originalEvent, n7 = t7.type;
    if (n7 === m4.POINTERDOWN || n7 === h.WHEEL || n7 === h.KEYDOWN) {
      let e20 = this.getOwnerDocument(), n9 = this.viewport_.getRootNode ? this.viewport_.getRootNode() : e20, r7 = t7.target, i7 = n9 instanceof ShadowRoot ? n9.host === r7 ? n9.host.ownerDocument : n9 : n9 === e20 ? e20.documentElement : n9;
      if (this.overlayContainerStopEvent_.contains(r7) || !i7.contains(r7)) return;
    }
    if (e19.frameState = this.frameState_, this.dispatchEvent(e19) !== false) {
      let t9 = this.getInteractions().getArray().slice();
      for (let n9 = t9.length - 1; n9 >= 0; n9--) {
        let r7 = t9[n9];
        if (r7.getMap() === this && r7.getActive() && this.getTargetElement() && (!r7.handleEvent(e19) || e19.propagationStopped)) break;
      }
    }
  }
  handlePostRender() {
    let e19 = this.frameState_, t7 = this.tileQueue_;
    if (!t7.isEmpty()) {
      let n9 = this.maxTilesLoading_, r7 = n9, i7 = e19 ? e19.viewHints : void 0;
      if (i7 && (i7[cg.ANIMATING] || i7[cg.INTERACTING])) {
        let t9 = Date.now() - e19.time > 8;
        n9 = t9 ? 0 : 8, r7 = t9 ? 0 : 2;
      }
      if (t7.getTilesLoading() < n9) {
        let e20 = t7.getCount();
        t7.reprioritize(), t7.getCount() < e20 && this.updateRenderComplete_(), t7.loadMoreTiles(n9, r7);
      }
    }
    e19 && this.renderer_ && !e19.animate && (this.renderComplete_ ? (this.hasListener(tm.RENDERCOMPLETE) && this.renderer_.dispatchRenderEvent(tm.RENDERCOMPLETE, e19), this.loaded_ === false && (this.loaded_ = true, this.dispatchEvent(new f4(g4.LOADEND, this, e19)))) : this.loaded_ === true && (this.loaded_ = false, this.dispatchEvent(new f4(g4.LOADSTART, this, e19))));
    let n7 = this.postRenderFunctions_;
    if (e19) for (let t9 = 0, r7 = n7.length; t9 < r7; ++t9) n7[t9](this, e19);
    n7.length = 0;
  }
  handleSizeChanged_() {
    this.getView() && !this.getView().getAnimating() && this.getView().resolveConstraints(0), this.render();
  }
  handleTargetChanged_() {
    var _a2, _b2;
    if (this.mapBrowserEventHandler_) {
      let e20 = this.targetChangeHandlerKeys_;
      for (let t10 = 0, n7 = e20.length; t10 < n7; ++t10) m(e20[t10]);
      this.targetChangeHandlerKeys_ = null;
      let t9 = this.getOwnerDocument();
      t9.removeEventListener(h.KEYDOWN, this.boundHandleCtrlKey_, true), t9.removeEventListener(h.KEYUP, this.boundHandleCtrlKey_, true), this.ctrlKey_ = false, this.viewport_.removeEventListener(h.CONTEXTMENU, this.boundHandleBrowserEvent_), this.viewport_.removeEventListener(h.WHEEL, this.boundHandleBrowserEvent_), this.mapBrowserEventHandler_.dispose(), this.mapBrowserEventHandler_ = null, this.viewport_.remove();
    }
    if (this.targetElement_ && !eu(this.targetElement_)) {
      (_a2 = this.resizeObserver_) == null ? void 0 : _a2.unobserve(this.targetElement_);
      let e20 = this.targetElement_.getRootNode();
      e20 instanceof ShadowRoot && this.resizeObserver_.unobserve(e20.host), this.setSize(void 0);
    }
    let e19 = this.getTarget(), t7 = typeof e19 == `string` ? document.getElementById(e19) : e19;
    if (this.targetElement_ = t7, !t7) this.renderer_ && (this.renderer_ = (clearTimeout(this.postRenderTimeoutHandle_), this.postRenderTimeoutHandle_ = void 0, this.postRenderFunctions_.length = 0, this.renderer_.dispose(), null)), this.animationDelayKey_ && (this.animationDelayKey_ = (cancelAnimationFrame(this.animationDelayKey_), void 0));
    else {
      if (eu(t7) || t7.appendChild(this.viewport_), this.renderer_ || (this.renderer_ = new db(this)), !eu(t7)) {
        this.mapBrowserEventHandler_ = new h4(this, this.moveTolerance_);
        for (let e21 in $) this.mapBrowserEventHandler_.addEventListener($[e21], this.handleMapBrowserEvent.bind(this));
        this.viewport_.addEventListener(h.CONTEXTMENU, this.boundHandleBrowserEvent_, false), this.viewport_.addEventListener(h.WHEEL, this.boundHandleBrowserEvent_, sl ? { passive: false } : false);
        let e20 = this.getOwnerDocument(), n7;
        if (e20.addEventListener(h.KEYDOWN, this.boundHandleCtrlKey_, true), e20.addEventListener(h.KEYUP, this.boundHandleCtrlKey_, true), this.keyboardEventTarget_) n7 = this.keyboardEventTarget_;
        else {
          let e21 = t7.getRootNode();
          n7 = e21 instanceof ShadowRoot ? e21.host : t7;
        }
        if (this.targetChangeHandlerKeys_ = [f(n7, h.KEYDOWN, this.handleBrowserEvent, this), f(n7, h.KEYPRESS, this.handleBrowserEvent, this)], !eu(t7)) {
          let e21 = t7.getRootNode();
          e21 instanceof ShadowRoot && this.resizeObserver_.observe(e21.host), (_b2 = this.resizeObserver_) == null ? void 0 : _b2.observe(t7);
        }
      }
      this.updateSize();
    }
  }
  handleTileChange_() {
    this.render();
  }
  handleViewPropertyChanged_() {
    this.render();
  }
  handleViewChanged_() {
    this.viewPropertyListenerKey_ && (this.viewPropertyListenerKey_ = (m(this.viewPropertyListenerKey_), null)), this.viewChangeListenerKey_ && (this.viewChangeListenerKey_ = (m(this.viewChangeListenerKey_), null));
    let e19 = this.getView();
    e19 && (this.updateViewportSize_(this.getSize()), this.viewPropertyListenerKey_ = f(e19, l.PROPERTYCHANGE, this.handleViewPropertyChanged_, this), this.viewChangeListenerKey_ = f(e19, h.CHANGE, this.handleViewPropertyChanged_, this), e19.resolveConstraints(0)), this.render();
  }
  handleLayerGroupChanged_() {
    this.layerGroupPropertyListenerKeys_ && (this.layerGroupPropertyListenerKeys_ = (this.layerGroupPropertyListenerKeys_.forEach(m), null));
    let e19 = this.getLayerGroup();
    e19 && (this.handleLayerAdd_(new ob(`addlayer`, e19)), this.layerGroupPropertyListenerKeys_ = [f(e19, l.PROPERTYCHANGE, this.render, this), f(e19, h.CHANGE, this.render, this), f(e19, `addlayer`, this.handleLayerAdd_, this), f(e19, `removelayer`, this.handleLayerRemove_, this)]), this.render();
  }
  isRendered() {
    return !!this.frameState_;
  }
  animationDelay_() {
    this.animationDelayKey_ = void 0, this.renderFrame_(Date.now());
  }
  renderSync() {
    this.animationDelayKey_ && cancelAnimationFrame(this.animationDelayKey_), this.animationDelay_();
  }
  redrawText() {
    if (!this.frameState_) return;
    let e19 = this.frameState_.layerStatesArray;
    for (let t7 = 0, n7 = e19.length; t7 < n7; ++t7) {
      let n9 = e19[t7].layer;
      n9.hasRenderer() && n9.getRenderer().handleFontsChanged();
    }
  }
  render() {
    this.renderer_ && this.animationDelayKey_ === void 0 && (this.animationDelayKey_ = requestAnimationFrame(this.animationDelay_));
  }
  removeControl(e19) {
    return this.getControls().remove(e19);
  }
  removeInteraction(e19) {
    return this.getInteractions().remove(e19);
  }
  removeLayer(e19) {
    return this.getLayerGroup().getLayers().remove(e19);
  }
  handleLayerRemove_(e19) {
    fb(e19.layer);
  }
  removeOverlay(e19) {
    return this.getOverlays().remove(e19);
  }
  renderFrame_(e19) {
    let t7 = this.getSize(), n7 = this.getView(), r7 = this.frameState_, i7 = null;
    if (t7 !== void 0 && hh(t7) && n7 && n7.isDef()) {
      let r9 = n7.getHints(this.frameState_ ? this.frameState_.viewHints : void 0), a7 = n7.getState();
      if (i7 = { animate: false, coordinateToPixelTransform: this.coordinateToPixelTransform_, declutter: null, extent: dt(a7.center, a7.resolution, a7.rotation, t7), index: this.frameIndex_++, layerIndex: 0, layerStatesArray: this.getLayerGroup().getLayerStatesArray(), pixelRatio: this.pixelRatio_, pixelToCoordinateTransform: this.pixelToCoordinateTransform_, postRenderFunctions: [], size: t7, tileQueue: this.tileQueue_, time: e19, usedTiles: {}, viewState: a7, viewHints: r9, wantedTiles: {}, mapId: T(this), renderTargets: {} }, a7.nextCenter && a7.nextResolution) {
        let e20 = isNaN(a7.nextRotation) ? a7.rotation : a7.nextRotation;
        i7.nextExtent = dt(a7.nextCenter, a7.nextResolution, e20, t7);
      }
    }
    this.frameState_ = i7, this.renderer_.renderFrame(i7), i7 && (i7.animate && this.render(), Array.prototype.push.apply(this.postRenderFunctions_, i7.postRenderFunctions), r7 && (this.previousExtent_ && (tn(this.previousExtent_) || tt(i7.extent, this.previousExtent_)) || (this.dispatchEvent(new f4(g4.MOVESTART, this, r7)), this.previousExtent_ = ge(this.previousExtent_))), this.previousExtent_ && !i7.viewHints[cg.ANIMATING] && !i7.viewHints[cg.INTERACTING] && !tt(i7.extent, this.previousExtent_) && (this.dispatchEvent(new f4(g4.MOVEEND, this, i7)), ce(i7.extent, this.previousExtent_))), this.dispatchEvent(new f4(g4.POSTRENDER, this, i7)), this.updateRenderComplete_(), this.postRenderTimeoutHandle_ || (this.postRenderTimeoutHandle_ = setTimeout(() => {
      this.postRenderTimeoutHandle_ = void 0, this.handlePostRender();
    }, 0));
  }
  setLayerGroup(e19) {
    let t7 = this.getLayerGroup();
    t7 && this.handleLayerRemove_(new ob(`removelayer`, t7)), this.set(_4.LAYERGROUP, e19);
  }
  setSize(e19) {
    this.set(_4.SIZE, e19);
  }
  setTarget(e19) {
    this.set(_4.TARGET, e19);
  }
  setView(e19) {
    if (!e19 || e19 instanceof n4) {
      this.set(_4.VIEW, e19);
      return;
    }
    this.set(_4.VIEW, new n4());
    let t7 = this;
    e19.then(function(e20) {
      t7.setView(new n4(e20));
    });
  }
  updateSize() {
    let e19 = this.getTargetElement(), t7;
    if (e19) {
      let n9, r7;
      if (eu(e19)) {
        let t9 = e19.getContext(`2d`).getTransform();
        n9 = e19.width / t9.a, r7 = e19.height / t9.d;
      } else {
        let t9 = getComputedStyle(e19);
        n9 = e19.offsetWidth - parseFloat(t9.borderLeftWidth) - parseFloat(t9.paddingLeft) - parseFloat(t9.paddingRight) - parseFloat(t9.borderRightWidth), r7 = e19.offsetHeight - parseFloat(t9.borderTopWidth) - parseFloat(t9.paddingTop) - parseFloat(t9.paddingBottom) - parseFloat(t9.borderBottomWidth);
      }
      !isNaN(n9) && !isNaN(r7) && (t7 = [Math.max(0, n9), Math.max(0, r7)], !hh(t7) && (e19.offsetWidth || e19.offsetHeight || e19.getClientRects().length) && tr(`No map visible because the map container's width or height are 0.`));
    }
    let n7 = this.getSize();
    !t7 || n7 && S(t7, n7) || (this.updateViewportSize_(t7), this.setSize(t7));
  }
  updateViewportSize_(e19) {
    let t7 = this.getView();
    t7 && t7.setViewportSize(e19);
  }
}, hb = class {
  constructor(e19, t7, n7, r7) {
    this.minX = e19, this.maxX = t7, this.minY = n7, this.maxY = r7;
  }
  contains(e19) {
    return this.containsXY(e19[1], e19[2]);
  }
  containsTileRange(e19) {
    return this.minX <= e19.minX && e19.maxX <= this.maxX && this.minY <= e19.minY && e19.maxY <= this.maxY;
  }
  containsXY(e19, t7) {
    return this.minX <= e19 && e19 <= this.maxX && this.minY <= t7 && t7 <= this.maxY;
  }
  equals(e19) {
    return this.minX == e19.minX && this.minY == e19.minY && this.maxX == e19.maxX && this.maxY == e19.maxY;
  }
  extend(e19) {
    e19.minX < this.minX && (this.minX = e19.minX), e19.maxX > this.maxX && (this.maxX = e19.maxX), e19.minY < this.minY && (this.minY = e19.minY), e19.maxY > this.maxY && (this.maxY = e19.maxY);
  }
  getHeight() {
    return this.maxY - this.minY + 1;
  }
  getSize() {
    return [this.getWidth(), this.getHeight()];
  }
  getWidth() {
    return this.maxX - this.minX + 1;
  }
  intersects(e19) {
    return this.minX <= e19.maxX && this.maxX >= e19.minX && this.minY <= e19.maxY && this.maxY >= e19.minY;
  }
};
function gb(e19, t7, n7, r7, i7) {
  return i7 === void 0 ? new hb(e19, t7, n7, r7) : (i7.minX = e19, i7.maxX = t7, i7.minY = n7, i7.maxY = r7, i7);
}
function _b(e19) {
  return e19 instanceof Image || e19 instanceof HTMLCanvasElement || e19 instanceof HTMLVideoElement || e19 instanceof ImageBitmap ? e19 : null;
}
function e82(e19) {
  return e19 instanceof Uint8Array || e19 instanceof Uint8ClampedArray || e19 instanceof Float32Array || e19 instanceof DataView ? e19 : null;
}
var t8 = Error(`disposed`), n8 = [256, 256], r8 = class extends fl {
  constructor(e19) {
    let t7 = B.IDLE;
    super(e19.tileCoord, t7, { transition: e19.transition, interpolate: e19.interpolate }), this.loader_ = e19.loader, this.data_ = null, this.error_ = null, this.size_ = e19.size || null, this.controller_ = e19.controller || null;
  }
  getSize() {
    if (this.size_) return this.size_;
    let e19 = _b(this.data_);
    return e19 ? [e19.width, e19.height] : n8;
  }
  getData() {
    return this.data_;
  }
  getError() {
    return this.error_;
  }
  load() {
    if (this.state !== B.IDLE && this.state !== B.ERROR) return;
    this.state = B.LOADING, this.changed();
    let e19 = this;
    this.loader_().then(function(t7) {
      e19.data_ = t7, e19.state = B.LOADED, e19.changed();
    }).catch(function(t7) {
      e19.error_ = t7, e19.state = B.ERROR, e19.changed();
    });
  }
  disposeInternal() {
    this.controller_ && (this.controller_ = (this.controller_.abort(t8), null)), super.disposeInternal();
  }
}, i8, a8 = [];
function o8(e19, t7, n7, r7, i7) {
  e19.beginPath(), e19.moveTo(0, 0), e19.lineTo(t7, n7), e19.lineTo(r7, i7), e19.closePath(), e19.save(), e19.clip(), e19.fillRect(0, 0, Math.max(t7, r7) + 1, Math.max(n7, i7)), e19.restore();
}
function s8(e19, t7) {
  return Math.abs(e19[t7 * 4] - 210) > 2 || Math.abs(e19[t7 * 4 + 3] - 191.25) > 2;
}
function c8(e19, t7, n7, r7) {
  let i7 = so(n7, t7, e19), a7 = _a(t7, r7, n7), o7 = t7.getMetersPerUnit();
  o7 !== void 0 && (a7 *= o7);
  let s7 = e19.getMetersPerUnit();
  s7 !== void 0 && (a7 /= s7);
  let c7 = e19.getExtent();
  if (!c7 || ue(c7, i7)) {
    let t9 = _a(e19, a7, i7) / a7;
    isFinite(t9) && t9 > 0 && (a7 /= t9);
  }
  return a7;
}
var l8 = 10, u8 = 0.25, d8 = class {
  constructor(e19, t7, n7, r7, i7, a7, o7) {
    this.sourceProj_ = e19, this.targetProj_ = t7;
    let s7 = {}, c7 = o7 ? /* @__PURE__ */ (function(e20) {
      return (function(t9, n9, r9, i9) {
        let a9 = t9.length;
        r9 = r9 === void 0 ? 2 : r9, i9 ?? (i9 = r9), n9 = n9 === void 0 ? Array(a9) : n9;
        for (let o9 = 0; o9 < a9; o9 += i9) {
          let a10 = e20(t9.slice(o9, o9 + r9)), s9 = a10.length;
          for (let e21 = 0, r10 = i9; e21 < r10; ++e21) n9[o9 + e21] = e21 >= s9 ? t9[o9 + e21] : a10[e21];
        }
        return n9;
      });
    })((e20) => R(o7, so(e20, this.targetProj_, this.sourceProj_))) : oo(this.targetProj_, this.sourceProj_);
    this.transformInv_ = function(e20) {
      let t9 = e20[0] + `/` + e20[1];
      return s7[t9] || (s7[t9] = c7(e20)), s7[t9];
    }, this.maxSourceExtent_ = r7, this.errorThresholdSquared_ = i7 * i7, this.triangles_ = [], this.wrapsXInSource_ = false, this.canWrapXInSource_ = this.sourceProj_.canWrapX() && !!r7 && !!this.sourceProj_.getExtent() && I(r7) >= I(this.sourceProj_.getExtent()), this.sourceWorldWidth_ = this.sourceProj_.getExtent() ? I(this.sourceProj_.getExtent()) : void 0, this.targetWorldWidth_ = this.targetProj_.getExtent() ? I(this.targetProj_.getExtent()) : void 0;
    let l7 = gt(n7), u7 = _t(n7), d7 = lt(n7), f7 = ct(n7), p7 = this.transformInv_(l7), m7 = this.transformInv_(u7), h7 = this.transformInv_(d7), g7 = this.transformInv_(f7), _5 = l8 + (a7 ? Math.max(0, Math.ceil(Math.log2(st(n7) / (a7 * a7 * 256 * 256)))) : 0);
    if (this.addQuad_(l7, u7, d7, f7, p7, m7, h7, g7, _5), this.wrapsXInSource_) {
      let e20 = this.sourceWorldWidth_;
      if (!e20) return;
      let t9 = 1 / 0;
      this.triangles_.forEach(function(e21, n9, r9) {
        t9 = Math.min(t9, e21.source[0][0], e21.source[1][0], e21.source[2][0]);
      }), this.triangles_.forEach((n9) => {
        if (Math.max(n9.source[0][0], n9.source[1][0], n9.source[2][0]) - t9 > e20 / 2) {
          let r9 = [[n9.source[0][0], n9.source[0][1]], [n9.source[1][0], n9.source[1][1]], [n9.source[2][0], n9.source[2][1]]];
          r9[0][0] - t9 > e20 / 2 && (r9[0][0] -= e20), r9[1][0] - t9 > e20 / 2 && (r9[1][0] -= e20), r9[2][0] - t9 > e20 / 2 && (r9[2][0] -= e20);
          let i9 = Math.min(r9[0][0], r9[1][0], r9[2][0]);
          Math.max(r9[0][0], r9[1][0], r9[2][0]) - i9 < e20 / 2 && (n9.source = r9);
        }
      });
    }
    s7 = {};
  }
  addTriangle_(e19, t7, n7, r7, i7, a7) {
    this.triangles_.push({ source: [r7, i7, a7], target: [e19, t7, n7] });
  }
  addQuad_(e19, t7, n7, r7, i7, a7, o7, s7, c7) {
    let l7 = oe([i7, a7, o7, s7]), u7 = this.sourceWorldWidth_, d7 = u7 ? I(l7) / u7 : void 0, f7 = this.sourceProj_.canWrapX() && d7 !== void 0 && d7 > 0.5 && d7 < 1, p7 = false;
    if (c7 > 0 && (this.targetProj_.isGlobal() && this.targetWorldWidth_ && (p7 = I(oe([e19, t7, n7, r7])) / this.targetWorldWidth_ > u8 || p7), !f7 && this.sourceProj_.isGlobal() && d7 && (p7 = d7 > u8 || p7)), !p7 && this.maxSourceExtent_ && isFinite(l7[0]) && isFinite(l7[1]) && isFinite(l7[2]) && isFinite(l7[3]) && !en(l7, this.maxSourceExtent_)) return;
    let m7 = 0;
    if (!p7 && (!isFinite(i7[0]) || !isFinite(i7[1]) || !isFinite(a7[0]) || !isFinite(a7[1]) || !isFinite(o7[0]) || !isFinite(o7[1]) || !isFinite(s7[0]) || !isFinite(s7[1]))) {
      if (c7 > 0) p7 = true;
      else if ((m7 = (!isFinite(i7[0]) || !isFinite(i7[1]) ? 8 : 0) + (!isFinite(a7[0]) || !isFinite(a7[1]) ? 4 : 0) + (!isFinite(o7[0]) || !isFinite(o7[1]) ? 2 : 0) + +(!isFinite(s7[0]) || !isFinite(s7[1]))) != 1 && m7 != 2 && m7 != 4 && m7 != 8) return;
    }
    if (c7 > 0) {
      if (!p7) {
        let t9 = [(e19[0] + n7[0]) / 2, (e19[1] + n7[1]) / 2], r9 = this.transformInv_(t9), a9;
        a9 = f7 ? (un(i7[0], u7) + un(o7[0], u7)) / 2 - un(r9[0], u7) : (i7[0] + o7[0]) / 2 - r9[0];
        let s9 = (i7[1] + o7[1]) / 2 - r9[1];
        p7 = a9 * a9 + s9 * s9 > this.errorThresholdSquared_;
      }
      if (p7) {
        if (Math.abs(e19[0] - n7[0]) <= Math.abs(e19[1] - n7[1])) {
          let l9 = [(t7[0] + n7[0]) / 2, (t7[1] + n7[1]) / 2], u9 = this.transformInv_(l9), d9 = [(r7[0] + e19[0]) / 2, (r7[1] + e19[1]) / 2], f9 = this.transformInv_(d9);
          this.addQuad_(e19, t7, l9, d9, i7, a7, u9, f9, c7 - 1), this.addQuad_(d9, l9, n7, r7, f9, u9, o7, s7, c7 - 1);
        } else {
          let l9 = [(e19[0] + t7[0]) / 2, (e19[1] + t7[1]) / 2], u9 = this.transformInv_(l9), d9 = [(n7[0] + r7[0]) / 2, (n7[1] + r7[1]) / 2], f9 = this.transformInv_(d9);
          this.addQuad_(e19, l9, d9, r7, i7, u9, f9, s7, c7 - 1), this.addQuad_(l9, t7, n7, d9, u9, a7, o7, f9, c7 - 1);
        }
        return;
      }
    }
    if (f7) {
      if (!this.canWrapXInSource_) return;
      this.wrapsXInSource_ = true;
    }
    m7 & 11 || this.addTriangle_(e19, n7, r7, i7, o7, s7), m7 & 14 || this.addTriangle_(e19, n7, t7, i7, o7, a7), m7 && (m7 & 13 || this.addTriangle_(t7, r7, e19, a7, s7, i7), m7 & 7 || this.addTriangle_(t7, r7, n7, a7, s7, o7));
  }
  calculateSourceExtent() {
    let e19 = me();
    return this.triangles_.forEach(function(t7, n7, r7) {
      let i7 = t7.source;
      rt(e19, i7[0]), rt(e19, i7[1]), rt(e19, i7[2]);
    }), e19;
  }
  getTriangles() {
    return this.triangles_;
  }
}, f8 = 0.5, p8 = class extends fl {
  constructor(e19, t7, n7, r7, i7, a7, o7, s7, c7, l7, u7, d7) {
    super(i7, B.IDLE, d7), this.renderEdges_ = u7 !== void 0 && u7, this.pixelRatio_ = o7, this.gutter_ = s7, this.canvas_ = null, this.sourceTileGrid_ = t7, this.targetTileGrid_ = r7, this.wrappedTileCoord_ = a7 || i7, this.sourceTiles_ = [], this.sourcesListenerKeys_ = null, this.sourceZ_ = 0, this.clipExtent_ = e19.canWrapX() && e19.getExtent() || void 0;
    let f7 = r7.getTileCoordExtent(this.wrappedTileCoord_), p7 = this.targetTileGrid_.getExtent(), m7 = this.sourceTileGrid_.getExtent(), h7 = p7 ? mt(f7, p7) : f7;
    if (st(h7) === 0) {
      this.state = B.EMPTY;
      return;
    }
    let g7 = e19.getExtent();
    g7 && (m7 = m7 ? mt(m7, g7) : g7);
    let _5 = r7.getResolution(this.wrappedTileCoord_[0]), v2 = (function(e20, t9, n9, r9) {
      let i9 = c8(e20, t9, ut(n9), r9);
      return (!isFinite(i9) || i9 <= 0) && ot(n9, function(n10) {
        return i9 = c8(e20, t9, n10, r9), isFinite(i9) && i9 > 0;
      }), i9;
    })(e19, n7, h7, _5);
    if (!isFinite(v2) || v2 <= 0) {
      this.state = B.EMPTY;
      return;
    }
    let y2 = l7 === void 0 ? f8 : l7;
    if (this.triangulation_ = new d8(e19, n7, h7, m7 || void 0, v2 * y2, _5), this.triangulation_.getTriangles().length === 0) {
      this.state = B.EMPTY;
      return;
    }
    this.sourceZ_ = t7.getZForResolution(v2);
    let b2 = this.triangulation_.calculateSourceExtent();
    if (m7 && (e19.canWrapX() ? (b2[1] = L(b2[1], m7[1], m7[3]), b2[3] = L(b2[3], m7[1], m7[3])) : b2 = mt(b2, m7)), !st(b2)) this.state = B.EMPTY;
    else {
      let n9 = 0, r9 = 0;
      e19.canWrapX() && (n9 = I(g7), r9 = Math.floor((b2[0] - g7[0]) / n9)), rn(b2.slice(), e19, true).forEach((e20) => {
        let i9 = t7.getTileRangeForExtentAndZ(e20, this.sourceZ_);
        for (let e21 = i9.minX; e21 <= i9.maxX; e21++) for (let t9 = i9.minY; t9 <= i9.maxY; t9++) {
          let i10 = r9 * n9;
          this.sourceTiles_.push({ getTile: () => c7(this.sourceZ_, e21, t9, o7), offset: i10 });
        }
        ++r9;
      }), this.sourceTiles_.length === 0 && (this.state = B.EMPTY);
    }
  }
  getImage() {
    return this.canvas_;
  }
  reproject_() {
    let e19 = [];
    if (this.sourceTiles_.forEach((t7) => {
      var _a2;
      let n7 = t7.tile;
      if (n7 && n7.getState() == B.LOADED) {
        let r7 = this.sourceTileGrid_.getTileCoordExtent(n7.tileCoord);
        r7[0] += t7.offset, r7[2] += t7.offset;
        let i7 = (_a2 = this.clipExtent_) == null ? void 0 : _a2.slice();
        i7 && (i7[0] += t7.offset, i7[2] += t7.offset);
        let a7 = n7.getImage();
        if (!a7) return;
        e19.push({ extent: r7, clipExtent: i7, image: a7 });
      }
    }), this.sourceTiles_.length = 0, e19.length === 0) this.state = B.ERROR;
    else {
      let t7 = this.wrappedTileCoord_[0], n7 = this.targetTileGrid_.getTileSize(t7), r7 = typeof n7 == `number` ? n7 : n7[0], i7 = typeof n7 == `number` ? n7 : n7[1], a7 = this.targetTileGrid_.getResolution(t7), o7 = this.sourceTileGrid_.getResolution(this.sourceZ_), s7 = this.targetTileGrid_.getTileCoordExtent(this.wrappedTileCoord_);
      this.canvas_ = (function(e20, t9, n9, r9, i9, a9, o9, s9, c7, l7, u7, d7, f7, p7) {
        let m7 = V(Math.round(n9 * e20), Math.round(n9 * t9), a8);
        if (d7 || (m7.imageSmoothingEnabled = false), c7.length === 0) return m7.canvas;
        function h7(e21) {
          return Math.round(e21 * n9) / n9;
        }
        m7.scale(n9, n9), m7.globalCompositeOperation = `lighter`;
        let g7 = me();
        c7.forEach(function(e21, t10, n10) {
          nt(g7, e21.extent);
        });
        let _5, v2 = n9 / r9, y2 = (d7 ? 1 : 1 + 2 ** -24) / v2;
        {
          let e21 = V(Math.round(I(g7) * v2), Math.round(pt(g7) * v2), a8);
          _5 = e21, d7 || (e21.imageSmoothingEnabled = false), c7.forEach(function(t10, n10, r10) {
            if (t10.image.width > 0 && t10.image.height > 0) {
              if (t10.clipExtent) {
                e21.save();
                let n12 = (t10.clipExtent[0] - g7[0]) * v2, r12 = -(t10.clipExtent[3] - g7[3]) * v2, i11 = I(t10.clipExtent) * v2, a11 = pt(t10.clipExtent) * v2;
                e21.rect(d7 ? n12 : Math.round(n12), d7 ? r12 : Math.round(r12), d7 ? i11 : Math.round(n12 + i11) - Math.round(n12), d7 ? a11 : Math.round(r12 + a11) - Math.round(r12)), e21.clip();
              }
              let n11 = (t10.extent[0] - g7[0]) * v2, r11 = -(t10.extent[3] - g7[3]) * v2, i10 = I(t10.extent) * v2, a10 = pt(t10.extent) * v2;
              e21.drawImage(t10.image, l7, l7, t10.image.width - 2 * l7, t10.image.height - 2 * l7, d7 ? n11 : Math.round(n11), d7 ? r11 : Math.round(r11), d7 ? i10 : Math.round(n11 + i10) - Math.round(n11), d7 ? a10 : Math.round(r11 + a10) - Math.round(r11)), t10.clipExtent && e21.restore();
            }
          });
        }
        let b2 = gt(o9);
        return s9.getTriangles().forEach(function(e21, t10, n10) {
          let r10 = e21.source, i10 = e21.target, o10 = r10[0][0], s10 = r10[0][1], l9 = r10[1][0], u9 = r10[1][1], f9 = r10[2][0], p9 = r10[2][1], v3 = h7((i10[0][0] - b2[0]) / a9), x2 = h7(-(i10[0][1] - b2[1]) / a9), S2 = h7((i10[1][0] - b2[0]) / a9), C2 = h7(-(i10[1][1] - b2[1]) / a9), w2 = h7((i10[2][0] - b2[0]) / a9), T2 = h7(-(i10[2][1] - b2[1]) / a9), E2 = o10, D2 = s10;
          s10 = o10 = 0, l9 -= E2, u9 -= D2, f9 -= E2, p9 -= D2;
          let O2 = (function(e23) {
            let t11 = e23.length;
            for (let n12 = 0; n12 < t11; n12++) {
              let r11 = n12, i11 = Math.abs(e23[n12][n12]);
              for (let a11 = n12 + 1; a11 < t11; a11++) {
                let t12 = Math.abs(e23[a11][n12]);
                t12 > i11 && (i11 = t12, r11 = a11);
              }
              if (i11 === 0) return null;
              let a10 = e23[r11];
              e23[r11] = e23[n12], e23[n12] = a10;
              for (let r12 = n12 + 1; r12 < t11; r12++) {
                let i12 = -e23[r12][n12] / e23[n12][n12];
                for (let a11 = n12; a11 < t11 + 1; a11++) n12 == a11 ? e23[r12][a11] = 0 : e23[r12][a11] += i12 * e23[n12][a11];
              }
            }
            let n11 = Array(t11);
            for (let r11 = t11 - 1; r11 >= 0; r11--) {
              n11[r11] = e23[r11][t11] / e23[r11][r11];
              for (let i11 = r11 - 1; i11 >= 0; i11--) e23[i11][t11] -= e23[i11][r11] * n11[r11];
            }
            return n11;
          })([[l9, u9, 0, 0, S2 - v3], [f9, p9, 0, 0, w2 - v3], [0, 0, l9, u9, C2 - x2], [0, 0, f9, p9, T2 - x2]]), k2;
          if (O2) {
            if (m7.save(), m7.beginPath(), (function() {
              if (i8 === void 0) {
                let e23 = V(6, 6, a8);
                e23.globalCompositeOperation = `lighter`, e23.fillStyle = `rgba(210, 0, 0, 0.75)`, o8(e23, 4, 5, 4, 0), o8(e23, 4, 5, 0, 5);
                let t11 = e23.getImageData(0, 0, 3, 3).data;
                i8 = s8(t11, 0) || s8(t11, 4) || s8(t11, 8), hl(e23), a8.push(e23.canvas);
              }
              return i8;
            })() || !d7) {
              m7.moveTo(S2, C2);
              let e23 = v3 - S2, t11 = x2 - C2;
              for (let n11 = 0; n11 < 4; n11++) m7.lineTo(S2 + h7((n11 + 1) * e23 / 4), C2 + h7(n11 * t11 / 3)), n11 != 3 && m7.lineTo(S2 + h7((n11 + 1) * e23 / 4), C2 + h7((n11 + 1) * t11 / 3));
              m7.lineTo(w2, T2);
            } else m7.moveTo(S2, C2), m7.lineTo(v3, x2), m7.lineTo(w2, T2);
            if (m7.clip(), m7.transform(O2[0], O2[2], O2[1], O2[3], v3, x2), m7.translate(g7[0] - E2, g7[3] - D2), _5) k2 = _5.canvas, m7.scale(y2, -y2);
            else {
              let e23 = c7[0], t11 = e23.extent;
              k2 = e23.image, m7.scale(I(t11) / k2.width, -pt(t11) / k2.height);
            }
            m7.drawImage(k2, 0, 0), m7.restore();
          }
        }), _5 && (hl(_5), a8.push(_5.canvas)), u7 && (m7.save(), m7.globalCompositeOperation = `source-over`, m7.strokeStyle = `black`, m7.lineWidth = 1, s9.getTriangles().forEach(function(e21, t10, n10) {
          let r10 = e21.target, i10 = (r10[0][0] - b2[0]) / a9, o10 = -(r10[0][1] - b2[1]) / a9, s10 = (r10[1][0] - b2[0]) / a9, c9 = -(r10[1][1] - b2[1]) / a9, l9 = (r10[2][0] - b2[0]) / a9, u9 = -(r10[2][1] - b2[1]) / a9;
          m7.beginPath(), m7.moveTo(s10, c9), m7.lineTo(i10, o10), m7.lineTo(l9, u9), m7.closePath(), m7.stroke();
        }), m7.restore()), m7.canvas;
      })(r7, i7, this.pixelRatio_, o7, this.sourceTileGrid_.getExtent() ?? s7, a7, s7, this.triangulation_, e19, this.gutter_, this.renderEdges_, this.interpolate), this.state = B.LOADED;
    }
    this.changed();
  }
  load() {
    for (let e19 of this.sourceTiles_) e19.tile = e19.getTile();
    if (this.state == B.IDLE) {
      this.state = B.LOADING, this.changed();
      let e19 = 0;
      this.sourcesListenerKeys_ = [], this.sourceTiles_.forEach((t7) => {
        let n7 = t7.tile;
        if (!n7) return;
        let r7 = n7.getState();
        if (r7 == B.IDLE || r7 == B.LOADING) {
          e19++;
          let t9 = f(n7, h.CHANGE, () => {
            let r9 = n7.getState();
            (r9 == B.LOADED || r9 == B.ERROR || r9 == B.EMPTY) && (m(t9), --e19 === 0 && (this.unlistenSources_(), this.reproject_()));
          });
          this.sourcesListenerKeys_.push(t9);
        }
      }), e19 === 0 ? setTimeout(this.reproject_.bind(this), 0) : this.sourceTiles_.forEach(function(e20) {
        let t7 = e20.tile;
        t7 && t7.getState() == B.IDLE && t7.load();
      });
    }
  }
  unlistenSources_() {
    this.sourcesListenerKeys_ && (this.sourcesListenerKeys_ = (this.sourcesListenerKeys_.forEach(m), null));
  }
  release() {
    this.canvas_ && (this.canvas_ = (hl(this.canvas_.getContext(`2d`)), a8.push(this.canvas_), null)), this.sourceTiles_.length = 0, super.release();
  }
}, m8 = class {
  constructor(e19) {
    this.highWaterMark = e19 === void 0 ? 2048 : e19, this.count_ = 0, this.entries_ = {}, this.oldest_ = null, this.newest_ = null;
  }
  deleteOldest() {
    let e19 = this.pop();
    e19 instanceof g && e19.dispose();
  }
  canExpireCache() {
    return this.highWaterMark > 0 && this.getCount() > this.highWaterMark;
  }
  expireCache(e19) {
    for (; this.canExpireCache(); ) this.deleteOldest();
  }
  clear() {
    for (; this.oldest_; ) this.deleteOldest();
  }
  containsKey(e19) {
    return this.entries_.hasOwnProperty(e19);
  }
  forEach(e19) {
    let t7 = this.oldest_;
    for (; t7; ) e19(t7.value_, t7.key_, this), t7 = t7.newer;
  }
  get(e19, t7) {
    let n7 = this.entries_[e19];
    return P(n7 !== void 0, `Tried to get a value for a key that does not exist in the cache`), n7 === this.newest_ || (n7 === this.oldest_ ? (this.oldest_ = this.oldest_.newer, this.oldest_.older = null) : (n7.newer.older = n7.older, n7.older.newer = n7.newer), n7.newer = null, n7.older = this.newest_, this.newest_.newer = n7, this.newest_ = n7), n7.value_;
  }
  remove(e19) {
    let t7 = this.entries_[e19];
    return P(t7 !== void 0, `Tried to get a value for a key that does not exist in the cache`), t7 === this.newest_ ? (this.newest_ = t7.older, this.newest_ && (this.newest_.newer = null)) : t7 === this.oldest_ ? (this.oldest_ = t7.newer, this.oldest_ && (this.oldest_.older = null)) : (t7.newer.older = t7.older, t7.older.newer = t7.newer), delete this.entries_[e19], --this.count_, t7.value_;
  }
  getCount() {
    return this.count_;
  }
  getKeys() {
    let e19 = Array(this.count_), t7 = 0, n7;
    for (n7 = this.newest_; n7; n7 = n7.older) e19[t7++] = n7.key_;
    return e19;
  }
  getValues() {
    let e19 = Array(this.count_), t7 = 0, n7;
    for (n7 = this.newest_; n7; n7 = n7.older) e19[t7++] = n7.value_;
    return e19;
  }
  peekLast() {
    return this.oldest_.value_;
  }
  peekLastKey() {
    return this.oldest_.key_;
  }
  peekFirstKey() {
    return this.newest_.key_;
  }
  peek(e19) {
    var _a2;
    return (_a2 = this.entries_[e19]) == null ? void 0 : _a2.value_;
  }
  pop() {
    let e19 = this.oldest_;
    return delete this.entries_[e19.key_], e19.newer && (e19.newer.older = null), this.oldest_ = e19.newer, this.oldest_ || (this.newest_ = null), --this.count_, e19.value_;
  }
  replace(e19, t7) {
    this.get(e19), this.entries_[e19].value_ = t7;
  }
  set(e19, t7) {
    P(!(e19 in this.entries_), `Tried to set a value for a key that is used already`);
    let n7 = { key_: e19, newer: null, older: this.newest_, value_: t7 };
    this.newest_ ? this.newest_.newer = n7 : this.oldest_ = n7, this.newest_ = n7, this.entries_[e19] = n7, ++this.count_;
  }
  setSize(e19) {
    this.highWaterMark = e19;
  }
};
function h8(e19, t7, n7, r7) {
  return r7 === void 0 ? [e19, t7, n7] : (r7[0] = e19, r7[1] = t7, r7[2] = n7, r7);
}
function g8(e19, t7, n7, r7, i7) {
  return `${T(e19)},${t7},${n7 + `/` + r7 + `/` + i7}`;
}
function _8(e19, t7, n7) {
  if (!(n7 in e19)) return e19[n7] = /* @__PURE__ */ new Set([t7]), true;
  let r7 = e19[n7], i7 = r7.has(t7);
  return i7 || r7.add(t7), !i7;
}
function ex(e19, t7, n7) {
  let r7 = e19[n7];
  return r7 ? r7.delete(t7) : false;
}
function tx(e19, t7) {
  let n7 = e19.layerStatesArray[e19.layerIndex];
  if (n7.extent && (t7 = mt(t7, mo(n7.extent, e19.viewState.projection))), !n7.layer) return t7;
  let r7 = n7.layer.getRenderSource();
  if (!r7.getWrapX()) {
    let n9 = r7.getTileGridForProjection(e19.viewState.projection).getExtent();
    n9 && (t7 = mt(t7, n9));
  }
  return t7;
}
var nx = class extends e0 {
  constructor(e19, t7) {
    super(e19), t7 || (t7 = {}), this.extentChanged = true, this.renderComplete = false, this.renderedExtent_ = null, this.renderedPixelRatio, this.renderedProjection = null, this.renderedTiles = [], this.renderedSourceRevision_, this.tempExtent = me(), this.tempTileRange_ = new hb(0, 0, 0, 0), this.tempTileCoord_ = h8(0, 0, 0);
    let n7 = t7.cacheSize === void 0 ? 512 : t7.cacheSize;
    this.tileCache_ = new m8(n7), this.sourceTileCache_ = null, this.layerExtent = null, this.maxStaleKeys = n7 * 0.5;
  }
  getTileCache() {
    return this.tileCache_;
  }
  getSourceTileCache() {
    return this.sourceTileCache_ || (this.sourceTileCache_ = new m8(512)), this.sourceTileCache_;
  }
  getOrCreateTile(e19, t7, n7, r7) {
    let i7 = this.tileCache_, a7 = this.getLayer().getSource();
    if (!a7) return null;
    let o7 = g8(a7, a7.getKey(), e19, t7, n7), s7;
    if (i7.containsKey(o7)) {
      if (!(s7 = i7.get(o7))) return null;
    } else {
      let c7 = r7.viewState.projection, l7 = a7.getProjection();
      if (!(s7 = a7.getTile(e19, t7, n7, r7.pixelRatio, c7, !l7 || ro(l7, c7) ? void 0 : this.getSourceTileCache()))) return null;
      i7.set(o7, s7);
    }
    return s7;
  }
  getTile(e19, t7, n7, r7) {
    return this.getOrCreateTile(e19, t7, n7, r7) || null;
  }
  getData(e19) {
    let t7 = this.frameState;
    if (!t7) return null;
    let n7 = this.getLayer(), r7 = R(t7.pixelToCoordinateTransform, e19.slice()), i7 = n7.getExtent();
    if (i7 && !ue(i7, r7)) return null;
    let a7 = t7.viewState, o7 = n7.getRenderSource();
    if (!o7) return null;
    let s7 = o7.getTileGridForProjection(a7.projection), c7 = o7.getTilePixelRatio(t7.pixelRatio);
    for (let e20 = s7.getZForResolution(a7.resolution); e20 >= s7.getMinZoom(); --e20) {
      let n9 = s7.getTileCoordForCoordAndZ(r7, e20), i9 = this.getTile(e20, n9[1], n9[2], t7);
      if (!i9 || i9.getState() !== B.LOADED) continue;
      let l7 = s7.getOrigin(e20), u7 = gh(s7.getTileSize(e20)), d7 = s7.getResolution(e20), f7 = null;
      if (i9 instanceof tu || i9 instanceof p8) f7 = i9.getImage();
      else if (i9 instanceof r8) {
        let e21 = i9.getData();
        e21 && (f7 = _b(e21));
      }
      if (!f7) continue;
      let p7 = Math.floor(c7 * ((r7[0] - l7[0]) / d7 - n9[1] * u7[0])), m7 = Math.floor(c7 * ((l7[1] - r7[1]) / d7 - n9[2] * u7[1])), h7 = Math.round(c7 * o7.getGutterForProjection(a7.projection));
      return this.getImageData(f7, p7 + h7, m7 + h7);
    }
    return null;
  }
  readData(e19) {
    var _a2;
    let t7 = this.getLayer().getRenderSource();
    if (!t7) return null;
    let n7 = e19.viewState, r7 = n7.projection;
    if (t7.getGutterForProjection(r7)) throw Error(`readData() does not support sources with a gutter`);
    let i7 = t7.getTileGridForProjection(r7), a7 = n7.resolution, o7 = e19.extent, s7 = i7.getZForResolution(a7), c7 = {};
    this.enqueueTiles(e19, o7, s7, c7, 0);
    let l7 = c7[s7];
    if (!l7) return null;
    let u7 = [], d7 = true;
    if (l7.forEach((e20) => {
      let t9 = e20.getState();
      t9 === B.LOADED ? u7.push(e20) : t9 !== B.ERROR && t9 !== B.EMPTY && (d7 = false);
    }), !d7 || u7.length === 0) return null;
    let f7 = e19.size[0], p7 = e19.size[1], m7 = u7[0], h7 = e82(m7.getData());
    if (!h7 || h7 instanceof DataView) throw Error(`ol/renderer/canvas/TileLayer#readData only supports typed array tile data`);
    let g7 = m7.getSize(), _5 = Math.round(h7.length / (g7[0] * g7[1])), v2 = new h7.constructor(f7 * p7 * _5);
    for (let e20 of u7) {
      let t9 = i7.getTileCoordExtent(e20.tileCoord, this.tempExtent), n9 = e20.getSize(), r9 = e82(e20.getData()), s9 = (t9[0] - o7[0]) / a7 - 0.5, c9 = (o7[3] - t9[3]) / a7 - 0.5, l9 = I(t9) / a7, u9 = pt(t9) / a7, d9 = n9[0] / l9, m9 = n9[1] / u9, h9 = Math.max(0, Math.ceil(s9)), g9 = Math.min(f7, Math.ceil(s9 + l9)), y2 = Math.max(0, Math.ceil(c9)), b2 = Math.min(p7, Math.ceil(c9 + u9));
      for (let e21 = y2; e21 < b2; ++e21) {
        let t10 = Math.min(Math.floor((e21 - c9) * m9), n9[1] - 1);
        for (let i9 = h9; i9 < g9; ++i9) {
          let a9 = Math.min(Math.floor((i9 - s9) * d9), n9[0] - 1), o9 = (t10 * n9[0] + a9) * _5, c10 = (e21 * f7 + i9) * _5;
          for (let e23 = 0; e23 < _5; ++e23) v2[c10 + e23] = r9[o9 + e23];
        }
      }
    }
    return this.updateCacheSize(l7.size), this.tileCache_.expireCache(), (_a2 = this.sourceTileCache_) == null ? void 0 : _a2.expireCache(), { data: v2, width: f7, height: p7, bandCount: _5 };
  }
  prepareFrame(e19) {
    var _a2;
    this.renderedProjection ? e19.viewState.projection !== this.renderedProjection && (this.tileCache_.clear(), this.renderedProjection = e19.viewState.projection) : this.renderedProjection = e19.viewState.projection;
    let t7 = this.getLayer().getSource();
    if (!t7) return false;
    let n7 = t7.getRevision();
    return this.renderedSourceRevision_ ? this.renderedSourceRevision_ !== n7 && (this.renderedSourceRevision_ = n7, this.renderedSourceKey_ === t7.getKey() && (this.tileCache_.clear(), (_a2 = this.sourceTileCache_) == null ? void 0 : _a2.clear())) : this.renderedSourceRevision_ = n7, true;
  }
  enqueueTilesForNextExtent() {
    return true;
  }
  enqueueTiles(e19, t7, n7, r7, i7) {
    let a7 = e19.viewState, o7 = this.getLayer(), s7 = o7.getRenderSource();
    if (!s7) return;
    let c7 = s7.getTileGridForProjection(a7.projection), l7 = T(s7);
    l7 in e19.wantedTiles || (e19.wantedTiles[l7] = {});
    let u7 = e19.wantedTiles[l7], d7 = o7.getMapInternal(), f7 = Math.max(n7 - i7, c7.getMinZoom(), c7.getZForResolution(Math.min(o7.getMaxResolution(), d7 ? d7.getView().getResolutionForZoom(Math.max(o7.getMinZoom(), 0)) : c7.getResolution(0)), s7.zDirection)), p7 = a7.rotation, m7 = p7 ? ft(a7.center, a7.resolution, p7, e19.size) : void 0;
    for (let i9 = n7; i9 >= f7; --i9) {
      let n9 = c7.getTileRangeForExtentAndZ(t7, i9, this.tempTileRange_), a9 = c7.getResolution(i9);
      for (let t9 = n9.minX; t9 <= n9.maxX; ++t9) for (let o9 = n9.minY; o9 <= n9.maxY; ++o9) {
        if (p7 && m7 && !c7.tileCoordIntersectsViewport([i9, t9, o9], m7)) continue;
        let n10 = this.getTile(i9, t9, o9, e19);
        if (!n10 || !_8(r7, n10, i9)) continue;
        let s9 = n10.getKey();
        if (u7[s9] = true, n10.getState() === B.IDLE && !e19.tileQueue.isKeyQueued(s9)) {
          let r9 = h8(i9, t9, o9, this.tempTileCoord_);
          e19.tileQueue.enqueue([n10, l7, c7.getTileCoordCenter(r9), a9]);
        }
      }
    }
  }
  findStaleTile_(e19, t7) {
    let n7 = this.tileCache_, r7 = e19[0], i7 = e19[1], a7 = e19[2], o7 = this.getStaleKeys(), s7 = this.getLayer().getSource();
    if (!s7) return false;
    for (let e20 = 0; e20 < o7.length; ++e20) {
      let c7 = g8(s7, o7[e20], r7, i7, a7);
      if (n7.containsKey(c7)) {
        let e21 = n7.peek(c7);
        if (e21 && e21.getState() === B.LOADED) return e21.endTransition(T(this)), _8(t7, e21, r7), true;
      }
    }
    return false;
  }
  findAltTiles_(e19, t7, n7, r7) {
    let i7 = e19.getTileRangeForTileCoordAndZ(t7, n7, this.tempTileRange_);
    if (!i7) return false;
    let a7 = true, o7 = this.tileCache_, s7 = this.getLayer().getRenderSource();
    if (!s7) return false;
    let c7 = s7.getKey();
    for (let e20 = i7.minX; e20 <= i7.maxX; ++e20) for (let t9 = i7.minY; t9 <= i7.maxY; ++t9) {
      let i9 = g8(s7, c7, n7, e20, t9), l7 = false;
      if (o7.containsKey(i9)) {
        let e21 = o7.peek(i9);
        e21 && e21.getState() === B.LOADED && (_8(r7, e21, n7), l7 = true);
      }
      l7 || (a7 = false);
    }
    return a7;
  }
  renderFrame(e19, t7) {
    this.renderComplete = true;
    let n7 = e19.layerStatesArray[e19.layerIndex], r7 = e19.viewState, i7 = r7.projection, a7 = r7.resolution, o7 = r7.center, s7 = e19.pixelRatio, c7 = this.getLayer(), l7 = c7.getSource();
    if (!l7) return this.getContainerElement();
    let u7 = l7.getTileGridForProjection(i7), d7 = u7.getZForResolution(a7, l7.zDirection), f7 = u7.getResolution(d7);
    this.updateStaleKeys(l7.getKey());
    let p7 = e19.extent, m7 = l7.getTilePixelRatio(s7);
    this.prepareContainer(e19, t7);
    let h7 = this.getCanvasContext().canvas.width, g7 = this.getCanvasContext().canvas.height;
    this.layerExtent = n7.extent ? mo(n7.extent, i7) : null, this.layerExtent && (p7 = mt(p7, this.layerExtent));
    let v2 = f7 * h7 / 2 / m7, y2 = f7 * g7 / 2 / m7, b2 = [o7[0] - v2, o7[1] - y2, o7[0] + v2, o7[1] + y2], x2 = {};
    this.renderedTiles.length = 0;
    let S2 = c7.getPreload();
    if (e19.nextExtent && this.enqueueTilesForNextExtent()) {
      let t9 = u7.getZForResolution(r7.nextResolution ?? a7, l7.zDirection), n9 = tx(e19, e19.nextExtent);
      this.enqueueTiles(e19, n9, t9, x2, S2);
    }
    let C2 = tx(e19, p7);
    if (this.enqueueTiles(e19, C2, d7, x2, 0), S2 > 0 && setTimeout(() => {
      this.enqueueTiles(e19, C2, d7 - 1, x2, S2 - 1);
    }, 0), !(d7 in x2)) return this.getContainerElement();
    let w2 = T(this), E2 = e19.time;
    for (let t9 of x2[d7]) {
      let n9 = t9.getState();
      if (n9 === B.EMPTY) continue;
      let r9 = t9.tileCoord;
      if (n9 === B.LOADED && t9.getAlpha(w2, E2) === 1) {
        t9.endTransition(w2);
        continue;
      }
      if (n9 !== B.ERROR && (this.renderComplete = false), this.findStaleTile_(r9, x2)) {
        ex(x2, t9, d7), e19.animate = true;
        continue;
      }
      if (this.findAltTiles_(u7, r9, d7 + 1, x2)) continue;
      let i9 = u7.getMinZoom();
      for (let e20 = d7 - 1; e20 >= i9 && !this.findAltTiles_(u7, r9, e20, x2); --e20) ;
    }
    let D2 = f7 / a7 * s7 / m7, O2 = this.getRenderContext(e19);
    es(this.tempTransform, h7 / 2, g7 / 2, D2, D2, 0, -h7 / 2, -g7 / 2), this.layerExtent && this.clipUnrotated(O2, e19, this.layerExtent), l7.getInterpolate() || (O2.imageSmoothingEnabled = false), this.preRender(O2, e19);
    let k2 = Object.keys(x2).map(Number);
    k2.sort(_);
    let A2 = [], j2 = [], M2 = [];
    for (let t9 = k2.length - 1; t9 >= 0; --t9) {
      let n9 = k2[t9], r9 = l7.getTilePixelSize(n9, s7, i7), a9 = u7.getResolution(n9) / f7, o9 = r9[0] * a9 * D2, c9 = r9[1] * a9 * D2, p9 = u7.getTileCoordForCoordAndZ(gt(b2), n9), h9 = u7.getTileCoordExtent(p9), g9 = R(this.tempTransform, [m7 * (h9[0] - b2[0]) / f7, m7 * (b2[3] - h9[3]) / f7]), _5 = m7 * l7.getGutterForProjection(i7);
      for (let t10 of x2[n9]) {
        if (t10.getState() !== B.LOADED) continue;
        let r10 = t10.tileCoord, i9 = p9[1] - r10[1], a10 = Math.round(g9[0] - (i9 - 1) * o9), s9 = p9[2] - r10[2], u9 = Math.round(g9[1] - (s9 - 1) * c9), f9 = Math.round(g9[0] - i9 * o9), m9 = Math.round(g9[1] - s9 * c9), h10 = a10 - f9, v3 = u9 - m9, y3 = n9 === d7;
        if (y3 && t10.inTransition(w2)) {
          M2.push({ tile: t10, x: f9, y: m9, w: h10, h: v3, gutter: _5 }), this.renderedTiles.unshift(t10), this.updateUsedTiles(e19.usedTiles, l7, t10);
          continue;
        }
        let b3 = [f9, m9, f9 + h10, m9 + v3], x3 = [], S3;
        for (let e20 = 0, t11 = A2.length; e20 < t11; ++e20) n9 < j2[e20] && en(b3, A2[e20]) && x3.push(A2[e20]);
        x3.length > 0 && (S3 = an(b3, x3)), A2.push(b3), j2.push(n9), this.drawTile(t10, e19, f9, m9, h10, v3, _5, y3, S3), this.renderedTiles.unshift(t10), this.updateUsedTiles(e19.usedTiles, l7, t10);
      }
    }
    for (let t9 = 0, n9 = M2.length; t9 < n9; ++t9) {
      let { tile: n10, x: r9, y: i9, w: a9, h: o9, gutter: s9 } = M2[t9];
      this.drawTile(n10, e19, r9, i9, a9, o9, s9, true, void 0);
    }
    return this.renderedResolution = f7, this.extentChanged = !this.renderedExtent_ || !tt(this.renderedExtent_, b2), this.renderedExtent_ = b2, this.renderedPixelRatio = s7, this.postRender(this.getCanvasContext(), e19), this.layerExtent && O2.restore(), O2.imageSmoothingEnabled = true, this.renderComplete && e19.postRenderFunctions.push((e20, t9) => {
      var _a2;
      let n9 = T(l7), r9 = t9.wantedTiles[n9], i9 = r9 ? Object.keys(r9).length : 0;
      this.updateCacheSize(i9), this.tileCache_.expireCache(), (_a2 = this.sourceTileCache_) == null ? void 0 : _a2.expireCache();
    }), this.getContainerElement();
  }
  updateCacheSize(e19) {
    this.tileCache_.highWaterMark = Math.max(this.tileCache_.highWaterMark, e19 * 2);
  }
  drawTile(e19, t7, n7, r7, i7, a7, o7, s7, c7) {
    let l7;
    if (e19 instanceof r8) {
      let t9 = e19.getData();
      if (!t9) return;
      if (!(l7 = _b(t9))) throw Error(`Rendering array data is not yet supported`);
    } else l7 = this.getTileImage(e19);
    if (!l7) return;
    let u7 = this.getRenderContext(t7), d7 = T(this), f7 = t7.layerStatesArray[t7.layerIndex], p7 = f7.opacity * (s7 ? e19.getAlpha(d7, t7.time) : 1), m7 = p7 !== u7.globalAlpha;
    m7 && (u7.save(), u7.globalAlpha = p7);
    let h7 = l7.width - 2 * o7, g7 = l7.height - 2 * o7;
    if (c7) {
      let e20 = h7 / i7, t9 = g7 / a7;
      for (let i9 = 0, a9 = c7.length; i9 < a9; ++i9) {
        let a10 = c7[i9], s9 = a10[0], d9 = a10[1], f9 = a10[2] - a10[0], p9 = a10[3] - a10[1];
        u7.drawImage(l7, o7 + (s9 - n7) * e20, o7 + (d9 - r7) * t9, f9 * e20, p9 * t9, s9, d9, f9, p9);
      }
    } else u7.drawImage(l7, o7, o7, h7, g7, n7, r7, i7, a7);
    m7 && u7.restore(), p7 === f7.opacity ? s7 && e19.endTransition(d7) : t7.animate = true;
  }
  getImage() {
    let e19 = this.getCanvasContext();
    return e19 ? e19.canvas : null;
  }
  getTileImage(e19) {
    return e19.getImage() ?? null;
  }
  updateUsedTiles(e19, t7, n7) {
    let r7 = T(t7);
    r7 in e19 || (e19[r7] = {}), e19[r7][n7.getKey()] = true;
  }
}, rx = { PRELOAD: `preload`, USE_INTERIM_TILES_ON_ERROR: `useInterimTilesOnError` }, ix = class extends s4 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = Object.assign({}, e19), n7 = e19.cacheSize;
    delete e19.cacheSize, delete t7.preload, delete t7.useInterimTilesOnError, super(t7), this.on, this.once, this.un, this.cacheSize_ = n7, this.setPreload(e19.preload === void 0 ? 0 : e19.preload), this.setUseInterimTilesOnError(e19.useInterimTilesOnError === void 0 || e19.useInterimTilesOnError);
  }
  getCacheSize() {
    return this.cacheSize_;
  }
  getPreload() {
    return this.get(rx.PRELOAD);
  }
  setPreload(e19) {
    this.set(rx.PRELOAD, e19);
  }
  getUseInterimTilesOnError() {
    return this.get(rx.USE_INTERIM_TILES_ON_ERROR);
  }
  setUseInterimTilesOnError(e19) {
    this.set(rx.USE_INTERIM_TILES_ON_ERROR, e19);
  }
  getData(e19) {
    return super.getData(e19);
  }
}, ax = class extends ix {
  constructor(e19) {
    super(e19);
  }
  createRenderer() {
    return new nx(this, { cacheSize: this.getCacheSize() });
  }
}, ox = /\{z\}/g, sx = /\{x\}/g, cx = /\{y\}/g, lx = /\{-y\}/g, ux = [0, 0, 0], dx = 5, fx = class {
  constructor(e19) {
    let t7 = e19.minZoom, n7 = e19.resolutions, r7;
    if (t7 === void 0 && n7 && (t7 = n7.findIndex((e20) => e20 !== void 0)), this.minZoom = t7 === void 0 ? 0 : t7, this.resolutions_ = n7, P((function(e20, t9, n9) {
      let r9 = t9 || _;
      return e20.every(function(t10, n10) {
        if (n10 === 0) return true;
        let i9 = r9(e20[n10 - 1], t10);
        return !(i9 > 0 || i9 === 0);
      });
    })(this.resolutions_, (e20, t9) => t9 - e20, true), "`resolutions` must be sorted in descending order"), !e19.origins) {
      for (let e20 = 0, t9 = this.resolutions_.length - 1; e20 < t9; ++e20) if (!r7) r7 = this.resolutions_[e20] / this.resolutions_[e20 + 1];
      else if (this.resolutions_[e20] / this.resolutions_[e20 + 1] !== r7) {
        r7 = void 0;
        break;
      }
    }
    this.zoomFactor_ = r7, this.maxZoom = this.resolutions_.length - 1, this.origin_ = e19.origin === void 0 ? null : e19.origin, this.origins_ = null, e19.origins !== void 0 && (this.origins_ = e19.origins, P(this.origins_.length == this.resolutions_.length, "Number of `origins` and `resolutions` must be equal"));
    let i7 = e19.extent;
    i7 !== void 0 && !this.origin_ && !this.origins_ && (this.origin_ = gt(i7)), P(!this.origin_ && this.origins_ || this.origin_ && !this.origins_, "Either `origin` or `origins` must be configured, never both"), this.tileSizes_ = null, e19.tileSizes !== void 0 && (this.tileSizes_ = e19.tileSizes, P(this.tileSizes_.length == this.resolutions_.length, "Number of `tileSizes` and `resolutions` must be equal")), this.tileSize_ = e19.tileSize === void 0 ? this.tileSizes_ ? null : 256 : e19.tileSize, P(!this.tileSize_ && this.tileSizes_ || this.tileSize_ && !this.tileSizes_, "Either `tileSize` or `tileSizes` must be configured, never both"), this.extent_ = i7 === void 0 ? null : i7, this.fullTileRanges_ = null, this.tmpSize_ = [0, 0], this.tmpExtent_ = [0, 0, 0, 0], e19.tileRanges === void 0 ? e19.sizes === void 0 ? i7 && this.calculateTileRanges_(i7) : this.fullTileRanges_ = e19.sizes.map((e20, t9) => {
      let n9 = new hb(Math.min(0, e20[0]), Math.max(e20[0] - 1, -1), Math.min(0, e20[1]), Math.max(e20[1] - 1, -1));
      if (i7) {
        let e21 = this.getTileRangeForExtentAndZ(i7, t9);
        n9.minX = Math.max(e21.minX, n9.minX), n9.maxX = Math.min(e21.maxX, n9.maxX), n9.minY = Math.max(e21.minY, n9.minY), n9.maxY = Math.min(e21.maxY, n9.maxY);
      }
      return n9;
    }) : this.fullTileRanges_ = e19.tileRanges;
  }
  forEachTileCoord(e19, t7, n7) {
    let r7 = this.getTileRangeForExtentAndZ(e19, t7);
    for (let e20 = r7.minX, i7 = r7.maxX; e20 <= i7; ++e20) for (let i9 = r7.minY, a7 = r7.maxY; i9 <= a7; ++i9) n7([t7, e20, i9]);
  }
  forEachTileCoordParentTileRange(e19, t7, n7, r7) {
    let i7, a7, o7, s7 = null, c7 = e19[0] - 1;
    for (this.zoomFactor_ === 2 ? (a7 = e19[1], o7 = e19[2]) : s7 = this.getTileCoordExtent(e19, r7); c7 >= this.minZoom; ) {
      if (a7 !== void 0 && o7 !== void 0 ? (a7 = Math.floor(a7 / 2), o7 = Math.floor(o7 / 2), i7 = gb(a7, a7, o7, o7, n7)) : i7 = this.getTileRangeForExtentAndZ(s7, c7, n7), t7(c7, i7)) return true;
      --c7;
    }
    return false;
  }
  getExtent() {
    return this.extent_;
  }
  getMaxZoom() {
    return this.maxZoom;
  }
  getMinZoom() {
    return this.minZoom;
  }
  getOrigin(e19) {
    return this.origin_ ? this.origin_ : this.origins_ ? this.origins_[e19] : [0, 0];
  }
  getOrigins() {
    return this.origins_;
  }
  getResolution(e19) {
    return this.resolutions_[e19];
  }
  getResolutions() {
    return this.resolutions_;
  }
  getTileCoordChildTileRange(e19, t7, n7) {
    if (e19[0] < this.maxZoom) {
      if (this.zoomFactor_ === 2) {
        let n9 = e19[1] * 2, r9 = e19[2] * 2;
        return gb(n9, n9 + 1, r9, r9 + 1, t7);
      }
      let r7 = this.getTileCoordExtent(e19, n7 || this.tmpExtent_);
      return this.getTileRangeForExtentAndZ(r7, e19[0] + 1, t7);
    }
    return null;
  }
  getTileRangeForTileCoordAndZ(e19, t7, n7) {
    if (t7 > this.maxZoom || t7 < this.minZoom) return null;
    let r7 = e19[0], i7 = e19[1], a7 = e19[2];
    if (t7 === r7) return gb(i7, i7, a7, a7, n7);
    if (this.zoomFactor_) {
      let e20 = this.zoomFactor_ ** +(t7 - r7), o9 = Math.floor(i7 * e20), s7 = Math.floor(a7 * e20);
      return t7 < r7 ? gb(o9, o9, s7, s7, n7) : gb(o9, Math.floor(e20 * (i7 + 1)) - 1, s7, Math.floor(e20 * (a7 + 1)) - 1, n7);
    }
    let o7 = this.getTileCoordExtent(e19, this.tmpExtent_);
    return this.getTileRangeForExtentAndZ(o7, t7, n7);
  }
  getTileRangeForExtentAndZ(e19, t7, n7) {
    this.getTileCoordForXYAndZ_(e19[0], e19[3], t7, false, ux);
    let r7 = ux[1], i7 = ux[2];
    return this.getTileCoordForXYAndZ_(e19[2], e19[1], t7, true, ux), gb(r7, ux[1], i7, ux[2], n7);
  }
  getTileCoordCenter(e19) {
    let t7 = this.getOrigin(e19[0]), n7 = this.getResolution(e19[0]), r7 = gh(this.getTileSize(e19[0]), this.tmpSize_);
    return [t7[0] + (e19[1] + 0.5) * r7[0] * n7, t7[1] - (e19[2] + 0.5) * r7[1] * n7];
  }
  getTileCoordExtent(e19, t7) {
    let n7 = this.getOrigin(e19[0]), r7 = this.getResolution(e19[0]), i7 = gh(this.getTileSize(e19[0]), this.tmpSize_), a7 = n7[0] + e19[1] * i7[0] * r7, o7 = n7[1] - (e19[2] + 1) * i7[1] * r7;
    return he(a7, o7, a7 + i7[0] * r7, o7 + i7[1] * r7, t7);
  }
  getTileCoordForCoordAndResolution(e19, t7, n7) {
    return this.getTileCoordForXYAndResolution_(e19[0], e19[1], t7, false, n7);
  }
  getTileCoordForXYAndResolution_(e19, t7, n7, r7, i7) {
    let a7 = this.getZForResolution(n7), o7 = n7 / this.getResolution(a7), s7 = this.getOrigin(a7), c7 = gh(this.getTileSize(a7), this.tmpSize_), l7 = o7 * (e19 - s7[0]) / n7 / c7[0], u7 = o7 * (s7[1] - t7) / n7 / c7[1];
    return r7 ? (l7 = mn(l7, dx) - 1, u7 = mn(u7, dx) - 1) : (l7 = pn(l7, dx), u7 = pn(u7, dx)), h8(a7, l7, u7, i7);
  }
  getTileCoordForXYAndZ_(e19, t7, n7, r7, i7) {
    let a7 = this.getOrigin(n7), o7 = this.getResolution(n7), s7 = gh(this.getTileSize(n7), this.tmpSize_), c7 = (e19 - a7[0]) / o7 / s7[0], l7 = (a7[1] - t7) / o7 / s7[1];
    return r7 ? (c7 = mn(c7, dx) - 1, l7 = mn(l7, dx) - 1) : (c7 = pn(c7, dx), l7 = pn(l7, dx)), h8(n7, c7, l7, i7);
  }
  getTileCoordForCoordAndZ(e19, t7, n7) {
    return this.getTileCoordForXYAndZ_(e19[0], e19[1], t7, false, n7);
  }
  getTileCoordResolution(e19) {
    return this.resolutions_[e19[0]];
  }
  getTileSize(e19) {
    return this.tileSize_ ? this.tileSize_ : this.tileSizes_ ? this.tileSizes_[e19] : 256;
  }
  getFullTileRange(e19) {
    return this.fullTileRanges_ ? this.fullTileRanges_[e19] : this.extent_ ? this.getTileRangeForExtentAndZ(this.extent_, e19) : null;
  }
  getZForResolution(e19, t7) {
    return L(y(this.resolutions_, e19, t7 || 0), this.minZoom, this.maxZoom);
  }
  tileCoordIntersectsViewport(e19, t7) {
    return ac(t7, 0, t7.length, 2, this.getTileCoordExtent(e19));
  }
  calculateTileRanges_(e19) {
    let t7 = this.resolutions_.length, n7 = Array(t7);
    for (let r7 = this.minZoom; r7 < t7; ++r7) n7[r7] = this.getTileRangeForExtentAndZ(e19, r7);
    this.fullTileRanges_ = n7;
  }
};
function px(e19) {
  let t7 = e19.getDefaultTileGrid();
  return t7 || (t7 = (function(e20, t9, n7, r7) {
    r7 = r7 === void 0 ? `top-left` : r7;
    let i7 = mx(e20, t9, n7);
    return new fx({ extent: e20, origin: (function(e21, t10) {
      let n9;
      if (t10 === `bottom-left`) n9 = ct(e21);
      else if (t10 === `bottom-right`) n9 = lt(e21);
      else if (t10 === `top-left`) n9 = gt(e21);
      else if (t10 === `top-right`) n9 = _t(e21);
      else throw Error(`Invalid corner`);
      return n9;
    })(e20, r7), resolutions: i7, tileSize: n7 });
  })(hx(e19), void 0, void 0, void 0), e19.setDefaultTileGrid(t7)), t7;
}
function mx(e19, t7, n7, r7) {
  t7 = t7 === void 0 ? 42 : t7, n7 = gh(n7 === void 0 ? 256 : n7);
  let i7 = pt(e19), a7 = I(e19);
  r7 = r7 !== void 0 && r7 > 0 ? r7 : Math.max(a7 / n7[0], i7 / n7[1]);
  let o7 = t7 + 1, s7 = Array(o7);
  for (let e20 = 0; e20 < o7; ++e20) s7[e20] = r7 / 2 ** e20;
  return s7;
}
function hx(e19) {
  let t7 = ga(e19);
  if (!t7) throw Error(`Unable to determine extent from unknown projection`);
  let n7 = t7.getExtent();
  if (!n7) {
    let e20 = t7.getMetersPerUnit();
    if (e20 === void 0) throw Error(`Unable to determine extent from projection without units`);
    let r7 = 180 * ar.degrees / e20;
    n7 = he(-r7, -r7, r7, r7);
  }
  return n7;
}
function gx(e19, t7) {
  return (function(n7, r7, i7) {
    if (!n7) return;
    let a7, o7 = n7[0];
    if (t7) {
      let e20 = t7.getFullTileRange(o7);
      e20 && (a7 = e20.getHeight() - 1);
    }
    return (function(e20, t9, n9, r9, i9) {
      return e20.replace(ox, t9.toString()).replace(sx, n9.toString()).replace(cx, r9.toString()).replace(lx, function() {
        if (i9 === void 0) throw Error(`If the URL template has a {-y} placeholder, the grid extent must be known`);
        return (i9 - r9).toString();
      });
    })(e19, o7, n7[1], n7[2], a7);
  });
}
var _x = class extends ch {
  constructor(e19) {
    super({ attributions: e19.attributions, attributionsCollapsible: e19.attributionsCollapsible, projection: e19.projection, state: e19.state, wrapX: e19.wrapX, interpolate: e19.interpolate }), this.on, this.once, this.un, this.tilePixelRatio_ = e19.tilePixelRatio === void 0 ? 1 : e19.tilePixelRatio, this.tileGrid = e19.tileGrid === void 0 ? null : e19.tileGrid, this.tileGrid && gh(this.tileGrid.getTileSize(this.tileGrid.getMinZoom()), [256, 256]), this.tmpSize = [0, 0], this.key_ = e19.key || T(this), this.tileOptions = { transition: e19.transition, interpolate: e19.interpolate }, this.zDirection = e19.zDirection ? e19.zDirection : 0;
  }
  getGutterForProjection(e19) {
    return 0;
  }
  getKey() {
    return this.key_;
  }
  setKey(e19) {
    this.key_ !== e19 && (this.key_ = e19, this.changed());
  }
  getResolutions(e19) {
    let t7 = e19 ? this.getTileGridForProjection(e19) : this.tileGrid;
    return t7 ? t7.getResolutions() : null;
  }
  getTile(e19, t7, n7, r7, i7, a7) {
    return C();
  }
  getTileGrid() {
    return this.tileGrid;
  }
  getTileGridForProjection(e19) {
    return this.tileGrid ? this.tileGrid : px(e19);
  }
  getTilePixelRatio(e19) {
    return this.tilePixelRatio_;
  }
  getTilePixelSize(e19, t7, n7) {
    let r7 = this.getTileGridForProjection(n7), i7 = this.getTilePixelRatio(t7), a7 = gh(r7.getTileSize(e19), this.tmpSize);
    return i7 == 1 ? a7 : (function(e20, t9, n9) {
      return n9 === void 0 && (n9 = [0, 0]), n9[0] = e20[0] * t9 + 0.5 | 0, n9[1] = e20[1] * t9 + 0.5 | 0, n9;
    })(a7, i7, this.tmpSize);
  }
  getTileCoordForTileUrlFunction(e19, t7) {
    let n7 = t7 === void 0 ? this.getProjection() : t7, r7 = t7 === void 0 && this.tileGrid || this.getTileGridForProjection(n7);
    return this.getWrapX() && n7.isGlobal() && (e19 = (function(e20, t9, n9) {
      let r9 = t9[0], i7 = e20.getTileCoordCenter(t9), a7 = hx(n9);
      if (!ue(a7, i7)) {
        let t10 = I(a7), n10 = Math.ceil((a7[0] - i7[0]) / t10);
        return i7[0] += t10 * n10, e20.getTileCoordForCoordAndZ(i7, r9);
      }
      return t9;
    })(r7, e19, n7)), (function(e20, t9) {
      let n9 = e20[0], r9 = e20[1], i7 = e20[2];
      if (t9.getMinZoom() > n9 || n9 > t9.getMaxZoom()) return false;
      let a7 = t9.getFullTileRange(n9);
      return !a7 || a7.containsXY(r9, i7);
    })(e19, r7) ? e19 : null;
  }
  clear() {
  }
  refresh() {
    this.clear(), super.refresh();
  }
}, e52 = class extends j {
  constructor(e19, t7) {
    super(e19), this.tile = t7;
  }
}, t5 = { TILELOADSTART: `tileloadstart`, TILELOADEND: `tileloadend`, TILELOADERROR: `tileloaderror` }, n5 = class e16 extends _x {
  constructor(t7) {
    super({ attributions: t7.attributions, cacheSize: t7.cacheSize, projection: t7.projection, state: t7.state, tileGrid: t7.tileGrid, tilePixelRatio: t7.tilePixelRatio, wrapX: t7.wrapX, transition: t7.transition, interpolate: t7.interpolate, key: t7.key, attributionsCollapsible: t7.attributionsCollapsible, zDirection: t7.zDirection }), this.generateTileUrlFunction_ = this.tileUrlFunction === e16.prototype.tileUrlFunction, this.tileLoadFunction = t7.tileLoadFunction, t7.tileUrlFunction && (this.tileUrlFunction = t7.tileUrlFunction), this.urls = null, t7.urls ? this.setUrls(t7.urls) : t7.url && this.setUrl(t7.url), this.tileLoadingKeys_ = {};
  }
  getTileLoadFunction() {
    return this.tileLoadFunction;
  }
  getTileUrlFunction() {
    return Object.getPrototypeOf(this).tileUrlFunction === this.tileUrlFunction ? this.tileUrlFunction.bind(this) : this.tileUrlFunction;
  }
  getUrls() {
    return this.urls;
  }
  handleTileChange(e19) {
    let t7 = e19.target, n7 = T(t7), r7 = t7.getState(), i7;
    r7 == B.LOADING ? (this.tileLoadingKeys_[n7] = true, i7 = t5.TILELOADSTART) : n7 in this.tileLoadingKeys_ && (delete this.tileLoadingKeys_[n7], i7 = r7 == B.ERROR ? t5.TILELOADERROR : r7 == B.LOADED ? t5.TILELOADEND : void 0), i7 != null && this.dispatchEvent(new e52(i7, t7));
  }
  setTileLoadFunction(e19) {
    this.tileLoadFunction = e19, this.changed();
  }
  setTileUrlFunction(e19, t7) {
    this.tileUrlFunction = e19, t7 === void 0 ? this.changed() : this.setKey(t7);
  }
  setUrl(e19) {
    let t7 = (function(e20) {
      let t9 = [], n7 = /\{([a-z])-([a-z])\}/.exec(e20);
      if (n7) {
        let r7 = n7[1].charCodeAt(0), i7 = n7[2].charCodeAt(0), a7;
        for (a7 = r7; a7 <= i7; ++a7) t9.push(e20.replace(n7[0], String.fromCharCode(a7)));
        return t9;
      }
      if (n7 = /\{(\d+)-(\d+)\}/.exec(e20)) {
        let r7 = parseInt(n7[2], 10);
        for (let i7 = parseInt(n7[1], 10); i7 <= r7; i7++) t9.push(e20.replace(n7[0], i7.toString()));
        return t9;
      }
      return t9.push(e20), t9;
    })(e19);
    this.urls = t7, this.setUrls(t7);
  }
  setUrls(e19) {
    this.urls = e19;
    let t7 = e19.join(`
`);
    this.generateTileUrlFunction_ ? this.setTileUrlFunction((function(e20, t9) {
      let n7 = e20.length, r7 = Array(n7);
      for (let i7 = 0; i7 < n7; ++i7) r7[i7] = gx(e20[i7], t9);
      return (function(e21) {
        return e21.length === 1 ? e21[0] : (function(t10, n9, r9) {
          return t10 ? e21[un((function(e23, t11, n10) {
            return (t11 << e23) + n10;
          })(t10[0], t10[1], t10[2]), e21.length)](t10, n9, r9) : void 0;
        });
      })(r7);
    })(e19, this.tileGrid), t7) : this.setKey(t7);
  }
  tileUrlFunction(e19, t7, n7) {
  }
}, r5 = class extends n5 {
  constructor(e19) {
    super({ attributions: e19.attributions, cacheSize: e19.cacheSize, projection: e19.projection, state: e19.state, tileGrid: e19.tileGrid, tileLoadFunction: e19.tileLoadFunction ? e19.tileLoadFunction : i5, tilePixelRatio: e19.tilePixelRatio, tileUrlFunction: e19.tileUrlFunction, url: e19.url, urls: e19.urls, wrapX: e19.wrapX, transition: e19.transition, interpolate: e19.interpolate === void 0 || e19.interpolate, key: e19.key, attributionsCollapsible: e19.attributionsCollapsible, zDirection: e19.zDirection }), this.crossOrigin = e19.crossOrigin === void 0 ? null : e19.crossOrigin, this.referrerPolicy = e19.referrerPolicy, this.tileClass = e19.tileClass === void 0 ? tu : e19.tileClass, this.tileGridForProjection = {}, this.reprojectionErrorThreshold_ = e19.reprojectionErrorThreshold, this.renderReprojectionEdges_ = false;
  }
  getGutterForProjection(e19) {
    let t7 = this.getProjection();
    return t7 && e19 && !ro(t7, e19) ? 0 : this.getGutter();
  }
  getGutter() {
    return 0;
  }
  getKey() {
    let e19 = super.getKey();
    return this.getInterpolate() || (e19 += `:disable-interpolation`), e19;
  }
  getTileGridForProjection(e19) {
    let t7 = this.getProjection();
    if (this.tileGrid && (!t7 || ro(t7, e19))) return this.tileGrid;
    let n7 = T(e19);
    return n7 in this.tileGridForProjection || (this.tileGridForProjection[n7] = px(e19)), this.tileGridForProjection[n7];
  }
  createTile_(e19, t7, n7, r7, i7, a7) {
    let o7 = [e19, t7, n7], s7 = this.getTileCoordForTileUrlFunction(o7, i7), c7 = s7 ? this.tileUrlFunction(s7, r7, i7) : void 0, l7 = new this.tileClass(o7, c7 === void 0 ? B.EMPTY : B.IDLE, c7 === void 0 ? `` : c7, { crossOrigin: this.crossOrigin, referrerPolicy: this.referrerPolicy }, this.tileLoadFunction, this.tileOptions);
    return l7.key = a7, l7.addEventListener(h.CHANGE, this.handleTileChange.bind(this)), l7;
  }
  getTile(e19, t7, n7, r7, i7, a7) {
    let o7 = this.getProjection();
    if (!o7 || !i7 || ro(o7, i7)) return this.getTileInternal(e19, t7, n7, r7, o7 || i7);
    let s7 = [e19, t7, n7], c7 = this.getKey(), l7 = new p8(o7, this.getTileGridForProjection(o7), i7, this.getTileGridForProjection(i7), s7, this.getTileCoordForTileUrlFunction(s7, i7) || s7, this.getTilePixelRatio(r7), this.getGutter(), (e20, t9, n9, r9) => this.getTileInternal(e20, t9, n9, r9, o7, a7), this.reprojectionErrorThreshold_, this.renderReprojectionEdges_, this.tileOptions);
    return l7.key = c7, l7;
  }
  getTileInternal(e19, t7, n7, r7, i7, a7) {
    let o7 = this.getKey(), s7 = g8(this, o7, e19, t7, n7);
    if (a7 && a7.containsKey(s7)) return a7.get(s7);
    let c7 = this.createTile_(e19, t7, n7, r7, i7, o7);
    return a7 == null ? void 0 : a7.set(s7, c7), c7;
  }
  setRenderReprojectionEdges(e19) {
    this.renderReprojectionEdges_ != e19 && (this.renderReprojectionEdges_ = e19, this.changed());
  }
  setTileGridForProjection(e19, t7) {
    let n7 = ga(e19);
    if (n7) {
      let e20 = T(n7);
      e20 in this.tileGridForProjection || (this.tileGridForProjection[e20] = t7);
    }
  }
};
function i5(e19, t7) {
  if (al) {
    let n7 = e19.getCrossOrigin(), r7 = `same-origin`, i7 = `same-origin`;
    n7 === `anonymous` || n7 === `` ? (r7 = `cors`, i7 = `omit`) : n7 === `use-credentials` && (r7 = `cors`, i7 = `include`);
    let a7 = { mode: r7, credentials: i7, referrerPolicy: e19.getReferrerPolicy() };
    fetch(t7, a7).then((e20) => {
      if (!e20.ok) throw Error(`HTTP ${e20.status}`);
      return e20.blob();
    }).then((e20) => createImageBitmap(e20)).then((t9) => {
      var _a2;
      let n9 = e19.getImage();
      if (!n9) return;
      n9.width = t9.width, n9.height = t9.height;
      let r9 = n9.getContext(`2d`);
      r9 && (r9.drawImage(t9, 0, 0), (_a2 = t9.close) == null ? void 0 : _a2.call(t9), n9.dispatchEvent(new Event(`load`)));
    }).catch(() => {
      var _a2;
      (_a2 = e19.getImage()) == null ? void 0 : _a2.dispatchEvent(new Event(`error`));
    });
  } else e19.getImage().src = t7;
}
var a5 = class extends r5 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7 = e19.projection === void 0 ? `EPSG:3857` : e19.projection, n7 = e19.tileGrid === void 0 ? (function(e20) {
      var _a2;
      let t9 = e20 || {}, n9 = t9.extent || ((_a2 = ga(`EPSG:3857`)) == null ? void 0 : _a2.getExtent());
      if (!n9) throw Error(`Unable to determine extent for XYZ tile grid`);
      return new fx({ extent: n9, minZoom: t9.minZoom, tileSize: t9.tileSize, resolutions: mx(n9, t9.maxZoom, t9.tileSize, t9.maxResolution) });
    })({ extent: hx(t7), maxResolution: e19.maxResolution, maxZoom: e19.maxZoom, minZoom: e19.minZoom, tileSize: e19.tileSize }) : e19.tileGrid;
    super({ attributions: e19.attributions, cacheSize: e19.cacheSize, crossOrigin: e19.crossOrigin, referrerPolicy: e19.referrerPolicy, interpolate: e19.interpolate, projection: t7, reprojectionErrorThreshold: e19.reprojectionErrorThreshold, tileGrid: n7, tileLoadFunction: e19.tileLoadFunction, tilePixelRatio: e19.tilePixelRatio, tileUrlFunction: e19.tileUrlFunction, url: e19.url, urls: e19.urls, wrapX: e19.wrapX === void 0 || e19.wrapX, transition: e19.transition, attributionsCollapsible: e19.attributionsCollapsible, zDirection: e19.zDirection }), this.gutter_ = e19.gutter === void 0 ? 0 : e19.gutter;
  }
  getGutter() {
    return this.gutter_;
  }
}, o5 = `&#169; <a href="https://www.openstreetmap.org/copyright" target="_blank">OpenStreetMap</a> contributors.`, s5 = class extends a5 {
  constructor(e19) {
    e19 || (e19 = {});
    let t7;
    t7 = e19.attributions === void 0 ? [o5] : e19.attributions;
    let n7 = e19.url === void 0 ? `https://tile.openstreetmap.org/{z}/{x}/{y}.png` : e19.url;
    super({ attributions: t7, attributionsCollapsible: false, cacheSize: e19.cacheSize, crossOrigin: e19.crossOrigin === void 0 ? `anonymous` : e19.crossOrigin, referrerPolicy: e19.referrerPolicy || `origin-when-cross-origin`, interpolate: e19.interpolate, maxZoom: e19.maxZoom === void 0 ? 19 : e19.maxZoom, reprojectionErrorThreshold: e19.reprojectionErrorThreshold, tileLoadFunction: e19.tileLoadFunction, transition: e19.transition, url: n7, wrapX: e19.wrapX, zDirection: e19.zDirection });
  }
};
window.i18nTranslations || (window.i18nTranslations = {}), window.sysLang || (window.sysLang = `en`);
var c5 = class e17 {
  static unknownTranslations = [];
  static _disableWarning = false;
  static setLanguage(e19) {
    e19 && (window.sysLang = e19);
  }
  static extendTranslations(e19, t7) {
    var _a2;
    if (e19.prefix) {
      let t9 = e19;
      if (typeof t9.prefix == `string`) {
        let n7 = t9.prefix;
        delete t9.prefix, Object.keys(t9).forEach((r7) => {
          let i7 = {}, a7 = t9[r7];
          Object.keys(a7).forEach((e20) => {
            e20 && a7 && (e20.startsWith(n7) ? i7[e20] = a7[e20] : i7[`${n7}${e20}`] = a7[e20]);
          }), e19[r7] = i7;
        });
      } else console.warn(`Found prefix in translations, but it is not a string`);
    }
    try {
      if (!t7) e19.en && e19.de && e19.ru ? Object.keys(e19).forEach((t9) => {
        var _a3;
        (_a3 = window.i18nTranslations)[t9] || (_a3[t9] = {}), Object.assign(window.i18nTranslations[t9], e19[t9]);
      }) : Object.keys(e19).forEach((t9) => {
        let n7 = e19[t9];
        Object.keys(n7).forEach((e20) => {
          let r7 = window.i18nTranslations[e20];
          r7 ? r7[t9] ? r7[t9] !== n7[e20] && console.warn(`Translation for word "${t9}" in "${e20}" was ignored: existing = "${r7[t9]}", new = ${n7[e20]}`) : r7[t9] = n7[e20] : console.warn(`Used unknown language: ${e20}`);
        });
      });
      else {
        window.i18nTranslations[t7] || console.warn(`Used unknown language: ${t7}`), (_a2 = window.i18nTranslations)[t7] || (_a2[t7] = {});
        let n7 = window.i18nTranslations[t7];
        Object.keys(e19).forEach((r7) => {
          n7[r7] ? n7[r7] !== e19[r7] && console.warn(`Translation for word "${r7}" in "${t7}" was ignored: existing = "${n7[r7]}", new = ${e19[r7]}`) : n7[r7] = e19[r7];
        });
      }
    } catch (e20) {
      console.error(`Cannot apply translations: ${e20}`);
    }
  }
  static setTranslations(t7) {
    t7 && e17.extendTranslations(t7);
  }
  static getLanguage() {
    return window.sysLang;
  }
  static t(t7, ...n7) {
    let r7 = window.i18nTranslations[window.sysLang];
    if (r7) {
      let n9 = r7[t7];
      if (n9) t7 = n9;
      else if (e17.unknownTranslations.includes(t7) || (e17.unknownTranslations.push(t7), !e17._disableWarning && console.log(`Translate: ${t7}`)), window.sysLang !== `en` && window.i18nTranslations.en) {
        let e19 = window.i18nTranslations.en[t7];
        e19 && (t7 = e19);
      }
    }
    for (let e19 of n7) t7 = t7.replace(`%s`, e19);
    return t7;
  }
  static i18nShow(t7) {
    let n7 = {};
    t7 ? typeof t7 == `string` ? (e17.unknownTranslations.forEach((e19) => {
      e19.startsWith(t7) && (n7[e19] = e19.replace(t7, ``));
    }), console.log(JSON.stringify(n7, null, 2))) : t7 && typeof t7 == `object` && (e17.unknownTranslations.forEach((e19) => {
      t7.test(e19) && (n7[e19] = e19);
    }), console.log(JSON.stringify(n7, null, 2))) : (e17.unknownTranslations.forEach((e19) => n7[e19] = e19), console.log(JSON.stringify(n7, null, 2)));
  }
  static disableWarning(t7) {
    e17._disableWarning = !!t7;
  }
};
window.i18nShow = c5.i18nShow, window.i18nDisableWarning = c5.disableWarning;
var l5 = `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" height="24" viewBox="0 -960 960 960" width="24">
    <path fill="#00F" d="M360-440h80v-110h80v110h80v-190l-120-80-120 80v190Zm120 254q122-112 181-203.5T720-552q0-109-69.5-178.5T480-800q-101 0-170.5 69.5T240-552q0 71 59 162.5T480-186Zm0 106Q319-217 239.5-334.5T160-552q0-150 96.5-239T480-880q127 0 223.5 89T800-552q0 100-79.5 217.5T480-80Zm0-480Z"/>
</svg>`)}`, u5 = 19, d5 = (e19) => `data:image/svg+xml;utf8,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" height="48" viewBox="0 -960 960 960" width="48">
    <path fill="${e19}" d="M480-120q-75.53 0-128.765-53.235Q298-226.47 298-302q0-49.099 24-91.55Q346-436 388-462v-286q0-38.333 26.765-65.167 26.764-26.833 65-26.833Q518-840 545-813.167q27 26.834 27 65.167v286q42 26 66 68.45 24 42.451 24 91.55 0 75.53-53.235 128.765Q555.53-120 480-120Zm.118-59Q531-179 566.5-214.875 602-250.75 602-302q0-37.81-18-70.405T532-420l-20-9v-319q0-13.6-9.2-22.8-9.2-9.2-22.8-9.2-13.6 0-22.8 9.2-9.2 9.2-9.2 22.8v319l-20 9q-34 15-52 47.595T358-302q0 51.25 35.618 87.125Q429.235-179 480.118-179ZM480-302Z"/>
</svg>`)}`, f5 = d5(`#080`), p5 = d5(`#888`), m5 = class extends i {
  constructor(e19) {
    super(e19), this.state = { longitude: 0, latitude: 0, things: [...this.props.things], mapHeight: 0, mapWidth: 0 }, this.refMap = s();
  }
  calculateZoomLevel(e19) {
    var _a2;
    let t7 = no([parseFloat(this.state.longitude || 0), parseFloat(this.state.latitude || 0)]);
    if (!((_a2 = this.state.things) == null ? void 0 : _a2.length)) return 17;
    let n7;
    if (!this.props.hideHome) n7 = he(t7[0], t7[1], t7[0], t7[1]);
    else {
      let e20 = no([this.state.things[0].longitude, this.state.things[0].latitude]);
      n7 = he(e20[0], e20[1], e20[0], e20[1]);
    }
    return this.state.things.forEach((e20, t9) => {
      if (!t9 && this.props.hideHome) return;
      let r7 = no([e20.longitude, e20.latitude]);
      nt(n7, [r7[0], r7[1], r7[0], r7[1]]);
    }), e19.getView().fit(n7, e19.getSize()), e19.getView().getZoom() - 1;
  }
  getZoomLevel() {
    return Math.min(u5, Math.max(0, Math.round(Number(this.props.zoomLevel) || 0)));
  }
  updateView() {
    let e19 = this.getZoomLevel() || this.calculateZoomLevel(this.OSM.oMap);
    this.OSM.oMap.setView(new n4({ center: this.calculateCenter(), zoom: e19 }));
  }
  calculateCenter() {
    let e19 = +!this.props.hideHome, t7 = this.props.hideHome ? 0 : parseFloat(this.state.longitude || 0), n7 = this.props.hideHome ? 0 : parseFloat(this.state.latitude || 0);
    return this.state.things.forEach((r7) => {
      t7 += r7.longitude, n7 += r7.latitude, e19++;
    }), no([t7 / e19, n7 / e19]);
  }
  displayTooltip(e19, t7) {
    let n7 = t7.closest(`.ol-control`) ? void 0 : this.OSM.oMap.forEachFeatureAtPixel(e19, (e20) => e20);
    if (n7) {
      this.hideTimer && clearTimeout(this.hideTimer);
      let t9 = { left: e19[0], top: e19[1], text: n7.get(`name`) };
      this.setState({ tooltip: t9 });
    } else this.hideTimer && clearTimeout(this.hideTimer), this.hideTimer = setTimeout(() => this.setState({ tooltip: null }), 500);
  }
  updateMap() {
    let e19 = no([parseFloat(this.state.longitude || 0), parseFloat(this.state.latitude || 0)]);
    if (!this.OSM) {
      this.OSM = {}, this.props.hideHome || (this.OSM.markerSource = new fh()), this.OSM.pointsSource = new fh(), this.OSM.markerStyle = new ng({ image: new d1({ anchor: [0.5, 49], anchorXUnits: `fraction`, anchorYUnits: `pixels`, opacity: 0.75, src: l5 }) }), this.OSM.tempStyle = new ng({ image: new d1({ anchor: [0.5, 49], anchorXUnits: `fraction`, anchorYUnits: `pixels`, opacity: 0.75, src: f5 }) }), this.OSM.pointsLayer = new d4({ source: this.OSM.pointsSource, style: this.OSM.tempStyle });
      let t7 = [new ax({ source: new s5() }), this.OSM.pointsLayer];
      this.props.hideHome || t7.push(new d4({ source: this.OSM.markerSource, style: this.OSM.markerStyle })), this.OSM.oMap = new mb({ target: this.props.id || `map`, layers: t7, view: new n4({ center: e19, zoom: 17 }) }), this.props.hideHome || (this.OSM.marker = new ae({ geometry: new fc(e19), name: c5.t(`Your home`) }), this.OSM.markerSource.addFeature(this.OSM.marker)), this.OSM.oMap.on(`pointermove`, (e20) => {
        if (e20.dragging) {
          this.state.tooltip && this.setState({ tooltip: null });
          return;
        }
        let t9 = this.OSM.oMap.getEventPixel(e20.originalEvent);
        this.displayTooltip(t9, e20.originalEvent.target);
      }), this.OSM.oMap.on(`singleclick`, (e20) => {
        let t9 = this.OSM.oMap.getEventPixel(e20.originalEvent), n7 = this.OSM.oMap.forEachFeatureAtPixel(t9, (e21) => e21);
        this.props.onSelect && n7 && this.props.onSelect(n7.get(`name`));
      });
    }
    this.OSM.pointsSource.clear();
    for (let e20 = 0; e20 < this.state.things.length; e20++) {
      let t7 = this.state.things[e20], n7 = new ae({ geometry: new fc(no([t7.longitude, t7.latitude])), name: t7.name }), r7 = [];
      t7.dataStreams.forEach((e21) => {
        e21.value !== void 0 && e21.value !== null && r7.push((Math.round(e21.value * 10) / 10).toString() + (e21.unit || ``));
      });
      let i7 = t7.online === false, a7 = new ng({ image: new d1({ anchor: [0.5, 49], anchorXUnits: `fraction`, anchorYUnits: `pixels`, opacity: 0.75, src: i7 ? p5 : f5 }), text: new sg({ text: r7.join(`
`), scale: 1.2, fill: new ph({ color: i7 ? `#666` : `#004f00` }) }) });
      n7.setStyle(a7), this.OSM.pointsSource.addFeature(n7);
    }
    this.props.hideHome || this.OSM.marker.setGeometry(new fc(e19)), this.updateView();
  }
  componentDidMount() {
    this.props.socket.getSystemConfig().then((e19) => this.setState({ longitude: e19.common.longitude, latitude: e19.common.latitude }, () => {
      var _a2;
      return ((_a2 = this.refMap.current) == null ? void 0 : _a2.clientHeight) && this.updateMap();
    }));
  }
  componentDidUpdate(e19) {
    this.OSM && e19.zoomLevel !== this.props.zoomLevel && this.updateView(), this.refMap.current && this.refMap.current.clientWidth !== this.state.mapWidth && this.refMap.current.clientHeight !== this.state.mapHeight && (this.OSM ? this.setState({ mapWidth: this.refMap.current.clientWidth, mapHeight: this.refMap.current.clientHeight }, () => this.OSM.oMap.updateSize()) : this.setState({ mapWidth: this.refMap.current.clientWidth, mapHeight: this.refMap.current.clientHeight }, () => setTimeout(() => this.updateMap(), 10)));
  }
  renderTooltip() {
    return this.state.tooltip ? fr(`div`, { style: { position: `absolute`, top: this.state.tooltip.top, left: this.state.tooltip.left, color: `#000`, padding: `3px 5px`, backgroundColor: `#fff`, borderRadius: 5 }, children: this.state.tooltip.text }, `tooltip`) : null;
  }
  render() {
    return JSON.stringify(this.props.things) !== JSON.stringify(this.state.things) && this.OSM && setTimeout(() => this.setState({ things: [...this.props.things] }, () => {
      var _a2;
      return ((_a2 = this.refMap.current) == null ? void 0 : _a2.clientWidth) && this.updateMap();
    }), 100), [fr(`div`, { ref: this.refMap, id: this.props.id || `map`, style: { height: `100%`, width: `100%`, overflow: `hidden` } }, `map`), this.renderTooltip()];
  }
};
m5.propTypes = { id: n.default.string, socket: n.default.object, things: n.default.array, onSelect: n.default.func, hideHome: n.default.bool, zoomLevel: n.default.oneOfType([n.default.number, n.default.string]) };
var h5 = `status`, g5 = class e18 extends window.visRxWidget {
  constructor(e19) {
    super(e19), this.state._key = 0, this.hideHome = null;
  }
  static getWidgetInfo() {
    return { id: `tplOpenSmartCityMap`, visSet: `opensmartcity`, visSetLabel: `set_label`, visSetColor: `#dcca19`, visWidgetLabel: `OpenSmartCityMap`, visName: `OpenSmartCityMap`, visAttrs: [{ name: `common`, fields: [{ name: `noCard`, label: `without_card`, type: `checkbox`, default: false }, { name: `widgetTitle`, label: `name`, hidden: `!!data.noCard` }, { label: `instance`, name: `instance`, type: `instance`, adapter: `opensmartcity` }, { name: `hideHome`, label: `hide_home`, type: `checkbox` }, { label: `zoom_level`, name: `zoomLevel`, type: `slider`, min: -1, max: 17, default: 0 }] }], visDefaultStyle: { width: `100%`, height: 300, position: `relative` }, visPrev: `widgets/opensmartcity/img/prev_opensmartcity.png` };
  }
  getWidgetInfo() {
    return e18.getWidgetInfo();
  }
  static buildPoints(e19, t7, n7, r7) {
    return Object.keys(e19).map((i7) => {
      var _a2;
      let a7 = e19[i7];
      if (!a7.native || !a7.native.coordinates || !a7.native.coordinates.length) return null;
      let o7 = `${i7}.${h5}`, s7 = (_a2 = n7[o7]) == null ? void 0 : _a2.val;
      return { longitude: a7.native.coordinates[0], latitude: a7.native.coordinates[1], name: a7.common.name && typeof a7.common.name == `object` ? a7.common.name[r7] || a7.common.name.en : a7.common.name || ``, description: a7.common.desc && typeof a7.common.desc == `object` ? a7.common.desc[r7] || a7.common.desc.en : a7.common.desc || ``, online: s7 == null ? null : !!s7, dataStreams: Object.keys(t7).filter((e20) => e20.startsWith(`${i7}.`) && e20 !== o7).map((e20) => ({ id: e20.split(`.`).pop(), name: t7[e20].common.name, description: t7[e20].common.desc, value: n7[e20] && n7[e20].val !== void 0 ? n7[e20].val : null, unit: t7[e20].common.unit || `` })) };
    }).filter((e20) => e20);
  }
  onDataUpdated = (t7, n7) => {
    let r7 = { ...this.state.values };
    r7[t7] = n7, this.setState({ values: r7, points: e18.buildPoints(this.state.things, this.state.dataStreams, r7, this.props.context.lang) });
  };
  async propertiesUpdate() {
    let t7 = `${this.state.rxData.instance}.*`;
    if (this.subscribed && this.subscribed !== t7 && (this.props.context.socket.unsubscribeObject(this.subscribed, this.onPointsChanged), await this.props.context.socket.unsubscribeStates(this.subscribed, this.onDataUpdated), this.subscribed = null), this.state.rxData.instance !== null && this.state.rxData.instance !== void 0 && this.subscribed !== t7) {
      this.subscribed = t7;
      let n7 = await this.props.context.socket.getObjectViewSystem(`channel`, this.subscribed.replace(/\*$/, ``), `${this.subscribed.replace(/\*$/, ``)}\u9999`), r7 = await this.props.context.socket.getObjectViewSystem(`state`, this.subscribed.replace(/\*$/, ``), `${this.subscribed.replace(/\*$/, ``)}\u9999`), i7 = await this.props.context.socket.getForeignStates(this.subscribed);
      this.setState({ things: n7, values: i7, dataStreams: r7, points: e18.buildPoints(n7, r7, i7, this.props.context.lang) }, async () => {
        await this.props.context.socket.subscribeObject(this.subscribed, this.onPointsChanged), await this.props.context.socket.subscribeState(this.subscribed, this.onDataUpdated);
      });
    }
  }
  static getI18nPrefix() {
    return `opensmartcity_`;
  }
  async componentDidMount() {
    super.componentDidMount(), await this.propertiesUpdate();
  }
  onPointsChanged = (t7, n7) => {
    if (!n7) {
      if (this.state.things[t7]) {
        let n9 = { ...this.state.things };
        delete n9[t7], this.setState({ things: n9, points: e18.buildPoints(n9, this.state.dataStreams, this.state.values, this.props.context.lang) });
      } else if (this.state.dataStreams[t7]) {
        let n9 = { ...this.state.dataStreams };
        delete n9[t7], this.setState({ dataStreams: n9, points: e18.buildPoints(this.state.things, n9, this.state.values, this.props.context.lang) });
      }
    } else if (n7.type === `channel`) {
      let r7 = { ...this.state.things };
      r7[t7] = n7, this.setState({ things: r7, points: e18.buildPoints(r7, this.state.dataStreams, this.state.values, this.props.context.lang) });
    } else if (n7.type === `state`) {
      let r7 = { ...this.state.dataStreams };
      r7[t7] = n7, this.setState({ dataStreams: r7, points: e18.buildPoints(this.state.things, r7, this.state.values, this.props.context.lang) });
    }
  };
  async componentWillUnmount() {
    this.subscribed && (this.subscribed = (await this.props.context.socket.unsubscribeObject(this.subscribed, this.onPointsChanged), await this.props.context.socket.unsubscribeState(this.subscribed, this.onDataUpdated), null));
  }
  onRxDataChanged() {
    this.propertiesUpdate();
  }
  renderWidgetBody(e19) {
    super.renderWidgetBody(e19), this.hideHome === null ? this.hideHome = this.state.rxData.hideHome : this.hideHome !== this.state.rxData.hideHome && (this.hideHome = this.state.rxData.hideHome, setTimeout(() => this.setState({ _key: this.state._key + 1 }), 100));
    let t7 = fr(m5, { socket: this.props.context.socket, id: `map_${this.props.id}`, things: this.state.points || [], hideHome: this.state.rxData.hideHome, zoomLevel: this.state.rxData.zoomLevel }, this.state._key);
    return this.state.rxData.noCard ? t7 : this.wrapContent(t7);
  }
};
g5.propTypes = { context: n.default.object, themeType: n.default.string, style: n.default.object, data: n.default.object };
export {
  g5 as default
};
