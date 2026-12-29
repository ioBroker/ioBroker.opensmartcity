import { S as e, x as t } from "./_virtual_mf___mfe_internal__opensmartcity__mf_owner__117702238474989__loadShare__shared-R5pQ3ZaZ.js";
var K = (function() {
  function e2(e3) {
    var t3 = this;
    this._insertTag = function(e4) {
      var n2 = t3.tags.length === 0 ? t3.insertionPoint ? t3.insertionPoint.nextSibling : t3.prepend ? t3.container.firstChild : t3.before : t3.tags[t3.tags.length - 1].nextSibling;
      t3.container.insertBefore(e4, n2), t3.tags.push(e4);
    }, this.isSpeedy = e3.speedy === void 0 || e3.speedy, this.tags = [], this.ctr = 0, this.nonce = e3.nonce, this.key = e3.key, this.container = e3.container, this.prepend = e3.prepend, this.insertionPoint = e3.insertionPoint, this.before = null;
  }
  var t2 = e2.prototype;
  return t2.hydrate = function(e3) {
    e3.forEach(this._insertTag);
  }, t2.insert = function(e3) {
    this.ctr % (this.isSpeedy ? 65e3 : 1) == 0 && this._insertTag((function(e4) {
      var t4 = document.createElement(`style`);
      return t4.setAttribute(`data-emotion`, e4.key), e4.nonce !== void 0 && t4.setAttribute(`nonce`, e4.nonce), t4.appendChild(document.createTextNode(``)), t4.setAttribute(`data-s`, ``), t4;
    })(this));
    var t3 = this.tags[this.tags.length - 1];
    if (this.isSpeedy) {
      var n2 = (function(e4) {
        if (e4.sheet) return e4.sheet;
        for (var t4 = 0; t4 < document.styleSheets.length; t4++) if (document.styleSheets[t4].ownerNode === e4) return document.styleSheets[t4];
      })(t3);
      try {
        n2.insertRule(e3, n2.cssRules.length);
      } catch {
      }
    } else t3.appendChild(document.createTextNode(e3));
    this.ctr++;
  }, t2.flush = function() {
    this.tags.forEach(function(e3) {
      var _a;
      return (_a = e3.parentNode) == null ? void 0 : _a.removeChild(e3);
    }), this.tags = [], this.ctr = 0;
  }, e2;
})(), Y = `-ms-`, i = `-moz-`, a = `-webkit-`, o = `comm`, s = `rule`, c = `decl`, l = `@import`, u = `@keyframes`, d = `@layer`, f = Math.abs, p = String.fromCharCode, m = Object.assign;
function h(e2) {
  return e2.trim();
}
function g(e2, t2) {
  return (e2 = t2.exec(e2)) ? e2[0] : e2;
}
function _(e2, t2, n2) {
  return e2.replace(t2, n2);
}
function v(e2, t2) {
  return e2.indexOf(t2);
}
function y(e2, t2) {
  return e2.charCodeAt(t2) | 0;
}
function b(e2, t2, n2) {
  return e2.slice(t2, n2);
}
function x(e2) {
  return e2.length;
}
function S(e2) {
  return e2.length;
}
function C(e2, t2) {
  return t2.push(e2), e2;
}
function w(e2, t2) {
  return e2.map(t2).join(``);
}
var T = 1, E = 1, D = 0, O = 0, k = 0, A = ``;
function j(e2, t2, n2, r2, i2, a2, o2) {
  return { value: e2, root: t2, parent: n2, type: r2, props: i2, children: a2, line: T, column: E, length: o2, return: `` };
}
function M(e2, t2) {
  return m(j(``, null, null, ``, null, null, 0), e2, { length: -e2.length }, t2);
}
function ee() {
  return k = O > 0 ? y(A, --O) : 0, E--, k === 10 && (E = 1, T--), k;
}
function N() {
  return k = O < D ? y(A, O++) : 0, E++, k === 10 && (E = 1, T++), k;
}
function P() {
  return y(A, O);
}
function F() {
  return O;
}
function I(e2, t2) {
  return b(A, e2, t2);
}
function L(e2) {
  switch (e2) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function R(e2) {
  return T = E = 1, D = x(A = e2), O = 0, [];
}
function z(e2) {
  return A = ``, e2;
}
function B(e2) {
  return h(I(O - 1, V(e2 === 91 ? e2 + 2 : e2 === 40 ? e2 + 1 : e2)));
}
function te(e2) {
  for (; (k = P()) && k < 33; ) N();
  return L(e2) > 2 || L(k) > 3 ? `` : ` `;
}
function ne(e2, t2) {
  for (; --t2 && N() && !(k < 48 || k > 102 || k > 57 && k < 65 || k > 70 && k < 97); ) ;
  return I(e2, F() + (t2 < 6 && P() == 32 && N() == 32));
}
function V(e2) {
  for (; N(); ) switch (k) {
    case e2:
      return O;
    case 34:
    case 39:
      e2 !== 34 && e2 !== 39 && V(k);
      break;
    case 40:
      e2 === 41 && V(e2);
      break;
    case 92:
      N();
  }
  return O;
}
function re(e2, t2) {
  for (; N() && e2 + k !== 57 && (e2 + k !== 84 || P() !== 47); ) ;
  return `/*` + I(t2, O - 1) + `*` + p(e2 === 47 ? e2 : N());
}
function ie(e2) {
  for (; !L(P()); ) N();
  return I(e2, O);
}
function H(e2, t2, n2, r2, i2, a2, o2, s2, c2) {
  for (var l2 = 0, u2 = 0, d2 = o2, f2 = 0, m2 = 0, h2 = 0, g2 = 1, b2 = 1, S2 = 1, w2 = 0, T2 = ``, E2 = i2, D2 = a2, O2 = r2, k2 = T2; b2; ) switch (h2 = w2, w2 = N()) {
    case 40:
      if (h2 != 108 && y(k2, d2 - 1) == 58) {
        v(k2 += _(B(w2), `&`, `&\f`), `&\f`) != -1 && (S2 = -1);
        break;
      }
    case 34:
    case 39:
    case 91:
      k2 += B(w2);
      break;
    case 9:
    case 10:
    case 13:
    case 32:
      k2 += te(h2);
      break;
    case 92:
      k2 += ne(F() - 1, 7);
      continue;
    case 47:
      switch (P()) {
        case 42:
        case 47:
          C(ae(re(N(), F()), t2, n2), c2);
          break;
        default:
          k2 += `/`;
      }
      break;
    case 123 * g2:
      s2[l2++] = x(k2) * S2;
    case 125 * g2:
    case 59:
    case 0:
      switch (w2) {
        case 0:
        case 125:
          b2 = 0;
        case 59 + u2:
          S2 == -1 && (k2 = _(k2, /\f/g, ``)), m2 > 0 && x(k2) - d2 && C(m2 > 32 ? W(k2 + `;`, r2, n2, d2 - 1) : W(_(k2, ` `, ``) + `;`, r2, n2, d2 - 2), c2);
          break;
        case 59:
          k2 += `;`;
        default:
          if (C(O2 = U(k2, t2, n2, l2, u2, i2, s2, T2, E2 = [], D2 = [], d2), a2), w2 === 123) {
            if (u2 === 0) H(k2, t2, O2, O2, E2, a2, d2, s2, D2);
            else switch (f2 === 99 && y(k2, 3) === 110 ? 100 : f2) {
              case 100:
              case 108:
              case 109:
              case 115:
                H(e2, O2, O2, r2 && C(U(e2, O2, O2, 0, 0, i2, s2, T2, i2, E2 = [], d2), D2), i2, D2, d2, s2, r2 ? E2 : D2);
                break;
              default:
                H(k2, O2, O2, O2, [``], D2, 0, s2, D2);
            }
          }
      }
      l2 = u2 = m2 = 0, g2 = S2 = 1, T2 = k2 = ``, d2 = o2;
      break;
    case 58:
      d2 = 1 + x(k2), m2 = h2;
    default:
      if (g2 < 1) {
        if (w2 == 123) --g2;
        else if (w2 == 125 && g2++ == 0 && ee() == 125) continue;
      }
      switch (k2 += p(w2), w2 * g2) {
        case 38:
          S2 = u2 > 0 ? 1 : (k2 += `\f`, -1);
          break;
        case 44:
          s2[l2++] = (x(k2) - 1) * S2, S2 = 1;
          break;
        case 64:
          P() === 45 && (k2 += B(N())), f2 = P(), u2 = d2 = x(T2 = k2 += ie(F())), w2++;
          break;
        case 45:
          h2 === 45 && x(k2) == 2 && (g2 = 0);
      }
  }
  return a2;
}
function U(e2, t2, n2, r2, i2, a2, o2, c2, l2, u2, d2) {
  for (var p2 = i2 - 1, m2 = i2 === 0 ? a2 : [``], g2 = S(m2), v2 = 0, y2 = 0, x2 = 0; v2 < r2; ++v2) for (var C2 = 0, w2 = b(e2, p2 + 1, p2 = f(y2 = o2[v2])), T2 = e2; C2 < g2; ++C2) (T2 = h(y2 > 0 ? m2[C2] + ` ` + w2 : _(w2, /&\f/g, m2[C2]))) && (l2[x2++] = T2);
  return j(e2, t2, n2, i2 === 0 ? s : c2, l2, u2, d2);
}
function ae(e2, t2, n2) {
  return j(e2, t2, n2, o, p(k), b(e2, 2, -2), 0);
}
function W(e2, t2, n2, r2) {
  return j(e2, t2, n2, c, b(e2, 0, r2), b(e2, r2 + 1, -1), r2);
}
function G(e2, t2) {
  for (var n2 = ``, r2 = S(e2), i2 = 0; i2 < r2; i2++) n2 += t2(e2[i2], i2, e2, t2) || ``;
  return n2;
}
function oe(e2, t2, n2, r2) {
  switch (e2.type) {
    case d:
      if (e2.children.length) break;
    case l:
    case c:
      return e2.return = e2.return || e2.value;
    case o:
      return ``;
    case u:
      return e2.return = e2.value + `{` + G(e2.children, r2) + `}`;
    case s:
      e2.value = e2.props.join(`,`);
  }
  return x(n2 = G(e2.children, r2)) ? e2.return = e2.value + `{` + n2 + `}` : ``;
}
function n(e2) {
  var t2 = /* @__PURE__ */ Object.create(null);
  return function(n2) {
    return t2[n2] === void 0 && (t2[n2] = e2(n2)), t2[n2];
  };
}
var se = function(e2, t2, n2) {
  for (var r2 = 0, i2 = 0; r2 = i2, i2 = P(), r2 === 38 && i2 === 12 && (t2[n2] = 1), !L(i2); ) N();
  return I(e2, O);
}, ce = function(e2, t2) {
  var n2 = -1, r2 = 44;
  do
    switch (L(r2)) {
      case 0:
        r2 === 38 && P() === 12 && (t2[n2] = 1), e2[n2] += se(O - 1, t2, n2);
        break;
      case 2:
        e2[n2] += B(r2);
        break;
      case 4:
        if (r2 === 44) {
          e2[++n2] = P() === 58 ? `&\f` : ``, t2[n2] = e2[n2].length;
          break;
        }
      default:
        e2[n2] += p(r2);
    }
  while (r2 = N());
  return e2;
}, le = function(e2, t2) {
  return z(ce(R(e2), t2));
}, q = /* @__PURE__ */ new WeakMap(), ue = function(e2) {
  if (!(e2.type !== `rule` || !e2.parent || e2.length < 1)) {
    for (var t2 = e2.value, n2 = e2.parent, r2 = e2.column === n2.column && e2.line === n2.line; n2.type !== `rule`; ) if (!(n2 = n2.parent)) return;
    if ((e2.props.length !== 1 || t2.charCodeAt(0) === 58 || q.get(n2)) && !r2) {
      q.set(e2, true);
      for (var i2 = [], a2 = le(t2, i2), o2 = n2.props, s2 = 0, c2 = 0; s2 < a2.length; s2++) for (var l2 = 0; l2 < o2.length; l2++, c2++) e2.props[c2] = i2[s2] ? a2[s2].replace(/&\f/g, o2[l2]) : o2[l2] + ` ` + a2[s2];
    }
  }
}, de = function(e2) {
  if (e2.type === `decl`) {
    var t2 = e2.value;
    t2.charCodeAt(0) === 108 && t2.charCodeAt(2) === 98 && (e2.return = ``, e2.value = ``);
  }
};
function J(e2, t2) {
  switch (y(e2, 0) ^ 45 ? (((t2 << 2 ^ y(e2, 0)) << 2 ^ y(e2, 1)) << 2 ^ y(e2, 2)) << 2 ^ y(e2, 3) : 0) {
    case 5103:
      return a + `print-` + e2 + e2;
    case 5737:
    case 4201:
    case 3177:
    case 3433:
    case 1641:
    case 4457:
    case 2921:
    case 5572:
    case 6356:
    case 5844:
    case 3191:
    case 6645:
    case 3005:
    case 6391:
    case 5879:
    case 5623:
    case 6135:
    case 4599:
    case 4855:
    case 4215:
    case 6389:
    case 5109:
    case 5365:
    case 5621:
    case 3829:
      return a + e2 + e2;
    case 5349:
    case 4246:
    case 4810:
    case 6968:
    case 2756:
      return a + e2 + i + e2 + Y + e2 + e2;
    case 6828:
    case 4268:
      return a + e2 + Y + e2 + e2;
    case 6165:
      return a + e2 + Y + `flex-` + e2 + e2;
    case 5187:
      return a + e2 + _(e2, /(\w+).+(:[^]+)/, a + `box-$1$2` + Y + `flex-$1$2`) + e2;
    case 5443:
      return a + e2 + Y + `flex-item-` + _(e2, /flex-|-self/, ``) + e2;
    case 4675:
      return a + e2 + Y + `flex-line-pack` + _(e2, /align-content|flex-|-self/, ``) + e2;
    case 5548:
      return a + e2 + Y + _(e2, `shrink`, `negative`) + e2;
    case 5292:
      return a + e2 + Y + _(e2, `basis`, `preferred-size`) + e2;
    case 6060:
      return a + `box-` + _(e2, `-grow`, ``) + a + e2 + Y + _(e2, `grow`, `positive`) + e2;
    case 4554:
      return a + _(e2, /([^-])(transform)/g, `$1` + a + `$2`) + e2;
    case 6187:
      return _(_(_(e2, /(zoom-|grab)/, a + `$1`), /(image-set)/, a + `$1`), e2, ``) + e2;
    case 5495:
    case 3959:
      return _(e2, /(image-set\([^]*)/, a + "$1$`$1");
    case 4968:
      return _(_(e2, /(.+:)(flex-)?(.*)/, a + `box-pack:$3` + Y + `flex-pack:$3`), /s.+-b[^;]+/, `justify`) + a + e2 + e2;
    case 4095:
    case 3583:
    case 4068:
    case 2532:
      return _(e2, /(.+)-inline(.+)/, a + `$1$2`) + e2;
    case 8116:
    case 7059:
    case 5753:
    case 5535:
    case 5445:
    case 5701:
    case 4933:
    case 4677:
    case 5533:
    case 5789:
    case 5021:
    case 4765:
      if (x(e2) - 1 - t2 > 6) switch (y(e2, t2 + 1)) {
        case 109:
          if (y(e2, t2 + 4) !== 45) break;
        case 102:
          return _(e2, /(.+:)(.+)-([^]+)/, `$1` + a + `$2-$3$1` + i + (y(e2, t2 + 3) == 108 ? `$3` : `$2-$3`)) + e2;
        case 115:
          return ~v(e2, `stretch`) ? J(_(e2, `stretch`, `fill-available`), t2) + e2 : e2;
      }
      break;
    case 4949:
      if (y(e2, t2 + 1) !== 115) break;
    case 6444:
      switch (y(e2, x(e2) - 3 - (~v(e2, `!important`) && 10))) {
        case 107:
          return _(e2, `:`, `:` + a) + e2;
        case 101:
          return _(e2, /(.+:)([^;!]+)(;|!.+)?/, `$1` + a + (y(e2, 14) === 45 ? `inline-` : ``) + `box$3$1` + a + `$2$3$1` + Y + `$2box$3`) + e2;
      }
      break;
    case 5936:
      switch (y(e2, t2 + 11)) {
        case 114:
          return a + e2 + Y + _(e2, /[svh]\w+-[tblr]{2}/, `tb`) + e2;
        case 108:
          return a + e2 + Y + _(e2, /[svh]\w+-[tblr]{2}/, `tb-rl`) + e2;
        case 45:
          return a + e2 + Y + _(e2, /[svh]\w+-[tblr]{2}/, `lr`) + e2;
      }
      return a + e2 + Y + e2 + e2;
  }
  return e2;
}
var et = [function(e2, t2, n2, r2) {
  if (e2.length > -1 && !e2.return) switch (e2.type) {
    case c:
      e2.return = J(e2.value, e2.length);
      break;
    case u:
      return G([M(e2, { value: _(e2.value, `@`, `@` + a) })], r2);
    case s:
      if (e2.length) return w(e2.props, function(t3) {
        switch (g(t3, /(::plac\w+|:read-\w+)/)) {
          case `:read-only`:
          case `:read-write`:
            return G([M(e2, { props: [_(t3, /:(read-\w+)/, `:` + i + `$1`)] })], r2);
          case `::placeholder`:
            return G([M(e2, { props: [_(t3, /:(plac\w+)/, `:` + a + `input-$1`)] }), M(e2, { props: [_(t3, /:(plac\w+)/, `:` + i + `$1`)] }), M(e2, { props: [_(t3, /:(plac\w+)/, Y + `input-$1`)] })], r2);
        }
        return ``;
      });
  }
}], r = function(e2) {
  var t2 = e2.key;
  if (t2 === `css`) {
    var n2 = document.querySelectorAll(`style[data-emotion]:not([data-s])`);
    Array.prototype.forEach.call(n2, function(e3) {
      e3.getAttribute(`data-emotion`).indexOf(` `) !== -1 && (document.head.appendChild(e3), e3.setAttribute(`data-s`, ``));
    });
  }
  var r2 = e2.stylisPlugins || et, i2 = {}, a2, o2 = [];
  a2 = e2.container || document.head, Array.prototype.forEach.call(document.querySelectorAll(`style[data-emotion^="` + t2 + ` "]`), function(e3) {
    for (var t3 = e3.getAttribute(`data-emotion`).split(` `), n3 = 1; n3 < t3.length; n3++) i2[t3[n3]] = true;
    o2.push(e3);
  });
  var s2, c2 = [ue, de], l2, u2 = [oe, /* @__PURE__ */ (function(e3) {
    return function(t3) {
      t3.root || (t3 = t3.return) && e3(t3);
    };
  })(function(e3) {
    l2.insert(e3);
  })], d2 = (function(e3) {
    var t3 = S(e3);
    return function(n3, r3, i3, a3) {
      for (var o3 = ``, s3 = 0; s3 < t3; s3++) o3 += e3[s3](n3, r3, i3, a3) || ``;
      return o3;
    };
  })(c2.concat(r2, u2));
  s2 = function(e3, t3, n3, r3) {
    l2 = n3, (function(e4) {
      return G((function(e5) {
        return z(H(``, null, null, null, [``], e5 = R(e5), 0, [0], e5));
      })(e4), d2);
    })(e3 ? e3 + `{` + t3.styles + `}` : t3.styles), r3 && (f2.inserted[t3.name] = true);
  };
  var f2 = { key: t2, sheet: new K({ key: t2, container: a2, nonce: e2.nonce, speedy: e2.speedy, prepend: e2.prepend, insertionPoint: e2.insertionPoint }), nonce: e2.nonce, inserted: i2, registered: {}, insert: s2 };
  return f2.sheet.hydrate(o2), f2;
};
function tt() {
  return (tt = Object.assign ? Object.assign.bind() : function(e2) {
    for (var t2 = 1; t2 < arguments.length; t2++) {
      var n2 = arguments[t2];
      for (var r2 in n2) ({}).hasOwnProperty.call(n2, r2) && (e2[r2] = n2[r2]);
    }
    return e2;
  }).apply(null, arguments);
}
function nt(e2, t2, n2) {
  var r2 = ``;
  return n2.split(` `).forEach(function(n3) {
    e2[n3] === void 0 ? n3 && (r2 += n3 + ` `) : t2.push(e2[n3] + `;`);
  }), r2;
}
var rt = function(e2, t2, n2) {
  var r2 = e2.key + `-` + t2.name;
  n2 === false && e2.registered[r2] === void 0 && (e2.registered[r2] = t2.styles);
}, it = function(e2, t2, n2) {
  rt(e2, t2, n2);
  var r2 = e2.key + `-` + t2.name;
  if (e2.inserted[t2.name] === void 0) {
    var i2 = t2;
    do
      e2.insert(t2 === i2 ? `.` + r2 : ``, i2, e2.sheet, true), i2 = i2.next;
    while (i2 !== void 0);
  }
}, at = { animationIterationCount: 1, aspectRatio: 1, borderImageOutset: 1, borderImageSlice: 1, borderImageWidth: 1, boxFlex: 1, boxFlexGroup: 1, boxOrdinalGroup: 1, columnCount: 1, columns: 1, flex: 1, flexGrow: 1, flexPositive: 1, flexShrink: 1, flexNegative: 1, flexOrder: 1, gridRow: 1, gridRowEnd: 1, gridRowSpan: 1, gridRowStart: 1, gridColumn: 1, gridColumnEnd: 1, gridColumnSpan: 1, gridColumnStart: 1, msGridRow: 1, msGridRowSpan: 1, msGridColumn: 1, msGridColumnSpan: 1, fontWeight: 1, lineHeight: 1, opacity: 1, order: 1, orphans: 1, scale: 1, tabSize: 1, widows: 1, zIndex: 1, zoom: 1, WebkitLineClamp: 1, fillOpacity: 1, floodOpacity: 1, stopOpacity: 1, strokeDasharray: 1, strokeDashoffset: 1, strokeMiterlimit: 1, strokeOpacity: 1, strokeWidth: 1 }, ot = /[A-Z]|^ms/g, st = /_EMO_([^_]+?)_([^]*?)_EMO_/g, ct = function(e2) {
  return e2.charCodeAt(1) === 45;
}, lt = function(e2) {
  return e2 != null && typeof e2 != `boolean`;
}, X = n(function(e2) {
  return ct(e2) ? e2 : e2.replace(ot, `-$&`).toLowerCase();
}), ut = function(e2, t2) {
  switch (e2) {
    case `animation`:
    case `animationName`:
      if (typeof t2 == `string`) return t2.replace(st, function(e3, t3, n2) {
        return Q = { name: t3, styles: n2, next: Q }, t3;
      });
  }
  return at[e2] !== 1 && !ct(e2) && typeof t2 == `number` && t2 !== 0 ? t2 + `px` : t2;
};
function Z(e2, t2, n2) {
  if (n2 == null) return ``;
  if (n2.__emotion_styles !== void 0) return n2;
  switch (typeof n2) {
    case `boolean`:
      return ``;
    case `object`:
      var r2 = n2;
      if (r2.anim === 1) return Q = { name: r2.name, styles: r2.styles, next: Q }, r2.name;
      var i2 = n2;
      if (i2.styles !== void 0) {
        var a2 = i2.next;
        if (a2 !== void 0) for (; a2 !== void 0; ) Q = { name: a2.name, styles: a2.styles, next: Q }, a2 = a2.next;
        return i2.styles + `;`;
      }
      return dt(e2, t2, n2);
    case `function`:
      if (e2 !== void 0) {
        var o2 = Q, s2 = n2(e2);
        return Q = o2, Z(e2, t2, s2);
      }
  }
  if (t2 == null) return n2;
  var c2 = t2[n2];
  return c2 === void 0 ? n2 : c2;
}
function dt(e2, t2, n2) {
  var r2 = ``;
  if (Array.isArray(n2)) for (var i2 = 0; i2 < n2.length; i2++) r2 += Z(e2, t2, n2[i2]) + `;`;
  else for (var a2 in n2) {
    var o2 = n2[a2];
    if (typeof o2 != `object`) {
      var s2 = o2;
      t2 != null && t2[s2] !== void 0 ? r2 += a2 + `{` + t2[s2] + `}` : lt(s2) && (r2 += X(a2) + `:` + ut(a2, s2) + `;`);
    } else if (Array.isArray(o2) && typeof o2[0] == `string` && (t2 == null || t2[o2[0]] === void 0)) for (var c2 = 0; c2 < o2.length; c2++) lt(o2[c2]) && (r2 += X(a2) + `:` + ut(a2, o2[c2]) + `;`);
    else {
      var l2 = Z(e2, t2, o2);
      switch (a2) {
        case `animation`:
        case `animationName`:
          r2 += X(a2) + `:` + l2 + `;`;
          break;
        default:
          r2 += a2 + `{` + l2 + `}`;
      }
    }
  }
  return r2;
}
var en = /label:\s*([^\s;{]+)\s*(;|$)/g, Q;
function tn(e2, t2, n2) {
  if (e2.length === 1 && typeof e2[0] == `object` && e2[0] !== null && e2[0].styles !== void 0) return e2[0];
  var r2 = true, i2 = ``;
  Q = void 0;
  var a2 = e2[0];
  a2 == null || a2.raw === void 0 ? (r2 = false, i2 += Z(n2, t2, a2)) : i2 += a2[0];
  for (var o2 = 1; o2 < e2.length; o2++) i2 += Z(n2, t2, e2[o2]), r2 && (i2 += a2[o2]);
  en.lastIndex = 0;
  for (var s2 = ``, c2; (c2 = en.exec(i2)) !== null; ) s2 += `-` + c2[1];
  return { name: (function(e3) {
    for (var t3 = 0, n3, r3 = 0, i3 = e3.length; i3 >= 4; ++r3, i3 -= 4) n3 = e3.charCodeAt(r3) & 255 | (e3.charCodeAt(++r3) & 255) << 8 | (e3.charCodeAt(++r3) & 255) << 16 | (e3.charCodeAt(++r3) & 255) << 24, n3 = (n3 & 65535) * 1540483477 + ((n3 >>> 16) * 59797 << 16), n3 ^= n3 >>> 24, t3 = (n3 & 65535) * 1540483477 + ((n3 >>> 16) * 59797 << 16) ^ (t3 & 65535) * 1540483477 + ((t3 >>> 16) * 59797 << 16);
    switch (i3) {
      case 3:
        t3 ^= (e3.charCodeAt(r3 + 2) & 255) << 16;
      case 2:
        t3 ^= (e3.charCodeAt(r3 + 1) & 255) << 8;
      case 1:
        t3 ^= e3.charCodeAt(r3) & 255, t3 = (t3 & 65535) * 1540483477 + ((t3 >>> 16) * 59797 << 16);
    }
    return t3 ^= t3 >>> 13, (((t3 = (t3 & 65535) * 1540483477 + ((t3 >>> 16) * 59797 << 16)) ^ t3 >>> 15) >>> 0).toString(36);
  })(i2) + s2, styles: i2, next: Q };
}
var nn = function(e2) {
  return e2();
}, $ = t || false, rn = $ || nn, an = $ || e;
export {
  it as a,
  r as c,
  nt as i,
  n as l,
  an as n,
  rt as o,
  tn as r,
  tt as s,
  rn as t,
  K as u
};
