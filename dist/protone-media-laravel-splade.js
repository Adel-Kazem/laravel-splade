import ne from "axios";
import { ref as y, computed as x, watch as ke, openBlock as R, createBlock as K, unref as G, createCommentVNode as kr, h as V, nextTick as $e, onMounted as N, createElementBlock as ce, createElementVNode as gr, provide as de, inject as U, KeepAlive as oi, normalizeStyle as Bt, createVNode as qs, Fragment as Lr, renderList as Cs, cloneVNode as Fs, watchEffect as le, defineComponent as Z, onUnmounted as me, Teleport as li, reactive as ui, shallowRef as ci, normalizeClass as ks, onBeforeUnmount as Ls, renderSlot as J, resolveComponent as jr, withCtx as di, withModifiers as js, proxyRefs as Rs, onActivated as Bs, onDeactivated as Ms, effectScope as Ds, onScopeDispose as yr, withDirectives as Ns, resolveDynamicComponent as Vs, normalizeProps as Us, guardReactiveProps as Hs, vShow as Ws } from "vue";
function zs(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length; ++r < n && t(e[r], r, e) !== !1; )
    ;
  return e;
}
function Gs(e) {
  return function(t, r, n) {
    for (var i = -1, s = Object(t), o = n(t), a = o.length; a--; ) {
      var l = o[e ? a : ++i];
      if (r(s[l], l, s) === !1)
        break;
    }
    return t;
  };
}
var Xs = Gs();
const Ks = Xs;
function Js(e, t) {
  for (var r = -1, n = Array(e); ++r < e; )
    n[r] = t(r);
  return n;
}
var Ys = typeof global == "object" && global && global.Object === Object && global;
const fi = Ys;
var Qs = typeof self == "object" && self && self.Object === Object && self, Zs = fi || Qs || Function("return this")();
const ve = Zs;
var ea = ve.Symbol;
const Le = ea;
var pi = Object.prototype, ta = pi.hasOwnProperty, ra = pi.toString, ft = Le ? Le.toStringTag : void 0;
function na(e) {
  var t = ta.call(e, ft), r = e[ft];
  try {
    e[ft] = void 0;
    var n = !0;
  } catch {
  }
  var i = ra.call(e);
  return n && (t ? e[ft] = r : delete e[ft]), i;
}
var ia = Object.prototype, sa = ia.toString;
function aa(e) {
  return sa.call(e);
}
var oa = "[object Null]", la = "[object Undefined]", En = Le ? Le.toStringTag : void 0;
function Be(e) {
  return e == null ? e === void 0 ? la : oa : En && En in Object(e) ? na(e) : aa(e);
}
function je(e) {
  return e != null && typeof e == "object";
}
var ua = "[object Arguments]";
function Tn(e) {
  return je(e) && Be(e) == ua;
}
var hi = Object.prototype, ca = hi.hasOwnProperty, da = hi.propertyIsEnumerable, fa = Tn(function() {
  return arguments;
}()) ? Tn : function(e) {
  return je(e) && ca.call(e, "callee") && !da.call(e, "callee");
};
const mi = fa;
var pa = Array.isArray;
const M = pa;
function ha() {
  return !1;
}
var vi = typeof exports == "object" && exports && !exports.nodeType && exports, xn = vi && typeof module == "object" && module && !module.nodeType && module, ma = xn && xn.exports === vi, _n = ma ? ve.Buffer : void 0, va = _n ? _n.isBuffer : void 0, ga = va || ha;
const br = ga;
var ya = 9007199254740991, ba = /^(?:0|[1-9]\d*)$/;
function Rr(e, t) {
  var r = typeof e;
  return t = t ?? ya, !!t && (r == "number" || r != "symbol" && ba.test(e)) && e > -1 && e % 1 == 0 && e < t;
}
var wa = 9007199254740991;
function Br(e) {
  return typeof e == "number" && e > -1 && e % 1 == 0 && e <= wa;
}
var Sa = "[object Arguments]", $a = "[object Array]", Oa = "[object Boolean]", Ea = "[object Date]", Ta = "[object Error]", xa = "[object Function]", _a = "[object Map]", Aa = "[object Number]", Ia = "[object Object]", Pa = "[object RegExp]", qa = "[object Set]", Ca = "[object String]", Fa = "[object WeakMap]", ka = "[object ArrayBuffer]", La = "[object DataView]", ja = "[object Float32Array]", Ra = "[object Float64Array]", Ba = "[object Int8Array]", Ma = "[object Int16Array]", Da = "[object Int32Array]", Na = "[object Uint8Array]", Va = "[object Uint8ClampedArray]", Ua = "[object Uint16Array]", Ha = "[object Uint32Array]", L = {};
L[ja] = L[Ra] = L[Ba] = L[Ma] = L[Da] = L[Na] = L[Va] = L[Ua] = L[Ha] = !0;
L[Sa] = L[$a] = L[ka] = L[Oa] = L[La] = L[Ea] = L[Ta] = L[xa] = L[_a] = L[Aa] = L[Ia] = L[Pa] = L[qa] = L[Ca] = L[Fa] = !1;
function Wa(e) {
  return je(e) && Br(e.length) && !!L[Be(e)];
}
function za(e) {
  return function(t) {
    return e(t);
  };
}
var gi = typeof exports == "object" && exports && !exports.nodeType && exports, gt = gi && typeof module == "object" && module && !module.nodeType && module, Ga = gt && gt.exports === gi, lr = Ga && fi.process, Xa = function() {
  try {
    var e = gt && gt.require && gt.require("util").types;
    return e || lr && lr.binding && lr.binding("util");
  } catch {
  }
}();
const An = Xa;
var In = An && An.isTypedArray, Ka = In ? za(In) : Wa;
const yi = Ka;
var Ja = Object.prototype, Ya = Ja.hasOwnProperty;
function Qa(e, t) {
  var r = M(e), n = !r && mi(e), i = !r && !n && br(e), s = !r && !n && !i && yi(e), o = r || n || i || s, a = o ? Js(e.length, String) : [], l = a.length;
  for (var u in e)
    (t || Ya.call(e, u)) && !(o && // Safari 9 has enumerable `arguments.length` in strict mode.
    (u == "length" || // Node.js 0.10 has enumerable non-index properties on buffers.
    i && (u == "offset" || u == "parent") || // PhantomJS 2 has enumerable non-index properties on typed arrays.
    s && (u == "buffer" || u == "byteLength" || u == "byteOffset") || // Skip index properties.
    Rr(u, l))) && a.push(u);
  return a;
}
var Za = Object.prototype;
function eo(e) {
  var t = e && e.constructor, r = typeof t == "function" && t.prototype || Za;
  return e === r;
}
function to(e, t) {
  return function(r) {
    return e(t(r));
  };
}
var ro = to(Object.keys, Object);
const no = ro;
var io = Object.prototype, so = io.hasOwnProperty;
function ao(e) {
  if (!eo(e))
    return no(e);
  var t = [];
  for (var r in Object(e))
    so.call(e, r) && r != "constructor" && t.push(r);
  return t;
}
function Y(e) {
  var t = typeof e;
  return e != null && (t == "object" || t == "function");
}
var oo = "[object AsyncFunction]", lo = "[object Function]", uo = "[object GeneratorFunction]", co = "[object Proxy]";
function bi(e) {
  if (!Y(e))
    return !1;
  var t = Be(e);
  return t == lo || t == uo || t == oo || t == co;
}
function Ht(e) {
  return e != null && Br(e.length) && !bi(e);
}
function Wt(e) {
  return Ht(e) ? Qa(e) : ao(e);
}
function Mr(e, t) {
  return e && Ks(e, t, Wt);
}
function fo(e, t) {
  return function(r, n) {
    if (r == null)
      return r;
    if (!Ht(r))
      return e(r, n);
    for (var i = r.length, s = t ? i : -1, o = Object(r); (t ? s-- : ++s < i) && n(o[s], s, o) !== !1; )
      ;
    return r;
  };
}
var po = fo(Mr);
const Dr = po;
function wi(e) {
  return e;
}
function Si(e) {
  return typeof e == "function" ? e : wi;
}
function ho(e, t) {
  var r = M(e) ? zs : Dr;
  return r(e, Si(t));
}
function te(e, t) {
  return e && Mr(e, Si(t));
}
var mo = Array.prototype, vo = mo.reverse;
function go(e) {
  return e == null ? e : vo.call(e);
}
class $i {
  constructor(t) {
    this.id = t, this.events = {};
  }
  on(t, r) {
    this.events[t] || (this.events[t] = []), this.events[t].push(r);
  }
  off(t, r) {
    this.events[t] && (this.events[t] = this.events[t].filter((n) => n !== r));
  }
  emit(t, r) {
    this.events[t] && this.events[t].forEach((n) => {
      n(r);
    });
  }
}
const Mt = y(0), ie = y(1), j = y({}), ae = y(0), zt = y({}), rt = {}, Oe = typeof window > "u";
function yo(e, t, r) {
  Oe || window.addEventListener("popstate", bo.bind(this)), Object.keys(t).length > 0 && Mt.value++, rt[ie.value] = new $i(ie.value), Hr(r), Gt(r.head), Wr(e);
  const n = Oe ? "" : location.href, i = Nr(
    n,
    r.head,
    e,
    t,
    {},
    ie.value,
    Mt.value,
    r.persistentLayout
  );
  Oi(i);
}
function bo(e) {
  e.state && (j.value = e.state, ae.value = 0, zt.value = {}, Xr.value = {}, Vr.value = j.value.persistentLayoutKey, Gt(j.value.head), Wr(j.value.html, j.value.rememberedState.scrollY), ye("history:popped-state", j.value.url));
}
function Nr(e, t, r, n, i, s, o, a) {
  const l = {
    url: e,
    head: t,
    html: r,
    dynamics: n,
    rememberedState: i,
    pageVisitId: s,
    dynamicVisitId: o,
    persistentLayoutKey: a
  };
  return j.value = l, l;
}
function wo(e) {
  Oe || (window.history.pushState(e, "", e.url), ye("history:pushed-state", { url: e.url }));
}
function So(e) {
  const t = Nr(
    e,
    JSON.parse(JSON.stringify(j.value.head)),
    j.value.html,
    JSON.parse(JSON.stringify(j.value.dynamics)),
    { ...j.value.rememberedState },
    j.value.pageVisitId,
    j.value.dynamicVisitId,
    j.value.persistentLayoutKey
  );
  Oe || (window.history.replaceState(t, "", t.url), ye("history:replaced-state", { url: t.url }));
}
function Oi(e) {
  Oe || (window.history.replaceState(e, "", e.url), ye("history:replaced-state", { url: e.url }));
}
const ur = y(0), Vr = y(null);
function $o(e) {
  const t = URL.createObjectURL(e.data), r = e.headers["content-disposition"].split("filename=")[1], n = document.createElement("a");
  n.href = t, n.download = r, document.body.appendChild(n), n.click(), setTimeout(() => {
    document.body.removeChild(n), URL.revokeObjectURL(t);
  }, 1);
}
function Oo(e, t, r) {
  var m;
  ur.value++;
  const n = e.request.responseURL + (r ? "#" + r : "");
  if (e.data instanceof Blob) {
    $o(e);
    return;
  }
  if (Y((m = e.data) == null ? void 0 : m.splade) || console.error("The response is not a Splade response. Did you use the Splade Middleware on this route?"), e.data.splade.lazy || e.data.splade.rehydrate)
    return;
  e.data.splade.modal && !e.data.splade.modalTarget && ae.value++;
  const i = Vr.value;
  if (Hr(e.data.splade), Gt(e.data.splade.head), n === j.value.url && (t = !0), e.data.splade.modal)
    return Fi(e.data.html, e.data.splade.modal);
  if (e.data.splade.preventRefresh)
    return;
  ae.value = 0, zt.value = {};
  let s = e.data.html, o = e.data.dynamics;
  const a = Object.keys(j.value.dynamics).length > 0, l = Object.keys(o).length > 0;
  t ? (l && te(o, (p, v) => {
    o[v] += `<!-- ${ur.value} -->`;
  }), (!l || !a) && (s += `<!-- ${ur.value} -->`)) : (l && Mt.value++, (!l || !a) && (ie.value++, rt[ie.value] = rt[ie.value] || new $i(ie.value)));
  let u = e.data.splade.persistentLayout && i === e.data.splade.persistentLayout, c = 0;
  !Oe && e.data.splade.preserveScroll && (c = window.scrollY), Wr(
    u ? j.value.html : s,
    c,
    !t && !e.data.splade.preventViewTransition
  );
  const f = Nr(
    n,
    e.data.splade.head,
    u ? j.value.html : s,
    o,
    j.value.rememberedState ? { ...j.value.rememberedState } : {},
    ie.value,
    Mt.value,
    e.data.splade.persistentLayout
  );
  t ? Oi(f) : wo(f);
}
function Eo() {
  ae.value--, Gt(xo(ae.value));
}
const Ei = y({}), Ti = (e) => Ei.value[e], To = (e) => Object.keys(Ti.value[e]).length > 0, xi = y({}), xo = (e) => xi.value[e], _i = y({}), _o = (e) => _i.value[e], nt = y([]);
function Ao(e) {
  nt.value.push(e);
}
const Io = x(() => go(nt.value));
function Po(e) {
  nt.value[e].dismissed = !0, nt.value[e].html = null;
}
const Ur = y(null);
function qo(e, t, r, n, i, s, o) {
  let a, l;
  typeof i > "u" && (i = !1), typeof s > "u" && (s = !1), typeof o > "u" && (o = !1);
  const u = new Promise((c, f) => {
    a = c, l = f;
  });
  return Ur.value = {
    title: e,
    text: t,
    confirmButton: r,
    cancelButton: n,
    resolvePromise: a,
    rejectPromise: l,
    confirmPassword: i,
    confirmPasswordOnce: s,
    confirmDanger: o
  }, u;
}
function Co() {
  Ur.value = null;
}
const Ai = y({});
function Hr(e) {
  Vr.value = e.persistentLayout, Ai.value = e.shared ? e.shared : {}, _i.value[ae.value] = e.flash ? e.flash : {}, xi.value[ae.value] = e.head ? e.head : {}, ho(e.toasts ? e.toasts : [], (t) => {
    nt.value.push(t);
  }), Ei.value[ae.value] = e.errors ? e.errors : {};
}
const Ii = y(() => {
}), Pi = y(() => {
}), qi = y(() => {
}), Ci = y(() => {
});
function Gt(e) {
  Ii.value(e);
}
function Wr(e, t, r) {
  Pi.value(e, t, r === !0);
}
function Fi(e, t) {
  zt.value[ae.value] = !0, qi.value(e, t);
}
function Fo(e) {
  return zt.value[e];
}
function ki(e) {
  Ci.value(e);
}
const zr = y({});
function Li(e, t, r) {
  zr.value[e] = t, r && ko(e, t);
}
function Gr() {
  return JSON.parse(localStorage.getItem("splade") || "{}") || {};
}
function ko(e, t) {
  let r = Gr();
  r[e] = t, localStorage.setItem("splade", JSON.stringify(r));
}
function Lo(e, t) {
  return t ? Gr()[e] : zr.value[e];
}
function jo(e, t) {
  if (t) {
    let r = Gr();
    delete r[e], localStorage.setItem("splade", JSON.stringify(r));
  }
  delete zr.value[e];
}
function Je(e, t, r, n, i, s) {
  if (Oe || Li("scrollY", window.scrollY), t.toUpperCase() === "GET") {
    const a = new URLSearchParams(r).toString();
    a != "" && (e = `${e.split("?")[0]}?${a}`), r = {};
  }
  ye("internal:request", { url: e, method: t, data: r, headers: n, replace: i });
  const o = ne({
    method: t,
    url: e,
    data: r,
    headers: {
      "X-Splade": !0,
      "X-Requested-With": "XMLHttpRequest",
      Accept: "text/html, application/xhtml+xml",
      ...n
    },
    responseType: s ? "blob" : "json",
    onUploadProgress: (a) => {
      r instanceof FormData && (a.percentage = Math.round(a.loaded / a.total * 100), ye("internal:request-progress", { url: e, method: t, data: r, headers: n, replace: i, progress: a }));
    }
  });
  return o.then((a) => {
    const l = e.split("#")[1] || "";
    Oo(a, i, l), ye("internal:request-response", { url: e, method: t, data: r, headers: n, replace: i, response: a });
  }).catch(async (a) => {
    if (ye("internal:request-error", { url: e, method: t, data: r, headers: n, replace: i, error: a }), !a.response)
      return;
    const l = a.response;
    if (l.status == 409 && l.headers["x-splade-redirect-away"])
      return window.location = l.headers["x-splade-redirect-away"];
    let u = {};
    if (l.data instanceof Blob) {
      const c = await l.data.text();
      l.data.type === "application/json" && typeof c == "string" ? u = JSON.parse(c) || {} : l.data.html = c;
    } else
      u = l.data.splade;
    u && !u.lazy && !u.rehydrate && Hr(u), l.status != 422 && ki(
      l.data.html ? l.data.html : l.data
    );
  }), o;
}
function ji(e, t) {
  return typeof t > "u" && (t = {}), Je(e, "GET", {}, t, !0);
}
function Ro(e, t) {
  return typeof t > "u" && (t = {}), Je(e, "GET", {}, t, !1);
}
function Bo(e) {
  return Je(e, "GET", {}, { "X-Splade-Modal": "modal" }, !1);
}
const Xr = y({});
function Mo(e) {
  const t = Xr.value[e];
  return t ? (ae.value++, Fi(t.html, t.type), !0) : !1;
}
function Do(e, t, r) {
  Xr.value[e] = { html: t, type: r };
}
function No(e) {
  return Je(e, "GET", {}, { "X-Splade-Modal": "slideover" }, !1);
}
function Vo(e, t) {
  return Je(e, "GET", {}, { "X-Splade-Lazy": t }, !1);
}
function Uo(e, t) {
  return Je(e, "GET", {}, { "X-Splade-Rehydrate": t }, !1);
}
function Ho(e) {
  typeof e > "u" && (e = !1);
  const t = {
    "X-Splade-Refresh": !0
  };
  return e && (t["X-Splade-Preserve-Scroll"] = !0), ji(j.value.url, t);
}
function Wo(e, t) {
  rt[ie.value].on(e, t);
}
function zo(e, t) {
  rt[ie.value].off(e, t);
}
function ye(e, t) {
  typeof t > "u" && (t = {}), rt[ie.value].emit(e, t), Oe || document.dispatchEvent(new CustomEvent(`splade:${e}`, { detail: t }));
}
const h = {
  init: yo,
  replace: ji,
  visit: Ro,
  modal: Bo,
  slideover: No,
  refresh: Ho,
  request: Je,
  lazy: Vo,
  rehydrate: Uo,
  replaceUrlOfCurrentPage: So,
  htmlForDynamicComponent(e) {
    return j.value.dynamics[e];
  },
  setOnHead(e) {
    Ii.value = e;
  },
  setOnHtml(e) {
    Pi.value = e;
  },
  setOnModal(e) {
    qi.value = e;
  },
  setOnServerError(e) {
    Ci.value = e;
  },
  onServerError: ki,
  hasValidationErrors: To,
  validationErrors: Ti,
  sharedData: Ai,
  // ref
  flashData: _o,
  toasts: nt,
  // ref
  toastsReversed: Io,
  // ref
  confirmModal: Ur,
  // ref
  confirm: qo,
  clearConfirmModal: Co,
  pushToast: Ao,
  dismissToast: Po,
  restore: Lo,
  remember: Li,
  forget: jo,
  popStack: Eo,
  currentStack: ae,
  // ref
  stackType: Fo,
  pageVisitId: x(() => j.value.pageVisitId),
  // ref
  dynamicVisitId: x(() => j.value.dynamicVisitId),
  // ref
  isSsr: Oe,
  openPreloadedModal: Mo,
  registerPreloadedModal: Do,
  on: Wo,
  off: zo,
  emit: ye
};
var Go = "[object String]";
function se(e) {
  return typeof e == "string" || !M(e) && je(e) && Be(e) == Go;
}
const ue = {
  __name: "Render",
  props: {
    html: {
      type: String,
      required: !1,
      default: ""
    },
    passthrough: {
      type: Object,
      required: !1,
      default() {
        return {};
      }
    }
  },
  setup(e) {
    const t = e, r = y(null);
    function n() {
      r.value = V({
        template: t.html,
        data() {
          return { ...t.passthrough };
        }
      }), $e(() => {
        h.emit("rendered");
      });
    }
    return ke(() => t.html, n, { immediate: !0 }), (i, s) => e.html ? (R(), K(G(r), { key: 0 })) : kr("", !0);
  }
}, Xo = {
  __name: "ServerError",
  props: {
    html: {
      type: String,
      required: !0
    }
  },
  emits: ["close"],
  setup(e, { emit: t }) {
    const r = e, n = t, i = y(null);
    function s() {
      const l = document.createElement("html");
      l.innerHTML = r.html, l.querySelectorAll("a").forEach((c) => c.setAttribute("target", "_top")), document.body.style.overflow = "hidden";
      const u = i.value;
      if (!u.contentWindow)
        throw new Error("iframe not yet ready.");
      u.contentWindow.document.open(), u.contentWindow.document.write(l.outerHTML), u.contentWindow.document.close(), document.addEventListener("keydown", o);
    }
    function o(l) {
      l.keyCode === 27 && a();
    }
    function a() {
      document.body.style.overflow = "visible", document.removeEventListener("keydown", o), n("close");
    }
    return N(() => s()), (l, u) => (R(), ce("div", {
      style: { position: "fixed", top: "0px", right: "0px", bottom: "0px", left: "0px", "z-index": "200000", "box-sizing": "border-box", height: "100vh", width: "100vw", "background-color": "rgb(0 0 0 / 0.75)", padding: "2rem" },
      onClick: a
    }, [
      gr("iframe", {
        ref_key: "iframeElement",
        ref: i,
        class: "bg-white w-full h-full"
      }, null, 512)
    ]));
  }
}, Ko = {
  __name: "SpladeApp",
  props: {
    el: {
      type: [String, Object],
      required: !1,
      default: ""
    },
    components: {
      type: String,
      required: !1,
      default: (e) => {
        if (!h.isSsr) {
          const t = se(e.el) ? document.getElementById(e.el) : e.el;
          return JSON.parse(t.dataset.components) || "";
        }
      }
    },
    initialHtml: {
      type: String,
      required: !1,
      default: (e) => {
        if (!h.isSsr) {
          const t = se(e.el) ? document.getElementById(e.el) : e.el;
          return JSON.parse(t.dataset.html) || "";
        }
      }
    },
    initialDynamics: {
      type: Object,
      required: !1,
      default: (e) => {
        if (!h.isSsr) {
          const t = se(e.el) ? document.getElementById(e.el) : e.el;
          return JSON.parse(t.dataset.dynamics) || {};
        }
      }
    },
    initialSpladeData: {
      type: Object,
      required: !1,
      default: (e) => {
        if (!h.isSsr) {
          const t = se(e.el) ? document.getElementById(e.el) : e.el;
          return JSON.parse(t.dataset.splade) || {};
        }
      }
    }
  },
  setup(e) {
    const t = e;
    de("stack", 0);
    const r = y(), n = y([]), i = y(null), s = y(null), o = y(!0), a = U("$spladeOptions") || {}, l = x(() => h.currentStack.value < 1 ? [] : {
      filter: "blur(4px)",
      "transition-property": "filter",
      "transition-duration": "150ms",
      "transition-timing-function": "cubic-bezier(0.4, 0, 0.2, 1)"
    });
    function u() {
      i.value = null;
    }
    function c(v) {
      n.value[v] = null, h.popStack();
    }
    function f(v) {
      const g = document.createElement("meta");
      te(v, (d, b) => {
        g[b] = d;
      }), document.getElementsByTagName("head")[0].appendChild(g);
    }
    function m(v) {
      var d;
      let g = "meta";
      te(v, (b, $) => {
        g = `${g}[${$}="${b}"]`;
      });
      try {
        (d = document.querySelector(g)) == null || d.remove();
      } catch {
      }
    }
    h.setOnHead((v) => {
      var g;
      if (!h.isSsr) {
        if (s.value === null) {
          s.value = v.meta;
          return;
        }
        if (s.value.forEach((d) => {
          m(d);
        }), s.value = v.meta, document.title = v.title, v.meta.forEach((d) => {
          f(d);
        }), (g = document.querySelector('link[rel="canonical"]')) == null || g.remove(), v.canonical) {
          const d = document.createElement("link");
          d.rel = "canonical", d.href = v.canonical, document.getElementsByTagName("head")[0].appendChild(d);
        }
      }
    });
    const p = (v, g) => {
      n.value = [], r.value = v, $e(() => {
        if (!h.isSsr) {
          const d = window.location.hash;
          d && document.getElementById(d.substring(1)) ? window.location.hash = d : window.scrollTo(0, g);
        }
        a.transform_anchors && [...document.querySelectorAll("a")].forEach((d) => {
          d.href == "" || d.href.charAt(0) == "#" || d.__vnode.dynamicProps === null && (d.hasAttribute("download") || (d.onclick = function(b) {
            b.preventDefault(), h.visit(d.href);
          }));
        });
      });
    };
    return h.setOnHtml((v, g, d) => {
      if (!h.isSsr && document.startViewTransition && a.view_transitions && d)
        return document.startViewTransition(() => p(v, g));
      p(v, g);
    }), h.setOnModal(function(v, g) {
      n.value[h.currentStack.value] && (o.value = !1), n.value[h.currentStack.value] = { html: v, type: g }, $e(() => {
        o.value = !0;
      });
    }), h.setOnServerError(function(v) {
      i.value = v;
    }), h.init(t.initialHtml, t.initialDynamics, t.initialSpladeData), N(() => {
      if (h.isSsr)
        return;
      const v = se(t.el) ? document.getElementById(t.el) : t.el;
      ["components", "html", "dynamics", "splade"].forEach((g) => {
        delete v.dataset[g];
      });
    }), (v, g) => (R(), ce("div", null, [
      !G(h).isSsr && G(a).max_keep_alive > 0 ? (R(), K(oi, {
        key: 0,
        max: G(a).max_keep_alive
      }, [
        (R(), K(ue, {
          key: `visit.${G(h).pageVisitId.value}`,
          style: Bt(l.value),
          html: r.value
        }, null, 8, ["style", "html"]))
      ], 1032, ["max"])) : (R(), K(ue, {
        key: `visit.${G(h).pageVisitId.value}`,
        style: Bt(l.value),
        html: r.value
      }, null, 8, ["style", "html"])),
      qs(ue, { html: e.components }, null, 8, ["html"]),
      (R(!0), ce(Lr, null, Cs(G(h).currentStack.value, (d) => (R(), K(ue, {
        key: `modal.${d}`,
        type: n.value[d].type,
        html: n.value[d].html,
        stack: d,
        "on-top-of-stack": G(h).currentStack.value === d,
        animate: o.value,
        onClose: (b) => c(d)
      }, null, 8, ["type", "html", "stack", "on-top-of-stack", "animate", "onClose"]))), 128)),
      i.value ? (R(), K(Xo, {
        key: 2,
        html: i.value,
        onClose: u
      }, null, 8, ["html"])) : kr("", !0)
    ]));
  }
};
function Dp(e) {
  return () => V(Ko, e);
}
var Jo = Object.prototype, Yo = Jo.hasOwnProperty;
function Qo(e, t) {
  return e != null && Yo.call(e, t);
}
var Zo = "[object Symbol]";
function Xt(e) {
  return typeof e == "symbol" || je(e) && Be(e) == Zo;
}
var el = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/, tl = /^\w*$/;
function Kr(e, t) {
  if (M(e))
    return !1;
  var r = typeof e;
  return r == "number" || r == "symbol" || r == "boolean" || e == null || Xt(e) ? !0 : tl.test(e) || !el.test(e) || t != null && e in Object(t);
}
var rl = ve["__core-js_shared__"];
const cr = rl;
var Pn = function() {
  var e = /[^.]+$/.exec(cr && cr.keys && cr.keys.IE_PROTO || "");
  return e ? "Symbol(src)_1." + e : "";
}();
function nl(e) {
  return !!Pn && Pn in e;
}
var il = Function.prototype, sl = il.toString;
function Ye(e) {
  if (e != null) {
    try {
      return sl.call(e);
    } catch {
    }
    try {
      return e + "";
    } catch {
    }
  }
  return "";
}
var al = /[\\^$.*+?()[\]{}|]/g, ol = /^\[object .+?Constructor\]$/, ll = Function.prototype, ul = Object.prototype, cl = ll.toString, dl = ul.hasOwnProperty, fl = RegExp(
  "^" + cl.call(dl).replace(al, "\\$&").replace(/hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g, "$1.*?") + "$"
);
function pl(e) {
  if (!Y(e) || nl(e))
    return !1;
  var t = bi(e) ? fl : ol;
  return t.test(Ye(e));
}
function hl(e, t) {
  return e == null ? void 0 : e[t];
}
function Qe(e, t) {
  var r = hl(e, t);
  return pl(r) ? r : void 0;
}
var ml = Qe(Object, "create");
const bt = ml;
function vl() {
  this.__data__ = bt ? bt(null) : {}, this.size = 0;
}
function gl(e) {
  var t = this.has(e) && delete this.__data__[e];
  return this.size -= t ? 1 : 0, t;
}
var yl = "__lodash_hash_undefined__", bl = Object.prototype, wl = bl.hasOwnProperty;
function Sl(e) {
  var t = this.__data__;
  if (bt) {
    var r = t[e];
    return r === yl ? void 0 : r;
  }
  return wl.call(t, e) ? t[e] : void 0;
}
var $l = Object.prototype, Ol = $l.hasOwnProperty;
function El(e) {
  var t = this.__data__;
  return bt ? t[e] !== void 0 : Ol.call(t, e);
}
var Tl = "__lodash_hash_undefined__";
function xl(e, t) {
  var r = this.__data__;
  return this.size += this.has(e) ? 0 : 1, r[e] = bt && t === void 0 ? Tl : t, this;
}
function Xe(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
Xe.prototype.clear = vl;
Xe.prototype.delete = gl;
Xe.prototype.get = Sl;
Xe.prototype.has = El;
Xe.prototype.set = xl;
function _l() {
  this.__data__ = [], this.size = 0;
}
function Jr(e, t) {
  return e === t || e !== e && t !== t;
}
function Kt(e, t) {
  for (var r = e.length; r--; )
    if (Jr(e[r][0], t))
      return r;
  return -1;
}
var Al = Array.prototype, Il = Al.splice;
function Pl(e) {
  var t = this.__data__, r = Kt(t, e);
  if (r < 0)
    return !1;
  var n = t.length - 1;
  return r == n ? t.pop() : Il.call(t, r, 1), --this.size, !0;
}
function ql(e) {
  var t = this.__data__, r = Kt(t, e);
  return r < 0 ? void 0 : t[r][1];
}
function Cl(e) {
  return Kt(this.__data__, e) > -1;
}
function Fl(e, t) {
  var r = this.__data__, n = Kt(r, e);
  return n < 0 ? (++this.size, r.push([e, t])) : r[n][1] = t, this;
}
function Te(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
Te.prototype.clear = _l;
Te.prototype.delete = Pl;
Te.prototype.get = ql;
Te.prototype.has = Cl;
Te.prototype.set = Fl;
var kl = Qe(ve, "Map");
const wt = kl;
function Ll() {
  this.size = 0, this.__data__ = {
    hash: new Xe(),
    map: new (wt || Te)(),
    string: new Xe()
  };
}
function jl(e) {
  var t = typeof e;
  return t == "string" || t == "number" || t == "symbol" || t == "boolean" ? e !== "__proto__" : e === null;
}
function Jt(e, t) {
  var r = e.__data__;
  return jl(t) ? r[typeof t == "string" ? "string" : "hash"] : r.map;
}
function Rl(e) {
  var t = Jt(this, e).delete(e);
  return this.size -= t ? 1 : 0, t;
}
function Bl(e) {
  return Jt(this, e).get(e);
}
function Ml(e) {
  return Jt(this, e).has(e);
}
function Dl(e, t) {
  var r = Jt(this, e), n = r.size;
  return r.set(e, t), this.size += r.size == n ? 0 : 1, this;
}
function xe(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.clear(); ++t < r; ) {
    var n = e[t];
    this.set(n[0], n[1]);
  }
}
xe.prototype.clear = Ll;
xe.prototype.delete = Rl;
xe.prototype.get = Bl;
xe.prototype.has = Ml;
xe.prototype.set = Dl;
var Nl = "Expected a function";
function Yr(e, t) {
  if (typeof e != "function" || t != null && typeof t != "function")
    throw new TypeError(Nl);
  var r = function() {
    var n = arguments, i = t ? t.apply(this, n) : n[0], s = r.cache;
    if (s.has(i))
      return s.get(i);
    var o = e.apply(this, n);
    return r.cache = s.set(i, o) || s, o;
  };
  return r.cache = new (Yr.Cache || xe)(), r;
}
Yr.Cache = xe;
var Vl = 500;
function Ul(e) {
  var t = Yr(e, function(n) {
    return r.size === Vl && r.clear(), n;
  }), r = t.cache;
  return t;
}
var Hl = /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g, Wl = /\\(\\)?/g, zl = Ul(function(e) {
  var t = [];
  return e.charCodeAt(0) === 46 && t.push(""), e.replace(Hl, function(r, n, i, s) {
    t.push(i ? s.replace(Wl, "$1") : n || r);
  }), t;
});
const Gl = zl;
function Ri(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, i = Array(n); ++r < n; )
    i[r] = t(e[r], r, e);
  return i;
}
var Xl = 1 / 0, qn = Le ? Le.prototype : void 0, Cn = qn ? qn.toString : void 0;
function Yt(e) {
  if (typeof e == "string")
    return e;
  if (M(e))
    return Ri(e, Yt) + "";
  if (Xt(e))
    return Cn ? Cn.call(e) : "";
  var t = e + "";
  return t == "0" && 1 / e == -Xl ? "-0" : t;
}
function Qr(e) {
  return e == null ? "" : Yt(e);
}
function Zr(e, t) {
  return M(e) ? e : Kr(e, t) ? [e] : Gl(Qr(e));
}
var Kl = 1 / 0;
function Ot(e) {
  if (typeof e == "string" || Xt(e))
    return e;
  var t = e + "";
  return t == "0" && 1 / e == -Kl ? "-0" : t;
}
function Bi(e, t, r) {
  t = Zr(t, e);
  for (var n = -1, i = t.length, s = !1; ++n < i; ) {
    var o = Ot(t[n]);
    if (!(s = e != null && r(e, o)))
      break;
    e = e[o];
  }
  return s || ++n != i ? s : (i = e == null ? 0 : e.length, !!i && Br(i) && Rr(o, i) && (M(e) || mi(e)));
}
function z(e, t) {
  return e != null && Bi(e, t, Qo);
}
const Jl = {
  props: {
    spinner: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  render() {
    return this.$slots.default({
      spinner: this.spinner
    });
  }
};
function fe(e, t, ...r) {
  if (e in t) {
    let i = t[e];
    return typeof i == "function" ? i(...r) : i;
  }
  let n = new Error(`Tried to handle "${e}" but there is no handler defined. Only defined handlers are: ${Object.keys(t).map((i) => `"${i}"`).join(", ")}.`);
  throw Error.captureStackTrace && Error.captureStackTrace(n, fe), n;
}
var Dt = ((e) => (e[e.None = 0] = "None", e[e.RenderStrategy = 1] = "RenderStrategy", e[e.Static = 2] = "Static", e))(Dt || {}), Ce = ((e) => (e[e.Unmount = 0] = "Unmount", e[e.Hidden = 1] = "Hidden", e))(Ce || {});
function ee({ visible: e = !0, features: t = 0, ourProps: r, theirProps: n, ...i }) {
  var s;
  let o = Di(n, r), a = Object.assign(i, { props: o });
  if (e || t & 2 && o.static)
    return dr(a);
  if (t & 1) {
    let l = (s = o.unmount) == null || s ? 0 : 1;
    return fe(l, { 0() {
      return null;
    }, 1() {
      return dr({ ...i, props: { ...o, hidden: !0, style: { display: "none" } } });
    } });
  }
  return dr(a);
}
function dr({ props: e, attrs: t, slots: r, slot: n, name: i }) {
  var s, o;
  let { as: a, ...l } = Ni(e, ["unmount", "static"]), u = (s = r.default) == null ? void 0 : s.call(r, n), c = {};
  if (n) {
    let f = !1, m = [];
    for (let [p, v] of Object.entries(n))
      typeof v == "boolean" && (f = !0), v === !0 && m.push(p);
    f && (c["data-headlessui-state"] = m.join(" "));
  }
  if (a === "template") {
    if (u = Mi(u ?? []), Object.keys(l).length > 0 || Object.keys(t).length > 0) {
      let [f, ...m] = u ?? [];
      if (!Yl(f) || m.length > 0)
        throw new Error(['Passing props on "template"!', "", `The current component <${i} /> is rendering a "template".`, "However we need to passthrough the following props:", Object.keys(l).concat(Object.keys(t)).map((g) => g.trim()).filter((g, d, b) => b.indexOf(g) === d).sort((g, d) => g.localeCompare(d)).map((g) => `  - ${g}`).join(`
`), "", "You can apply a few solutions:", ['Add an `as="..."` prop, to ensure that we render an actual element instead of a "template".', "Render a single element as the child so that we can forward the props onto that element."].map((g) => `  - ${g}`).join(`
`)].join(`
`));
      let p = Di((o = f.props) != null ? o : {}, l), v = Fs(f, p);
      for (let g in p)
        g.startsWith("on") && (v.props || (v.props = {}), v.props[g] = p[g]);
      return v;
    }
    return Array.isArray(u) && u.length === 1 ? u[0] : u;
  }
  return V(a, Object.assign({}, l, c), { default: () => u });
}
function Mi(e) {
  return e.flatMap((t) => t.type === Lr ? Mi(t.children) : [t]);
}
function Di(...e) {
  if (e.length === 0)
    return {};
  if (e.length === 1)
    return e[0];
  let t = {}, r = {};
  for (let n of e)
    for (let i in n)
      i.startsWith("on") && typeof n[i] == "function" ? (r[i] != null || (r[i] = []), r[i].push(n[i])) : t[i] = n[i];
  if (t.disabled || t["aria-disabled"])
    return Object.assign(t, Object.fromEntries(Object.keys(r).map((n) => [n, void 0])));
  for (let n in r)
    Object.assign(t, { [n](i, ...s) {
      let o = r[n];
      for (let a of o) {
        if (i instanceof Event && i.defaultPrevented)
          return;
        a(i, ...s);
      }
    } });
  return t;
}
function Ni(e, t = []) {
  let r = Object.assign({}, e);
  for (let n of t)
    n in r && delete r[n];
  return r;
}
function Yl(e) {
  return e == null ? !1 : typeof e.type == "string" || typeof e.type == "object" || typeof e.type == "function";
}
let Ql = 0;
function Zl() {
  return ++Ql;
}
function Ze() {
  return Zl();
}
var Vi = ((e) => (e.Space = " ", e.Enter = "Enter", e.Escape = "Escape", e.Backspace = "Backspace", e.Delete = "Delete", e.ArrowLeft = "ArrowLeft", e.ArrowUp = "ArrowUp", e.ArrowRight = "ArrowRight", e.ArrowDown = "ArrowDown", e.Home = "Home", e.End = "End", e.PageUp = "PageUp", e.PageDown = "PageDown", e.Tab = "Tab", e))(Vi || {});
function D(e) {
  var t;
  return e == null || e.value == null ? null : (t = e.value.$el) != null ? t : e.value;
}
let Ui = Symbol("Context");
var X = ((e) => (e[e.Open = 1] = "Open", e[e.Closed = 2] = "Closed", e[e.Closing = 4] = "Closing", e[e.Opening = 8] = "Opening", e))(X || {});
function eu() {
  return en() !== null;
}
function en() {
  return U(Ui, null);
}
function tu(e) {
  de(Ui, e);
}
var ru = Object.defineProperty, nu = (e, t, r) => t in e ? ru(e, t, { enumerable: !0, configurable: !0, writable: !0, value: r }) : e[t] = r, Fn = (e, t, r) => (nu(e, typeof t != "symbol" ? t + "" : t, r), r);
class iu {
  constructor() {
    Fn(this, "current", this.detect()), Fn(this, "currentId", 0);
  }
  set(t) {
    this.current !== t && (this.currentId = 0, this.current = t);
  }
  reset() {
    this.set(this.detect());
  }
  nextId() {
    return ++this.currentId;
  }
  get isServer() {
    return this.current === "server";
  }
  get isClient() {
    return this.current === "client";
  }
  detect() {
    return typeof window > "u" || typeof document > "u" ? "server" : "client";
  }
}
let Et = new iu();
function Tt(e) {
  if (Et.isServer)
    return null;
  if (e instanceof Node)
    return e.ownerDocument;
  if (e != null && e.hasOwnProperty("value")) {
    let t = D(e);
    if (t)
      return t.ownerDocument;
  }
  return document;
}
let wr = ["[contentEditable=true]", "[tabindex]", "a[href]", "area[href]", "button:not([disabled])", "iframe", "input:not([disabled])", "select:not([disabled])", "textarea:not([disabled])"].map((e) => `${e}:not([tabindex='-1'])`).join(",");
var qe = ((e) => (e[e.First = 1] = "First", e[e.Previous = 2] = "Previous", e[e.Next = 4] = "Next", e[e.Last = 8] = "Last", e[e.WrapAround = 16] = "WrapAround", e[e.NoScroll = 32] = "NoScroll", e))(qe || {}), Hi = ((e) => (e[e.Error = 0] = "Error", e[e.Overflow = 1] = "Overflow", e[e.Success = 2] = "Success", e[e.Underflow = 3] = "Underflow", e))(Hi || {}), su = ((e) => (e[e.Previous = -1] = "Previous", e[e.Next = 1] = "Next", e))(su || {});
function au(e = document.body) {
  return e == null ? [] : Array.from(e.querySelectorAll(wr)).sort((t, r) => Math.sign((t.tabIndex || Number.MAX_SAFE_INTEGER) - (r.tabIndex || Number.MAX_SAFE_INTEGER)));
}
var Wi = ((e) => (e[e.Strict = 0] = "Strict", e[e.Loose = 1] = "Loose", e))(Wi || {});
function ou(e, t = 0) {
  var r;
  return e === ((r = Tt(e)) == null ? void 0 : r.body) ? !1 : fe(t, { 0() {
    return e.matches(wr);
  }, 1() {
    let n = e;
    for (; n !== null; ) {
      if (n.matches(wr))
        return !0;
      n = n.parentElement;
    }
    return !1;
  } });
}
var lu = ((e) => (e[e.Keyboard = 0] = "Keyboard", e[e.Mouse = 1] = "Mouse", e))(lu || {});
typeof window < "u" && typeof document < "u" && (document.addEventListener("keydown", (e) => {
  e.metaKey || e.altKey || e.ctrlKey || (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0), document.addEventListener("click", (e) => {
  e.detail === 1 ? delete document.documentElement.dataset.headlessuiFocusVisible : e.detail === 0 && (document.documentElement.dataset.headlessuiFocusVisible = "");
}, !0));
function ze(e) {
  e == null || e.focus({ preventScroll: !0 });
}
let uu = ["textarea", "input"].join(",");
function cu(e) {
  var t, r;
  return (r = (t = e == null ? void 0 : e.matches) == null ? void 0 : t.call(e, uu)) != null ? r : !1;
}
function du(e, t = (r) => r) {
  return e.slice().sort((r, n) => {
    let i = t(r), s = t(n);
    if (i === null || s === null)
      return 0;
    let o = i.compareDocumentPosition(s);
    return o & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : o & Node.DOCUMENT_POSITION_PRECEDING ? 1 : 0;
  });
}
function Lt(e, t, { sorted: r = !0, relativeTo: n = null, skipElements: i = [] } = {}) {
  var s;
  let o = (s = Array.isArray(e) ? e.length > 0 ? e[0].ownerDocument : document : e == null ? void 0 : e.ownerDocument) != null ? s : document, a = Array.isArray(e) ? r ? du(e) : e : au(e);
  i.length > 0 && a.length > 1 && (a = a.filter((v) => !i.includes(v))), n = n ?? o.activeElement;
  let l = (() => {
    if (t & 5)
      return 1;
    if (t & 10)
      return -1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), u = (() => {
    if (t & 1)
      return 0;
    if (t & 2)
      return Math.max(0, a.indexOf(n)) - 1;
    if (t & 4)
      return Math.max(0, a.indexOf(n)) + 1;
    if (t & 8)
      return a.length - 1;
    throw new Error("Missing Focus.First, Focus.Previous, Focus.Next or Focus.Last");
  })(), c = t & 32 ? { preventScroll: !0 } : {}, f = 0, m = a.length, p;
  do {
    if (f >= m || f + m <= 0)
      return 0;
    let v = u + f;
    if (t & 16)
      v = (v + m) % m;
    else {
      if (v < 0)
        return 3;
      if (v >= m)
        return 1;
    }
    p = a[v], p == null || p.focus(c), f += l;
  } while (p !== o.activeElement);
  return t & 6 && cu(p) && p.select(), 2;
}
function fr(e, t, r) {
  Et.isServer || le((n) => {
    document.addEventListener(e, t, r), n(() => document.removeEventListener(e, t, r));
  });
}
function fu(e, t, r = x(() => !0)) {
  function n(s, o) {
    if (!r.value || s.defaultPrevented)
      return;
    let a = o(s);
    if (a === null || !a.getRootNode().contains(a))
      return;
    let l = function u(c) {
      return typeof c == "function" ? u(c()) : Array.isArray(c) || c instanceof Set ? c : [c];
    }(e);
    for (let u of l) {
      if (u === null)
        continue;
      let c = u instanceof HTMLElement ? u : D(u);
      if (c != null && c.contains(a) || s.composed && s.composedPath().includes(c))
        return;
    }
    return !ou(a, Wi.Loose) && a.tabIndex !== -1 && s.preventDefault(), t(s, a);
  }
  let i = y(null);
  fr("mousedown", (s) => {
    var o, a;
    r.value && (i.value = ((a = (o = s.composedPath) == null ? void 0 : o.call(s)) == null ? void 0 : a[0]) || s.target);
  }, !0), fr("click", (s) => {
    i.value && (n(s, () => i.value), i.value = null);
  }, !0), fr("blur", (s) => n(s, () => window.document.activeElement instanceof HTMLIFrameElement ? window.document.activeElement : null), !0);
}
var Nt = ((e) => (e[e.None = 1] = "None", e[e.Focusable = 2] = "Focusable", e[e.Hidden = 4] = "Hidden", e))(Nt || {});
let Sr = Z({ name: "Hidden", props: { as: { type: [Object, String], default: "div" }, features: { type: Number, default: 1 } }, setup(e, { slots: t, attrs: r }) {
  return () => {
    let { features: n, ...i } = e, s = { "aria-hidden": (n & 2) === 2 ? !0 : void 0, style: { position: "fixed", top: 1, left: 1, width: 1, height: 0, padding: 0, margin: -1, overflow: "hidden", clip: "rect(0, 0, 0, 0)", whiteSpace: "nowrap", borderWidth: "0", ...(n & 4) === 4 && (n & 2) !== 2 && { display: "none" } } };
    return ee({ ourProps: s, theirProps: i, slot: {}, attrs: r, slots: t, name: "Hidden" });
  };
} });
function pu() {
  return /iPhone/gi.test(window.navigator.platform) || /Mac/gi.test(window.navigator.platform) && window.navigator.maxTouchPoints > 0;
}
function hu(e, t, r) {
  Et.isServer || le((n) => {
    window.addEventListener(e, t, r), n(() => window.removeEventListener(e, t, r));
  });
}
var vt = ((e) => (e[e.Forwards = 0] = "Forwards", e[e.Backwards = 1] = "Backwards", e))(vt || {});
function mu() {
  let e = y(0);
  return hu("keydown", (t) => {
    t.key === "Tab" && (e.value = t.shiftKey ? 1 : 0);
  }), e;
}
function zi(e, t, r, n) {
  Et.isServer || le((i) => {
    e = e ?? window, e.addEventListener(t, r, n), i(() => e.removeEventListener(t, r, n));
  });
}
function Gi(e) {
  typeof queueMicrotask == "function" ? queueMicrotask(e) : Promise.resolve().then(e).catch((t) => setTimeout(() => {
    throw t;
  }));
}
function vu(e) {
  function t() {
    document.readyState !== "loading" && (e(), document.removeEventListener("DOMContentLoaded", t));
  }
  typeof window < "u" && typeof document < "u" && (document.addEventListener("DOMContentLoaded", t), t());
}
function Xi(e) {
  if (!e)
    return /* @__PURE__ */ new Set();
  if (typeof e == "function")
    return new Set(e());
  let t = /* @__PURE__ */ new Set();
  for (let r of e.value) {
    let n = D(r);
    n instanceof HTMLElement && t.add(n);
  }
  return t;
}
var Ki = ((e) => (e[e.None = 1] = "None", e[e.InitialFocus = 2] = "InitialFocus", e[e.TabLock = 4] = "TabLock", e[e.FocusLock = 8] = "FocusLock", e[e.RestoreFocus = 16] = "RestoreFocus", e[e.All = 30] = "All", e))(Ki || {});
let pt = Object.assign(Z({ name: "FocusTrap", props: { as: { type: [Object, String], default: "div" }, initialFocus: { type: Object, default: null }, features: { type: Number, default: 30 }, containers: { type: [Object, Function], default: y(/* @__PURE__ */ new Set()) } }, inheritAttrs: !1, setup(e, { attrs: t, slots: r, expose: n }) {
  let i = y(null);
  n({ el: i, $el: i });
  let s = x(() => Tt(i)), o = y(!1);
  N(() => o.value = !0), me(() => o.value = !1), yu({ ownerDocument: s }, x(() => o.value && !!(e.features & 16)));
  let a = bu({ ownerDocument: s, container: i, initialFocus: x(() => e.initialFocus) }, x(() => o.value && !!(e.features & 2)));
  wu({ ownerDocument: s, container: i, containers: e.containers, previousActiveElement: a }, x(() => o.value && !!(e.features & 8)));
  let l = mu();
  function u(p) {
    let v = D(i);
    v && ((g) => g())(() => {
      fe(l.value, { [vt.Forwards]: () => {
        Lt(v, qe.First, { skipElements: [p.relatedTarget] });
      }, [vt.Backwards]: () => {
        Lt(v, qe.Last, { skipElements: [p.relatedTarget] });
      } });
    });
  }
  let c = y(!1);
  function f(p) {
    p.key === "Tab" && (c.value = !0, requestAnimationFrame(() => {
      c.value = !1;
    }));
  }
  function m(p) {
    if (!o.value)
      return;
    let v = Xi(e.containers);
    D(i) instanceof HTMLElement && v.add(D(i));
    let g = p.relatedTarget;
    g instanceof HTMLElement && g.dataset.headlessuiFocusGuard !== "true" && (Ji(v, g) || (c.value ? Lt(D(i), fe(l.value, { [vt.Forwards]: () => qe.Next, [vt.Backwards]: () => qe.Previous }) | qe.WrapAround, { relativeTo: p.target }) : p.target instanceof HTMLElement && ze(p.target)));
  }
  return () => {
    let p = {}, v = { ref: i, onKeydown: f, onFocusout: m }, { features: g, initialFocus: d, containers: b, ...$ } = e;
    return V(Lr, [!!(g & 4) && V(Sr, { as: "button", type: "button", "data-headlessui-focus-guard": !0, onFocus: u, features: Nt.Focusable }), ee({ ourProps: v, theirProps: { ...t, ...$ }, slot: p, attrs: t, slots: r, name: "FocusTrap" }), !!(g & 4) && V(Sr, { as: "button", type: "button", "data-headlessui-focus-guard": !0, onFocus: u, features: Nt.Focusable })]);
  };
} }), { features: Ki }), He = [];
vu(() => {
  function e(t) {
    t.target instanceof HTMLElement && t.target !== document.body && He[0] !== t.target && (He.unshift(t.target), He = He.filter((r) => r != null && r.isConnected), He.splice(10));
  }
  window.addEventListener("click", e, { capture: !0 }), window.addEventListener("mousedown", e, { capture: !0 }), window.addEventListener("focus", e, { capture: !0 }), document.body.addEventListener("click", e, { capture: !0 }), document.body.addEventListener("mousedown", e, { capture: !0 }), document.body.addEventListener("focus", e, { capture: !0 });
});
function gu(e) {
  let t = y(He.slice());
  return ke([e], ([r], [n]) => {
    n === !0 && r === !1 ? Gi(() => {
      t.value.splice(0);
    }) : n === !1 && r === !0 && (t.value = He.slice());
  }, { flush: "post" }), () => {
    var r;
    return (r = t.value.find((n) => n != null && n.isConnected)) != null ? r : null;
  };
}
function yu({ ownerDocument: e }, t) {
  let r = gu(t);
  N(() => {
    le(() => {
      var n, i;
      t.value || ((n = e.value) == null ? void 0 : n.activeElement) === ((i = e.value) == null ? void 0 : i.body) && ze(r());
    }, { flush: "post" });
  }), me(() => {
    ze(r());
  });
}
function bu({ ownerDocument: e, container: t, initialFocus: r }, n) {
  let i = y(null), s = y(!1);
  return N(() => s.value = !0), me(() => s.value = !1), N(() => {
    ke([t, r, n], (o, a) => {
      if (o.every((u, c) => (a == null ? void 0 : a[c]) === u) || !n.value)
        return;
      let l = D(t);
      l && Gi(() => {
        var u, c;
        if (!s.value)
          return;
        let f = D(r), m = (u = e.value) == null ? void 0 : u.activeElement;
        if (f) {
          if (f === m) {
            i.value = m;
            return;
          }
        } else if (l.contains(m)) {
          i.value = m;
          return;
        }
        f ? ze(f) : Lt(l, qe.First | qe.NoScroll) === Hi.Error && console.warn("There are no focusable elements inside the <FocusTrap />"), i.value = (c = e.value) == null ? void 0 : c.activeElement;
      });
    }, { immediate: !0, flush: "post" });
  }), i;
}
function wu({ ownerDocument: e, container: t, containers: r, previousActiveElement: n }, i) {
  var s;
  zi((s = e.value) == null ? void 0 : s.defaultView, "focus", (o) => {
    if (!i.value)
      return;
    let a = Xi(r);
    D(t) instanceof HTMLElement && a.add(D(t));
    let l = n.value;
    if (!l)
      return;
    let u = o.target;
    u && u instanceof HTMLElement ? Ji(a, u) ? (n.value = u, ze(u)) : (o.preventDefault(), o.stopPropagation(), ze(l)) : ze(n.value);
  }, !0);
}
function Ji(e, t) {
  for (let r of e)
    if (r.contains(t))
      return !0;
  return !1;
}
let pr = /* @__PURE__ */ new Map(), ht = /* @__PURE__ */ new Map();
function kn(e, t = y(!0)) {
  le((r) => {
    var n;
    if (!t.value)
      return;
    let i = D(e);
    if (!i)
      return;
    r(function() {
      var o;
      if (!i)
        return;
      let a = (o = ht.get(i)) != null ? o : 1;
      if (a === 1 ? ht.delete(i) : ht.set(i, a - 1), a !== 1)
        return;
      let l = pr.get(i);
      l && (l["aria-hidden"] === null ? i.removeAttribute("aria-hidden") : i.setAttribute("aria-hidden", l["aria-hidden"]), i.inert = l.inert, pr.delete(i));
    });
    let s = (n = ht.get(i)) != null ? n : 0;
    ht.set(i, s + 1), s === 0 && (pr.set(i, { "aria-hidden": i.getAttribute("aria-hidden"), inert: i.inert }), i.setAttribute("aria-hidden", "true"), i.inert = !0);
  });
}
let Yi = Symbol("ForcePortalRootContext");
function Su() {
  return U(Yi, !1);
}
let $r = Z({ name: "ForcePortalRoot", props: { as: { type: [Object, String], default: "template" }, force: { type: Boolean, default: !1 } }, setup(e, { slots: t, attrs: r }) {
  return de(Yi, e.force), () => {
    let { force: n, ...i } = e;
    return ee({ theirProps: i, ourProps: {}, slot: {}, slots: t, attrs: r, name: "ForcePortalRoot" });
  };
} });
function $u(e) {
  let t = Tt(e);
  if (!t) {
    if (e === null)
      return null;
    throw new Error(`[Headless UI]: Cannot find ownerDocument for contextElement: ${e}`);
  }
  let r = t.getElementById("headlessui-portal-root");
  if (r)
    return r;
  let n = t.createElement("div");
  return n.setAttribute("id", "headlessui-portal-root"), t.body.appendChild(n);
}
let Qi = Z({ name: "Portal", props: { as: { type: [Object, String], default: "div" } }, setup(e, { slots: t, attrs: r }) {
  let n = y(null), i = x(() => Tt(n)), s = Su(), o = U(Zi, null), a = y(s === !0 || o == null ? $u(n.value) : o.resolveTarget());
  return le(() => {
    s || o != null && (a.value = o.resolveTarget());
  }), me(() => {
    var l, u;
    let c = (l = i.value) == null ? void 0 : l.getElementById("headlessui-portal-root");
    c && a.value === c && a.value.children.length <= 0 && ((u = a.value.parentElement) == null || u.removeChild(a.value));
  }), () => {
    if (a.value === null)
      return null;
    let l = { ref: n, "data-headlessui-portal": "" };
    return V(li, { to: a.value }, ee({ ourProps: l, theirProps: e, slot: {}, attrs: r, slots: t, name: "Portal" }));
  };
} }), Zi = Symbol("PortalGroupContext"), Ou = Z({ name: "PortalGroup", props: { as: { type: [Object, String], default: "template" }, target: { type: Object, default: null } }, setup(e, { attrs: t, slots: r }) {
  let n = ui({ resolveTarget() {
    return e.target;
  } });
  return de(Zi, n), () => {
    let { target: i, ...s } = e;
    return ee({ theirProps: s, ourProps: {}, slot: {}, attrs: t, slots: r, name: "PortalGroup" });
  };
} }), es = Symbol("StackContext");
var Or = ((e) => (e[e.Add = 0] = "Add", e[e.Remove = 1] = "Remove", e))(Or || {});
function Eu() {
  return U(es, () => {
  });
}
function Tu({ type: e, enabled: t, element: r, onUpdate: n }) {
  let i = Eu();
  function s(...o) {
    n == null || n(...o), i(...o);
  }
  N(() => {
    ke(t, (o, a) => {
      o ? s(0, e, r) : a === !0 && s(1, e, r);
    }, { immediate: !0, flush: "sync" });
  }), me(() => {
    t.value && s(1, e, r);
  }), de(es, s);
}
let ts = Symbol("DescriptionContext");
function xu() {
  let e = U(ts, null);
  if (e === null)
    throw new Error("Missing parent");
  return e;
}
function _u({ slot: e = y({}), name: t = "Description", props: r = {} } = {}) {
  let n = y([]);
  function i(s) {
    return n.value.push(s), () => {
      let o = n.value.indexOf(s);
      o !== -1 && n.value.splice(o, 1);
    };
  }
  return de(ts, { register: i, slot: e, name: t, props: r }), x(() => n.value.length > 0 ? n.value.join(" ") : void 0);
}
Z({ name: "Description", props: { as: { type: [Object, String], default: "p" }, id: { type: String, default: () => `headlessui-description-${Ze()}` } }, setup(e, { attrs: t, slots: r }) {
  let n = xu();
  return N(() => me(n.register(e.id))), () => {
    let { name: i = "Description", slot: s = y({}), props: o = {} } = n, { id: a, ...l } = e, u = { ...Object.entries(o).reduce((c, [f, m]) => Object.assign(c, { [f]: G(m) }), {}), id: a };
    return ee({ ourProps: u, theirProps: l, slot: s.value, attrs: t, slots: r, name: i });
  };
} });
function Au(e) {
  let t = ci(e.getSnapshot());
  return me(e.subscribe(() => {
    t.value = e.getSnapshot();
  })), t;
}
function Qt() {
  let e = [], t = { addEventListener(r, n, i, s) {
    return r.addEventListener(n, i, s), t.add(() => r.removeEventListener(n, i, s));
  }, requestAnimationFrame(...r) {
    let n = requestAnimationFrame(...r);
    t.add(() => cancelAnimationFrame(n));
  }, nextFrame(...r) {
    t.requestAnimationFrame(() => {
      t.requestAnimationFrame(...r);
    });
  }, setTimeout(...r) {
    let n = setTimeout(...r);
    t.add(() => clearTimeout(n));
  }, style(r, n, i) {
    let s = r.style.getPropertyValue(n);
    return Object.assign(r.style, { [n]: i }), this.add(() => {
      Object.assign(r.style, { [n]: s });
    });
  }, group(r) {
    let n = Qt();
    return r(n), this.add(() => n.dispose());
  }, add(r) {
    return e.push(r), () => {
      let n = e.indexOf(r);
      if (n >= 0)
        for (let i of e.splice(n, 1))
          i();
    };
  }, dispose() {
    for (let r of e.splice(0))
      r();
  } };
  return t;
}
function Iu(e, t) {
  let r = e(), n = /* @__PURE__ */ new Set();
  return { getSnapshot() {
    return r;
  }, subscribe(i) {
    return n.add(i), () => n.delete(i);
  }, dispatch(i, ...s) {
    let o = t[i].call(r, ...s);
    o && (r = o, n.forEach((a) => a()));
  } };
}
function Pu() {
  let e;
  return { before({ doc: t }) {
    var r;
    let n = t.documentElement;
    e = ((r = t.defaultView) != null ? r : window).innerWidth - n.clientWidth;
  }, after({ doc: t, d: r }) {
    let n = t.documentElement, i = n.clientWidth - n.offsetWidth, s = e - i;
    r.style(n, "paddingRight", `${s}px`);
  } };
}
function qu() {
  if (!pu())
    return {};
  let e;
  return { before() {
    e = window.pageYOffset;
  }, after({ doc: t, d: r, meta: n }) {
    function i(o) {
      return n.containers.flatMap((a) => a()).some((a) => a.contains(o));
    }
    r.style(t.body, "marginTop", `-${e}px`), window.scrollTo(0, 0);
    let s = null;
    r.addEventListener(t, "click", (o) => {
      if (o.target instanceof HTMLElement)
        try {
          let a = o.target.closest("a");
          if (!a)
            return;
          let { hash: l } = new URL(a.href), u = t.querySelector(l);
          u && !i(u) && (s = u);
        } catch {
        }
    }, !0), r.addEventListener(t, "touchmove", (o) => {
      o.target instanceof HTMLElement && !i(o.target) && o.preventDefault();
    }, { passive: !1 }), r.add(() => {
      window.scrollTo(0, window.pageYOffset + e), s && s.isConnected && (s.scrollIntoView({ block: "nearest" }), s = null);
    });
  } };
}
function Cu() {
  return { before({ doc: e, d: t }) {
    t.style(e.documentElement, "overflow", "hidden");
  } };
}
function Fu(e) {
  let t = {};
  for (let r of e)
    Object.assign(t, r(t));
  return t;
}
let We = Iu(() => /* @__PURE__ */ new Map(), { PUSH(e, t) {
  var r;
  let n = (r = this.get(e)) != null ? r : { doc: e, count: 0, d: Qt(), meta: /* @__PURE__ */ new Set() };
  return n.count++, n.meta.add(t), this.set(e, n), this;
}, POP(e, t) {
  let r = this.get(e);
  return r && (r.count--, r.meta.delete(t)), this;
}, SCROLL_PREVENT({ doc: e, d: t, meta: r }) {
  let n = { doc: e, d: t, meta: Fu(r) }, i = [qu(), Pu(), Cu()];
  i.forEach(({ before: s }) => s == null ? void 0 : s(n)), i.forEach(({ after: s }) => s == null ? void 0 : s(n));
}, SCROLL_ALLOW({ d: e }) {
  e.dispose();
}, TEARDOWN({ doc: e }) {
  this.delete(e);
} });
We.subscribe(() => {
  let e = We.getSnapshot(), t = /* @__PURE__ */ new Map();
  for (let [r] of e)
    t.set(r, r.documentElement.style.overflow);
  for (let r of e.values()) {
    let n = t.get(r.doc) === "hidden", i = r.count !== 0;
    (i && !n || !i && n) && We.dispatch(r.count > 0 ? "SCROLL_PREVENT" : "SCROLL_ALLOW", r), r.count === 0 && We.dispatch("TEARDOWN", r);
  }
});
function ku(e, t, r) {
  let n = Au(We), i = x(() => {
    let s = e.value ? n.value.get(e.value) : void 0;
    return s ? s.count > 0 : !1;
  });
  return ke([e, t], ([s, o], [a], l) => {
    if (!s || !o)
      return;
    We.dispatch("PUSH", s, r);
    let u = !1;
    l(() => {
      u || (We.dispatch("POP", a ?? s, r), u = !0);
    });
  }, { immediate: !0 }), i;
}
var Lu = ((e) => (e[e.Open = 0] = "Open", e[e.Closed = 1] = "Closed", e))(Lu || {});
let Er = Symbol("DialogContext");
function xt(e) {
  let t = U(Er, null);
  if (t === null) {
    let r = new Error(`<${e} /> is missing a parent <Dialog /> component.`);
    throw Error.captureStackTrace && Error.captureStackTrace(r, xt), r;
  }
  return t;
}
let qt = "DC8F892D-2EBD-447C-A4C8-A03058436FF4", tn = Z({ name: "Dialog", inheritAttrs: !1, props: { as: { type: [Object, String], default: "div" }, static: { type: Boolean, default: !1 }, unmount: { type: Boolean, default: !0 }, open: { type: [Boolean, String], default: qt }, initialFocus: { type: Object, default: null }, id: { type: String, default: () => `headlessui-dialog-${Ze()}` } }, emits: { close: (e) => !0 }, setup(e, { emit: t, attrs: r, slots: n, expose: i }) {
  var s;
  let o = y(!1);
  N(() => {
    o.value = !0;
  });
  let a = y(0), l = en(), u = x(() => e.open === qt && l !== null ? (l.value & X.Open) === X.Open : e.open), c = y(null), f = y(null), m = x(() => Tt(c));
  if (i({ el: c, $el: c }), !(e.open !== qt || l !== null))
    throw new Error("You forgot to provide an `open` prop to the `Dialog`.");
  if (typeof u.value != "boolean")
    throw new Error(`You provided an \`open\` prop to the \`Dialog\`, but the value is not a boolean. Received: ${u.value === qt ? void 0 : e.open}`);
  let p = x(() => o.value && u.value ? 0 : 1), v = x(() => p.value === 0), g = x(() => a.value > 1), d = U(Er, null) !== null, b = x(() => g.value ? "parent" : "leaf"), $ = x(() => l !== null ? (l.value & X.Closing) === X.Closing : !1), I = x(() => d || $.value ? !1 : v.value), S = x(() => {
    var E, T, A;
    return (A = Array.from((T = (E = m.value) == null ? void 0 : E.querySelectorAll("body > *")) != null ? T : []).find((C) => C.id === "headlessui-portal-root" ? !1 : C.contains(D(f)) && C instanceof HTMLElement)) != null ? A : null;
  });
  kn(S, I);
  let O = x(() => g.value ? !0 : v.value), w = x(() => {
    var E, T, A;
    return (A = Array.from((T = (E = m.value) == null ? void 0 : E.querySelectorAll("[data-headlessui-portal]")) != null ? T : []).find((C) => C.contains(D(f)) && C instanceof HTMLElement)) != null ? A : null;
  });
  kn(w, O), Tu({ type: "Dialog", enabled: x(() => p.value === 0), element: c, onUpdate: (E, T) => {
    if (T === "Dialog")
      return fe(E, { [Or.Add]: () => a.value += 1, [Or.Remove]: () => a.value -= 1 });
  } });
  let _ = _u({ name: "DialogDescription", slot: x(() => ({ open: u.value })) }), q = y(null), P = { titleId: q, panelRef: y(null), dialogState: p, setTitleId(E) {
    q.value !== E && (q.value = E);
  }, close() {
    t("close", !1);
  } };
  de(Er, P);
  function k() {
    var E, T, A;
    return [...Array.from((T = (E = m.value) == null ? void 0 : E.querySelectorAll("html > *, body > *, [data-headlessui-portal]")) != null ? T : []).filter((C) => !(C === document.body || C === document.head || !(C instanceof HTMLElement) || C.contains(D(f)) || P.panelRef.value && C.contains(P.panelRef.value))), (A = P.panelRef.value) != null ? A : c.value];
  }
  let B = x(() => !(!v.value || g.value));
  fu(() => k(), (E, T) => {
    P.close(), $e(() => T == null ? void 0 : T.focus());
  }, B);
  let H = x(() => !(g.value || p.value !== 0));
  zi((s = m.value) == null ? void 0 : s.defaultView, "keydown", (E) => {
    H.value && (E.defaultPrevented || E.key === Vi.Escape && (E.preventDefault(), E.stopPropagation(), P.close()));
  });
  let F = x(() => !($.value || p.value !== 0 || d));
  return ku(m, F, (E) => {
    var T;
    return { containers: [...(T = E.containers) != null ? T : [], k] };
  }), le((E) => {
    if (p.value !== 0)
      return;
    let T = D(c);
    if (!T)
      return;
    let A = new ResizeObserver((C) => {
      for (let ge of C) {
        let W = ge.target.getBoundingClientRect();
        W.x === 0 && W.y === 0 && W.width === 0 && W.height === 0 && P.close();
      }
    });
    A.observe(T), E(() => A.disconnect());
  }), () => {
    let { id: E, open: T, initialFocus: A, ...C } = e, ge = { ...r, ref: c, id: E, role: "dialog", "aria-modal": p.value === 0 ? !0 : void 0, "aria-labelledby": q.value, "aria-describedby": _.value }, W = { open: p.value === 0 };
    return V($r, { force: !0 }, () => [V(Qi, () => V(Ou, { target: c.value }, () => V($r, { force: !1 }, () => V(pt, { initialFocus: A, containers: k, features: v.value ? fe(b.value, { parent: pt.features.RestoreFocus, leaf: pt.features.All & ~pt.features.FocusLock }) : pt.features.None }, () => ee({ ourProps: ge, theirProps: C, slot: W, attrs: r, slots: n, visible: p.value === 0, features: Dt.RenderStrategy | Dt.Static, name: "Dialog" }))))), V(Sr, { features: Nt.Hidden, ref: f })]);
  };
} });
Z({ name: "DialogOverlay", props: { as: { type: [Object, String], default: "div" }, id: { type: String, default: () => `headlessui-dialog-overlay-${Ze()}` } }, setup(e, { attrs: t, slots: r }) {
  let n = xt("DialogOverlay");
  function i(s) {
    s.target === s.currentTarget && (s.preventDefault(), s.stopPropagation(), n.close());
  }
  return () => {
    let { id: s, ...o } = e;
    return ee({ ourProps: { id: s, "aria-hidden": !0, onClick: i }, theirProps: o, slot: { open: n.dialogState.value === 0 }, attrs: t, slots: r, name: "DialogOverlay" });
  };
} });
Z({ name: "DialogBackdrop", props: { as: { type: [Object, String], default: "div" }, id: { type: String, default: () => `headlessui-dialog-backdrop-${Ze()}` } }, inheritAttrs: !1, setup(e, { attrs: t, slots: r, expose: n }) {
  let i = xt("DialogBackdrop"), s = y(null);
  return n({ el: s, $el: s }), N(() => {
    if (i.panelRef.value === null)
      throw new Error("A <DialogBackdrop /> component is being used, but a <DialogPanel /> component is missing.");
  }), () => {
    let { id: o, ...a } = e, l = { id: o, ref: s, "aria-hidden": !0 };
    return V($r, { force: !0 }, () => V(Qi, () => ee({ ourProps: l, theirProps: { ...t, ...a }, slot: { open: i.dialogState.value === 0 }, attrs: t, slots: r, name: "DialogBackdrop" })));
  };
} });
let rn = Z({ name: "DialogPanel", props: { as: { type: [Object, String], default: "div" }, id: { type: String, default: () => `headlessui-dialog-panel-${Ze()}` } }, setup(e, { attrs: t, slots: r, expose: n }) {
  let i = xt("DialogPanel");
  n({ el: i.panelRef, $el: i.panelRef });
  function s(o) {
    o.stopPropagation();
  }
  return () => {
    let { id: o, ...a } = e, l = { id: o, ref: i.panelRef, onClick: s };
    return ee({ ourProps: l, theirProps: a, slot: { open: i.dialogState.value === 0 }, attrs: t, slots: r, name: "DialogPanel" });
  };
} });
Z({ name: "DialogTitle", props: { as: { type: [Object, String], default: "h2" }, id: { type: String, default: () => `headlessui-dialog-title-${Ze()}` } }, setup(e, { attrs: t, slots: r }) {
  let n = xt("DialogTitle");
  return N(() => {
    n.setTitleId(e.id), me(() => n.setTitleId(null));
  }), () => {
    let { id: i, ...s } = e;
    return ee({ ourProps: { id: i }, theirProps: s, slot: { open: n.dialogState.value === 0 }, attrs: t, slots: r, name: "DialogTitle" });
  };
} });
function ju(e) {
  let t = { called: !1 };
  return (...r) => {
    if (!t.called)
      return t.called = !0, e(...r);
  };
}
function hr(e, ...t) {
  e && t.length > 0 && e.classList.add(...t);
}
function Ct(e, ...t) {
  e && t.length > 0 && e.classList.remove(...t);
}
var Tr = ((e) => (e.Finished = "finished", e.Cancelled = "cancelled", e))(Tr || {});
function Ru(e, t) {
  let r = Qt();
  if (!e)
    return r.dispose;
  let { transitionDuration: n, transitionDelay: i } = getComputedStyle(e), [s, o] = [n, i].map((a) => {
    let [l = 0] = a.split(",").filter(Boolean).map((u) => u.includes("ms") ? parseFloat(u) : parseFloat(u) * 1e3).sort((u, c) => c - u);
    return l;
  });
  return s !== 0 ? r.setTimeout(() => t("finished"), s + o) : t("finished"), r.add(() => t("cancelled")), r.dispose;
}
function Ln(e, t, r, n, i, s) {
  let o = Qt(), a = s !== void 0 ? ju(s) : () => {
  };
  return Ct(e, ...i), hr(e, ...t, ...r), o.nextFrame(() => {
    Ct(e, ...r), hr(e, ...n), o.add(Ru(e, (l) => (Ct(e, ...n, ...t), hr(e, ...i), a(l))));
  }), o.add(() => Ct(e, ...t, ...r, ...n, ...i)), o.add(() => a("cancelled")), o.dispose;
}
function Ve(e = "") {
  return e.split(" ").filter((t) => t.trim().length > 1);
}
let nn = Symbol("TransitionContext");
var Bu = ((e) => (e.Visible = "visible", e.Hidden = "hidden", e))(Bu || {});
function Mu() {
  return U(nn, null) !== null;
}
function Du() {
  let e = U(nn, null);
  if (e === null)
    throw new Error("A <TransitionChild /> is used but it is missing a parent <TransitionRoot />.");
  return e;
}
function Nu() {
  let e = U(sn, null);
  if (e === null)
    throw new Error("A <TransitionChild /> is used but it is missing a parent <TransitionRoot />.");
  return e;
}
let sn = Symbol("NestingContext");
function Zt(e) {
  return "children" in e ? Zt(e.children) : e.value.filter(({ state: t }) => t === "visible").length > 0;
}
function rs(e) {
  let t = y([]), r = y(!1);
  N(() => r.value = !0), me(() => r.value = !1);
  function n(s, o = Ce.Hidden) {
    let a = t.value.findIndex(({ id: l }) => l === s);
    a !== -1 && (fe(o, { [Ce.Unmount]() {
      t.value.splice(a, 1);
    }, [Ce.Hidden]() {
      t.value[a].state = "hidden";
    } }), !Zt(t) && r.value && (e == null || e()));
  }
  function i(s) {
    let o = t.value.find(({ id: a }) => a === s);
    return o ? o.state !== "visible" && (o.state = "visible") : t.value.push({ id: s, state: "visible" }), () => n(s, Ce.Unmount);
  }
  return { children: t, register: i, unregister: n };
}
let ns = Dt.RenderStrategy, lt = Z({ props: { as: { type: [Object, String], default: "div" }, show: { type: [Boolean], default: null }, unmount: { type: [Boolean], default: !0 }, appear: { type: [Boolean], default: !1 }, enter: { type: [String], default: "" }, enterFrom: { type: [String], default: "" }, enterTo: { type: [String], default: "" }, entered: { type: [String], default: "" }, leave: { type: [String], default: "" }, leaveFrom: { type: [String], default: "" }, leaveTo: { type: [String], default: "" } }, emits: { beforeEnter: () => !0, afterEnter: () => !0, beforeLeave: () => !0, afterLeave: () => !0 }, setup(e, { emit: t, attrs: r, slots: n, expose: i }) {
  let s = y(0);
  function o() {
    s.value |= X.Opening, t("beforeEnter");
  }
  function a() {
    s.value &= ~X.Opening, t("afterEnter");
  }
  function l() {
    s.value |= X.Closing, t("beforeLeave");
  }
  function u() {
    s.value &= ~X.Closing, t("afterLeave");
  }
  if (!Mu() && eu())
    return () => V(ut, { ...e, onBeforeEnter: o, onAfterEnter: a, onBeforeLeave: l, onAfterLeave: u }, n);
  let c = y(null), f = x(() => e.unmount ? Ce.Unmount : Ce.Hidden);
  i({ el: c, $el: c });
  let { show: m, appear: p } = Du(), { register: v, unregister: g } = Nu(), d = y(m.value ? "visible" : "hidden"), b = { value: !0 }, $ = Ze(), I = { value: !1 }, S = rs(() => {
    !I.value && d.value !== "hidden" && (d.value = "hidden", g($), u());
  });
  N(() => {
    let F = v($);
    me(F);
  }), le(() => {
    if (f.value === Ce.Hidden && $) {
      if (m.value && d.value !== "visible") {
        d.value = "visible";
        return;
      }
      fe(d.value, { hidden: () => g($), visible: () => v($) });
    }
  });
  let O = Ve(e.enter), w = Ve(e.enterFrom), _ = Ve(e.enterTo), q = Ve(e.entered), P = Ve(e.leave), k = Ve(e.leaveFrom), B = Ve(e.leaveTo);
  N(() => {
    le(() => {
      if (d.value === "visible") {
        let F = D(c);
        if (F instanceof Comment && F.data === "")
          throw new Error("Did you forget to passthrough the `ref` to the actual DOM node?");
      }
    });
  });
  function H(F) {
    let E = b.value && !p.value, T = D(c);
    !T || !(T instanceof HTMLElement) || E || (I.value = !0, m.value && o(), m.value || l(), F(m.value ? Ln(T, O, w, _, q, (A) => {
      I.value = !1, A === Tr.Finished && a();
    }) : Ln(T, P, k, B, q, (A) => {
      I.value = !1, A === Tr.Finished && (Zt(S) || (d.value = "hidden", g($), u()));
    })));
  }
  return N(() => {
    ke([m], (F, E, T) => {
      H(T), b.value = !1;
    }, { immediate: !0 });
  }), de(sn, S), tu(x(() => fe(d.value, { visible: X.Open, hidden: X.Closed }) | s.value)), () => {
    let { appear: F, show: E, enter: T, enterFrom: A, enterTo: C, entered: ge, leave: W, leaveFrom: ct, leaveTo: At, ...Ae } = e, et = { ref: c }, Ie = { ...Ae, ...p.value && m.value && Et.isServer ? { class: ks([r.class, Ae.class, ...O, ...w]) } : {} };
    return ee({ theirProps: Ie, ourProps: et, slot: {}, slots: n, attrs: r, features: ns, visible: d.value === "visible", name: "TransitionChild" });
  };
} }), Vu = lt, ut = Z({ inheritAttrs: !1, props: { as: { type: [Object, String], default: "div" }, show: { type: [Boolean], default: null }, unmount: { type: [Boolean], default: !0 }, appear: { type: [Boolean], default: !1 }, enter: { type: [String], default: "" }, enterFrom: { type: [String], default: "" }, enterTo: { type: [String], default: "" }, entered: { type: [String], default: "" }, leave: { type: [String], default: "" }, leaveFrom: { type: [String], default: "" }, leaveTo: { type: [String], default: "" } }, emits: { beforeEnter: () => !0, afterEnter: () => !0, beforeLeave: () => !0, afterLeave: () => !0 }, setup(e, { emit: t, attrs: r, slots: n }) {
  let i = en(), s = x(() => e.show === null && i !== null ? (i.value & X.Open) === X.Open : e.show);
  le(() => {
    if (![!0, !1].includes(s.value))
      throw new Error('A <Transition /> is used but it is missing a `:show="true | false"` prop.');
  });
  let o = y(s.value ? "visible" : "hidden"), a = rs(() => {
    o.value = "hidden";
  }), l = y(!0), u = { show: s, appear: x(() => e.appear || !l.value) };
  return N(() => {
    le(() => {
      l.value = !1, s.value ? o.value = "visible" : Zt(a) || (o.value = "hidden");
    });
  }), de(sn, a), de(nn, u), () => {
    let c = Ni(e, ["show", "appear", "unmount", "onBeforeEnter", "onBeforeLeave", "onAfterEnter", "onAfterLeave"]), f = { unmount: e.unmount };
    return ee({ ourProps: { ...f, as: "template" }, theirProps: {}, slot: {}, slots: { ...n, default: () => [V(Vu, { onBeforeEnter: () => t("beforeEnter"), onAfterEnter: () => t("afterEnter"), onBeforeLeave: () => t("beforeLeave"), onAfterLeave: () => t("afterLeave"), ...r, ...f, ...c }, n.default)] }, attrs: {}, features: ns, visible: o.value === "visible", name: "Transition" });
  };
} });
const Uu = {
  props: {
    defaultTitle: {
      type: String,
      required: !1,
      default: ""
    },
    defaultText: {
      type: String,
      required: !1,
      default: ""
    },
    defaultPasswordText: {
      type: String,
      required: !1,
      default: ""
    },
    defaultConfirmButton: {
      type: String,
      required: !1,
      default: ""
    },
    defaultCancelButton: {
      type: String,
      required: !1,
      default: ""
    },
    confirmPasswordRoute: {
      type: String,
      required: !1,
      default: ""
    },
    confirmedPasswordStatusRoute: {
      type: String,
      required: !1,
      default: ""
    }
  },
  data() {
    return {
      isOpen: !1,
      password: "",
      passwordError: "",
      submitting: !1
    };
  },
  computed: {
    hasConfirmModal: () => !!h.confirmModal.value,
    title: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.title ? h.confirmModal.value.title : this.defaultTitle;
    },
    text: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.text ? h.confirmModal.value.text : this.confirmPassword ? this.defaultPasswordText : this.defaultText;
    },
    confirmButton: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.confirmButton ? h.confirmModal.value.confirmButton : this.defaultConfirmButton;
    },
    cancelButton: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.cancelButton ? h.confirmModal.value.cancelButton : this.defaultCancelButton;
    },
    confirmPassword: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.confirmPassword ? h.confirmModal.value.confirmPassword : !1;
    },
    confirmPasswordOnce: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.confirmPasswordOnce ? h.confirmModal.value.confirmPasswordOnce : !1;
    },
    confirmDanger: function() {
      var e;
      return (e = h.confirmModal.value) != null && e.confirmDanger ? h.confirmModal.value.confirmDanger : !1;
    }
  },
  watch: {
    hasConfirmModal(e) {
      e && (this.setIsOpen(!0), this.resetPassword());
    }
  },
  methods: {
    cancel() {
      h.confirmModal.value.rejectPromise(), this.setIsOpen(!1), this.resetPassword();
    },
    resetPassword() {
      this.password = "", this.passwordError = "";
    },
    confirm() {
      if (!this.confirmPassword)
        return this.handleSuccess(null);
      this.submitting = !0;
      let e = this.password;
      this.passwordError = "", ne.post(this.confirmPasswordRoute, { password: e }, { headers: {
        Accept: "application/json",
        "X-Requested-With": "XMLHttpRequest"
      } }).then(() => {
        this.handleSuccess(e);
      }).catch((t) => {
        t.response.status === 422 ? this.passwordError = t.response.data.errors.password[0] : this.passwordError = "An error occurred. Please try again.";
      }).finally(() => {
        this.submitting = !1;
      });
    },
    handleSuccess(e) {
      h.confirmModal.value.resolvePromise(e), this.setIsOpen(!1), this.resetPassword();
    },
    async setIsOpen(e) {
      if (e && this.confirmPassword && this.confirmPasswordOnce)
        try {
          if ((await ne.get(this.confirmedPasswordStatusRoute)).status === 200) {
            this.handleSuccess(null), h.clearConfirmModal();
            return;
          }
        } catch {
        }
      this.isOpen = e;
    },
    emitClose() {
      this.resetPassword(), h.clearConfirmModal();
    },
    setPassword(e) {
      this.password = e;
    }
  },
  render() {
    return this.$slots.default({
      title: this.title,
      text: this.text,
      confirmButton: this.confirmButton,
      cancelButton: this.cancelButton,
      confirmPassword: this.confirmPassword,
      confirmDanger: this.confirmDanger,
      isOpen: this.isOpen,
      setIsOpen: this.setIsOpen,
      cancel: this.cancel,
      confirm: this.confirm,
      emitClose: this.emitClose,
      setPassword: this.setPassword,
      passwordError: this.passwordError,
      submitting: this.submitting,
      // These HeadlessUI exports will be removed in v1.0
      Dialog: tn,
      DialogPanel: rn,
      TransitionRoot: ut,
      TransitionChild: lt
    });
  }
};
function is(e, t) {
  t = Zr(t, e);
  for (var r = 0, n = t.length; e != null && r < n; )
    e = e[Ot(t[r++])];
  return r && r == n ? e : void 0;
}
function be(e, t, r) {
  var n = e == null ? void 0 : is(e, t);
  return n === void 0 ? r : n;
}
var Hu = function() {
  try {
    var e = Qe(Object, "defineProperty");
    return e({}, "", {}), e;
  } catch {
  }
}();
const jn = Hu;
function ss(e, t, r) {
  t == "__proto__" && jn ? jn(e, t, {
    configurable: !0,
    enumerable: !0,
    value: r,
    writable: !0
  }) : e[t] = r;
}
var Wu = Object.prototype, zu = Wu.hasOwnProperty;
function Gu(e, t, r) {
  var n = e[t];
  (!(zu.call(e, t) && Jr(n, r)) || r === void 0 && !(t in e)) && ss(e, t, r);
}
function Xu(e, t, r, n) {
  if (!Y(e))
    return e;
  t = Zr(t, e);
  for (var i = -1, s = t.length, o = s - 1, a = e; a != null && ++i < s; ) {
    var l = Ot(t[i]), u = r;
    if (l === "__proto__" || l === "constructor" || l === "prototype")
      return e;
    if (i != o) {
      var c = a[l];
      u = n ? n(c, l, a) : void 0, u === void 0 && (u = Y(c) ? c : Rr(t[i + 1]) ? [] : {});
    }
    Gu(a, l, u), a = a[l];
  }
  return e;
}
function St(e, t, r) {
  return e == null ? e : Xu(e, t, r);
}
const Ku = {
  props: {
    default: {
      type: Object,
      default: () => ({}),
      required: !1
    },
    remember: {
      type: [Boolean, String],
      default: !1,
      required: !1
    },
    localStorage: {
      type: Boolean,
      default: !1,
      required: !1
    }
  },
  data() {
    return {
      values: Object.assign({}, { ...this.default })
    };
  },
  beforeMount() {
    if (this.remember) {
      let e = h.restore(this.remember, this.localStorage);
      e || (e = {}), this.values = Object.assign({}, { ...this.default, ...e });
    }
  },
  updated() {
    this.remember && h.remember(this.remember, { ...this.values }, this.localStorage);
  },
  render() {
    const e = this;
    return this.$slots.default ? this.$slots.default(
      new Proxy(this.values, {
        ownKeys() {
          return Object.keys(e.values);
        },
        get(t, r) {
          return be(e.values, r);
        },
        set(t, r, n) {
          return St(e.values, r, n), !0;
        }
      })
    ) : null;
  }
}, Ju = {
  props: {
    parsed: {
      type: Object,
      required: !0
    },
    raw: {
      type: Object,
      required: !0
    },
    remember: {
      type: Array,
      required: !0
    },
    localStorage: {
      type: Array,
      required: !0
    }
  },
  data() {
    return {
      stores: Object.assign({}, { ...this.parsed, ...this.raw })
    };
  },
  beforeMount() {
    this.remember.forEach((e) => {
      let t = h.restore(e, this.localStorage.includes(e));
      this.stores[e] = { ...this.stores[e], ...t };
    });
  },
  updated() {
    this.remember.forEach((e) => {
      h.remember(e, { ...this.stores[e] }, this.localStorage.includes(e));
    });
  },
  render() {
    const e = this;
    return this.$slots.default ? this.$slots.default(
      new Proxy(this.stores, {
        ownKeys() {
          return Object.keys(e.stores);
        },
        get(t, r) {
          return be(e.stores, r);
        },
        set(t, r, n) {
          return St(e.stores, r, n), !0;
        }
      })
    ) : null;
  }
};
var Yu = function() {
  return ve.Date.now();
};
const mr = Yu;
var Qu = /\s/;
function Zu(e) {
  for (var t = e.length; t-- && Qu.test(e.charAt(t)); )
    ;
  return t;
}
var ec = /^\s+/;
function tc(e) {
  return e && e.slice(0, Zu(e) + 1).replace(ec, "");
}
var Rn = 0 / 0, rc = /^[-+]0x[0-9a-f]+$/i, nc = /^0b[01]+$/i, ic = /^0o[0-7]+$/i, sc = parseInt;
function xr(e) {
  if (typeof e == "number")
    return e;
  if (Xt(e))
    return Rn;
  if (Y(e)) {
    var t = typeof e.valueOf == "function" ? e.valueOf() : e;
    e = Y(t) ? t + "" : t;
  }
  if (typeof e != "string")
    return e === 0 ? e : +e;
  e = tc(e);
  var r = nc.test(e);
  return r || ic.test(e) ? sc(e.slice(2), r ? 2 : 8) : rc.test(e) ? Rn : +e;
}
var ac = "Expected a function", oc = Math.max, lc = Math.min;
function er(e, t, r) {
  var n, i, s, o, a, l, u = 0, c = !1, f = !1, m = !0;
  if (typeof e != "function")
    throw new TypeError(ac);
  t = xr(t) || 0, Y(r) && (c = !!r.leading, f = "maxWait" in r, s = f ? oc(xr(r.maxWait) || 0, t) : s, m = "trailing" in r ? !!r.trailing : m);
  function p(w) {
    var _ = n, q = i;
    return n = i = void 0, u = w, o = e.apply(q, _), o;
  }
  function v(w) {
    return u = w, a = setTimeout(b, t), c ? p(w) : o;
  }
  function g(w) {
    var _ = w - l, q = w - u, P = t - _;
    return f ? lc(P, s - q) : P;
  }
  function d(w) {
    var _ = w - l, q = w - u;
    return l === void 0 || _ >= t || _ < 0 || f && q >= s;
  }
  function b() {
    var w = mr();
    if (d(w))
      return $(w);
    a = setTimeout(b, g(w));
  }
  function $(w) {
    return a = void 0, m && n ? p(w) : (n = i = void 0, o);
  }
  function I() {
    a !== void 0 && clearTimeout(a), u = 0, n = l = i = a = void 0;
  }
  function S() {
    return a === void 0 ? o : $(mr());
  }
  function O() {
    var w = mr(), _ = d(w);
    if (n = arguments, i = this, l = w, _) {
      if (a === void 0)
        return v(l);
      if (f)
        return clearTimeout(a), a = setTimeout(b, t), p(l);
    }
    return a === void 0 && (a = setTimeout(b, t)), o;
  }
  return O.cancel = I, O.flush = S, O;
}
const uc = {
  name: "SpladeDefer",
  props: {
    url: {
      type: String,
      required: !0
    },
    method: {
      type: String,
      default: "GET"
    },
    acceptHeader: {
      type: String,
      default: "application/json"
    },
    headers: {
      type: Object,
      default: () => ({})
    },
    poll: {
      type: Number,
      default: null
    },
    default: {
      type: Object,
      default: () => ({})
    },
    request: {
      type: Object,
      default: () => ({})
    },
    manual: Boolean,
    watchDebounce: {
      type: Number,
      default: 0
    },
    watchValue: {
      default: null
    }
  },
  emits: ["success", "error"],
  data() {
    return {
      response: { ...this.default },
      processing: !1
    };
  },
  created() {
    this.timer = null, this.paused = !1, this.started = !1, this.generation = 0, this.later = er(
      () => this.performRequest(),
      this.watchDebounce
    );
  },
  mounted() {
    this.manual || this.$nextTick(this.performRequest);
  },
  deactivated() {
    this.pause();
  },
  activated() {
    this.paused && (this.paused = !1, this.started && this.schedulePoll());
  },
  beforeUnmount() {
    this.pause();
  },
  watch: {
    poll(e) {
      this.clearPoll(), !(this.paused || !(e > 0)) && (this.manual ? this.started && this.schedulePoll() : this.performRequest());
    },
    watchValue: {
      deep: !0,
      handler() {
        this.paused || (this.processing = !0, this.watchDebounce ? this.later() : this.performRequest());
      }
    }
  },
  methods: {
    clearPoll() {
      clearTimeout(this.timer), this.timer = null;
    },
    pause() {
      this.paused = !0, this.generation++, this.clearPoll(), this.later.cancel(), this.processing = !1;
    },
    schedulePoll() {
      this.clearPoll(), !(this.paused || !(this.poll > 0)) && (this.timer = setTimeout(() => {
        if (this.timer = null, !this.paused) {
          if (typeof document < "u" && document.hidden) {
            this.schedulePoll();
            return;
          }
          this.performRequest();
        }
      }, this.poll));
    },
    performRequest() {
      if (this.paused)
        return;
      this.started = !0, this.processing = !0;
      const e = this.generation, t = this.acceptHeader ? { Accept: this.acceptHeader } : {}, r = {
        url: this.url,
        method: this.method,
        headers: { ...t, ...this.headers }
      };
      Object.keys(this.request).length && (r.data = this.request), ne(r).then(({ data: n }) => {
        e === this.generation && (this.response = n, this.processing = !1, this.$emit("success", n));
      }).catch(() => {
        e === this.generation && (this.processing = !1, this.$emit("error"));
      }), this.schedulePoll();
    }
  },
  render() {
    var e, t;
    return (t = (e = this.$slots).default) == null ? void 0 : t.call(e, {
      processing: this.processing,
      response: this.response,
      reload: this.performRequest
    });
  }
}, cc = {
  data() {
    return {
      isActivated: !0
    };
  },
  deactivated() {
    this.isActivated = !1;
  },
  activated() {
    this.isActivated = !0;
  },
  render() {
    return this.$slots.default({
      Dialog: tn,
      DialogPanel: rn,
      isActivated: this.isActivated
    });
  }
}, as = {
  __name: "OnClickOutside",
  props: {
    do: {
      type: Function,
      required: !0
    },
    opened: {
      type: Boolean,
      required: !0
    },
    closeOnEscape: {
      type: Boolean,
      required: !1,
      default: !0
    },
    ignoreInnerTargets: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  setup(e) {
    const t = e, r = y(null), n = y(null), i = y(null);
    return N(() => {
      r.value = (s) => {
        n.value.children[0].contains(s.target) || t.ignoreInnerTargets && n.value.contains(s.target) || t.do();
      }, document.addEventListener("click", r.value), document.addEventListener("touchstart", r.value), t.closeOnEscape && (i.value = (s) => {
        t.opened && s.key === "Escape" && t.do();
      }, document.addEventListener("keydown", i.value));
    }), Ls(() => {
      document.removeEventListener("click", r.value), document.removeEventListener("touchstart", r.value), t.closeOnEscape && document.removeEventListener("keydown", i.value);
    }), (s, o) => (R(), ce("div", {
      ref_key: "root",
      ref: n
    }, [
      J(s.$slots, "default")
    ], 512));
  }
};
function Q(e) {
  if (e == null)
    return window;
  if (e.toString() !== "[object Window]") {
    var t = e.ownerDocument;
    return t && t.defaultView || window;
  }
  return e;
}
function Ke(e) {
  var t = Q(e).Element;
  return e instanceof t || e instanceof Element;
}
function re(e) {
  var t = Q(e).HTMLElement;
  return e instanceof t || e instanceof HTMLElement;
}
function an(e) {
  if (typeof ShadowRoot > "u")
    return !1;
  var t = Q(e).ShadowRoot;
  return e instanceof t || e instanceof ShadowRoot;
}
var Ge = Math.max, Vt = Math.min, it = Math.round;
function _r() {
  var e = navigator.userAgentData;
  return e != null && e.brands && Array.isArray(e.brands) ? e.brands.map(function(t) {
    return t.brand + "/" + t.version;
  }).join(" ") : navigator.userAgent;
}
function os() {
  return !/^((?!chrome|android).)*safari/i.test(_r());
}
function st(e, t, r) {
  t === void 0 && (t = !1), r === void 0 && (r = !1);
  var n = e.getBoundingClientRect(), i = 1, s = 1;
  t && re(e) && (i = e.offsetWidth > 0 && it(n.width) / e.offsetWidth || 1, s = e.offsetHeight > 0 && it(n.height) / e.offsetHeight || 1);
  var o = Ke(e) ? Q(e) : window, a = o.visualViewport, l = !os() && r, u = (n.left + (l && a ? a.offsetLeft : 0)) / i, c = (n.top + (l && a ? a.offsetTop : 0)) / s, f = n.width / i, m = n.height / s;
  return {
    width: f,
    height: m,
    top: c,
    right: u + f,
    bottom: c + m,
    left: u,
    x: u,
    y: c
  };
}
function on(e) {
  var t = Q(e), r = t.pageXOffset, n = t.pageYOffset;
  return {
    scrollLeft: r,
    scrollTop: n
  };
}
function dc(e) {
  return {
    scrollLeft: e.scrollLeft,
    scrollTop: e.scrollTop
  };
}
function fc(e) {
  return e === Q(e) || !re(e) ? on(e) : dc(e);
}
function pe(e) {
  return e ? (e.nodeName || "").toLowerCase() : null;
}
function Me(e) {
  return ((Ke(e) ? e.ownerDocument : (
    // $FlowFixMe[prop-missing]
    e.document
  )) || window.document).documentElement;
}
function ln(e) {
  return st(Me(e)).left + on(e).scrollLeft;
}
function Ee(e) {
  return Q(e).getComputedStyle(e);
}
function un(e) {
  var t = Ee(e), r = t.overflow, n = t.overflowX, i = t.overflowY;
  return /auto|scroll|overlay|hidden/.test(r + i + n);
}
function pc(e) {
  var t = e.getBoundingClientRect(), r = it(t.width) / e.offsetWidth || 1, n = it(t.height) / e.offsetHeight || 1;
  return r !== 1 || n !== 1;
}
function hc(e, t, r) {
  r === void 0 && (r = !1);
  var n = re(t), i = re(t) && pc(t), s = Me(t), o = st(e, i, r), a = {
    scrollLeft: 0,
    scrollTop: 0
  }, l = {
    x: 0,
    y: 0
  };
  return (n || !n && !r) && ((pe(t) !== "body" || // https://github.com/popperjs/popper-core/issues/1078
  un(s)) && (a = fc(t)), re(t) ? (l = st(t, !0), l.x += t.clientLeft, l.y += t.clientTop) : s && (l.x = ln(s))), {
    x: o.left + a.scrollLeft - l.x,
    y: o.top + a.scrollTop - l.y,
    width: o.width,
    height: o.height
  };
}
function ls(e) {
  var t = st(e), r = e.offsetWidth, n = e.offsetHeight;
  return Math.abs(t.width - r) <= 1 && (r = t.width), Math.abs(t.height - n) <= 1 && (n = t.height), {
    x: e.offsetLeft,
    y: e.offsetTop,
    width: r,
    height: n
  };
}
function tr(e) {
  return pe(e) === "html" ? e : (
    // this is a quicker (but less type safe) way to save quite some bytes from the bundle
    // $FlowFixMe[incompatible-return]
    // $FlowFixMe[prop-missing]
    e.assignedSlot || // step into the shadow DOM of the parent of a slotted node
    e.parentNode || // DOM Element detected
    (an(e) ? e.host : null) || // ShadowRoot detected
    // $FlowFixMe[incompatible-call]: HTMLElement is a Node
    Me(e)
  );
}
function us(e) {
  return ["html", "body", "#document"].indexOf(pe(e)) >= 0 ? e.ownerDocument.body : re(e) && un(e) ? e : us(tr(e));
}
function yt(e, t) {
  var r;
  t === void 0 && (t = []);
  var n = us(e), i = n === ((r = e.ownerDocument) == null ? void 0 : r.body), s = Q(n), o = i ? [s].concat(s.visualViewport || [], un(n) ? n : []) : n, a = t.concat(o);
  return i ? a : (
    // $FlowFixMe[incompatible-call]: isBody tells us target will be an HTMLElement here
    a.concat(yt(tr(o)))
  );
}
function mc(e) {
  return ["table", "td", "th"].indexOf(pe(e)) >= 0;
}
function Bn(e) {
  return !re(e) || // https://github.com/popperjs/popper-core/issues/837
  Ee(e).position === "fixed" ? null : e.offsetParent;
}
function vc(e) {
  var t = /firefox/i.test(_r()), r = /Trident/i.test(_r());
  if (r && re(e)) {
    var n = Ee(e);
    if (n.position === "fixed")
      return null;
  }
  var i = tr(e);
  for (an(i) && (i = i.host); re(i) && ["html", "body"].indexOf(pe(i)) < 0; ) {
    var s = Ee(i);
    if (s.transform !== "none" || s.perspective !== "none" || s.contain === "paint" || ["transform", "perspective"].indexOf(s.willChange) !== -1 || t && s.willChange === "filter" || t && s.filter && s.filter !== "none")
      return i;
    i = i.parentNode;
  }
  return null;
}
function rr(e) {
  for (var t = Q(e), r = Bn(e); r && mc(r) && Ee(r).position === "static"; )
    r = Bn(r);
  return r && (pe(r) === "html" || pe(r) === "body" && Ee(r).position === "static") ? t : r || vc(e) || t;
}
var oe = "top", he = "bottom", Re = "right", we = "left", cn = "auto", nr = [oe, he, Re, we], at = "start", $t = "end", gc = "clippingParents", cs = "viewport", mt = "popper", yc = "reference", Mn = /* @__PURE__ */ nr.reduce(function(e, t) {
  return e.concat([t + "-" + at, t + "-" + $t]);
}, []), bc = /* @__PURE__ */ [].concat(nr, [cn]).reduce(function(e, t) {
  return e.concat([t, t + "-" + at, t + "-" + $t]);
}, []), wc = "beforeRead", Sc = "read", $c = "afterRead", Oc = "beforeMain", Ec = "main", Tc = "afterMain", xc = "beforeWrite", _c = "write", Ac = "afterWrite", Ic = [wc, Sc, $c, Oc, Ec, Tc, xc, _c, Ac];
function Pc(e) {
  var t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), n = [];
  e.forEach(function(s) {
    t.set(s.name, s);
  });
  function i(s) {
    r.add(s.name);
    var o = [].concat(s.requires || [], s.requiresIfExists || []);
    o.forEach(function(a) {
      if (!r.has(a)) {
        var l = t.get(a);
        l && i(l);
      }
    }), n.push(s);
  }
  return e.forEach(function(s) {
    r.has(s.name) || i(s);
  }), n;
}
function qc(e) {
  var t = Pc(e);
  return Ic.reduce(function(r, n) {
    return r.concat(t.filter(function(i) {
      return i.phase === n;
    }));
  }, []);
}
function Cc(e) {
  var t;
  return function() {
    return t || (t = new Promise(function(r) {
      Promise.resolve().then(function() {
        t = void 0, r(e());
      });
    })), t;
  };
}
function Fc(e) {
  var t = e.reduce(function(r, n) {
    var i = r[n.name];
    return r[n.name] = i ? Object.assign({}, i, n, {
      options: Object.assign({}, i.options, n.options),
      data: Object.assign({}, i.data, n.data)
    }) : n, r;
  }, {});
  return Object.keys(t).map(function(r) {
    return t[r];
  });
}
function kc(e, t) {
  var r = Q(e), n = Me(e), i = r.visualViewport, s = n.clientWidth, o = n.clientHeight, a = 0, l = 0;
  if (i) {
    s = i.width, o = i.height;
    var u = os();
    (u || !u && t === "fixed") && (a = i.offsetLeft, l = i.offsetTop);
  }
  return {
    width: s,
    height: o,
    x: a + ln(e),
    y: l
  };
}
function Lc(e) {
  var t, r = Me(e), n = on(e), i = (t = e.ownerDocument) == null ? void 0 : t.body, s = Ge(r.scrollWidth, r.clientWidth, i ? i.scrollWidth : 0, i ? i.clientWidth : 0), o = Ge(r.scrollHeight, r.clientHeight, i ? i.scrollHeight : 0, i ? i.clientHeight : 0), a = -n.scrollLeft + ln(e), l = -n.scrollTop;
  return Ee(i || r).direction === "rtl" && (a += Ge(r.clientWidth, i ? i.clientWidth : 0) - s), {
    width: s,
    height: o,
    x: a,
    y: l
  };
}
function jc(e, t) {
  var r = t.getRootNode && t.getRootNode();
  if (e.contains(t))
    return !0;
  if (r && an(r)) {
    var n = t;
    do {
      if (n && e.isSameNode(n))
        return !0;
      n = n.parentNode || n.host;
    } while (n);
  }
  return !1;
}
function Ar(e) {
  return Object.assign({}, e, {
    left: e.x,
    top: e.y,
    right: e.x + e.width,
    bottom: e.y + e.height
  });
}
function Rc(e, t) {
  var r = st(e, !1, t === "fixed");
  return r.top = r.top + e.clientTop, r.left = r.left + e.clientLeft, r.bottom = r.top + e.clientHeight, r.right = r.left + e.clientWidth, r.width = e.clientWidth, r.height = e.clientHeight, r.x = r.left, r.y = r.top, r;
}
function Dn(e, t, r) {
  return t === cs ? Ar(kc(e, r)) : Ke(t) ? Rc(t, r) : Ar(Lc(Me(e)));
}
function Bc(e) {
  var t = yt(tr(e)), r = ["absolute", "fixed"].indexOf(Ee(e).position) >= 0, n = r && re(e) ? rr(e) : e;
  return Ke(n) ? t.filter(function(i) {
    return Ke(i) && jc(i, n) && pe(i) !== "body";
  }) : [];
}
function Mc(e, t, r, n) {
  var i = t === "clippingParents" ? Bc(e) : [].concat(t), s = [].concat(i, [r]), o = s[0], a = s.reduce(function(l, u) {
    var c = Dn(e, u, n);
    return l.top = Ge(c.top, l.top), l.right = Vt(c.right, l.right), l.bottom = Vt(c.bottom, l.bottom), l.left = Ge(c.left, l.left), l;
  }, Dn(e, o, n));
  return a.width = a.right - a.left, a.height = a.bottom - a.top, a.x = a.left, a.y = a.top, a;
}
function Fe(e) {
  return e.split("-")[0];
}
function ot(e) {
  return e.split("-")[1];
}
function ds(e) {
  return ["top", "bottom"].indexOf(e) >= 0 ? "x" : "y";
}
function fs(e) {
  var t = e.reference, r = e.element, n = e.placement, i = n ? Fe(n) : null, s = n ? ot(n) : null, o = t.x + t.width / 2 - r.width / 2, a = t.y + t.height / 2 - r.height / 2, l;
  switch (i) {
    case oe:
      l = {
        x: o,
        y: t.y - r.height
      };
      break;
    case he:
      l = {
        x: o,
        y: t.y + t.height
      };
      break;
    case Re:
      l = {
        x: t.x + t.width,
        y: a
      };
      break;
    case we:
      l = {
        x: t.x - r.width,
        y: a
      };
      break;
    default:
      l = {
        x: t.x,
        y: t.y
      };
  }
  var u = i ? ds(i) : null;
  if (u != null) {
    var c = u === "y" ? "height" : "width";
    switch (s) {
      case at:
        l[u] = l[u] - (t[c] / 2 - r[c] / 2);
        break;
      case $t:
        l[u] = l[u] + (t[c] / 2 - r[c] / 2);
        break;
    }
  }
  return l;
}
function ps() {
  return {
    top: 0,
    right: 0,
    bottom: 0,
    left: 0
  };
}
function Dc(e) {
  return Object.assign({}, ps(), e);
}
function Nc(e, t) {
  return t.reduce(function(r, n) {
    return r[n] = e, r;
  }, {});
}
function dn(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, i = n === void 0 ? e.placement : n, s = r.strategy, o = s === void 0 ? e.strategy : s, a = r.boundary, l = a === void 0 ? gc : a, u = r.rootBoundary, c = u === void 0 ? cs : u, f = r.elementContext, m = f === void 0 ? mt : f, p = r.altBoundary, v = p === void 0 ? !1 : p, g = r.padding, d = g === void 0 ? 0 : g, b = Dc(typeof d != "number" ? d : Nc(d, nr)), $ = m === mt ? yc : mt, I = e.rects.popper, S = e.elements[v ? $ : m], O = Mc(Ke(S) ? S : S.contextElement || Me(e.elements.popper), l, c, o), w = st(e.elements.reference), _ = fs({
    reference: w,
    element: I,
    strategy: "absolute",
    placement: i
  }), q = Ar(Object.assign({}, I, _)), P = m === mt ? q : w, k = {
    top: O.top - P.top + b.top,
    bottom: P.bottom - O.bottom + b.bottom,
    left: O.left - P.left + b.left,
    right: P.right - O.right + b.right
  }, B = e.modifiersData.offset;
  if (m === mt && B) {
    var H = B[i];
    Object.keys(k).forEach(function(F) {
      var E = [Re, he].indexOf(F) >= 0 ? 1 : -1, T = [oe, he].indexOf(F) >= 0 ? "y" : "x";
      k[F] += H[T] * E;
    });
  }
  return k;
}
var Nn = {
  placement: "bottom",
  modifiers: [],
  strategy: "absolute"
};
function Vn() {
  for (var e = arguments.length, t = new Array(e), r = 0; r < e; r++)
    t[r] = arguments[r];
  return !t.some(function(n) {
    return !(n && typeof n.getBoundingClientRect == "function");
  });
}
function Vc(e) {
  e === void 0 && (e = {});
  var t = e, r = t.defaultModifiers, n = r === void 0 ? [] : r, i = t.defaultOptions, s = i === void 0 ? Nn : i;
  return function(a, l, u) {
    u === void 0 && (u = s);
    var c = {
      placement: "bottom",
      orderedModifiers: [],
      options: Object.assign({}, Nn, s),
      modifiersData: {},
      elements: {
        reference: a,
        popper: l
      },
      attributes: {},
      styles: {}
    }, f = [], m = !1, p = {
      state: c,
      setOptions: function(b) {
        var $ = typeof b == "function" ? b(c.options) : b;
        g(), c.options = Object.assign({}, s, c.options, $), c.scrollParents = {
          reference: Ke(a) ? yt(a) : a.contextElement ? yt(a.contextElement) : [],
          popper: yt(l)
        };
        var I = qc(Fc([].concat(n, c.options.modifiers)));
        return c.orderedModifiers = I.filter(function(S) {
          return S.enabled;
        }), v(), p.update();
      },
      // Sync update – it will always be executed, even if not necessary. This
      // is useful for low frequency updates where sync behavior simplifies the
      // logic.
      // For high frequency updates (e.g. `resize` and `scroll` events), always
      // prefer the async Popper#update method
      forceUpdate: function() {
        if (!m) {
          var b = c.elements, $ = b.reference, I = b.popper;
          if (Vn($, I)) {
            c.rects = {
              reference: hc($, rr(I), c.options.strategy === "fixed"),
              popper: ls(I)
            }, c.reset = !1, c.placement = c.options.placement, c.orderedModifiers.forEach(function(k) {
              return c.modifiersData[k.name] = Object.assign({}, k.data);
            });
            for (var S = 0; S < c.orderedModifiers.length; S++) {
              if (c.reset === !0) {
                c.reset = !1, S = -1;
                continue;
              }
              var O = c.orderedModifiers[S], w = O.fn, _ = O.options, q = _ === void 0 ? {} : _, P = O.name;
              typeof w == "function" && (c = w({
                state: c,
                options: q,
                name: P,
                instance: p
              }) || c);
            }
          }
        }
      },
      // Async and optimistically optimized update – it will not be executed if
      // not necessary (debounced to run at most once-per-tick)
      update: Cc(function() {
        return new Promise(function(d) {
          p.forceUpdate(), d(c);
        });
      }),
      destroy: function() {
        g(), m = !0;
      }
    };
    if (!Vn(a, l))
      return p;
    p.setOptions(u).then(function(d) {
      !m && u.onFirstUpdate && u.onFirstUpdate(d);
    });
    function v() {
      c.orderedModifiers.forEach(function(d) {
        var b = d.name, $ = d.options, I = $ === void 0 ? {} : $, S = d.effect;
        if (typeof S == "function") {
          var O = S({
            state: c,
            name: b,
            instance: p,
            options: I
          }), w = function() {
          };
          f.push(O || w);
        }
      });
    }
    function g() {
      f.forEach(function(d) {
        return d();
      }), f = [];
    }
    return p;
  };
}
var Ft = {
  passive: !0
};
function Uc(e) {
  var t = e.state, r = e.instance, n = e.options, i = n.scroll, s = i === void 0 ? !0 : i, o = n.resize, a = o === void 0 ? !0 : o, l = Q(t.elements.popper), u = [].concat(t.scrollParents.reference, t.scrollParents.popper);
  return s && u.forEach(function(c) {
    c.addEventListener("scroll", r.update, Ft);
  }), a && l.addEventListener("resize", r.update, Ft), function() {
    s && u.forEach(function(c) {
      c.removeEventListener("scroll", r.update, Ft);
    }), a && l.removeEventListener("resize", r.update, Ft);
  };
}
const Hc = {
  name: "eventListeners",
  enabled: !0,
  phase: "write",
  fn: function() {
  },
  effect: Uc,
  data: {}
};
function Wc(e) {
  var t = e.state, r = e.name;
  t.modifiersData[r] = fs({
    reference: t.rects.reference,
    element: t.rects.popper,
    strategy: "absolute",
    placement: t.placement
  });
}
const zc = {
  name: "popperOffsets",
  enabled: !0,
  phase: "read",
  fn: Wc,
  data: {}
};
var Gc = {
  top: "auto",
  right: "auto",
  bottom: "auto",
  left: "auto"
};
function Xc(e, t) {
  var r = e.x, n = e.y, i = t.devicePixelRatio || 1;
  return {
    x: it(r * i) / i || 0,
    y: it(n * i) / i || 0
  };
}
function Un(e) {
  var t, r = e.popper, n = e.popperRect, i = e.placement, s = e.variation, o = e.offsets, a = e.position, l = e.gpuAcceleration, u = e.adaptive, c = e.roundOffsets, f = e.isFixed, m = o.x, p = m === void 0 ? 0 : m, v = o.y, g = v === void 0 ? 0 : v, d = typeof c == "function" ? c({
    x: p,
    y: g
  }) : {
    x: p,
    y: g
  };
  p = d.x, g = d.y;
  var b = o.hasOwnProperty("x"), $ = o.hasOwnProperty("y"), I = we, S = oe, O = window;
  if (u) {
    var w = rr(r), _ = "clientHeight", q = "clientWidth";
    if (w === Q(r) && (w = Me(r), Ee(w).position !== "static" && a === "absolute" && (_ = "scrollHeight", q = "scrollWidth")), w = w, i === oe || (i === we || i === Re) && s === $t) {
      S = he;
      var P = f && w === O && O.visualViewport ? O.visualViewport.height : (
        // $FlowFixMe[prop-missing]
        w[_]
      );
      g -= P - n.height, g *= l ? 1 : -1;
    }
    if (i === we || (i === oe || i === he) && s === $t) {
      I = Re;
      var k = f && w === O && O.visualViewport ? O.visualViewport.width : (
        // $FlowFixMe[prop-missing]
        w[q]
      );
      p -= k - n.width, p *= l ? 1 : -1;
    }
  }
  var B = Object.assign({
    position: a
  }, u && Gc), H = c === !0 ? Xc({
    x: p,
    y: g
  }, Q(r)) : {
    x: p,
    y: g
  };
  if (p = H.x, g = H.y, l) {
    var F;
    return Object.assign({}, B, (F = {}, F[S] = $ ? "0" : "", F[I] = b ? "0" : "", F.transform = (O.devicePixelRatio || 1) <= 1 ? "translate(" + p + "px, " + g + "px)" : "translate3d(" + p + "px, " + g + "px, 0)", F));
  }
  return Object.assign({}, B, (t = {}, t[S] = $ ? g + "px" : "", t[I] = b ? p + "px" : "", t.transform = "", t));
}
function Kc(e) {
  var t = e.state, r = e.options, n = r.gpuAcceleration, i = n === void 0 ? !0 : n, s = r.adaptive, o = s === void 0 ? !0 : s, a = r.roundOffsets, l = a === void 0 ? !0 : a, u = {
    placement: Fe(t.placement),
    variation: ot(t.placement),
    popper: t.elements.popper,
    popperRect: t.rects.popper,
    gpuAcceleration: i,
    isFixed: t.options.strategy === "fixed"
  };
  t.modifiersData.popperOffsets != null && (t.styles.popper = Object.assign({}, t.styles.popper, Un(Object.assign({}, u, {
    offsets: t.modifiersData.popperOffsets,
    position: t.options.strategy,
    adaptive: o,
    roundOffsets: l
  })))), t.modifiersData.arrow != null && (t.styles.arrow = Object.assign({}, t.styles.arrow, Un(Object.assign({}, u, {
    offsets: t.modifiersData.arrow,
    position: "absolute",
    adaptive: !1,
    roundOffsets: l
  })))), t.attributes.popper = Object.assign({}, t.attributes.popper, {
    "data-popper-placement": t.placement
  });
}
const Jc = {
  name: "computeStyles",
  enabled: !0,
  phase: "beforeWrite",
  fn: Kc,
  data: {}
};
function Yc(e) {
  var t = e.state;
  Object.keys(t.elements).forEach(function(r) {
    var n = t.styles[r] || {}, i = t.attributes[r] || {}, s = t.elements[r];
    !re(s) || !pe(s) || (Object.assign(s.style, n), Object.keys(i).forEach(function(o) {
      var a = i[o];
      a === !1 ? s.removeAttribute(o) : s.setAttribute(o, a === !0 ? "" : a);
    }));
  });
}
function Qc(e) {
  var t = e.state, r = {
    popper: {
      position: t.options.strategy,
      left: "0",
      top: "0",
      margin: "0"
    },
    arrow: {
      position: "absolute"
    },
    reference: {}
  };
  return Object.assign(t.elements.popper.style, r.popper), t.styles = r, t.elements.arrow && Object.assign(t.elements.arrow.style, r.arrow), function() {
    Object.keys(t.elements).forEach(function(n) {
      var i = t.elements[n], s = t.attributes[n] || {}, o = Object.keys(t.styles.hasOwnProperty(n) ? t.styles[n] : r[n]), a = o.reduce(function(l, u) {
        return l[u] = "", l;
      }, {});
      !re(i) || !pe(i) || (Object.assign(i.style, a), Object.keys(s).forEach(function(l) {
        i.removeAttribute(l);
      }));
    });
  };
}
const Zc = {
  name: "applyStyles",
  enabled: !0,
  phase: "write",
  fn: Yc,
  effect: Qc,
  requires: ["computeStyles"]
};
var ed = [Hc, zc, Jc, Zc], td = /* @__PURE__ */ Vc({
  defaultModifiers: ed
});
function rd(e) {
  return e === "x" ? "y" : "x";
}
function jt(e, t, r) {
  return Ge(e, Vt(t, r));
}
function nd(e, t, r) {
  var n = jt(e, t, r);
  return n > r ? r : n;
}
function id(e) {
  var t = e.state, r = e.options, n = e.name, i = r.mainAxis, s = i === void 0 ? !0 : i, o = r.altAxis, a = o === void 0 ? !1 : o, l = r.boundary, u = r.rootBoundary, c = r.altBoundary, f = r.padding, m = r.tether, p = m === void 0 ? !0 : m, v = r.tetherOffset, g = v === void 0 ? 0 : v, d = dn(t, {
    boundary: l,
    rootBoundary: u,
    padding: f,
    altBoundary: c
  }), b = Fe(t.placement), $ = ot(t.placement), I = !$, S = ds(b), O = rd(S), w = t.modifiersData.popperOffsets, _ = t.rects.reference, q = t.rects.popper, P = typeof g == "function" ? g(Object.assign({}, t.rects, {
    placement: t.placement
  })) : g, k = typeof P == "number" ? {
    mainAxis: P,
    altAxis: P
  } : Object.assign({
    mainAxis: 0,
    altAxis: 0
  }, P), B = t.modifiersData.offset ? t.modifiersData.offset[t.placement] : null, H = {
    x: 0,
    y: 0
  };
  if (w) {
    if (s) {
      var F, E = S === "y" ? oe : we, T = S === "y" ? he : Re, A = S === "y" ? "height" : "width", C = w[S], ge = C + d[E], W = C - d[T], ct = p ? -q[A] / 2 : 0, At = $ === at ? _[A] : q[A], Ae = $ === at ? -q[A] : -_[A], et = t.elements.arrow, Ie = p && et ? ls(et) : {
        width: 0,
        height: 0
      }, Pe = t.modifiersData["arrow#persistent"] ? t.modifiersData["arrow#persistent"].padding : ps(), dt = Pe[E], It = Pe[T], De = jt(0, _[A], Ie[A]), sr = I ? _[A] / 2 - ct - De - dt - k.mainAxis : At - De - dt - k.mainAxis, Ts = I ? -_[A] / 2 + ct + De + It + k.mainAxis : Ae + De + It + k.mainAxis, ar = t.elements.arrow && rr(t.elements.arrow), xs = ar ? S === "y" ? ar.clientTop || 0 : ar.clientLeft || 0 : 0, mn = (F = B == null ? void 0 : B[S]) != null ? F : 0, _s = C + sr - mn - xs, As = C + Ts - mn, vn = jt(p ? Vt(ge, _s) : ge, C, p ? Ge(W, As) : W);
      w[S] = vn, H[S] = vn - C;
    }
    if (a) {
      var gn, Is = S === "x" ? oe : we, Ps = S === "x" ? he : Re, Ne = w[O], Pt = O === "y" ? "height" : "width", yn = Ne + d[Is], bn = Ne - d[Ps], or = [oe, we].indexOf(b) !== -1, wn = (gn = B == null ? void 0 : B[O]) != null ? gn : 0, Sn = or ? yn : Ne - _[Pt] - q[Pt] - wn + k.altAxis, $n = or ? Ne + _[Pt] + q[Pt] - wn - k.altAxis : bn, On = p && or ? nd(Sn, Ne, $n) : jt(p ? Sn : yn, Ne, p ? $n : bn);
      w[O] = On, H[O] = On - Ne;
    }
    t.modifiersData[n] = H;
  }
}
const sd = {
  name: "preventOverflow",
  enabled: !0,
  phase: "main",
  fn: id,
  requiresIfExists: ["offset"]
};
var ad = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Rt(e) {
  return e.replace(/left|right|bottom|top/g, function(t) {
    return ad[t];
  });
}
var od = {
  start: "end",
  end: "start"
};
function Hn(e) {
  return e.replace(/start|end/g, function(t) {
    return od[t];
  });
}
function ld(e, t) {
  t === void 0 && (t = {});
  var r = t, n = r.placement, i = r.boundary, s = r.rootBoundary, o = r.padding, a = r.flipVariations, l = r.allowedAutoPlacements, u = l === void 0 ? bc : l, c = ot(n), f = c ? a ? Mn : Mn.filter(function(v) {
    return ot(v) === c;
  }) : nr, m = f.filter(function(v) {
    return u.indexOf(v) >= 0;
  });
  m.length === 0 && (m = f);
  var p = m.reduce(function(v, g) {
    return v[g] = dn(e, {
      placement: g,
      boundary: i,
      rootBoundary: s,
      padding: o
    })[Fe(g)], v;
  }, {});
  return Object.keys(p).sort(function(v, g) {
    return p[v] - p[g];
  });
}
function ud(e) {
  if (Fe(e) === cn)
    return [];
  var t = Rt(e);
  return [Hn(e), t, Hn(t)];
}
function cd(e) {
  var t = e.state, r = e.options, n = e.name;
  if (!t.modifiersData[n]._skip) {
    for (var i = r.mainAxis, s = i === void 0 ? !0 : i, o = r.altAxis, a = o === void 0 ? !0 : o, l = r.fallbackPlacements, u = r.padding, c = r.boundary, f = r.rootBoundary, m = r.altBoundary, p = r.flipVariations, v = p === void 0 ? !0 : p, g = r.allowedAutoPlacements, d = t.options.placement, b = Fe(d), $ = b === d, I = l || ($ || !v ? [Rt(d)] : ud(d)), S = [d].concat(I).reduce(function(Ie, Pe) {
      return Ie.concat(Fe(Pe) === cn ? ld(t, {
        placement: Pe,
        boundary: c,
        rootBoundary: f,
        padding: u,
        flipVariations: v,
        allowedAutoPlacements: g
      }) : Pe);
    }, []), O = t.rects.reference, w = t.rects.popper, _ = /* @__PURE__ */ new Map(), q = !0, P = S[0], k = 0; k < S.length; k++) {
      var B = S[k], H = Fe(B), F = ot(B) === at, E = [oe, he].indexOf(H) >= 0, T = E ? "width" : "height", A = dn(t, {
        placement: B,
        boundary: c,
        rootBoundary: f,
        altBoundary: m,
        padding: u
      }), C = E ? F ? Re : we : F ? he : oe;
      O[T] > w[T] && (C = Rt(C));
      var ge = Rt(C), W = [];
      if (s && W.push(A[H] <= 0), a && W.push(A[C] <= 0, A[ge] <= 0), W.every(function(Ie) {
        return Ie;
      })) {
        P = B, q = !1;
        break;
      }
      _.set(B, W);
    }
    if (q)
      for (var ct = v ? 3 : 1, At = function(Pe) {
        var dt = S.find(function(It) {
          var De = _.get(It);
          if (De)
            return De.slice(0, Pe).every(function(sr) {
              return sr;
            });
        });
        if (dt)
          return P = dt, "break";
      }, Ae = ct; Ae > 0; Ae--) {
        var et = At(Ae);
        if (et === "break")
          break;
      }
    t.placement !== P && (t.modifiersData[n]._skip = !0, t.placement = P, t.reset = !0);
  }
}
const dd = {
  name: "flip",
  enabled: !0,
  phase: "main",
  fn: cd,
  requiresIfExists: ["offset"],
  data: {
    _skip: !1
  }
}, _e = (e, t) => {
  const r = e.__vccOpts || e;
  for (const [n, i] of t)
    r[n] = i;
  return r;
}, fd = {
  components: {
    OnClickOutside: as
  },
  props: {
    spladeId: {
      type: String,
      required: !0
    },
    placement: {
      type: String,
      default: "bottom-start",
      required: !1
    },
    strategy: {
      type: String,
      default: "absolute",
      required: !1
    },
    inline: {
      type: Boolean,
      default: !1,
      required: !1
    },
    disabled: {
      type: Boolean,
      default: !1,
      required: !1
    },
    teleport: {
      type: Boolean,
      default: !1,
      required: !1
    },
    closeOnClick: {
      type: Boolean,
      default: !1,
      required: !1
    }
  },
  data() {
    return {
      opened: !1,
      popper: null
    };
  },
  computed: {
    buttonStyle() {
      return this.inline ? { display: "inline" } : {};
    },
    wrapperStyle() {
      const e = { position: "relative" };
      return this.inline && (e.display = "inline"), e;
    }
  },
  watch: {
    opened() {
      this.popper.update();
    }
  },
  mounted: async function() {
    this.teleport && await $e();
    const e = this.teleport ? document.querySelector(`div[data-splade-dropdown-id="${this.spladeId}"]`) : this.$refs.tooltip.children[0];
    this.popper = td(this.$refs.button, e, {
      placement: this.placement,
      modifiers: [dd, sd],
      strategy: this.strategy
    });
  },
  methods: {
    toggle() {
      this.opened = !this.opened;
    },
    hide() {
      this.opened = !1;
    }
  }
}, pd = { ref: "tooltip" };
function hd(e, t, r, n, i, s) {
  const o = jr("OnClickOutside");
  return R(), K(o, {
    style: Bt(s.wrapperStyle),
    do: s.hide,
    opened: i.opened,
    "ignore-inner-targets": !r.closeOnClick
  }, {
    default: di(() => [
      gr("div", {
        ref: "button",
        style: Bt(s.buttonStyle)
      }, [
        J(e.$slots, "button", {
          toggle: s.toggle,
          disabled: r.disabled
        })
      ], 4),
      gr("div", pd, [
        J(e.$slots, "default", {
          hide: s.hide,
          opened: i.opened
        })
      ], 512)
    ]),
    _: 3
  }, 8, ["style", "do", "opened", "ignore-inner-targets"]);
}
const md = /* @__PURE__ */ _e(fd, [["render", hd]]), vd = {
  __name: "DynamicHtml",
  props: {
    keepAliveKey: {
      type: String,
      required: !0
    },
    name: {
      type: String,
      required: !0
    },
    passthrough: {
      type: Object,
      required: !1,
      default() {
        return {};
      }
    }
  },
  setup(e) {
    const t = U("$splade") || {}, r = U("$spladeOptions") || {};
    return (n, i) => !G(t).isSsr && G(r).max_keep_alive > 0 ? (R(), K(oi, {
      key: 0,
      max: G(r).max_keep_alive
    }, [
      (R(), K(ue, {
        key: e.keepAliveKey,
        html: G(t).htmlForDynamicComponent(e.name),
        passthrough: e.passthrough
      }, null, 8, ["html", "passthrough"]))
    ], 1032, ["max"])) : (R(), K(ue, {
      key: e.keepAliveKey,
      html: G(t).htmlForDynamicComponent(e.name),
      passthrough: e.passthrough
    }, null, 8, ["html", "passthrough"]));
  }
};
function hs(e) {
  return e && e.length ? e[0] : void 0;
}
const gd = {
  inject: ["stack"],
  computed: {
    values() {
      return h.validationErrors(this.stack);
    }
  },
  render() {
    const e = this;
    return this.$slots.default({
      has(t) {
        return z(e.values, t);
      },
      first(t) {
        return hs(e.values[t] || []);
      },
      all: { ...this.values },
      ...this.values
    });
  }
}, yd = {
  inject: ["stack"],
  props: {
    private: {
      type: Boolean,
      required: !1,
      default: !1
    },
    channel: {
      type: String,
      required: !0
    },
    listeners: {
      type: Array,
      required: !0
    },
    preserveScroll: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: ["subscribed", "event"],
  data() {
    return {
      subscribed: !1,
      subscription: null,
      subscriptions: [],
      events: [],
      pendingVisit: null,
      pendingRefresh: !1
    };
  },
  computed: {
    currentStack() {
      return h.currentStack.value;
    }
  },
  watch: {
    currentStack() {
      this.handlePendingVisit(), this.handlePendingRefresh();
    },
    pendingVisit() {
      this.handlePendingVisit();
    },
    pendingRefresh() {
      this.handlePendingRefresh();
    }
  },
  beforeUnmount() {
    this.subscription && (window.Echo.leave(this.subscription.subscription.name), this.subscription = null, this.subscriptions = []);
  },
  mounted() {
    this.subscription = this.private ? window.Echo.private(this.channel) : window.Echo.channel(this.channel), this.subscription ? this.bindListeners() : console.error("[Splade Event component] Unable to subscribe to channel: " + this.channel);
  },
  methods: {
    handlePendingVisit() {
      this.pendingVisit && h.currentStack.value === this.stack && (h.visit(this.pendingVisit), this.pendingVisit = null);
    },
    handlePendingRefresh() {
      this.pendingRefresh && h.currentStack.value === this.stack && (h.refresh(this.pendingRefresh.preserveScroll || this.preserveScroll), this.pendingRefresh = !1);
    },
    bindListeners() {
      this.subscription.on("pusher:subscription_succeeded", () => {
        this.subscribed = !0, this.$emit("subscribed");
      }), this.listeners.forEach((e) => {
        const t = this.subscription.listen(e, (r) => {
          this.$emit("event", { name: e, data: r });
          const n = "splade.preserveScroll", i = "splade.redirect", s = "splade.refresh", o = "splade.toast";
          let a = null, l = !1, u = !1, c = [];
          te(r, (f) => {
            Y(f) && (i in f && (a = f[i]), n in f && (l = f[n]), s in f && (u = f[s]), o in f && c.push(f));
          }), a ? this.pendingVisit = a : u ? this.pendingRefresh = { preserveScroll: l } : this.events.push({ name: e, data: r }), c.length > 0 && c.forEach((f) => {
            h.pushToast(f);
          }), this.$root.$emit(`event.${e}`, r);
        });
        this.subscriptions.push(t);
      });
    },
    unsubscribe() {
      this.subscription && (window.Echo.leave(this.subscription.subscription.name), this.subscription = null, this.subscriptions = []);
    }
  },
  render() {
    return this.$slots.default({
      subscribed: this.subscribed,
      events: this.events
    });
  }
};
function bd() {
  this.__data__ = new Te(), this.size = 0;
}
function wd(e) {
  var t = this.__data__, r = t.delete(e);
  return this.size = t.size, r;
}
function Sd(e) {
  return this.__data__.get(e);
}
function $d(e) {
  return this.__data__.has(e);
}
var Od = 200;
function Ed(e, t) {
  var r = this.__data__;
  if (r instanceof Te) {
    var n = r.__data__;
    if (!wt || n.length < Od - 1)
      return n.push([e, t]), this.size = ++r.size, this;
    r = this.__data__ = new xe(n);
  }
  return r.set(e, t), this.size = r.size, this;
}
function Se(e) {
  var t = this.__data__ = new Te(e);
  this.size = t.size;
}
Se.prototype.clear = bd;
Se.prototype.delete = wd;
Se.prototype.get = Sd;
Se.prototype.has = $d;
Se.prototype.set = Ed;
var Td = "__lodash_hash_undefined__";
function xd(e) {
  return this.__data__.set(e, Td), this;
}
function _d(e) {
  return this.__data__.has(e);
}
function Ut(e) {
  var t = -1, r = e == null ? 0 : e.length;
  for (this.__data__ = new xe(); ++t < r; )
    this.add(e[t]);
}
Ut.prototype.add = Ut.prototype.push = xd;
Ut.prototype.has = _d;
function Ad(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length; ++r < n; )
    if (t(e[r], r, e))
      return !0;
  return !1;
}
function Id(e, t) {
  return e.has(t);
}
var Pd = 1, qd = 2;
function ms(e, t, r, n, i, s) {
  var o = r & Pd, a = e.length, l = t.length;
  if (a != l && !(o && l > a))
    return !1;
  var u = s.get(e), c = s.get(t);
  if (u && c)
    return u == t && c == e;
  var f = -1, m = !0, p = r & qd ? new Ut() : void 0;
  for (s.set(e, t), s.set(t, e); ++f < a; ) {
    var v = e[f], g = t[f];
    if (n)
      var d = o ? n(g, v, f, t, e, s) : n(v, g, f, e, t, s);
    if (d !== void 0) {
      if (d)
        continue;
      m = !1;
      break;
    }
    if (p) {
      if (!Ad(t, function(b, $) {
        if (!Id(p, $) && (v === b || i(v, b, r, n, s)))
          return p.push($);
      })) {
        m = !1;
        break;
      }
    } else if (!(v === g || i(v, g, r, n, s))) {
      m = !1;
      break;
    }
  }
  return s.delete(e), s.delete(t), m;
}
var Cd = ve.Uint8Array;
const Wn = Cd;
function Fd(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n, i) {
    r[++t] = [i, n];
  }), r;
}
function kd(e) {
  var t = -1, r = Array(e.size);
  return e.forEach(function(n) {
    r[++t] = n;
  }), r;
}
var Ld = 1, jd = 2, Rd = "[object Boolean]", Bd = "[object Date]", Md = "[object Error]", Dd = "[object Map]", Nd = "[object Number]", Vd = "[object RegExp]", Ud = "[object Set]", Hd = "[object String]", Wd = "[object Symbol]", zd = "[object ArrayBuffer]", Gd = "[object DataView]", zn = Le ? Le.prototype : void 0, vr = zn ? zn.valueOf : void 0;
function Xd(e, t, r, n, i, s, o) {
  switch (r) {
    case Gd:
      if (e.byteLength != t.byteLength || e.byteOffset != t.byteOffset)
        return !1;
      e = e.buffer, t = t.buffer;
    case zd:
      return !(e.byteLength != t.byteLength || !s(new Wn(e), new Wn(t)));
    case Rd:
    case Bd:
    case Nd:
      return Jr(+e, +t);
    case Md:
      return e.name == t.name && e.message == t.message;
    case Vd:
    case Hd:
      return e == t + "";
    case Dd:
      var a = Fd;
    case Ud:
      var l = n & Ld;
      if (a || (a = kd), e.size != t.size && !l)
        return !1;
      var u = o.get(e);
      if (u)
        return u == t;
      n |= jd, o.set(e, t);
      var c = ms(a(e), a(t), n, i, s, o);
      return o.delete(e), c;
    case Wd:
      if (vr)
        return vr.call(e) == vr.call(t);
  }
  return !1;
}
function Kd(e, t) {
  for (var r = -1, n = t.length, i = e.length; ++r < n; )
    e[i + r] = t[r];
  return e;
}
function Jd(e, t, r) {
  var n = t(e);
  return M(e) ? n : Kd(n, r(e));
}
function vs(e, t) {
  for (var r = -1, n = e == null ? 0 : e.length, i = 0, s = []; ++r < n; ) {
    var o = e[r];
    t(o, r, e) && (s[i++] = o);
  }
  return s;
}
function Yd() {
  return [];
}
var Qd = Object.prototype, Zd = Qd.propertyIsEnumerable, Gn = Object.getOwnPropertySymbols, ef = Gn ? function(e) {
  return e == null ? [] : (e = Object(e), vs(Gn(e), function(t) {
    return Zd.call(e, t);
  }));
} : Yd;
const tf = ef;
function Xn(e) {
  return Jd(e, Wt, tf);
}
var rf = 1, nf = Object.prototype, sf = nf.hasOwnProperty;
function af(e, t, r, n, i, s) {
  var o = r & rf, a = Xn(e), l = a.length, u = Xn(t), c = u.length;
  if (l != c && !o)
    return !1;
  for (var f = l; f--; ) {
    var m = a[f];
    if (!(o ? m in t : sf.call(t, m)))
      return !1;
  }
  var p = s.get(e), v = s.get(t);
  if (p && v)
    return p == t && v == e;
  var g = !0;
  s.set(e, t), s.set(t, e);
  for (var d = o; ++f < l; ) {
    m = a[f];
    var b = e[m], $ = t[m];
    if (n)
      var I = o ? n($, b, m, t, e, s) : n(b, $, m, e, t, s);
    if (!(I === void 0 ? b === $ || i(b, $, r, n, s) : I)) {
      g = !1;
      break;
    }
    d || (d = m == "constructor");
  }
  if (g && !d) {
    var S = e.constructor, O = t.constructor;
    S != O && "constructor" in e && "constructor" in t && !(typeof S == "function" && S instanceof S && typeof O == "function" && O instanceof O) && (g = !1);
  }
  return s.delete(e), s.delete(t), g;
}
var of = Qe(ve, "DataView");
const Ir = of;
var lf = Qe(ve, "Promise");
const Pr = lf;
var uf = Qe(ve, "Set");
const qr = uf;
var cf = Qe(ve, "WeakMap");
const Cr = cf;
var Kn = "[object Map]", df = "[object Object]", Jn = "[object Promise]", Yn = "[object Set]", Qn = "[object WeakMap]", Zn = "[object DataView]", ff = Ye(Ir), pf = Ye(wt), hf = Ye(Pr), mf = Ye(qr), vf = Ye(Cr), Ue = Be;
(Ir && Ue(new Ir(new ArrayBuffer(1))) != Zn || wt && Ue(new wt()) != Kn || Pr && Ue(Pr.resolve()) != Jn || qr && Ue(new qr()) != Yn || Cr && Ue(new Cr()) != Qn) && (Ue = function(e) {
  var t = Be(e), r = t == df ? e.constructor : void 0, n = r ? Ye(r) : "";
  if (n)
    switch (n) {
      case ff:
        return Zn;
      case pf:
        return Kn;
      case hf:
        return Jn;
      case mf:
        return Yn;
      case vf:
        return Qn;
    }
  return t;
});
const ei = Ue;
var gf = 1, ti = "[object Arguments]", ri = "[object Array]", kt = "[object Object]", yf = Object.prototype, ni = yf.hasOwnProperty;
function bf(e, t, r, n, i, s) {
  var o = M(e), a = M(t), l = o ? ri : ei(e), u = a ? ri : ei(t);
  l = l == ti ? kt : l, u = u == ti ? kt : u;
  var c = l == kt, f = u == kt, m = l == u;
  if (m && br(e)) {
    if (!br(t))
      return !1;
    o = !0, c = !1;
  }
  if (m && !c)
    return s || (s = new Se()), o || yi(e) ? ms(e, t, r, n, i, s) : Xd(e, t, l, r, n, i, s);
  if (!(r & gf)) {
    var p = c && ni.call(e, "__wrapped__"), v = f && ni.call(t, "__wrapped__");
    if (p || v) {
      var g = p ? e.value() : e, d = v ? t.value() : t;
      return s || (s = new Se()), i(g, d, r, n, s);
    }
  }
  return m ? (s || (s = new Se()), af(e, t, r, n, i, s)) : !1;
}
function ir(e, t, r, n, i) {
  return e === t ? !0 : e == null || t == null || !je(e) && !je(t) ? e !== e && t !== t : bf(e, t, r, n, ir, i);
}
var wf = 1, Sf = 2;
function $f(e, t, r, n) {
  var i = r.length, s = i, o = !n;
  if (e == null)
    return !s;
  for (e = Object(e); i--; ) {
    var a = r[i];
    if (o && a[2] ? a[1] !== e[a[0]] : !(a[0] in e))
      return !1;
  }
  for (; ++i < s; ) {
    a = r[i];
    var l = a[0], u = e[l], c = a[1];
    if (o && a[2]) {
      if (u === void 0 && !(l in e))
        return !1;
    } else {
      var f = new Se();
      if (n)
        var m = n(u, c, l, e, t, f);
      if (!(m === void 0 ? ir(c, u, wf | Sf, n, f) : m))
        return !1;
    }
  }
  return !0;
}
function gs(e) {
  return e === e && !Y(e);
}
function Of(e) {
  for (var t = Wt(e), r = t.length; r--; ) {
    var n = t[r], i = e[n];
    t[r] = [n, i, gs(i)];
  }
  return t;
}
function ys(e, t) {
  return function(r) {
    return r == null ? !1 : r[e] === t && (t !== void 0 || e in Object(r));
  };
}
function Ef(e) {
  var t = Of(e);
  return t.length == 1 && t[0][2] ? ys(t[0][0], t[0][1]) : function(r) {
    return r === e || $f(r, e, t);
  };
}
function Tf(e, t) {
  return e != null && t in Object(e);
}
function xf(e, t) {
  return e != null && Bi(e, t, Tf);
}
var _f = 1, Af = 2;
function If(e, t) {
  return Kr(e) && gs(t) ? ys(Ot(e), t) : function(r) {
    var n = be(r, e);
    return n === void 0 && n === t ? xf(r, e) : ir(t, n, _f | Af);
  };
}
function Pf(e) {
  return function(t) {
    return t == null ? void 0 : t[e];
  };
}
function qf(e) {
  return function(t) {
    return is(t, e);
  };
}
function Cf(e) {
  return Kr(e) ? Pf(Ot(e)) : qf(e);
}
function _t(e) {
  return typeof e == "function" ? e : e == null ? wi : typeof e == "object" ? M(e) ? If(e[0], e[1]) : Ef(e) : Cf(e);
}
function Ff(e) {
  return function(t, r, n) {
    var i = Object(t);
    if (!Ht(t)) {
      var s = _t(r);
      t = Wt(t), r = function(a) {
        return s(i[a], a, i);
      };
    }
    var o = e(t, r, n);
    return o > -1 ? i[s ? t[o] : o] : void 0;
  };
}
function kf(e, t, r, n) {
  for (var i = e.length, s = r + (n ? 1 : -1); n ? s-- : ++s < i; )
    if (t(e[s], s, e))
      return s;
  return -1;
}
var ii = 1 / 0, Lf = 17976931348623157e292;
function jf(e) {
  if (!e)
    return e === 0 ? e : 0;
  if (e = xr(e), e === ii || e === -ii) {
    var t = e < 0 ? -1 : 1;
    return t * Lf;
  }
  return e === e ? e : 0;
}
function fn(e) {
  var t = jf(e), r = t % 1;
  return t === t ? r ? t - r : t : 0;
}
var Rf = Math.max;
function Bf(e, t, r) {
  var n = e == null ? 0 : e.length;
  if (!n)
    return -1;
  var i = r == null ? 0 : fn(r);
  return i < 0 && (i = Rf(n + i, 0)), kf(e, _t(t), i);
}
var Mf = Ff(Bf);
const pn = Mf, Df = {
  props: {
    form: {
      type: Object,
      required: !0
    },
    field: {
      type: String,
      required: !0
    },
    multiple: {
      type: Boolean,
      required: !0
    },
    filepond: {
      type: [Boolean, Object],
      required: !1,
      default: !0
    },
    jsFilepondOptions: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    placeholder: {
      type: String,
      required: !1,
      default: ""
    },
    preview: {
      type: Boolean,
      required: !1,
      default: !1
    },
    server: {
      type: [Boolean, String],
      required: !1,
      default: !1
    },
    accept: {
      type: Array,
      required: !1,
      default: () => []
    },
    minFileSize: {
      type: [Boolean, Number, String],
      required: !1,
      default: !1
    },
    maxFileSize: {
      type: [Boolean, Number, String],
      required: !1,
      default: !1
    },
    minImageWidth: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    maxImageWidth: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    minImageHeight: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    maxImageHeight: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    minImageResolution: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    maxImageResolution: {
      type: [Boolean, Number],
      required: !1,
      default: !1
    },
    existingSuffix: {
      type: String,
      required: !1,
      default: "_existing"
    },
    orderSuffix: {
      type: String,
      required: !1,
      default: "_order"
    },
    dusk: {
      type: String,
      required: !1,
      default: null
    }
  },
  emits: ["start-uploading", "stop-uploading"],
  data() {
    return {
      inputElement: null,
      filepondInstance: null,
      filenames: [],
      uploadedFiles: [],
      hadExistingFiles: !1
    };
  },
  computed: {
    existingField() {
      return this.field + this.existingSuffix;
    },
    orderField() {
      return this.field + this.orderSuffix;
    },
    handlesExistingFiles() {
      return this.existingSuffix && this.hadExistingFiles;
    }
  },
  mounted() {
    this.inputElement = this.$refs.file.querySelector('input[type="file"]');
    const e = this.form[this.field];
    this.hadExistingFiles = this.multiple && e.length > 0 || !this.multiple && e, this.form.$put(this.field, this.multiple ? [] : null), this.filepond && (this.setExisting(e), this.initFilepond(e || []).then(() => {
      this.form.$registerFilepond(this.field, this.addFileToFilepond, this.addFilesToFilepond);
    }));
  },
  methods: {
    /*
     * This extracts the encrypted string from the backend data.
     */
    extractMetadataFromExistingFile(e) {
      return e ? se(e) ? e : M(e) ? e.map(this.extractMetadataFromExistingFile) : Y(e) ? e.options.metadata.metadata : null : null;
    },
    /**
     * This sets the existing files on the form.
     */
    setExisting(e) {
      this.handlesExistingFiles && (this.form.$put(this.existingField, this.extractMetadataFromExistingFile(e)), this.setOrder());
    },
    /**
     * This determines the order of all files, existing and new, and sets it on the form.
     */
    setOrder() {
      if (!this.multiple || !this.filepondInstance)
        return;
      const t = this.filepondInstance.getFiles().filter((n) => !n.getMetadata("identifier")), r = this.filepondInstance.getFiles().map((n) => {
        const i = n.getMetadata("identifier");
        return i ? "existing-file-" + i : "new-file-" + t.indexOf(n);
      });
      this.form.$put(this.orderField, r);
    },
    /**
     * This is meant for external URLs.
     */
    addFileToFilepond(e) {
      e && this.filepondInstance.addFile(e);
    },
    addFilesToFilepond(e) {
      e.forEach((t) => this.addFileToFilepond(t));
    },
    loadFilepondPlugins() {
      const e = [];
      return this.preview && (e.push(import("filepond-plugin-image-exif-orientation")), e.push(import("filepond-plugin-image-preview"))), this.accept.length > 0 && e.push(import("filepond-plugin-file-validate-type")), (this.minFileSize || this.maxFileSize) && e.push(import("filepond-plugin-file-validate-size")), (this.minImageWidth || this.maxImageWidth || this.minImageHeight || this.maxImageHeight || this.minImageResolution || this.maxImageResolution) && e.push(import("filepond-plugin-image-validate-size")), Promise.all(e);
    },
    initFilepond(e) {
      const t = this.inputElement.getAttribute("name"), r = this;
      return new Promise((n) => {
        import("filepond").then((i) => {
          const s = Object.assign({}, r.filepond, r.jsFilepondOptions, {
            oninit() {
              const o = setInterval(() => {
                if (r.filepondInstance.status <= 2)
                  clearInterval(o);
                else
                  return;
                r.setOrder();
                const a = r.filepondInstance.element.querySelector('input[type="file"]');
                a.hasAttribute("name") || a.setAttribute("name", t), r.dusk && r.filepondInstance.element.setAttribute("dusk", r.dusk), a.setAttribute("data-server", !!r.server), r.multiple && r.filepondInstance.element.addEventListener("moveFile", function(l) {
                  r.filepondInstance.moveFile(l.detail[0], l.detail[1]), r.setOrder();
                }), n();
              }, 15);
            },
            onaddfile(o, a) {
              o || a.origin !== i.FileOrigin.LOCAL && (r.server ? r.$emit("start-uploading", [a.id]) : r.addFiles([a.file]), r.setOrder());
            },
            onremovefile(o, a) {
              o || (r.handlesExistingFiles && (r.multiple ? r.setExisting(r.form[r.existingField].filter((l) => a.getMetadata("metadata") !== l)) : r.setExisting(null)), r.removeFile(a.file));
            },
            onprocessfile(o, a) {
              o || (r.uploadedFiles.push({
                file: a.file,
                id: a.serverId
              }), r.addFiles([a.serverId]), r.$emit("stop-uploading", [a.id]));
            },
            onreorderfiles() {
              r.setOrder();
            }
          });
          this.hadExistingFiles && (s.files = this.multiple ? e : [e]), this.accept.length > 0 && (s.acceptedFileTypes = this.accept), this.minFileSize && (s.minFileSize = this.minFileSize), this.maxFileSize && (s.maxFileSize = this.maxFileSize), this.minImageWidth && (s.imageValidateSizeMinWidth = this.minImageWidth), this.maxImageWidth && (s.imageValidateSizeMaxWidth = this.maxImageWidth), this.minImageHeight && (s.imageValidateSizeMinHeight = this.minImageHeight), this.maxImageHeight && (s.imageValidateSizeMaxHeight = this.maxImageHeight), this.minImageResolution && (s.imageValidateSizeMinResolution = this.minImageResolution), this.maxImageResolution && (s.imageValidateSizeMaxResolution = this.maxImageResolution), s.server = {
            // This handles to loading of the file preview of existing files.
            load: (o, a, l, u, c) => {
              const m = ne.CancelToken.source();
              return ne({
                url: o.preview_url,
                method: "GET",
                cancelToken: m.token,
                responseType: "blob"
              }).then((p) => {
                const v = new File([p.data], o.name, { type: o.type });
                a(v);
              }).catch(function(p) {
                axios.isCancel(p) || l(p);
              }), {
                abort: () => {
                  m.cancel(), c();
                }
              };
            }
          }, this.server && (s.server.process = (o, a, l, u, c, f, m) => {
            const p = new FormData();
            p.append("file", a, a.name);
            const g = ne.CancelToken.source();
            ne({
              url: r.server,
              method: "POST",
              data: p,
              cancelToken: g.token,
              onUploadProgress: (d) => {
                f(d.lengthComputable, d.loaded, d.total);
              }
            }).then((d) => {
              d.status >= 200 && d.status < 300 ? u(d.data) : c(d.statusText);
            }).catch(function(d) {
              var b;
              axios.isCancel(d) ? m() : c((b = d.response) == null ? void 0 : b.statusText);
            });
          }, s.server.revert = (o, a, l) => {
            ne({
              url: r.server,
              method: "POST",
              data: { _method: "DELETE", file: o }
            }).then(() => {
              a();
            }).catch(function(u) {
              var c;
              l((c = u.response) == null ? void 0 : c.statusText);
            });
          }), (s.itemInsertLocation === "before" || s.itemInsertLocation === "after") && (s.itemInsertLocationFreedom = !1), this.loadFilepondPlugins(i).then((o) => {
            o.length > 0 && i.registerPlugin(...o.map((a) => a.default)), this.filepondInstance = i.create(this.inputElement, s);
          });
        });
      });
    },
    removeFile(e) {
      this.server && (e = pn(this.uploadedFiles, (t) => t.file === e).serverId), this.form.$put(this.field, this.multiple ? this.form[this.field].filter((t) => t !== e) : null);
    },
    addFiles(e) {
      if (this.multiple) {
        const t = this.form[this.field];
        e.forEach((r) => {
          t.push(r);
        }), this.form.$put(this.field, t);
      } else
        this.form.$put(this.field, e[0]), this.setExisting(null);
      this.filepond || this.updateFilenames();
    },
    updateFilenames() {
      this.filenames = [];
      const e = this.form[this.field];
      this.multiple ? e.forEach((t) => {
        this.filenames.push(t.name);
      }) : e && this.filenames.push(e.name);
    },
    handleFileInput(e) {
      this.form.$put(this.field, this.multiple ? [] : null);
      const t = Object.values(e.target.files);
      this.addFiles(t);
    }
  }
}, Nf = { ref: "file" };
function Vf(e, t, r, n, i, s) {
  return R(), ce("div", Nf, [
    J(e.$slots, "default", {
      handleFileInput: s.handleFileInput,
      filenames: i.filenames
    })
  ], 512);
}
const Uf = /* @__PURE__ */ _e(Df, [["render", Vf]]), Hf = {
  inject: ["stack"],
  computed: {
    values() {
      return h.flashData(this.stack);
    }
  },
  render() {
    const e = this;
    return this.$slots.default({
      has(t) {
        return z(e.values, t);
      },
      ...this.values
    });
  }
};
function hn(e, t, r) {
  e = e || {}, t = t || new FormData(), r = r || null;
  for (const n in e)
    Object.prototype.hasOwnProperty.call(e, n) && ws(t, bs(r, n), e[n]);
  return t;
}
function bs(e, t) {
  return e ? e + "[" + t + "]" : t;
}
function ws(e, t, r) {
  if (Array.isArray(r))
    return Array.from(r.keys()).forEach((n) => ws(e, bs(t, n.toString()), r[n]));
  if (r instanceof Date)
    return e.append(t, r.toISOString());
  if (r instanceof File)
    return e.append(t, r, r.name);
  if (r instanceof Blob)
    return e.append(t, r);
  if (typeof r == "boolean")
    return e.append(t, r ? "1" : "0");
  if (typeof r == "string")
    return e.append(t, r);
  if (typeof r == "number")
    return e.append(t, `${r}`);
  if (r == null)
    return e.append(t, "");
  hn(r, e, t);
}
var Wf = "[object Boolean]";
function Ss(e) {
  return e === !0 || e === !1 || je(e) && Be(e) == Wf;
}
function $s(e, t) {
  var r = {};
  return t = _t(t), Mr(e, function(n, i, s) {
    ss(r, i, t(n, i, s));
  }), r;
}
function Os(e, t, r) {
  return e === e && (r !== void 0 && (e = e <= r ? e : r), t !== void 0 && (e = e >= t ? e : t)), e;
}
function tt(e, t, r) {
  return e = Qr(e), r = r == null ? 0 : Os(fn(r), 0, e.length), t = Yt(t), e.slice(r, r + t.length) == t;
}
const zf = {
  inject: ["stack"],
  props: {
    spladeId: {
      type: String,
      required: !0,
      default: ""
    },
    action: {
      type: String,
      required: !1,
      default() {
        return h.isSsr ? "" : location.href;
      }
    },
    method: {
      type: String,
      required: !1,
      default: "POST"
    },
    default: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    confirmDanger: {
      type: [Boolean, String],
      required: !1,
      default: !1
    },
    confirm: {
      type: [Boolean, String],
      required: !1,
      default: (e) => e.confirmDanger
    },
    confirmText: {
      type: String,
      required: !1,
      default: ""
    },
    confirmButton: {
      type: String,
      required: !1,
      default: ""
    },
    cancelButton: {
      type: String,
      required: !1,
      default: ""
    },
    requirePasswordOnce: {
      type: Boolean,
      required: !1,
      default: !1
    },
    requirePassword: {
      type: [Boolean, String],
      required: !1,
      default: (e) => e.requirePasswordOnce
    },
    background: {
      type: Boolean,
      required: !1,
      default: !1
    },
    stay: {
      type: Boolean,
      require: !1,
      default: !1
    },
    restoreOnSuccess: {
      type: Boolean,
      required: !1,
      default: !1
    },
    resetOnSuccess: {
      type: Boolean,
      required: !1,
      default: !1
    },
    scrollOnError: {
      type: Boolean,
      required: !1,
      default: !0
    },
    submitOnChange: {
      type: [Boolean, Array],
      required: !1,
      default: !1
    },
    escapeValidationMessages: {
      type: Boolean,
      required: !1,
      default: !0
    },
    keepModal: {
      type: Boolean,
      required: !1,
      default: !1
    },
    preserveScroll: {
      type: Boolean,
      required: !1,
      default: !1
    },
    debounce: {
      type: Number,
      required: !1,
      default: 0
    },
    acceptHeader: {
      type: String,
      required: !1,
      default: "application/json"
    },
    headers: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    blob: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: ["success", "error", "reset", "restored"],
  data() {
    return {
      isMounted: !1,
      missingAttributes: [],
      values: Object.assign({}, { ...this.default }),
      processing: !1,
      processingInBackground: !1,
      wasSuccessful: !1,
      recentlySuccessful: !1,
      recentlySuccessfulTimeoutId: null,
      wasUnsuccessful: !1,
      recentlyUnsuccessful: !1,
      recentlyUnsuccessfulTimeoutId: null,
      formElement: null,
      elementsUploading: [],
      fileponds: {},
      debounceFunction: null,
      response: null
    };
  },
  computed: {
    $all() {
      return this.values;
    },
    $uploading() {
      return this.elementsUploading.length > 0;
    },
    /*
     * Fetches the raw validation errors from the Splade
     * instances based on the current stack.
     */
    rawErrors() {
      return h.validationErrors(this.stack);
    },
    /*
     * Flattens the raw errors.
     */
    errors() {
      return $s(this.rawErrors, (e) => e.join(`
`));
    }
  },
  created() {
    this.debounceFunction = er(() => {
      this.request(this.background);
    }, this.debounce);
  },
  /*
   * It loops through all missing attributes and tries to
   * find a sensible default for that attribute.
   */
  mounted() {
    let e = document.querySelector(`form[data-splade-id="${this.spladeId}"]`);
    e || (e = document), this.formElement = e, this.missingAttributes.forEach((r) => {
      let n = "";
      const i = e.querySelector(`[name="${r}"]`);
      i ? n = i.type === "checkbox" ? !1 : "" : e.querySelector(`[name="${r}[]"]`) ? n = [] : (e.querySelector(`[name^="${r}."]`) || e.querySelector(`[name^="${r}["]`)) && (n = {}), this.$put(r, n);
    }), this.missingAttributes = [], this.submitOnChange === !0 ? this.$watch("values", () => {
      this.background && (this.processingInBackground = !0), this.$nextTick(() => this.debounce ? this.debounceFunction() : this.request(this.background));
    }, { deep: !0 }) : M(this.submitOnChange) && this.submitOnChange.forEach((r) => {
      this.$watch(`values.${r}`, () => {
        this.background && (this.processingInBackground = !0), this.$nextTick(() => this.debounce ? this.debounceFunction() : this.request(this.background));
      }, { deep: !0 });
    }), this.isMounted = !0;
    const t = this.formElement.querySelector("[autofocus]");
    t && this.focusAndScrollToElement(t);
  },
  methods: {
    $startUploading(e) {
      this.elementsUploading.push(e[0]);
    },
    $stopUploading(e) {
      this.elementsUploading = this.elementsUploading.filter((t) => t != e[0]);
    },
    hasError(e) {
      return e in this.errors;
    },
    $registerFilepond(e, t, r) {
      this.fileponds[e] = {
        addFile: t,
        addFiles: r
      };
    },
    $addFile(e, t) {
      if (!this.fileponds[e])
        return console.log("Filepond instance not found");
      this.fileponds[e].addFile(t);
    },
    $addFiles(e, t) {
      if (!this.fileponds[e])
        return console.log("Filepond instance not found");
      this.fileponds[e].addFiles(t);
    },
    $fileAsUrl(e) {
      const t = this.values[e];
      if (!t)
        return "";
      var r = URL.createObjectURL(t), n = new XMLHttpRequest();
      n.open("GET", r, !1), n.overrideMimeType("text/plain; charset=x-user-defined"), n.send(), URL.revokeObjectURL(r);
      for (var i = "", s = 0; s < n.responseText.length; s++)
        i += String.fromCharCode(n.responseText.charCodeAt(s) & 255);
      return "data:" + t.type + ";base64," + btoa(i);
    },
    $errorAttributes(e) {
      return {
        [this.escapeValidationMessages ? "textContent" : "innerHTML"]: this.errors[e]
      };
    },
    reset() {
      this.values = {}, this.$emit("reset");
    },
    restore() {
      this.values = Object.assign({}, { ...this.default }), this.$emit("restored");
    },
    $put(e, t) {
      return St(this.values, e, t);
    },
    focusAndScrollToElement(e) {
      let t = !0;
      if (e._flatpickr && (t = !1), e.tagName === "SELECT" && e.getAttribute("data-choice") && (t = !1), t) {
        const r = new IntersectionObserver((n) => {
          let [i] = n;
          i.isIntersecting && (setTimeout(() => i.target.focus(), 150), r.disconnect());
        });
        r.observe(e);
      }
      e.scrollIntoView({
        behavior: "smooth",
        block: "end",
        inline: "nearest"
      });
    },
    /*
     * If a confirmation is needed, it first shows the
     * confirmation dialog and waits for the promise
     * before it performs the request.
     */
    submit(e) {
      if (this.$uploading) {
        console.log("Not submitting because there are still files uploading");
        return;
      }
      if (e) {
        const t = e.submitter;
        t && t.name && this.$put(t.name, t.value);
      }
      if (!this.confirm)
        return this.request();
      h.confirm(
        Ss(this.confirm) ? "" : this.confirm,
        this.confirmText,
        this.confirmButton,
        this.cancelButton,
        !!this.requirePassword,
        this.requirePasswordOnce,
        !!this.confirmDanger
      ).then((t) => {
        if (!this.requirePassword) {
          this.request();
          return;
        }
        this.method.toUpperCase() !== "GET" && t && this.$put(
          se(this.requirePassword) && this.requirePassword ? this.requirePassword : "password",
          t
        ), this.request();
      }).catch(() => {
      });
    },
    /*
     * Maps the values into a FormData instance and then
     * performs an async request.
     */
    async request(e) {
      if (typeof e > "u" && (e = !1), this.$uploading) {
        console.log("Not submitting because there are still files uploading");
        return;
      }
      await this.$nextTick(), this.background ? this.processingInBackground = !0 : this.processing = !0, this.response = null, this.wasSuccessful = !1, this.recentlySuccessful = !1, clearTimeout(this.recentlySuccessfulTimeoutId), this.wasUnsuccessful = !1, this.recentlyUnsuccessful = !1, clearTimeout(this.recentlyUnsuccessfulTimeoutId);
      const t = this.values instanceof FormData ? this.values : hn(this.values), r = {};
      this.acceptHeader && (r.Accept = this.acceptHeader), (this.stay || e) && (r["X-Splade-Prevent-Refresh"] = !0), this.preserveScroll && (r["X-Splade-Preserve-Scroll"] = !0), this.stack > 0 && this.keepModal && (r["X-Splade-Modal"] = h.stackType(this.stack), r["X-Splade-Modal-Target"] = this.stack);
      let n = this.method.toUpperCase();
      n !== "GET" && n !== "POST" && (t.append("_method", n), n = "POST");
      const i = (s) => {
        this.$emit("success", s), this.restoreOnSuccess && this.restore(), this.resetOnSuccess && this.reset(), this.processing = !1, this.processingInBackground = !1, this.wasSuccessful = !0, this.recentlySuccessful = !0, this.recentlySuccessfulTimeoutId = setTimeout(() => this.recentlySuccessful = !1, 2e3), this.response = s.data;
      };
      if (this.action === "#")
        return i(Object.fromEntries(t));
      h.request(this.action, n, t, { ...r, ...this.headers }, !1, this.blob).then(i).catch(async (s) => {
        if (this.processing = !1, this.processingInBackground = !1, this.wasUnsuccessful = !0, this.recentlyUnsuccessful = !0, this.recentlyUnsuccessfulTimeoutId = setTimeout(() => this.recentlyUnsuccessful = !1, 2e3), this.$emit("error", s), !this.scrollOnError)
          return;
        await this.$nextTick();
        const o = pn(Object.keys(this.errors), (a) => this.formElement.querySelector(`[data-validation-key="${a}"]`));
        o && this.focusAndScrollToElement(
          this.formElement.querySelector(`[data-validation-key="${o}"]`)
        );
      });
    }
  },
  render() {
    const e = this;
    return this.$slots.default(
      new Proxy(
        {},
        {
          ownKeys() {
            return Object.keys(e.values);
          },
          get(t, r) {
            const n = [
              "$all",
              "$attrs",
              "$put",
              "$startUploading",
              "$stopUploading",
              "$uploading",
              "$errorAttributes",
              "$registerFilepond",
              "$addFile",
              "$addFiles",
              "$fileAsUrl",
              "$response",
              "errors",
              "restore",
              "reset",
              "hasError",
              "processing",
              "processingInBackground",
              "rawErrors",
              "submit",
              "wasSuccessful",
              "recentlySuccessful",
              "wasUnsuccessful",
              "recentlyUnsuccessful"
            ];
            return r === "$response" ? e.response : n.includes(r) || tt(r, "__v_") ? e[r] : (!e.isMounted && !z(e.values, r) && (e.missingAttributes.push(r), e.$put(r, "")), be(e.values, r));
          },
          set(t, r, n) {
            return e.$put(r, n);
          }
        }
      )
    );
  }
}, Gf = {
  props: {
    flatpickr: {
      type: [Boolean, Object],
      required: !1,
      default: !1
    },
    jsFlatpickrOptions: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    modelValue: {
      type: [String, Number],
      required: !1
    }
  },
  emits: ["update:modelValue"],
  data() {
    return {
      disabled: !1,
      element: null,
      flatpickrInstance: null,
      observer: null
    };
  },
  watch: {
    modelValue(e) {
      this.flatpickrInstance && this.flatpickrInstance.setDate(e);
    }
  },
  mounted() {
    this.element = this.$refs.input.querySelector("input"), this.flatpickr && this.initFlatpickr(this.element), this.disabled = this.element.disabled;
    const e = this;
    this.observer = new MutationObserver(function(t) {
      t.forEach(function(r) {
        r.attributeName === "disabled" && (e.disabled = r.target.disabled);
      });
    }), this.observer.observe(this.element, { attributes: !0 });
  },
  /*
   * Destroy the observer and Flatpickr instance to prevent memory leaks.
   */
  beforeUnmount() {
    this.observer.disconnect(), this.flatpickrInstance && this.flatpickrInstance.destroy();
  },
  methods: {
    initFlatpickr(e) {
      import("flatpickr").then((t) => {
        this.flatpickrInstance = t.default(
          e,
          Object.assign({}, this.flatpickr, this.jsFlatpickrOptions, {
            onChange: (r, n) => {
              this.flatpickrInstance.config.mode === "range" && this.flatpickrInstance.selectedDates.length < 2 || n != this.modelValue && this.$emit("update:modelValue", n);
            }
          })
        ), this.modelValue && this.flatpickrInstance.setDate(this.modelValue);
      });
    }
  }
}, Xf = { ref: "input" };
function Kf(e, t, r, n, i, s) {
  return R(), ce("div", Xf, [
    J(e.$slots, "default", { disabled: i.disabled })
  ], 512);
}
const Jf = /* @__PURE__ */ _e(Gf, [["render", Kf]]), Yf = {
  props: {
    options: {
      type: Object,
      required: !1,
      default() {
        return {};
      }
    },
    jsOptions: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    modelValue: {
      type: [String, Number],
      required: !1
    },
    dusk: {
      type: String,
      required: !1,
      default: null
    }
  },
  emits: ["update:modelValue"],
  data() {
    return {
      instance: null
    };
  },
  mounted() {
    const e = this.$refs.jodit.querySelector("textarea");
    import("jodit").then((t) => {
      const r = Object.assign({ defaultMode: t.default.Jodit.MODE_WYSIWYG }, this.options, this.jsOptions);
      this.instance = t.default.Jodit.make(e, r), this.instance.value = this.modelValue, this.instance.events.on("change", (n) => this.$emit("update:modelValue", n)), this.dusk && this.instance.editor.setAttribute("dusk", this.dusk);
    });
  },
  beforeUnmount() {
    this.instance.destruct();
  }
}, Qf = { ref: "jodit" };
function Zf(e, t, r, n, i, s) {
  return R(), ce("div", Qf, [
    J(e.$slots, "default")
  ], 512);
}
const ep = /* @__PURE__ */ _e(Yf, [["render", Zf]]), tp = {
  components: { Render: ue },
  props: {
    name: {
      type: String,
      required: !0
    },
    url: {
      type: String,
      required: !1,
      default() {
        return h.isSsr ? "" : window.location.href;
      }
    },
    show: {
      type: Boolean,
      required: !1,
      default: !0
    },
    passthrough: {
      type: Object,
      required: !1,
      default() {
        return {};
      }
    }
  },
  emits: ["loaded"],
  data() {
    return {
      html: null
    };
  },
  watch: {
    show(e) {
      e ? this.request() : this.html = null;
    }
  },
  mounted() {
    this.show && this.request();
  },
  methods: {
    async request() {
      this.html = null, h.lazy(this.url, this.name).then((e) => {
        this.html = e.data.html, this.$emit("loaded");
      });
    }
  }
};
function rp(e, t, r, n, i, s) {
  const o = jr("Render");
  return i.html ? (R(), K(o, {
    key: 0,
    html: i.html,
    passthrough: r.passthrough
  }, null, 8, ["html", "passthrough"])) : r.show ? J(e.$slots, "default", { key: 1 }) : kr("", !0);
}
const np = /* @__PURE__ */ _e(tp, [["render", rp]]), ip = ["href"], sp = {
  __name: "Link",
  props: {
    href: {
      type: String,
      required: !1,
      default: "#"
    },
    method: {
      type: String,
      required: !1,
      default: "GET"
    },
    data: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    headers: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    replace: {
      type: Boolean,
      required: !1,
      default: !1
    },
    confirmDanger: {
      type: [Boolean, String],
      required: !1,
      default: !1
    },
    confirm: {
      type: [Boolean, String],
      required: !1,
      default: (e) => e.confirmDanger
    },
    confirmText: {
      type: String,
      required: !1,
      default: ""
    },
    confirmButton: {
      type: String,
      required: !1,
      default: ""
    },
    cancelButton: {
      type: String,
      required: !1,
      default: ""
    },
    requirePasswordOnce: {
      type: Boolean,
      required: !1,
      default: !1
    },
    requirePassword: {
      type: [Boolean, String],
      required: !1,
      default: (e) => e.requirePasswordOnce
    },
    modal: {
      type: Boolean,
      required: !1,
      default: !1
    },
    slideover: {
      type: Boolean,
      required: !1,
      default: !1
    },
    away: {
      type: Boolean,
      required: !1,
      default: !1
    },
    keepModal: {
      type: Boolean,
      required: !1,
      default: !1
    },
    preserveScroll: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  setup(e) {
    const t = U("stack"), r = y(null), n = e;
    function i() {
      if (r.value = null, !n.confirm)
        return s();
      h.confirm(
        Ss(n.confirm) ? "" : n.confirm,
        n.confirmText,
        n.confirmButton,
        n.cancelButton,
        !!n.requirePassword,
        n.requirePasswordOnce,
        !!n.confirmDanger
      ).then((o) => {
        if (!n.requirePassword) {
          s();
          return;
        }
        o && (r.value = o), s();
      }).catch(() => {
      });
    }
    function s() {
      if (n.away)
        return window.location = n.href;
      const a = t > 0 && n.keepModal;
      if (n.modal && !a)
        return h.modal(n.href);
      if (n.slideover && !a)
        return h.slideover(n.href);
      if (tt(n.href, "#")) {
        if (h.openPreloadedModal(n.href.substring(1)))
          return;
        console.log("No preloaded modal found for " + n.href);
      }
      let l = n.method.trim().toUpperCase();
      const u = {
        ...n.headers
      };
      if (a && (u["X-Splade-Modal"] = h.stackType(t), u["X-Splade-Modal-Target"] = t), n.preserveScroll && (u["X-Splade-Preserve-Scroll"] = !0), l === "GET")
        return n.replace ? h.replace(n.href, u) : h.visit(n.href, u);
      const c = n.data instanceof FormData ? n.data : hn(n.data);
      l !== "POST" && (c.append("_method", l), l = "POST"), r.value && (c.append(se(n.requirePassword) && n.requirePassword ? n.requirePassword : "password", r.value), r.value = null), h.request(n.href, l, c, u, n.replace);
    }
    return (o, a) => (R(), ce("a", {
      href: e.href,
      onClick: js(i, ["exact", "prevent"])
    }, [
      J(o.$slots, "default")
    ], 8, ip));
  }
}, ap = {
  provide() {
    return {
      stack: this.stack
    };
  },
  props: {
    closeButton: {
      type: Boolean,
      required: !1,
      default: !0
    },
    type: {
      type: String,
      required: !0
    },
    stack: {
      type: Number,
      required: !0
    },
    onTopOfStack: {
      type: Boolean,
      required: !1,
      default: !1
    },
    maxWidth: {
      type: String,
      required: !1,
      default: (e) => e.type === "modal" ? "2xl" : "md"
    },
    position: {
      type: String,
      required: !1,
      default: (e) => e.type === "modal" ? "center" : "right"
    },
    name: {
      type: String,
      required: !1,
      default: null
    },
    animate: {
      type: Boolean,
      required: !1,
      default: !0
    }
  },
  emits: ["close"],
  data() {
    return {
      staticAnimate: !0,
      isOpen: !1
    };
  },
  mounted() {
    this.staticAnimate = this.animate, this.setIsOpen(!0);
  },
  methods: {
    emitClose() {
      this.$emit("close");
    },
    close() {
      this.setIsOpen(!1);
    },
    setIsOpen(e) {
      e || (this.staticAnimate = !0), this.isOpen = e;
    }
  },
  render() {
    return this.$slots.default({
      type: this.type,
      isOpen: this.isOpen,
      setIsOpen: this.setIsOpen,
      close: this.close,
      stack: this.stack,
      onTopOfStack: this.onTopOfStack,
      maxWidth: this.maxWidth,
      emitClose: this.emitClose,
      closeButton: this.closeButton,
      animate: this.staticAnimate,
      position: this.position,
      // These HeadlessUI exports will be removed in v1.0
      Dialog: tn,
      DialogPanel: rn,
      TransitionRoot: ut,
      TransitionChild: lt
    });
  }
}, op = {
  __name: "PreloadedModal",
  props: {
    name: {
      type: String,
      required: !0
    },
    html: {
      type: String,
      required: !0
    },
    type: {
      type: String,
      required: !1,
      default: "modal"
    },
    opened: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  setup(e) {
    const t = e;
    return h.registerPreloadedModal(t.name, t.html, t.type), t.opened && h.openPreloadedModal(t.name), () => {
    };
  }
}, lp = {
  components: { Render: ue },
  props: {
    name: {
      type: String,
      required: !0
    },
    on: {
      type: Array,
      required: !0
    },
    url: {
      type: String,
      required: !1,
      default() {
        return h.isSsr ? "" : window.location.href;
      }
    },
    poll: {
      type: Number,
      required: !1,
      default: null
    },
    passthrough: {
      type: Object,
      required: !1,
      default() {
        return {};
      }
    }
  },
  emits: ["loaded"],
  data() {
    return {
      html: null,
      loading: !1
    };
  },
  mounted() {
    this.on.forEach((e) => {
      this.$splade.on(e, this.request);
    }), this.poll && setTimeout(() => {
      this.request();
    }, this.poll);
  },
  methods: {
    async request() {
      this.loading = !0;
      const e = h.isSsr ? 0 : window.scrollY;
      h.rehydrate(this.url, this.name).then((t) => {
        this.html = t.data.html, this.loading = !1, this.$emit("loaded"), h.isSsr || this.$nextTick(() => window.scrollTo(0, e)), this.poll && setTimeout(() => {
          this.request();
        }, this.poll);
      });
    }
  }
};
function up(e, t, r, n, i, s) {
  const o = jr("Render");
  return i.html ? (R(), K(o, {
    key: 0,
    html: i.html,
    passthrough: r.passthrough
  }, null, 8, ["html", "passthrough"])) : i.loading && e.$slots.placeholder ? J(e.$slots, "placeholder", { key: 1 }) : J(e.$slots, "default", { key: 2 });
}
const cp = /* @__PURE__ */ _e(lp, [["render", up]]), dp = {
  props: {
    script: {
      type: String,
      required: !0
    }
  },
  mounted() {
    var e = new Function("obj", "with (obj) { " + this.script + "}");
    e = e.bind(this, this), e(this.script);
  },
  render() {
    return "";
  }
};
function fp(e, t) {
  var r = -1, n = Ht(e) ? Array(e.length) : [];
  return Dr(e, function(i, s, o) {
    n[++r] = t(i, s, o);
  }), n;
}
function Es(e, t) {
  var r = M(e) ? Ri : fp;
  return r(e, _t(t));
}
const pp = {
  inject: ["stack"],
  props: {
    choices: {
      type: [Boolean, Object],
      required: !1,
      default: !1
    },
    jsChoicesOptions: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    multiple: {
      type: Boolean,
      required: !1,
      default: !1
    },
    modelValue: {
      type: [String, Number, Array],
      required: !1
    },
    placeholder: {
      type: [Boolean, Object],
      required: !1,
      default: !1
    },
    dusk: {
      type: String,
      required: !1,
      default: null
    },
    remoteUrl: {
      type: String,
      required: !1,
      default: null
    },
    optionValue: {
      type: String,
      required: !1,
      default: null
    },
    optionLabel: {
      type: String,
      required: !1,
      default: null
    },
    remoteRoot: {
      type: String,
      required: !1,
      default: null
    },
    selectFirstRemoteOption: {
      type: Boolean,
      required: !1,
      default: !1
    },
    resetOnNewRemoteUrl: {
      type: Boolean,
      required: !1,
      default: !1
    }
  },
  emits: ["update:modelValue"],
  data() {
    return {
      choicesInstance: null,
      element: null,
      placeholderText: null,
      headlessListener: null,
      selectChangeListener: null,
      selectShowDropdownListener: null,
      loading: !1
    };
  },
  computed: {
    /*
     * Returns a boolean whether a selection has been made.
     */
    hasSelection() {
      return this.multiple ? Array.isArray(this.modelValue) ? this.modelValue.length > 0 : !1 : !(this.modelValue === null || this.modelValue === "" || this.modelValue === void 0);
    }
  },
  watch: {
    /*
     * When the model value changes, and it's a new
     * section, apply it to the Choices instance.
     */
    modelValue(e, t) {
      if (!this.choicesInstance && this.multiple && M(e)) {
        const r = e.filter((n) => n !== "" && n !== null && n !== void 0);
        if (JSON.stringify(r) != JSON.stringify(e)) {
          this.$emit("update:modelValue", r);
          return;
        }
      }
      if (this.choicesInstance) {
        if (JSON.stringify(e) == JSON.stringify(t))
          return;
        this.setValueOnChoices(e);
      }
    },
    remoteUrl: {
      handler() {
        this.loadRemoteOptions();
      }
    }
  },
  mounted() {
    if (this.element = this.$refs.select.querySelector("select"), this.choices)
      return this.initChoices(this.element).then(() => {
        this.loadRemoteOptions();
      });
    this.stack > 0 && this.element.addEventListener("change", () => {
      this.element.blur();
    }), this.loadRemoteOptions();
  },
  /*
   * Destroy the Choices.js instance to prevent memory leaks.
   */
  beforeUnmount() {
    this.destroyChoicesInstance();
  },
  methods: {
    async setOptionsFromRemote(e) {
      this.destroyChoicesInstance();
      let t = [];
      this.placeholder && t.push(this.placeholder), t = this.normalizeOptions(e, t);
      var r, n = this.element.options.length - 1;
      for (r = n; r >= 0; r--)
        this.element.remove(r);
      let i = !1;
      if (te(t, (s) => {
        var o = document.createElement("option");
        o.value = s.value, o.text = s.label, s.value === `${this.modelValue}` && s.value !== "" && (i = !0), s.disabled && (o.disabled = s.disabled), s.placeholder && (o.placeholder = s.placeholder), this.element.appendChild(o);
      }), this.resetOnNewRemoteUrl && (i = !1), !i && this.selectFirstRemoteOption) {
        const s = this.placeholder ? t[1] : t[0];
        s && (this.$emit("update:modelValue", this.multiple ? [s.value] : s.value), await this.$nextTick(), i = !0);
      }
      if (i || this.$emit("update:modelValue", this.multiple ? [] : ""), this.choices)
        return this.initChoices(this.element).then(() => {
          this.loading = !1;
        });
      i ? this.element.value = this.modelValue : this.$nextTick(() => {
        this.element.selectedIndex = 0;
      });
    },
    /*
     * Loads the options from a remote URL. It removes all current options from the select
     * element, and then adds the new options. If the components uses Choices.js,
     * it will first destroy the instance and then re-initialize it.
     */
    loadRemoteOptions() {
      this.remoteUrl && (this.loading = !0, ne({
        url: this.remoteUrl,
        method: "GET",
        headers: {
          Accept: "application/json"
        }
      }).then((e) => {
        this.setOptionsFromRemote(this.remoteRoot ? be(e.data, this.remoteRoot) : e.data);
      }).catch(() => {
        this.setOptionsFromRemote([]);
      }).finally(() => {
        this.loading = !1;
      }));
    },
    /**
     * Removes the event listeners and then destroys the Choices.js instance.
     */
    destroyChoicesInstance() {
      var e;
      this.choices && this.choicesInstance && (this.headlessListener && ((e = document.querySelector("#headlessui-portal-root")) == null || e.removeEventListener("click", this.headlessListener, { capture: !0 }), this.headlessListener = null), this.selectChangeListener && this.element.removeEventListener("change", this.selectChangeListener), this.selectShowDropdownListener && this.element.removeEventListener("showDropdown", this.selectShowDropdownListener), this.choicesInstance.destroy(), this.choicesInstance = null);
    },
    /**
     * Transforms the options from the remote URL into an array of objects.
     */
    normalizeOptions(e, t) {
      const r = M(e);
      if (!r && Y(e))
        if (this.optionValue && this.optionLabel) {
          let n = be(e, this.optionValue);
          se(n) || (n = `${n}`), t.push({
            value: n,
            label: be(e, this.optionLabel)
          });
        } else
          te(e, (n, i) => {
            se(i) || (i = `${i}`), t.push({ label: n, value: i });
          });
      else
        r && e.forEach((n) => {
          this.normalizeOptions(n, t);
        });
      return t;
    },
    /*
     * Set the given value on the Choices.js instance.
     */
    setValueOnChoices(e) {
      Array.isArray(e) && (e = Es(e, (t) => `${t}`), this.choicesInstance.removeActiveItems()), e == null ? e = "" : Array.isArray(e) || (e = `${e}`), this.choicesInstance.setChoiceByValue(e), this.updateHasSelectionAttribute(), this.handlePlaceholderVisibility();
    },
    /*
     * Returns the internal Choices.js item that is currently selected.
     */
    getItemOfCurrentModel() {
      const e = this.modelValue;
      return pn(this.choicesInstance._store.choices, (t) => t.value == e);
    },
    /*
     * This method handles the visibility of the placeholder
     * and applies some additional minor styling.
     */
    handlePlaceholderVisibility() {
      if (!this.multiple)
        return;
      const e = this.choicesInstance.containerInner.element.querySelector(
        "input.choices__input"
      );
      this.placeholderText = e.placeholder ? e.placeholder : this.placeholderText;
      const t = this.choicesInstance.getValue().length;
      e.placeholder = t ? "" : this.placeholderText ? this.placeholderText : "", e.style.minWidth = "0", e.style.width = t ? "1px" : "auto", e.style.paddingTop = t ? "0px" : "1px", e.style.paddingBottom = t ? "0px" : "1px";
    },
    /*
     * Instantiate Choices.js with the combined PHP and JS options.
     */
    initChoices(e) {
      return new Promise((t) => {
        const r = Array.from(
          e.querySelectorAll("option:not([placeholder])")
        ).length, n = this;
        import("choices.js").then((i) => {
          const s = Object.assign({}, this.choices, this.jsChoicesOptions, {
            callbackOnInit: function() {
              const o = this;
              n.stack > 0 && (n.headlessListener = function(a) {
                if (!n.choicesInstance)
                  return;
                const l = n.choicesInstance.dropdown.isActive, u = n.choicesInstance.containerOuter.element.contains(a.target);
                !l && u ? n.choicesInstance.showDropdown() : l && !u && n.choicesInstance.hideDropdown();
              }, document.querySelector("#headlessui-portal-root").addEventListener("click", n.headlessListener, { capture: !0 })), o.containerInner.element.setAttribute(
                "data-select-name",
                e.name
              ), e.hasAttribute("dusk") && e.removeAttribute("dusk"), n.dusk && (o.containerInner.element.setAttribute("dusk", n.dusk), o.choiceList.element.setAttribute("dusk", `${n.dusk}-listbox`)), n.selectChangeListener = function() {
                let a = o.getValue(!0);
                if (a == null && (a = ""), n.$emit("update:modelValue", a), !n.multiple || r < 1)
                  return;
                o.getValue().length >= r && o.hideDropdown();
              }, e.addEventListener("change", n.selectChangeListener), o.containerInner.element.addEventListener("hideDropdownFromDusk", function() {
                o.hideDropdown();
              }), n.selectShowDropdownListener = function() {
                if (n.multiple || !n.modelValue)
                  return;
                const a = n.getItemOfCurrentModel(), l = o.dropdown.element.querySelector(
                  `.choices__item[data-id="${a.id}"]`
                );
                o.choiceList.scrollToChildElement(l, 1), o._highlightChoice(l);
              }, e.addEventListener("showDropdown", n.selectShowDropdownListener), n.choicesInstance = o, n.setValueOnChoices(n.modelValue), t();
            }
          });
          new i.default(e, s);
        });
      });
    },
    /*
     * Update the 'data-has-selection' attribute based on the current selection.
     */
    updateHasSelectionAttribute() {
      this.choicesInstance.containerInner.element.setAttribute(
        "data-has-selection",
        this.hasSelection
      );
    }
  }
}, hp = { ref: "select" };
function mp(e, t, r, n, i, s) {
  return R(), ce("div", hp, [
    J(e.$slots, "default", { loading: i.loading })
  ], 512);
}
const vp = /* @__PURE__ */ _e(pp, [["render", mp]]);
function si(e) {
  return new TextDecoder().decode(
    Uint8Array.from(atob(e), (t) => t.charCodeAt(0))
  );
}
function gp(e, t) {
  const r = setInterval(t, e);
  yr(() => clearInterval(r)), t();
}
const yp = {
  name: "SpladeSetup",
  inheritAttrs: !1,
  props: {
    source: { type: String, required: !0 },
    payload: { type: String, required: !0 },
    label: { type: String, default: "SpladeSetup" },
    data: null,
    form: null
  },
  setup(e, { slots: t }) {
    const r = U("$splade"), n = U("stack", 0), i = ci(null), s = y(!1), o = [];
    return N(() => {
      let a = "decode";
      try {
        const l = si(e.source), u = JSON.parse(si(e.payload)), c = {
          ref: y,
          reactive: ui,
          computed: x,
          watch: ke,
          $splade: r,
          server: u,
          stores: e,
          onActive: (p) => o.push(p)
        };
        if (a = "compile", !l.trim())
          throw new Error("Missing <x-slot:code>");
        const f = new Function(
          ...Object.keys(c),
          `"use strict";
` + l
        );
        a = "setup";
        const m = f(...Object.values(c));
        if (!m || Object.getPrototypeOf(m) !== Object.prototype)
          throw new TypeError(
            "Return a plain object synchronously"
          );
        i.value = Rs(m), s.value = !0;
      } catch (l) {
        console.error(`[${e.label}] ${a} failed`, l);
      }
    }), Bs(() => {
      s.value = !0;
    }), Ms(() => {
      s.value = !1;
    }), ke(
      () => s.value && !!i.value && r.currentStack.value === n,
      (a, l, u) => {
        if (!a)
          return;
        const c = Ds();
        u(() => c.stop());
        try {
          c.run(() => {
            const f = new AbortController();
            yr(() => f.abort());
            for (const m of o)
              m({
                signal: f.signal,
                every: gp,
                cleanup: yr
              });
          });
        } catch (f) {
          c.stop(), console.error(`[${e.label}] onActive failed`, f);
        }
      },
      { flush: "post" }
    ), () => {
      var a;
      return i.value ? (a = t.default) == null ? void 0 : a.call(t, i.value) : null;
    };
  }
}, bp = {
  inject: ["stack"],
  render() {
    const e = h.validationErrors(this.stack), t = h.flashData(this.stack), r = h.sharedData.value, n = $s(e, (i) => i.join(`
`));
    return this.$slots.default({
      flash: t,
      errors: n,
      rawErrors: e,
      shared: r,
      hasError(i) {
        return i in e;
      },
      hasFlash(i) {
        return z(t, i);
      },
      hasShared(i) {
        return z(r, i);
      },
      hasErrors: Object.keys(e).length > 0
    });
  }
};
function wp(e, t, r) {
  e = Qr(e), t = Yt(t);
  var n = e.length;
  r = r === void 0 ? n : Os(fn(r), 0, n);
  var i = r;
  return r -= t.length, r >= 0 && e.slice(r, i) == t;
}
function Sp(e, t) {
  var r = [];
  return Dr(e, function(n, i, s) {
    t(n, i, s) && r.push(n);
  }), r;
}
function $p(e, t) {
  var r = M(e) ? vs : Sp;
  return r(e, _t(t));
}
function ai(e, t) {
  return ir(e, t);
}
const Op = {
  inject: ["stack"],
  props: {
    spladeId: {
      type: String,
      required: !0
    },
    baseUrl: {
      type: String,
      required: !1,
      default() {
        return window.location.pathname;
      }
    },
    striped: {
      type: Boolean,
      required: !1,
      default: !1
    },
    columns: {
      type: Object,
      required: !0
    },
    defaultVisibleToggleableColumns: {
      type: Array,
      required: !0
    },
    searchDebounce: {
      type: Number,
      required: !1,
      default: 350
    },
    itemsOnThisPage: {
      type: Number,
      required: !1,
      default: 0
    },
    itemsOnAllPages: {
      type: Number,
      required: !1,
      default: 0
    },
    paginationScroll: {
      type: String,
      required: !1,
      default: "top"
    }
  },
  data() {
    return {
      selectedItems: [],
      visibleColumns: [],
      forcedVisibleSearchInputs: [],
      debounceUpdateQuery: null,
      isLoading: !1,
      processingAction: !1
    };
  },
  computed: {
    /**
     * Returns a boolean whether the currently toggled columns
     * differ from the default set of visible columns.
     */
    columnsAreToggled() {
      return !ai(this.visibleColumns, this.defaultVisibleToggleableColumns);
    },
    /*
     * Returns a boolean whether there are Search Inputs visible
     * that are not (yet) in the query string.
     */
    hasForcedVisibleSearchInputs() {
      return this.forcedVisibleSearchInputs.length > 0;
    },
    allItemsFromAllPagesAreSelected() {
      return this.selectedItems.length === 1 && this.selectedItems[0] === "*";
    },
    allVisibleItemsAreSelected() {
      const e = this.selectedItems.length;
      return e === 1 && this.selectedItems[0] === "*" || e > 0 && e === this.itemsOnThisPage;
    },
    hasSelectedItems() {
      return this.selectedItems.length > 0;
    },
    totalSelectedItems() {
      const e = this.selectedItems.length;
      return e === 1 && this.selectedItems[0] === "*" ? this.itemsOnAllPages : e;
    },
    scrollToHeadRememberKey() {
      return `spladeTableScrollToHead-${this.spladeId}`;
    }
  },
  created() {
    this.debounceUpdateQuery = er(function(e, t, r) {
      this.updateQuery(e, t, r);
    }, this.searchDebounce);
  },
  mounted() {
    const e = this.getCurrentQuery(), t = e.columns || [];
    te(e, (r, n) => {
      if (tt(n, "filter[") && !r) {
        const i = n.split("["), s = i[1].substring(0, i[1].length - 1);
        this.forcedVisibleSearchInputs = [...this.forcedVisibleSearchInputs, s];
      }
    }), t.length === 0 ? this.visibleColumns = this.defaultVisibleToggleableColumns : this.visibleColumns = t, h.restore(this.scrollToHeadRememberKey) && this.$nextTick(() => {
      document.querySelector(`div[data-splade-id="${this.spladeId}"]`).scrollIntoView({
        behavior: "smooth",
        block: "start",
        inline: "nearest"
      });
    }), h.forget(this.scrollToHeadRememberKey);
  },
  methods: {
    navigate(e, t) {
      const r = {
        "X-Splade-Modal": h.stackType(this.stack),
        "X-Splade-Modal-Target": this.stack,
        "X-Splade-Prevent-View-Transition": !0
      };
      (this.paginationScroll !== "top" || !t) && (r["X-Splade-Preserve-Scroll"] = !0), h.request(e, "GET", {}, r, !1).then(() => {
        !h.isSsr && this.paginationScroll === "head" && t && h.remember(this.scrollToHeadRememberKey, !0);
      });
    },
    visitLink(e, t, r) {
      var n, i;
      if (!(((n = r == null ? void 0 : r.target) == null ? void 0 : n.tagName) === "A" || ((i = r == null ? void 0 : r.target) == null ? void 0 : i.tagName) === "BUTTON"))
        return t === "modal" ? h.modal(e) : t === "slideover" ? h.slideover(e) : h.visit(e);
    },
    /**
     * Resets the table to its initial state.
     */
    reset() {
      this.forcedVisibleSearchInputs = [], this.visibleColumns = this.defaultVisibleToggleableColumns;
      let e = this.getCurrentQuery();
      e.columns = [], e.page = null, e.perPage = null, e.sort = null, te(e, (t, r) => {
        tt(r, "filter[") && (e[r] = null);
      }), this.visitWithQueryObject(e, null, !0);
    },
    /*
     * Returns a boolean whether the given key is visible.
     */
    columnIsVisible(e) {
      return this.visibleColumns.includes(e);
    },
    /*
     * Toggles the column key.
     */
    toggleColumn(e) {
      const t = !this.columnIsVisible(e), r = $p(this.columns, (i) => i.can_be_hidden ? i.key === e ? t : this.visibleColumns.includes(i.key) : !0);
      let n = Es(r, (i) => i.key).sort();
      ai(n, this.defaultVisibleToggleableColumns) && (n = []), this.visibleColumns = n.length === 0 ? this.defaultVisibleToggleableColumns : n, this.updateQuery("columns", n, null, !1);
    },
    /**
     * Removes the key from being forcefully visible, and sets the value to null.
     */
    disableSearchInput(e) {
      this.forcedVisibleSearchInputs = this.forcedVisibleSearchInputs.filter((t) => t != e), this.updateQuery(`filter[${e}]`, null);
    },
    /*
     * Forces the given Search Input key to be visible, and focuses the input element.
     */
    showSearchInput(e) {
      this.forcedVisibleSearchInputs = [...this.forcedVisibleSearchInputs, e], $e(() => {
        document.querySelector(`[name="searchInput-${e}"]`).focus();
      });
    },
    /*
     * Returns a boolean whether the key should be visible.
     */
    isForcedVisible(e) {
      return this.forcedVisibleSearchInputs.includes(e);
    },
    /*
     * Parses the window's current query as an object.
     */
    getCurrentQuery() {
      const e = window.location.search;
      if (!e)
        return {};
      let t = {};
      return e.substring(1).split("&").forEach((r) => {
        const n = decodeURIComponent(r).split("=");
        let i = n[0];
        if (!wp(i, "]")) {
          t[i] = n[1];
          return;
        }
        const s = i.split("["), o = s[1].substring(0, s[1].length - 1);
        parseInt(o) == o ? (i = s[0], M(t[i]) || (t[i] = []), t[i].push(n[1])) : t[i] = n[1];
      }), t;
    },
    /*
     * Update the current query
     */
    updateQuery(e, t, r, n) {
      typeof n > "u" && (n = !0);
      let i = this.getCurrentQuery();
      i[e] = t, (tt(e, "perPage") || tt(e, "filter[")) && delete i.page, this.visitWithQueryObject(i, r, n);
    },
    visitWithQueryObject(e, t, r) {
      var l;
      typeof r > "u" && (r = !0);
      let n = {};
      te(e, (u, c) => {
        if (!M(u)) {
          n[c] = u;
          return;
        }
        u.length !== 0 && u.forEach((f, m) => {
          n[`${c}[${m}]`] = f;
        });
      });
      let i = "";
      te(n, (u, c) => {
        u === null || u === [] || (i && (i += "&"), i += `${c}=${u}`);
      }), i && (i = "?" + i);
      const s = this.baseUrl + i;
      if (!r)
        return this.stack > 0 ? void 0 : h.replaceUrlOfCurrentPage(s);
      this.isLoading = !0;
      let o = null;
      typeof t < "u" && t && (o = (l = document.querySelector(`[name="${t.name}"]`)) == null ? void 0 : l.value);
      const a = this.stack > 0 ? {
        "X-Splade-Modal": h.stackType(this.stack),
        "X-Splade-Modal-Target": this.stack
      } : {};
      h.replace(s, a).then(() => {
        this.isLoading = !1, typeof t < "u" && t && $e(() => {
          const u = document.querySelector(`[name="${t.name}"]`);
          u.focus(), o && (u.value = o);
        });
      });
    },
    async performBulkAction(e, t, r, n, i, s) {
      typeof s > "u" && (s = !1);
      let o = null;
      if (t)
        try {
          o = await h.confirm(t === !0 ? "" : t, r, n, i, !!s);
        } catch {
          return !1;
        }
      this.isLoading = !0;
      const a = { ids: this.selectedItems };
      if (s) {
        const l = se(s) && s ? s : "password";
        a[l] = o;
      }
      h.request(e, "POST", a, {}, !1).then((l) => {
        l.data;
      }).catch(() => {
        this.isLoading = !1;
      });
    },
    setSelectedItems(e) {
      this.selectedItems = M(e) ? e : [];
    },
    itemIsSelected(e) {
      return this.selectedItems.length == 1 && this.selectedItems[0] == "*" ? !0 : this.selectedItems.includes(e);
    },
    setSelectedItem(e, t) {
      t ? this.selectedItems.push(e) : this.selectedItems = this.selectedItems.filter((r) => r !== e);
    }
  },
  render() {
    return this.$slots.default({
      columnIsVisible: this.columnIsVisible,
      columnsAreToggled: this.columnsAreToggled,
      debounceUpdateQuery: this.debounceUpdateQuery,
      disableSearchInput: this.disableSearchInput,
      hasForcedVisibleSearchInputs: this.hasForcedVisibleSearchInputs,
      isForcedVisible: this.isForcedVisible,
      reset: this.reset,
      showSearchInput: this.showSearchInput,
      striped: this.striped,
      toggleColumn: this.toggleColumn,
      updateQuery: this.updateQuery,
      navigate: this.navigate,
      visit: this.visitLink,
      totalSelectedItems: this.totalSelectedItems,
      allItemsFromAllPagesAreSelected: this.allItemsFromAllPagesAreSelected,
      allVisibleItemsAreSelected: this.allVisibleItemsAreSelected,
      hasSelectedItems: this.hasSelectedItems,
      setSelectedItems: this.setSelectedItems,
      itemIsSelected: this.itemIsSelected,
      setSelectedItem: this.setSelectedItem,
      performBulkAction: this.performBulkAction,
      processingAction: this.processingAction,
      isLoading: this.isLoading
    });
  }
}, Ep = {
  inheritAttrs: !1,
  data() {
    return {
      isMounted: !1,
      Teleport: li
    };
  },
  /*
   * Only render the Teleport component after this component is mounted.
   * Otherwise, the target won't be available in the DOM yet.
   */
  mounted() {
    this.isMounted = !0;
  }
};
function Tp(e, t, r, n, i, s) {
  return Ns((R(), K(Vs(i.isMounted ? i.Teleport : "div"), Us(Hs(e.$attrs)), {
    default: di(() => [
      J(e.$slots, "default")
    ]),
    _: 3
  }, 16)), [
    [Ws, i.isMounted]
  ]);
}
const xp = /* @__PURE__ */ _e(Ep, [["render", Tp]]), _p = {
  props: {
    autosize: {
      type: Boolean,
      required: !1,
      default: !1
    },
    modelValue: {
      type: [String, Number],
      required: !1
    }
  },
  data() {
    return {
      autosizeInstance: null,
      element: null
    };
  },
  watch: {
    modelValue() {
      !this.autosize || !this.autosizeInstance || import("autosize").then((e) => {
        $e(() => e.default.update(this.element));
      });
    }
  },
  mounted() {
    this.element = this.$refs.textarea.querySelector("textarea"), this.autosize && import("autosize").then((e) => {
      this.autosizeInstance = e.default(this.element);
    });
  },
  /*
   * Destroy the Autsize instance to prevent memory leaks.
   */
  beforeUnmount() {
    this.autosize && this.autosizeInstance && import("autosize").then((e) => {
      e.default.destroy(this.element);
    });
  }
}, Ap = { ref: "textarea" };
function Ip(e, t, r, n, i, s) {
  return R(), ce("div", Ap, [
    J(e.$slots, "default")
  ], 512);
}
const Pp = /* @__PURE__ */ _e(_p, [["render", Ip]]), qp = {
  props: {
    toastKey: {
      type: Number,
      required: !0
    },
    autoDismiss: {
      type: Number,
      required: !1,
      default: 0
    }
  },
  emits: ["dismiss"],
  data() {
    return {
      show: !0
    };
  },
  mounted() {
    this.autoDismiss && setTimeout(() => {
      this.setShow(!1);
    }, this.autoDismiss * 1e3);
  },
  methods: {
    setShow(e) {
      this.show = e;
    },
    emitDismiss() {
      this.$emit("dismiss");
    }
  },
  render() {
    return this.$slots.default({
      key: this.toastKey,
      show: this.show,
      setShow: this.setShow,
      emitDismiss: this.emitDismiss,
      // These HeadlessUI exports will be removed in v1.0
      TransitionRoot: ut,
      TransitionChild: lt
    });
  }
}, Cp = [
  "left-top",
  "center-top",
  "right-top",
  "left-center",
  "center-center",
  "right-center",
  "left-bottom",
  "center-bottom",
  "right-bottom"
], Fp = {
  computed: {
    /*
     * Retrieves the toasts from the Splade instance.
     */
    toasts: function() {
      return h.toastsReversed.value;
    },
    /*
     * Determine whether a backdrop should be shown.
     */
    hasBackdrop: function() {
      return h.toasts.value.filter((e) => !e.dismissed && e.backdrop && e.html).length > 0;
    }
  },
  methods: {
    dismissToast(e) {
      h.dismissToast(e);
    }
  },
  render() {
    return this.$slots.default({
      positions: Cp,
      toasts: this.toasts,
      dismissToast: this.dismissToast,
      hasBackdrop: this.hasBackdrop,
      Render: ue,
      // These HeadlessUI exports will be removed in v1.0
      TransitionRoot: ut,
      TransitionChild: lt
    });
  }
}, kp = {
  props: {
    default: {
      type: Object,
      required: !0
    }
  },
  data() {
    return {
      toggles: { ...this.default }
    };
  },
  methods: {
    toggled(e) {
      return this.toggles[e] ?? !1;
    },
    toggle(e) {
      this.setToggle(e, !this.toggled(e));
    },
    setToggle(e, t) {
      this.toggles[e] = t;
    }
  },
  render() {
    const e = this;
    return this.$slots.default(
      new Proxy(
        {},
        {
          ownKeys() {
            return Object.keys(e.toggles);
          },
          get(t, r) {
            const n = Object.keys(e.toggles);
            if (n.length === 1 && hs(n) === "default") {
              if (r === "toggled")
                return e.toggled("default");
              if (r === "setToggle")
                return (i) => {
                  e.setToggle("default", i);
                };
              if (r === "toggle")
                return () => {
                  e.toggle("default");
                };
            }
            return r === "setToggle" ? (i, s) => {
              e.setToggle(i, s);
            } : r === "toggle" ? (i) => {
              e.toggle(i);
            } : e.toggled(r);
          }
        }
      )
    );
  }
}, Lp = {
  render() {
    return this.$slots.default({
      TransitionRoot: ut,
      TransitionChild: lt
    });
  }
}, jp = {
  props: {
    backendRoute: {
      type: String,
      required: !0
    },
    default: {
      type: Object,
      required: !1,
      default: () => ({})
    },
    initialInstance: {
      type: String,
      required: !0
    },
    initialSignature: {
      type: String,
      required: !0
    },
    methods: {
      type: Array,
      required: !0
    },
    originalUrl: {
      type: String,
      required: !0
    },
    verb: {
      type: String,
      required: !0
    }
  },
  emits: ["success", "error"],
  data() {
    return {
      instance: this.initialInstance,
      signature: this.initialSignature,
      values: Object.assign({}, this.default)
    };
  },
  render() {
    const e = this, t = {
      props: new Proxy(this.values, {
        ownKeys: function() {
          return Object.keys(e.values);
        },
        get: (r, n) => be(e.values, n),
        set: (r, n, i) => {
          St(e.values, n, i);
        }
      })
    };
    return this.methods.forEach((r) => {
      t[r] = async (...n) => {
        n.length === 1 && be(n, "0._vts") && (n = []);
        let i = null;
        try {
          i = await ne.post(this.backendRoute, {
            instance: this.instance,
            signature: this.signature,
            url: this.originalUrl,
            verb: this.verb,
            props: this.values,
            method: r,
            data: n
          }, { headers: {
            "X-Requested-With": "XMLHttpRequest",
            Accept: "text/html, application/xhtml+xml"
          } }), this.$emit("success", i.data);
        } catch (s) {
          this.$emit("error", s.response.data), h.onServerError(s.response.data);
          return;
        }
        return this.instance = i.data.instance, this.signature = i.data.signature, te(i.data.data, (s, o) => {
          St(this.values, o, s);
        }), i.data.redirect ? h.visit(i.data.redirect) : (i.data.toasts.forEach((s) => {
          h.pushToast(s);
        }), i.data.result);
      };
    }), this.$slots.default(t);
  }
}, Rp = {
  created: (e, t) => {
    if (h.isSsr)
      return;
    const r = `preserveScroll-${t.arg}`, n = h.restore(r);
    n && $e(() => {
      typeof e.scrollTo == "function" ? e.scrollTo(n.left, n.top) : (e.scrollTop = n.top, e.scrollLeft = n.left);
    });
    const i = function() {
      h.remember(r, {
        top: e.scrollTop,
        left: e.scrollLeft
      });
    };
    e.addEventListener("scroll", er(i, 100)), i();
  }
}, Fr = {
  /**
   * Inject the default Progress Bar CSS into the HTML Head.
   */
  injectCSS(e) {
    const t = document.createElement("style");
    t.type = "text/css", t.textContent = `
    #nprogress {
      pointer-events: none;
    }
    #nprogress .bar {
      background: ${e};
      position: fixed;
      z-index: 1031;
      top: 0;
      left: 0;
      width: 100%;
      height: 2px;
    }
    #nprogress .peg {
      display: block;
      position: absolute;
      right: 0px;
      width: 100px;
      height: 100%;
      box-shadow: 0 0 10px ${e}, 0 0 5px ${e};
      opacity: 1.0;
      -webkit-transform: rotate(3deg) translate(0px, -4px);
          -ms-transform: rotate(3deg) translate(0px, -4px);
              transform: rotate(3deg) translate(0px, -4px);
    }
    #nprogress .spinner {
      display: block;
      position: fixed;
      z-index: 1031;
      top: 15px;
      right: 15px;
    }
    #nprogress .spinner-icon {
      width: 18px;
      height: 18px;
      box-sizing: border-box;
      border: solid 2px transparent;
      border-top-color: ${e};
      border-left-color: ${e};
      border-radius: 50%;
      -webkit-animation: nprogress-spinner 400ms linear infinite;
              animation: nprogress-spinner 400ms linear infinite;
    }
    .nprogress-custom-parent {
      overflow: hidden;
      position: relative;
    }
    .nprogress-custom-parent #nprogress .spinner,
    .nprogress-custom-parent #nprogress .bar {
      position: absolute;
    }
    @-webkit-keyframes nprogress-spinner {
      0%   { -webkit-transform: rotate(0deg); }
      100% { -webkit-transform: rotate(360deg); }
    }
    @keyframes nprogress-spinner {
      0%   { transform: rotate(0deg); }
      100% { transform: rotate(360deg); }
    }
  `, document.head.appendChild(t);
  },
  timeout: null,
  /**
   * Starts the progress bar with the configured timeout.
   */
  start(e, t, r) {
    Fr.timeout = setTimeout(() => r.start(), t);
  },
  /**
   * Updates the progress bar to the percentage from the event.
   */
  progress(e, t) {
    t.isStarted() && e.detail.progress.percentage && t.set(Math.max(t.status, e.detail.progress.percentage / 100 * 0.9));
  },
  /**
   * Clears the timeout and hides the bar.
   */
  stop(e, t) {
    clearTimeout(Fr.timeout), t.done(), t.remove();
  },
  /**
   * Initializes the progress bar and registers event listeners for Splade request events.
   */
  init(e) {
    const t = this;
    import("nprogress").then((r) => {
      let n = 0;
      document.addEventListener("splade:internal:request", (s) => {
        n++, n === 1 && t.start(s, e.delay, r.default);
      });
      const i = (s) => {
        n--, n === 0 ? t.stop(s, r.default) : n < 0 && (n = 0);
      };
      document.addEventListener("splade:internal:request-progress", (s) => t.progress(s, r.default)), document.addEventListener("splade:internal:request-response", (s) => i(s)), document.addEventListener("splade:internal:request-error", (s) => i(s)), r.default.configure({ showSpinner: e.spinner }), e.css && this.injectCSS(e.color);
    });
  }
}, Np = {
  /**
   * Registers all Splade components and makes the configured
   * options and the Splade core globally available.
   */
  install: (e, t) => {
    t = t || {}, t.max_keep_alive = z(t, "max_keep_alive") ? t.max_keep_alive : 0, t.prefix = z(t, "prefix") ? t.prefix : "Splade", t.transform_anchors = z(t, "transform_anchors") ? t.transform_anchors : !1, t.link_component = z(t, "link_component") ? t.link_component : "Link", t.progress_bar = z(t, "progress_bar") ? t.progress_bar : !1, t.components = z(t, "components") ? t.components : {}, t.view_transitions = z(t, "view_transitions") ? t.view_transitions : !1, t.suppress_compile_errors = z(t, "suppress_compile_errors") ? t.suppress_compile_errors : !1;
    const r = t.prefix;
    if (e.component(`${r}Button`, Jl).component(`${r}Confirm`, Uu).component(`${r}DataStores`, Ju).component(`${r}Data`, Ku).component(`${r}Defer`, uc).component(`${r}Dialog`, cc).component(`${r}Dropdown`, md).component(`${r}DynamicHtml`, vd).component(`${r}Errors`, gd).component(`${r}Event`, yd).component(`${r}File`, Uf).component(`${r}Flash`, Hf).component(`${r}Form`, zf).component(`${r}Input`, Jf).component(`${r}JoditEditor`, ep).component(`${r}VueBridge`, jp).component(`${r}Lazy`, np).component(`${r}Modal`, ap).component(`${r}OnClickOutside`, as).component(`${r}PreloadedModal`, op).component(`${r}Rehydrate`, cp).component(`${r}Render`, ue).component(`${r}Script`, dp).component(`${r}Select`, vp).component(`${r}Setup`, yp).component(`${r}State`, bp).component(`${r}Table`, Op).component(`${r}Teleport`, xp).component(`${r}Textarea`, Pp).component(`${r}Toast`, qp).component(`${r}Toasts`, Fp).component(`${r}Toggle`, kp).component(`${r}Transition`, Lp).component(t.link_component, sp).directive(`${r}PreserveScroll`, Rp), Object.defineProperty(e.config.globalProperties, "$splade", { get: () => h }), Object.defineProperty(e.config.globalProperties, "$spladeOptions", { get: () => Object.assign({}, { ...t }) }), e.provide("$splade", e.config.globalProperties.$splade), e.provide("$spladeOptions", e.config.globalProperties.$spladeOptions), t.progress_bar) {
      const n = {
        delay: 250,
        color: "#4B5563",
        css: !0,
        spinner: !1
      };
      Y(t.progress_bar) || (t.progress_bar = {}), ["delay", "color", "css", "spinner"].forEach((i) => {
        z(t.progress_bar, i) || (t.progress_bar[i] = n[i]);
      }), Fr.init(t.progress_bar);
    }
    t.suppress_compile_errors && (e.config.compilerOptions.onError = (n) => {
      import("./CompilerErrorMessages-6b34f14b.js").then((i) => {
        console.error({
          message: i.default[n.code] || "Unknown compiler error",
          lineNumber: n.lineNumber,
          compileError: n
        });
      });
    }), te(t.components, (n, i) => {
      e.component(i, n);
    });
  }
};
function Vp(e, t, r) {
  const n = {};
  process.argv.slice(2).forEach((s) => {
    const o = s.replace(/^-+/, "").split("=");
    n[o[0]] = o.length === 2 ? o[1] : !0;
  });
  const i = n.port || 9e3;
  e(async (s, o) => {
    if (s.method == "POST") {
      let a = "";
      s.on("data", (l) => a += l), s.on("end", async () => {
        const l = JSON.parse(a), u = r({
          components: l.components,
          initialDynamics: l.dynamics,
          initialHtml: l.html,
          initialSpladeData: l.splade
        }), c = await t(u);
        o.writeHead(200, { "Content-Type": "application/json", Server: "Splade SSR" }), o.write(JSON.stringify({ body: c })), o.end();
      });
    }
  }).listen(i, () => console.log(`Splade SSR server started on port ${i}.`));
}
export {
  h as Splade,
  Ko as SpladeApp,
  Np as SpladePlugin,
  Dp as renderSpladeApp,
  Vp as startServer
};
