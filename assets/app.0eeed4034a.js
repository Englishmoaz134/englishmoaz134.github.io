(function () {
  const n = document.createElement("link").relList;
  if (n && n.supports && n.supports("modulepreload")) return;
  for (const l of document.querySelectorAll('link[rel="modulepreload"]')) r(l);
  new MutationObserver((l) => {
    for (const i of l)
      if (i.type === "childList")
        for (const a of i.addedNodes)
          a.tagName === "LINK" && a.rel === "modulepreload" && r(a);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(l) {
    const i = {};
    return (
      l.integrity && (i.integrity = l.integrity),
      l.referrerPolicy && (i.referrerPolicy = l.referrerPolicy),
      l.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : l.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function r(l) {
    if (l.ep) return;
    l.ep = !0;
    const i = t(l);
    fetch(l.href, i);
  }
})();
function Xc(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var Po = { exports: {} },
  ws = {},
  zo = { exports: {} },
  q = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var dr = Symbol.for("react.element"),
  Gc = Symbol.for("react.portal"),
  Zc = Symbol.for("react.fragment"),
  ed = Symbol.for("react.strict_mode"),
  nd = Symbol.for("react.profiler"),
  td = Symbol.for("react.provider"),
  rd = Symbol.for("react.context"),
  sd = Symbol.for("react.forward_ref"),
  ld = Symbol.for("react.suspense"),
  id = Symbol.for("react.memo"),
  ad = Symbol.for("react.lazy"),
  ca = Symbol.iterator;
function od(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (ca && e[ca]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var Mo = {
    isMounted: function () {
      return !1;
    },
    enqueueForceUpdate: function () {},
    enqueueReplaceState: function () {},
    enqueueSetState: function () {}
  },
  Ro = Object.assign,
  To = {};
function Nt(e, n, t) {
  ((this.props = e),
    (this.context = n),
    (this.refs = To),
    (this.updater = t || Mo));
}
Nt.prototype.isReactComponent = {};
Nt.prototype.setState = function (e, n) {
  if (typeof e != "object" && typeof e != "function" && e != null)
    throw Error(
      "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
    );
  this.updater.enqueueSetState(this, e, n, "setState");
};
Nt.prototype.forceUpdate = function (e) {
  this.updater.enqueueForceUpdate(this, e, "forceUpdate");
};
function Ao() {}
Ao.prototype = Nt.prototype;
function pi(e, n, t) {
  ((this.props = e),
    (this.context = n),
    (this.refs = To),
    (this.updater = t || Mo));
}
var mi = (pi.prototype = new Ao());
mi.constructor = pi;
Ro(mi, Nt.prototype);
mi.isPureReactComponent = !0;
var da = Array.isArray,
  Fo = Object.prototype.hasOwnProperty,
  hi = { current: null },
  Oo = { key: !0, ref: !0, __self: !0, __source: !0 };
function qo(e, n, t) {
  var r,
    l = {},
    i = null,
    a = null;
  if (n != null)
    for (r in (n.ref !== void 0 && (a = n.ref),
    n.key !== void 0 && (i = "" + n.key),
    n))
      Fo.call(n, r) && !Oo.hasOwnProperty(r) && (l[r] = n[r]);
  var o = arguments.length - 2;
  if (o === 1) l.children = t;
  else if (1 < o) {
    for (var u = Array(o), c = 0; c < o; c++) u[c] = arguments[c + 2];
    l.children = u;
  }
  if (e && e.defaultProps)
    for (r in ((o = e.defaultProps), o)) l[r] === void 0 && (l[r] = o[r]);
  return {
    $$typeof: dr,
    type: e,
    key: i,
    ref: a,
    props: l,
    _owner: hi.current
  };
}
function ud(e, n) {
  return {
    $$typeof: dr,
    type: e.type,
    key: n,
    ref: e.ref,
    props: e.props,
    _owner: e._owner
  };
}
function vi(e) {
  return typeof e == "object" && e !== null && e.$$typeof === dr;
}
function cd(e) {
  var n = { "=": "=0", ":": "=2" };
  return (
    "$" +
    e.replace(/[=:]/g, function (t) {
      return n[t];
    })
  );
}
var fa = /\/+/g;
function Bs(e, n) {
  return typeof e == "object" && e !== null && e.key != null
    ? cd("" + e.key)
    : n.toString(36);
}
function Or(e, n, t, r, l) {
  var i = typeof e;
  (i === "undefined" || i === "boolean") && (e = null);
  var a = !1;
  if (e === null) a = !0;
  else
    switch (i) {
      case "string":
      case "number":
        a = !0;
        break;
      case "object":
        switch (e.$$typeof) {
          case dr:
          case Gc:
            a = !0;
        }
    }
  if (a)
    return (
      (a = e),
      (l = l(a)),
      (e = r === "" ? "." + Bs(a, 0) : r),
      da(l)
        ? ((t = ""),
          e != null && (t = e.replace(fa, "$&/") + "/"),
          Or(l, n, t, "", function (c) {
            return c;
          }))
        : l != null &&
          (vi(l) &&
            (l = ud(
              l,
              t +
                (!l.key || (a && a.key === l.key)
                  ? ""
                  : ("" + l.key).replace(fa, "$&/") + "/") +
                e,
            )),
          n.push(l)),
      1
    );
  if (((a = 0), (r = r === "" ? "." : r + ":"), da(e)))
    for (var o = 0; o < e.length; o++) {
      i = e[o];
      var u = r + Bs(i, o);
      a += Or(i, n, t, u, l);
    }
  else if (((u = od(e)), typeof u == "function"))
    for (e = u.call(e), o = 0; !(i = e.next()).done;)
      ((i = i.value), (u = r + Bs(i, o++)), (a += Or(i, n, t, u, l)));
  else if (i === "object")
    throw (
      (n = String(e)),
      Error(
        "Objects are not valid as a React child (found: " +
          (n === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : n) +
          "). If you meant to render a collection of children, use an array instead.",
      )
    );
  return a;
}
function gr(e, n, t) {
  if (e == null) return e;
  var r = [],
    l = 0;
  return (
    Or(e, r, "", "", function (i) {
      return n.call(t, i, l++);
    }),
    r
  );
}
function dd(e) {
  if (e._status === -1) {
    var n = e._result;
    ((n = n()),
      n.then(
        function (t) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 1), (e._result = t));
        },
        function (t) {
          (e._status === 0 || e._status === -1) &&
            ((e._status = 2), (e._result = t));
        },
      ),
      e._status === -1 && ((e._status = 0), (e._result = n)));
  }
  if (e._status === 1) return e._result.default;
  throw e._result;
}
var ve = { current: null },
  qr = { transition: null },
  fd = {
    ReactCurrentDispatcher: ve,
    ReactCurrentBatchConfig: qr,
    ReactCurrentOwner: hi
  };
function Do() {
  throw Error("act(...) is not supported in production builds of React.");
}
q.Children = {
  map: gr,
  forEach: function (e, n, t) {
    gr(
      e,
      function () {
        n.apply(this, arguments);
      },
      t,
    );
  },
  count: function (e) {
    var n = 0;
    return (
      gr(e, function () {
        n++;
      }),
      n
    );
  },
  toArray: function (e) {
    return (
      gr(e, function (n) {
        return n;
      }) || []
    );
  },
  only: function (e) {
    if (!vi(e))
      throw Error(
        "React.Children.only expected to receive a single React element child.",
      );
    return e;
  }
};
q.Component = Nt;
q.Fragment = Zc;
q.Profiler = nd;
q.PureComponent = pi;
q.StrictMode = ed;
q.Suspense = ld;
q.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = fd;
q.act = Do;
q.cloneElement = function (e, n, t) {
  if (e == null)
    throw Error(
      "React.cloneElement(...): The argument must be a React element, but you passed " +
        e +
        ".",
    );
  var r = Ro({}, e.props),
    l = e.key,
    i = e.ref,
    a = e._owner;
  if (n != null) {
    if (
      (n.ref !== void 0 && ((i = n.ref), (a = hi.current)),
      n.key !== void 0 && (l = "" + n.key),
      e.type && e.type.defaultProps)
    )
      var o = e.type.defaultProps;
    for (u in n)
      Fo.call(n, u) &&
        !Oo.hasOwnProperty(u) &&
        (r[u] = n[u] === void 0 && o !== void 0 ? o[u] : n[u]);
  }
  var u = arguments.length - 2;
  if (u === 1) r.children = t;
  else if (1 < u) {
    o = Array(u);
    for (var c = 0; c < u; c++) o[c] = arguments[c + 2];
    r.children = o;
  }
  return { $$typeof: dr, type: e.type, key: l, ref: i, props: r, _owner: a };
};
q.createContext = function (e) {
  return (
    (e = {
      $$typeof: rd,
      _currentValue: e,
      _currentValue2: e,
      _threadCount: 0,
      Provider: null,
      Consumer: null,
      _defaultValue: null,
      _globalName: null
    }),
    (e.Provider = { $$typeof: td, _context: e }),
    (e.Consumer = e)
  );
};
q.createElement = qo;
q.createFactory = function (e) {
  var n = qo.bind(null, e);
  return ((n.type = e), n);
};
q.createRef = function () {
  return { current: null };
};
q.forwardRef = function (e) {
  return { $$typeof: sd, render: e };
};
q.isValidElement = vi;
q.lazy = function (e) {
  return { $$typeof: ad, _payload: { _status: -1, _result: e }, _init: dd };
};
q.memo = function (e, n) {
  return { $$typeof: id, type: e, compare: n === void 0 ? null : n };
};
q.startTransition = function (e) {
  var n = qr.transition;
  qr.transition = {};
  try {
    e();
  } finally {
    qr.transition = n;
  }
};
q.unstable_act = Do;
q.useCallback = function (e, n) {
  return ve.current.useCallback(e, n);
};
q.useContext = function (e) {
  return ve.current.useContext(e);
};
q.useDebugValue = function () {};
q.useDeferredValue = function (e) {
  return ve.current.useDeferredValue(e);
};
q.useEffect = function (e, n) {
  return ve.current.useEffect(e, n);
};
q.useId = function () {
  return ve.current.useId();
};
q.useImperativeHandle = function (e, n, t) {
  return ve.current.useImperativeHandle(e, n, t);
};
q.useInsertionEffect = function (e, n) {
  return ve.current.useInsertionEffect(e, n);
};
q.useLayoutEffect = function (e, n) {
  return ve.current.useLayoutEffect(e, n);
};
q.useMemo = function (e, n) {
  return ve.current.useMemo(e, n);
};
q.useReducer = function (e, n, t) {
  return ve.current.useReducer(e, n, t);
};
q.useRef = function (e) {
  return ve.current.useRef(e);
};
q.useState = function (e) {
  return ve.current.useState(e);
};
q.useSyncExternalStore = function (e, n, t) {
  return ve.current.useSyncExternalStore(e, n, t);
};
q.useTransition = function () {
  return ve.current.useTransition();
};
q.version = "18.3.1";
zo.exports = q;
var R = zo.exports;
const Kr = Xc(R);
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var pd = R,
  md = Symbol.for("react.element"),
  hd = Symbol.for("react.fragment"),
  vd = Object.prototype.hasOwnProperty,
  yd = pd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
  gd = { key: !0, ref: !0, __self: !0, __source: !0 };
function Io(e, n, t) {
  var r,
    l = {},
    i = null,
    a = null;
  (t !== void 0 && (i = "" + t),
    n.key !== void 0 && (i = "" + n.key),
    n.ref !== void 0 && (a = n.ref));
  for (r in n) vd.call(n, r) && !gd.hasOwnProperty(r) && (l[r] = n[r]);
  if (e && e.defaultProps)
    for (r in ((n = e.defaultProps), n)) l[r] === void 0 && (l[r] = n[r]);
  return {
    $$typeof: md,
    type: e,
    key: i,
    ref: a,
    props: l,
    _owner: yd.current
  };
}
ws.Fragment = hd;
ws.jsx = Io;
ws.jsxs = Io;
Po.exports = ws;
var s = Po.exports,
  $o = { exports: {} },
  Le = {},
  Bo = { exports: {} },
  Uo = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ (function (e) {
  function n(z, A) {
    var O = z.length;
    z.push(A);
    e: for (; 0 < O;) {
      var Y = (O - 1) >>> 1,
        re = z[Y];
      if (0 < l(re, A)) ((z[Y] = A), (z[O] = re), (O = Y));
      else break e;
    }
  }
  function t(z) {
    return z.length === 0 ? null : z[0];
  }
  function r(z) {
    if (z.length === 0) return null;
    var A = z[0],
      O = z.pop();
    if (O !== A) {
      z[0] = O;
      e: for (var Y = 0, re = z.length, vr = re >>> 1; Y < vr;) {
        var zn = 2 * (Y + 1) - 1,
          $s = z[zn],
          Mn = zn + 1,
          yr = z[Mn];
        if (0 > l($s, O))
          Mn < re && 0 > l(yr, $s)
            ? ((z[Y] = yr), (z[Mn] = O), (Y = Mn))
            : ((z[Y] = $s), (z[zn] = O), (Y = zn));
        else if (Mn < re && 0 > l(yr, O)) ((z[Y] = yr), (z[Mn] = O), (Y = Mn));
        else break e;
      }
    }
    return A;
  }
  function l(z, A) {
    var O = z.sortIndex - A.sortIndex;
    return O !== 0 ? O : z.id - A.id;
  }
  if (typeof performance == "object" && typeof performance.now == "function") {
    var i = performance;
    e.unstable_now = function () {
      return i.now();
    };
  } else {
    var a = Date,
      o = a.now();
    e.unstable_now = function () {
      return a.now() - o;
    };
  }
  var u = [],
    c = [],
    v = 1,
    h = null,
    f = 3,
    y = !1,
    w = !1,
    N = !1,
    T = typeof setTimeout == "function" ? setTimeout : null,
    p = typeof clearTimeout == "function" ? clearTimeout : null,
    d = typeof setImmediate < "u" ? setImmediate : null;
  typeof navigator < "u" &&
    navigator.scheduling !== void 0 &&
    navigator.scheduling.isInputPending !== void 0 &&
    navigator.scheduling.isInputPending.bind(navigator.scheduling);
  function m(z) {
    for (var A = t(c); A !== null;) {
      if (A.callback === null) r(c);
      else if (A.startTime <= z)
        (r(c), (A.sortIndex = A.expirationTime), n(u, A));
      else break;
      A = t(c);
    }
  }
  function S(z) {
    if (((N = !1), m(z), !w))
      if (t(u) !== null) ((w = !0), Ds(L));
      else {
        var A = t(c);
        A !== null && Is(S, A.startTime - z);
      }
  }
  function L(z, A) {
    ((w = !1), N && ((N = !1), p(E), (E = -1)), (y = !0));
    var O = f;
    try {
      for (
        m(A), h = t(u);
        h !== null && (!(h.expirationTime > A) || (z && !F()));
      ) {
        var Y = h.callback;
        if (typeof Y == "function") {
          ((h.callback = null), (f = h.priorityLevel));
          var re = Y(h.expirationTime <= A);
          ((A = e.unstable_now()),
            typeof re == "function" ? (h.callback = re) : h === t(u) && r(u),
            m(A));
        } else r(u);
        h = t(u);
      }
      if (h !== null) var vr = !0;
      else {
        var zn = t(c);
        (zn !== null && Is(S, zn.startTime - A), (vr = !1));
      }
      return vr;
    } finally {
      ((h = null), (f = O), (y = !1));
    }
  }
  var j = !1,
    k = null,
    E = -1,
    g = 5,
    _ = -1;
  function F() {
    return !(e.unstable_now() - _ < g);
  }
  function b() {
    if (k !== null) {
      var z = e.unstable_now();
      _ = z;
      var A = !0;
      try {
        A = k(!0, z);
      } finally {
        A ? te() : ((j = !1), (k = null));
      }
    } else j = !1;
  }
  var te;
  if (typeof d == "function")
    te = function () {
      d(b);
    };
  else if (typeof MessageChannel < "u") {
    var be = new MessageChannel(),
      Pn = be.port2;
    ((be.port1.onmessage = b),
      (te = function () {
        Pn.postMessage(null);
      }));
  } else
    te = function () {
      T(b, 0);
    };
  function Ds(z) {
    ((k = z), j || ((j = !0), te()));
  }
  function Is(z, A) {
    E = T(function () {
      z(e.unstable_now());
    }, A);
  }
  ((e.unstable_IdlePriority = 5),
    (e.unstable_ImmediatePriority = 1),
    (e.unstable_LowPriority = 4),
    (e.unstable_NormalPriority = 3),
    (e.unstable_Profiling = null),
    (e.unstable_UserBlockingPriority = 2),
    (e.unstable_cancelCallback = function (z) {
      z.callback = null;
    }),
    (e.unstable_continueExecution = function () {
      w || y || ((w = !0), Ds(L));
    }),
    (e.unstable_forceFrameRate = function (z) {
      0 > z || 125 < z
        ? console.error(
            "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
          )
        : (g = 0 < z ? Math.floor(1e3 / z) : 5);
    }),
    (e.unstable_getCurrentPriorityLevel = function () {
      return f;
    }),
    (e.unstable_getFirstCallbackNode = function () {
      return t(u);
    }),
    (e.unstable_next = function (z) {
      switch (f) {
        case 1:
        case 2:
        case 3:
          var A = 3;
          break;
        default:
          A = f;
      }
      var O = f;
      f = A;
      try {
        return z();
      } finally {
        f = O;
      }
    }),
    (e.unstable_pauseExecution = function () {}),
    (e.unstable_requestPaint = function () {}),
    (e.unstable_runWithPriority = function (z, A) {
      switch (z) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          z = 3;
      }
      var O = f;
      f = z;
      try {
        return A();
      } finally {
        f = O;
      }
    }),
    (e.unstable_scheduleCallback = function (z, A, O) {
      var Y = e.unstable_now();
      switch (
        (typeof O == "object" && O !== null
          ? ((O = O.delay), (O = typeof O == "number" && 0 < O ? Y + O : Y))
          : (O = Y),
        z)
      ) {
        case 1:
          var re = -1;
          break;
        case 2:
          re = 250;
          break;
        case 5:
          re = 1073741823;
          break;
        case 4:
          re = 1e4;
          break;
        default:
          re = 5e3;
      }
      return (
        (re = O + re),
        (z = {
          id: v++,
          callback: A,
          priorityLevel: z,
          startTime: O,
          expirationTime: re,
          sortIndex: -1
        }),
        O > Y
          ? ((z.sortIndex = O),
            n(c, z),
            t(u) === null &&
              z === t(c) &&
              (N ? (p(E), (E = -1)) : (N = !0), Is(S, O - Y)))
          : ((z.sortIndex = re), n(u, z), w || y || ((w = !0), Ds(L))),
        z
      );
    }),
    (e.unstable_shouldYield = F),
    (e.unstable_wrapCallback = function (z) {
      var A = f;
      return function () {
        var O = f;
        f = A;
        try {
          return z.apply(this, arguments);
        } finally {
          f = O;
        }
      };
    }));
})(Uo);
Bo.exports = Uo;
var xd = Bo.exports;
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var jd = R,
  _e = xd;
function C(e) {
  for (
    var n = "https://reactjs.org/docs/error-decoder.html?invariant=" + e, t = 1;
    t < arguments.length;
    t++
  )
    n += "&args[]=" + encodeURIComponent(arguments[t]);
  return (
    "Minified React error #" +
    e +
    "; visit " +
    n +
    " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
  );
}
var Vo = new Set(),
  Jt = {};
function Hn(e, n) {
  (pt(e, n), pt(e + "Capture", n));
}
function pt(e, n) {
  for (Jt[e] = n, e = 0; e < n.length; e++) Vo.add(n[e]);
}
var tn = !(
    typeof window > "u" ||
    typeof window.document > "u" ||
    typeof window.document.createElement > "u"
  ),
  jl = Object.prototype.hasOwnProperty,
  wd =
    /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
  pa = {},
  ma = {};
function Nd(e) {
  return jl.call(ma, e)
    ? !0
    : jl.call(pa, e)
      ? !1
      : wd.test(e)
        ? (ma[e] = !0)
        : ((pa[e] = !0), !1);
}
function kd(e, n, t, r) {
  if (t !== null && t.type === 0) return !1;
  switch (typeof n) {
    case "function":
    case "symbol":
      return !0;
    case "boolean":
      return r
        ? !1
        : t !== null
          ? !t.acceptsBooleans
          : ((e = e.toLowerCase().slice(0, 5)), e !== "data-" && e !== "aria-");
    default:
      return !1;
  }
}
function Sd(e, n, t, r) {
  if (n === null || typeof n > "u" || kd(e, n, t, r)) return !0;
  if (r) return !1;
  if (t !== null)
    switch (t.type) {
      case 3:
        return !n;
      case 4:
        return n === !1;
      case 5:
        return isNaN(n);
      case 6:
        return isNaN(n) || 1 > n;
    }
  return !1;
}
function ye(e, n, t, r, l, i, a) {
  ((this.acceptsBooleans = n === 2 || n === 3 || n === 4),
    (this.attributeName = r),
    (this.attributeNamespace = l),
    (this.mustUseProperty = t),
    (this.propertyName = e),
    (this.type = n),
    (this.sanitizeURL = i),
    (this.removeEmptyString = a));
}
var oe = {};
"children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
  .split(" ")
  .forEach(function (e) {
    oe[e] = new ye(e, 0, !1, e, null, !1, !1);
  });
[
  ["acceptCharset", "accept-charset"],
  ["className", "class"],
  ["htmlFor", "for"],
  ["httpEquiv", "http-equiv"]
].forEach(function (e) {
  var n = e[0];
  oe[n] = new ye(n, 1, !1, e[1], null, !1, !1);
});
["contentEditable", "draggable", "spellCheck", "value"].forEach(function (e) {
  oe[e] = new ye(e, 2, !1, e.toLowerCase(), null, !1, !1);
});
[
  "autoReverse",
  "externalResourcesRequired",
  "focusable",
  "preserveAlpha"
].forEach(function (e) {
  oe[e] = new ye(e, 2, !1, e, null, !1, !1);
});
"allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
  .split(" ")
  .forEach(function (e) {
    oe[e] = new ye(e, 3, !1, e.toLowerCase(), null, !1, !1);
  });
["checked", "multiple", "muted", "selected"].forEach(function (e) {
  oe[e] = new ye(e, 3, !0, e, null, !1, !1);
});
["capture", "download"].forEach(function (e) {
  oe[e] = new ye(e, 4, !1, e, null, !1, !1);
});
["cols", "rows", "size", "span"].forEach(function (e) {
  oe[e] = new ye(e, 6, !1, e, null, !1, !1);
});
["rowSpan", "start"].forEach(function (e) {
  oe[e] = new ye(e, 5, !1, e.toLowerCase(), null, !1, !1);
});
var yi = /[\-:]([a-z])/g;
function gi(e) {
  return e[1].toUpperCase();
}
"accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
  .split(" ")
  .forEach(function (e) {
    var n = e.replace(yi, gi);
    oe[n] = new ye(n, 1, !1, e, null, !1, !1);
  });
"xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
  .split(" ")
  .forEach(function (e) {
    var n = e.replace(yi, gi);
    oe[n] = new ye(n, 1, !1, e, "http://www.w3.org/1999/xlink", !1, !1);
  });
["xml:base", "xml:lang", "xml:space"].forEach(function (e) {
  var n = e.replace(yi, gi);
  oe[n] = new ye(n, 1, !1, e, "http://www.w3.org/XML/1998/namespace", !1, !1);
});
["tabIndex", "crossOrigin"].forEach(function (e) {
  oe[e] = new ye(e, 1, !1, e.toLowerCase(), null, !1, !1);
});
oe.xlinkHref = new ye(
  "xlinkHref",
  1,
  !1,
  "xlink:href",
  "http://www.w3.org/1999/xlink",
  !0,
  !1,
);
["src", "href", "action", "formAction"].forEach(function (e) {
  oe[e] = new ye(e, 1, !1, e.toLowerCase(), null, !0, !0);
});
function xi(e, n, t, r) {
  var l = oe.hasOwnProperty(n) ? oe[n] : null;
  (l !== null
    ? l.type !== 0
    : r ||
      !(2 < n.length) ||
      (n[0] !== "o" && n[0] !== "O") ||
      (n[1] !== "n" && n[1] !== "N")) &&
    (Sd(n, t, l, r) && (t = null),
    r || l === null
      ? Nd(n) && (t === null ? e.removeAttribute(n) : e.setAttribute(n, "" + t))
      : l.mustUseProperty
        ? (e[l.propertyName] = t === null ? (l.type === 3 ? !1 : "") : t)
        : ((n = l.attributeName),
          (r = l.attributeNamespace),
          t === null
            ? e.removeAttribute(n)
            : ((l = l.type),
              (t = l === 3 || (l === 4 && t === !0) ? "" : "" + t),
              r ? e.setAttributeNS(r, n, t) : e.setAttribute(n, t))));
}
var on = jd.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
  xr = Symbol.for("react.element"),
  bn = Symbol.for("react.portal"),
  Yn = Symbol.for("react.fragment"),
  ji = Symbol.for("react.strict_mode"),
  wl = Symbol.for("react.profiler"),
  Wo = Symbol.for("react.provider"),
  Ho = Symbol.for("react.context"),
  wi = Symbol.for("react.forward_ref"),
  Nl = Symbol.for("react.suspense"),
  kl = Symbol.for("react.suspense_list"),
  Ni = Symbol.for("react.memo"),
  cn = Symbol.for("react.lazy"),
  Qo = Symbol.for("react.offscreen"),
  ha = Symbol.iterator;
function Ct(e) {
  return e === null || typeof e != "object"
    ? null
    : ((e = (ha && e[ha]) || e["@@iterator"]),
      typeof e == "function" ? e : null);
}
var J = Object.assign,
  Us;
function At(e) {
  if (Us === void 0)
    try {
      throw Error();
    } catch (t) {
      var n = t.stack.trim().match(/\n( *(at )?)/);
      Us = (n && n[1]) || "";
    }
  return (
    `
` +
    Us +
    e
  );
}
var Vs = !1;
function Ws(e, n) {
  if (!e || Vs) return "";
  Vs = !0;
  var t = Error.prepareStackTrace;
  Error.prepareStackTrace = void 0;
  try {
    if (n)
      if (
        ((n = function () {
          throw Error();
        }),
        Object.defineProperty(n.prototype, "props", {
          set: function () {
            throw Error();
          }
        }),
        typeof Reflect == "object" && Reflect.construct)
      ) {
        try {
          Reflect.construct(n, []);
        } catch (c) {
          var r = c;
        }
        Reflect.construct(e, [], n);
      } else {
        try {
          n.call();
        } catch (c) {
          r = c;
        }
        e.call(n.prototype);
      }
    else {
      try {
        throw Error();
      } catch (c) {
        r = c;
      }
      e();
    }
  } catch (c) {
    if (c && r && typeof c.stack == "string") {
      for (
        var l = c.stack.split(`
`),
          i = r.stack.split(`
`),
          a = l.length - 1,
          o = i.length - 1;
        1 <= a && 0 <= o && l[a] !== i[o];
      )
        o--;
      for (; 1 <= a && 0 <= o; a--, o--)
        if (l[a] !== i[o]) {
          if (a !== 1 || o !== 1)
            do
              if ((a--, o--, 0 > o || l[a] !== i[o])) {
                var u =
                  `
` + l[a].replace(" at new ", " at ");
                return (
                  e.displayName &&
                    u.includes("<anonymous>") &&
                    (u = u.replace("<anonymous>", e.displayName)),
                  u
                );
              }
            while (1 <= a && 0 <= o);
          break;
        }
    }
  } finally {
    ((Vs = !1), (Error.prepareStackTrace = t));
  }
  return (e = e ? e.displayName || e.name : "") ? At(e) : "";
}
function Ed(e) {
  switch (e.tag) {
    case 5:
      return At(e.type);
    case 16:
      return At("Lazy");
    case 13:
      return At("Suspense");
    case 19:
      return At("SuspenseList");
    case 0:
    case 2:
    case 15:
      return ((e = Ws(e.type, !1)), e);
    case 11:
      return ((e = Ws(e.type.render, !1)), e);
    case 1:
      return ((e = Ws(e.type, !0)), e);
    default:
      return "";
  }
}
function Sl(e) {
  if (e == null) return null;
  if (typeof e == "function") return e.displayName || e.name || null;
  if (typeof e == "string") return e;
  switch (e) {
    case Yn:
      return "Fragment";
    case bn:
      return "Portal";
    case wl:
      return "Profiler";
    case ji:
      return "StrictMode";
    case Nl:
      return "Suspense";
    case kl:
      return "SuspenseList";
  }
  if (typeof e == "object")
    switch (e.$$typeof) {
      case Ho:
        return (e.displayName || "Context") + ".Consumer";
      case Wo:
        return (e._context.displayName || "Context") + ".Provider";
      case wi:
        var n = e.render;
        return (
          (e = e.displayName),
          e ||
            ((e = n.displayName || n.name || ""),
            (e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")),
          e
        );
      case Ni:
        return (
          (n = e.displayName || null),
          n !== null ? n : Sl(e.type) || "Memo"
        );
      case cn:
        ((n = e._payload), (e = e._init));
        try {
          return Sl(e(n));
        } catch {}
    }
  return null;
}
function Cd(e) {
  var n = e.type;
  switch (e.tag) {
    case 24:
      return "Cache";
    case 9:
      return (n.displayName || "Context") + ".Consumer";
    case 10:
      return (n._context.displayName || "Context") + ".Provider";
    case 18:
      return "DehydratedFragment";
    case 11:
      return (
        (e = n.render),
        (e = e.displayName || e.name || ""),
        n.displayName || (e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef")
      );
    case 7:
      return "Fragment";
    case 5:
      return n;
    case 4:
      return "Portal";
    case 3:
      return "Root";
    case 6:
      return "Text";
    case 16:
      return Sl(n);
    case 8:
      return n === ji ? "StrictMode" : "Mode";
    case 22:
      return "Offscreen";
    case 12:
      return "Profiler";
    case 21:
      return "Scope";
    case 13:
      return "Suspense";
    case 19:
      return "SuspenseList";
    case 25:
      return "TracingMarker";
    case 1:
    case 0:
    case 17:
    case 2:
    case 14:
    case 15:
      if (typeof n == "function") return n.displayName || n.name || null;
      if (typeof n == "string") return n;
  }
  return null;
}
function Sn(e) {
  switch (typeof e) {
    case "boolean":
    case "number":
    case "string":
    case "undefined":
      return e;
    case "object":
      return e;
    default:
      return "";
  }
}
function Jo(e) {
  var n = e.type;
  return (
    (e = e.nodeName) &&
    e.toLowerCase() === "input" &&
    (n === "checkbox" || n === "radio")
  );
}
function _d(e) {
  var n = Jo(e) ? "checked" : "value",
    t = Object.getOwnPropertyDescriptor(e.constructor.prototype, n),
    r = "" + e[n];
  if (
    !e.hasOwnProperty(n) &&
    typeof t < "u" &&
    typeof t.get == "function" &&
    typeof t.set == "function"
  ) {
    var l = t.get,
      i = t.set;
    return (
      Object.defineProperty(e, n, {
        configurable: !0,
        get: function () {
          return l.call(this);
        },
        set: function (a) {
          ((r = "" + a), i.call(this, a));
        }
      }),
      Object.defineProperty(e, n, { enumerable: t.enumerable }),
      {
        getValue: function () {
          return r;
        },
        setValue: function (a) {
          r = "" + a;
        },
        stopTracking: function () {
          ((e._valueTracker = null), delete e[n]);
        }
      }
    );
  }
}
function jr(e) {
  e._valueTracker || (e._valueTracker = _d(e));
}
function Ko(e) {
  if (!e) return !1;
  var n = e._valueTracker;
  if (!n) return !0;
  var t = n.getValue(),
    r = "";
  return (
    e && (r = Jo(e) ? (e.checked ? "true" : "false") : e.value),
    (e = r),
    e !== t ? (n.setValue(e), !0) : !1
  );
}
function br(e) {
  if (((e = e || (typeof document < "u" ? document : void 0)), typeof e > "u"))
    return null;
  try {
    return e.activeElement || e.body;
  } catch {
    return e.body;
  }
}
function El(e, n) {
  var t = n.checked;
  return J({}, n, {
    defaultChecked: void 0,
    defaultValue: void 0,
    value: void 0,
    checked: t ?? e._wrapperState.initialChecked
  });
}
function va(e, n) {
  var t = n.defaultValue == null ? "" : n.defaultValue,
    r = n.checked != null ? n.checked : n.defaultChecked;
  ((t = Sn(n.value != null ? n.value : t)),
    (e._wrapperState = {
      initialChecked: r,
      initialValue: t,
      controlled:
        n.type === "checkbox" || n.type === "radio"
          ? n.checked != null
          : n.value != null
    }));
}
function bo(e, n) {
  ((n = n.checked), n != null && xi(e, "checked", n, !1));
}
function Cl(e, n) {
  bo(e, n);
  var t = Sn(n.value),
    r = n.type;
  if (t != null)
    r === "number"
      ? ((t === 0 && e.value === "") || e.value != t) && (e.value = "" + t)
      : e.value !== "" + t && (e.value = "" + t);
  else if (r === "submit" || r === "reset") {
    e.removeAttribute("value");
    return;
  }
  (n.hasOwnProperty("value")
    ? _l(e, n.type, t)
    : n.hasOwnProperty("defaultValue") && _l(e, n.type, Sn(n.defaultValue)),
    n.checked == null &&
      n.defaultChecked != null &&
      (e.defaultChecked = !!n.defaultChecked));
}
function ya(e, n, t) {
  if (n.hasOwnProperty("value") || n.hasOwnProperty("defaultValue")) {
    var r = n.type;
    if (!(
      (r !== "submit" && r !== "reset") ||
      (n.value !== void 0 && n.value !== null)
    ))
      return;
    ((n = "" + e._wrapperState.initialValue),
      t || n === e.value || (e.value = n),
      (e.defaultValue = n));
  }
  ((t = e.name),
    t !== "" && (e.name = ""),
    (e.defaultChecked = !!e._wrapperState.initialChecked),
    t !== "" && (e.name = t));
}
function _l(e, n, t) {
  (n !== "number" || br(e.ownerDocument) !== e) &&
    (t == null
      ? (e.defaultValue = "" + e._wrapperState.initialValue)
      : e.defaultValue !== "" + t && (e.defaultValue = "" + t));
}
var Ft = Array.isArray;
function at(e, n, t, r) {
  if (((e = e.options), n)) {
    n = {};
    for (var l = 0; l < t.length; l++) n["$" + t[l]] = !0;
    for (t = 0; t < e.length; t++)
      ((l = n.hasOwnProperty("$" + e[t].value)),
        e[t].selected !== l && (e[t].selected = l),
        l && r && (e[t].defaultSelected = !0));
  } else {
    for (t = "" + Sn(t), n = null, l = 0; l < e.length; l++) {
      if (e[l].value === t) {
        ((e[l].selected = !0), r && (e[l].defaultSelected = !0));
        return;
      }
      n !== null || e[l].disabled || (n = e[l]);
    }
    n !== null && (n.selected = !0);
  }
}
function Ll(e, n) {
  if (n.dangerouslySetInnerHTML != null) throw Error(C(91));
  return J({}, n, {
    value: void 0,
    defaultValue: void 0,
    children: "" + e._wrapperState.initialValue
  });
}
function ga(e, n) {
  var t = n.value;
  if (t == null) {
    if (((t = n.children), (n = n.defaultValue), t != null)) {
      if (n != null) throw Error(C(92));
      if (Ft(t)) {
        if (1 < t.length) throw Error(C(93));
        t = t[0];
      }
      n = t;
    }
    (n == null && (n = ""), (t = n));
  }
  e._wrapperState = { initialValue: Sn(t) };
}
function Yo(e, n) {
  var t = Sn(n.value),
    r = Sn(n.defaultValue);
  (t != null &&
    ((t = "" + t),
    t !== e.value && (e.value = t),
    n.defaultValue == null && e.defaultValue !== t && (e.defaultValue = t)),
    r != null && (e.defaultValue = "" + r));
}
function xa(e) {
  var n = e.textContent;
  n === e._wrapperState.initialValue && n !== "" && n !== null && (e.value = n);
}
function Xo(e) {
  switch (e) {
    case "svg":
      return "http://www.w3.org/2000/svg";
    case "math":
      return "http://www.w3.org/1998/Math/MathML";
    default:
      return "http://www.w3.org/1999/xhtml";
  }
}
function Pl(e, n) {
  return e == null || e === "http://www.w3.org/1999/xhtml"
    ? Xo(n)
    : e === "http://www.w3.org/2000/svg" && n === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : e;
}
var wr,
  Go = (function (e) {
    return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
      ? function (n, t, r, l) {
          MSApp.execUnsafeLocalFunction(function () {
            return e(n, t, r, l);
          });
        }
      : e;
  })(function (e, n) {
    if (e.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in e)
      e.innerHTML = n;
    else {
      for (
        wr = wr || document.createElement("div"),
          wr.innerHTML = "<svg>" + n.valueOf().toString() + "</svg>",
          n = wr.firstChild;
        e.firstChild;
      )
        e.removeChild(e.firstChild);
      for (; n.firstChild;) e.appendChild(n.firstChild);
    }
  });
function Kt(e, n) {
  if (n) {
    var t = e.firstChild;
    if (t && t === e.lastChild && t.nodeType === 3) {
      t.nodeValue = n;
      return;
    }
  }
  e.textContent = n;
}
var Dt = {
    animationIterationCount: !0,
    aspectRatio: !0,
    borderImageOutset: !0,
    borderImageSlice: !0,
    borderImageWidth: !0,
    boxFlex: !0,
    boxFlexGroup: !0,
    boxOrdinalGroup: !0,
    columnCount: !0,
    columns: !0,
    flex: !0,
    flexGrow: !0,
    flexPositive: !0,
    flexShrink: !0,
    flexNegative: !0,
    flexOrder: !0,
    gridArea: !0,
    gridRow: !0,
    gridRowEnd: !0,
    gridRowSpan: !0,
    gridRowStart: !0,
    gridColumn: !0,
    gridColumnEnd: !0,
    gridColumnSpan: !0,
    gridColumnStart: !0,
    fontWeight: !0,
    lineClamp: !0,
    lineHeight: !0,
    opacity: !0,
    order: !0,
    orphans: !0,
    tabSize: !0,
    widows: !0,
    zIndex: !0,
    zoom: !0,
    fillOpacity: !0,
    floodOpacity: !0,
    stopOpacity: !0,
    strokeDasharray: !0,
    strokeDashoffset: !0,
    strokeMiterlimit: !0,
    strokeOpacity: !0,
    strokeWidth: !0
  },
  Ld = ["Webkit", "ms", "Moz", "O"];
Object.keys(Dt).forEach(function (e) {
  Ld.forEach(function (n) {
    ((n = n + e.charAt(0).toUpperCase() + e.substring(1)), (Dt[n] = Dt[e]));
  });
});
function Zo(e, n, t) {
  return n == null || typeof n == "boolean" || n === ""
    ? ""
    : t || typeof n != "number" || n === 0 || (Dt.hasOwnProperty(e) && Dt[e])
      ? ("" + n).trim()
      : n + "px";
}
function eu(e, n) {
  e = e.style;
  for (var t in n)
    if (n.hasOwnProperty(t)) {
      var r = t.indexOf("--") === 0,
        l = Zo(t, n[t], r);
      (t === "float" && (t = "cssFloat"), r ? e.setProperty(t, l) : (e[t] = l));
    }
}
var Pd = J(
  { menuitem: !0 },
  {
    area: !0,
    base: !0,
    br: !0,
    col: !0,
    embed: !0,
    hr: !0,
    img: !0,
    input: !0,
    keygen: !0,
    link: !0,
    meta: !0,
    param: !0,
    source: !0,
    track: !0,
    wbr: !0
  },
);
function zl(e, n) {
  if (n) {
    if (Pd[e] && (n.children != null || n.dangerouslySetInnerHTML != null))
      throw Error(C(137, e));
    if (n.dangerouslySetInnerHTML != null) {
      if (n.children != null) throw Error(C(60));
      if (
        typeof n.dangerouslySetInnerHTML != "object" ||
        !("__html" in n.dangerouslySetInnerHTML)
      )
        throw Error(C(61));
    }
    if (n.style != null && typeof n.style != "object") throw Error(C(62));
  }
}
function Ml(e, n) {
  if (e.indexOf("-") === -1) return typeof n.is == "string";
  switch (e) {
    case "annotation-xml":
    case "color-profile":
    case "font-face":
    case "font-face-src":
    case "font-face-uri":
    case "font-face-format":
    case "font-face-name":
    case "missing-glyph":
      return !1;
    default:
      return !0;
  }
}
var Rl = null;
function ki(e) {
  return (
    (e = e.target || e.srcElement || window),
    e.correspondingUseElement && (e = e.correspondingUseElement),
    e.nodeType === 3 ? e.parentNode : e
  );
}
var Tl = null,
  ot = null,
  ut = null;
function ja(e) {
  if ((e = mr(e))) {
    if (typeof Tl != "function") throw Error(C(280));
    var n = e.stateNode;
    n && ((n = Cs(n)), Tl(e.stateNode, e.type, n));
  }
}
function nu(e) {
  ot ? (ut ? ut.push(e) : (ut = [e])) : (ot = e);
}
function tu() {
  if (ot) {
    var e = ot,
      n = ut;
    if (((ut = ot = null), ja(e), n)) for (e = 0; e < n.length; e++) ja(n[e]);
  }
}
function ru(e, n) {
  return e(n);
}
function su() {}
var Hs = !1;
function lu(e, n, t) {
  if (Hs) return e(n, t);
  Hs = !0;
  try {
    return ru(e, n, t);
  } finally {
    ((Hs = !1), (ot !== null || ut !== null) && (su(), tu()));
  }
}
function bt(e, n) {
  var t = e.stateNode;
  if (t === null) return null;
  var r = Cs(t);
  if (r === null) return null;
  t = r[n];
  e: switch (n) {
    case "onClick":
    case "onClickCapture":
    case "onDoubleClick":
    case "onDoubleClickCapture":
    case "onMouseDown":
    case "onMouseDownCapture":
    case "onMouseMove":
    case "onMouseMoveCapture":
    case "onMouseUp":
    case "onMouseUpCapture":
    case "onMouseEnter":
      ((r = !r.disabled) ||
        ((e = e.type),
        (r = !(
          e === "button" ||
          e === "input" ||
          e === "select" ||
          e === "textarea"
        ))),
        (e = !r));
      break e;
    default:
      e = !1;
  }
  if (e) return null;
  if (t && typeof t != "function") throw Error(C(231, n, typeof t));
  return t;
}
var Al = !1;
if (tn)
  try {
    var _t = {};
    (Object.defineProperty(_t, "passive", {
      get: function () {
        Al = !0;
      }
    }),
      window.addEventListener("test", _t, _t),
      window.removeEventListener("test", _t, _t));
  } catch {
    Al = !1;
  }
function zd(e, n, t, r, l, i, a, o, u) {
  var c = Array.prototype.slice.call(arguments, 3);
  try {
    n.apply(t, c);
  } catch (v) {
    this.onError(v);
  }
}
var It = !1,
  Yr = null,
  Xr = !1,
  Fl = null,
  Md = {
    onError: function (e) {
      ((It = !0), (Yr = e));
    }
  };
function Rd(e, n, t, r, l, i, a, o, u) {
  ((It = !1), (Yr = null), zd.apply(Md, arguments));
}
function Td(e, n, t, r, l, i, a, o, u) {
  if ((Rd.apply(this, arguments), It)) {
    if (It) {
      var c = Yr;
      ((It = !1), (Yr = null));
    } else throw Error(C(198));
    Xr || ((Xr = !0), (Fl = c));
  }
}
function Qn(e) {
  var n = e,
    t = e;
  if (e.alternate) for (; n.return;) n = n.return;
  else {
    e = n;
    do ((n = e), n.flags & 4098 && (t = n.return), (e = n.return));
    while (e);
  }
  return n.tag === 3 ? t : null;
}
function iu(e) {
  if (e.tag === 13) {
    var n = e.memoizedState;
    if (
      (n === null && ((e = e.alternate), e !== null && (n = e.memoizedState)),
      n !== null)
    )
      return n.dehydrated;
  }
  return null;
}
function wa(e) {
  if (Qn(e) !== e) throw Error(C(188));
}
function Ad(e) {
  var n = e.alternate;
  if (!n) {
    if (((n = Qn(e)), n === null)) throw Error(C(188));
    return n !== e ? null : e;
  }
  for (var t = e, r = n; ;) {
    var l = t.return;
    if (l === null) break;
    var i = l.alternate;
    if (i === null) {
      if (((r = l.return), r !== null)) {
        t = r;
        continue;
      }
      break;
    }
    if (l.child === i.child) {
      for (i = l.child; i;) {
        if (i === t) return (wa(l), e);
        if (i === r) return (wa(l), n);
        i = i.sibling;
      }
      throw Error(C(188));
    }
    if (t.return !== r.return) ((t = l), (r = i));
    else {
      for (var a = !1, o = l.child; o;) {
        if (o === t) {
          ((a = !0), (t = l), (r = i));
          break;
        }
        if (o === r) {
          ((a = !0), (r = l), (t = i));
          break;
        }
        o = o.sibling;
      }
      if (!a) {
        for (o = i.child; o;) {
          if (o === t) {
            ((a = !0), (t = i), (r = l));
            break;
          }
          if (o === r) {
            ((a = !0), (r = i), (t = l));
            break;
          }
          o = o.sibling;
        }
        if (!a) throw Error(C(189));
      }
    }
    if (t.alternate !== r) throw Error(C(190));
  }
  if (t.tag !== 3) throw Error(C(188));
  return t.stateNode.current === t ? e : n;
}
function au(e) {
  return ((e = Ad(e)), e !== null ? ou(e) : null);
}
function ou(e) {
  if (e.tag === 5 || e.tag === 6) return e;
  for (e = e.child; e !== null;) {
    var n = ou(e);
    if (n !== null) return n;
    e = e.sibling;
  }
  return null;
}
var uu = _e.unstable_scheduleCallback,
  Na = _e.unstable_cancelCallback,
  Fd = _e.unstable_shouldYield,
  Od = _e.unstable_requestPaint,
  X = _e.unstable_now,
  qd = _e.unstable_getCurrentPriorityLevel,
  Si = _e.unstable_ImmediatePriority,
  cu = _e.unstable_UserBlockingPriority,
  Gr = _e.unstable_NormalPriority,
  Dd = _e.unstable_LowPriority,
  du = _e.unstable_IdlePriority,
  Ns = null,
  Je = null;
function Id(e) {
  if (Je && typeof Je.onCommitFiberRoot == "function")
    try {
      Je.onCommitFiberRoot(Ns, e, void 0, (e.current.flags & 128) === 128);
    } catch {}
}
var Be = Math.clz32 ? Math.clz32 : Ud,
  $d = Math.log,
  Bd = Math.LN2;
function Ud(e) {
  return ((e >>>= 0), e === 0 ? 32 : (31 - (($d(e) / Bd) | 0)) | 0);
}
var Nr = 64,
  kr = 4194304;
function Ot(e) {
  switch (e & -e) {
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
      return e & 4194240;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return e & 130023424;
    case 134217728:
      return 134217728;
    case 268435456:
      return 268435456;
    case 536870912:
      return 536870912;
    case 1073741824:
      return 1073741824;
    default:
      return e;
  }
}
function Zr(e, n) {
  var t = e.pendingLanes;
  if (t === 0) return 0;
  var r = 0,
    l = e.suspendedLanes,
    i = e.pingedLanes,
    a = t & 268435455;
  if (a !== 0) {
    var o = a & ~l;
    o !== 0 ? (r = Ot(o)) : ((i &= a), i !== 0 && (r = Ot(i)));
  } else ((a = t & ~l), a !== 0 ? (r = Ot(a)) : i !== 0 && (r = Ot(i)));
  if (r === 0) return 0;
  if (
    n !== 0 &&
    n !== r &&
    !(n & l) &&
    ((l = r & -r), (i = n & -n), l >= i || (l === 16 && (i & 4194240) !== 0))
  )
    return n;
  if ((r & 4 && (r |= t & 16), (n = e.entangledLanes), n !== 0))
    for (e = e.entanglements, n &= r; 0 < n;)
      ((t = 31 - Be(n)), (l = 1 << t), (r |= e[t]), (n &= ~l));
  return r;
}
function Vd(e, n) {
  switch (e) {
    case 1:
    case 2:
    case 4:
      return n + 250;
    case 8:
    case 16:
    case 32:
    case 64:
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
      return n + 5e3;
    case 4194304:
    case 8388608:
    case 16777216:
    case 33554432:
    case 67108864:
      return -1;
    case 134217728:
    case 268435456:
    case 536870912:
    case 1073741824:
      return -1;
    default:
      return -1;
  }
}
function Wd(e, n) {
  for (
    var t = e.suspendedLanes,
      r = e.pingedLanes,
      l = e.expirationTimes,
      i = e.pendingLanes;
    0 < i;
  ) {
    var a = 31 - Be(i),
      o = 1 << a,
      u = l[a];
    (u === -1
      ? (!(o & t) || o & r) && (l[a] = Vd(o, n))
      : u <= n && (e.expiredLanes |= o),
      (i &= ~o));
  }
}
function Ol(e) {
  return (
    (e = e.pendingLanes & -1073741825),
    e !== 0 ? e : e & 1073741824 ? 1073741824 : 0
  );
}
function fu() {
  var e = Nr;
  return ((Nr <<= 1), !(Nr & 4194240) && (Nr = 64), e);
}
function Qs(e) {
  for (var n = [], t = 0; 31 > t; t++) n.push(e);
  return n;
}
function fr(e, n, t) {
  ((e.pendingLanes |= n),
    n !== 536870912 && ((e.suspendedLanes = 0), (e.pingedLanes = 0)),
    (e = e.eventTimes),
    (n = 31 - Be(n)),
    (e[n] = t));
}
function Hd(e, n) {
  var t = e.pendingLanes & ~n;
  ((e.pendingLanes = n),
    (e.suspendedLanes = 0),
    (e.pingedLanes = 0),
    (e.expiredLanes &= n),
    (e.mutableReadLanes &= n),
    (e.entangledLanes &= n),
    (n = e.entanglements));
  var r = e.eventTimes;
  for (e = e.expirationTimes; 0 < t;) {
    var l = 31 - Be(t),
      i = 1 << l;
    ((n[l] = 0), (r[l] = -1), (e[l] = -1), (t &= ~i));
  }
}
function Ei(e, n) {
  var t = (e.entangledLanes |= n);
  for (e = e.entanglements; t;) {
    var r = 31 - Be(t),
      l = 1 << r;
    ((l & n) | (e[r] & n) && (e[r] |= n), (t &= ~l));
  }
}
var $ = 0;
function pu(e) {
  return (
    (e &= -e),
    1 < e ? (4 < e ? (e & 268435455 ? 16 : 536870912) : 4) : 1
  );
}
var mu,
  Ci,
  hu,
  vu,
  yu,
  ql = !1,
  Sr = [],
  vn = null,
  yn = null,
  gn = null,
  Yt = new Map(),
  Xt = new Map(),
  fn = [],
  Qd =
    "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
      " ",
    );
function ka(e, n) {
  switch (e) {
    case "focusin":
    case "focusout":
      vn = null;
      break;
    case "dragenter":
    case "dragleave":
      yn = null;
      break;
    case "mouseover":
    case "mouseout":
      gn = null;
      break;
    case "pointerover":
    case "pointerout":
      Yt.delete(n.pointerId);
      break;
    case "gotpointercapture":
    case "lostpointercapture":
      Xt.delete(n.pointerId);
  }
}
function Lt(e, n, t, r, l, i) {
  return e === null || e.nativeEvent !== i
    ? ((e = {
        blockedOn: n,
        domEventName: t,
        eventSystemFlags: r,
        nativeEvent: i,
        targetContainers: [l]
      }),
      n !== null && ((n = mr(n)), n !== null && Ci(n)),
      e)
    : ((e.eventSystemFlags |= r),
      (n = e.targetContainers),
      l !== null && n.indexOf(l) === -1 && n.push(l),
      e);
}
function Jd(e, n, t, r, l) {
  switch (n) {
    case "focusin":
      return ((vn = Lt(vn, e, n, t, r, l)), !0);
    case "dragenter":
      return ((yn = Lt(yn, e, n, t, r, l)), !0);
    case "mouseover":
      return ((gn = Lt(gn, e, n, t, r, l)), !0);
    case "pointerover":
      var i = l.pointerId;
      return (Yt.set(i, Lt(Yt.get(i) || null, e, n, t, r, l)), !0);
    case "gotpointercapture":
      return (
        (i = l.pointerId),
        Xt.set(i, Lt(Xt.get(i) || null, e, n, t, r, l)),
        !0
      );
  }
  return !1;
}
function gu(e) {
  var n = An(e.target);
  if (n !== null) {
    var t = Qn(n);
    if (t !== null) {
      if (((n = t.tag), n === 13)) {
        if (((n = iu(t)), n !== null)) {
          ((e.blockedOn = n),
            yu(e.priority, function () {
              hu(t);
            }));
          return;
        }
      } else if (n === 3 && t.stateNode.current.memoizedState.isDehydrated) {
        e.blockedOn = t.tag === 3 ? t.stateNode.containerInfo : null;
        return;
      }
    }
  }
  e.blockedOn = null;
}
function Dr(e) {
  if (e.blockedOn !== null) return !1;
  for (var n = e.targetContainers; 0 < n.length;) {
    var t = Dl(e.domEventName, e.eventSystemFlags, n[0], e.nativeEvent);
    if (t === null) {
      t = e.nativeEvent;
      var r = new t.constructor(t.type, t);
      ((Rl = r), t.target.dispatchEvent(r), (Rl = null));
    } else return ((n = mr(t)), n !== null && Ci(n), (e.blockedOn = t), !1);
    n.shift();
  }
  return !0;
}
function Sa(e, n, t) {
  Dr(e) && t.delete(n);
}
function Kd() {
  ((ql = !1),
    vn !== null && Dr(vn) && (vn = null),
    yn !== null && Dr(yn) && (yn = null),
    gn !== null && Dr(gn) && (gn = null),
    Yt.forEach(Sa),
    Xt.forEach(Sa));
}
function Pt(e, n) {
  e.blockedOn === n &&
    ((e.blockedOn = null),
    ql ||
      ((ql = !0),
      _e.unstable_scheduleCallback(_e.unstable_NormalPriority, Kd)));
}
function Gt(e) {
  function n(l) {
    return Pt(l, e);
  }
  if (0 < Sr.length) {
    Pt(Sr[0], e);
    for (var t = 1; t < Sr.length; t++) {
      var r = Sr[t];
      r.blockedOn === e && (r.blockedOn = null);
    }
  }
  for (
    vn !== null && Pt(vn, e),
      yn !== null && Pt(yn, e),
      gn !== null && Pt(gn, e),
      Yt.forEach(n),
      Xt.forEach(n),
      t = 0;
    t < fn.length;
    t++
  )
    ((r = fn[t]), r.blockedOn === e && (r.blockedOn = null));
  for (; 0 < fn.length && ((t = fn[0]), t.blockedOn === null);)
    (gu(t), t.blockedOn === null && fn.shift());
}
var ct = on.ReactCurrentBatchConfig,
  es = !0;
function bd(e, n, t, r) {
  var l = $,
    i = ct.transition;
  ct.transition = null;
  try {
    (($ = 1), _i(e, n, t, r));
  } finally {
    (($ = l), (ct.transition = i));
  }
}
function Yd(e, n, t, r) {
  var l = $,
    i = ct.transition;
  ct.transition = null;
  try {
    (($ = 4), _i(e, n, t, r));
  } finally {
    (($ = l), (ct.transition = i));
  }
}
function _i(e, n, t, r) {
  if (es) {
    var l = Dl(e, n, t, r);
    if (l === null) (tl(e, n, r, ns, t), ka(e, r));
    else if (Jd(l, e, n, t, r)) r.stopPropagation();
    else if ((ka(e, r), n & 4 && -1 < Qd.indexOf(e))) {
      for (; l !== null;) {
        var i = mr(l);
        if (
          (i !== null && mu(i),
          (i = Dl(e, n, t, r)),
          i === null && tl(e, n, r, ns, t),
          i === l)
        )
          break;
        l = i;
      }
      l !== null && r.stopPropagation();
    } else tl(e, n, r, null, t);
  }
}
var ns = null;
function Dl(e, n, t, r) {
  if (((ns = null), (e = ki(r)), (e = An(e)), e !== null))
    if (((n = Qn(e)), n === null)) e = null;
    else if (((t = n.tag), t === 13)) {
      if (((e = iu(n)), e !== null)) return e;
      e = null;
    } else if (t === 3) {
      if (n.stateNode.current.memoizedState.isDehydrated)
        return n.tag === 3 ? n.stateNode.containerInfo : null;
      e = null;
    } else n !== e && (e = null);
  return ((ns = e), null);
}
function xu(e) {
  switch (e) {
    case "cancel":
    case "click":
    case "close":
    case "contextmenu":
    case "copy":
    case "cut":
    case "auxclick":
    case "dblclick":
    case "dragend":
    case "dragstart":
    case "drop":
    case "focusin":
    case "focusout":
    case "input":
    case "invalid":
    case "keydown":
    case "keypress":
    case "keyup":
    case "mousedown":
    case "mouseup":
    case "paste":
    case "pause":
    case "play":
    case "pointercancel":
    case "pointerdown":
    case "pointerup":
    case "ratechange":
    case "reset":
    case "resize":
    case "seeked":
    case "submit":
    case "touchcancel":
    case "touchend":
    case "touchstart":
    case "volumechange":
    case "change":
    case "selectionchange":
    case "textInput":
    case "compositionstart":
    case "compositionend":
    case "compositionupdate":
    case "beforeblur":
    case "afterblur":
    case "beforeinput":
    case "blur":
    case "fullscreenchange":
    case "focus":
    case "hashchange":
    case "popstate":
    case "select":
    case "selectstart":
      return 1;
    case "drag":
    case "dragenter":
    case "dragexit":
    case "dragleave":
    case "dragover":
    case "mousemove":
    case "mouseout":
    case "mouseover":
    case "pointermove":
    case "pointerout":
    case "pointerover":
    case "scroll":
    case "toggle":
    case "touchmove":
    case "wheel":
    case "mouseenter":
    case "mouseleave":
    case "pointerenter":
    case "pointerleave":
      return 4;
    case "message":
      switch (qd()) {
        case Si:
          return 1;
        case cu:
          return 4;
        case Gr:
        case Dd:
          return 16;
        case du:
          return 536870912;
        default:
          return 16;
      }
    default:
      return 16;
  }
}
var mn = null,
  Li = null,
  Ir = null;
function ju() {
  if (Ir) return Ir;
  var e,
    n = Li,
    t = n.length,
    r,
    l = "value" in mn ? mn.value : mn.textContent,
    i = l.length;
  for (e = 0; e < t && n[e] === l[e]; e++);
  var a = t - e;
  for (r = 1; r <= a && n[t - r] === l[i - r]; r++);
  return (Ir = l.slice(e, 1 < r ? 1 - r : void 0));
}
function $r(e) {
  var n = e.keyCode;
  return (
    "charCode" in e
      ? ((e = e.charCode), e === 0 && n === 13 && (e = 13))
      : (e = n),
    e === 10 && (e = 13),
    32 <= e || e === 13 ? e : 0
  );
}
function Er() {
  return !0;
}
function Ea() {
  return !1;
}
function Pe(e) {
  function n(t, r, l, i, a) {
    ((this._reactName = t),
      (this._targetInst = l),
      (this.type = r),
      (this.nativeEvent = i),
      (this.target = a),
      (this.currentTarget = null));
    for (var o in e)
      e.hasOwnProperty(o) && ((t = e[o]), (this[o] = t ? t(i) : i[o]));
    return (
      (this.isDefaultPrevented = (
        i.defaultPrevented != null ? i.defaultPrevented : i.returnValue === !1
      )
        ? Er
        : Ea),
      (this.isPropagationStopped = Ea),
      this
    );
  }
  return (
    J(n.prototype, {
      preventDefault: function () {
        this.defaultPrevented = !0;
        var t = this.nativeEvent;
        t &&
          (t.preventDefault
            ? t.preventDefault()
            : typeof t.returnValue != "unknown" && (t.returnValue = !1),
          (this.isDefaultPrevented = Er));
      },
      stopPropagation: function () {
        var t = this.nativeEvent;
        t &&
          (t.stopPropagation
            ? t.stopPropagation()
            : typeof t.cancelBubble != "unknown" && (t.cancelBubble = !0),
          (this.isPropagationStopped = Er));
      },
      persist: function () {},
      isPersistent: Er
    }),
    n
  );
}
var kt = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function (e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  },
  Pi = Pe(kt),
  pr = J({}, kt, { view: 0, detail: 0 }),
  Xd = Pe(pr),
  Js,
  Ks,
  zt,
  ks = J({}, pr, {
    screenX: 0,
    screenY: 0,
    clientX: 0,
    clientY: 0,
    pageX: 0,
    pageY: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    getModifierState: zi,
    button: 0,
    buttons: 0,
    relatedTarget: function (e) {
      return e.relatedTarget === void 0
        ? e.fromElement === e.srcElement
          ? e.toElement
          : e.fromElement
        : e.relatedTarget;
    },
    movementX: function (e) {
      return "movementX" in e
        ? e.movementX
        : (e !== zt &&
            (zt && e.type === "mousemove"
              ? ((Js = e.screenX - zt.screenX), (Ks = e.screenY - zt.screenY))
              : (Ks = Js = 0),
            (zt = e)),
          Js);
    },
    movementY: function (e) {
      return "movementY" in e ? e.movementY : Ks;
    }
  }),
  Ca = Pe(ks),
  Gd = J({}, ks, { dataTransfer: 0 }),
  Zd = Pe(Gd),
  ef = J({}, pr, { relatedTarget: 0 }),
  bs = Pe(ef),
  nf = J({}, kt, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
  tf = Pe(nf),
  rf = J({}, kt, {
    clipboardData: function (e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }),
  sf = Pe(rf),
  lf = J({}, kt, { data: 0 }),
  _a = Pe(lf),
  af = {
    Esc: "Escape",
    Spacebar: " ",
    Left: "ArrowLeft",
    Up: "ArrowUp",
    Right: "ArrowRight",
    Down: "ArrowDown",
    Del: "Delete",
    Win: "OS",
    Menu: "ContextMenu",
    Apps: "ContextMenu",
    Scroll: "ScrollLock",
    MozPrintableKey: "Unidentified"
  },
  of = {
    8: "Backspace",
    9: "Tab",
    12: "Clear",
    13: "Enter",
    16: "Shift",
    17: "Control",
    18: "Alt",
    19: "Pause",
    20: "CapsLock",
    27: "Escape",
    32: " ",
    33: "PageUp",
    34: "PageDown",
    35: "End",
    36: "Home",
    37: "ArrowLeft",
    38: "ArrowUp",
    39: "ArrowRight",
    40: "ArrowDown",
    45: "Insert",
    46: "Delete",
    112: "F1",
    113: "F2",
    114: "F3",
    115: "F4",
    116: "F5",
    117: "F6",
    118: "F7",
    119: "F8",
    120: "F9",
    121: "F10",
    122: "F11",
    123: "F12",
    144: "NumLock",
    145: "ScrollLock",
    224: "Meta"
  },
  uf = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
function cf(e) {
  var n = this.nativeEvent;
  return n.getModifierState ? n.getModifierState(e) : (e = uf[e]) ? !!n[e] : !1;
}
function zi() {
  return cf;
}
var df = J({}, pr, {
    key: function (e) {
      if (e.key) {
        var n = af[e.key] || e.key;
        if (n !== "Unidentified") return n;
      }
      return e.type === "keypress"
        ? ((e = $r(e)), e === 13 ? "Enter" : String.fromCharCode(e))
        : e.type === "keydown" || e.type === "keyup"
          ? of[e.keyCode] || "Unidentified"
          : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: zi,
    charCode: function (e) {
      return e.type === "keypress" ? $r(e) : 0;
    },
    keyCode: function (e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function (e) {
      return e.type === "keypress"
        ? $r(e)
        : e.type === "keydown" || e.type === "keyup"
          ? e.keyCode
          : 0;
    }
  }),
  ff = Pe(df),
  pf = J({}, ks, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }),
  La = Pe(pf),
  mf = J({}, pr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: zi
  }),
  hf = Pe(mf),
  vf = J({}, kt, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
  yf = Pe(vf),
  gf = J({}, ks, {
    deltaX: function (e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function (e) {
      return "deltaY" in e
        ? e.deltaY
        : "wheelDeltaY" in e
          ? -e.wheelDeltaY
          : "wheelDelta" in e
            ? -e.wheelDelta
            : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }),
  xf = Pe(gf),
  jf = [9, 13, 27, 32],
  Mi = tn && "CompositionEvent" in window,
  $t = null;
tn && "documentMode" in document && ($t = document.documentMode);
var wf = tn && "TextEvent" in window && !$t,
  wu = tn && (!Mi || ($t && 8 < $t && 11 >= $t)),
  Pa = " ",
  za = !1;
function Nu(e, n) {
  switch (e) {
    case "keyup":
      return jf.indexOf(n.keyCode) !== -1;
    case "keydown":
      return n.keyCode !== 229;
    case "keypress":
    case "mousedown":
    case "focusout":
      return !0;
    default:
      return !1;
  }
}
function ku(e) {
  return ((e = e.detail), typeof e == "object" && "data" in e ? e.data : null);
}
var Xn = !1;
function Nf(e, n) {
  switch (e) {
    case "compositionend":
      return ku(n);
    case "keypress":
      return n.which !== 32 ? null : ((za = !0), Pa);
    case "textInput":
      return ((e = n.data), e === Pa && za ? null : e);
    default:
      return null;
  }
}
function kf(e, n) {
  if (Xn)
    return e === "compositionend" || (!Mi && Nu(e, n))
      ? ((e = ju()), (Ir = Li = mn = null), (Xn = !1), e)
      : null;
  switch (e) {
    case "paste":
      return null;
    case "keypress":
      if (!(n.ctrlKey || n.altKey || n.metaKey) || (n.ctrlKey && n.altKey)) {
        if (n.char && 1 < n.char.length) return n.char;
        if (n.which) return String.fromCharCode(n.which);
      }
      return null;
    case "compositionend":
      return wu && n.locale !== "ko" ? null : n.data;
    default:
      return null;
  }
}
var Sf = {
  color: !0,
  date: !0,
  datetime: !0,
  "datetime-local": !0,
  email: !0,
  month: !0,
  number: !0,
  password: !0,
  range: !0,
  search: !0,
  tel: !0,
  text: !0,
  time: !0,
  url: !0,
  week: !0
};
function Ma(e) {
  var n = e && e.nodeName && e.nodeName.toLowerCase();
  return n === "input" ? !!Sf[e.type] : n === "textarea";
}
function Su(e, n, t, r) {
  (nu(r),
    (n = ts(n, "onChange")),
    0 < n.length &&
      ((t = new Pi("onChange", "change", null, t, r)),
      e.push({ event: t, listeners: n })));
}
var Bt = null,
  Zt = null;
function Ef(e) {
  Fu(e, 0);
}
function Ss(e) {
  var n = et(e);
  if (Ko(n)) return e;
}
function Cf(e, n) {
  if (e === "change") return n;
}
var Eu = !1;
if (tn) {
  var Ys;
  if (tn) {
    var Xs = "oninput" in document;
    if (!Xs) {
      var Ra = document.createElement("div");
      (Ra.setAttribute("oninput", "return;"),
        (Xs = typeof Ra.oninput == "function"));
    }
    Ys = Xs;
  } else Ys = !1;
  Eu = Ys && (!document.documentMode || 9 < document.documentMode);
}
function Ta() {
  Bt && (Bt.detachEvent("onpropertychange", Cu), (Zt = Bt = null));
}
function Cu(e) {
  if (e.propertyName === "value" && Ss(Zt)) {
    var n = [];
    (Su(n, Zt, e, ki(e)), lu(Ef, n));
  }
}
function _f(e, n, t) {
  e === "focusin"
    ? (Ta(), (Bt = n), (Zt = t), Bt.attachEvent("onpropertychange", Cu))
    : e === "focusout" && Ta();
}
function Lf(e) {
  if (e === "selectionchange" || e === "keyup" || e === "keydown")
    return Ss(Zt);
}
function Pf(e, n) {
  if (e === "click") return Ss(n);
}
function zf(e, n) {
  if (e === "input" || e === "change") return Ss(n);
}
function Mf(e, n) {
  return (e === n && (e !== 0 || 1 / e === 1 / n)) || (e !== e && n !== n);
}
var Ve = typeof Object.is == "function" ? Object.is : Mf;
function er(e, n) {
  if (Ve(e, n)) return !0;
  if (typeof e != "object" || e === null || typeof n != "object" || n === null)
    return !1;
  var t = Object.keys(e),
    r = Object.keys(n);
  if (t.length !== r.length) return !1;
  for (r = 0; r < t.length; r++) {
    var l = t[r];
    if (!jl.call(n, l) || !Ve(e[l], n[l])) return !1;
  }
  return !0;
}
function Aa(e) {
  for (; e && e.firstChild;) e = e.firstChild;
  return e;
}
function Fa(e, n) {
  var t = Aa(e);
  e = 0;
  for (var r; t;) {
    if (t.nodeType === 3) {
      if (((r = e + t.textContent.length), e <= n && r >= n))
        return { node: t, offset: n - e };
      e = r;
    }
    e: {
      for (; t;) {
        if (t.nextSibling) {
          t = t.nextSibling;
          break e;
        }
        t = t.parentNode;
      }
      t = void 0;
    }
    t = Aa(t);
  }
}
function _u(e, n) {
  return e && n
    ? e === n
      ? !0
      : e && e.nodeType === 3
        ? !1
        : n && n.nodeType === 3
          ? _u(e, n.parentNode)
          : "contains" in e
            ? e.contains(n)
            : e.compareDocumentPosition
              ? !!(e.compareDocumentPosition(n) & 16)
              : !1
    : !1;
}
function Lu() {
  for (var e = window, n = br(); n instanceof e.HTMLIFrameElement;) {
    try {
      var t = typeof n.contentWindow.location.href == "string";
    } catch {
      t = !1;
    }
    if (t) e = n.contentWindow;
    else break;
    n = br(e.document);
  }
  return n;
}
function Ri(e) {
  var n = e && e.nodeName && e.nodeName.toLowerCase();
  return (
    n &&
    ((n === "input" &&
      (e.type === "text" ||
        e.type === "search" ||
        e.type === "tel" ||
        e.type === "url" ||
        e.type === "password")) ||
      n === "textarea" ||
      e.contentEditable === "true")
  );
}
function Rf(e) {
  var n = Lu(),
    t = e.focusedElem,
    r = e.selectionRange;
  if (
    n !== t &&
    t &&
    t.ownerDocument &&
    _u(t.ownerDocument.documentElement, t)
  ) {
    if (r !== null && Ri(t)) {
      if (
        ((n = r.start),
        (e = r.end),
        e === void 0 && (e = n),
        "selectionStart" in t)
      )
        ((t.selectionStart = n),
          (t.selectionEnd = Math.min(e, t.value.length)));
      else if (
        ((e = ((n = t.ownerDocument || document) && n.defaultView) || window),
        e.getSelection)
      ) {
        e = e.getSelection();
        var l = t.textContent.length,
          i = Math.min(r.start, l);
        ((r = r.end === void 0 ? i : Math.min(r.end, l)),
          !e.extend && i > r && ((l = r), (r = i), (i = l)),
          (l = Fa(t, i)));
        var a = Fa(t, r);
        l &&
          a &&
          (e.rangeCount !== 1 ||
            e.anchorNode !== l.node ||
            e.anchorOffset !== l.offset ||
            e.focusNode !== a.node ||
            e.focusOffset !== a.offset) &&
          ((n = n.createRange()),
          n.setStart(l.node, l.offset),
          e.removeAllRanges(),
          i > r
            ? (e.addRange(n), e.extend(a.node, a.offset))
            : (n.setEnd(a.node, a.offset), e.addRange(n)));
      }
    }
    for (n = [], e = t; (e = e.parentNode);)
      e.nodeType === 1 &&
        n.push({ element: e, left: e.scrollLeft, top: e.scrollTop });
    for (typeof t.focus == "function" && t.focus(), t = 0; t < n.length; t++)
      ((e = n[t]),
        (e.element.scrollLeft = e.left),
        (e.element.scrollTop = e.top));
  }
}
var Tf = tn && "documentMode" in document && 11 >= document.documentMode,
  Gn = null,
  Il = null,
  Ut = null,
  $l = !1;
function Oa(e, n, t) {
  var r = t.window === t ? t.document : t.nodeType === 9 ? t : t.ownerDocument;
  $l ||
    Gn == null ||
    Gn !== br(r) ||
    ((r = Gn),
    "selectionStart" in r && Ri(r)
      ? (r = { start: r.selectionStart, end: r.selectionEnd })
      : ((r = (
          (r.ownerDocument && r.ownerDocument.defaultView) ||
          window
        ).getSelection()),
        (r = {
          anchorNode: r.anchorNode,
          anchorOffset: r.anchorOffset,
          focusNode: r.focusNode,
          focusOffset: r.focusOffset
        })),
    (Ut && er(Ut, r)) ||
      ((Ut = r),
      (r = ts(Il, "onSelect")),
      0 < r.length &&
        ((n = new Pi("onSelect", "select", null, n, t)),
        e.push({ event: n, listeners: r }),
        (n.target = Gn))));
}
function Cr(e, n) {
  var t = {};
  return (
    (t[e.toLowerCase()] = n.toLowerCase()),
    (t["Webkit" + e] = "webkit" + n),
    (t["Moz" + e] = "moz" + n),
    t
  );
}
var Zn = {
    animationend: Cr("Animation", "AnimationEnd"),
    animationiteration: Cr("Animation", "AnimationIteration"),
    animationstart: Cr("Animation", "AnimationStart"),
    transitionend: Cr("Transition", "TransitionEnd")
  },
  Gs = {},
  Pu = {};
tn &&
  ((Pu = document.createElement("div").style),
  "AnimationEvent" in window ||
    (delete Zn.animationend.animation,
    delete Zn.animationiteration.animation,
    delete Zn.animationstart.animation),
  "TransitionEvent" in window || delete Zn.transitionend.transition);
function Es(e) {
  if (Gs[e]) return Gs[e];
  if (!Zn[e]) return e;
  var n = Zn[e],
    t;
  for (t in n) if (n.hasOwnProperty(t) && t in Pu) return (Gs[e] = n[t]);
  return e;
}
var zu = Es("animationend"),
  Mu = Es("animationiteration"),
  Ru = Es("animationstart"),
  Tu = Es("transitionend"),
  Au = new Map(),
  qa =
    "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
      " ",
    );
function Cn(e, n) {
  (Au.set(e, n), Hn(n, [e]));
}
for (var Zs = 0; Zs < qa.length; Zs++) {
  var el = qa[Zs],
    Af = el.toLowerCase(),
    Ff = el[0].toUpperCase() + el.slice(1);
  Cn(Af, "on" + Ff);
}
Cn(zu, "onAnimationEnd");
Cn(Mu, "onAnimationIteration");
Cn(Ru, "onAnimationStart");
Cn("dblclick", "onDoubleClick");
Cn("focusin", "onFocus");
Cn("focusout", "onBlur");
Cn(Tu, "onTransitionEnd");
pt("onMouseEnter", ["mouseout", "mouseover"]);
pt("onMouseLeave", ["mouseout", "mouseover"]);
pt("onPointerEnter", ["pointerout", "pointerover"]);
pt("onPointerLeave", ["pointerout", "pointerover"]);
Hn(
  "onChange",
  "change click focusin focusout input keydown keyup selectionchange".split(
    " ",
  ),
);
Hn(
  "onSelect",
  "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
    " ",
  ),
);
Hn("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
Hn(
  "onCompositionEnd",
  "compositionend focusout keydown keypress keyup mousedown".split(" "),
);
Hn(
  "onCompositionStart",
  "compositionstart focusout keydown keypress keyup mousedown".split(" "),
);
Hn(
  "onCompositionUpdate",
  "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
);
var qt =
    "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
      " ",
    ),
  Of = new Set("cancel close invalid load scroll toggle".split(" ").concat(qt));
function Da(e, n, t) {
  var r = e.type || "unknown-event";
  ((e.currentTarget = t), Td(r, n, void 0, e), (e.currentTarget = null));
}
function Fu(e, n) {
  n = (n & 4) !== 0;
  for (var t = 0; t < e.length; t++) {
    var r = e[t],
      l = r.event;
    r = r.listeners;
    e: {
      var i = void 0;
      if (n)
        for (var a = r.length - 1; 0 <= a; a--) {
          var o = r[a],
            u = o.instance,
            c = o.currentTarget;
          if (((o = o.listener), u !== i && l.isPropagationStopped())) break e;
          (Da(l, o, c), (i = u));
        }
      else
        for (a = 0; a < r.length; a++) {
          if (
            ((o = r[a]),
            (u = o.instance),
            (c = o.currentTarget),
            (o = o.listener),
            u !== i && l.isPropagationStopped())
          )
            break e;
          (Da(l, o, c), (i = u));
        }
    }
  }
  if (Xr) throw ((e = Fl), (Xr = !1), (Fl = null), e);
}
function U(e, n) {
  var t = n[Hl];
  t === void 0 && (t = n[Hl] = new Set());
  var r = e + "__bubble";
  t.has(r) || (Ou(n, e, 2, !1), t.add(r));
}
function nl(e, n, t) {
  var r = 0;
  (n && (r |= 4), Ou(t, e, r, n));
}
var _r = "_reactListening" + Math.random().toString(36).slice(2);
function nr(e) {
  if (!e[_r]) {
    ((e[_r] = !0),
      Vo.forEach(function (t) {
        t !== "selectionchange" && (Of.has(t) || nl(t, !1, e), nl(t, !0, e));
      }));
    var n = e.nodeType === 9 ? e : e.ownerDocument;
    n === null || n[_r] || ((n[_r] = !0), nl("selectionchange", !1, n));
  }
}
function Ou(e, n, t, r) {
  switch (xu(n)) {
    case 1:
      var l = bd;
      break;
    case 4:
      l = Yd;
      break;
    default:
      l = _i;
  }
  ((t = l.bind(null, n, t, e)),
    (l = void 0),
    !Al ||
      (n !== "touchstart" && n !== "touchmove" && n !== "wheel") ||
      (l = !0),
    r
      ? l !== void 0
        ? e.addEventListener(n, t, { capture: !0, passive: l })
        : e.addEventListener(n, t, !0)
      : l !== void 0
        ? e.addEventListener(n, t, { passive: l })
        : e.addEventListener(n, t, !1));
}
function tl(e, n, t, r, l) {
  var i = r;
  if (!(n & 1) && !(n & 2) && r !== null)
    e: for (;;) {
      if (r === null) return;
      var a = r.tag;
      if (a === 3 || a === 4) {
        var o = r.stateNode.containerInfo;
        if (o === l || (o.nodeType === 8 && o.parentNode === l)) break;
        if (a === 4)
          for (a = r.return; a !== null;) {
            var u = a.tag;
            if (
              (u === 3 || u === 4) &&
              ((u = a.stateNode.containerInfo),
              u === l || (u.nodeType === 8 && u.parentNode === l))
            )
              return;
            a = a.return;
          }
        for (; o !== null;) {
          if (((a = An(o)), a === null)) return;
          if (((u = a.tag), u === 5 || u === 6)) {
            r = i = a;
            continue e;
          }
          o = o.parentNode;
        }
      }
      r = r.return;
    }
  lu(function () {
    var c = i,
      v = ki(t),
      h = [];
    e: {
      var f = Au.get(e);
      if (f !== void 0) {
        var y = Pi,
          w = e;
        switch (e) {
          case "keypress":
            if ($r(t) === 0) break e;
          case "keydown":
          case "keyup":
            y = ff;
            break;
          case "focusin":
            ((w = "focus"), (y = bs));
            break;
          case "focusout":
            ((w = "blur"), (y = bs));
            break;
          case "beforeblur":
          case "afterblur":
            y = bs;
            break;
          case "click":
            if (t.button === 2) break e;
          case "auxclick":
          case "dblclick":
          case "mousedown":
          case "mousemove":
          case "mouseup":
          case "mouseout":
          case "mouseover":
          case "contextmenu":
            y = Ca;
            break;
          case "drag":
          case "dragend":
          case "dragenter":
          case "dragexit":
          case "dragleave":
          case "dragover":
          case "dragstart":
          case "drop":
            y = Zd;
            break;
          case "touchcancel":
          case "touchend":
          case "touchmove":
          case "touchstart":
            y = hf;
            break;
          case zu:
          case Mu:
          case Ru:
            y = tf;
            break;
          case Tu:
            y = yf;
            break;
          case "scroll":
            y = Xd;
            break;
          case "wheel":
            y = xf;
            break;
          case "copy":
          case "cut":
          case "paste":
            y = sf;
            break;
          case "gotpointercapture":
          case "lostpointercapture":
          case "pointercancel":
          case "pointerdown":
          case "pointermove":
          case "pointerout":
          case "pointerover":
          case "pointerup":
            y = La;
        }
        var N = (n & 4) !== 0,
          T = !N && e === "scroll",
          p = N ? (f !== null ? f + "Capture" : null) : f;
        N = [];
        for (var d = c, m; d !== null;) {
          m = d;
          var S = m.stateNode;
          if (
            (m.tag === 5 &&
              S !== null &&
              ((m = S),
              p !== null && ((S = bt(d, p)), S != null && N.push(tr(d, S, m)))),
            T)
          )
            break;
          d = d.return;
        }
        0 < N.length &&
          ((f = new y(f, w, null, t, v)), h.push({ event: f, listeners: N }));
      }
    }
    if (!(n & 7)) {
      e: {
        if (
          ((f = e === "mouseover" || e === "pointerover"),
          (y = e === "mouseout" || e === "pointerout"),
          f &&
            t !== Rl &&
            (w = t.relatedTarget || t.fromElement) &&
            (An(w) || w[rn]))
        )
          break e;
        if (
          (y || f) &&
          ((f =
            v.window === v
              ? v
              : (f = v.ownerDocument)
                ? f.defaultView || f.parentWindow
                : window),
          y
            ? ((w = t.relatedTarget || t.toElement),
              (y = c),
              (w = w ? An(w) : null),
              w !== null &&
                ((T = Qn(w)), w !== T || (w.tag !== 5 && w.tag !== 6)) &&
                (w = null))
            : ((y = null), (w = c)),
          y !== w)
        ) {
          if (
            ((N = Ca),
            (S = "onMouseLeave"),
            (p = "onMouseEnter"),
            (d = "mouse"),
            (e === "pointerout" || e === "pointerover") &&
              ((N = La),
              (S = "onPointerLeave"),
              (p = "onPointerEnter"),
              (d = "pointer")),
            (T = y == null ? f : et(y)),
            (m = w == null ? f : et(w)),
            (f = new N(S, d + "leave", y, t, v)),
            (f.target = T),
            (f.relatedTarget = m),
            (S = null),
            An(v) === c &&
              ((N = new N(p, d + "enter", w, t, v)),
              (N.target = m),
              (N.relatedTarget = T),
              (S = N)),
            (T = S),
            y && w)
          )
            n: {
              for (N = y, p = w, d = 0, m = N; m; m = Jn(m)) d++;
              for (m = 0, S = p; S; S = Jn(S)) m++;
              for (; 0 < d - m;) ((N = Jn(N)), d--);
              for (; 0 < m - d;) ((p = Jn(p)), m--);
              for (; d--;) {
                if (N === p || (p !== null && N === p.alternate)) break n;
                ((N = Jn(N)), (p = Jn(p)));
              }
              N = null;
            }
          else N = null;
          (y !== null && Ia(h, f, y, N, !1),
            w !== null && T !== null && Ia(h, T, w, N, !0));
        }
      }
      e: {
        if (
          ((f = c ? et(c) : window),
          (y = f.nodeName && f.nodeName.toLowerCase()),
          y === "select" || (y === "input" && f.type === "file"))
        )
          var L = Cf;
        else if (Ma(f))
          if (Eu) L = zf;
          else {
            L = Lf;
            var j = _f;
          }
        else
          (y = f.nodeName) &&
            y.toLowerCase() === "input" &&
            (f.type === "checkbox" || f.type === "radio") &&
            (L = Pf);
        if (L && (L = L(e, c))) {
          Su(h, L, t, v);
          break e;
        }
        (j && j(e, f, c),
          e === "focusout" &&
            (j = f._wrapperState) &&
            j.controlled &&
            f.type === "number" &&
            _l(f, "number", f.value));
      }
      switch (((j = c ? et(c) : window), e)) {
        case "focusin":
          (Ma(j) || j.contentEditable === "true") &&
            ((Gn = j), (Il = c), (Ut = null));
          break;
        case "focusout":
          Ut = Il = Gn = null;
          break;
        case "mousedown":
          $l = !0;
          break;
        case "contextmenu":
        case "mouseup":
        case "dragend":
          (($l = !1), Oa(h, t, v));
          break;
        case "selectionchange":
          if (Tf) break;
        case "keydown":
        case "keyup":
          Oa(h, t, v);
      }
      var k;
      if (Mi)
        e: {
          switch (e) {
            case "compositionstart":
              var E = "onCompositionStart";
              break e;
            case "compositionend":
              E = "onCompositionEnd";
              break e;
            case "compositionupdate":
              E = "onCompositionUpdate";
              break e;
          }
          E = void 0;
        }
      else
        Xn
          ? Nu(e, t) && (E = "onCompositionEnd")
          : e === "keydown" && t.keyCode === 229 && (E = "onCompositionStart");
      (E &&
        (wu &&
          t.locale !== "ko" &&
          (Xn || E !== "onCompositionStart"
            ? E === "onCompositionEnd" && Xn && (k = ju())
            : ((mn = v),
              (Li = "value" in mn ? mn.value : mn.textContent),
              (Xn = !0))),
        (j = ts(c, E)),
        0 < j.length &&
          ((E = new _a(E, e, null, t, v)),
          h.push({ event: E, listeners: j }),
          k ? (E.data = k) : ((k = ku(t)), k !== null && (E.data = k)))),
        (k = wf ? Nf(e, t) : kf(e, t)) &&
          ((c = ts(c, "onBeforeInput")),
          0 < c.length &&
            ((v = new _a("onBeforeInput", "beforeinput", null, t, v)),
            h.push({ event: v, listeners: c }),
            (v.data = k))));
    }
    Fu(h, n);
  });
}
function tr(e, n, t) {
  return { instance: e, listener: n, currentTarget: t };
}
function ts(e, n) {
  for (var t = n + "Capture", r = []; e !== null;) {
    var l = e,
      i = l.stateNode;
    (l.tag === 5 &&
      i !== null &&
      ((l = i),
      (i = bt(e, t)),
      i != null && r.unshift(tr(e, i, l)),
      (i = bt(e, n)),
      i != null && r.push(tr(e, i, l))),
      (e = e.return));
  }
  return r;
}
function Jn(e) {
  if (e === null) return null;
  do e = e.return;
  while (e && e.tag !== 5);
  return e || null;
}
function Ia(e, n, t, r, l) {
  for (var i = n._reactName, a = []; t !== null && t !== r;) {
    var o = t,
      u = o.alternate,
      c = o.stateNode;
    if (u !== null && u === r) break;
    (o.tag === 5 &&
      c !== null &&
      ((o = c),
      l
        ? ((u = bt(t, i)), u != null && a.unshift(tr(t, u, o)))
        : l || ((u = bt(t, i)), u != null && a.push(tr(t, u, o)))),
      (t = t.return));
  }
  a.length !== 0 && e.push({ event: n, listeners: a });
}
var qf = /\r\n?/g,
  Df = /\u0000|\uFFFD/g;
function $a(e) {
  return (typeof e == "string" ? e : "" + e)
    .replace(
      qf,
      `
`,
    )
    .replace(Df, "");
}
function Lr(e, n, t) {
  if (((n = $a(n)), $a(e) !== n && t)) throw Error(C(425));
}
function rs() {}
var Bl = null,
  Ul = null;
function Vl(e, n) {
  return (
    e === "textarea" ||
    e === "noscript" ||
    typeof n.children == "string" ||
    typeof n.children == "number" ||
    (typeof n.dangerouslySetInnerHTML == "object" &&
      n.dangerouslySetInnerHTML !== null &&
      n.dangerouslySetInnerHTML.__html != null)
  );
}
var Wl = typeof setTimeout == "function" ? setTimeout : void 0,
  If = typeof clearTimeout == "function" ? clearTimeout : void 0,
  Ba = typeof Promise == "function" ? Promise : void 0,
  $f =
    typeof queueMicrotask == "function"
      ? queueMicrotask
      : typeof Ba < "u"
        ? function (e) {
            return Ba.resolve(null).then(e).catch(Bf);
          }
        : Wl;
function Bf(e) {
  setTimeout(function () {
    throw e;
  });
}
function rl(e, n) {
  var t = n,
    r = 0;
  do {
    var l = t.nextSibling;
    if ((e.removeChild(t), l && l.nodeType === 8))
      if (((t = l.data), t === "/$")) {
        if (r === 0) {
          (e.removeChild(l), Gt(n));
          return;
        }
        r--;
      } else (t !== "$" && t !== "$?" && t !== "$!") || r++;
    t = l;
  } while (t);
  Gt(n);
}
function xn(e) {
  for (; e != null; e = e.nextSibling) {
    var n = e.nodeType;
    if (n === 1 || n === 3) break;
    if (n === 8) {
      if (((n = e.data), n === "$" || n === "$!" || n === "$?")) break;
      if (n === "/$") return null;
    }
  }
  return e;
}
function Ua(e) {
  e = e.previousSibling;
  for (var n = 0; e;) {
    if (e.nodeType === 8) {
      var t = e.data;
      if (t === "$" || t === "$!" || t === "$?") {
        if (n === 0) return e;
        n--;
      } else t === "/$" && n++;
    }
    e = e.previousSibling;
  }
  return null;
}
var St = Math.random().toString(36).slice(2),
  Qe = "__reactFiber$" + St,
  rr = "__reactProps$" + St,
  rn = "__reactContainer$" + St,
  Hl = "__reactEvents$" + St,
  Uf = "__reactListeners$" + St,
  Vf = "__reactHandles$" + St;
function An(e) {
  var n = e[Qe];
  if (n) return n;
  for (var t = e.parentNode; t;) {
    if ((n = t[rn] || t[Qe])) {
      if (
        ((t = n.alternate),
        n.child !== null || (t !== null && t.child !== null))
      )
        for (e = Ua(e); e !== null;) {
          if ((t = e[Qe])) return t;
          e = Ua(e);
        }
      return n;
    }
    ((e = t), (t = e.parentNode));
  }
  return null;
}
function mr(e) {
  return (
    (e = e[Qe] || e[rn]),
    !e || (e.tag !== 5 && e.tag !== 6 && e.tag !== 13 && e.tag !== 3) ? null : e
  );
}
function et(e) {
  if (e.tag === 5 || e.tag === 6) return e.stateNode;
  throw Error(C(33));
}
function Cs(e) {
  return e[rr] || null;
}
var Ql = [],
  nt = -1;
function _n(e) {
  return { current: e };
}
function V(e) {
  0 > nt || ((e.current = Ql[nt]), (Ql[nt] = null), nt--);
}
function B(e, n) {
  (nt++, (Ql[nt] = e.current), (e.current = n));
}
var En = {},
  pe = _n(En),
  we = _n(!1),
  In = En;
function mt(e, n) {
  var t = e.type.contextTypes;
  if (!t) return En;
  var r = e.stateNode;
  if (r && r.__reactInternalMemoizedUnmaskedChildContext === n)
    return r.__reactInternalMemoizedMaskedChildContext;
  var l = {},
    i;
  for (i in t) l[i] = n[i];
  return (
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = n),
      (e.__reactInternalMemoizedMaskedChildContext = l)),
    l
  );
}
function Ne(e) {
  return ((e = e.childContextTypes), e != null);
}
function ss() {
  (V(we), V(pe));
}
function Va(e, n, t) {
  if (pe.current !== En) throw Error(C(168));
  (B(pe, n), B(we, t));
}
function qu(e, n, t) {
  var r = e.stateNode;
  if (((n = n.childContextTypes), typeof r.getChildContext != "function"))
    return t;
  r = r.getChildContext();
  for (var l in r) if (!(l in n)) throw Error(C(108, Cd(e) || "Unknown", l));
  return J({}, t, r);
}
function ls(e) {
  return (
    (e =
      ((e = e.stateNode) && e.__reactInternalMemoizedMergedChildContext) || En),
    (In = pe.current),
    B(pe, e),
    B(we, we.current),
    !0
  );
}
function Wa(e, n, t) {
  var r = e.stateNode;
  if (!r) throw Error(C(169));
  (t
    ? ((e = qu(e, n, In)),
      (r.__reactInternalMemoizedMergedChildContext = e),
      V(we),
      V(pe),
      B(pe, e))
    : V(we),
    B(we, t));
}
var Xe = null,
  _s = !1,
  sl = !1;
function Du(e) {
  Xe === null ? (Xe = [e]) : Xe.push(e);
}
function Wf(e) {
  ((_s = !0), Du(e));
}
function Ln() {
  if (!sl && Xe !== null) {
    sl = !0;
    var e = 0,
      n = $;
    try {
      var t = Xe;
      for ($ = 1; e < t.length; e++) {
        var r = t[e];
        do r = r(!0);
        while (r !== null);
      }
      ((Xe = null), (_s = !1));
    } catch (l) {
      throw (Xe !== null && (Xe = Xe.slice(e + 1)), uu(Si, Ln), l);
    } finally {
      (($ = n), (sl = !1));
    }
  }
  return null;
}
var tt = [],
  rt = 0,
  is = null,
  as = 0,
  ze = [],
  Me = 0,
  $n = null,
  Ge = 1,
  Ze = "";
function Rn(e, n) {
  ((tt[rt++] = as), (tt[rt++] = is), (is = e), (as = n));
}
function Iu(e, n, t) {
  ((ze[Me++] = Ge), (ze[Me++] = Ze), (ze[Me++] = $n), ($n = e));
  var r = Ge;
  e = Ze;
  var l = 32 - Be(r) - 1;
  ((r &= ~(1 << l)), (t += 1));
  var i = 32 - Be(n) + l;
  if (30 < i) {
    var a = l - (l % 5);
    ((i = (r & ((1 << a) - 1)).toString(32)),
      (r >>= a),
      (l -= a),
      (Ge = (1 << (32 - Be(n) + l)) | (t << l) | r),
      (Ze = i + e));
  } else ((Ge = (1 << i) | (t << l) | r), (Ze = e));
}
function Ti(e) {
  e.return !== null && (Rn(e, 1), Iu(e, 1, 0));
}
function Ai(e) {
  for (; e === is;)
    ((is = tt[--rt]), (tt[rt] = null), (as = tt[--rt]), (tt[rt] = null));
  for (; e === $n;)
    (($n = ze[--Me]),
      (ze[Me] = null),
      (Ze = ze[--Me]),
      (ze[Me] = null),
      (Ge = ze[--Me]),
      (ze[Me] = null));
}
var Ce = null,
  Ee = null,
  W = !1,
  $e = null;
function $u(e, n) {
  var t = Re(5, null, null, 0);
  ((t.elementType = "DELETED"),
    (t.stateNode = n),
    (t.return = e),
    (n = e.deletions),
    n === null ? ((e.deletions = [t]), (e.flags |= 16)) : n.push(t));
}
function Ha(e, n) {
  switch (e.tag) {
    case 5:
      var t = e.type;
      return (
        (n =
          n.nodeType !== 1 || t.toLowerCase() !== n.nodeName.toLowerCase()
            ? null
            : n),
        n !== null
          ? ((e.stateNode = n), (Ce = e), (Ee = xn(n.firstChild)), !0)
          : !1
      );
    case 6:
      return (
        (n = e.pendingProps === "" || n.nodeType !== 3 ? null : n),
        n !== null ? ((e.stateNode = n), (Ce = e), (Ee = null), !0) : !1
      );
    case 13:
      return (
        (n = n.nodeType !== 8 ? null : n),
        n !== null
          ? ((t = $n !== null ? { id: Ge, overflow: Ze } : null),
            (e.memoizedState = {
              dehydrated: n,
              treeContext: t,
              retryLane: 1073741824
            }),
            (t = Re(18, null, null, 0)),
            (t.stateNode = n),
            (t.return = e),
            (e.child = t),
            (Ce = e),
            (Ee = null),
            !0)
          : !1
      );
    default:
      return !1;
  }
}
function Jl(e) {
  return (e.mode & 1) !== 0 && (e.flags & 128) === 0;
}
function Kl(e) {
  if (W) {
    var n = Ee;
    if (n) {
      var t = n;
      if (!Ha(e, n)) {
        if (Jl(e)) throw Error(C(418));
        n = xn(t.nextSibling);
        var r = Ce;
        n && Ha(e, n)
          ? $u(r, t)
          : ((e.flags = (e.flags & -4097) | 2), (W = !1), (Ce = e));
      }
    } else {
      if (Jl(e)) throw Error(C(418));
      ((e.flags = (e.flags & -4097) | 2), (W = !1), (Ce = e));
    }
  }
}
function Qa(e) {
  for (e = e.return; e !== null && e.tag !== 5 && e.tag !== 3 && e.tag !== 13;)
    e = e.return;
  Ce = e;
}
function Pr(e) {
  if (e !== Ce) return !1;
  if (!W) return (Qa(e), (W = !0), !1);
  var n;
  if (
    ((n = e.tag !== 3) &&
      !(n = e.tag !== 5) &&
      ((n = e.type),
      (n = n !== "head" && n !== "body" && !Vl(e.type, e.memoizedProps))),
    n && (n = Ee))
  ) {
    if (Jl(e)) throw (Bu(), Error(C(418)));
    for (; n;) ($u(e, n), (n = xn(n.nextSibling)));
  }
  if ((Qa(e), e.tag === 13)) {
    if (((e = e.memoizedState), (e = e !== null ? e.dehydrated : null), !e))
      throw Error(C(317));
    e: {
      for (e = e.nextSibling, n = 0; e;) {
        if (e.nodeType === 8) {
          var t = e.data;
          if (t === "/$") {
            if (n === 0) {
              Ee = xn(e.nextSibling);
              break e;
            }
            n--;
          } else (t !== "$" && t !== "$!" && t !== "$?") || n++;
        }
        e = e.nextSibling;
      }
      Ee = null;
    }
  } else Ee = Ce ? xn(e.stateNode.nextSibling) : null;
  return !0;
}
function Bu() {
  for (var e = Ee; e;) e = xn(e.nextSibling);
}
function ht() {
  ((Ee = Ce = null), (W = !1));
}
function Fi(e) {
  $e === null ? ($e = [e]) : $e.push(e);
}
var Hf = on.ReactCurrentBatchConfig;
function Mt(e, n, t) {
  if (
    ((e = t.ref), e !== null && typeof e != "function" && typeof e != "object")
  ) {
    if (t._owner) {
      if (((t = t._owner), t)) {
        if (t.tag !== 1) throw Error(C(309));
        var r = t.stateNode;
      }
      if (!r) throw Error(C(147, e));
      var l = r,
        i = "" + e;
      return n !== null &&
        n.ref !== null &&
        typeof n.ref == "function" &&
        n.ref._stringRef === i
        ? n.ref
        : ((n = function (a) {
            var o = l.refs;
            a === null ? delete o[i] : (o[i] = a);
          }),
          (n._stringRef = i),
          n);
    }
    if (typeof e != "string") throw Error(C(284));
    if (!t._owner) throw Error(C(290, e));
  }
  return e;
}
function zr(e, n) {
  throw (
    (e = Object.prototype.toString.call(n)),
    Error(
      C(
        31,
        e === "[object Object]"
          ? "object with keys {" + Object.keys(n).join(", ") + "}"
          : e,
      ),
    )
  );
}
function Ja(e) {
  var n = e._init;
  return n(e._payload);
}
function Uu(e) {
  function n(p, d) {
    if (e) {
      var m = p.deletions;
      m === null ? ((p.deletions = [d]), (p.flags |= 16)) : m.push(d);
    }
  }
  function t(p, d) {
    if (!e) return null;
    for (; d !== null;) (n(p, d), (d = d.sibling));
    return null;
  }
  function r(p, d) {
    for (p = new Map(); d !== null;)
      (d.key !== null ? p.set(d.key, d) : p.set(d.index, d), (d = d.sibling));
    return p;
  }
  function l(p, d) {
    return ((p = kn(p, d)), (p.index = 0), (p.sibling = null), p);
  }
  function i(p, d, m) {
    return (
      (p.index = m),
      e
        ? ((m = p.alternate),
          m !== null
            ? ((m = m.index), m < d ? ((p.flags |= 2), d) : m)
            : ((p.flags |= 2), d))
        : ((p.flags |= 1048576), d)
    );
  }
  function a(p) {
    return (e && p.alternate === null && (p.flags |= 2), p);
  }
  function o(p, d, m, S) {
    return d === null || d.tag !== 6
      ? ((d = dl(m, p.mode, S)), (d.return = p), d)
      : ((d = l(d, m)), (d.return = p), d);
  }
  function u(p, d, m, S) {
    var L = m.type;
    return L === Yn
      ? v(p, d, m.props.children, S, m.key)
      : d !== null &&
          (d.elementType === L ||
            (typeof L == "object" &&
              L !== null &&
              L.$$typeof === cn &&
              Ja(L) === d.type))
        ? ((S = l(d, m.props)), (S.ref = Mt(p, d, m)), (S.return = p), S)
        : ((S = Jr(m.type, m.key, m.props, null, p.mode, S)),
          (S.ref = Mt(p, d, m)),
          (S.return = p),
          S);
  }
  function c(p, d, m, S) {
    return d === null ||
      d.tag !== 4 ||
      d.stateNode.containerInfo !== m.containerInfo ||
      d.stateNode.implementation !== m.implementation
      ? ((d = fl(m, p.mode, S)), (d.return = p), d)
      : ((d = l(d, m.children || [])), (d.return = p), d);
  }
  function v(p, d, m, S, L) {
    return d === null || d.tag !== 7
      ? ((d = Dn(m, p.mode, S, L)), (d.return = p), d)
      : ((d = l(d, m)), (d.return = p), d);
  }
  function h(p, d, m) {
    if ((typeof d == "string" && d !== "") || typeof d == "number")
      return ((d = dl("" + d, p.mode, m)), (d.return = p), d);
    if (typeof d == "object" && d !== null) {
      switch (d.$$typeof) {
        case xr:
          return (
            (m = Jr(d.type, d.key, d.props, null, p.mode, m)),
            (m.ref = Mt(p, null, d)),
            (m.return = p),
            m
          );
        case bn:
          return ((d = fl(d, p.mode, m)), (d.return = p), d);
        case cn:
          var S = d._init;
          return h(p, S(d._payload), m);
      }
      if (Ft(d) || Ct(d))
        return ((d = Dn(d, p.mode, m, null)), (d.return = p), d);
      zr(p, d);
    }
    return null;
  }
  function f(p, d, m, S) {
    var L = d !== null ? d.key : null;
    if ((typeof m == "string" && m !== "") || typeof m == "number")
      return L !== null ? null : o(p, d, "" + m, S);
    if (typeof m == "object" && m !== null) {
      switch (m.$$typeof) {
        case xr:
          return m.key === L ? u(p, d, m, S) : null;
        case bn:
          return m.key === L ? c(p, d, m, S) : null;
        case cn:
          return ((L = m._init), f(p, d, L(m._payload), S));
      }
      if (Ft(m) || Ct(m)) return L !== null ? null : v(p, d, m, S, null);
      zr(p, m);
    }
    return null;
  }
  function y(p, d, m, S, L) {
    if ((typeof S == "string" && S !== "") || typeof S == "number")
      return ((p = p.get(m) || null), o(d, p, "" + S, L));
    if (typeof S == "object" && S !== null) {
      switch (S.$$typeof) {
        case xr:
          return (
            (p = p.get(S.key === null ? m : S.key) || null),
            u(d, p, S, L)
          );
        case bn:
          return (
            (p = p.get(S.key === null ? m : S.key) || null),
            c(d, p, S, L)
          );
        case cn:
          var j = S._init;
          return y(p, d, m, j(S._payload), L);
      }
      if (Ft(S) || Ct(S)) return ((p = p.get(m) || null), v(d, p, S, L, null));
      zr(d, S);
    }
    return null;
  }
  function w(p, d, m, S) {
    for (
      var L = null, j = null, k = d, E = (d = 0), g = null;
      k !== null && E < m.length;
      E++
    ) {
      k.index > E ? ((g = k), (k = null)) : (g = k.sibling);
      var _ = f(p, k, m[E], S);
      if (_ === null) {
        k === null && (k = g);
        break;
      }
      (e && k && _.alternate === null && n(p, k),
        (d = i(_, d, E)),
        j === null ? (L = _) : (j.sibling = _),
        (j = _),
        (k = g));
    }
    if (E === m.length) return (t(p, k), W && Rn(p, E), L);
    if (k === null) {
      for (; E < m.length; E++)
        ((k = h(p, m[E], S)),
          k !== null &&
            ((d = i(k, d, E)),
            j === null ? (L = k) : (j.sibling = k),
            (j = k)));
      return (W && Rn(p, E), L);
    }
    for (k = r(p, k); E < m.length; E++)
      ((g = y(k, p, E, m[E], S)),
        g !== null &&
          (e && g.alternate !== null && k.delete(g.key === null ? E : g.key),
          (d = i(g, d, E)),
          j === null ? (L = g) : (j.sibling = g),
          (j = g)));
    return (
      e &&
        k.forEach(function (F) {
          return n(p, F);
        }),
      W && Rn(p, E),
      L
    );
  }
  function N(p, d, m, S) {
    var L = Ct(m);
    if (typeof L != "function") throw Error(C(150));
    if (((m = L.call(m)), m == null)) throw Error(C(151));
    for (
      var j = (L = null), k = d, E = (d = 0), g = null, _ = m.next();
      k !== null && !_.done;
      E++, _ = m.next()
    ) {
      k.index > E ? ((g = k), (k = null)) : (g = k.sibling);
      var F = f(p, k, _.value, S);
      if (F === null) {
        k === null && (k = g);
        break;
      }
      (e && k && F.alternate === null && n(p, k),
        (d = i(F, d, E)),
        j === null ? (L = F) : (j.sibling = F),
        (j = F),
        (k = g));
    }
    if (_.done) return (t(p, k), W && Rn(p, E), L);
    if (k === null) {
      for (; !_.done; E++, _ = m.next())
        ((_ = h(p, _.value, S)),
          _ !== null &&
            ((d = i(_, d, E)),
            j === null ? (L = _) : (j.sibling = _),
            (j = _)));
      return (W && Rn(p, E), L);
    }
    for (k = r(p, k); !_.done; E++, _ = m.next())
      ((_ = y(k, p, E, _.value, S)),
        _ !== null &&
          (e && _.alternate !== null && k.delete(_.key === null ? E : _.key),
          (d = i(_, d, E)),
          j === null ? (L = _) : (j.sibling = _),
          (j = _)));
    return (
      e &&
        k.forEach(function (b) {
          return n(p, b);
        }),
      W && Rn(p, E),
      L
    );
  }
  function T(p, d, m, S) {
    if (
      (typeof m == "object" &&
        m !== null &&
        m.type === Yn &&
        m.key === null &&
        (m = m.props.children),
      typeof m == "object" && m !== null)
    ) {
      switch (m.$$typeof) {
        case xr:
          e: {
            for (var L = m.key, j = d; j !== null;) {
              if (j.key === L) {
                if (((L = m.type), L === Yn)) {
                  if (j.tag === 7) {
                    (t(p, j.sibling),
                      (d = l(j, m.props.children)),
                      (d.return = p),
                      (p = d));
                    break e;
                  }
                } else if (
                  j.elementType === L ||
                  (typeof L == "object" &&
                    L !== null &&
                    L.$$typeof === cn &&
                    Ja(L) === j.type)
                ) {
                  (t(p, j.sibling),
                    (d = l(j, m.props)),
                    (d.ref = Mt(p, j, m)),
                    (d.return = p),
                    (p = d));
                  break e;
                }
                t(p, j);
                break;
              } else n(p, j);
              j = j.sibling;
            }
            m.type === Yn
              ? ((d = Dn(m.props.children, p.mode, S, m.key)),
                (d.return = p),
                (p = d))
              : ((S = Jr(m.type, m.key, m.props, null, p.mode, S)),
                (S.ref = Mt(p, d, m)),
                (S.return = p),
                (p = S));
          }
          return a(p);
        case bn:
          e: {
            for (j = m.key; d !== null;) {
              if (d.key === j)
                if (
                  d.tag === 4 &&
                  d.stateNode.containerInfo === m.containerInfo &&
                  d.stateNode.implementation === m.implementation
                ) {
                  (t(p, d.sibling),
                    (d = l(d, m.children || [])),
                    (d.return = p),
                    (p = d));
                  break e;
                } else {
                  t(p, d);
                  break;
                }
              else n(p, d);
              d = d.sibling;
            }
            ((d = fl(m, p.mode, S)), (d.return = p), (p = d));
          }
          return a(p);
        case cn:
          return ((j = m._init), T(p, d, j(m._payload), S));
      }
      if (Ft(m)) return w(p, d, m, S);
      if (Ct(m)) return N(p, d, m, S);
      zr(p, m);
    }
    return (typeof m == "string" && m !== "") || typeof m == "number"
      ? ((m = "" + m),
        d !== null && d.tag === 6
          ? (t(p, d.sibling), (d = l(d, m)), (d.return = p), (p = d))
          : (t(p, d), (d = dl(m, p.mode, S)), (d.return = p), (p = d)),
        a(p))
      : t(p, d);
  }
  return T;
}
var vt = Uu(!0),
  Vu = Uu(!1),
  os = _n(null),
  us = null,
  st = null,
  Oi = null;
function qi() {
  Oi = st = us = null;
}
function Di(e) {
  var n = os.current;
  (V(os), (e._currentValue = n));
}
function bl(e, n, t) {
  for (; e !== null;) {
    var r = e.alternate;
    if (
      ((e.childLanes & n) !== n
        ? ((e.childLanes |= n), r !== null && (r.childLanes |= n))
        : r !== null && (r.childLanes & n) !== n && (r.childLanes |= n),
      e === t)
    )
      break;
    e = e.return;
  }
}
function dt(e, n) {
  ((us = e),
    (Oi = st = null),
    (e = e.dependencies),
    e !== null &&
      e.firstContext !== null &&
      (e.lanes & n && (je = !0), (e.firstContext = null)));
}
function Ae(e) {
  var n = e._currentValue;
  if (Oi !== e)
    if (((e = { context: e, memoizedValue: n, next: null }), st === null)) {
      if (us === null) throw Error(C(308));
      ((st = e), (us.dependencies = { lanes: 0, firstContext: e }));
    } else st = st.next = e;
  return n;
}
var Fn = null;
function Ii(e) {
  Fn === null ? (Fn = [e]) : Fn.push(e);
}
function Wu(e, n, t, r) {
  var l = n.interleaved;
  return (
    l === null ? ((t.next = t), Ii(n)) : ((t.next = l.next), (l.next = t)),
    (n.interleaved = t),
    sn(e, r)
  );
}
function sn(e, n) {
  e.lanes |= n;
  var t = e.alternate;
  for (t !== null && (t.lanes |= n), t = e, e = e.return; e !== null;)
    ((e.childLanes |= n),
      (t = e.alternate),
      t !== null && (t.childLanes |= n),
      (t = e),
      (e = e.return));
  return t.tag === 3 ? t.stateNode : null;
}
var dn = !1;
function $i(e) {
  e.updateQueue = {
    baseState: e.memoizedState,
    firstBaseUpdate: null,
    lastBaseUpdate: null,
    shared: { pending: null, interleaved: null, lanes: 0 },
    effects: null
  };
}
function Hu(e, n) {
  ((e = e.updateQueue),
    n.updateQueue === e &&
      (n.updateQueue = {
        baseState: e.baseState,
        firstBaseUpdate: e.firstBaseUpdate,
        lastBaseUpdate: e.lastBaseUpdate,
        shared: e.shared,
        effects: e.effects
      }));
}
function en(e, n) {
  return {
    eventTime: e,
    lane: n,
    tag: 0,
    payload: null,
    callback: null,
    next: null
  };
}
function jn(e, n, t) {
  var r = e.updateQueue;
  if (r === null) return null;
  if (((r = r.shared), D & 2)) {
    var l = r.pending;
    return (
      l === null ? (n.next = n) : ((n.next = l.next), (l.next = n)),
      (r.pending = n),
      sn(e, t)
    );
  }
  return (
    (l = r.interleaved),
    l === null ? ((n.next = n), Ii(r)) : ((n.next = l.next), (l.next = n)),
    (r.interleaved = n),
    sn(e, t)
  );
}
function Br(e, n, t) {
  if (
    ((n = n.updateQueue), n !== null && ((n = n.shared), (t & 4194240) !== 0))
  ) {
    var r = n.lanes;
    ((r &= e.pendingLanes), (t |= r), (n.lanes = t), Ei(e, t));
  }
}
function Ka(e, n) {
  var t = e.updateQueue,
    r = e.alternate;
  if (r !== null && ((r = r.updateQueue), t === r)) {
    var l = null,
      i = null;
    if (((t = t.firstBaseUpdate), t !== null)) {
      do {
        var a = {
          eventTime: t.eventTime,
          lane: t.lane,
          tag: t.tag,
          payload: t.payload,
          callback: t.callback,
          next: null
        };
        (i === null ? (l = i = a) : (i = i.next = a), (t = t.next));
      } while (t !== null);
      i === null ? (l = i = n) : (i = i.next = n);
    } else l = i = n;
    ((t = {
      baseState: r.baseState,
      firstBaseUpdate: l,
      lastBaseUpdate: i,
      shared: r.shared,
      effects: r.effects
    }),
      (e.updateQueue = t));
    return;
  }
  ((e = t.lastBaseUpdate),
    e === null ? (t.firstBaseUpdate = n) : (e.next = n),
    (t.lastBaseUpdate = n));
}
function cs(e, n, t, r) {
  var l = e.updateQueue;
  dn = !1;
  var i = l.firstBaseUpdate,
    a = l.lastBaseUpdate,
    o = l.shared.pending;
  if (o !== null) {
    l.shared.pending = null;
    var u = o,
      c = u.next;
    ((u.next = null), a === null ? (i = c) : (a.next = c), (a = u));
    var v = e.alternate;
    v !== null &&
      ((v = v.updateQueue),
      (o = v.lastBaseUpdate),
      o !== a &&
        (o === null ? (v.firstBaseUpdate = c) : (o.next = c),
        (v.lastBaseUpdate = u)));
  }
  if (i !== null) {
    var h = l.baseState;
    ((a = 0), (v = c = u = null), (o = i));
    do {
      var f = o.lane,
        y = o.eventTime;
      if ((r & f) === f) {
        v !== null &&
          (v = v.next =
            {
              eventTime: y,
              lane: 0,
              tag: o.tag,
              payload: o.payload,
              callback: o.callback,
              next: null
            });
        e: {
          var w = e,
            N = o;
          switch (((f = n), (y = t), N.tag)) {
            case 1:
              if (((w = N.payload), typeof w == "function")) {
                h = w.call(y, h, f);
                break e;
              }
              h = w;
              break e;
            case 3:
              w.flags = (w.flags & -65537) | 128;
            case 0:
              if (
                ((w = N.payload),
                (f = typeof w == "function" ? w.call(y, h, f) : w),
                f == null)
              )
                break e;
              h = J({}, h, f);
              break e;
            case 2:
              dn = !0;
          }
        }
        o.callback !== null &&
          o.lane !== 0 &&
          ((e.flags |= 64),
          (f = l.effects),
          f === null ? (l.effects = [o]) : f.push(o));
      } else
        ((y = {
          eventTime: y,
          lane: f,
          tag: o.tag,
          payload: o.payload,
          callback: o.callback,
          next: null
        }),
          v === null ? ((c = v = y), (u = h)) : (v = v.next = y),
          (a |= f));
      if (((o = o.next), o === null)) {
        if (((o = l.shared.pending), o === null)) break;
        ((f = o),
          (o = f.next),
          (f.next = null),
          (l.lastBaseUpdate = f),
          (l.shared.pending = null));
      }
    } while (!0);
    if (
      (v === null && (u = h),
      (l.baseState = u),
      (l.firstBaseUpdate = c),
      (l.lastBaseUpdate = v),
      (n = l.shared.interleaved),
      n !== null)
    ) {
      l = n;
      do ((a |= l.lane), (l = l.next));
      while (l !== n);
    } else i === null && (l.shared.lanes = 0);
    ((Un |= a), (e.lanes = a), (e.memoizedState = h));
  }
}
function ba(e, n, t) {
  if (((e = n.effects), (n.effects = null), e !== null))
    for (n = 0; n < e.length; n++) {
      var r = e[n],
        l = r.callback;
      if (l !== null) {
        if (((r.callback = null), (r = t), typeof l != "function"))
          throw Error(C(191, l));
        l.call(r);
      }
    }
}
var hr = {},
  Ke = _n(hr),
  sr = _n(hr),
  lr = _n(hr);
function On(e) {
  if (e === hr) throw Error(C(174));
  return e;
}
function Bi(e, n) {
  switch ((B(lr, n), B(sr, e), B(Ke, hr), (e = n.nodeType), e)) {
    case 9:
    case 11:
      n = (n = n.documentElement) ? n.namespaceURI : Pl(null, "");
      break;
    default:
      ((e = e === 8 ? n.parentNode : n),
        (n = e.namespaceURI || null),
        (e = e.tagName),
        (n = Pl(n, e)));
  }
  (V(Ke), B(Ke, n));
}
function yt() {
  (V(Ke), V(sr), V(lr));
}
function Qu(e) {
  On(lr.current);
  var n = On(Ke.current),
    t = Pl(n, e.type);
  n !== t && (B(sr, e), B(Ke, t));
}
function Ui(e) {
  sr.current === e && (V(Ke), V(sr));
}
var H = _n(0);
function ds(e) {
  for (var n = e; n !== null;) {
    if (n.tag === 13) {
      var t = n.memoizedState;
      if (
        t !== null &&
        ((t = t.dehydrated), t === null || t.data === "$?" || t.data === "$!")
      )
        return n;
    } else if (n.tag === 19 && n.memoizedProps.revealOrder !== void 0) {
      if (n.flags & 128) return n;
    } else if (n.child !== null) {
      ((n.child.return = n), (n = n.child));
      continue;
    }
    if (n === e) break;
    for (; n.sibling === null;) {
      if (n.return === null || n.return === e) return null;
      n = n.return;
    }
    ((n.sibling.return = n.return), (n = n.sibling));
  }
  return null;
}
var ll = [];
function Vi() {
  for (var e = 0; e < ll.length; e++)
    ll[e]._workInProgressVersionPrimary = null;
  ll.length = 0;
}
var Ur = on.ReactCurrentDispatcher,
  il = on.ReactCurrentBatchConfig,
  Bn = 0,
  Q = null,
  ee = null,
  se = null,
  fs = !1,
  Vt = !1,
  ir = 0,
  Qf = 0;
function ue() {
  throw Error(C(321));
}
function Wi(e, n) {
  if (n === null) return !1;
  for (var t = 0; t < n.length && t < e.length; t++)
    if (!Ve(e[t], n[t])) return !1;
  return !0;
}
function Hi(e, n, t, r, l, i) {
  if (
    ((Bn = i),
    (Q = n),
    (n.memoizedState = null),
    (n.updateQueue = null),
    (n.lanes = 0),
    (Ur.current = e === null || e.memoizedState === null ? Yf : Xf),
    (e = t(r, l)),
    Vt)
  ) {
    i = 0;
    do {
      if (((Vt = !1), (ir = 0), 25 <= i)) throw Error(C(301));
      ((i += 1),
        (se = ee = null),
        (n.updateQueue = null),
        (Ur.current = Gf),
        (e = t(r, l)));
    } while (Vt);
  }
  if (
    ((Ur.current = ps),
    (n = ee !== null && ee.next !== null),
    (Bn = 0),
    (se = ee = Q = null),
    (fs = !1),
    n)
  )
    throw Error(C(300));
  return e;
}
function Qi() {
  var e = ir !== 0;
  return ((ir = 0), e);
}
function He() {
  var e = {
    memoizedState: null,
    baseState: null,
    baseQueue: null,
    queue: null,
    next: null
  };
  return (se === null ? (Q.memoizedState = se = e) : (se = se.next = e), se);
}
function Fe() {
  if (ee === null) {
    var e = Q.alternate;
    e = e !== null ? e.memoizedState : null;
  } else e = ee.next;
  var n = se === null ? Q.memoizedState : se.next;
  if (n !== null) ((se = n), (ee = e));
  else {
    if (e === null) throw Error(C(310));
    ((ee = e),
      (e = {
        memoizedState: ee.memoizedState,
        baseState: ee.baseState,
        baseQueue: ee.baseQueue,
        queue: ee.queue,
        next: null
      }),
      se === null ? (Q.memoizedState = se = e) : (se = se.next = e));
  }
  return se;
}
function ar(e, n) {
  return typeof n == "function" ? n(e) : n;
}
function al(e) {
  var n = Fe(),
    t = n.queue;
  if (t === null) throw Error(C(311));
  t.lastRenderedReducer = e;
  var r = ee,
    l = r.baseQueue,
    i = t.pending;
  if (i !== null) {
    if (l !== null) {
      var a = l.next;
      ((l.next = i.next), (i.next = a));
    }
    ((r.baseQueue = l = i), (t.pending = null));
  }
  if (l !== null) {
    ((i = l.next), (r = r.baseState));
    var o = (a = null),
      u = null,
      c = i;
    do {
      var v = c.lane;
      if ((Bn & v) === v)
        (u !== null &&
          (u = u.next =
            {
              lane: 0,
              action: c.action,
              hasEagerState: c.hasEagerState,
              eagerState: c.eagerState,
              next: null
            }),
          (r = c.hasEagerState ? c.eagerState : e(r, c.action)));
      else {
        var h = {
          lane: v,
          action: c.action,
          hasEagerState: c.hasEagerState,
          eagerState: c.eagerState,
          next: null
        };
        (u === null ? ((o = u = h), (a = r)) : (u = u.next = h),
          (Q.lanes |= v),
          (Un |= v));
      }
      c = c.next;
    } while (c !== null && c !== i);
    (u === null ? (a = r) : (u.next = o),
      Ve(r, n.memoizedState) || (je = !0),
      (n.memoizedState = r),
      (n.baseState = a),
      (n.baseQueue = u),
      (t.lastRenderedState = r));
  }
  if (((e = t.interleaved), e !== null)) {
    l = e;
    do ((i = l.lane), (Q.lanes |= i), (Un |= i), (l = l.next));
    while (l !== e);
  } else l === null && (t.lanes = 0);
  return [n.memoizedState, t.dispatch];
}
function ol(e) {
  var n = Fe(),
    t = n.queue;
  if (t === null) throw Error(C(311));
  t.lastRenderedReducer = e;
  var r = t.dispatch,
    l = t.pending,
    i = n.memoizedState;
  if (l !== null) {
    t.pending = null;
    var a = (l = l.next);
    do ((i = e(i, a.action)), (a = a.next));
    while (a !== l);
    (Ve(i, n.memoizedState) || (je = !0),
      (n.memoizedState = i),
      n.baseQueue === null && (n.baseState = i),
      (t.lastRenderedState = i));
  }
  return [i, r];
}
function Ju() {}
function Ku(e, n) {
  var t = Q,
    r = Fe(),
    l = n(),
    i = !Ve(r.memoizedState, l);
  if (
    (i && ((r.memoizedState = l), (je = !0)),
    (r = r.queue),
    Ji(Xu.bind(null, t, r, e), [e]),
    r.getSnapshot !== n || i || (se !== null && se.memoizedState.tag & 1))
  ) {
    if (
      ((t.flags |= 2048),
      or(9, Yu.bind(null, t, r, l, n), void 0, null),
      le === null)
    )
      throw Error(C(349));
    Bn & 30 || bu(t, n, l);
  }
  return l;
}
function bu(e, n, t) {
  ((e.flags |= 16384),
    (e = { getSnapshot: n, value: t }),
    (n = Q.updateQueue),
    n === null
      ? ((n = { lastEffect: null, stores: null }),
        (Q.updateQueue = n),
        (n.stores = [e]))
      : ((t = n.stores), t === null ? (n.stores = [e]) : t.push(e)));
}
function Yu(e, n, t, r) {
  ((n.value = t), (n.getSnapshot = r), Gu(n) && Zu(e));
}
function Xu(e, n, t) {
  return t(function () {
    Gu(n) && Zu(e);
  });
}
function Gu(e) {
  var n = e.getSnapshot;
  e = e.value;
  try {
    var t = n();
    return !Ve(e, t);
  } catch {
    return !0;
  }
}
function Zu(e) {
  var n = sn(e, 1);
  n !== null && Ue(n, e, 1, -1);
}
function Ya(e) {
  var n = He();
  return (
    typeof e == "function" && (e = e()),
    (n.memoizedState = n.baseState = e),
    (e = {
      pending: null,
      interleaved: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ar,
      lastRenderedState: e
    }),
    (n.queue = e),
    (e = e.dispatch = bf.bind(null, Q, e)),
    [n.memoizedState, e]
  );
}
function or(e, n, t, r) {
  return (
    (e = { tag: e, create: n, destroy: t, deps: r, next: null }),
    (n = Q.updateQueue),
    n === null
      ? ((n = { lastEffect: null, stores: null }),
        (Q.updateQueue = n),
        (n.lastEffect = e.next = e))
      : ((t = n.lastEffect),
        t === null
          ? (n.lastEffect = e.next = e)
          : ((r = t.next), (t.next = e), (e.next = r), (n.lastEffect = e))),
    e
  );
}
function ec() {
  return Fe().memoizedState;
}
function Vr(e, n, t, r) {
  var l = He();
  ((Q.flags |= e),
    (l.memoizedState = or(1 | n, t, void 0, r === void 0 ? null : r)));
}
function Ls(e, n, t, r) {
  var l = Fe();
  r = r === void 0 ? null : r;
  var i = void 0;
  if (ee !== null) {
    var a = ee.memoizedState;
    if (((i = a.destroy), r !== null && Wi(r, a.deps))) {
      l.memoizedState = or(n, t, i, r);
      return;
    }
  }
  ((Q.flags |= e), (l.memoizedState = or(1 | n, t, i, r)));
}
function Xa(e, n) {
  return Vr(8390656, 8, e, n);
}
function Ji(e, n) {
  return Ls(2048, 8, e, n);
}
function nc(e, n) {
  return Ls(4, 2, e, n);
}
function tc(e, n) {
  return Ls(4, 4, e, n);
}
function rc(e, n) {
  if (typeof n == "function")
    return (
      (e = e()),
      n(e),
      function () {
        n(null);
      }
    );
  if (n != null)
    return (
      (e = e()),
      (n.current = e),
      function () {
        n.current = null;
      }
    );
}
function sc(e, n, t) {
  return (
    (t = t != null ? t.concat([e]) : null),
    Ls(4, 4, rc.bind(null, n, e), t)
  );
}
function Ki() {}
function lc(e, n) {
  var t = Fe();
  n = n === void 0 ? null : n;
  var r = t.memoizedState;
  return r !== null && n !== null && Wi(n, r[1])
    ? r[0]
    : ((t.memoizedState = [e, n]), e);
}
function ic(e, n) {
  var t = Fe();
  n = n === void 0 ? null : n;
  var r = t.memoizedState;
  return r !== null && n !== null && Wi(n, r[1])
    ? r[0]
    : ((e = e()), (t.memoizedState = [e, n]), e);
}
function ac(e, n, t) {
  return Bn & 21
    ? (Ve(t, n) || ((t = fu()), (Q.lanes |= t), (Un |= t), (e.baseState = !0)),
      n)
    : (e.baseState && ((e.baseState = !1), (je = !0)), (e.memoizedState = t));
}
function Jf(e, n) {
  var t = $;
  (($ = t !== 0 && 4 > t ? t : 4), e(!0));
  var r = il.transition;
  il.transition = {};
  try {
    (e(!1), n());
  } finally {
    (($ = t), (il.transition = r));
  }
}
function oc() {
  return Fe().memoizedState;
}
function Kf(e, n, t) {
  var r = Nn(e);
  if (
    ((t = {
      lane: r,
      action: t,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }),
    uc(e))
  )
    cc(n, t);
  else if (((t = Wu(e, n, t, r)), t !== null)) {
    var l = he();
    (Ue(t, e, r, l), dc(t, n, r));
  }
}
function bf(e, n, t) {
  var r = Nn(e),
    l = { lane: r, action: t, hasEagerState: !1, eagerState: null, next: null };
  if (uc(e)) cc(n, l);
  else {
    var i = e.alternate;
    if (
      e.lanes === 0 &&
      (i === null || i.lanes === 0) &&
      ((i = n.lastRenderedReducer), i !== null)
    )
      try {
        var a = n.lastRenderedState,
          o = i(a, t);
        if (((l.hasEagerState = !0), (l.eagerState = o), Ve(o, a))) {
          var u = n.interleaved;
          (u === null
            ? ((l.next = l), Ii(n))
            : ((l.next = u.next), (u.next = l)),
            (n.interleaved = l));
          return;
        }
      } catch {
      } finally {
      }
    ((t = Wu(e, n, l, r)),
      t !== null && ((l = he()), Ue(t, e, r, l), dc(t, n, r)));
  }
}
function uc(e) {
  var n = e.alternate;
  return e === Q || (n !== null && n === Q);
}
function cc(e, n) {
  Vt = fs = !0;
  var t = e.pending;
  (t === null ? (n.next = n) : ((n.next = t.next), (t.next = n)),
    (e.pending = n));
}
function dc(e, n, t) {
  if (t & 4194240) {
    var r = n.lanes;
    ((r &= e.pendingLanes), (t |= r), (n.lanes = t), Ei(e, t));
  }
}
var ps = {
    readContext: Ae,
    useCallback: ue,
    useContext: ue,
    useEffect: ue,
    useImperativeHandle: ue,
    useInsertionEffect: ue,
    useLayoutEffect: ue,
    useMemo: ue,
    useReducer: ue,
    useRef: ue,
    useState: ue,
    useDebugValue: ue,
    useDeferredValue: ue,
    useTransition: ue,
    useMutableSource: ue,
    useSyncExternalStore: ue,
    useId: ue,
    unstable_isNewReconciler: !1
  },
  Yf = {
    readContext: Ae,
    useCallback: function (e, n) {
      return ((He().memoizedState = [e, n === void 0 ? null : n]), e);
    },
    useContext: Ae,
    useEffect: Xa,
    useImperativeHandle: function (e, n, t) {
      return (
        (t = t != null ? t.concat([e]) : null),
        Vr(4194308, 4, rc.bind(null, n, e), t)
      );
    },
    useLayoutEffect: function (e, n) {
      return Vr(4194308, 4, e, n);
    },
    useInsertionEffect: function (e, n) {
      return Vr(4, 2, e, n);
    },
    useMemo: function (e, n) {
      var t = He();
      return (
        (n = n === void 0 ? null : n),
        (e = e()),
        (t.memoizedState = [e, n]),
        e
      );
    },
    useReducer: function (e, n, t) {
      var r = He();
      return (
        (n = t !== void 0 ? t(n) : n),
        (r.memoizedState = r.baseState = n),
        (e = {
          pending: null,
          interleaved: null,
          lanes: 0,
          dispatch: null,
          lastRenderedReducer: e,
          lastRenderedState: n
        }),
        (r.queue = e),
        (e = e.dispatch = Kf.bind(null, Q, e)),
        [r.memoizedState, e]
      );
    },
    useRef: function (e) {
      var n = He();
      return ((e = { current: e }), (n.memoizedState = e));
    },
    useState: Ya,
    useDebugValue: Ki,
    useDeferredValue: function (e) {
      return (He().memoizedState = e);
    },
    useTransition: function () {
      var e = Ya(!1),
        n = e[0];
      return ((e = Jf.bind(null, e[1])), (He().memoizedState = e), [n, e]);
    },
    useMutableSource: function () {},
    useSyncExternalStore: function (e, n, t) {
      var r = Q,
        l = He();
      if (W) {
        if (t === void 0) throw Error(C(407));
        t = t();
      } else {
        if (((t = n()), le === null)) throw Error(C(349));
        Bn & 30 || bu(r, n, t);
      }
      l.memoizedState = t;
      var i = { value: t, getSnapshot: n };
      return (
        (l.queue = i),
        Xa(Xu.bind(null, r, i, e), [e]),
        (r.flags |= 2048),
        or(9, Yu.bind(null, r, i, t, n), void 0, null),
        t
      );
    },
    useId: function () {
      var e = He(),
        n = le.identifierPrefix;
      if (W) {
        var t = Ze,
          r = Ge;
        ((t = (r & ~(1 << (32 - Be(r) - 1))).toString(32) + t),
          (n = ":" + n + "R" + t),
          (t = ir++),
          0 < t && (n += "H" + t.toString(32)),
          (n += ":"));
      } else ((t = Qf++), (n = ":" + n + "r" + t.toString(32) + ":"));
      return (e.memoizedState = n);
    },
    unstable_isNewReconciler: !1
  },
  Xf = {
    readContext: Ae,
    useCallback: lc,
    useContext: Ae,
    useEffect: Ji,
    useImperativeHandle: sc,
    useInsertionEffect: nc,
    useLayoutEffect: tc,
    useMemo: ic,
    useReducer: al,
    useRef: ec,
    useState: function () {
      return al(ar);
    },
    useDebugValue: Ki,
    useDeferredValue: function (e) {
      var n = Fe();
      return ac(n, ee.memoizedState, e);
    },
    useTransition: function () {
      var e = al(ar)[0],
        n = Fe().memoizedState;
      return [e, n];
    },
    useMutableSource: Ju,
    useSyncExternalStore: Ku,
    useId: oc,
    unstable_isNewReconciler: !1
  },
  Gf = {
    readContext: Ae,
    useCallback: lc,
    useContext: Ae,
    useEffect: Ji,
    useImperativeHandle: sc,
    useInsertionEffect: nc,
    useLayoutEffect: tc,
    useMemo: ic,
    useReducer: ol,
    useRef: ec,
    useState: function () {
      return ol(ar);
    },
    useDebugValue: Ki,
    useDeferredValue: function (e) {
      var n = Fe();
      return ee === null ? (n.memoizedState = e) : ac(n, ee.memoizedState, e);
    },
    useTransition: function () {
      var e = ol(ar)[0],
        n = Fe().memoizedState;
      return [e, n];
    },
    useMutableSource: Ju,
    useSyncExternalStore: Ku,
    useId: oc,
    unstable_isNewReconciler: !1
  };
function De(e, n) {
  if (e && e.defaultProps) {
    ((n = J({}, n)), (e = e.defaultProps));
    for (var t in e) n[t] === void 0 && (n[t] = e[t]);
    return n;
  }
  return n;
}
function Yl(e, n, t, r) {
  ((n = e.memoizedState),
    (t = t(r, n)),
    (t = t == null ? n : J({}, n, t)),
    (e.memoizedState = t),
    e.lanes === 0 && (e.updateQueue.baseState = t));
}
var Ps = {
  isMounted: function (e) {
    return (e = e._reactInternals) ? Qn(e) === e : !1;
  },
  enqueueSetState: function (e, n, t) {
    e = e._reactInternals;
    var r = he(),
      l = Nn(e),
      i = en(r, l);
    ((i.payload = n),
      t != null && (i.callback = t),
      (n = jn(e, i, l)),
      n !== null && (Ue(n, e, l, r), Br(n, e, l)));
  },
  enqueueReplaceState: function (e, n, t) {
    e = e._reactInternals;
    var r = he(),
      l = Nn(e),
      i = en(r, l);
    ((i.tag = 1),
      (i.payload = n),
      t != null && (i.callback = t),
      (n = jn(e, i, l)),
      n !== null && (Ue(n, e, l, r), Br(n, e, l)));
  },
  enqueueForceUpdate: function (e, n) {
    e = e._reactInternals;
    var t = he(),
      r = Nn(e),
      l = en(t, r);
    ((l.tag = 2),
      n != null && (l.callback = n),
      (n = jn(e, l, r)),
      n !== null && (Ue(n, e, r, t), Br(n, e, r)));
  }
};
function Ga(e, n, t, r, l, i, a) {
  return (
    (e = e.stateNode),
    typeof e.shouldComponentUpdate == "function"
      ? e.shouldComponentUpdate(r, i, a)
      : n.prototype && n.prototype.isPureReactComponent
        ? !er(t, r) || !er(l, i)
        : !0
  );
}
function fc(e, n, t) {
  var r = !1,
    l = En,
    i = n.contextType;
  return (
    typeof i == "object" && i !== null
      ? (i = Ae(i))
      : ((l = Ne(n) ? In : pe.current),
        (r = n.contextTypes),
        (i = (r = r != null) ? mt(e, l) : En)),
    (n = new n(t, i)),
    (e.memoizedState = n.state !== null && n.state !== void 0 ? n.state : null),
    (n.updater = Ps),
    (e.stateNode = n),
    (n._reactInternals = e),
    r &&
      ((e = e.stateNode),
      (e.__reactInternalMemoizedUnmaskedChildContext = l),
      (e.__reactInternalMemoizedMaskedChildContext = i)),
    n
  );
}
function Za(e, n, t, r) {
  ((e = n.state),
    typeof n.componentWillReceiveProps == "function" &&
      n.componentWillReceiveProps(t, r),
    typeof n.UNSAFE_componentWillReceiveProps == "function" &&
      n.UNSAFE_componentWillReceiveProps(t, r),
    n.state !== e && Ps.enqueueReplaceState(n, n.state, null));
}
function Xl(e, n, t, r) {
  var l = e.stateNode;
  ((l.props = t), (l.state = e.memoizedState), (l.refs = {}), $i(e));
  var i = n.contextType;
  (typeof i == "object" && i !== null
    ? (l.context = Ae(i))
    : ((i = Ne(n) ? In : pe.current), (l.context = mt(e, i))),
    (l.state = e.memoizedState),
    (i = n.getDerivedStateFromProps),
    typeof i == "function" && (Yl(e, n, i, t), (l.state = e.memoizedState)),
    typeof n.getDerivedStateFromProps == "function" ||
      typeof l.getSnapshotBeforeUpdate == "function" ||
      (typeof l.UNSAFE_componentWillMount != "function" &&
        typeof l.componentWillMount != "function") ||
      ((n = l.state),
      typeof l.componentWillMount == "function" && l.componentWillMount(),
      typeof l.UNSAFE_componentWillMount == "function" &&
        l.UNSAFE_componentWillMount(),
      n !== l.state && Ps.enqueueReplaceState(l, l.state, null),
      cs(e, t, l, r),
      (l.state = e.memoizedState)),
    typeof l.componentDidMount == "function" && (e.flags |= 4194308));
}
function gt(e, n) {
  try {
    var t = "",
      r = n;
    do ((t += Ed(r)), (r = r.return));
    while (r);
    var l = t;
  } catch (i) {
    l =
      `
Error generating stack: ` +
      i.message +
      `
` +
      i.stack;
  }
  return { value: e, source: n, stack: l, digest: null };
}
function ul(e, n, t) {
  return { value: e, source: null, stack: t ?? null, digest: n ?? null };
}
function Gl(e, n) {
  try {
    console.error(n.value);
  } catch (t) {
    setTimeout(function () {
      throw t;
    });
  }
}
var Zf = typeof WeakMap == "function" ? WeakMap : Map;
function pc(e, n, t) {
  ((t = en(-1, t)), (t.tag = 3), (t.payload = { element: null }));
  var r = n.value;
  return (
    (t.callback = function () {
      (hs || ((hs = !0), (oi = r)), Gl(e, n));
    }),
    t
  );
}
function mc(e, n, t) {
  ((t = en(-1, t)), (t.tag = 3));
  var r = e.type.getDerivedStateFromError;
  if (typeof r == "function") {
    var l = n.value;
    ((t.payload = function () {
      return r(l);
    }),
      (t.callback = function () {
        Gl(e, n);
      }));
  }
  var i = e.stateNode;
  return (
    i !== null &&
      typeof i.componentDidCatch == "function" &&
      (t.callback = function () {
        (Gl(e, n),
          typeof r != "function" &&
            (wn === null ? (wn = new Set([this])) : wn.add(this)));
        var a = n.stack;
        this.componentDidCatch(n.value, {
          componentStack: a !== null ? a : ""
        });
      }),
    t
  );
}
function eo(e, n, t) {
  var r = e.pingCache;
  if (r === null) {
    r = e.pingCache = new Zf();
    var l = new Set();
    r.set(n, l);
  } else ((l = r.get(n)), l === void 0 && ((l = new Set()), r.set(n, l)));
  l.has(t) || (l.add(t), (e = pp.bind(null, e, n, t)), n.then(e, e));
}
function no(e) {
  do {
    var n;
    if (
      ((n = e.tag === 13) &&
        ((n = e.memoizedState), (n = n !== null ? n.dehydrated !== null : !0)),
      n)
    )
      return e;
    e = e.return;
  } while (e !== null);
  return null;
}
function to(e, n, t, r, l) {
  return e.mode & 1
    ? ((e.flags |= 65536), (e.lanes = l), e)
    : (e === n
        ? (e.flags |= 65536)
        : ((e.flags |= 128),
          (t.flags |= 131072),
          (t.flags &= -52805),
          t.tag === 1 &&
            (t.alternate === null
              ? (t.tag = 17)
              : ((n = en(-1, 1)), (n.tag = 2), jn(t, n, 1))),
          (t.lanes |= 1)),
      e);
}
var ep = on.ReactCurrentOwner,
  je = !1;
function me(e, n, t, r) {
  n.child = e === null ? Vu(n, null, t, r) : vt(n, e.child, t, r);
}
function ro(e, n, t, r, l) {
  t = t.render;
  var i = n.ref;
  return (
    dt(n, l),
    (r = Hi(e, n, t, r, i, l)),
    (t = Qi()),
    e !== null && !je
      ? ((n.updateQueue = e.updateQueue),
        (n.flags &= -2053),
        (e.lanes &= ~l),
        ln(e, n, l))
      : (W && t && Ti(n), (n.flags |= 1), me(e, n, r, l), n.child)
  );
}
function so(e, n, t, r, l) {
  if (e === null) {
    var i = t.type;
    return typeof i == "function" &&
      !ta(i) &&
      i.defaultProps === void 0 &&
      t.compare === null &&
      t.defaultProps === void 0
      ? ((n.tag = 15), (n.type = i), hc(e, n, i, r, l))
      : ((e = Jr(t.type, null, r, n, n.mode, l)),
        (e.ref = n.ref),
        (e.return = n),
        (n.child = e));
  }
  if (((i = e.child), !(e.lanes & l))) {
    var a = i.memoizedProps;
    if (
      ((t = t.compare), (t = t !== null ? t : er), t(a, r) && e.ref === n.ref)
    )
      return ln(e, n, l);
  }
  return (
    (n.flags |= 1),
    (e = kn(i, r)),
    (e.ref = n.ref),
    (e.return = n),
    (n.child = e)
  );
}
function hc(e, n, t, r, l) {
  if (e !== null) {
    var i = e.memoizedProps;
    if (er(i, r) && e.ref === n.ref)
      if (((je = !1), (n.pendingProps = r = i), (e.lanes & l) !== 0))
        e.flags & 131072 && (je = !0);
      else return ((n.lanes = e.lanes), ln(e, n, l));
  }
  return Zl(e, n, t, r, l);
}
function vc(e, n, t) {
  var r = n.pendingProps,
    l = r.children,
    i = e !== null ? e.memoizedState : null;
  if (r.mode === "hidden")
    if (!(n.mode & 1))
      ((n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        B(it, Se),
        (Se |= t));
    else {
      if (!(t & 1073741824))
        return (
          (e = i !== null ? i.baseLanes | t : t),
          (n.lanes = n.childLanes = 1073741824),
          (n.memoizedState = {
            baseLanes: e,
            cachePool: null,
            transitions: null
          }),
          (n.updateQueue = null),
          B(it, Se),
          (Se |= e),
          null
        );
      ((n.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }),
        (r = i !== null ? i.baseLanes : t),
        B(it, Se),
        (Se |= r));
    }
  else
    (i !== null ? ((r = i.baseLanes | t), (n.memoizedState = null)) : (r = t),
      B(it, Se),
      (Se |= r));
  return (me(e, n, l, t), n.child);
}
function yc(e, n) {
  var t = n.ref;
  ((e === null && t !== null) || (e !== null && e.ref !== t)) &&
    ((n.flags |= 512), (n.flags |= 2097152));
}
function Zl(e, n, t, r, l) {
  var i = Ne(t) ? In : pe.current;
  return (
    (i = mt(n, i)),
    dt(n, l),
    (t = Hi(e, n, t, r, i, l)),
    (r = Qi()),
    e !== null && !je
      ? ((n.updateQueue = e.updateQueue),
        (n.flags &= -2053),
        (e.lanes &= ~l),
        ln(e, n, l))
      : (W && r && Ti(n), (n.flags |= 1), me(e, n, t, l), n.child)
  );
}
function lo(e, n, t, r, l) {
  if (Ne(t)) {
    var i = !0;
    ls(n);
  } else i = !1;
  if ((dt(n, l), n.stateNode === null))
    (Wr(e, n), fc(n, t, r), Xl(n, t, r, l), (r = !0));
  else if (e === null) {
    var a = n.stateNode,
      o = n.memoizedProps;
    a.props = o;
    var u = a.context,
      c = t.contextType;
    typeof c == "object" && c !== null
      ? (c = Ae(c))
      : ((c = Ne(t) ? In : pe.current), (c = mt(n, c)));
    var v = t.getDerivedStateFromProps,
      h =
        typeof v == "function" ||
        typeof a.getSnapshotBeforeUpdate == "function";
    (h ||
      (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
        typeof a.componentWillReceiveProps != "function") ||
      ((o !== r || u !== c) && Za(n, a, r, c)),
      (dn = !1));
    var f = n.memoizedState;
    ((a.state = f),
      cs(n, r, a, l),
      (u = n.memoizedState),
      o !== r || f !== u || we.current || dn
        ? (typeof v == "function" && (Yl(n, t, v, r), (u = n.memoizedState)),
          (o = dn || Ga(n, t, o, r, f, u, c))
            ? (h ||
                (typeof a.UNSAFE_componentWillMount != "function" &&
                  typeof a.componentWillMount != "function") ||
                (typeof a.componentWillMount == "function" &&
                  a.componentWillMount(),
                typeof a.UNSAFE_componentWillMount == "function" &&
                  a.UNSAFE_componentWillMount()),
              typeof a.componentDidMount == "function" && (n.flags |= 4194308))
            : (typeof a.componentDidMount == "function" && (n.flags |= 4194308),
              (n.memoizedProps = r),
              (n.memoizedState = u)),
          (a.props = r),
          (a.state = u),
          (a.context = c),
          (r = o))
        : (typeof a.componentDidMount == "function" && (n.flags |= 4194308),
          (r = !1)));
  } else {
    ((a = n.stateNode),
      Hu(e, n),
      (o = n.memoizedProps),
      (c = n.type === n.elementType ? o : De(n.type, o)),
      (a.props = c),
      (h = n.pendingProps),
      (f = a.context),
      (u = t.contextType),
      typeof u == "object" && u !== null
        ? (u = Ae(u))
        : ((u = Ne(t) ? In : pe.current), (u = mt(n, u))));
    var y = t.getDerivedStateFromProps;
    ((v =
      typeof y == "function" ||
      typeof a.getSnapshotBeforeUpdate == "function") ||
      (typeof a.UNSAFE_componentWillReceiveProps != "function" &&
        typeof a.componentWillReceiveProps != "function") ||
      ((o !== h || f !== u) && Za(n, a, r, u)),
      (dn = !1),
      (f = n.memoizedState),
      (a.state = f),
      cs(n, r, a, l));
    var w = n.memoizedState;
    o !== h || f !== w || we.current || dn
      ? (typeof y == "function" && (Yl(n, t, y, r), (w = n.memoizedState)),
        (c = dn || Ga(n, t, c, r, f, w, u) || !1)
          ? (v ||
              (typeof a.UNSAFE_componentWillUpdate != "function" &&
                typeof a.componentWillUpdate != "function") ||
              (typeof a.componentWillUpdate == "function" &&
                a.componentWillUpdate(r, w, u),
              typeof a.UNSAFE_componentWillUpdate == "function" &&
                a.UNSAFE_componentWillUpdate(r, w, u)),
            typeof a.componentDidUpdate == "function" && (n.flags |= 4),
            typeof a.getSnapshotBeforeUpdate == "function" && (n.flags |= 1024))
          : (typeof a.componentDidUpdate != "function" ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (n.flags |= 4),
            typeof a.getSnapshotBeforeUpdate != "function" ||
              (o === e.memoizedProps && f === e.memoizedState) ||
              (n.flags |= 1024),
            (n.memoizedProps = r),
            (n.memoizedState = w)),
        (a.props = r),
        (a.state = w),
        (a.context = u),
        (r = c))
      : (typeof a.componentDidUpdate != "function" ||
          (o === e.memoizedProps && f === e.memoizedState) ||
          (n.flags |= 4),
        typeof a.getSnapshotBeforeUpdate != "function" ||
          (o === e.memoizedProps && f === e.memoizedState) ||
          (n.flags |= 1024),
        (r = !1));
  }
  return ei(e, n, t, r, i, l);
}
function ei(e, n, t, r, l, i) {
  yc(e, n);
  var a = (n.flags & 128) !== 0;
  if (!r && !a) return (l && Wa(n, t, !1), ln(e, n, i));
  ((r = n.stateNode), (ep.current = n));
  var o =
    a && typeof t.getDerivedStateFromError != "function" ? null : r.render();
  return (
    (n.flags |= 1),
    e !== null && a
      ? ((n.child = vt(n, e.child, null, i)), (n.child = vt(n, null, o, i)))
      : me(e, n, o, i),
    (n.memoizedState = r.state),
    l && Wa(n, t, !0),
    n.child
  );
}
function gc(e) {
  var n = e.stateNode;
  (n.pendingContext
    ? Va(e, n.pendingContext, n.pendingContext !== n.context)
    : n.context && Va(e, n.context, !1),
    Bi(e, n.containerInfo));
}
function io(e, n, t, r, l) {
  return (ht(), Fi(l), (n.flags |= 256), me(e, n, t, r), n.child);
}
var ni = { dehydrated: null, treeContext: null, retryLane: 0 };
function ti(e) {
  return { baseLanes: e, cachePool: null, transitions: null };
}
function xc(e, n, t) {
  var r = n.pendingProps,
    l = H.current,
    i = !1,
    a = (n.flags & 128) !== 0,
    o;
  if (
    ((o = a) ||
      (o = e !== null && e.memoizedState === null ? !1 : (l & 2) !== 0),
    o
      ? ((i = !0), (n.flags &= -129))
      : (e === null || e.memoizedState !== null) && (l |= 1),
    B(H, l & 1),
    e === null)
  )
    return (
      Kl(n),
      (e = n.memoizedState),
      e !== null && ((e = e.dehydrated), e !== null)
        ? (n.mode & 1
            ? e.data === "$!"
              ? (n.lanes = 8)
              : (n.lanes = 1073741824)
            : (n.lanes = 1),
          null)
        : ((a = r.children),
          (e = r.fallback),
          i
            ? ((r = n.mode),
              (i = n.child),
              (a = { mode: "hidden", children: a }),
              !(r & 1) && i !== null
                ? ((i.childLanes = 0), (i.pendingProps = a))
                : (i = Rs(a, r, 0, null)),
              (e = Dn(e, r, t, null)),
              (i.return = n),
              (e.return = n),
              (i.sibling = e),
              (n.child = i),
              (n.child.memoizedState = ti(t)),
              (n.memoizedState = ni),
              e)
            : bi(n, a))
    );
  if (((l = e.memoizedState), l !== null && ((o = l.dehydrated), o !== null)))
    return np(e, n, a, r, o, l, t);
  if (i) {
    ((i = r.fallback), (a = n.mode), (l = e.child), (o = l.sibling));
    var u = { mode: "hidden", children: r.children };
    return (
      !(a & 1) && n.child !== l
        ? ((r = n.child),
          (r.childLanes = 0),
          (r.pendingProps = u),
          (n.deletions = null))
        : ((r = kn(l, u)), (r.subtreeFlags = l.subtreeFlags & 14680064)),
      o !== null ? (i = kn(o, i)) : ((i = Dn(i, a, t, null)), (i.flags |= 2)),
      (i.return = n),
      (r.return = n),
      (r.sibling = i),
      (n.child = r),
      (r = i),
      (i = n.child),
      (a = e.child.memoizedState),
      (a =
        a === null
          ? ti(t)
          : {
              baseLanes: a.baseLanes | t,
              cachePool: null,
              transitions: a.transitions
            }),
      (i.memoizedState = a),
      (i.childLanes = e.childLanes & ~t),
      (n.memoizedState = ni),
      r
    );
  }
  return (
    (i = e.child),
    (e = i.sibling),
    (r = kn(i, { mode: "visible", children: r.children })),
    !(n.mode & 1) && (r.lanes = t),
    (r.return = n),
    (r.sibling = null),
    e !== null &&
      ((t = n.deletions),
      t === null ? ((n.deletions = [e]), (n.flags |= 16)) : t.push(e)),
    (n.child = r),
    (n.memoizedState = null),
    r
  );
}
function bi(e, n) {
  return (
    (n = Rs({ mode: "visible", children: n }, e.mode, 0, null)),
    (n.return = e),
    (e.child = n)
  );
}
function Mr(e, n, t, r) {
  return (
    r !== null && Fi(r),
    vt(n, e.child, null, t),
    (e = bi(n, n.pendingProps.children)),
    (e.flags |= 2),
    (n.memoizedState = null),
    e
  );
}
function np(e, n, t, r, l, i, a) {
  if (t)
    return n.flags & 256
      ? ((n.flags &= -257), (r = ul(Error(C(422)))), Mr(e, n, a, r))
      : n.memoizedState !== null
        ? ((n.child = e.child), (n.flags |= 128), null)
        : ((i = r.fallback),
          (l = n.mode),
          (r = Rs({ mode: "visible", children: r.children }, l, 0, null)),
          (i = Dn(i, l, a, null)),
          (i.flags |= 2),
          (r.return = n),
          (i.return = n),
          (r.sibling = i),
          (n.child = r),
          n.mode & 1 && vt(n, e.child, null, a),
          (n.child.memoizedState = ti(a)),
          (n.memoizedState = ni),
          i);
  if (!(n.mode & 1)) return Mr(e, n, a, null);
  if (l.data === "$!") {
    if (((r = l.nextSibling && l.nextSibling.dataset), r)) var o = r.dgst;
    return (
      (r = o),
      (i = Error(C(419))),
      (r = ul(i, r, void 0)),
      Mr(e, n, a, r)
    );
  }
  if (((o = (a & e.childLanes) !== 0), je || o)) {
    if (((r = le), r !== null)) {
      switch (a & -a) {
        case 4:
          l = 2;
          break;
        case 16:
          l = 8;
          break;
        case 64:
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
        case 4194304:
        case 8388608:
        case 16777216:
        case 33554432:
        case 67108864:
          l = 32;
          break;
        case 536870912:
          l = 268435456;
          break;
        default:
          l = 0;
      }
      ((l = l & (r.suspendedLanes | a) ? 0 : l),
        l !== 0 &&
          l !== i.retryLane &&
          ((i.retryLane = l), sn(e, l), Ue(r, e, l, -1)));
    }
    return (na(), (r = ul(Error(C(421)))), Mr(e, n, a, r));
  }
  return l.data === "$?"
    ? ((n.flags |= 128),
      (n.child = e.child),
      (n = mp.bind(null, e)),
      (l._reactRetry = n),
      null)
    : ((e = i.treeContext),
      (Ee = xn(l.nextSibling)),
      (Ce = n),
      (W = !0),
      ($e = null),
      e !== null &&
        ((ze[Me++] = Ge),
        (ze[Me++] = Ze),
        (ze[Me++] = $n),
        (Ge = e.id),
        (Ze = e.overflow),
        ($n = n)),
      (n = bi(n, r.children)),
      (n.flags |= 4096),
      n);
}
function ao(e, n, t) {
  e.lanes |= n;
  var r = e.alternate;
  (r !== null && (r.lanes |= n), bl(e.return, n, t));
}
function cl(e, n, t, r, l) {
  var i = e.memoizedState;
  i === null
    ? (e.memoizedState = {
        isBackwards: n,
        rendering: null,
        renderingStartTime: 0,
        last: r,
        tail: t,
        tailMode: l
      })
    : ((i.isBackwards = n),
      (i.rendering = null),
      (i.renderingStartTime = 0),
      (i.last = r),
      (i.tail = t),
      (i.tailMode = l));
}
function jc(e, n, t) {
  var r = n.pendingProps,
    l = r.revealOrder,
    i = r.tail;
  if ((me(e, n, r.children, t), (r = H.current), r & 2))
    ((r = (r & 1) | 2), (n.flags |= 128));
  else {
    if (e !== null && e.flags & 128)
      e: for (e = n.child; e !== null;) {
        if (e.tag === 13) e.memoizedState !== null && ao(e, t, n);
        else if (e.tag === 19) ao(e, t, n);
        else if (e.child !== null) {
          ((e.child.return = e), (e = e.child));
          continue;
        }
        if (e === n) break e;
        for (; e.sibling === null;) {
          if (e.return === null || e.return === n) break e;
          e = e.return;
        }
        ((e.sibling.return = e.return), (e = e.sibling));
      }
    r &= 1;
  }
  if ((B(H, r), !(n.mode & 1))) n.memoizedState = null;
  else
    switch (l) {
      case "forwards":
        for (t = n.child, l = null; t !== null;)
          ((e = t.alternate),
            e !== null && ds(e) === null && (l = t),
            (t = t.sibling));
        ((t = l),
          t === null
            ? ((l = n.child), (n.child = null))
            : ((l = t.sibling), (t.sibling = null)),
          cl(n, !1, l, t, i));
        break;
      case "backwards":
        for (t = null, l = n.child, n.child = null; l !== null;) {
          if (((e = l.alternate), e !== null && ds(e) === null)) {
            n.child = l;
            break;
          }
          ((e = l.sibling), (l.sibling = t), (t = l), (l = e));
        }
        cl(n, !0, t, null, i);
        break;
      case "together":
        cl(n, !1, null, null, void 0);
        break;
      default:
        n.memoizedState = null;
    }
  return n.child;
}
function Wr(e, n) {
  !(n.mode & 1) &&
    e !== null &&
    ((e.alternate = null), (n.alternate = null), (n.flags |= 2));
}
function ln(e, n, t) {
  if (
    (e !== null && (n.dependencies = e.dependencies),
    (Un |= n.lanes),
    !(t & n.childLanes))
  )
    return null;
  if (e !== null && n.child !== e.child) throw Error(C(153));
  if (n.child !== null) {
    for (
      e = n.child, t = kn(e, e.pendingProps), n.child = t, t.return = n;
      e.sibling !== null;
    )
      ((e = e.sibling),
        (t = t.sibling = kn(e, e.pendingProps)),
        (t.return = n));
    t.sibling = null;
  }
  return n.child;
}
function tp(e, n, t) {
  switch (n.tag) {
    case 3:
      (gc(n), ht());
      break;
    case 5:
      Qu(n);
      break;
    case 1:
      Ne(n.type) && ls(n);
      break;
    case 4:
      Bi(n, n.stateNode.containerInfo);
      break;
    case 10:
      var r = n.type._context,
        l = n.memoizedProps.value;
      (B(os, r._currentValue), (r._currentValue = l));
      break;
    case 13:
      if (((r = n.memoizedState), r !== null))
        return r.dehydrated !== null
          ? (B(H, H.current & 1), (n.flags |= 128), null)
          : t & n.child.childLanes
            ? xc(e, n, t)
            : (B(H, H.current & 1),
              (e = ln(e, n, t)),
              e !== null ? e.sibling : null);
      B(H, H.current & 1);
      break;
    case 19:
      if (((r = (t & n.childLanes) !== 0), e.flags & 128)) {
        if (r) return jc(e, n, t);
        n.flags |= 128;
      }
      if (
        ((l = n.memoizedState),
        l !== null &&
          ((l.rendering = null), (l.tail = null), (l.lastEffect = null)),
        B(H, H.current),
        r)
      )
        break;
      return null;
    case 22:
    case 23:
      return ((n.lanes = 0), vc(e, n, t));
  }
  return ln(e, n, t);
}
var wc, ri, Nc, kc;
wc = function (e, n) {
  for (var t = n.child; t !== null;) {
    if (t.tag === 5 || t.tag === 6) e.appendChild(t.stateNode);
    else if (t.tag !== 4 && t.child !== null) {
      ((t.child.return = t), (t = t.child));
      continue;
    }
    if (t === n) break;
    for (; t.sibling === null;) {
      if (t.return === null || t.return === n) return;
      t = t.return;
    }
    ((t.sibling.return = t.return), (t = t.sibling));
  }
};
ri = function () {};
Nc = function (e, n, t, r) {
  var l = e.memoizedProps;
  if (l !== r) {
    ((e = n.stateNode), On(Ke.current));
    var i = null;
    switch (t) {
      case "input":
        ((l = El(e, l)), (r = El(e, r)), (i = []));
        break;
      case "select":
        ((l = J({}, l, { value: void 0 })),
          (r = J({}, r, { value: void 0 })),
          (i = []));
        break;
      case "textarea":
        ((l = Ll(e, l)), (r = Ll(e, r)), (i = []));
        break;
      default:
        typeof l.onClick != "function" &&
          typeof r.onClick == "function" &&
          (e.onclick = rs);
    }
    zl(t, r);
    var a;
    t = null;
    for (c in l)
      if (!r.hasOwnProperty(c) && l.hasOwnProperty(c) && l[c] != null)
        if (c === "style") {
          var o = l[c];
          for (a in o) o.hasOwnProperty(a) && (t || (t = {}), (t[a] = ""));
        } else
          c !== "dangerouslySetInnerHTML" &&
            c !== "children" &&
            c !== "suppressContentEditableWarning" &&
            c !== "suppressHydrationWarning" &&
            c !== "autoFocus" &&
            (Jt.hasOwnProperty(c)
              ? i || (i = [])
              : (i = i || []).push(c, null));
    for (c in r) {
      var u = r[c];
      if (
        ((o = l != null ? l[c] : void 0),
        r.hasOwnProperty(c) && u !== o && (u != null || o != null))
      )
        if (c === "style")
          if (o) {
            for (a in o)
              !o.hasOwnProperty(a) ||
                (u && u.hasOwnProperty(a)) ||
                (t || (t = {}), (t[a] = ""));
            for (a in u)
              u.hasOwnProperty(a) &&
                o[a] !== u[a] &&
                (t || (t = {}), (t[a] = u[a]));
          } else (t || (i || (i = []), i.push(c, t)), (t = u));
        else
          c === "dangerouslySetInnerHTML"
            ? ((u = u ? u.__html : void 0),
              (o = o ? o.__html : void 0),
              u != null && o !== u && (i = i || []).push(c, u))
            : c === "children"
              ? (typeof u != "string" && typeof u != "number") ||
                (i = i || []).push(c, "" + u)
              : c !== "suppressContentEditableWarning" &&
                c !== "suppressHydrationWarning" &&
                (Jt.hasOwnProperty(c)
                  ? (u != null && c === "onScroll" && U("scroll", e),
                    i || o === u || (i = []))
                  : (i = i || []).push(c, u));
    }
    t && (i = i || []).push("style", t);
    var c = i;
    (n.updateQueue = c) && (n.flags |= 4);
  }
};
kc = function (e, n, t, r) {
  t !== r && (n.flags |= 4);
};
function Rt(e, n) {
  if (!W)
    switch (e.tailMode) {
      case "hidden":
        n = e.tail;
        for (var t = null; n !== null;)
          (n.alternate !== null && (t = n), (n = n.sibling));
        t === null ? (e.tail = null) : (t.sibling = null);
        break;
      case "collapsed":
        t = e.tail;
        for (var r = null; t !== null;)
          (t.alternate !== null && (r = t), (t = t.sibling));
        r === null
          ? n || e.tail === null
            ? (e.tail = null)
            : (e.tail.sibling = null)
          : (r.sibling = null);
    }
}
function ce(e) {
  var n = e.alternate !== null && e.alternate.child === e.child,
    t = 0,
    r = 0;
  if (n)
    for (var l = e.child; l !== null;)
      ((t |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags & 14680064),
        (r |= l.flags & 14680064),
        (l.return = e),
        (l = l.sibling));
  else
    for (l = e.child; l !== null;)
      ((t |= l.lanes | l.childLanes),
        (r |= l.subtreeFlags),
        (r |= l.flags),
        (l.return = e),
        (l = l.sibling));
  return ((e.subtreeFlags |= r), (e.childLanes = t), n);
}
function rp(e, n, t) {
  var r = n.pendingProps;
  switch ((Ai(n), n.tag)) {
    case 2:
    case 16:
    case 15:
    case 0:
    case 11:
    case 7:
    case 8:
    case 12:
    case 9:
    case 14:
      return (ce(n), null);
    case 1:
      return (Ne(n.type) && ss(), ce(n), null);
    case 3:
      return (
        (r = n.stateNode),
        yt(),
        V(we),
        V(pe),
        Vi(),
        r.pendingContext &&
          ((r.context = r.pendingContext), (r.pendingContext = null)),
        (e === null || e.child === null) &&
          (Pr(n)
            ? (n.flags |= 4)
            : e === null ||
              (e.memoizedState.isDehydrated && !(n.flags & 256)) ||
              ((n.flags |= 1024), $e !== null && (di($e), ($e = null)))),
        ri(e, n),
        ce(n),
        null
      );
    case 5:
      Ui(n);
      var l = On(lr.current);
      if (((t = n.type), e !== null && n.stateNode != null))
        (Nc(e, n, t, r, l),
          e.ref !== n.ref && ((n.flags |= 512), (n.flags |= 2097152)));
      else {
        if (!r) {
          if (n.stateNode === null) throw Error(C(166));
          return (ce(n), null);
        }
        if (((e = On(Ke.current)), Pr(n))) {
          ((r = n.stateNode), (t = n.type));
          var i = n.memoizedProps;
          switch (((r[Qe] = n), (r[rr] = i), (e = (n.mode & 1) !== 0), t)) {
            case "dialog":
              (U("cancel", r), U("close", r));
              break;
            case "iframe":
            case "object":
            case "embed":
              U("load", r);
              break;
            case "video":
            case "audio":
              for (l = 0; l < qt.length; l++) U(qt[l], r);
              break;
            case "source":
              U("error", r);
              break;
            case "img":
            case "image":
            case "link":
              (U("error", r), U("load", r));
              break;
            case "details":
              U("toggle", r);
              break;
            case "input":
              (va(r, i), U("invalid", r));
              break;
            case "select":
              ((r._wrapperState = { wasMultiple: !!i.multiple }),
                U("invalid", r));
              break;
            case "textarea":
              (ga(r, i), U("invalid", r));
          }
          (zl(t, i), (l = null));
          for (var a in i)
            if (i.hasOwnProperty(a)) {
              var o = i[a];
              a === "children"
                ? typeof o == "string"
                  ? r.textContent !== o &&
                    (i.suppressHydrationWarning !== !0 &&
                      Lr(r.textContent, o, e),
                    (l = ["children", o]))
                  : typeof o == "number" &&
                    r.textContent !== "" + o &&
                    (i.suppressHydrationWarning !== !0 &&
                      Lr(r.textContent, o, e),
                    (l = ["children", "" + o]))
                : Jt.hasOwnProperty(a) &&
                  o != null &&
                  a === "onScroll" &&
                  U("scroll", r);
            }
          switch (t) {
            case "input":
              (jr(r), ya(r, i, !0));
              break;
            case "textarea":
              (jr(r), xa(r));
              break;
            case "select":
            case "option":
              break;
            default:
              typeof i.onClick == "function" && (r.onclick = rs);
          }
          ((r = l), (n.updateQueue = r), r !== null && (n.flags |= 4));
        } else {
          ((a = l.nodeType === 9 ? l : l.ownerDocument),
            e === "http://www.w3.org/1999/xhtml" && (e = Xo(t)),
            e === "http://www.w3.org/1999/xhtml"
              ? t === "script"
                ? ((e = a.createElement("div")),
                  (e.innerHTML = "<script><\/script>"),
                  (e = e.removeChild(e.firstChild)))
                : typeof r.is == "string"
                  ? (e = a.createElement(t, { is: r.is }))
                  : ((e = a.createElement(t)),
                    t === "select" &&
                      ((a = e),
                      r.multiple
                        ? (a.multiple = !0)
                        : r.size && (a.size = r.size)))
              : (e = a.createElementNS(e, t)),
            (e[Qe] = n),
            (e[rr] = r),
            wc(e, n, !1, !1),
            (n.stateNode = e));
          e: {
            switch (((a = Ml(t, r)), t)) {
              case "dialog":
                (U("cancel", e), U("close", e), (l = r));
                break;
              case "iframe":
              case "object":
              case "embed":
                (U("load", e), (l = r));
                break;
              case "video":
              case "audio":
                for (l = 0; l < qt.length; l++) U(qt[l], e);
                l = r;
                break;
              case "source":
                (U("error", e), (l = r));
                break;
              case "img":
              case "image":
              case "link":
                (U("error", e), U("load", e), (l = r));
                break;
              case "details":
                (U("toggle", e), (l = r));
                break;
              case "input":
                (va(e, r), (l = El(e, r)), U("invalid", e));
                break;
              case "option":
                l = r;
                break;
              case "select":
                ((e._wrapperState = { wasMultiple: !!r.multiple }),
                  (l = J({}, r, { value: void 0 })),
                  U("invalid", e));
                break;
              case "textarea":
                (ga(e, r), (l = Ll(e, r)), U("invalid", e));
                break;
              default:
                l = r;
            }
            (zl(t, l), (o = l));
            for (i in o)
              if (o.hasOwnProperty(i)) {
                var u = o[i];
                i === "style"
                  ? eu(e, u)
                  : i === "dangerouslySetInnerHTML"
                    ? ((u = u ? u.__html : void 0), u != null && Go(e, u))
                    : i === "children"
                      ? typeof u == "string"
                        ? (t !== "textarea" || u !== "") && Kt(e, u)
                        : typeof u == "number" && Kt(e, "" + u)
                      : i !== "suppressContentEditableWarning" &&
                        i !== "suppressHydrationWarning" &&
                        i !== "autoFocus" &&
                        (Jt.hasOwnProperty(i)
                          ? u != null && i === "onScroll" && U("scroll", e)
                          : u != null && xi(e, i, u, a));
              }
            switch (t) {
              case "input":
                (jr(e), ya(e, r, !1));
                break;
              case "textarea":
                (jr(e), xa(e));
                break;
              case "option":
                r.value != null && e.setAttribute("value", "" + Sn(r.value));
                break;
              case "select":
                ((e.multiple = !!r.multiple),
                  (i = r.value),
                  i != null
                    ? at(e, !!r.multiple, i, !1)
                    : r.defaultValue != null &&
                      at(e, !!r.multiple, r.defaultValue, !0));
                break;
              default:
                typeof l.onClick == "function" && (e.onclick = rs);
            }
            switch (t) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                r = !!r.autoFocus;
                break e;
              case "img":
                r = !0;
                break e;
              default:
                r = !1;
            }
          }
          r && (n.flags |= 4);
        }
        n.ref !== null && ((n.flags |= 512), (n.flags |= 2097152));
      }
      return (ce(n), null);
    case 6:
      if (e && n.stateNode != null) kc(e, n, e.memoizedProps, r);
      else {
        if (typeof r != "string" && n.stateNode === null) throw Error(C(166));
        if (((t = On(lr.current)), On(Ke.current), Pr(n))) {
          if (
            ((r = n.stateNode),
            (t = n.memoizedProps),
            (r[Qe] = n),
            (i = r.nodeValue !== t) && ((e = Ce), e !== null))
          )
            switch (e.tag) {
              case 3:
                Lr(r.nodeValue, t, (e.mode & 1) !== 0);
                break;
              case 5:
                e.memoizedProps.suppressHydrationWarning !== !0 &&
                  Lr(r.nodeValue, t, (e.mode & 1) !== 0);
            }
          i && (n.flags |= 4);
        } else
          ((r = (t.nodeType === 9 ? t : t.ownerDocument).createTextNode(r)),
            (r[Qe] = n),
            (n.stateNode = r));
      }
      return (ce(n), null);
    case 13:
      if (
        (V(H),
        (r = n.memoizedState),
        e === null ||
          (e.memoizedState !== null && e.memoizedState.dehydrated !== null))
      ) {
        if (W && Ee !== null && n.mode & 1 && !(n.flags & 128))
          (Bu(), ht(), (n.flags |= 98560), (i = !1));
        else if (((i = Pr(n)), r !== null && r.dehydrated !== null)) {
          if (e === null) {
            if (!i) throw Error(C(318));
            if (
              ((i = n.memoizedState),
              (i = i !== null ? i.dehydrated : null),
              !i)
            )
              throw Error(C(317));
            i[Qe] = n;
          } else
            (ht(),
              !(n.flags & 128) && (n.memoizedState = null),
              (n.flags |= 4));
          (ce(n), (i = !1));
        } else ($e !== null && (di($e), ($e = null)), (i = !0));
        if (!i) return n.flags & 65536 ? n : null;
      }
      return n.flags & 128
        ? ((n.lanes = t), n)
        : ((r = r !== null),
          r !== (e !== null && e.memoizedState !== null) &&
            r &&
            ((n.child.flags |= 8192),
            n.mode & 1 &&
              (e === null || H.current & 1 ? ne === 0 && (ne = 3) : na())),
          n.updateQueue !== null && (n.flags |= 4),
          ce(n),
          null);
    case 4:
      return (
        yt(),
        ri(e, n),
        e === null && nr(n.stateNode.containerInfo),
        ce(n),
        null
      );
    case 10:
      return (Di(n.type._context), ce(n), null);
    case 17:
      return (Ne(n.type) && ss(), ce(n), null);
    case 19:
      if ((V(H), (i = n.memoizedState), i === null)) return (ce(n), null);
      if (((r = (n.flags & 128) !== 0), (a = i.rendering), a === null))
        if (r) Rt(i, !1);
        else {
          if (ne !== 0 || (e !== null && e.flags & 128))
            for (e = n.child; e !== null;) {
              if (((a = ds(e)), a !== null)) {
                for (
                  n.flags |= 128,
                    Rt(i, !1),
                    r = a.updateQueue,
                    r !== null && ((n.updateQueue = r), (n.flags |= 4)),
                    n.subtreeFlags = 0,
                    r = t,
                    t = n.child;
                  t !== null;
                )
                  ((i = t),
                    (e = r),
                    (i.flags &= 14680066),
                    (a = i.alternate),
                    a === null
                      ? ((i.childLanes = 0),
                        (i.lanes = e),
                        (i.child = null),
                        (i.subtreeFlags = 0),
                        (i.memoizedProps = null),
                        (i.memoizedState = null),
                        (i.updateQueue = null),
                        (i.dependencies = null),
                        (i.stateNode = null))
                      : ((i.childLanes = a.childLanes),
                        (i.lanes = a.lanes),
                        (i.child = a.child),
                        (i.subtreeFlags = 0),
                        (i.deletions = null),
                        (i.memoizedProps = a.memoizedProps),
                        (i.memoizedState = a.memoizedState),
                        (i.updateQueue = a.updateQueue),
                        (i.type = a.type),
                        (e = a.dependencies),
                        (i.dependencies =
                          e === null
                            ? null
                            : {
                                lanes: e.lanes,
                                firstContext: e.firstContext
                              })),
                    (t = t.sibling));
                return (B(H, (H.current & 1) | 2), n.child);
              }
              e = e.sibling;
            }
          i.tail !== null &&
            X() > xt &&
            ((n.flags |= 128), (r = !0), Rt(i, !1), (n.lanes = 4194304));
        }
      else {
        if (!r)
          if (((e = ds(a)), e !== null)) {
            if (
              ((n.flags |= 128),
              (r = !0),
              (t = e.updateQueue),
              t !== null && ((n.updateQueue = t), (n.flags |= 4)),
              Rt(i, !0),
              i.tail === null && i.tailMode === "hidden" && !a.alternate && !W)
            )
              return (ce(n), null);
          } else
            2 * X() - i.renderingStartTime > xt &&
              t !== 1073741824 &&
              ((n.flags |= 128), (r = !0), Rt(i, !1), (n.lanes = 4194304));
        i.isBackwards
          ? ((a.sibling = n.child), (n.child = a))
          : ((t = i.last),
            t !== null ? (t.sibling = a) : (n.child = a),
            (i.last = a));
      }
      return i.tail !== null
        ? ((n = i.tail),
          (i.rendering = n),
          (i.tail = n.sibling),
          (i.renderingStartTime = X()),
          (n.sibling = null),
          (t = H.current),
          B(H, r ? (t & 1) | 2 : t & 1),
          n)
        : (ce(n), null);
    case 22:
    case 23:
      return (
        ea(),
        (r = n.memoizedState !== null),
        e !== null && (e.memoizedState !== null) !== r && (n.flags |= 8192),
        r && n.mode & 1
          ? Se & 1073741824 && (ce(n), n.subtreeFlags & 6 && (n.flags |= 8192))
          : ce(n),
        null
      );
    case 24:
      return null;
    case 25:
      return null;
  }
  throw Error(C(156, n.tag));
}
function sp(e, n) {
  switch ((Ai(n), n.tag)) {
    case 1:
      return (
        Ne(n.type) && ss(),
        (e = n.flags),
        e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
      );
    case 3:
      return (
        yt(),
        V(we),
        V(pe),
        Vi(),
        (e = n.flags),
        e & 65536 && !(e & 128) ? ((n.flags = (e & -65537) | 128), n) : null
      );
    case 5:
      return (Ui(n), null);
    case 13:
      if ((V(H), (e = n.memoizedState), e !== null && e.dehydrated !== null)) {
        if (n.alternate === null) throw Error(C(340));
        ht();
      }
      return (
        (e = n.flags),
        e & 65536 ? ((n.flags = (e & -65537) | 128), n) : null
      );
    case 19:
      return (V(H), null);
    case 4:
      return (yt(), null);
    case 10:
      return (Di(n.type._context), null);
    case 22:
    case 23:
      return (ea(), null);
    case 24:
      return null;
    default:
      return null;
  }
}
var Rr = !1,
  de = !1,
  lp = typeof WeakSet == "function" ? WeakSet : Set,
  P = null;
function lt(e, n) {
  var t = e.ref;
  if (t !== null)
    if (typeof t == "function")
      try {
        t(null);
      } catch (r) {
        K(e, n, r);
      }
    else t.current = null;
}
function si(e, n, t) {
  try {
    t();
  } catch (r) {
    K(e, n, r);
  }
}
var oo = !1;
function ip(e, n) {
  if (((Bl = es), (e = Lu()), Ri(e))) {
    if ("selectionStart" in e)
      var t = { start: e.selectionStart, end: e.selectionEnd };
    else
      e: {
        t = ((t = e.ownerDocument) && t.defaultView) || window;
        var r = t.getSelection && t.getSelection();
        if (r && r.rangeCount !== 0) {
          t = r.anchorNode;
          var l = r.anchorOffset,
            i = r.focusNode;
          r = r.focusOffset;
          try {
            (t.nodeType, i.nodeType);
          } catch {
            t = null;
            break e;
          }
          var a = 0,
            o = -1,
            u = -1,
            c = 0,
            v = 0,
            h = e,
            f = null;
          n: for (;;) {
            for (
              var y;
              h !== t || (l !== 0 && h.nodeType !== 3) || (o = a + l),
                h !== i || (r !== 0 && h.nodeType !== 3) || (u = a + r),
                h.nodeType === 3 && (a += h.nodeValue.length),
                (y = h.firstChild) !== null;
            )
              ((f = h), (h = y));
            for (;;) {
              if (h === e) break n;
              if (
                (f === t && ++c === l && (o = a),
                f === i && ++v === r && (u = a),
                (y = h.nextSibling) !== null)
              )
                break;
              ((h = f), (f = h.parentNode));
            }
            h = y;
          }
          t = o === -1 || u === -1 ? null : { start: o, end: u };
        } else t = null;
      }
    t = t || { start: 0, end: 0 };
  } else t = null;
  for (Ul = { focusedElem: e, selectionRange: t }, es = !1, P = n; P !== null;)
    if (((n = P), (e = n.child), (n.subtreeFlags & 1028) !== 0 && e !== null))
      ((e.return = n), (P = e));
    else
      for (; P !== null;) {
        n = P;
        try {
          var w = n.alternate;
          if (n.flags & 1024)
            switch (n.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (w !== null) {
                  var N = w.memoizedProps,
                    T = w.memoizedState,
                    p = n.stateNode,
                    d = p.getSnapshotBeforeUpdate(
                      n.elementType === n.type ? N : De(n.type, N),
                      T,
                    );
                  p.__reactInternalSnapshotBeforeUpdate = d;
                }
                break;
              case 3:
                var m = n.stateNode.containerInfo;
                m.nodeType === 1
                  ? (m.textContent = "")
                  : m.nodeType === 9 &&
                    m.documentElement &&
                    m.removeChild(m.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(C(163));
            }
        } catch (S) {
          K(n, n.return, S);
        }
        if (((e = n.sibling), e !== null)) {
          ((e.return = n.return), (P = e));
          break;
        }
        P = n.return;
      }
  return ((w = oo), (oo = !1), w);
}
function Wt(e, n, t) {
  var r = n.updateQueue;
  if (((r = r !== null ? r.lastEffect : null), r !== null)) {
    var l = (r = r.next);
    do {
      if ((l.tag & e) === e) {
        var i = l.destroy;
        ((l.destroy = void 0), i !== void 0 && si(n, t, i));
      }
      l = l.next;
    } while (l !== r);
  }
}
function zs(e, n) {
  if (
    ((n = n.updateQueue), (n = n !== null ? n.lastEffect : null), n !== null)
  ) {
    var t = (n = n.next);
    do {
      if ((t.tag & e) === e) {
        var r = t.create;
        t.destroy = r();
      }
      t = t.next;
    } while (t !== n);
  }
}
function li(e) {
  var n = e.ref;
  if (n !== null) {
    var t = e.stateNode;
    switch (e.tag) {
      case 5:
        e = t;
        break;
      default:
        e = t;
    }
    typeof n == "function" ? n(e) : (n.current = e);
  }
}
function Sc(e) {
  var n = e.alternate;
  (n !== null && ((e.alternate = null), Sc(n)),
    (e.child = null),
    (e.deletions = null),
    (e.sibling = null),
    e.tag === 5 &&
      ((n = e.stateNode),
      n !== null &&
        (delete n[Qe], delete n[rr], delete n[Hl], delete n[Uf], delete n[Vf])),
    (e.stateNode = null),
    (e.return = null),
    (e.dependencies = null),
    (e.memoizedProps = null),
    (e.memoizedState = null),
    (e.pendingProps = null),
    (e.stateNode = null),
    (e.updateQueue = null));
}
function Ec(e) {
  return e.tag === 5 || e.tag === 3 || e.tag === 4;
}
function uo(e) {
  e: for (;;) {
    for (; e.sibling === null;) {
      if (e.return === null || Ec(e.return)) return null;
      e = e.return;
    }
    for (
      e.sibling.return = e.return, e = e.sibling;
      e.tag !== 5 && e.tag !== 6 && e.tag !== 18;
    ) {
      if (e.flags & 2 || e.child === null || e.tag === 4) continue e;
      ((e.child.return = e), (e = e.child));
    }
    if (!(e.flags & 2)) return e.stateNode;
  }
}
function ii(e, n, t) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode),
      n
        ? t.nodeType === 8
          ? t.parentNode.insertBefore(e, n)
          : t.insertBefore(e, n)
        : (t.nodeType === 8
            ? ((n = t.parentNode), n.insertBefore(e, t))
            : ((n = t), n.appendChild(e)),
          (t = t._reactRootContainer),
          t != null || n.onclick !== null || (n.onclick = rs)));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ii(e, n, t), e = e.sibling; e !== null;)
      (ii(e, n, t), (e = e.sibling));
}
function ai(e, n, t) {
  var r = e.tag;
  if (r === 5 || r === 6)
    ((e = e.stateNode), n ? t.insertBefore(e, n) : t.appendChild(e));
  else if (r !== 4 && ((e = e.child), e !== null))
    for (ai(e, n, t), e = e.sibling; e !== null;)
      (ai(e, n, t), (e = e.sibling));
}
var ie = null,
  Ie = !1;
function un(e, n, t) {
  for (t = t.child; t !== null;) (Cc(e, n, t), (t = t.sibling));
}
function Cc(e, n, t) {
  if (Je && typeof Je.onCommitFiberUnmount == "function")
    try {
      Je.onCommitFiberUnmount(Ns, t);
    } catch {}
  switch (t.tag) {
    case 5:
      de || lt(t, n);
    case 6:
      var r = ie,
        l = Ie;
      ((ie = null),
        un(e, n, t),
        (ie = r),
        (Ie = l),
        ie !== null &&
          (Ie
            ? ((e = ie),
              (t = t.stateNode),
              e.nodeType === 8 ? e.parentNode.removeChild(t) : e.removeChild(t))
            : ie.removeChild(t.stateNode)));
      break;
    case 18:
      ie !== null &&
        (Ie
          ? ((e = ie),
            (t = t.stateNode),
            e.nodeType === 8
              ? rl(e.parentNode, t)
              : e.nodeType === 1 && rl(e, t),
            Gt(e))
          : rl(ie, t.stateNode));
      break;
    case 4:
      ((r = ie),
        (l = Ie),
        (ie = t.stateNode.containerInfo),
        (Ie = !0),
        un(e, n, t),
        (ie = r),
        (Ie = l));
      break;
    case 0:
    case 11:
    case 14:
    case 15:
      if (
        !de &&
        ((r = t.updateQueue), r !== null && ((r = r.lastEffect), r !== null))
      ) {
        l = r = r.next;
        do {
          var i = l,
            a = i.destroy;
          ((i = i.tag),
            a !== void 0 && (i & 2 || i & 4) && si(t, n, a),
            (l = l.next));
        } while (l !== r);
      }
      un(e, n, t);
      break;
    case 1:
      if (
        !de &&
        (lt(t, n),
        (r = t.stateNode),
        typeof r.componentWillUnmount == "function")
      )
        try {
          ((r.props = t.memoizedProps),
            (r.state = t.memoizedState),
            r.componentWillUnmount());
        } catch (o) {
          K(t, n, o);
        }
      un(e, n, t);
      break;
    case 21:
      un(e, n, t);
      break;
    case 22:
      t.mode & 1
        ? ((de = (r = de) || t.memoizedState !== null), un(e, n, t), (de = r))
        : un(e, n, t);
      break;
    default:
      un(e, n, t);
  }
}
function co(e) {
  var n = e.updateQueue;
  if (n !== null) {
    e.updateQueue = null;
    var t = e.stateNode;
    (t === null && (t = e.stateNode = new lp()),
      n.forEach(function (r) {
        var l = hp.bind(null, e, r);
        t.has(r) || (t.add(r), r.then(l, l));
      }));
  }
}
function qe(e, n) {
  var t = n.deletions;
  if (t !== null)
    for (var r = 0; r < t.length; r++) {
      var l = t[r];
      try {
        var i = e,
          a = n,
          o = a;
        e: for (; o !== null;) {
          switch (o.tag) {
            case 5:
              ((ie = o.stateNode), (Ie = !1));
              break e;
            case 3:
              ((ie = o.stateNode.containerInfo), (Ie = !0));
              break e;
            case 4:
              ((ie = o.stateNode.containerInfo), (Ie = !0));
              break e;
          }
          o = o.return;
        }
        if (ie === null) throw Error(C(160));
        (Cc(i, a, l), (ie = null), (Ie = !1));
        var u = l.alternate;
        (u !== null && (u.return = null), (l.return = null));
      } catch (c) {
        K(l, n, c);
      }
    }
  if (n.subtreeFlags & 12854)
    for (n = n.child; n !== null;) (_c(n, e), (n = n.sibling));
}
function _c(e, n) {
  var t = e.alternate,
    r = e.flags;
  switch (e.tag) {
    case 0:
    case 11:
    case 14:
    case 15:
      if ((qe(n, e), We(e), r & 4)) {
        try {
          (Wt(3, e, e.return), zs(3, e));
        } catch (N) {
          K(e, e.return, N);
        }
        try {
          Wt(5, e, e.return);
        } catch (N) {
          K(e, e.return, N);
        }
      }
      break;
    case 1:
      (qe(n, e), We(e), r & 512 && t !== null && lt(t, t.return));
      break;
    case 5:
      if (
        (qe(n, e),
        We(e),
        r & 512 && t !== null && lt(t, t.return),
        e.flags & 32)
      ) {
        var l = e.stateNode;
        try {
          Kt(l, "");
        } catch (N) {
          K(e, e.return, N);
        }
      }
      if (r & 4 && ((l = e.stateNode), l != null)) {
        var i = e.memoizedProps,
          a = t !== null ? t.memoizedProps : i,
          o = e.type,
          u = e.updateQueue;
        if (((e.updateQueue = null), u !== null))
          try {
            (o === "input" && i.type === "radio" && i.name != null && bo(l, i),
              Ml(o, a));
            var c = Ml(o, i);
            for (a = 0; a < u.length; a += 2) {
              var v = u[a],
                h = u[a + 1];
              v === "style"
                ? eu(l, h)
                : v === "dangerouslySetInnerHTML"
                  ? Go(l, h)
                  : v === "children"
                    ? Kt(l, h)
                    : xi(l, v, h, c);
            }
            switch (o) {
              case "input":
                Cl(l, i);
                break;
              case "textarea":
                Yo(l, i);
                break;
              case "select":
                var f = l._wrapperState.wasMultiple;
                l._wrapperState.wasMultiple = !!i.multiple;
                var y = i.value;
                y != null
                  ? at(l, !!i.multiple, y, !1)
                  : f !== !!i.multiple &&
                    (i.defaultValue != null
                      ? at(l, !!i.multiple, i.defaultValue, !0)
                      : at(l, !!i.multiple, i.multiple ? [] : "", !1));
            }
            l[rr] = i;
          } catch (N) {
            K(e, e.return, N);
          }
      }
      break;
    case 6:
      if ((qe(n, e), We(e), r & 4)) {
        if (e.stateNode === null) throw Error(C(162));
        ((l = e.stateNode), (i = e.memoizedProps));
        try {
          l.nodeValue = i;
        } catch (N) {
          K(e, e.return, N);
        }
      }
      break;
    case 3:
      if (
        (qe(n, e), We(e), r & 4 && t !== null && t.memoizedState.isDehydrated)
      )
        try {
          Gt(n.containerInfo);
        } catch (N) {
          K(e, e.return, N);
        }
      break;
    case 4:
      (qe(n, e), We(e));
      break;
    case 13:
      (qe(n, e),
        We(e),
        (l = e.child),
        l.flags & 8192 &&
          ((i = l.memoizedState !== null),
          (l.stateNode.isHidden = i),
          !i ||
            (l.alternate !== null && l.alternate.memoizedState !== null) ||
            (Gi = X())),
        r & 4 && co(e));
      break;
    case 22:
      if (
        ((v = t !== null && t.memoizedState !== null),
        e.mode & 1 ? ((de = (c = de) || v), qe(n, e), (de = c)) : qe(n, e),
        We(e),
        r & 8192)
      ) {
        if (
          ((c = e.memoizedState !== null),
          (e.stateNode.isHidden = c) && !v && e.mode & 1)
        )
          for (P = e, v = e.child; v !== null;) {
            for (h = P = v; P !== null;) {
              switch (((f = P), (y = f.child), f.tag)) {
                case 0:
                case 11:
                case 14:
                case 15:
                  Wt(4, f, f.return);
                  break;
                case 1:
                  lt(f, f.return);
                  var w = f.stateNode;
                  if (typeof w.componentWillUnmount == "function") {
                    ((r = f), (t = f.return));
                    try {
                      ((n = r),
                        (w.props = n.memoizedProps),
                        (w.state = n.memoizedState),
                        w.componentWillUnmount());
                    } catch (N) {
                      K(r, t, N);
                    }
                  }
                  break;
                case 5:
                  lt(f, f.return);
                  break;
                case 22:
                  if (f.memoizedState !== null) {
                    po(h);
                    continue;
                  }
              }
              y !== null ? ((y.return = f), (P = y)) : po(h);
            }
            v = v.sibling;
          }
        e: for (v = null, h = e; ;) {
          if (h.tag === 5) {
            if (v === null) {
              v = h;
              try {
                ((l = h.stateNode),
                  c
                    ? ((i = l.style),
                      typeof i.setProperty == "function"
                        ? i.setProperty("display", "none", "important")
                        : (i.display = "none"))
                    : ((o = h.stateNode),
                      (u = h.memoizedProps.style),
                      (a =
                        u != null && u.hasOwnProperty("display")
                          ? u.display
                          : null),
                      (o.style.display = Zo("display", a))));
              } catch (N) {
                K(e, e.return, N);
              }
            }
          } else if (h.tag === 6) {
            if (v === null)
              try {
                h.stateNode.nodeValue = c ? "" : h.memoizedProps;
              } catch (N) {
                K(e, e.return, N);
              }
          } else if (
            ((h.tag !== 22 && h.tag !== 23) ||
              h.memoizedState === null ||
              h === e) &&
            h.child !== null
          ) {
            ((h.child.return = h), (h = h.child));
            continue;
          }
          if (h === e) break e;
          for (; h.sibling === null;) {
            if (h.return === null || h.return === e) break e;
            (v === h && (v = null), (h = h.return));
          }
          (v === h && (v = null),
            (h.sibling.return = h.return),
            (h = h.sibling));
        }
      }
      break;
    case 19:
      (qe(n, e), We(e), r & 4 && co(e));
      break;
    case 21:
      break;
    default:
      (qe(n, e), We(e));
  }
}
function We(e) {
  var n = e.flags;
  if (n & 2) {
    try {
      e: {
        for (var t = e.return; t !== null;) {
          if (Ec(t)) {
            var r = t;
            break e;
          }
          t = t.return;
        }
        throw Error(C(160));
      }
      switch (r.tag) {
        case 5:
          var l = r.stateNode;
          r.flags & 32 && (Kt(l, ""), (r.flags &= -33));
          var i = uo(e);
          ai(e, i, l);
          break;
        case 3:
        case 4:
          var a = r.stateNode.containerInfo,
            o = uo(e);
          ii(e, o, a);
          break;
        default:
          throw Error(C(161));
      }
    } catch (u) {
      K(e, e.return, u);
    }
    e.flags &= -3;
  }
  n & 4096 && (e.flags &= -4097);
}
function ap(e, n, t) {
  ((P = e), Lc(e));
}
function Lc(e, n, t) {
  for (var r = (e.mode & 1) !== 0; P !== null;) {
    var l = P,
      i = l.child;
    if (l.tag === 22 && r) {
      var a = l.memoizedState !== null || Rr;
      if (!a) {
        var o = l.alternate,
          u = (o !== null && o.memoizedState !== null) || de;
        o = Rr;
        var c = de;
        if (((Rr = a), (de = u) && !c))
          for (P = l; P !== null;)
            ((a = P),
              (u = a.child),
              a.tag === 22 && a.memoizedState !== null
                ? mo(l)
                : u !== null
                  ? ((u.return = a), (P = u))
                  : mo(l));
        for (; i !== null;) ((P = i), Lc(i), (i = i.sibling));
        ((P = l), (Rr = o), (de = c));
      }
      fo(e);
    } else
      l.subtreeFlags & 8772 && i !== null ? ((i.return = l), (P = i)) : fo(e);
  }
}
function fo(e) {
  for (; P !== null;) {
    var n = P;
    if (n.flags & 8772) {
      var t = n.alternate;
      try {
        if (n.flags & 8772)
          switch (n.tag) {
            case 0:
            case 11:
            case 15:
              de || zs(5, n);
              break;
            case 1:
              var r = n.stateNode;
              if (n.flags & 4 && !de)
                if (t === null) r.componentDidMount();
                else {
                  var l =
                    n.elementType === n.type
                      ? t.memoizedProps
                      : De(n.type, t.memoizedProps);
                  r.componentDidUpdate(
                    l,
                    t.memoizedState,
                    r.__reactInternalSnapshotBeforeUpdate,
                  );
                }
              var i = n.updateQueue;
              i !== null && ba(n, i, r);
              break;
            case 3:
              var a = n.updateQueue;
              if (a !== null) {
                if (((t = null), n.child !== null))
                  switch (n.child.tag) {
                    case 5:
                      t = n.child.stateNode;
                      break;
                    case 1:
                      t = n.child.stateNode;
                  }
                ba(n, a, t);
              }
              break;
            case 5:
              var o = n.stateNode;
              if (t === null && n.flags & 4) {
                t = o;
                var u = n.memoizedProps;
                switch (n.type) {
                  case "button":
                  case "input":
                  case "select":
                  case "textarea":
                    u.autoFocus && t.focus();
                    break;
                  case "img":
                    u.src && (t.src = u.src);
                }
              }
              break;
            case 6:
              break;
            case 4:
              break;
            case 12:
              break;
            case 13:
              if (n.memoizedState === null) {
                var c = n.alternate;
                if (c !== null) {
                  var v = c.memoizedState;
                  if (v !== null) {
                    var h = v.dehydrated;
                    h !== null && Gt(h);
                  }
                }
              }
              break;
            case 19:
            case 17:
            case 21:
            case 22:
            case 23:
            case 25:
              break;
            default:
              throw Error(C(163));
          }
        de || (n.flags & 512 && li(n));
      } catch (f) {
        K(n, n.return, f);
      }
    }
    if (n === e) {
      P = null;
      break;
    }
    if (((t = n.sibling), t !== null)) {
      ((t.return = n.return), (P = t));
      break;
    }
    P = n.return;
  }
}
function po(e) {
  for (; P !== null;) {
    var n = P;
    if (n === e) {
      P = null;
      break;
    }
    var t = n.sibling;
    if (t !== null) {
      ((t.return = n.return), (P = t));
      break;
    }
    P = n.return;
  }
}
function mo(e) {
  for (; P !== null;) {
    var n = P;
    try {
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          var t = n.return;
          try {
            zs(4, n);
          } catch (u) {
            K(n, t, u);
          }
          break;
        case 1:
          var r = n.stateNode;
          if (typeof r.componentDidMount == "function") {
            var l = n.return;
            try {
              r.componentDidMount();
            } catch (u) {
              K(n, l, u);
            }
          }
          var i = n.return;
          try {
            li(n);
          } catch (u) {
            K(n, i, u);
          }
          break;
        case 5:
          var a = n.return;
          try {
            li(n);
          } catch (u) {
            K(n, a, u);
          }
      }
    } catch (u) {
      K(n, n.return, u);
    }
    if (n === e) {
      P = null;
      break;
    }
    var o = n.sibling;
    if (o !== null) {
      ((o.return = n.return), (P = o));
      break;
    }
    P = n.return;
  }
}
var op = Math.ceil,
  ms = on.ReactCurrentDispatcher,
  Yi = on.ReactCurrentOwner,
  Te = on.ReactCurrentBatchConfig,
  D = 0,
  le = null,
  G = null,
  ae = 0,
  Se = 0,
  it = _n(0),
  ne = 0,
  ur = null,
  Un = 0,
  Ms = 0,
  Xi = 0,
  Ht = null,
  xe = null,
  Gi = 0,
  xt = 1 / 0,
  Ye = null,
  hs = !1,
  oi = null,
  wn = null,
  Tr = !1,
  hn = null,
  vs = 0,
  Qt = 0,
  ui = null,
  Hr = -1,
  Qr = 0;
function he() {
  return D & 6 ? X() : Hr !== -1 ? Hr : (Hr = X());
}
function Nn(e) {
  return e.mode & 1
    ? D & 2 && ae !== 0
      ? ae & -ae
      : Hf.transition !== null
        ? (Qr === 0 && (Qr = fu()), Qr)
        : ((e = $),
          e !== 0 || ((e = window.event), (e = e === void 0 ? 16 : xu(e.type))),
          e)
    : 1;
}
function Ue(e, n, t, r) {
  if (50 < Qt) throw ((Qt = 0), (ui = null), Error(C(185)));
  (fr(e, t, r),
    (!(D & 2) || e !== le) &&
      (e === le && (!(D & 2) && (Ms |= t), ne === 4 && pn(e, ae)),
      ke(e, r),
      t === 1 && D === 0 && !(n.mode & 1) && ((xt = X() + 500), _s && Ln())));
}
function ke(e, n) {
  var t = e.callbackNode;
  Wd(e, n);
  var r = Zr(e, e === le ? ae : 0);
  if (r === 0)
    (t !== null && Na(t), (e.callbackNode = null), (e.callbackPriority = 0));
  else if (((n = r & -r), e.callbackPriority !== n)) {
    if ((t != null && Na(t), n === 1))
      (e.tag === 0 ? Wf(ho.bind(null, e)) : Du(ho.bind(null, e)),
        $f(function () {
          !(D & 6) && Ln();
        }),
        (t = null));
    else {
      switch (pu(r)) {
        case 1:
          t = Si;
          break;
        case 4:
          t = cu;
          break;
        case 16:
          t = Gr;
          break;
        case 536870912:
          t = du;
          break;
        default:
          t = Gr;
      }
      t = Oc(t, Pc.bind(null, e));
    }
    ((e.callbackPriority = n), (e.callbackNode = t));
  }
}
function Pc(e, n) {
  if (((Hr = -1), (Qr = 0), D & 6)) throw Error(C(327));
  var t = e.callbackNode;
  if (ft() && e.callbackNode !== t) return null;
  var r = Zr(e, e === le ? ae : 0);
  if (r === 0) return null;
  if (r & 30 || r & e.expiredLanes || n) n = ys(e, r);
  else {
    n = r;
    var l = D;
    D |= 2;
    var i = Mc();
    (le !== e || ae !== n) && ((Ye = null), (xt = X() + 500), qn(e, n));
    do
      try {
        dp();
        break;
      } catch (o) {
        zc(e, o);
      }
    while (!0);
    (qi(),
      (ms.current = i),
      (D = l),
      G !== null ? (n = 0) : ((le = null), (ae = 0), (n = ne)));
  }
  if (n !== 0) {
    if (
      (n === 2 && ((l = Ol(e)), l !== 0 && ((r = l), (n = ci(e, l)))), n === 1)
    )
      throw ((t = ur), qn(e, 0), pn(e, r), ke(e, X()), t);
    if (n === 6) pn(e, r);
    else {
      if (
        ((l = e.current.alternate),
        !(r & 30) &&
          !up(l) &&
          ((n = ys(e, r)),
          n === 2 && ((i = Ol(e)), i !== 0 && ((r = i), (n = ci(e, i)))),
          n === 1))
      )
        throw ((t = ur), qn(e, 0), pn(e, r), ke(e, X()), t);
      switch (((e.finishedWork = l), (e.finishedLanes = r), n)) {
        case 0:
        case 1:
          throw Error(C(345));
        case 2:
          Tn(e, xe, Ye);
          break;
        case 3:
          if (
            (pn(e, r), (r & 130023424) === r && ((n = Gi + 500 - X()), 10 < n))
          ) {
            if (Zr(e, 0) !== 0) break;
            if (((l = e.suspendedLanes), (l & r) !== r)) {
              (he(), (e.pingedLanes |= e.suspendedLanes & l));
              break;
            }
            e.timeoutHandle = Wl(Tn.bind(null, e, xe, Ye), n);
            break;
          }
          Tn(e, xe, Ye);
          break;
        case 4:
          if ((pn(e, r), (r & 4194240) === r)) break;
          for (n = e.eventTimes, l = -1; 0 < r;) {
            var a = 31 - Be(r);
            ((i = 1 << a), (a = n[a]), a > l && (l = a), (r &= ~i));
          }
          if (
            ((r = l),
            (r = X() - r),
            (r =
              (120 > r
                ? 120
                : 480 > r
                  ? 480
                  : 1080 > r
                    ? 1080
                    : 1920 > r
                      ? 1920
                      : 3e3 > r
                        ? 3e3
                        : 4320 > r
                          ? 4320
                          : 1960 * op(r / 1960)) - r),
            10 < r)
          ) {
            e.timeoutHandle = Wl(Tn.bind(null, e, xe, Ye), r);
            break;
          }
          Tn(e, xe, Ye);
          break;
        case 5:
          Tn(e, xe, Ye);
          break;
        default:
          throw Error(C(329));
      }
    }
  }
  return (ke(e, X()), e.callbackNode === t ? Pc.bind(null, e) : null);
}
function ci(e, n) {
  var t = Ht;
  return (
    e.current.memoizedState.isDehydrated && (qn(e, n).flags |= 256),
    (e = ys(e, n)),
    e !== 2 && ((n = xe), (xe = t), n !== null && di(n)),
    e
  );
}
function di(e) {
  xe === null ? (xe = e) : xe.push.apply(xe, e);
}
function up(e) {
  for (var n = e; ;) {
    if (n.flags & 16384) {
      var t = n.updateQueue;
      if (t !== null && ((t = t.stores), t !== null))
        for (var r = 0; r < t.length; r++) {
          var l = t[r],
            i = l.getSnapshot;
          l = l.value;
          try {
            if (!Ve(i(), l)) return !1;
          } catch {
            return !1;
          }
        }
    }
    if (((t = n.child), n.subtreeFlags & 16384 && t !== null))
      ((t.return = n), (n = t));
    else {
      if (n === e) break;
      for (; n.sibling === null;) {
        if (n.return === null || n.return === e) return !0;
        n = n.return;
      }
      ((n.sibling.return = n.return), (n = n.sibling));
    }
  }
  return !0;
}
function pn(e, n) {
  for (
    n &= ~Xi,
      n &= ~Ms,
      e.suspendedLanes |= n,
      e.pingedLanes &= ~n,
      e = e.expirationTimes;
    0 < n;
  ) {
    var t = 31 - Be(n),
      r = 1 << t;
    ((e[t] = -1), (n &= ~r));
  }
}
function ho(e) {
  if (D & 6) throw Error(C(327));
  ft();
  var n = Zr(e, 0);
  if (!(n & 1)) return (ke(e, X()), null);
  var t = ys(e, n);
  if (e.tag !== 0 && t === 2) {
    var r = Ol(e);
    r !== 0 && ((n = r), (t = ci(e, r)));
  }
  if (t === 1) throw ((t = ur), qn(e, 0), pn(e, n), ke(e, X()), t);
  if (t === 6) throw Error(C(345));
  return (
    (e.finishedWork = e.current.alternate),
    (e.finishedLanes = n),
    Tn(e, xe, Ye),
    ke(e, X()),
    null
  );
}
function Zi(e, n) {
  var t = D;
  D |= 1;
  try {
    return e(n);
  } finally {
    ((D = t), D === 0 && ((xt = X() + 500), _s && Ln()));
  }
}
function Vn(e) {
  hn !== null && hn.tag === 0 && !(D & 6) && ft();
  var n = D;
  D |= 1;
  var t = Te.transition,
    r = $;
  try {
    if (((Te.transition = null), ($ = 1), e)) return e();
  } finally {
    (($ = r), (Te.transition = t), (D = n), !(D & 6) && Ln());
  }
}
function ea() {
  ((Se = it.current), V(it));
}
function qn(e, n) {
  ((e.finishedWork = null), (e.finishedLanes = 0));
  var t = e.timeoutHandle;
  if ((t !== -1 && ((e.timeoutHandle = -1), If(t)), G !== null))
    for (t = G.return; t !== null;) {
      var r = t;
      switch ((Ai(r), r.tag)) {
        case 1:
          ((r = r.type.childContextTypes), r != null && ss());
          break;
        case 3:
          (yt(), V(we), V(pe), Vi());
          break;
        case 5:
          Ui(r);
          break;
        case 4:
          yt();
          break;
        case 13:
          V(H);
          break;
        case 19:
          V(H);
          break;
        case 10:
          Di(r.type._context);
          break;
        case 22:
        case 23:
          ea();
      }
      t = t.return;
    }
  if (
    ((le = e),
    (G = e = kn(e.current, null)),
    (ae = Se = n),
    (ne = 0),
    (ur = null),
    (Xi = Ms = Un = 0),
    (xe = Ht = null),
    Fn !== null)
  ) {
    for (n = 0; n < Fn.length; n++)
      if (((t = Fn[n]), (r = t.interleaved), r !== null)) {
        t.interleaved = null;
        var l = r.next,
          i = t.pending;
        if (i !== null) {
          var a = i.next;
          ((i.next = l), (r.next = a));
        }
        t.pending = r;
      }
    Fn = null;
  }
  return e;
}
function zc(e, n) {
  do {
    var t = G;
    try {
      if ((qi(), (Ur.current = ps), fs)) {
        for (var r = Q.memoizedState; r !== null;) {
          var l = r.queue;
          (l !== null && (l.pending = null), (r = r.next));
        }
        fs = !1;
      }
      if (
        ((Bn = 0),
        (se = ee = Q = null),
        (Vt = !1),
        (ir = 0),
        (Yi.current = null),
        t === null || t.return === null)
      ) {
        ((ne = 1), (ur = n), (G = null));
        break;
      }
      e: {
        var i = e,
          a = t.return,
          o = t,
          u = n;
        if (
          ((n = ae),
          (o.flags |= 32768),
          u !== null && typeof u == "object" && typeof u.then == "function")
        ) {
          var c = u,
            v = o,
            h = v.tag;
          if (!(v.mode & 1) && (h === 0 || h === 11 || h === 15)) {
            var f = v.alternate;
            f
              ? ((v.updateQueue = f.updateQueue),
                (v.memoizedState = f.memoizedState),
                (v.lanes = f.lanes))
              : ((v.updateQueue = null), (v.memoizedState = null));
          }
          var y = no(a);
          if (y !== null) {
            ((y.flags &= -257),
              to(y, a, o, i, n),
              y.mode & 1 && eo(i, c, n),
              (n = y),
              (u = c));
            var w = n.updateQueue;
            if (w === null) {
              var N = new Set();
              (N.add(u), (n.updateQueue = N));
            } else w.add(u);
            break e;
          } else {
            if (!(n & 1)) {
              (eo(i, c, n), na());
              break e;
            }
            u = Error(C(426));
          }
        } else if (W && o.mode & 1) {
          var T = no(a);
          if (T !== null) {
            (!(T.flags & 65536) && (T.flags |= 256),
              to(T, a, o, i, n),
              Fi(gt(u, o)));
            break e;
          }
        }
        ((i = u = gt(u, o)),
          ne !== 4 && (ne = 2),
          Ht === null ? (Ht = [i]) : Ht.push(i),
          (i = a));
        do {
          switch (i.tag) {
            case 3:
              ((i.flags |= 65536), (n &= -n), (i.lanes |= n));
              var p = pc(i, u, n);
              Ka(i, p);
              break e;
            case 1:
              o = u;
              var d = i.type,
                m = i.stateNode;
              if (
                !(i.flags & 128) &&
                (typeof d.getDerivedStateFromError == "function" ||
                  (m !== null &&
                    typeof m.componentDidCatch == "function" &&
                    (wn === null || !wn.has(m))))
              ) {
                ((i.flags |= 65536), (n &= -n), (i.lanes |= n));
                var S = mc(i, o, n);
                Ka(i, S);
                break e;
              }
          }
          i = i.return;
        } while (i !== null);
      }
      Tc(t);
    } catch (L) {
      ((n = L), G === t && t !== null && (G = t = t.return));
      continue;
    }
    break;
  } while (!0);
}
function Mc() {
  var e = ms.current;
  return ((ms.current = ps), e === null ? ps : e);
}
function na() {
  ((ne === 0 || ne === 3 || ne === 2) && (ne = 4),
    le === null || (!(Un & 268435455) && !(Ms & 268435455)) || pn(le, ae));
}
function ys(e, n) {
  var t = D;
  D |= 2;
  var r = Mc();
  (le !== e || ae !== n) && ((Ye = null), qn(e, n));
  do
    try {
      cp();
      break;
    } catch (l) {
      zc(e, l);
    }
  while (!0);
  if ((qi(), (D = t), (ms.current = r), G !== null)) throw Error(C(261));
  return ((le = null), (ae = 0), ne);
}
function cp() {
  for (; G !== null;) Rc(G);
}
function dp() {
  for (; G !== null && !Fd();) Rc(G);
}
function Rc(e) {
  var n = Fc(e.alternate, e, Se);
  ((e.memoizedProps = e.pendingProps),
    n === null ? Tc(e) : (G = n),
    (Yi.current = null));
}
function Tc(e) {
  var n = e;
  do {
    var t = n.alternate;
    if (((e = n.return), n.flags & 32768)) {
      if (((t = sp(t, n)), t !== null)) {
        ((t.flags &= 32767), (G = t));
        return;
      }
      if (e !== null)
        ((e.flags |= 32768), (e.subtreeFlags = 0), (e.deletions = null));
      else {
        ((ne = 6), (G = null));
        return;
      }
    } else if (((t = rp(t, n, Se)), t !== null)) {
      G = t;
      return;
    }
    if (((n = n.sibling), n !== null)) {
      G = n;
      return;
    }
    G = n = e;
  } while (n !== null);
  ne === 0 && (ne = 5);
}
function Tn(e, n, t) {
  var r = $,
    l = Te.transition;
  try {
    ((Te.transition = null), ($ = 1), fp(e, n, t, r));
  } finally {
    ((Te.transition = l), ($ = r));
  }
  return null;
}
function fp(e, n, t, r) {
  do ft();
  while (hn !== null);
  if (D & 6) throw Error(C(327));
  t = e.finishedWork;
  var l = e.finishedLanes;
  if (t === null) return null;
  if (((e.finishedWork = null), (e.finishedLanes = 0), t === e.current))
    throw Error(C(177));
  ((e.callbackNode = null), (e.callbackPriority = 0));
  var i = t.lanes | t.childLanes;
  if (
    (Hd(e, i),
    e === le && ((G = le = null), (ae = 0)),
    (!(t.subtreeFlags & 2064) && !(t.flags & 2064)) ||
      Tr ||
      ((Tr = !0),
      Oc(Gr, function () {
        return (ft(), null);
      })),
    (i = (t.flags & 15990) !== 0),
    t.subtreeFlags & 15990 || i)
  ) {
    ((i = Te.transition), (Te.transition = null));
    var a = $;
    $ = 1;
    var o = D;
    ((D |= 4),
      (Yi.current = null),
      ip(e, t),
      _c(t, e),
      Rf(Ul),
      (es = !!Bl),
      (Ul = Bl = null),
      (e.current = t),
      ap(t),
      Od(),
      (D = o),
      ($ = a),
      (Te.transition = i));
  } else e.current = t;
  if (
    (Tr && ((Tr = !1), (hn = e), (vs = l)),
    (i = e.pendingLanes),
    i === 0 && (wn = null),
    Id(t.stateNode),
    ke(e, X()),
    n !== null)
  )
    for (r = e.onRecoverableError, t = 0; t < n.length; t++)
      ((l = n[t]), r(l.value, { componentStack: l.stack, digest: l.digest }));
  if (hs) throw ((hs = !1), (e = oi), (oi = null), e);
  return (
    vs & 1 && e.tag !== 0 && ft(),
    (i = e.pendingLanes),
    i & 1 ? (e === ui ? Qt++ : ((Qt = 0), (ui = e))) : (Qt = 0),
    Ln(),
    null
  );
}
function ft() {
  if (hn !== null) {
    var e = pu(vs),
      n = Te.transition,
      t = $;
    try {
      if (((Te.transition = null), ($ = 16 > e ? 16 : e), hn === null))
        var r = !1;
      else {
        if (((e = hn), (hn = null), (vs = 0), D & 6)) throw Error(C(331));
        var l = D;
        for (D |= 4, P = e.current; P !== null;) {
          var i = P,
            a = i.child;
          if (P.flags & 16) {
            var o = i.deletions;
            if (o !== null) {
              for (var u = 0; u < o.length; u++) {
                var c = o[u];
                for (P = c; P !== null;) {
                  var v = P;
                  switch (v.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Wt(8, v, i);
                  }
                  var h = v.child;
                  if (h !== null) ((h.return = v), (P = h));
                  else
                    for (; P !== null;) {
                      v = P;
                      var f = v.sibling,
                        y = v.return;
                      if ((Sc(v), v === c)) {
                        P = null;
                        break;
                      }
                      if (f !== null) {
                        ((f.return = y), (P = f));
                        break;
                      }
                      P = y;
                    }
                }
              }
              var w = i.alternate;
              if (w !== null) {
                var N = w.child;
                if (N !== null) {
                  w.child = null;
                  do {
                    var T = N.sibling;
                    ((N.sibling = null), (N = T));
                  } while (N !== null);
                }
              }
              P = i;
            }
          }
          if (i.subtreeFlags & 2064 && a !== null) ((a.return = i), (P = a));
          else
            e: for (; P !== null;) {
              if (((i = P), i.flags & 2048))
                switch (i.tag) {
                  case 0:
                  case 11:
                  case 15:
                    Wt(9, i, i.return);
                }
              var p = i.sibling;
              if (p !== null) {
                ((p.return = i.return), (P = p));
                break e;
              }
              P = i.return;
            }
        }
        var d = e.current;
        for (P = d; P !== null;) {
          a = P;
          var m = a.child;
          if (a.subtreeFlags & 2064 && m !== null) ((m.return = a), (P = m));
          else
            e: for (a = d; P !== null;) {
              if (((o = P), o.flags & 2048))
                try {
                  switch (o.tag) {
                    case 0:
                    case 11:
                    case 15:
                      zs(9, o);
                  }
                } catch (L) {
                  K(o, o.return, L);
                }
              if (o === a) {
                P = null;
                break e;
              }
              var S = o.sibling;
              if (S !== null) {
                ((S.return = o.return), (P = S));
                break e;
              }
              P = o.return;
            }
        }
        if (
          ((D = l), Ln(), Je && typeof Je.onPostCommitFiberRoot == "function")
        )
          try {
            Je.onPostCommitFiberRoot(Ns, e);
          } catch {}
        r = !0;
      }
      return r;
    } finally {
      (($ = t), (Te.transition = n));
    }
  }
  return !1;
}
function vo(e, n, t) {
  ((n = gt(t, n)),
    (n = pc(e, n, 1)),
    (e = jn(e, n, 1)),
    (n = he()),
    e !== null && (fr(e, 1, n), ke(e, n)));
}
function K(e, n, t) {
  if (e.tag === 3) vo(e, e, t);
  else
    for (; n !== null;) {
      if (n.tag === 3) {
        vo(n, e, t);
        break;
      } else if (n.tag === 1) {
        var r = n.stateNode;
        if (
          typeof n.type.getDerivedStateFromError == "function" ||
          (typeof r.componentDidCatch == "function" &&
            (wn === null || !wn.has(r)))
        ) {
          ((e = gt(t, e)),
            (e = mc(n, e, 1)),
            (n = jn(n, e, 1)),
            (e = he()),
            n !== null && (fr(n, 1, e), ke(n, e)));
          break;
        }
      }
      n = n.return;
    }
}
function pp(e, n, t) {
  var r = e.pingCache;
  (r !== null && r.delete(n),
    (n = he()),
    (e.pingedLanes |= e.suspendedLanes & t),
    le === e &&
      (ae & t) === t &&
      (ne === 4 || (ne === 3 && (ae & 130023424) === ae && 500 > X() - Gi)
        ? qn(e, 0)
        : (Xi |= t)),
    ke(e, n));
}
function Ac(e, n) {
  n === 0 &&
    (e.mode & 1
      ? ((n = kr), (kr <<= 1), !(kr & 130023424) && (kr = 4194304))
      : (n = 1));
  var t = he();
  ((e = sn(e, n)), e !== null && (fr(e, n, t), ke(e, t)));
}
function mp(e) {
  var n = e.memoizedState,
    t = 0;
  (n !== null && (t = n.retryLane), Ac(e, t));
}
function hp(e, n) {
  var t = 0;
  switch (e.tag) {
    case 13:
      var r = e.stateNode,
        l = e.memoizedState;
      l !== null && (t = l.retryLane);
      break;
    case 19:
      r = e.stateNode;
      break;
    default:
      throw Error(C(314));
  }
  (r !== null && r.delete(n), Ac(e, t));
}
var Fc;
Fc = function (e, n, t) {
  if (e !== null)
    if (e.memoizedProps !== n.pendingProps || we.current) je = !0;
    else {
      if (!(e.lanes & t) && !(n.flags & 128)) return ((je = !1), tp(e, n, t));
      je = !!(e.flags & 131072);
    }
  else ((je = !1), W && n.flags & 1048576 && Iu(n, as, n.index));
  switch (((n.lanes = 0), n.tag)) {
    case 2:
      var r = n.type;
      (Wr(e, n), (e = n.pendingProps));
      var l = mt(n, pe.current);
      (dt(n, t), (l = Hi(null, n, r, e, l, t)));
      var i = Qi();
      return (
        (n.flags |= 1),
        typeof l == "object" &&
        l !== null &&
        typeof l.render == "function" &&
        l.$$typeof === void 0
          ? ((n.tag = 1),
            (n.memoizedState = null),
            (n.updateQueue = null),
            Ne(r) ? ((i = !0), ls(n)) : (i = !1),
            (n.memoizedState =
              l.state !== null && l.state !== void 0 ? l.state : null),
            $i(n),
            (l.updater = Ps),
            (n.stateNode = l),
            (l._reactInternals = n),
            Xl(n, r, e, t),
            (n = ei(null, n, r, !0, i, t)))
          : ((n.tag = 0), W && i && Ti(n), me(null, n, l, t), (n = n.child)),
        n
      );
    case 16:
      r = n.elementType;
      e: {
        switch (
          (Wr(e, n),
          (e = n.pendingProps),
          (l = r._init),
          (r = l(r._payload)),
          (n.type = r),
          (l = n.tag = yp(r)),
          (e = De(r, e)),
          l)
        ) {
          case 0:
            n = Zl(null, n, r, e, t);
            break e;
          case 1:
            n = lo(null, n, r, e, t);
            break e;
          case 11:
            n = ro(null, n, r, e, t);
            break e;
          case 14:
            n = so(null, n, r, De(r.type, e), t);
            break e;
        }
        throw Error(C(306, r, ""));
      }
      return n;
    case 0:
      return (
        (r = n.type),
        (l = n.pendingProps),
        (l = n.elementType === r ? l : De(r, l)),
        Zl(e, n, r, l, t)
      );
    case 1:
      return (
        (r = n.type),
        (l = n.pendingProps),
        (l = n.elementType === r ? l : De(r, l)),
        lo(e, n, r, l, t)
      );
    case 3:
      e: {
        if ((gc(n), e === null)) throw Error(C(387));
        ((r = n.pendingProps),
          (i = n.memoizedState),
          (l = i.element),
          Hu(e, n),
          cs(n, r, null, t));
        var a = n.memoizedState;
        if (((r = a.element), i.isDehydrated))
          if (
            ((i = {
              element: r,
              isDehydrated: !1,
              cache: a.cache,
              pendingSuspenseBoundaries: a.pendingSuspenseBoundaries,
              transitions: a.transitions
            }),
            (n.updateQueue.baseState = i),
            (n.memoizedState = i),
            n.flags & 256)
          ) {
            ((l = gt(Error(C(423)), n)), (n = io(e, n, r, t, l)));
            break e;
          } else if (r !== l) {
            ((l = gt(Error(C(424)), n)), (n = io(e, n, r, t, l)));
            break e;
          } else
            for (
              Ee = xn(n.stateNode.containerInfo.firstChild),
                Ce = n,
                W = !0,
                $e = null,
                t = Vu(n, null, r, t),
                n.child = t;
              t;
            )
              ((t.flags = (t.flags & -3) | 4096), (t = t.sibling));
        else {
          if ((ht(), r === l)) {
            n = ln(e, n, t);
            break e;
          }
          me(e, n, r, t);
        }
        n = n.child;
      }
      return n;
    case 5:
      return (
        Qu(n),
        e === null && Kl(n),
        (r = n.type),
        (l = n.pendingProps),
        (i = e !== null ? e.memoizedProps : null),
        (a = l.children),
        Vl(r, l) ? (a = null) : i !== null && Vl(r, i) && (n.flags |= 32),
        yc(e, n),
        me(e, n, a, t),
        n.child
      );
    case 6:
      return (e === null && Kl(n), null);
    case 13:
      return xc(e, n, t);
    case 4:
      return (
        Bi(n, n.stateNode.containerInfo),
        (r = n.pendingProps),
        e === null ? (n.child = vt(n, null, r, t)) : me(e, n, r, t),
        n.child
      );
    case 11:
      return (
        (r = n.type),
        (l = n.pendingProps),
        (l = n.elementType === r ? l : De(r, l)),
        ro(e, n, r, l, t)
      );
    case 7:
      return (me(e, n, n.pendingProps, t), n.child);
    case 8:
      return (me(e, n, n.pendingProps.children, t), n.child);
    case 12:
      return (me(e, n, n.pendingProps.children, t), n.child);
    case 10:
      e: {
        if (
          ((r = n.type._context),
          (l = n.pendingProps),
          (i = n.memoizedProps),
          (a = l.value),
          B(os, r._currentValue),
          (r._currentValue = a),
          i !== null)
        )
          if (Ve(i.value, a)) {
            if (i.children === l.children && !we.current) {
              n = ln(e, n, t);
              break e;
            }
          } else
            for (i = n.child, i !== null && (i.return = n); i !== null;) {
              var o = i.dependencies;
              if (o !== null) {
                a = i.child;
                for (var u = o.firstContext; u !== null;) {
                  if (u.context === r) {
                    if (i.tag === 1) {
                      ((u = en(-1, t & -t)), (u.tag = 2));
                      var c = i.updateQueue;
                      if (c !== null) {
                        c = c.shared;
                        var v = c.pending;
                        (v === null
                          ? (u.next = u)
                          : ((u.next = v.next), (v.next = u)),
                          (c.pending = u));
                      }
                    }
                    ((i.lanes |= t),
                      (u = i.alternate),
                      u !== null && (u.lanes |= t),
                      bl(i.return, t, n),
                      (o.lanes |= t));
                    break;
                  }
                  u = u.next;
                }
              } else if (i.tag === 10) a = i.type === n.type ? null : i.child;
              else if (i.tag === 18) {
                if (((a = i.return), a === null)) throw Error(C(341));
                ((a.lanes |= t),
                  (o = a.alternate),
                  o !== null && (o.lanes |= t),
                  bl(a, t, n),
                  (a = i.sibling));
              } else a = i.child;
              if (a !== null) a.return = i;
              else
                for (a = i; a !== null;) {
                  if (a === n) {
                    a = null;
                    break;
                  }
                  if (((i = a.sibling), i !== null)) {
                    ((i.return = a.return), (a = i));
                    break;
                  }
                  a = a.return;
                }
              i = a;
            }
        (me(e, n, l.children, t), (n = n.child));
      }
      return n;
    case 9:
      return (
        (l = n.type),
        (r = n.pendingProps.children),
        dt(n, t),
        (l = Ae(l)),
        (r = r(l)),
        (n.flags |= 1),
        me(e, n, r, t),
        n.child
      );
    case 14:
      return (
        (r = n.type),
        (l = De(r, n.pendingProps)),
        (l = De(r.type, l)),
        so(e, n, r, l, t)
      );
    case 15:
      return hc(e, n, n.type, n.pendingProps, t);
    case 17:
      return (
        (r = n.type),
        (l = n.pendingProps),
        (l = n.elementType === r ? l : De(r, l)),
        Wr(e, n),
        (n.tag = 1),
        Ne(r) ? ((e = !0), ls(n)) : (e = !1),
        dt(n, t),
        fc(n, r, l),
        Xl(n, r, l, t),
        ei(null, n, r, !0, e, t)
      );
    case 19:
      return jc(e, n, t);
    case 22:
      return vc(e, n, t);
  }
  throw Error(C(156, n.tag));
};
function Oc(e, n) {
  return uu(e, n);
}
function vp(e, n, t, r) {
  ((this.tag = e),
    (this.key = t),
    (this.sibling =
      this.child =
      this.return =
      this.stateNode =
      this.type =
      this.elementType =
        null),
    (this.index = 0),
    (this.ref = null),
    (this.pendingProps = n),
    (this.dependencies =
      this.memoizedState =
      this.updateQueue =
      this.memoizedProps =
        null),
    (this.mode = r),
    (this.subtreeFlags = this.flags = 0),
    (this.deletions = null),
    (this.childLanes = this.lanes = 0),
    (this.alternate = null));
}
function Re(e, n, t, r) {
  return new vp(e, n, t, r);
}
function ta(e) {
  return ((e = e.prototype), !(!e || !e.isReactComponent));
}
function yp(e) {
  if (typeof e == "function") return ta(e) ? 1 : 0;
  if (e != null) {
    if (((e = e.$$typeof), e === wi)) return 11;
    if (e === Ni) return 14;
  }
  return 2;
}
function kn(e, n) {
  var t = e.alternate;
  return (
    t === null
      ? ((t = Re(e.tag, n, e.key, e.mode)),
        (t.elementType = e.elementType),
        (t.type = e.type),
        (t.stateNode = e.stateNode),
        (t.alternate = e),
        (e.alternate = t))
      : ((t.pendingProps = n),
        (t.type = e.type),
        (t.flags = 0),
        (t.subtreeFlags = 0),
        (t.deletions = null)),
    (t.flags = e.flags & 14680064),
    (t.childLanes = e.childLanes),
    (t.lanes = e.lanes),
    (t.child = e.child),
    (t.memoizedProps = e.memoizedProps),
    (t.memoizedState = e.memoizedState),
    (t.updateQueue = e.updateQueue),
    (n = e.dependencies),
    (t.dependencies =
      n === null ? null : { lanes: n.lanes, firstContext: n.firstContext }),
    (t.sibling = e.sibling),
    (t.index = e.index),
    (t.ref = e.ref),
    t
  );
}
function Jr(e, n, t, r, l, i) {
  var a = 2;
  if (((r = e), typeof e == "function")) ta(e) && (a = 1);
  else if (typeof e == "string") a = 5;
  else
    e: switch (e) {
      case Yn:
        return Dn(t.children, l, i, n);
      case ji:
        ((a = 8), (l |= 8));
        break;
      case wl:
        return (
          (e = Re(12, t, n, l | 2)),
          (e.elementType = wl),
          (e.lanes = i),
          e
        );
      case Nl:
        return ((e = Re(13, t, n, l)), (e.elementType = Nl), (e.lanes = i), e);
      case kl:
        return ((e = Re(19, t, n, l)), (e.elementType = kl), (e.lanes = i), e);
      case Qo:
        return Rs(t, l, i, n);
      default:
        if (typeof e == "object" && e !== null)
          switch (e.$$typeof) {
            case Wo:
              a = 10;
              break e;
            case Ho:
              a = 9;
              break e;
            case wi:
              a = 11;
              break e;
            case Ni:
              a = 14;
              break e;
            case cn:
              ((a = 16), (r = null));
              break e;
          }
        throw Error(C(130, e == null ? e : typeof e, ""));
    }
  return (
    (n = Re(a, t, n, l)),
    (n.elementType = e),
    (n.type = r),
    (n.lanes = i),
    n
  );
}
function Dn(e, n, t, r) {
  return ((e = Re(7, e, r, n)), (e.lanes = t), e);
}
function Rs(e, n, t, r) {
  return (
    (e = Re(22, e, r, n)),
    (e.elementType = Qo),
    (e.lanes = t),
    (e.stateNode = { isHidden: !1 }),
    e
  );
}
function dl(e, n, t) {
  return ((e = Re(6, e, null, n)), (e.lanes = t), e);
}
function fl(e, n, t) {
  return (
    (n = Re(4, e.children !== null ? e.children : [], e.key, n)),
    (n.lanes = t),
    (n.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }),
    n
  );
}
function gp(e, n, t, r, l) {
  ((this.tag = n),
    (this.containerInfo = e),
    (this.finishedWork =
      this.pingCache =
      this.current =
      this.pendingChildren =
        null),
    (this.timeoutHandle = -1),
    (this.callbackNode = this.pendingContext = this.context = null),
    (this.callbackPriority = 0),
    (this.eventTimes = Qs(0)),
    (this.expirationTimes = Qs(-1)),
    (this.entangledLanes =
      this.finishedLanes =
      this.mutableReadLanes =
      this.expiredLanes =
      this.pingedLanes =
      this.suspendedLanes =
      this.pendingLanes =
        0),
    (this.entanglements = Qs(0)),
    (this.identifierPrefix = r),
    (this.onRecoverableError = l),
    (this.mutableSourceEagerHydrationData = null));
}
function ra(e, n, t, r, l, i, a, o, u) {
  return (
    (e = new gp(e, n, t, o, u)),
    n === 1 ? ((n = 1), i === !0 && (n |= 8)) : (n = 0),
    (i = Re(3, null, null, n)),
    (e.current = i),
    (i.stateNode = e),
    (i.memoizedState = {
      element: r,
      isDehydrated: t,
      cache: null,
      transitions: null,
      pendingSuspenseBoundaries: null
    }),
    $i(i),
    e
  );
}
function xp(e, n, t) {
  var r = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
  return {
    $$typeof: bn,
    key: r == null ? null : "" + r,
    children: e,
    containerInfo: n,
    implementation: t
  };
}
function qc(e) {
  if (!e) return En;
  e = e._reactInternals;
  e: {
    if (Qn(e) !== e || e.tag !== 1) throw Error(C(170));
    var n = e;
    do {
      switch (n.tag) {
        case 3:
          n = n.stateNode.context;
          break e;
        case 1:
          if (Ne(n.type)) {
            n = n.stateNode.__reactInternalMemoizedMergedChildContext;
            break e;
          }
      }
      n = n.return;
    } while (n !== null);
    throw Error(C(171));
  }
  if (e.tag === 1) {
    var t = e.type;
    if (Ne(t)) return qu(e, t, n);
  }
  return n;
}
function Dc(e, n, t, r, l, i, a, o, u) {
  return (
    (e = ra(t, r, !0, e, l, i, a, o, u)),
    (e.context = qc(null)),
    (t = e.current),
    (r = he()),
    (l = Nn(t)),
    (i = en(r, l)),
    (i.callback = n ?? null),
    jn(t, i, l),
    (e.current.lanes = l),
    fr(e, l, r),
    ke(e, r),
    e
  );
}
function Ts(e, n, t, r) {
  var l = n.current,
    i = he(),
    a = Nn(l);
  return (
    (t = qc(t)),
    n.context === null ? (n.context = t) : (n.pendingContext = t),
    (n = en(i, a)),
    (n.payload = { element: e }),
    (r = r === void 0 ? null : r),
    r !== null && (n.callback = r),
    (e = jn(l, n, a)),
    e !== null && (Ue(e, l, a, i), Br(e, l, a)),
    a
  );
}
function gs(e) {
  if (((e = e.current), !e.child)) return null;
  switch (e.child.tag) {
    case 5:
      return e.child.stateNode;
    default:
      return e.child.stateNode;
  }
}
function yo(e, n) {
  if (((e = e.memoizedState), e !== null && e.dehydrated !== null)) {
    var t = e.retryLane;
    e.retryLane = t !== 0 && t < n ? t : n;
  }
}
function sa(e, n) {
  (yo(e, n), (e = e.alternate) && yo(e, n));
}
function jp() {
  return null;
}
var Ic =
  typeof reportError == "function"
    ? reportError
    : function (e) {
        console.error(e);
      };
function la(e) {
  this._internalRoot = e;
}
As.prototype.render = la.prototype.render = function (e) {
  var n = this._internalRoot;
  if (n === null) throw Error(C(409));
  Ts(e, n, null, null);
};
As.prototype.unmount = la.prototype.unmount = function () {
  var e = this._internalRoot;
  if (e !== null) {
    this._internalRoot = null;
    var n = e.containerInfo;
    (Vn(function () {
      Ts(null, e, null, null);
    }),
      (n[rn] = null));
  }
};
function As(e) {
  this._internalRoot = e;
}
As.prototype.unstable_scheduleHydration = function (e) {
  if (e) {
    var n = vu();
    e = { blockedOn: null, target: e, priority: n };
    for (var t = 0; t < fn.length && n !== 0 && n < fn[t].priority; t++);
    (fn.splice(t, 0, e), t === 0 && gu(e));
  }
};
function ia(e) {
  return !(!e || (e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11));
}
function Fs(e) {
  return !(
    !e ||
    (e.nodeType !== 1 &&
      e.nodeType !== 9 &&
      e.nodeType !== 11 &&
      (e.nodeType !== 8 || e.nodeValue !== " react-mount-point-unstable "))
  );
}
function go() {}
function wp(e, n, t, r, l) {
  if (l) {
    if (typeof r == "function") {
      var i = r;
      r = function () {
        var c = gs(a);
        i.call(c);
      };
    }
    var a = Dc(n, r, e, 0, null, !1, !1, "", go);
    return (
      (e._reactRootContainer = a),
      (e[rn] = a.current),
      nr(e.nodeType === 8 ? e.parentNode : e),
      Vn(),
      a
    );
  }
  for (; (l = e.lastChild);) e.removeChild(l);
  if (typeof r == "function") {
    var o = r;
    r = function () {
      var c = gs(u);
      o.call(c);
    };
  }
  var u = ra(e, 0, !1, null, null, !1, !1, "", go);
  return (
    (e._reactRootContainer = u),
    (e[rn] = u.current),
    nr(e.nodeType === 8 ? e.parentNode : e),
    Vn(function () {
      Ts(n, u, t, r);
    }),
    u
  );
}
function Os(e, n, t, r, l) {
  var i = t._reactRootContainer;
  if (i) {
    var a = i;
    if (typeof l == "function") {
      var o = l;
      l = function () {
        var u = gs(a);
        o.call(u);
      };
    }
    Ts(n, a, e, l);
  } else a = wp(t, n, e, l, r);
  return gs(a);
}
mu = function (e) {
  switch (e.tag) {
    case 3:
      var n = e.stateNode;
      if (n.current.memoizedState.isDehydrated) {
        var t = Ot(n.pendingLanes);
        t !== 0 &&
          (Ei(n, t | 1), ke(n, X()), !(D & 6) && ((xt = X() + 500), Ln()));
      }
      break;
    case 13:
      (Vn(function () {
        var r = sn(e, 1);
        if (r !== null) {
          var l = he();
          Ue(r, e, 1, l);
        }
      }),
        sa(e, 1));
  }
};
Ci = function (e) {
  if (e.tag === 13) {
    var n = sn(e, 134217728);
    if (n !== null) {
      var t = he();
      Ue(n, e, 134217728, t);
    }
    sa(e, 134217728);
  }
};
hu = function (e) {
  if (e.tag === 13) {
    var n = Nn(e),
      t = sn(e, n);
    if (t !== null) {
      var r = he();
      Ue(t, e, n, r);
    }
    sa(e, n);
  }
};
vu = function () {
  return $;
};
yu = function (e, n) {
  var t = $;
  try {
    return (($ = e), n());
  } finally {
    $ = t;
  }
};
Tl = function (e, n, t) {
  switch (n) {
    case "input":
      if ((Cl(e, t), (n = t.name), t.type === "radio" && n != null)) {
        for (t = e; t.parentNode;) t = t.parentNode;
        for (
          t = t.querySelectorAll(
            "input[name=" + JSON.stringify("" + n) + '][type="radio"]',
          ),
            n = 0;
          n < t.length;
          n++
        ) {
          var r = t[n];
          if (r !== e && r.form === e.form) {
            var l = Cs(r);
            if (!l) throw Error(C(90));
            (Ko(r), Cl(r, l));
          }
        }
      }
      break;
    case "textarea":
      Yo(e, t);
      break;
    case "select":
      ((n = t.value), n != null && at(e, !!t.multiple, n, !1));
  }
};
ru = Zi;
su = Vn;
var Np = { usingClientEntryPoint: !1, Events: [mr, et, Cs, nu, tu, Zi] },
  Tt = {
    findFiberByHostInstance: An,
    bundleType: 0,
    version: "18.3.1",
    rendererPackageName: "react-dom"
  },
  kp = {
    bundleType: Tt.bundleType,
    version: Tt.version,
    rendererPackageName: Tt.rendererPackageName,
    rendererConfig: Tt.rendererConfig,
    overrideHookState: null,
    overrideHookStateDeletePath: null,
    overrideHookStateRenamePath: null,
    overrideProps: null,
    overridePropsDeletePath: null,
    overridePropsRenamePath: null,
    setErrorHandler: null,
    setSuspenseHandler: null,
    scheduleUpdate: null,
    currentDispatcherRef: on.ReactCurrentDispatcher,
    findHostInstanceByFiber: function (e) {
      return ((e = au(e)), e === null ? null : e.stateNode);
    },
    findFiberByHostInstance: Tt.findFiberByHostInstance || jp,
    findHostInstancesForRefresh: null,
    scheduleRefresh: null,
    scheduleRoot: null,
    setRefreshHandler: null,
    getCurrentFiber: null,
    reconcilerVersion: "18.3.1-next-f1338f8080-20240426"
  };
if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
  var Ar = __REACT_DEVTOOLS_GLOBAL_HOOK__;
  if (!Ar.isDisabled && Ar.supportsFiber)
    try {
      ((Ns = Ar.inject(kp)), (Je = Ar));
    } catch {}
}
Le.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Np;
Le.createPortal = function (e, n) {
  var t = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
  if (!ia(n)) throw Error(C(200));
  return xp(e, n, null, t);
};
Le.createRoot = function (e, n) {
  if (!ia(e)) throw Error(C(299));
  var t = !1,
    r = "",
    l = Ic;
  return (
    n != null &&
      (n.unstable_strictMode === !0 && (t = !0),
      n.identifierPrefix !== void 0 && (r = n.identifierPrefix),
      n.onRecoverableError !== void 0 && (l = n.onRecoverableError)),
    (n = ra(e, 1, !1, null, null, t, !1, r, l)),
    (e[rn] = n.current),
    nr(e.nodeType === 8 ? e.parentNode : e),
    new la(n)
  );
};
Le.findDOMNode = function (e) {
  if (e == null) return null;
  if (e.nodeType === 1) return e;
  var n = e._reactInternals;
  if (n === void 0)
    throw typeof e.render == "function"
      ? Error(C(188))
      : ((e = Object.keys(e).join(",")), Error(C(268, e)));
  return ((e = au(n)), (e = e === null ? null : e.stateNode), e);
};
Le.flushSync = function (e) {
  return Vn(e);
};
Le.hydrate = function (e, n, t) {
  if (!Fs(n)) throw Error(C(200));
  return Os(null, e, n, !0, t);
};
Le.hydrateRoot = function (e, n, t) {
  if (!ia(e)) throw Error(C(405));
  var r = (t != null && t.hydratedSources) || null,
    l = !1,
    i = "",
    a = Ic;
  if (
    (t != null &&
      (t.unstable_strictMode === !0 && (l = !0),
      t.identifierPrefix !== void 0 && (i = t.identifierPrefix),
      t.onRecoverableError !== void 0 && (a = t.onRecoverableError)),
    (n = Dc(n, null, e, 1, t ?? null, l, !1, i, a)),
    (e[rn] = n.current),
    nr(e),
    r)
  )
    for (e = 0; e < r.length; e++)
      ((t = r[e]),
        (l = t._getVersion),
        (l = l(t._source)),
        n.mutableSourceEagerHydrationData == null
          ? (n.mutableSourceEagerHydrationData = [t, l])
          : n.mutableSourceEagerHydrationData.push(t, l));
  return new As(n);
};
Le.render = function (e, n, t) {
  if (!Fs(n)) throw Error(C(200));
  return Os(null, e, n, !1, t);
};
Le.unmountComponentAtNode = function (e) {
  if (!Fs(e)) throw Error(C(40));
  return e._reactRootContainer
    ? (Vn(function () {
        Os(null, null, e, !1, function () {
          ((e._reactRootContainer = null), (e[rn] = null));
        });
      }),
      !0)
    : !1;
};
Le.unstable_batchedUpdates = Zi;
Le.unstable_renderSubtreeIntoContainer = function (e, n, t, r) {
  if (!Fs(t)) throw Error(C(200));
  if (e == null || e._reactInternals === void 0) throw Error(C(38));
  return Os(e, n, t, !1, r);
};
Le.version = "18.3.1-next-f1338f8080-20240426";
function $c() {
  if (!(
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
    typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
  ))
    try {
      __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE($c);
    } catch (e) {
      console.error(e);
    }
}
($c(), ($o.exports = Le));
var Sp = $o.exports,
  Bc,
  xo = Sp;
((Bc = xo.createRoot), xo.hydrateRoot);
function Ep(e) {
  return e
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 60);
}
const PLEO_AUDIO = new Set("a|a-bientot|a-circonflexe|a-droite|a-gauche|a-grave|a-l-a-l-je-suis-a-l-hotel|a-le-au-je-vais-au-marche|a-les-aux-je-parle-aux-eleves|a-midi-je-mange-avec-ma-famille-nous-mangeons-du-riz-du-poul|a-pied|ache|ae|aimer|allez-tout-droit|americain|americain-americaine|americaine|an|anglais|anglais-anglaise|anglaise|appelez|au-revoir|au-revoir-a-bientot|aujourd-hui-je-ne-suis-pas-libre-je-n-ai-pas-le-temps-mon-am|aussi|avec|banc|be|beau|beaucoup-de|beaute|blanc|blanc-blanche|blanche|bleu|bon|bonjour|bonjour-bonsoir|bonjour-je-cherche-une-chemise-quelle-taille-faites-vous-je-|bonjour-je-m-appelle-marc-je-suis-francais-et-j-habite-a-par|bonjour-je-voudrais-un-rendez-vous-s-il-vous-plait-oui-a-dix|bonjour-madame|bonjour-madame-comment-allez-vous|bonjour-merci-beaucoup|bonjour-monsieur|bonjour-qu-est-ce-que-vous-voulez-je-voudrais-un-cafe-et-un-|bonjour-tu-es-francais|bonjour-tu-t-appelles-comment-je-m-appelle-nour-ou-est-ce-qu|bonjour-vous-vous-appelez-comment-je-m-appelle-sophie-et-vou|bonne-journee|bonne-nuit|bonsoir|c-cedille|c-est-combien|c-est-loin|c-est-pres-d-ici|c-est-tout|c-est-trop-cher|ca|ca-fait-trente-livres|ca-va-bien-merci|ca-va-bien-merci-et-vous|cafe|calme|cards|ce|ce-n-est-pas|ce-n-est-pas-grave|chat|cher|cinq|cinq-garcons-deux-maisons|code|combien|combien-ca-coute|comment|comment-allez-vous|comment-vous-vous-appelez|d-accord|d-ou|dans-ma-rue-il-y-a-une-ecole-une-pharmacie-et-un-petit-resta|dans-mon-sac-il-y-a-un-livre-et-un-cahier-le-livre-est-rouge|de|de-l-de-l-pres-de-l-ecole|de-l-eau|de-la-soupe|de-le-du-je-suis-du-caire|de-les-des-je-viens-des-etats-unis|de-rien|demain|depuis|des-cafes|des-frites|description|dessous|dessus|deux|dialogue|dimanche|dix|dix-huit|dix-sept-dix-huit-dix-neuf-vingt|double-ve|doux|douze|du-caire|du-fromage|du-pain|e|e-aigu|e-circonflexe|e-grave|e-trema|ecouter|effe|egyptien|egyptien-egyptienne|egyptienne|elle|elle-es-etudiante|elle-est|elle-est-blanche-et-jolie|elle-est-egyptienne|elle-est-etudiante|elle-est-francaise|elle-suis-etudiante|emme|en-egypte|en-ete-il-fait-tres-chaud-au-caire-je-bois-beaucoup-d-eau-en|enchante|enchante-au-revoir|enchantee|enchantee-monsieur-bienvenue|enne|ensemble|erre|es|essayer|esse|est|est-ce-que|est-ce-que-tu-es-egyptien|est-ce-que-tu-parles-francais|est-ce-que-vous-parlez-francais|et-demie|etes|etudiant|etudiant-etudiante|etudier|eu|excusez-moi-ou-est-la-gare-allez-tout-droit-puis-tournez-a-d|faire-du-velo|ferme|francais|francais-francaise|francaise|frnav|garcon|ge|gentil|grand|grand-grande|grande|habiter|half|huit|i|i-circonflexe|i-grec|i-trema|il|il-a-elle-a|il-a-huit-ans|il-elle|il-est|il-est-americain|il-est-elle-est|il-est-etudiante|il-est-sept-heures|il-est-sept-heures-et-demie|il-fait-chaud|il-n-aime-pas|il-ne-parle-pas|il-ne-travaille-pas-le-vendredi|il-pleut|il-y-a|il-y-a-deux-chaises-noires|il-y-a-douze-eleves|il-y-a-un-livre|il-y-a-une-table-dans-le-salon|ils-elles|ils-ont-elles-ont|ils-parlent|ils-sont|ils-sont-elles-sont|ils-travaillent-a-paris|in|input|ixe|j-ai|j-ai-ans|j-ai-deux-freres-et-une-s-ur|j-ai-dix-huit-ans|j-ai-dix-huit-ans-mon-frere-a-douze-ans-ma-s-ur-a-sept-ans-n|j-ai-mal-a-la-tete|j-ai-quinze-ans|j-ai-un-cafe|j-ai-un-cafe-et-de-l-eau|j-ai-un-rendez-vous-a-dix-heures|j-ai-vingt-ans|j-aime|j-aime-jouer-au-football|j-aime-la-musique|j-aime-le-poulet-et-le-riz|j-apprends|j-habite|j-habite-au-caire|j-habite-au-caire-avec-ma-famille-mon-pere-s-appelle-ahmed-i|j-habite-dans-un-appartement|j-habite-dans-un-appartement-a-paris-il-y-a-deux-chambres-un|j-habite-dans-une-petite-maison|j-habite-dans-une-petite-maison-elle-est-blanche-et-tres-jol|je|je-bois|je-bois-de-l-eau|je-cherche|je-commence|je-dors|je-est-egyptienne|je-fais-du-velo|je-fais-le-menage|je-finis|je-la-prends|je-lave|je-lis|je-m-appelle|je-m-appelle-hoda-et-j-habite-au-caire|je-m-appelle-hoda-j-ai-vingt-ans-j-habite-au-caire-avec-ma-f|je-m-appelle-karim-je-me-leve-a-sept-heures-je-prends-le-pet|je-m-appelle-lina-je-suis-egyptienne-et-j-habite-au-caire-av|je-m-appelle-moaz|je-m-appelle-omar-j-habite-au-caire-je-parle-arabe-et-un-peu|je-m-appelle-yara-voici-ma-famille-mon-pere-s-appelle-hassan|je-me-leve|je-me-leve-a-sept-heures-je-prends-le-petit-dejeuner-a-sept-|je-n-ai-pas|je-n-ai-pas-de-temps|je-n-ai-pas-le-temps|je-ne-bois-pas-de-lait|je-ne-mange-pas-de-viande|je-ne-parle-pas|je-ne-parle-pas-francais|je-ne-regarde-pas-beaucoup-la-tele|je-ne-sais-pas|je-ne-suis-pas|je-ne-suis-pas-egyptien|je-ne-suis-pas-libre|je-ne-travaille-pas-le-vendredi|je-paie|je-parle|je-parle-francais|je-peux-essayer|je-rentre|je-rentre-a-six-heures|je-reste|je-suis|je-suis-aussi-etudiant|je-suis-du-caire|je-suis-egyptien|je-suis-egyptien-je-suis-du-caire|je-suis-egyptienne|je-suis-egyptiennes|je-suis-etudiant|je-suis-etudiant-aussi|je-suis-le-caire|je-suis-moaz|je-travaille-dans-une-petite-entreprise-je-commence-a-neuf-h|je-travaille-de-neuf-heures-a-midi|je-vais-sortir|je-voudrais|je-voudrais-apprendre-l-anglais-aussi|je-voudrais-du-the|je-voudrais-prendre-un-rendez-vous|je-voudrais-un-cafe-s-il-vous-plait|je-vous-ecris-une-ordonnance|jeudi|ji|joli|joli-jolie|jolie|jouer-au-football|ka|l-addition|l-addition-s-il-vous-plait|l-aide|l-ami|l-appartement|l-appel|l-apres-midi|l-argent|l-eau|l-ecole|l-ecole-est-loin|l-ecole-est-loin-mais-le-cafe-est-pres|l-hotel|l-ordonnance|la-banque|la-caisse|la-carte|la-chaise|la-chambre|la-chemise|la-cuisine|la-cuisine-est-petite|la-douleur|la-famille|la-femme|la-fenetre|la-fille|la-france|la-gare|la-grand-mere|la-lecture|la-maison|la-marche|la-mere|la-musique|la-natation|la-pharmacie|la-photo|la-pointure|la-porte|la-poste|la-rue|la-s-ur|la-salle-de-bain|la-signature|la-station|la-table|la-taille|la-viande|la-ville|le-cafe|le-ciel|le-dessin|le-film|le-fils|le-football|le-formulaire|le-frere|le-frigo|le-fromage|le-grand-pere|le-jeu|le-la-les|le-lait|le-lit|le-livre|le-livre-est-sur-la-table|le-livre-les-livres|le-lundi|le-lundi-je-travaille-a-neuf-heures|le-magasin|le-marche|le-mari|le-matin|le-matin-je-prends-du-pain-du-fromage-et-un-cafe-je-ne-mange|le-matin-je-vais-au-cafe-avec-mon-ami-ali-je-prends-un-cafe-|le-medecin|le-menu|le-menu-s-il-vous-plait|le-message|le-numero|le-pain|le-pantalon|le-pere|le-petit-dejeuner|le-poisson|le-poulet|le-printemps|le-prix|le-rendez-vous|le-riz|le-salon|le-samedi-je-vais-au-marche-avec-ma-mere-nous-achetons-du-pa|le-sel|le-serveur|le-soir|le-sport|le-sucre|le-supermarche|le-tableau|le-telephone|le-travail|le-velo|le-vetement|le-voyage|le-week-end|le-week-end-j-aime-faire-du-velo-et-jouer-au-football-je-fai|le-week-end-je-ne-travaille-pas-le-samedi-matin-je-fais-le-m|les-cafes|les-fruits|les-grands-parents|les-legumes|les-livres|les-parents|les-soldes|les-tables|les-tables-sont-petites|libre|loin|lundi|ma-chambre-est-petite|ma-famille|ma-maison-est-petite-il-y-a-deux-chambres-une-cuisine-et-un-|ma-mere|maison|mardi|match|mcq|merci|merci-beaucoup|merci-beaucoup-au-revoir-bonne-journee|mercredi|mere|mes-collegues|mes-freres|midi|minuit|moaz|moi|moi-je-suis-francaise-je-suis-de-lyon|moment|mon-ami|mon-appartement-a-deux-chambres|mon-numero-est-zero-six|mon-pere|mon-pere-est-professeur|montagne|n|nasal|nation|ne-pas|neuf|nfd|noir|noir-noire|noir-noirs|noire|noires|non-je-suis-egyptien-je-suis-du-caire-et-toi|nous|nous-achetons|nous-aimons-le-cafe|nous-avons|nous-buvons|nous-mangeons|nous-parlons|nous-parlons-francais|nous-sommes|nous-sommes-cinq-a-la-maison|nous-sommes-sept-a-la-maison|o|on|onze|onze-seize|open|order|ou|ou-est-ce-que-tu-habites|ou-est-la-gare|oui-je-suis-etudiante-et-toi|page|parce-que|parler|pe|pere|petit|petit-petite|petite|petite-petites|plein|popstate|pour-boire|pourquoi|pourquoi-est-ce-que-tu-apprends|pouvez-vous-repeter-s-il-vous-plait|prenez-le-bus|pres|pres-d-ici|pres-de|professeur|pron|propre|qu|qu-est-ce-que|qu-est-ce-que-tu-fais|qu-est-ce-que-tu-fais-le-week-end|qu-est-ce-que-vous-voulez|quand|quand-est-ce-que-tu-etudies|quatre|quel-age-as-tu|quelle-heure-est-il|quelle-taille-faites-vous|qui|quoi|react|repeter|roue|rouge|round|rue|s-il-vous-plait|salut|samedi|sans|say|sept|serieuse|six|six-sept-huit-neuf-dix|sommes|son|sont|sound|speechsynthesis|suis|sympa|table|tas|te|the|throat|tip|ton-livre-ta-table-tes-livres|ton-nom|toujours|tournez-a-droite|tout|tout-droit|travailler|tres-bien-merci-je-m-appelle-moaz|trois|tu|tu-as|tu-es|tu-es-egyptien|tu-es-etudiant|tu-es-etudiante|tu-es-francais|tu-es-francaise|tu-es-qui|tu-ne-parles-pas|tu-parles|tu-parles-francais|tu-veux-du-pain|u|un|un-arbre|un-bureau|un-cafe|un-cafe-chaud|un-cafe-s-il-vous-plait|un-cahier|un-deux-trois-quatre-cinq|un-etudiant|un-frere|un-homme|un-livre|un-marche|un-ordinateur|un-petit-cafe|un-peu|un-peu-d-eau-s-il-vous-plait|un-plat|un-rendez-vous|un-sac|un-sandwich|un-the|un-vendeur|un-vieux-livre|undefined|une|une-chambre|une-cuisine|une-eleve|une-entreprise|une-etudiante|une-femme|une-grande-chambre|une-heure|une-jolie-fille|une-livre-egyptienne|une-minute|une-pharmacie|une-pomme|une-porte|une-rue|une-s-ur|une-salade|une-table|une-table-des-tables|ve|vendredi|vent|vieille|vieux|vieux-vieille|vin|vingt|voici-ma-famille|vous|vous-avez|vous-etes|vous-parlez|vous-vous-appelez|voyage|zede|la|le|les|des|quinze|cinquante|sur-la-table|sous-la-table|ma-chambre|au-supermarche|comment-tu-t-appelles|j-aime-le-poulet|je-veux-un-cafe|avoir-j-ai|etre-je-suis|de-neuf-heures-a-midi|combien-de-temps|il-y-a-un-lit-dans-la-chambre|j-ai-douze-ans|je-fais-de-la-musique|je-fais-du-football|je-joue-au-football|je-peux-manger|le-lit-est-dans-la-chambre|quel-jour-est-il|assez-cher|trop-cher|une-maison-blanche".split("|"));
function __recSlug(t) {
  var n = Ep(t);
  var AL = {
    "egyptien-egyptienne": "egyptien",
    "francais-francaise": "francais",
    "anglais-anglaise": "anglais",
    "americain-americaine": "americain",
    "etudiant-etudiante": "etudiant"
  };
  return AL[n] || n;
}
function __hasRec(t) {
  var sl = __recSlug(t);
  return !!sl && PLEO_AUDIO.has(sl);
}
var PLEO_FILE_COUNT = 649;
var PLEO_VOICE = {
  "letter:a": "/audio/letters/a.mp3", "letter:b": "/audio/letters/b.mp3", "letter:c": "/audio/letters/c.mp3", "letter:d": "/audio/letters/d.mp3", "letter:e": "/audio/letters/e.mp3", "letter:f": "/audio/letters/f.mp3", "letter:g": "/audio/letters/g.mp3", "letter:h": "/audio/letters/h.mp3", "letter:i": "/audio/letters/i.mp3", "letter:j": "/audio/letters/j.mp3", "letter:k": "/audio/letters/k.mp3", "letter:l": "/audio/letters/l.mp3", "letter:m": "/audio/letters/m.mp3", "letter:n": "/audio/letters/n.mp3", "letter:o": "/audio/letters/o.mp3", "letter:p": "/audio/letters/p.mp3", "letter:q": "/audio/letters/q.mp3", "letter:r": "/audio/letters/r.mp3", "letter:s": "/audio/letters/s.mp3", "letter:t": "/audio/letters/t.mp3", "letter:u": "/audio/letters/u.mp3", "letter:v": "/audio/letters/v.mp3", "letter:w": "/audio/letters/w.mp3", "letter:x": "/audio/letters/x.mp3", "letter:y": "/audio/letters/y.mp3", "letter:z": "/audio/letters/z.mp3", "nation": "/audio/nation.mp3",
  "beauté": "/audio/beaute.mp3",
  "moment": "/audio/moment.mp3",
  "voyage": "/audio/voyage.mp3",
  "Je m'appelle Yara. Voici ma famille. Mon père s'appelle Hassan et ma mère s'appelle Mona. J'ai un frère et deux sœurs. Mon frère est étudiant. Mes sœurs sont petites. Nous sommes sept à la maison. Ma grand-mère habite avec nous.": "/audio/je-m-appelle-yara-voici-ma-famille-mon-pere-s-appelle-hassan.mp3",
  "Bonjour, je voudrais un rendez-vous, s'il vous plaît. Oui, à dix heures. J'ai mal à la tête depuis deux jours. Je vous écris une ordonnance. Pouvez-vous répéter, s'il vous plaît ? Merci beaucoup.": "/audio/bonjour-je-voudrais-un-rendez-vous-s-il-vous-plait-oui-a-dix.mp3",
  "Nous sommes sept à la maison.": "/audio/nous-sommes-sept-a-la-maison.mp3",
  "Je vous écris une ordonnance.": "/audio/je-vous-ecris-une-ordonnance.mp3","Au revoir": "/audio/au-revoir.mp3", "Au revoir, à bientôt !": "/audio/au-revoir-a-bientot.mp3", "Aujourd'hui, je ne suis pas libre. Je n'ai pas le temps. Mon ami n'aime pas le café, et il ne travaille pas le vendredi. Nous ne sommes pas à la maison. Ce n'est pas grave, on se voit demain.": "/audio/aujourd-hui-je-ne-suis-pas-libre-je-n-ai-pas-le-temps-mon-am.mp3", "Bonjour": "/audio/bonjour.mp3", "Bonjour ! Je m'appelle Marc. Je suis français, et j'habite à Paris. J'aime le café et le pain. Le matin, je vais au travail à pied. Le soir, je rentre à la maison. J'ai un chat. Il s'appelle Minou. Il est petit et gris. Le samedi, je vais au cinéma avec un ami. Voilà ma vie simple à Paris. Et vous ? Vous habitez où ?": "/audio/bonjour-je-m-appelle-marc-je-suis-francais-et-j-habite-a-par.mp3", "Bonjour ! Vous vous appelez comment ? — Je m'appelle Sophie. Et vous ? — Moi, c'est Ahmed. Enchanté ! — Enchantée ! Vous êtes égyptien ? — Oui, je suis du Caire. Vous parlez français ? — Un peu. J'apprends le français. — Très bien ! Bonne chance ! — Merci beaucoup. Au revoir ! — À bientôt !": "/audio/bonjour-vous-vous-appelez-comment-je-m-appelle-sophie-et-vou.mp3", "Bonjour madame, comment allez-vous ?": "/audio/bonjour-madame-comment-allez-vous.mp3", "Bonjour madame. Comment allez-vous ?": "/audio/bonjour-madame-comment-allez-vous.mp3", "Bonjour monsieur.": "/audio/bonjour-monsieur.mp3", "Bonjour, je cherche une chemise. Quelle taille faites-vous ? Je fais du 40. Voilà. Je peux essayer ? Oui, la cabine est là. C'est combien ? Trente euros. C'est un peu cher, mais je la prends.": "/audio/bonjour-je-cherche-une-chemise-quelle-taille-faites-vous-je-.mp3", "Bonjour, je voudrais un rendez-vous, s'il vous plaît. Oui, à dix heures. J'ai mal à la tête depuis deux jours. Vous avez une ordonnance ? Oui, voilà. Pouvez-vous répéter, s'il vous plaît ? Merci beaucoup.": "/audio/bonjour-je-voudrais-un-rendez-vous-s-il-vous-plait-oui-a-dix.mp3", "Bonjour, merci beaucoup.": "/audio/bonjour-merci-beaucoup.mp3", "Bonjour, tu es français ?": "/audio/bonjour-tu-es-francais.mp3", "Bonne journée": "/audio/bonne-journee.mp3", "Bonsoir": "/audio/bonsoir.mp3", "C'est combien ?": "/audio/c-est-combien.mp3", "C'est loin ?": "/audio/c-est-loin.mp3", "C'est près d'ici.": "/audio/c-est-pres-d-ici.mp3", "C'est trop cher.": "/audio/c-est-trop-cher.mp3", "Ce n'est pas grave.": "/audio/ce-n-est-pas-grave.mp3", "Cinq garçons, deux maisons.": "/audio/cinq-garcons-deux-maisons.mp3", "Combien ça coûte ?": "/audio/combien-ca-coute.mp3", "Comment allez-vous ?": "/audio/comment-allez-vous.mp3", "Comment vous vous appelez ?": "/audio/comment-vous-vous-appelez.mp3", "Dans ma rue, il y a une école, une pharmacie et un petit restaurant. Le matin, il y a beaucoup de voitures et de bus. Les enfants vont à l'école à pied. À midi, le restaurant est plein. Le soir, la rue est calme et les magasins sont fermés.": "/audio/dans-ma-rue-il-y-a-une-ecole-une-pharmacie-et-un-petit-resta.mp3", "Dans mon sac, il y a un livre et un cahier. Le livre est rouge, et le cahier est bleu. J'ai aussi une pomme. La pomme est petite. À l'école, j'ouvre le livre et je regarde le tableau. Le tableau est grand.": "/audio/dans-mon-sac-il-y-a-un-livre-et-un-cahier-le-livre-est-rouge.mp3", "Elle est blanche et jolie.": "/audio/elle-est-blanche-et-jolie.mp3", "Elle est française": "/audio/elle-est-francaise.mp3", "Elle est égyptienne.": "/audio/elle-est-egyptienne.mp3", "Elle est étudiante": "/audio/elle-est-etudiante.mp3", "En été, il fait très chaud au Caire. Je bois beaucoup d'eau. En hiver, il fait froid et il pleut. J'aime le printemps parce que le temps est bon. Aujourd'hui, il fait beau et le ciel est bleu. Je vais sortir avec mes amis.": "/audio/en-ete-il-fait-tres-chaud-au-caire-je-bois-beaucoup-d-eau-en.mp3", "Enchanté, au revoir": "/audio/enchante-au-revoir.mp3", "Enchantée": "/audio/enchantee.mp3", "Enchantée, monsieur. Bienvenue !": "/audio/enchantee-monsieur-bienvenue.mp3", "Est-ce que tu es égyptien ?": "/audio/est-ce-que-tu-es-egyptien.mp3", "Est-ce que tu parles français ?": "/audio/est-ce-que-tu-parles-francais.mp3", "Est-ce que vous parlez français ?": "/audio/est-ce-que-vous-parlez-francais.mp3", "Excusez-moi, où est la gare ? Allez tout droit, puis tournez à droite. C'est loin ? Non, c'est près d'ici, cinq minutes à pied. Merci beaucoup. Il y a une pharmacie près de la gare ? Oui, à gauche.": "/audio/excusez-moi-ou-est-la-gare-allez-tout-droit-puis-tournez-a-d.mp3", "Il a huit ans.": "/audio/il-a-huit-ans.mp3", "Il est américain": "/audio/il-est-americain.mp3", "Il est sept heures et demie.": "/audio/il-est-sept-heures-et-demie.mp3", "Il ne travaille pas le vendredi.": "/audio/il-ne-travaille-pas-le-vendredi.mp3", "Il y a deux chaises noires.": "/audio/il-y-a-deux-chaises-noires.mp3", "Il y a douze élèves.": "/audio/il-y-a-douze-eleves.mp3", "Il y a une table dans le salon.": "/audio/il-y-a-une-table-dans-le-salon.mp3", "Ils travaillent à Paris.": "/audio/ils-travaillent-a-paris.mp3", "J'ai deux frères et une sœur.": "/audio/j-ai-deux-freres-et-une-s-ur.mp3", "J'ai dix-huit ans.": "/audio/j-ai-dix-huit-ans.mp3", "J'ai dix-huit ans. Mon frère a douze ans. Ma sœur a sept ans. Nous sommes trois enfants à la maison. Mon numéro de téléphone commence par zéro un. J'habite au numéro quinze, rue de l'école.": "/audio/j-ai-dix-huit-ans-mon-frere-a-douze-ans-ma-s-ur-a-sept-ans-n.mp3", "J'ai mal à la tête.": "/audio/j-ai-mal-a-la-tete.mp3", "J'ai un café et de l'eau.": "/audio/j-ai-un-cafe-et-de-l-eau.mp3", "J'ai un café.": "/audio/j-ai-un-cafe.mp3", "J'ai un rendez-vous à dix heures.": "/audio/j-ai-un-rendez-vous-a-dix-heures.mp3", "J'ai vingt ans.": "/audio/j-ai-vingt-ans.mp3", "J'aime jouer au football.": "/audio/j-aime-jouer-au-football.mp3", "J'aime la musique.": "/audio/j-aime-la-musique.mp3", "J'aime le poulet et le riz.": "/audio/j-aime-le-poulet-et-le-riz.mp3", "J'habite au Caire avec ma famille. Mon père s'appelle Ahmed. Il travaille dans un bureau. Ma mère s'appelle Mona. Elle travaille dans une école. J'ai un frère et une sœur. Mon frère est petit, il a huit ans. Ma sœur est grande, elle a dix-sept ans. Nous sommes cinq à la maison.": "/audio/j-habite-au-caire-avec-ma-famille-mon-pere-s-appelle-ahmed-i.mp3", "J'habite au Caire.": "/audio/j-habite-au-caire.mp3", "J'habite dans un appartement à Paris. Il y a deux chambres, un salon et une cuisine. Ma chambre est petite. Il y a un lit et une table. La cuisine est grande, et il y a un frigo. J'aime ma maison.": "/audio/j-habite-dans-un-appartement-a-paris-il-y-a-deux-chambres-un.mp3", "J'habite dans un appartement.": "/audio/j-habite-dans-un-appartement.mp3", "J'habite dans une petite maison.": "/audio/j-habite-dans-une-petite-maison.mp3", "J'habite dans une petite maison. Elle est blanche et très jolie. Mon frère a une grande chambre, mais ma chambre est petite. Le salon est clair. Il y a une vieille table et deux chaises noires.": "/audio/j-habite-dans-une-petite-maison-elle-est-blanche-et-tres-jol.mp3", "Je bois de l'eau.": "/audio/je-bois-de-l-eau.mp3", "Je fais du vélo.": "/audio/je-fais-du-velo.mp3", "Je m'appelle Hoda et j'habite au Caire.": "/audio/je-m-appelle-hoda-et-j-habite-au-caire.mp3", "Je m'appelle Hoda. J'ai vingt ans. J'habite au Caire avec ma famille. Je parle arabe et un peu français. Le matin, je prends un café. Je ne travaille pas le vendredi. J'aime la musique, et je voudrais apprendre l'anglais aussi.": "/audio/je-m-appelle-hoda-j-ai-vingt-ans-j-habite-au-caire-avec-ma-f.mp3", "Je m'appelle Karim. Je me lève à sept heures. Je prends le petit déjeuner : du pain et du café. Après, je vais à l'école à pied. L'école est près de ma maison. À midi, je mange avec mes amis. Le soir, je rentre à la maison et je regarde la télévision. Je dors à onze heures.": "/audio/je-m-appelle-karim-je-me-leve-a-sept-heures-je-prends-le-pet.mp3", "Je m'appelle Lina. Je suis égyptienne, et j'habite au Caire avec ma famille. Mon père est médecin. Ma mère est professeure. J'ai un frère. Il s'appelle Omar. Il est étudiant. Nous sommes quatre à la maison. J'aime le français. Je suis une élève sérieuse. Mon amie Nadia est française. Elle habite à Lyon, mais elle parle arabe aussi. Le week-end, nous mangeons ensemble.": "/audio/je-m-appelle-lina-je-suis-egyptienne-et-j-habite-au-caire-av.mp3", "Je m'appelle Moaz": "/audio/je-m-appelle-moaz.mp3", "Je m'appelle Omar. J'habite au Caire. Je parle arabe et un peu français. J'aime le café et j'aime la musique. Mon ami s'appelle Luc. Il habite à Paris. Il parle français et anglais. Nous parlons français ensemble. Vous aimez le français ?": "/audio/je-m-appelle-omar-j-habite-au-caire-je-parle-arabe-et-un-peu.mp3", "Je m'appelle Yara. Voici ma famille. Mon père s'appelle Hassan et ma mère s'appelle Mona. J'ai un frère et deux sœurs. Mon frère est étudiant. Mes sœurs sont petites. Nous sommes six à la maison. Ma grand-mère habite avec nous.": "/audio/je-m-appelle-yara-voici-ma-famille-mon-pere-s-appelle-hassan.mp3", "Je me lève à sept heures. Je prends le petit déjeuner à sept heures et demie. Le lundi, je travaille de neuf heures à midi. Je déjeune à une heure. Le soir, je rentre à six heures. Je dors à onze heures.": "/audio/je-me-leve-a-sept-heures-je-prends-le-petit-dejeuner-a-sept-.mp3", "Je me lève.": "/audio/je-me-leve.mp3", "Je n'ai pas le temps.": "/audio/je-n-ai-pas-le-temps.mp3", "Je ne mange pas de viande.": "/audio/je-ne-mange-pas-de-viande.mp3", "Je ne regarde pas beaucoup la télé.": "/audio/je-ne-regarde-pas-beaucoup-la-tele.mp3", "Je ne suis pas libre.": "/audio/je-ne-suis-pas-libre.mp3", "Je ne travaille pas le vendredi.": "/audio/je-ne-travaille-pas-le-vendredi.mp3", "Je parle français.": "/audio/je-parle-francais.mp3", "Je peux essayer ?": "/audio/je-peux-essayer.mp3", "Je rentre à six heures.": "/audio/je-rentre-a-six-heures.mp3", "Je suis du Caire": "/audio/je-suis-du-caire.mp3", "Je suis égyptien": "/audio/je-suis-egyptien.mp3", "Je suis égyptien, je suis du Caire": "/audio/je-suis-egyptien-je-suis-du-caire.mp3", "Je suis égyptien, je suis du Caire.": "/audio/je-suis-egyptien-je-suis-du-caire.mp3", "Je suis étudiant aussi": "/audio/je-suis-etudiant-aussi.mp3", "Je suis étudiant aussi.": "/audio/je-suis-etudiant-aussi.mp3", "Je travaille dans une petite entreprise. Je commence à neuf heures et je finis à cinq heures. Mon bureau est près de la fenêtre. J'ai un ordinateur et un téléphone. J'aime mes collègues. À midi, je mange un sandwich. Le vendredi et le samedi, je ne travaille pas.": "/audio/je-travaille-dans-une-petite-entreprise-je-commence-a-neuf-h.mp3", "Je travaille de neuf heures à midi.": "/audio/je-travaille-de-neuf-heures-a-midi.mp3", "Je voudrais apprendre l'anglais aussi.": "/audio/je-voudrais-apprendre-l-anglais-aussi.mp3", "Je voudrais prendre un rendez-vous.": "/audio/je-voudrais-prendre-un-rendez-vous.mp3", "Je voudrais un café, s'il vous plaît.": "/audio/je-voudrais-un-cafe-s-il-vous-plait.mp3", "L'addition, s'il vous plaît.": "/audio/l-addition-s-il-vous-plait.mp3", "L'école est loin, mais le café est près.": "/audio/l-ecole-est-loin-mais-le-cafe-est-pres.mp3", "L'école est loin.": "/audio/l-ecole-est-loin.mp3", "La cuisine est petite.": "/audio/la-cuisine-est-petite.mp3", "Le livre est sur la table.": "/audio/le-livre-est-sur-la-table.mp3", "Le lundi, je travaille à neuf heures.": "/audio/le-lundi-je-travaille-a-neuf-heures.mp3", "Le matin, je prends du pain, du fromage et un café. Je ne mange pas de viande le matin. À midi, je mange du riz et du poulet. J'aime les fruits. Le soir, je bois de l'eau et je mange une pomme.": "/audio/le-matin-je-prends-du-pain-du-fromage-et-un-cafe-je-ne-mange.mp3", "Le matin, je vais au café avec mon ami Ali. Je prends un café et il prend un thé. Le café est petit mais propre. Le serveur est gentil. Nous parlons du travail et du football. Après une heure, je paie et nous sortons. Le café coûte deux euros.": "/audio/le-matin-je-vais-au-cafe-avec-mon-ami-ali-je-prends-un-cafe-.mp3", "Le menu, s'il vous plaît.": "/audio/le-menu-s-il-vous-plait.mp3", "Le samedi, je vais au marché avec ma mère. Nous achetons du pain, des tomates et des pommes. Ma mère aime les fruits. Le pain coûte un euro. Les tomates coûtent deux euros. Le vendeur est très sympa. Nous rentrons à la maison à midi.": "/audio/le-samedi-je-vais-au-marche-avec-ma-mere-nous-achetons-du-pa.mp3", "Le week-end, j'aime faire du vélo et jouer au football. Je fais de la musique aussi. Je ne regarde pas beaucoup la télé. Mon ami aime la lecture et le dessin. Le soir, nous écoutons de la musique ensemble.": "/audio/le-week-end-j-aime-faire-du-velo-et-jouer-au-football-je-fai.mp3", "Le week-end, je ne travaille pas. Le samedi matin, je fais le ménage et je lave ma voiture. L'après-midi, je vais au cinéma avec un ami. Le soir, nous mangeons dans un restaurant. Le dimanche, je reste à la maison et je regarde un film.": "/audio/le-week-end-je-ne-travaille-pas-le-samedi-matin-je-fais-le-m.mp3", "Les tables sont petites.": "/audio/les-tables-sont-petites.mp3", "Ma chambre est petite.": "/audio/ma-chambre-est-petite.mp3", "Ma maison est petite. Il y a deux chambres, une cuisine et un salon. Dans ma chambre, il y a un lit, une table et une chaise. La cuisine est blanche. J'aime ma maison parce qu'elle est calme. Devant la maison, il y a un petit jardin avec un arbre.": "/audio/ma-maison-est-petite-il-y-a-deux-chambres-une-cuisine-et-un-.mp3", "Merci": "/audio/merci.mp3", "Merci beaucoup": "/audio/merci-beaucoup.mp3", "Merci beaucoup, au revoir, bonne journée !": "/audio/merci-beaucoup-au-revoir-bonne-journee.mp3", "Merci beaucoup. Au revoir, bonne journée !": "/audio/merci-beaucoup-au-revoir-bonne-journee.mp3", "Moi, je suis française, je suis de Lyon.": "/audio/moi-je-suis-francaise-je-suis-de-lyon.mp3", "Moi, je suis française. Je suis de Lyon.": "/audio/moi-je-suis-francaise-je-suis-de-lyon.mp3", "Mon appartement a deux chambres.": "/audio/mon-appartement-a-deux-chambres.mp3", "Mon numéro est zéro six.": "/audio/mon-numero-est-zero-six.mp3", "Mon père est professeur.": "/audio/mon-pere-est-professeur.mp3", "Non, je suis égyptien. Je suis du Caire. Et toi ?": "/audio/non-je-suis-egyptien-je-suis-du-caire-et-toi.mp3", "Nous aimons le café.": "/audio/nous-aimons-le-cafe.mp3", "Nous parlons français.": "/audio/nous-parlons-francais.mp3", "Nous sommes cinq à la maison.": "/audio/nous-sommes-cinq-a-la-maison.mp3", "Oui, je suis étudiante. Et toi ?": "/audio/oui-je-suis-etudiante-et-toi.mp3", "Où est la gare ?": "/audio/ou-est-la-gare.mp3", "Où est-ce que tu habites ?": "/audio/ou-est-ce-que-tu-habites.mp3", "Pourquoi est-ce que tu apprends ?": "/audio/pourquoi-est-ce-que-tu-apprends.mp3", "Pouvez-vous répéter, s'il vous plaît ?": "/audio/pouvez-vous-repeter-s-il-vous-plait.mp3", "Qu'est-ce que tu fais le week-end ?": "/audio/qu-est-ce-que-tu-fais-le-week-end.mp3", "Qu'est-ce que vous voulez ?": "/audio/qu-est-ce-que-vous-voulez.mp3", "Quand est-ce que tu étudies ?": "/audio/quand-est-ce-que-tu-etudies.mp3", "Quel âge as-tu ?": "/audio/quel-age-as-tu.mp3", "Quelle heure est-il ?": "/audio/quelle-heure-est-il.mp3", "Quelle taille faites-vous ?": "/audio/quelle-taille-faites-vous.mp3", "Tournez à droite.": "/audio/tournez-a-droite.mp3", "Très bien, merci. Je m'appelle Moaz.": "/audio/tres-bien-merci-je-m-appelle-moaz.mp3", "Tu es français ?": "/audio/tu-es-francais.mp3", "Tu es égyptien ?": "/audio/tu-es-egyptien.mp3", "Tu es étudiant ?": "/audio/tu-es-etudiant.mp3", "Tu es étudiante ?": "/audio/tu-es-etudiante.mp3", "Tu parles français ?": "/audio/tu-parles-francais.mp3", "Tu veux du pain ?": "/audio/tu-veux-du-pain.mp3", "Un café, s'il vous plaît": "/audio/un-cafe-s-il-vous-plait.mp3", "Un café, s'il vous plaît.": "/audio/un-cafe-s-il-vous-plait.mp3", "Un peu d'eau, s'il vous plaît.": "/audio/un-peu-d-eau-s-il-vous-plait.mp3", "Une": "/audio/une.mp3", "Voici ma famille.": "/audio/voici-ma-famille.mp3", "aimer": "/audio/aimer.mp3", "américain": "/audio/americain.mp3", "américain / américaine": "/audio/americain.mp3", "anglais": "/audio/anglais.mp3", "anglais / anglaise": "/audio/anglais.mp3", "au revoir": "/audio/au-revoir.mp3", "aussi": "/audio/aussi.mp3", "avec": "/audio/avec.mp3", "beaucoup de": "/audio/beaucoup-de.mp3", "blanc": "/audio/blanc.mp3", "blanc / blanche": "/audio/blanc-blanche.mp3", "blanche": "/audio/blanche.mp3", "bleu": "/audio/bleu.mp3", "bonjour": "/audio/bonjour.mp3", "bonjour / bonsoir": "/audio/bonjour-bonsoir.mp3", "bonne journée": "/audio/bonne-journee.mp3", "bonsoir": "/audio/bonsoir.mp3", "c'est tout": "/audio/c-est-tout.mp3", "café": "/audio/cafe.mp3", "calme": "/audio/calme.mp3", "ce n'est pas": "/audio/ce-n-est-pas.mp3", "ce n'est pas grave": "/audio/ce-n-est-pas-grave.mp3", "cher": "/audio/cher.mp3", "cinq": "/audio/cinq.mp3", "combien": "/audio/combien.mp3", "comment": "/audio/comment.mp3", "d'accord": "/audio/d-accord.mp3", "d'où": "/audio/d-ou.mp3", "de l'eau": "/audio/de-l-eau.mp3", "de rien": "/audio/de-rien.mp3", "demain": "/audio/demain.mp3", "depuis": "/audio/depuis.mp3", "des cafés": "/audio/des-cafes.mp3", "deux": "/audio/deux.mp3", "dimanche": "/audio/dimanche.mp3", "dix": "/audio/dix.mp3", "dix-huit": "/audio/dix-huit.mp3", "douze": "/audio/douze.mp3", "du fromage": "/audio/du-fromage.mp3", "du pain": "/audio/du-pain.mp3", "elle est": "/audio/elle-est.mp3", "en Égypte": "/audio/en-egypte.mp3", "enchanté": "/audio/enchante.mp3", "ensemble": "/audio/ensemble.mp3", "essayer": "/audio/essayer.mp3", "est-ce que": "/audio/est-ce-que.mp3", "et demie": "/audio/et-demie.mp3", "faire du vélo": "/audio/faire-du-velo.mp3", "fermé": "/audio/ferme.mp3", "français": "/audio/francais.mp3", "français / française": "/audio/francais.mp3", "garçon": "/audio/garcon.mp3", "gentil": "/audio/gentil.mp3", "grand": "/audio/grand.mp3", "grand / grande": "/audio/grand-grande.mp3", "grande": "/audio/grande.mp3", "habiter": "/audio/habiter.mp3", "huit": "/audio/huit.mp3", "il / elle": "/audio/il-elle.mp3", "il a huit ans": "/audio/il-a-huit-ans.mp3", "il est": "/audio/il-est.mp3", "il est / elle est": "/audio/il-est-elle-est.mp3", "il est sept heures": "/audio/il-est-sept-heures.mp3", "il fait chaud": "/audio/il-fait-chaud.mp3", "il n'aime pas": "/audio/il-n-aime-pas.mp3", "il ne parle pas": "/audio/il-ne-parle-pas.mp3", "il pleut": "/audio/il-pleut.mp3", "il y a": "/audio/il-y-a.mp3", "ils / elles": "/audio/ils-elles.mp3", "ils parlent": "/audio/ils-parlent.mp3", "j'ai": "/audio/j-ai.mp3", "j'ai mal à la tête": "/audio/j-ai-mal-a-la-tete.mp3", "j'ai … ans": "/audio/j-ai-ans.mp3", "j'aime": "/audio/j-aime.mp3", "j'apprends": "/audio/j-apprends.mp3", "j'habite": "/audio/j-habite.mp3", "je": "/audio/je.mp3", "je bois": "/audio/je-bois.mp3", "je cherche": "/audio/je-cherche.mp3", "je commence": "/audio/je-commence.mp3", "je dors": "/audio/je-dors.mp3", "je fais le ménage": "/audio/je-fais-le-menage.mp3", "je finis": "/audio/je-finis.mp3", "je la prends": "/audio/je-la-prends.mp3", "je lave": "/audio/je-lave.mp3", "je lis": "/audio/je-lis.mp3", "je m'appelle": "/audio/je-m-appelle.mp3", "je me lève": "/audio/je-me-leve.mp3", "je n'ai pas": "/audio/je-n-ai-pas.mp3", "je n'ai pas de temps": "/audio/je-n-ai-pas-de-temps.mp3", "je ne parle pas": "/audio/je-ne-parle-pas.mp3", "je ne parle pas français": "/audio/je-ne-parle-pas-francais.mp3", "je ne sais pas": "/audio/je-ne-sais-pas.mp3", "je ne suis pas": "/audio/je-ne-suis-pas.mp3", "je ne suis pas égyptien": "/audio/je-ne-suis-pas-egyptien.mp3", "je paie": "/audio/je-paie.mp3", "je parle": "/audio/je-parle.mp3", "je rentre": "/audio/je-rentre.mp3", "je reste": "/audio/je-reste.mp3", "je suis": "/audio/je-suis.mp3", "je vais sortir": "/audio/je-vais-sortir.mp3", "je voudrais": "/audio/je-voudrais.mp3", "jeudi": "/audio/jeudi.mp3", "joli": "/audio/joli.mp3", "joli / jolie": "/audio/joli-jolie.mp3", "jolie": "/audio/jolie.mp3", "jouer au football": "/audio/jouer-au-football.mp3", "l'addition": "/audio/l-addition.mp3", "l'aide": "/audio/l-aide.mp3", "l'ami": "/audio/l-ami.mp3", "l'appartement": "/audio/l-appartement.mp3", "l'appel": "/audio/l-appel.mp3", "l'après-midi": "/audio/l-apres-midi.mp3", "l'argent": "/audio/l-argent.mp3", "l'eau": "/audio/l-eau.mp3", "l'hôtel": "/audio/l-hotel.mp3", "l'ordonnance": "/audio/l-ordonnance.mp3", "l'école": "/audio/l-ecole.mp3", "la France": "/audio/la-france.mp3", "la banque": "/audio/la-banque.mp3", "la caisse": "/audio/la-caisse.mp3", "la carte": "/audio/la-carte.mp3", "la chaise": "/audio/la-chaise.mp3", "la chambre": "/audio/la-chambre.mp3", "la chemise": "/audio/la-chemise.mp3", "la cuisine": "/audio/la-cuisine.mp3", "la douleur": "/audio/la-douleur.mp3", "la famille": "/audio/la-famille.mp3", "la femme": "/audio/la-femme.mp3", "la fenêtre": "/audio/la-fenetre.mp3", "la fille": "/audio/la-fille.mp3", "la gare": "/audio/la-gare.mp3", "la grand-mère": "/audio/la-grand-mere.mp3", "la lecture": "/audio/la-lecture.mp3", "la maison": "/audio/la-maison.mp3", "la marche": "/audio/la-marche.mp3", "la musique": "/audio/la-musique.mp3", "la mère": "/audio/la-mere.mp3", "la natation": "/audio/la-natation.mp3", "la pharmacie": "/audio/la-pharmacie.mp3", "la photo": "/audio/la-photo.mp3", "la pointure": "/audio/la-pointure.mp3", "la porte": "/audio/la-porte.mp3", "la poste": "/audio/la-poste.mp3", "la rue": "/audio/la-rue.mp3", "la salle de bain": "/audio/la-salle-de-bain.mp3", "la signature": "/audio/la-signature.mp3", "la station": "/audio/la-station.mp3", "la sœur": "/audio/la-s-ur.mp3", "la table": "/audio/la-table.mp3", "la taille": "/audio/la-taille.mp3", "la viande": "/audio/la-viande.mp3", "la ville": "/audio/la-ville.mp3", "le / la / les": "/audio/le-la-les.mp3", "le café": "/audio/le-cafe.mp3", "le ciel": "/audio/le-ciel.mp3", "le dessin": "/audio/le-dessin.mp3", "le film": "/audio/le-film.mp3", "le fils": "/audio/le-fils.mp3", "le football": "/audio/le-football.mp3", "le formulaire": "/audio/le-formulaire.mp3", "le frigo": "/audio/le-frigo.mp3", "le fromage": "/audio/le-fromage.mp3", "le frère": "/audio/le-frere.mp3", "le grand-père": "/audio/le-grand-pere.mp3", "le jeu": "/audio/le-jeu.mp3", "le lait": "/audio/le-lait.mp3", "le lit": "/audio/le-lit.mp3", "le livre": "/audio/le-livre.mp3", "le lundi": "/audio/le-lundi.mp3", "le magasin": "/audio/le-magasin.mp3", "le marché": "/audio/le-marche.mp3", "le mari": "/audio/le-mari.mp3", "le matin": "/audio/le-matin.mp3", "le menu": "/audio/le-menu.mp3", "le message": "/audio/le-message.mp3", "le médecin": "/audio/le-medecin.mp3", "le numéro": "/audio/le-numero.mp3", "le pain": "/audio/le-pain.mp3", "le pantalon": "/audio/le-pantalon.mp3", "le petit déjeuner": "/audio/le-petit-dejeuner.mp3", "le poisson": "/audio/le-poisson.mp3", "le poulet": "/audio/le-poulet.mp3", "le printemps": "/audio/le-printemps.mp3", "le prix": "/audio/le-prix.mp3", "le père": "/audio/le-pere.mp3", "le rendez-vous": "/audio/le-rendez-vous.mp3", "le riz": "/audio/le-riz.mp3", "le salon": "/audio/le-salon.mp3", "le sel": "/audio/le-sel.mp3", "le serveur": "/audio/le-serveur.mp3", "le soir": "/audio/le-soir.mp3", "le sport": "/audio/le-sport.mp3", "le sucre": "/audio/le-sucre.mp3", "le supermarché": "/audio/le-supermarche.mp3", "le tableau": "/audio/le-tableau.mp3", "le travail": "/audio/le-travail.mp3", "le téléphone": "/audio/le-telephone.mp3", "le voyage": "/audio/le-voyage.mp3", "le vélo": "/audio/le-velo.mp3", "le vêtement": "/audio/le-vetement.mp3", "le week-end": "/audio/le-week-end.mp3", "les cafés": "/audio/les-cafes.mp3", "les fruits": "/audio/les-fruits.mp3", "les grands-parents": "/audio/les-grands-parents.mp3", "les livres": "/audio/les-livres.mp3", "les légumes": "/audio/les-legumes.mp3", "les parents": "/audio/les-parents.mp3", "les soldes": "/audio/les-soldes.mp3", "les tables": "/audio/les-tables.mp3", "libre": "/audio/libre.mp3", "loin": "/audio/loin.mp3", "lundi": "/audio/lundi.mp3", "ma famille": "/audio/ma-famille.mp3", "mardi": "/audio/mardi.mp3", "merci": "/audio/merci.mp3", "mercredi": "/audio/mercredi.mp3", "mes collègues": "/audio/mes-collegues.mp3", "midi": "/audio/midi.mp3", "minuit": "/audio/minuit.mp3", "mon ami": "/audio/mon-ami.mp3", "mon père": "/audio/mon-pere.mp3", "n'": "/audio/n.mp3", "ne … pas": "/audio/ne-pas.mp3", "neuf": "/audio/neuf.mp3", "noir": "/audio/noir.mp3", "noir / noire": "/audio/noir-noire.mp3", "noire": "/audio/noire.mp3", "noires": "/audio/noires.mp3", "nous": "/audio/nous.mp3", "nous achetons": "/audio/nous-achetons.mp3", "nous buvons": "/audio/nous-buvons.mp3", "nous mangeons": "/audio/nous-mangeons.mp3", "nous parlons": "/audio/nous-parlons.mp3", "nous sommes": "/audio/nous-sommes.mp3", "onze": "/audio/onze.mp3", "où": "/audio/ou.mp3", "parce que": "/audio/parce-que.mp3", "parler": "/audio/parler.mp3", "petit": "/audio/petit.mp3", "petit / petite": "/audio/petit-petite.mp3", "petite": "/audio/petite.mp3", "plein": "/audio/plein.mp3", "pour boire": "/audio/pour-boire.mp3", "pourquoi": "/audio/pourquoi.mp3", "professeur": "/audio/professeur.mp3", "propre": "/audio/propre.mp3", "près": "/audio/pres.mp3", "près d'ici": "/audio/pres-d-ici.mp3", "près de": "/audio/pres-de.mp3", "qu'est-ce que": "/audio/qu-est-ce-que.mp3", "quand": "/audio/quand.mp3", "quatre": "/audio/quatre.mp3", "qui": "/audio/qui.mp3", "quoi": "/audio/quoi.mp3", "rouge": "/audio/rouge.mp3", "répéter": "/audio/repeter.mp3", "s'il vous plaît": "/audio/s-il-vous-plait.mp3", "salut": "/audio/salut.mp3", "samedi": "/audio/samedi.mp3", "sept": "/audio/sept.mp3", "six": "/audio/six.mp3", "sympa": "/audio/sympa.mp3", "sérieuse": "/audio/serieuse.mp3", "toujours": "/audio/toujours.mp3", "tout": "/audio/tout.mp3", "tout droit": "/audio/tout-droit.mp3", "travailler": "/audio/travailler.mp3", "trois": "/audio/trois.mp3", "tu": "/audio/tu.mp3", "tu as": "/audio/tu-as.mp3", "tu es": "/audio/tu-es.mp3", "tu ne parles pas": "/audio/tu-ne-parles-pas.mp3", "tu parles": "/audio/tu-parles.mp3", "un": "/audio/un.mp3", "un arbre": "/audio/un-arbre.mp3", "un bureau": "/audio/un-bureau.mp3", "un café": "/audio/un-cafe.mp3", "un café chaud": "/audio/un-cafe-chaud.mp3", "un cahier": "/audio/un-cahier.mp3", "un frère": "/audio/un-frere.mp3", "un homme": "/audio/un-homme.mp3", "un livre": "/audio/un-livre.mp3", "un marché": "/audio/un-marche.mp3", "un ordinateur": "/audio/un-ordinateur.mp3", "un peu": "/audio/un-peu.mp3", "un plat": "/audio/un-plat.mp3", "un rendez-vous": "/audio/un-rendez-vous.mp3", "un sac": "/audio/un-sac.mp3", "un sandwich": "/audio/un-sandwich.mp3", "un thé": "/audio/un-the.mp3", "un vendeur": "/audio/un-vendeur.mp3", "un étudiant": "/audio/un-etudiant.mp3", "une": "/audio/une.mp3", "une chambre": "/audio/une-chambre.mp3", "une cuisine": "/audio/une-cuisine.mp3", "une entreprise": "/audio/une-entreprise.mp3", "une femme": "/audio/une-femme.mp3", "une heure": "/audio/une-heure.mp3", "une livre égyptienne": "/audio/une-livre-egyptienne.mp3", "une minute": "/audio/une-minute.mp3", "une pharmacie": "/audio/une-pharmacie.mp3", "une pomme": "/audio/une-pomme.mp3", "une porte": "/audio/une-porte.mp3", "une rue": "/audio/une-rue.mp3", "une salade": "/audio/une-salade.mp3", "une sœur": "/audio/une-s-ur.mp3", "une table": "/audio/une-table.mp3", "une élève": "/audio/une-eleve.mp3", "une étudiante": "/audio/une-etudiante.mp3", "vendredi": "/audio/vendredi.mp3", "vieille": "/audio/vieille.mp3", "vieux": "/audio/vieux.mp3", "vieux / vieille": "/audio/vieux-vieille.mp3", "vingt": "/audio/vingt.mp3", "vous": "/audio/vous.mp3", "vous parlez": "/audio/vous-parlez.mp3", "vous vous appelez": "/audio/vous-vous-appelez.mp3", "À midi, je mange avec ma famille. Nous mangeons du riz, du poulet et de la salade. J'aime beaucoup le poulet. Ma sœur n'aime pas le riz, elle mange du pain. Nous buvons de l'eau. Après le déjeuner, je bois un café et je lis un livre.": "/audio/a-midi-je-mange-avec-ma-famille-nous-mangeons-du-riz-du-poul.mp3", "Ça fait trente livres.": "/audio/ca-fait-trente-livres.mp3", "Ça va bien, merci. Et vous ?": "/audio/ca-va-bien-merci-et-vous.mp3", "à bientôt": "/audio/a-bientot.mp3", "à droite": "/audio/a-droite.mp3", "à gauche": "/audio/a-gauche.mp3", "à pied": "/audio/a-pied.mp3", "écouter": "/audio/ecouter.mp3", "égyptien": "/audio/egyptien.mp3", "égyptien / égyptienne": "/audio/egyptien.mp3", "étudiant / étudiante": "/audio/etudiant.mp3", "étudier": "/audio/etudier.mp3", "— Bonjour, qu'est-ce que vous voulez ? — Je voudrais un café et un sandwich au fromage, s'il vous plaît. — Et pour boire ? — De l'eau, s'il vous plaît. — C'est tout ? — Oui, l'addition s'il vous plaît. — Ça fait trente livres.": "/audio/bonjour-qu-est-ce-que-vous-voulez-je-voudrais-un-cafe-et-un-.mp3", "— Bonjour, tu t'appelles comment ? — Je m'appelle Nour. — Où est-ce que tu habites ? — J'habite à Alexandrie. — Quand est-ce que tu étudies le français ? — Le soir, après le travail. — Pourquoi est-ce que tu apprends le français ? — Parce que je veux travailler en France.": "/audio/bonjour-tu-t-appelles-comment-je-m-appelle-nour-ou-est-ce-qu.mp3"};
function Cp(e) {
  var v = PLEO_VOICE[e];
  if (v) return v;
  var pr = (window.PLEO_PRON || {})[e];
  if (pr && pr.audio) return pr.audio;
  const n = __recSlug(e);
  return n && PLEO_AUDIO.has(n) ? `/audio/${n}.mp3` : "";
}
function arN(n, one, two, few, many) {
  var v = Math.abs(Number(n) || 0);
  if (v === 1) return one;
  if (v === 2) return two;
  if (v >= 3 && v <= 10) return few;
  return many;
}

var __pleoPushT = null;
function pleoPushProgress(st) {
  try {
    if (__pleoPushT) clearTimeout(__pleoPushT);
    __pleoPushT = setTimeout(function () {
      try {
        var raw = st ? JSON.stringify(st) : localStorage.getItem("fr-a1-progress.v1");
        if (!raw) return;
        var p = JSON.parse(raw);
        fetch("/api/progress", { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ done: Array.isArray(p.done) ? p.done : [], cur: p.cur || null, srs: Number(p.srs) || 0, state: p }) }).catch(function () {});
      } catch (e) {}
    }, 1500);
  } catch (e) {}
}
var PLEO_PRICE = function(){ try { var m = document.querySelector('meta[name="pleo-price"]'); var v = Number(m && m.content); if (!(isFinite(v) && v > 0)) v = Number(window.PLEO_PRICE_EGP); return isFinite(v) && v > 0 ? v : 1500; } catch(e){ return 1500; } };
function _p(e, n) {
  const [t, r] = R.useState(() => {
      try {
        const o = localStorage.getItem(e);
        if (!o) return n;
        const parsed = JSON.parse(o);
        if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return n;
        if (!n || typeof n !== "object") return parsed;
        const merged = Object.assign({}, n, parsed);
        Object.keys(n).forEach(function (k) {
          const def = n[k];
          if (Array.isArray(def) && !Array.isArray(merged[k])) merged[k] = def.slice();
          if (def && typeof def === "object" && !Array.isArray(def)) {
            if (!merged[k] || typeof merged[k] !== "object" || Array.isArray(merged[k])) merged[k] = {};
          }
        });
        // تصحيح 20 ديسمبر: ارمي أي نتيجة قديمة طولها مش طول الاختبار الحالي
        if (merged && merged.scores && typeof merged.scores === "object") {
          var __ok = {};
          Object.keys(merged.scores).forEach(function (k) {
            var v = merged.scores[k], m, want = 0;
            if (!v || typeof v !== "object" || !(v.total > 0)) return;
            if ((m = /^tl(\d{1,2})$/.exec(k))) want = 7;
            else if ((m = /^t(\d{1,2})$/.exec(k))) want = 8;
            else return;
            if (want > 0 && (v.total === want || (want === 8 && v.total > 8 && v.total <= 11))) __ok[k] = v;
          });
          merged.scores = __ok;
        }
        return merged;
      } catch {
        return n;
      }
    }),
    [l, i] = R.useState(!1);
  return (
    R.useEffect(() => {
      i(!0);
    }, []),
    [
      t,
      (o) => {
        r(o);
        try {
          localStorage.setItem(e, JSON.stringify(o));
        } catch {}
        try { if (e === "fr-a1-progress.v1") pleoPushProgress(o); } catch {}
      },
      { ready: l }
    ]
  );
}
const ge = {
    title: "الفرنساوي",
    blurb:
      "كورس فرنساوي من الصفر، بيغطي مواضيع مستوى A1 في 19 وحدة. أول درس مجاني، والمستوى الكامل " + PLEO_PRICE() + " جنيه. ابدأ من الوحدة 1.",
    blurbFull:
      "كورس فرنساوي من الصفر، مستوى A1 كامل — وA2 قريب. الشهادات الرسمية للفرنساوي هي DELF و DALF، وإحنا بنغطي مستوى A1 دلوقتي بترتيب المواضيع اللي بيغطيها المستوى ده، من غير محاكاة كاملة للامتحان. اللي بتشتريه دلوقتي هو A1. Parléo مش جهة مانحة — الشهادة بتتاخد من المركز المعتمد. خد بالك: مستوى A1 ومستوى A2 أساسيات، والطلاقة الحقيقية في الكلام بتبدأ من B1 لـ B2، فمتستناش إنك تتكلم بعد A1.",
    total: 19
  },
  jo = [
    {
      code: "A1",
      now: !0,
      line: "مبتدئ: بتفهم وتقول جمل بسيطة عن نفسك ويومك. ده مش طلاقة، ده بداية."
    },
    {
      code: "A2",
      now: !1,
      line: "أساسي: بتتعامل في مواقف يومية قصيرة، لسه بجمل قصيرة."
    },
    {
      code: "B1",
      now: !1,
      line: "متوسط: من هنا بتبدأ تتكلم فعلاً عن حاجات مألوفة وتفهم الفكرة الأساسية."
    },
    {
      code: "B2",
      now: !1,
      line: "متوسط عالي: بتتكلم بطلاقة معقولة وتفهم نص صعب. ده أول مستوى ينفع تقول عليه بتتكلم فرنساوي."
    },
    {
      code: "C1",
      now: !1,
      line: "متقدم: بتستخدم اللغة بمرونة في الشغل والدراسة."
    }
  ],
  Z = [
    {
      n: 1,
      title: "إزاي الفرنساوي بيتنطق",
      goal: "قبل أي كلمة: تعرف الأصوات اللي مش في العربي، وإمتى الحرف الأخير بيتنطق وإمتى لأ.",
      reading: {
        title: "نص قصير: Marc من باريس",
        fr: "Bonjour ! Je m'appelle Marc. Je suis français, et j'habite à Paris. J'aime le café et le pain. Le matin, je vais au travail à pied. Le soir, je rentre à la maison. J'ai un chat. Il s'appelle Minou. Il est petit et gris. Le samedi, je vais au cinéma avec un ami. Voilà ma vie simple à Paris. Et vous ? Vous habitez où ?",
        ar: "أهلًا! اسمي مارك. أنا فرنساوي، وبسكن في باريس. بحب القهوة والعيش. الصبح بروح الشغل على رجلي. بالليل برجع البيت. عندي قط اسمه مينو، صغير ولونه رمادي. يوم السبت بروح السينما مع صاحبي. دي حياتي البسيطة في باريس. وإنت؟ بتسكن فين؟",
        words: [
          { fr: "j'habite", ar: "بسكن (فعل habiter)" },
          { fr: "le pain", ar: "العيش / الخبز" },
          { fr: "à pied", ar: "على رجلي" },
          { fr: "le soir", ar: "بالليل / بعد المغرب" },
          { fr: "je vais", ar: "أروح (فعل aller)" },
          { fr: "je rentre", ar: "أرجع (فعل rentrer)" },
          { fr: "le samedi", ar: "يوم السبت (كل سبت)" },
          { fr: "je suis", ar: "أنا (فعل être)" },
          { fr: "à Paris", ar: "في باريس" },
          { fr: "petit", ar: "صغير" },
          { fr: "avec", ar: "مع" },
          { fr: "vous habitez", ar: "بتسكن / بتسكنوا" }
        ],
        questions: [
          {
            type: "mcq",
            q: "مارك بيسكن فين؟",
            options: ["باريس", "القاهرة"],
            answer: 0,
            why: "النص بيقول j'habite à Paris، يعني بسكن في باريس."
          },
          {
            type: "mcq",
            q: "بيروح الشغل إزاي؟",
            options: ["بالعربية", "على رجله"],
            answer: 1,
            why: "je vais au travail à pied: à pied معناها على رجلي."
          },
          {
            type: "mcq",
            q: "«Il est petit et gris» بتتكلم عن مين؟",
            options: ["مارك", "القط"],
            answer: 1,
            why: "الجملة اللي قبلها بتقول J'ai un chat، فـ il هنا القط."
          },
          {
            type: "input",
            q: "اكتب الكلمة الفرنسية اللي معناها «قط».",
            answers: ["chat"],
            why: "chat = قط، والـ t في آخرها مش بتتنطق."
          }
        ]
      },
      goals: [
        "تطلّع أصوات u و eu و r من غير ما تحوّلها لصوت عربي",
        "تعرف إمتى الحرف الأخير بيتنطق وإمتى بيتسكت",
        "تصلّح أشهر غلطة مصرية في نطق j في bonjour"
      ],
      skills: ["استماع", "نطق"],
      minutes: 10,
      video: {
        length: "9:54",
        points: [
          "مقدمة 45 ثانية: ليه النطق أهم من الكلمات في الأول، وإيه اللي هيتحل في الفيديو.",
          "الحروف اللي مش في العربي (u, eu, r, الأنفية) قدام الكاميرا مع تكرار 3 مرات لكل صوت.",
          "قاعدة آخر الكلمة والحروف اللي بتتنطق، بأمثلة على الشاشة.",
          "غلطات المصريين الشهيرة في نطق on، والـ t الأخيرة الصامتة، وصوت j.",
          "آخر دقيقتين: 5 كلمات يقولها هو ويوقف عشان المشاهد يكرر."
        ]
      },
      homework: {
        tasks: [
          "اكتب 5 كلمات من الدرس بخط إيدك، وجنب كل واحدة معناها.",
          "سجّل نفسك بصوتك وانت بتقرا الأربع جمل اللي في مرحلة الكلمات والجمل (المرحلة 2)، واسمع التسجيل وقارنه بالصوت في التطبيق.",
          "اكتب جملتين فيهم كلمة فيها صوت u وكلمة فيها صوت أنفي."
        ]
      },
      segments: [
        {
          n: 1,
          title: "الأصوات اللي مش في العربي",
          from: "00:00",
          to: "03:30",
          points: [
            "u و eu و r: إزاي تطلعهم من بؤك",
            "تكرار كل صوت 3 مرات قدام الكاميرا"
          ],
          quiz: {
            type: "mcq",
            q: "أنهي صوت محتاج تدوّر شفايفك؟",
            options: ["u", "r", "é"],
            answer: 0,
            why: "u بيتعمل بشفايف مدوّرة زي ما بتصفر.",
            extra:
              "مثال تاني: une (واحدة) فيها نفس الصوت — لاحظ الشفايف مدوّرة في الاتنين."
          }
        },
        {
          n: 2,
          title: "الأصوات الأنفية",
          from: "03:30",
          to: "06:30",
          points: ["on و an و in", "النون مش بتتنطق حرف، الهوا بيطلع من الأنف"],
          quiz: {
            type: "mcq",
            q: "كلمة bonjour فيها أنهي صوت أنفي؟",
            options: ["on", "an", "in"],
            answer: 0,
            why: "bonjour فيها on."
          }
        },
        {
          n: 3,
          title: "آخر الكلمة: بيتنطق ولا لأ",
          from: "06:30",
          to: "09:30",
          points: ["قاعدة الحروف الصامتة", "c و r و f و l بيتنطقوا"],
          quiz: {
            type: "mcq",
            q: "الحرف الأخير في salut بيتنطق؟",
            options: ["لا", "أيوه"],
            answer: 0,
            why: "t مش من الحروف اللي بتتنطق."
          }
        },
        {
          n: 4,
          title: "غلطات المصريين الشهيرة",
          from: "09:30",
          to: "12:30",
          points: ["نطق on من الأنف مش بنون عادية", "الـ t الأخيرة في salut صامتة"],
          quiz: {
            type: "mcq",
            q: "إزاي تنطق bonjour صح؟",
            options: ["بجيم مصرية عادية", "بصوت j الفرنسي، وon من الأنف"],
            answer: 1,
            why: "حرف j في الفرنساوي مش زي الجيم المصرية، وon بيتنطق من الأنف."
          }
        },
        {
          n: 5,
          title: "تكرار مع المشاهد",
          from: "12:30",
          to: "15:00",
          points: ["5 كلمات بيقف بعد كل واحدة", "المشاهد يكرر بصوت عالي"],
          quiz: {
            type: "mcq",
            q: "الكلمة اللي فيها é مقفولة:",
            options: ["café", "père"],
            answer: 0,
            why: "café فيها é مقفولة."
          }
        }
      ],
      blocks: [
        {
          kind: "text",
          title: "قاعدة رقم 1: آخر الكلمة غالبًا صامت",
          lines: [
            "الفرنساوي بيتكتب بحروف أكتر ما بيتنطق. الحرف الأخير في الكلمة غالبًا صامت: salut /sa.ly/ من غير t في الآخر.",
            "وفيه 4 حروف غالبًا بتتنطق في الآخر: c و r و f و l، زي avec /a.vɛk/ وbonjour /bɔ̃.ʒuʁ/ وneuf وhôtel. القاعدة دي ليها استثناءات كتير، وأهمها لأي مبتدئ: أفعال زي parler /paʁ.le/ الـ r في آخرها ما بتتنطقش، وblanc /blɑ̃/ الـ c صامتة. وكمان fils /fis/ وoutil /uti/ الـ l فيهم صامتة.",
            "والـ e في آخر الكلمة صامتة كمان: une /yn/، bonne /bɔn/، française /fʁɑ̃.sɛz/. وخد بالك من une: صوتها /y/ مش «أُ» — شفايفك مدوّرة ومصفّرة واللسان قدام زي tu /ty/، والـ n فيها بتتنطق. وفرّق بينها وبين un /œ̃/: un من الأنف من غير نون كاملة."
          ]
        },
        {
          kind: "cards",
          title: "مشهد الأصوات",
          intro:
            "كل صوت في كارت لوحده. بص على شكل البق والشفايف، دوس على السماعة، وبعدين قولها إنت. الكتابة العربية تقريب للاسترشاد بس — النطق الصح هو اللي بتسمعه من السماعة، والرمز اللي جنبه هو النطق الدقيق.",
          items: [
            {
              label: "u",
              sub: "الصوت /y/: شفايفك مدورة زي ما بتصفر، والصوت بيطلع من قدام الفم. tu /ty/.",
              speak: "tu",
              mouth: "round"
            },
            {
              label: "eu",
              sub: "الصوت /ø/: «إيه» من غير ي، وشفايفك مدوّرة. deux /dø/.",
              speak: "deux",
              mouth: "half"
            },
            {
              label: "r",
              sub: "الصوت /ʁ/: من الزور وبخفّة. مش ر مصرية مشدّدة. merci /mɛʁ.si/.",
              speak: "merci",
              mouth: "throat"
            },
            {
              label: "j",
              sub: "الصوت /ʒ/: صوت مجهور بيطلع من وسط الفم بنفس طريقة s في measure الإنجليزية — شفايفك متقدّمة شوية والزور بيتهزّ. مش زي الجيم المصرية. bonjour /bɔ̃.ʒuʁ/، je /ʒə/.",
              speak: "bonjour",
              mouth: "round"
            },
            {
              label: "on",
              sub: "الصوت الأنفي /ɔ̃/: صوت واحد من الأنف، من غير نون كاملة في الآخر. bonjour /bɔ̃.ʒuʁ/.",
              speak: "bonjour",
              mouth: "nasal"
            },
            {
              label: "an",
              sub: "الصوت الأنفي /ɑ̃/، وهو مختلف عن /ɔ̃/ ومش نفس الصوت. France /fʁɑ̃s/.",
              speak: "la France",
              mouth: "nasal"
            },
            {
              label: "in",
              sub: "الصوت الأنفي /ɛ̃/، مختلف عن الاتنين اللي فوق. cinq /sɛ̃k/.",
              speak: "cinq",
              mouth: "nasal"
            },
            {
              label: "é / è",
              sub: "é صوت مقفول /e/: الفم شبه مقفول واللسان عالي، زي «إيه» من غير مد. è صوت مفتوح /ɛ/: الفم أوسع واللسان أوطى، زي e في pen. الفرق في انفتاح الصوت وجودته، مش في الطول.",
              speak: "café",
              mouth: "open"
            }
          ]
        },
        {
          kind: "words",
          title: "كلمات الدرس (دوس على السماعة واسمعهن)",
          words: [
            { fr: "salut", ar: "أهلاً (بين الأصحاب)"},
            { fr: "bonjour", ar: "صباح الخير (تحية النهار)"},
            { fr: "merci", ar: "شكرًا"},
            { fr: "au revoir", ar: "مع السلامة"},
            { fr: "tu", ar: "إنت"},
            { fr: "tout", ar: "كل حاجة"},
            {
              fr: "une",
              ar: "واحدة (أداة نكرة للمؤنث)"
            },
            { fr: "deux", ar: "اتنين"},
            {
              fr: "cinq",
              ar: "خمسة"
            },
            { fr: "français", ar: "فرنساوي"},
            { fr: "café", ar: "قهوة / كافيه"},
            { fr: "garçon", ar: "ولد"}
          ]
        },
        {
          kind: "dialogue",
          title: "جمل قصيرة قولها بصوت عالي",
          lines: [
            {
              who: "",
              fr: "Bonjour, merci beaucoup.",
              ar: "مرحبًا، شكرًا جزيلًا."
            },
            { who: "", fr: "Un café, s'il vous plaît.", ar: "قهوة، لو سمحت." },
            {
              who: "",
              fr: "Au revoir, à bientôt !",
              ar: "مع السلامة، أشوفك قريب!"
            },
            {
              who: "",
              fr: "Cinq garçons, deux maisons.",
              ar: "خمسة ولاد، بيتين."
            }
          ]
        },
        {
          kind: "tip",
          title: "حرف ç",
          text: "ç بيتنطق /s/ على طول، حتى لو بعده a أو o أو u: français /fʁɑ̃.sɛ/، garçon /ɡaʁ.sɔ̃/. من غيره الـ c كان هيبقى /k/."
        },
        {
          kind: "tip",
          title: "الوصل بين الكلمات",
          text: "الوصل (liaison) مش قاعدة مطلقة. لو كلمة خلصت بحرف صامت (consonne) واللي بعدها بدأت بصوت متحرك (voyelle)، ساعات بيتوصلوا: vous avez بتتنطق /vu.za.ve/. بس فيه وصل إجباري (les amis، vous avez)، ووصل ممنوع (بعد et، وقبل كلمة بتبدأ بـ h مش منطوق زي le héros)، ووصل اختياري. مش هنشتغل عليها دلوقتي، بس متعمّمهاش."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "مرحبًا", fr: "Bonjour" },
            { ar: "شكرًا جزيلًا", fr: "Merci beaucoup" },
            { ar: "قهوة، لو سمحت", fr: "Un café, s'il vous plaît" },
            { ar: "مع السلامة، أشوفك قريب", fr: "Au revoir, à bientôt !" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            {
              fr: "Bonjour",
              ar: "مرحبًا"
            },
            { fr: "Merci", ar: "شكرًا"},
            {
              fr: "Au revoir",
              ar: "مع السلامة"
            },
            { fr: "Une", ar: "واحدة"},
            {
              fr: "Un café, s'il vous plaît",
              ar: "قهوة، لو سمحت"
            }
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          listen: "bonjour",
          q: "اسمع الكلمة. فيها صوت أنفي؟",
          options: ["أيوه، فيها صوت أنفي", "لا، كله أصوات عادية"],
          answer: 0,
          why: "bonjour فيها «on» الأنفية في أول المقطع."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «شكرًا»",
          answers: ["merci"],
          why: "merci آخرها i، والـ i بتتنطق /i/ قصيرة: /mɛʁ.si/. مفيش e في الآخر خالص."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «مع السلامة، أشوفك قريب».",
          tokens: ["revoir", "Au", "à", "bientôt"],
          answer: "Au revoir à bientôt",
          why: "الترتيب: Au revoir، وبعدها à bientôt — تحية الوداع وبعدها «أشوفك قريب»."
        },
        {
          type: "mcq",
          q: "أنهي كلمة فيها صوت u الفرنساوي (زي tu)؟",
          options: ["tout", "tu", "tas", "thé"],
          answer: 1,
          why: "tu فيها الصوت اللي بتدوّر عليه شفايفك. tout فيها «و» عادية."
        },
        {
          type: "mcq",
          q: "في salut الحرف الأخير (t) بيتنطق؟",
          options: ["أيوه، بيتنطق /t/", "لا، صامت", "بيتنطق /s/ زي اللي قبلها", "بيتنطق /d/"],
          answer: 1,
          why: "t مش من الحروف اللي بتتنطق في الآخر، فبتسمع salut /sa.ly/."
        },
        {
          type: "mcq",
          q: "أنهي كلمة فيها صوت أنفي (بيطلع من الأنف)؟",
          options: ["maison", "merci", "café", "salut"],
          answer: 0,
          why: "maison فيها «on» الأنفية. الباقي كله أصوات عادية."
        },
        {
          type: "mcq",
          q: "حرف ç في français بيتنطق إيه؟",
          options: ["ك", "س", "تش", "ز"],
          answer: 1,
          why: "ç دايمًا «س»: فْرَانْسِيه."
        },
        {
          type: "mcq",
          q: "في bonjour الحرف الأخير (r) بيتنطق؟",
          options: ["لا، صامت", "أيوه، لأن r من الحروف اللي بتتنطق في الآخر"],
          answer: 1,
          why: "الحروف c و r و f و l بتتنطق في آخر الكلمة غالبًا. bonjour بتسمع آخرها r خفيفة من الزور."
        },
        {
          type: "input",
          q: "اكتب الكلمة الفرنسية اللي معناها «من فضلك».",
          answers: ["s'il vous plaît"],
          why: "s'il vous plaît = من فضلك."
        },
        {
          type: "match",
          q: "اربط كل كلمة فرنساوي بمعناها العربي.", why: "التحيات الفرنساوية بتتقال في أي وقت من اليوم، وmerci لوحدها كفاية كشكر.",
          pairs: [
            { fr: "bonjour", ar: "صباح الخير (تحية النهار)" },
            { fr: "merci", ar: "شكرًا" },
            { fr: "au revoir", ar: "مع السلامة" },
            { fr: "café", ar: "قهوة" }
          ]
        }
      ]
    },
    {
      n: 2,
      title: "التحيّات والتعريف بنفسك",
      goal: "تسلّم على حد، تسأله اسمه وإزيك، وتعرّف نفسك، وتقفل الكلام صح.",
      reading: {
        title: "نص قصير: أول مرة نتقابل",
        fr: "Bonjour ! Vous vous appelez comment ? — Je m'appelle Sophie. Et vous ? — Moi, c'est Ahmed. Enchanté ! — Enchantée ! Vous êtes égyptien ? — Oui, je suis du Caire. Vous parlez français ? — Un peu. J'apprends le français. — Très bien ! Bonne chance ! — Merci beaucoup. Au revoir ! — À bientôt !",
        ar: "أهلًا! حضرتك اسمك إيه؟ — اسمي صوفي. وحضرتك؟ — أنا أحمد. تشرفنا! — تشرفنا! حضرتك مصري؟ — أيوه، أنا من القاهرة. حضرتك بتتكلم فرنساوي؟ — شوية. أنا بتعلم فرنساوي. — تمام! بالتوفيق! — شكرًا جدًا. مع السلامة! — أشوفك قريب!",
        words: [
          { fr: "un peu", ar: "شوية / حاجة بسيطة" },
          { fr: "j'apprends", ar: "بتعلم (فعل apprendre)" },
          { fr: "à bientôt", ar: "أشوفك قريب" },
          { fr: "vous vous appelez", ar: "حضرتك اسمك (رسمي)" }
        ],
        questions: [
          {
            type: "mcq",
            q: "مين اللي بدأ الكلام؟",
            options: ["صوفي", "أحمد"],
            answer: 1,
            why: "أول سطر: Bonjour ! Vous vous appelez comment ? وبعده صوفي ردت باسمها."
          },
          {
            type: "mcq",
            q: "أحمد بيتكلم فرنساوي أد إيه؟",
            options: ["بطلاقة", "شوية بس"],
            answer: 1,
            why: "رد وقال Un peu، يعني شوية، وبعدها J'apprends le français."
          },
          {
            type: "mcq",
            q: "«Enchanté» بتتقال إمتى؟",
            options: ["أول مرة تقابل حد", "وقت ما تسافر"],
            answer: 0,
            why: "Enchanté معناها تشرفنا، وبتتقال أول لقاء."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «شكرًا جدًا».",
            answers: ["merci beaucoup"],
            why: "merci beaucoup = شكرًا جدًا."
          }
        ]
      },
      goals: [
        "تسلّم في الوقت الصح: bonjour ولا bonsoir",
        "تفرّق بين tu و vous وتعرف إمتى تقول كل واحدة",
        "تعرّف نفسك في 3 جمل وتقفل الكلام زي الفرنساويين"
      ],
      skills: ["استماع", "تحدث", "قراءة"],
      minutes: 14,
      video: {
        length: "14 دقيقة",
        points: [
          "مقدمة: موقف حقيقي (واقف في محل، عايز تسلم وتسأل عن الاسم).",
          "bonjour / bonsoir / salut بالوقت بتاع كل واحدة، مع مشهد لكل حالة.",
          "tu و vous: إمتى تقول إيه، وأمثلة على الشاشة.",
          "التعريف بالنفس: je m'appelle، enchanté، والأسئلة، بحوار كامل بيتكرر مرتين.",
          "آخر دقيقتين: حوار سريع من غير ترجمة، وبعدين الترجمة."
        ]
      },
      homework: {
        tasks: [
          "اكتب حوار صغير 4 سطور بينك وبين حد أول مرة تقابله، بالرسمي.",
          "سجّل الحوار بصوتك مرتين: مرة عادي ومرة بطيء.",
          "اكتب إمتى تقول bonjour وإمتى bonsoir، بثلاث أمثلة من يومك."
        ]
      },
      segments: [
        {
          n: 1,
          title: "إمتى bonjour وإمتى bonsoir",
          from: "00:00",
          to: "04:00",
          points: ["الوقت اللي بتتغير فيه", "bonne nuit قبل النوم بس"],
          quiz: {
            type: "mcq",
            q: "الساعة 8 بالليل تقول؟",
            options: ["bonjour", "bonsoir"],
            answer: 1,
            why: "بعد 6 المغرب bonsoir."
          }
        },
        {
          n: 2,
          title: "tu ولا vous",
          from: "04:00",
          to: "07:30",
          points: ["vous للرسمي وللجمع", "tu للأصحاب"],
          quiz: {
            type: "mcq",
            q: "مع بائع أول مرة:",
            options: ["tu", "vous"],
            answer: 1,
            why: "vous مع اللي أول مرة تقابله."
          }
        },
        {
          n: 3,
          title: "التعريف بالنفس",
          from: "07:30",
          to: "11:00",
          points: ["je m'appelle", "enchanté / enchantée"],
          quiz: {
            type: "mcq",
            q: "«اسمي معاذ»:",
            options: ["Je m'appelle Moaz", "Je suis Moaz"],
            answer: 0,
            why: "je m'appelle = اسمي."
          }
        },
        {
          n: 4,
          title: "السؤال عن الحال",
          from: "11:00",
          to: "13:30",
          points: ["Ça va ? و Comment allez-vous ?", "الرد والرد على الرد"],
          quiz: {
            type: "mcq",
            q: "واحد قالك Ça va ? ترد:",
            options: ["Ça va bien, merci", "Au revoir"],
            answer: 0,
            why: "الرد على السؤال عن الحال."
          }
        },
        {
          n: 5,
          title: "حوار كامل",
          from: "13:30",
          to: "15:00",
          points: ["حوار من غير ترجمة", "وبعده بالترجمة"],
          quiz: {
            type: "mcq",
            q: "آخر حاجة بتقولها وانت ماشي:",
            options: ["bonne journée", "bonjour"],
            answer: 0,
            why: "bonne journée وانت ماشي."
          }
        }
      ],
      warmup: [
        {
          type: "mcq",
          q: "الحرف الأخير في bonjour بيتنطق؟",
          options: ["لا، صامت", "أيوه، r خفيفة من الزور"],
          answer: 1,
          why: "r من الحروف اللي بتتنطق في الآخر غالبًا."
        },
        {
          type: "mcq",
          q: "«au revoir» معناها:",
          options: ["مع السلامة", "مرحبًا", "شكرًا"],
          answer: 0,
          why: "au revoir = مع السلامة."
        },
        {
          type: "input",
          q: "اكتب «قهوة» بالفرنسي",
          answers: ["café"],
          why: "café."
        }
      ],
      blocks: [
        {
          kind: "text",
          title: "إمتى تقول إيه",
          lines: [
            "bonjour من الصبح لحد حوالي 6 المغرب. بعد كده bonsoir. وbonne nuit قبل النوم بس.",
            "salut بين الأصحاب، بمعنى «أهلاً» و«سلام» في نفس الوقت.",
            "أول مرة تقابل حد، أو حد أكبر منك، أو بائع: قول vous مش tu."
          ]
        },
        {
          kind: "cards",
          title: "tu ولا vous؟",
          intro: "اختار باللي بتكلمه، مش باللي بتقوله.",
          items: [
            {
              label: "tu",
              sub: "صاحبك، حد في سنك، العيلة.",
              speak: "tu",
              mouth: "round"
            },
            {
              label: "vous",
              sub: "حد أول مرة تقابله، بائع، حد أكبر منك، وأكتر من شخص.",
              speak: "vous"
            }
          ]
        },
        {
          kind: "words",
          title: "كلمات الدرس",
          words: [
            { fr: "bonjour", ar: "صباح الخير (تحية النهار)"},
            { fr: "bonsoir", ar: "مساء الخير"},
            { fr: "salut", ar: "أهلاً / سلام"},
            { fr: "comment", ar: "إزاي"},
            { fr: "vous", ar: "إنت (رسمي) / إنتو"},
            { fr: "tu", ar: "إنت (لصاحبك)"},
            { fr: "je m'appelle", ar: "اسمي"},
            {
              fr: "enchanté",
              ar: "تشرفت (للراجل) / enchantée للست"
            },
            { fr: "de rien", ar: "العفو"},
            { fr: "s'il vous plaît", ar: "لو سمحت"},
            { fr: "au revoir", ar: "مع السلامة"},
            { fr: "à bientôt", ar: "أشوفك قريب"},
            {
              fr: "bonne journée",
              ar: "نهارك سعيد (وانت ماشي)"
            }
          ]
        },
        {
          kind: "dialogue",
          title: "حوار: أول مرة تقابل حد",
          lines: [
            {
              who: "السيدة",
              fr: "Bonjour monsieur.",
              ar: "صباح الخير يا أستاذ."
            },
            {
              who: "معاذ",
              fr: "Bonjour madame. Comment allez-vous ?",
              ar: "صباح الخير يا مدام. إزيك؟"
            },
            {
              who: "السيدة",
              fr: "Ça va bien, merci. Et vous ?",
              ar: "أنا كويسة، شكرًا. وحضرتك؟"
            },
            {
              who: "معاذ",
              fr: "Très bien, merci. Je m'appelle Moaz.",
              ar: "كويس جدًا، شكرًا. اسمي معاذ."
            },
            {
              who: "السيدة",
              fr: "Enchantée, monsieur. Bienvenue !",
              ar: "تشرفت يا أستاذ. أهلاً بيك!"
            },
            {
              who: "معاذ",
              fr: "Merci beaucoup. Au revoir, bonne journée !",
              ar: "شكرًا جزيلًا. مع السلامة، نهارك سعيد!"
            }
          ]
        },
        {
          kind: "tip",
          title: "سؤالين مش واحد",
          text: "«Comment allez-vous ?» هي الرسمي، و«Ça va ?» بين الأصحاب. لو حد قالك «Ça va ?» رد «Ça va bien, merci» أو «Ça va» ببساطة."
        },
        {
          kind: "tip",
          title: "enchanté ولا enchantée",
          text: "الراجل بيكتب enchanté، والست بتحط e في الآخر: enchantée. الحرف الزيادة مش بيتنطق، بس بيفرّق في الكتابة."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "اسمي معاذ", fr: "Je m'appelle Moaz" },
            { ar: "إزيك؟ (للكبير أو أول مرة تقابله)", fr: "Comment allez-vous ?" },
            { ar: "أنا كويس، شكرًا. وحضرتك؟", fr: "Ça va bien, merci. Et vous ?" },
            { ar: "تشرفت، مع السلامة", fr: "Enchanté, au revoir" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "Bonsoir", ar: "مساء الخير"},
            {
              fr: "Comment vous vous appelez ?",
              ar: "اسمك إيه؟ (رسمي)"
            },
            { fr: "Je m'appelle Moaz", ar: "اسمي معاذ"},
            {
              fr: "Enchantée",
              ar: "تشرفت (للست)"
            },
            {
              fr: "Bonne journée",
              ar: "نهارك سعيد (وانت ماشي)"
            }
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          listen: "bonsoir",
          q: "اسمع الكلمة. تقال إمتى؟",
          options: ["من الصبح", "بعد المغرب"],
          answer: 1,
          why: "bonsoir من بعد المغرب، وقبل النوم بنقول bonne nuit."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «تشرفنا» (لحد أول مرة تقابله)",
          answers: ["enchanté", "enchante"],
          why: "enchanté، وبتتنطق أونْشُونْتِيه."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «اسمك إيه؟» (لصاحبك)",
          tokens: ["tu", "t'appelles", "comment"],
          answer: "comment tu t'appelles",
          why: "السؤال: comment + الفاعل (tu) + الفعل (t'appelles)."
        },
        {
          type: "mcq",
          q: "داخل محل الساعة 8 بالليل. تقول إيه؟",
          options: ["Bonjour", "Bonsoir", "Bonne nuit", "Salut"],
          answer: 1,
          why: "بعد 6 المغرب bonsoir. وbonne nuit قبل النوم بس.",
          extra:
            "مثال تاني: الساعة 9 بالليل تسلم على جارك بـ bonsoir، والساعة 11 قبل ما تنام تقول bonne nuit."
        },
        {
          type: "mcq",
          q: "بتكلم راجل كبير أول مرة. الصح:",
          options: [
            "Comment tu t'appelles ?",
            "Comment vous vous appelez ?",
            "Tu es qui ?",
            "Ton nom ?"
          ],
          answer: 1,
          why: "مع حد أول مرة تقابله بتستخدم vous: Comment vous vous appelez ?",
          extra:
            "مثال تاني: لصاحبك Comment tu t'appelles ? وللمدير Comment vous vous appelez ?"
        },
        {
          type: "match",
          q: "اختار المعنى الصح لكل كلمة.", why: "الرد على merci هو de rien — حرفيًا «من ولا حاجة» يعني العفو.",
          pairs: [
            { fr: "merci", ar: "شكرًا" },
            { fr: "de rien", ar: "العفو" },
            { fr: "à bientôt", ar: "أشوفك قريب" },
            { fr: "s'il vous plaît", ar: "لو سمحت" }
          ]
        },
        {
          type: "order",
          q: "رتّب الكلمات: «اسمي معاذ.»",
          tokens: ["Moaz", "Je", "m'appelle"],
          answer: "Je m'appelle Moaz",
          why: "الترتيب: Je m'appelle + الاسم."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «اسمي معاذ»",
          answers: ["je m'appelle moaz"],
          why: "Je m'appelle Moaz."
        },
        {
          type: "mcq",
          q: "معنى «À bientôt»:",
          options: ["أشوفك قريب", "تصبح على خير", "العفو", "لو سمحت"],
          answer: 0,
          why: "À bientôt = أشوفك قريب."
        },
        {
          type: "mcq",
          q: "واحد قالك «Ça va ?». أحسن رد:",
          options: [
            "Je m'appelle Ali.",
            "Ça va bien, merci.",
            "Au revoir.",
            "Bonjour madame."
          ],
          answer: 1,
          why: "السؤال عن الحال، والرد «Ça va bien, merci» وبعده «Et toi ?» أو «Et vous ?»."
        }
      ]
    },
    {
      n: 3,
      title: "أنا وإنت: فعل être والجنسيات",
      goal: "تقول أنا مين ومنين، وتفرّق بين المذكر والمؤنث في الصفة والجنسية.",
      reading: {
        title: "نص قصير: Lina وعيلتها",
        fr: "Je m'appelle Lina. Je suis égyptienne, et j'habite au Caire avec ma famille. Mon père est médecin. Ma mère est professeure. J'ai un frère. Il s'appelle Omar. Il est étudiant. Nous sommes quatre à la maison. J'aime le français. Je suis une élève sérieuse. Mon amie Nadia est française. Elle habite à Lyon, mais elle parle arabe aussi. Le week-end, nous mangeons ensemble.",
        ar: "اسمي لينا. أنا مصرية، وبسكن في القاهرة مع عيلتي. أبويا دكتور. أمي مدرّسة. عندي أخ اسمه عمر، وهو طالب. إحنا أربعة في البيت. بحب الفرنساوي، وأنا طالبة مجتهدة. صاحبتي نادية فرنساوية، بتسكن في ليون، بس بتتكلم عربي كمان. في الويك إند بناكل مع بعض.",
        words: [
          { fr: "mon père", ar: "أبويا" },
          { fr: "une élève", ar: "طالبة" },
          { fr: "sérieuse", ar: "مجتهدة (مؤنث sérieux)" },
          { fr: "aussi", ar: "كمان / برضه" }
        ],
        questions: [
          {
            type: "mcq",
            q: "أبو لينا بيشتغل إيه؟",
            options: ["دكتور", "مدرّس"],
            answer: 0,
            why: "Mon père est médecin: médecin = دكتور."
          },
          {
            type: "mcq",
            q: "إحنا كام واحد في البيت؟",
            options: ["تلاتة", "أربعة"],
            answer: 1,
            why: "Nous sommes quatre: quatre = أربعة."
          },
          {
            type: "mcq",
            q: "نادية بتتكلم عربي؟",
            options: ["أيوه", "لا"],
            answer: 0,
            why: "النص بيقول elle parle arabe aussi، يعني بتتكلم عربي كمان."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «أنا مصرية» (بنت).",
            answers: ["je suis égyptienne"],
            why: "je suis égyptienne: غالبًا بنضيف e في المؤنث، وفيه استثناءات."
          }
        ]
      },
      goals: [
        "تصرف فعل être مع كل الضمائر من غير تفكير",
        "تحوّل الجنسية من مذكر لمؤنث وتعرف أنهي جنسيات نطقها بيتغير",
        "تقول إنت منين وإنت بتعرّف نفسك في حوار"
      ],
      skills: ["قراءة", "كتابة", "تحدث"],
      minutes: 14,
      video: {
        length: "14 دقيقة",
        points: [
          "مقدمة: «إنت منين؟» كسؤال بيتكرر مع أي حد بيقابله.",
          "فعل être بالضمائر كلها على الشاشة، مع نطق كل شكل.",
          "المذكر والمؤنث في الجنسيات: القاعدة والاستثناءات اللي النطق فيها بيتغير.",
          "حوار كامل: شخصين بيتعرفوا، بيتكرر مرتين بسرعة طبيعية.",
          "آخر دقيقتين: هو بيقول جملته عن نفسه، والمشاهد بيقول جملته."
        ]
      },
      homework: {
        tasks: [
          "اكتب 6 جمل عن نفسك وعن صاحبك بفعل être.",
          "اكتب الجنسية بالشكلين المذكر والمؤنث لأربع جنسيات.",
          "سجّل نفسك وانت بتقول الجمل الستة، وراجع النطق مع الصوت في التطبيق."
        ]
      },
      segments: [
        {
          n: 1,
          title: "فعل être",
          from: "00:00",
          to: "04:30",
          points: ["كل الضمائر مع être", "نطق كل شكل"],
          quiz: {
            type: "mcq",
            q: "Tu ___ étudiant.",
            options: ["es", "est"],
            answer: 0,
            why: "tu بياخد es."
          }
        },
        {
          n: 2,
          title: "المذكر والمؤنث",
          from: "04:30",
          to: "08:00",
          points: ["القاعدة: +e", "الجنسيات اللي نطقها بيتغير"],
          quiz: {
            type: "mcq",
            q: "بنت بتقول:",
            options: ["Je suis égyptien", "Je suis égyptienne"],
            answer: 1,
            why: "غالبًا بنضيف e للصفة في المؤنث، وفيه استثناءات."
          }
        },
        {
          n: 3,
          title: "منين؟",
          from: "08:00",
          to: "11:00",
          points: ["d'où و je suis de", "du Caire"],
          quiz: {
            type: "mcq",
            q: "«أنا من القاهرة»:",
            options: ["Je suis du Caire", "Je suis le Caire"],
            answer: 0,
            why: "du = de + le."
          }
        },
        {
          n: 4,
          title: "حوار تعارف",
          from: "11:00",
          to: "13:30",
          points: ["حوار كامل مرتين", "سرعة طبيعية"],
          quiz: {
            type: "mcq",
            q: "«هي طالبة»:",
            options: ["Elle est étudiante", "Il est étudiante"],
            answer: 0,
            why: "elle + est + étudiante."
          }
        },
        {
          n: 5,
          title: "جملتك عن نفسك",
          from: "13:30",
          to: "15:00",
          points: ["هو بيقول جملته", "والمشاهد بيقول جملته"],
          quiz: {
            type: "mcq",
            q: "«أنا طالب كمان»:",
            options: ["Je suis étudiant aussi", "Je suis étudiant encore"],
            answer: 0,
            why: "aussi بتيجي في الآخر."
          }
        }
      ],
      warmup: [
        {
          type: "mcq",
          q: "داخل محل الساعة 8 بالليل تقول:",
          options: ["Bonsoir", "Bonjour", "Bonne nuit"],
          answer: 0,
          why: "بعد 6 المغرب bonsoir."
        },
        {
          type: "mcq",
          q: "مع حد أول مرة تقابله تقول:",
          options: ["Comment vous vous appelez ?", "Comment tu t'appelles ?"],
          answer: 0,
          why: "vous مع اللي أول مرة تقابله."
        },
        {
          type: "input",
          q: "اكتب «اسمي معاذ»",
          answers: ["je m'appelle Moaz"],
          why: "Je m'appelle Moaz."
        }
      ],
      blocks: [
        {
          kind: "text",
          title: "كل جملة لازم فيها فعل",
          lines: [
            "في الفرنساوي مش بنقول «أنا مصري» من غير فعل. بنقول Je suis égyptien.",
            "être معناه «أكون»، وهو أهم فعل في اللغة، وبيتصرّف مع كل ضمير."
          ]
        },
        {
          kind: "cards",
          title: "être في الحاضر",
          intro:
            "كل ضمير في كارت، ومعاه شكله مع الفعل. دوس على السماعة واسمع الجملة كاملة.",
          items: [
            { label: "je", sub: "suis", speak: "je suis" },
            {
              label: "tu",
              sub: "es",
              speak: "tu es",
              mouth: "round"
            },
            { label: "il", sub: "est", speak: "il est" },
            { label: "elle", sub: "est", speak: "elle est" },
            {
              label: "nous",
              sub: "sommes",
              speak: "nous sommes"
            },
            { label: "vous", sub: "êtes", speak: "vous êtes" },
            {
              label: "ils / elles",
              sub: "sont",
              speak: "ils sont"
            }
          ]
        },
        {
          kind: "text",
          title: "المذكر والمؤنث",
          lines: [
            "الصفة بتتطابق مع اللي بتتكلم عنه: je suis égyptien لو ولد، وje suis égyptienne لو بنت.",
            "القاعدة العامة: بتزوّد e للمؤنث. égyptien ← égyptienne، étudiant ← étudiante، français ← française.",
            "ساعات النطق بيتغيّر: français (فْرَانْسِيه) ← française (فْرَانْسِيز)، وégyptien (إِيجِيبْسْيَان) ← égyptienne (إِيجِيبْسْيِين)."
          ]
        },
        {
          kind: "words",
          title: "كلمات الدرس",
          words: [
            { fr: "je suis", ar: "أنا (أكون)"},
            { fr: "tu es", ar: "إنت (تكون)"},
            { fr: "il est", ar: "هو (يكون)"},
            { fr: "elle est", ar: "هي (تكون)"},
            {
              fr: "égyptien / égyptienne",
              ar: "مصري / مصرية"
            },
            {
              fr: "français / française",
              ar: "فرنساوي / فرنساوية"
            },
            {
              fr: "anglais / anglaise",
              ar: "إنجليزي / إنجليزية"
            },
            {
              fr: "américain / américaine",
              ar: "أمريكاني / أمريكانية"
            },
            {
              fr: "étudiant / étudiante",
              ar: "طالب / طالبة"
            },
            { fr: "professeur", ar: "مدرّس"},
            { fr: "d'où", ar: "منين"},
            { fr: "en Égypte", ar: "في مصر"},
            { fr: "la France", ar: "فرنسا"}
          ]
        },
        {
          kind: "dialogue",
          title: "حوار: إنت منين؟",
          lines: [
            {
              who: "A",
              fr: "Bonjour, tu es français ?",
              ar: "صباح الخير، إنت فرنساوي؟"
            },
            {
              who: "B",
              fr: "Non, je suis égyptien. Je suis du Caire. Et toi ?",
              ar: "لا، أنا مصري. أنا من القاهرة. وإنت؟"
            },
            {
              who: "A",
              fr: "Moi, je suis française. Je suis de Lyon.",
              ar: "أنا فرنساوية. أنا من ليون."
            },
            { who: "B", fr: "Tu es étudiante ?", ar: "إنت طالبة؟" },
            {
              who: "A",
              fr: "Oui, je suis étudiante. Et toi ?",
              ar: "أيوه، أنا طالبة. وإنت؟"
            },
            { who: "B", fr: "Je suis étudiant aussi.", ar: "أنا طالب كمان." }
          ]
        },
        {
          kind: "tip",
          title: "حرف كبير ولا صغير",
          text: "الجنسيات بتتكتب بحرف صغير في الفرنساوي: égyptien مش Égyptien. لكن أسماء البلاد بحرف كبير: l'Égypte وla France."
        },
        {
          kind: "tip",
          title: "من غير «a»",
          text: "«أنا طالب» = Je suis étudiant، من غير أداة زي الإنجليزي. الاسم أو الصفة بتيجي على طول بعد être."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            {
              ar: "أنا مصري، ومن القاهرة",
              fr: "Je suis égyptien, je suis du Caire"
            },
            { ar: "إنت فرنساوي؟", fr: "Tu es français ?" },
            { ar: "هي طالبة", fr: "Elle est étudiante" },
            { ar: "أنا طالب كمان", fr: "Je suis étudiant aussi" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            {
              fr: "Je suis égyptien",
              ar: "أنا مصري"
            },
            {
              fr: "Elle est française",
              ar: "هي فرنساوية"
            },
            {
              fr: "Tu es étudiant ?",
              ar: "إنت طالب؟"
            },
            {
              fr: "Je suis du Caire",
              ar: "أنا من القاهرة"
            },
            {
              fr: "Il est américain",
              ar: "هو أمريكاني"
            }
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          listen: "je suis égyptienne",
          q: "اسمع الجملة. اللي بيتكلم ولد ولا بنت؟",
          options: ["ولد", "بنت"],
          answer: 1,
          why: "égyptienne بالمؤنث (زيادة e)، يعني اللي بيتكلم بنت."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «أنا مصري» (لو انت ولد)",
          answers: ["je suis égyptien"],
          why: "je suis égyptien، والصفة بتاخد شكل المذكر من غير e."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «هي فرنساوية».",
          tokens: ["est", "elle", "française"],
          answer: "elle est française",
          why: "elle + est + française، والصفة المؤنث بتاخد e."
        },
        {
          type: "mcq",
          q: "بنت بتتكلم عن نفسها. الصح:",
          options: [
            "Je suis égyptien.",
            "Je suis égyptienne.",
            "Je suis égyptiennes.",
            "Je est égyptienne."
          ],
          answer: 1,
          why: "المؤنث غالبًا بياخد e: égyptienne. وje بياخد suis مش est.",
          extra: "نفس القاعدة مع français / française و étudiant / étudiante."
        },
        {
          type: "mcq",
          q: "Tu ___ étudiant.",
          options: ["suis", "es", "est", "êtes"],
          answer: 1,
          why: "tu بياخد es: tu es étudiant.",
          extra:
            "مثال تاني: tu es égyptien / tu es français — الشكل واحد مع أي صفة."
        },
        {
          type: "mcq",
          q: "Elle ___ française.",
          options: ["suis", "es", "est", "sont"],
          answer: 2,
          why: "elle بياخد est، زي il."
        },
        {
          type: "match",
          q: "وصّل المذكر بالمؤنث.", why: "المؤنث غالبًا بياخد -e في الآخر: français ← française، وبتنطق الحرف الأخير.",
          pairs: [
            { fr: "français", ar: "française" },
            { fr: "égyptien", ar: "égyptienne" },
            { fr: "anglais", ar: "anglaise" },
            { fr: "américain", ar: "américaine" }
          ]
        },
        {
          type: "order",
          q: "رتّب الكلمات: «أنا طالب.»",
          tokens: ["étudiant", "Je", "suis"],
          answer: "Je suis étudiant",
          why: "الترتيب: الضمير + الفعل + الصفة."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «أنا من القاهرة»",
          answers: ["je suis du caire"],
          why: "Je suis égyptien. (الحرف الكبير في الأول والعلامات مش مهمين هنا)"
        },
        {
          type: "mcq",
          q: "في الفرنساوي الجنسية بتتكتب:",
          options: ["بحرف كبير على طول", "بحرف صغير"],
          answer: 1,
          why: "égyptien وfrançais بحرف صغير. أسماء البلاد بس هي اللي بحرف كبير."
        }
      ]
    },
    {
      n: 4,
      title: "أدوات التعريف: le، la، un، une",
      goal: "تعرف جنس الكلمة من الأداة اللي قبلها، وتستخدم un/une وle/la صح في جملة بسيطة.",
      goals: [
        "تعرف مذكر ومؤنث الكلمة من الأداة اللي قبلها",
        "تستخدم un/une وle/la صح في جملة بسيطة",
        "تعرف إمتى الـ le وla بيتحولوا لـ l' قبل حرف متحرك"
      ],
      skills: ["قراءة", "قواعد"],
      minutes: 12,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«أنا مصري» بالفرنساوي:",
          options: ["Je suis égyptien", "Je es égyptien", "Je est égyptien"],
          answer: 0,
          why: "مع je بنقول suis مش es ولا est."
        },
        {
          type: "mcq",
          q: "«هي فرنساوية» بالفرنساوي:",
          options: ["Elle est française", "Elle est français"],
          answer: 0,
          why: "مع elle الجنسية بتاخد تاء مؤنث: française."
        },
        {
          type: "mcq",
          q: "vous مع فعل être:",
          options: ["vous êtes", "vous est"],
          answer: 0,
          why: "vous êtes، وده الفعل اللي بيستخدم مع إنت/إنتوا بأدب."
        }
      ],
      homework: {
        tasks: [
          "اكتب 6 كلمات من الدرس بأداتها (un/une/le/la) وجنب كل واحدة معناها بالعربي.",
          "بص على أوضتك وسمّي 5 حاجات بالفرنساوي بأداتها: un livre، une table…",
          "اكتب جملتين: واحدة فيها un والثانية فيها le، واقراها بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: في الشنطة",
        fr: "Dans mon sac, il y a un livre et un cahier. Le livre est rouge, et le cahier est bleu. J'ai aussi une pomme. La pomme est petite. À l'école, j'ouvre le livre et je regarde le tableau. Le tableau est grand.",
        ar: "في شنطتي فيه كتاب وكشكول. الكتاب أحمر، والكشكول أزرق. وعندي كمان تفاحة. التفاحة صغيرة. في المدرسة بفتح الكتاب وببص على السبورة. السبورة كبيرة.",
        words: [
          { fr: "un sac", ar: "شنطة" },
          { fr: "un cahier", ar: "كشكول" },
          { fr: "une pomme", ar: "تفاحة" },
          { fr: "le tableau", ar: "السبورة" },
          { fr: "rouge", ar: "أحمر" },
          { fr: "bleu", ar: "أزرق" },
          { fr: "petit / petite", ar: "صغير / صغيرة" },
          { fr: "grand / grande", ar: "كبير / كبيرة" }
        ],
        questions: [
          {
            type: "mcq",
            q: "فيه إيه في الشنطة؟",
            options: ["كتاب وكشكول", "كتاب وترابيزة", "تفاحة وترابيزة"],
            answer: 0,
            why: "النص بيقول: il y a un livre et un cahier."
          },
          {
            type: "mcq",
            q: "لون الكتاب إيه؟",
            options: ["أحمر", "أزرق", "أخضر"],
            answer: 0,
            why: "Le livre est rouge: rouge معناها أحمر."
          },
          {
            type: "mcq",
            q: "التفاحة كبيرة ولا صغيرة؟",
            options: ["صغيرة", "كبيرة"],
            answer: 0,
            why: "La pomme est petite: petite معناها صغيرة."
          },
          {
            type: "input",
            q: "اكتب الكلمة الفرنسية اللي معناها «السبورة» (بالأداة).",
            answers: ["le tableau"],
            why: "le tableau = السبورة، وtableau مذكر فبياخد le."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "قبل ما تبدأ",
          lines: [
            "في الفرنساوي كل اسم له جنس: مذكر أو مؤنث. الجنس مش زي العربي بالظبط، فمينفعش تخمّن من المعنى.",
            "الحل إنك تتعلم الكلمة مع أداتها من أول مرة: un livre، une table. الأداة هي اللي بتقولك الجنس."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة بأداتها",
          words: [
            { fr: "un livre", ar: "كتاب (واحد)"},
            { fr: "une table", ar: "ترابيزة (واحدة)"},
            { fr: "un café", ar: "قهوة / كافيه"},
            { fr: "une porte", ar: "باب"},
            { fr: "un homme", ar: "راجل"},
            { fr: "une femme", ar: "ست"},
            { fr: "le livre", ar: "الكتاب (المعروف)"},
            { fr: "la table", ar: "الترابيزة (المعروفة)"},
            { fr: "l'ami", ar: "الصاحب"},
            { fr: "l'école", ar: "المدرسة"},
            { fr: "les livres", ar: "الكتب"},
            { fr: "des cafés", ar: "كافيهات"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل",
          lines: [
            { fr: "Le livre est sur la table.", ar: "الكتاب على الترابيزة." },
            { fr: "J'ai un café et de l'eau.", ar: "عندي قهوة وماية." },
            { fr: "L'école est loin, mais le café est près.", ar: "المدرسة بعيدة، بس الكافيه قريب." },
            { fr: "Les tables sont petites.", ar: "الترابيزات صغيرة." }
          ]
        },
        {
          kind: "tip",
          title: "un ولا le؟",
          text: "un/une معناها «واحد من حاجة» لسه مش معروفة للسامع. le/la معناها الحاجة المعروفة اللي إحنا الاتنين عارفينها. «J'ai un livre» = عندي كتاب. «Le livre est sur la table» = الكتاب اللي عارفه على الترابيزة."
        },
        {
          kind: "tip",
          title: "l' قبل حرف متحرك",
          text: "لو الكلمة تبدأ بحرف متحرك (a, e, i, o, u) أو h صامتة، الـ le وla بيتحولوا لـ l': l'ami، l'école، l'homme. لكن في كلمات h بتتنطق (مش صامتة) ودي بتاخد le عادي، زي le héros — هنشوفها لوحدها."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "الكتاب على الترابيزة", fr: "Le livre est sur la table." },
            { ar: "عندي قهوة", fr: "J'ai un café." },
            { ar: "المدرسة بعيدة", fr: "L'école est loin." },
            { ar: "الترابيزات صغيرة", fr: "Les tables sont petites." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "un livre", ar: "كتاب"},
            { fr: "une table", ar: "ترابيزة"},
            { fr: "le café", ar: "القهوة"},
            { fr: "l'école", ar: "المدرسة"},
            { fr: "les tables", ar: "الترابيزات"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "أنهي أداة تنفع قبل كلمة مؤنثة؟",
          options: ["un", "une"],
          answer: 1,
          why: "une للمؤنث، زي une table و une porte."
        },
        {
          type: "mcq",
          q: "اختر الصح: ___ livre (كتاب)",
          options: ["une", "un"],
          answer: 1,
          why: "livre مذكر، فبياخد un. والكلمة المعروفة بتبقى le livre."
        },
        {
          type: "mcq",
          q: "اختر الصح: ___ table (ترابيزة)",
          options: ["le", "la"],
          answer: 1,
          why: "table مؤنث، فبتاخد la. والمعروفة la table."
        },
        {
          type: "input",
          q: "اكتب الأداة المعرّفة (الـ) قبل école (مدرسة).",
          answers: ["l'", "l"],
          why: "école تبدأ بحرف متحرك، فـ le/la بيتحولوا لـ l': l'école."
        },
        {
          type: "mcq",
          q: "إيه معنى l'ami؟",
          options: ["الصاحب", "الكتاب"],
          answer: 0,
          why: "ami = صاحب، والـ l' أداة تعريف قبل حرف متحرك."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «الكتاب على الترابيزة».",
          tokens: ["sur", "Le", "table", "livre", "la", "est"],
          answer: "Le livre est sur la table",
          why: "الفاعل (Le livre) + الفعل (est) + المكان (sur la table)."
        },
        {
          type: "mcq",
          q: "les معناها إيه؟",
          options: ["واحد بس", "أكتر من واحد (جمع)"],
          answer: 1,
          why: "les أداة تعريف للجمع: les livres = الكتب."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الكتب».",
          answers: ["les livres"],
          why: "livre + s للجمع، والأداة بتبقى les."
        },
        {
          type: "mcq",
          q: "في «J'ai un café»، كلمة un هنا معناها إيه؟",
          options: ["قهوة واحدة لسه مش معروفة للسامع", "القهوة المعروفة"],
          answer: 0,
          why: "un/une للواحد غير المعروف، ولو قصدت المعروفة تقول le café."
        },
        {
          type: "match",
          q: "وصّل الكلمة بالمعنى اللي يناسبها.", why: "un للمذكر وune للمؤنث وles للجمع، وl' قبل حرف متحرك زي l'école.",
          pairs: [
            { fr: "un livre", ar: "كتاب" },
            { fr: "une table", ar: "ترابيزة" },
            { fr: "l'école", ar: "المدرسة" },
            { fr: "les cafés", ar: "الكافيهات" }
          ]
        }
      ]
    },
    {
      n: 5,
      title: "أفعال -er: parler، aimer، habiter",
      goal: "تصرّف فعل من المجموعة الأولى مع كل الضمائر، وتحكي عن نفسك بجملة فيها فعل.",
      goals: [
        "تعرف إن أفعال -er هي أكبر مجموعة في الفرنساوي وإزاي بتتصرف",
        "تصرّف parler وaimer وhabiter مع الضمائر الستة",
        "تعرف إن je وtu وil وils بيتنطقوا نفس النطق في أفعال -er اللي أولها حرف ساكن زي parler"
      ],
      skills: ["قواعد", "كلام"],
      minutes: 14,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "اختر الأداة الصح: ___ table (ترابيزة).",
          options: ["la", "le"],
          answer: 0,
          why: "table مؤنث، فبتاخد la."
        },
        {
          type: "mcq",
          q: "قبل école بنقول:",
          options: ["l'école", "la école"],
          answer: 0,
          why: "école تبدأ بحرف متحرك، فـ la بتبقى l'."
        },
        {
          type: "mcq",
          q: "جمع livre (كتاب) بالأداة:",
          options: ["les livres", "des livre"],
          answer: 0,
          why: "les livres = الكتب، والـ s بتتضاف للجمع."
        }
      ],
      homework: {
        tasks: [
          "اكتب 6 جمل عن نفسك بفعل من الدرس: j'habite…، j'aime…، je parle…",
          "صرّف parler وaimer مع الضمائر الستة (je, tu, il/elle, nous, vous, ils/elles) على ورقة.",
          "سجّل نفسك وانت بتقرا الجمل الست بصوت عالي، واسمع التسجيل وقارن بالنطق اللي في الدرس."
        ]
      },
      reading: {
        title: "نص قصير: عمر وصاحبه",
        fr: "Je m'appelle Omar. J'habite au Caire. Je parle arabe et un peu français. J'aime le café et j'aime la musique. Mon ami s'appelle Luc. Il habite à Paris. Il parle français et anglais. Nous parlons français ensemble. Vous aimez le français ?",
        ar: "اسمي عمر. ساكن في القاهرة. بتكلم عربي وفرنساوي شوية. بحب القهوة وبحب الموسيقى. صاحبي اسمه لوك. ساكن في باريس. بيتكلم فرنساوي وإنجليزي. إحنا بنتكلم فرنساوي مع بعض. إنتوا بتحبوا الفرنساوي؟",
        words: [
          { fr: "j'habite", ar: "ساكن" },
          { fr: "je parle", ar: "بتكلم" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "ensemble", ar: "مع بعض" },
          { fr: "un peu", ar: "شوية" },
          { fr: "mon ami", ar: "صاحبي" }
        ],
        questions: [
          {
            type: "mcq",
            q: "عمر ساكن فين؟",
            options: ["القاهرة", "باريس", "الإسكندرية"],
            answer: 0,
            why: "النص بيقول: J'habite au Caire، وCaire هي القاهرة."
          },
          {
            type: "mcq",
            q: "لوك بيتكلم أنهي لغتين؟",
            options: ["فرنساوي وإنجليزي", "عربي وفرنساوي", "إنجليزي وألماني"],
            answer: 0,
            why: "Il parle français et anglais: français فرنساوي وanglais إنجليزي."
          },
          {
            type: "mcq",
            q: "«Nous parlons français ensemble» معناها إيه؟",
            options: ["إحنا بنتكلم فرنساوي مع بعض", "إنتوا بتتكلموا فرنساوي", "هو بيتكلم فرنساوي"],
            answer: 0,
            why: "nous = إحنا، parlons = بنتكلم، ensemble = مع بعض."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «إحنا بنتكلم» (parler).",
            answers: ["nous parlons"],
            why: "nous + parlons = إحنا بنتكلم. النهاية -ons للـ nous."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "أكبر مجموعة أفعال",
          lines: [
            "أفعال المجموعة الأولى هي أكبر عيلة أفعال في الفرنساوي، ومصدرها بيخلص بـ -er: parler (يتكلم)، aimer (يحب)، habiter (يسكن)، travailler (يشتغل).",
            "الحلو إنهم كلهم بيتصرفوا بنفس الطريقة، فلو عرفت واحد عرفت الباقي."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة من الدرس",
          words: [
            { fr: "parler", ar: "يتكلم"},
            { fr: "aimer", ar: "يحب"},
            { fr: "habiter", ar: "يسكن"},
            { fr: "travailler", ar: "يشتغل"},
            { fr: "étudier", ar: "يدرس"},
            { fr: "j'aime", ar: "أنا بحب"},
            { fr: "je parle", ar: "أنا بتكلم"},
            { fr: "tu parles", ar: "إنت بتتكلم"},
            { fr: "nous parlons", ar: "إحنا بنتكلم"},
            { fr: "vous parlez", ar: "إنتوا بتتكلموا"},
            { fr: "ils parlent", ar: "هم بيتكلموا"},
            { fr: "j'habite", ar: "أنا بسكن"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل",
          lines: [
            { fr: "J'habite au Caire.", ar: "ساكن في القاهرة." },
            { fr: "Tu parles français ?", ar: "إنت بتتكلم فرنساوي؟" },
            { fr: "Nous aimons le café.", ar: "إحنا بنحب القهوة." },
            { fr: "Ils travaillent à Paris.", ar: "هم بيشتغلوا في باريس." }
          ]
        },
        {
          kind: "tip",
          title: "إزاي تصرّف فعل -er",
          text: "شيل -er من المصدر وحط النهاية: je + e، tu + es، il/elle + e، nous + ons، vous + ez، ils/elles + ent. مثال parler: je parle، tu parles، il parle، nous parlons، vous parlez، ils parlent."
        },
        {
          kind: "tip",
          title: "4 ضمائر بنفس النطق",
          text: "je parle وtu parles وil parle وils parlent كلهم بيتنطقوا /paʁl/ — الـ e وes وent في الآخر صامتين. الفرق بيبان في nous (parlons /paʁ.lɔ̃/) وvous (parlez /paʁ.le/)."
        },
        {
          kind: "tip",
          title: "vous = إنتوا وكمان حضرتك",
          text: "vous parlez معناها «إنتوا بتتكلموا» لما تكون بتخاطب أكتر من واحد، وكمان «حضرتك بتتكلم» لما تخاطب شخص واحد رسمي أو أكبر منك. عشان كده في المقابلات والشغل بنستخدم vous حتى لو بنكلم واحد."
        },
        {
          kind: "tip",
          title: "مثال على étudier",
          text: "étudier = يدرس. J'étudie le français = بدرس الفرنساوي. وJe suis étudiant = أنا طالب — نفس الجذر، بس étudiant اسم وétudier فعل."
        },
        {
          kind: "tip",
          title: "je بتبقى j' قبل حرف متحرك",
          text: "زي قاعدة l' اللي خدناها: je + aime = j'aime، وje + habite = j'habite. الـ h هنا صامتة، فالكلمتين بيتلزقوا."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "ساكن في القاهرة", fr: "J'habite au Caire." },
            { ar: "بحب الموسيقى", fr: "J'aime la musique." },
            { ar: "إحنا بنتكلم فرنساوي", fr: "Nous parlons français." },
            { ar: "هم بيشتغلوا في باريس", fr: "Ils travaillent à Paris." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "je parle", ar: "أنا بتكلم"},
            { fr: "tu parles", ar: "إنت بتتكلم"},
            { fr: "nous parlons", ar: "إحنا بنتكلم"},
            { fr: "vous parlez", ar: "إنتوا بتتكلموا"},
            { fr: "ils parlent", ar: "هم بيتكلموا"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "parler مع je بيبقى:",
          options: ["je parle", "je parles", "je parlons"],
          answer: 0,
          why: "je بياخد النهاية -e: je parle."
        },
        {
          type: "mcq",
          q: "«إحنا بنتكلم» بالفرنساوي:",
          options: ["nous parlons", "nous parlez", "nous parlent"],
          answer: 0,
          why: "nous بياخد -ons: nous parlons."
        },
        {
          type: "mcq",
          q: "نهاية الفعل مع vous في أفعال -er:",
          options: ["-ez", "-ons", "-ent"],
          answer: 0,
          why: "vous + -ez: vous parlez، vous aimez."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «إنت بتحب» (aimer).",
          answers: ["tu aimes"],
          why: "tu + aimes = إنت بتحب."
        },
        {
          type: "mcq",
          q: "حرف -ent في آخر ils parlent بيتنطق؟",
          options: ["لا، صامت", "آه، «إنت»"],
          answer: 0,
          why: "ils parlent بتتنطق /il paʁl/ — الـ ent صامتة."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «إحنا بنشتغل في القاهرة».",
          tokens: ["travaillons", "Nous", "Caire", "au"],
          answer: "Nous travaillons au Caire",
          why: "الضمير + الفعل + المكان: Nous travaillons au Caire."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «أنا ساكن في باريس».",
          answers: ["j'habite à paris", "j'habite a paris"],
          why: "j'habite à Paris — وje بتبقى j' قبل الـ h الصامتة."
        },
        {
          type: "mcq",
          q: "أنهي فعل من دول مش من المجموعة الأولى؟",
          options: ["être", "parler", "aimer"],
          answer: 0,
          why: "être فعل شاذ، مش بيخلص بـ -er ومش بيتصرف زيهم."
        },
        {
          type: "match",
          q: "وصّل كل فعل بمعناه.", why: "أفعال المجموعة الأولى كلها بتنتهي بـ-er، ودي أكبر مجموعة أفعال في الفرنساوي.",
          pairs: [
            { fr: "parler", ar: "يتكلم" },
            { fr: "aimer", ar: "يحب" },
            { fr: "habiter", ar: "يسكن" },
            { fr: "travailler", ar: "يشتغل" }
          ]
        },
        {
          type: "mcq",
          q: "je + aime =",
          options: ["j'aime", "je aime"],
          answer: 0,
          why: "je بتبقى j' قبل حرف متحرك: j'aime."
        }
      ]
    },
    {
      n: 6,
      title: "الأرقام والعمر: من 1 لـ 20",
      goal: "تعدّ من 1 لـ 20، وتقول سنك ورقمك بالفرنساوي من غير ما تحتاج ترجمة.",
      goals: [
        "تعدّ من 1 لـ 12 من غير ما تفكر",
        "تعرف 13 لـ 20 وإزاي الأرقام الكبيرة بتتركب",
        "تقول سنك بالفعل الصح وتفهم السن اللي بيتقالك"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 12,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "tu + parler =",
          options: ["tu parles", "tu parle"],
          answer: 0,
          why: "tu بياخد -es: tu parles."
        },
        {
          type: "mcq",
          q: "«إحنا بنتكلم» بالفرنساوي:",
          options: ["nous parlons", "nous parlez"],
          answer: 0,
          why: "nous بياخد -ons: nous parlons."
        },
        {
          type: "mcq",
          q: "j'aime معناها:",
          options: ["أنا بحب", "أنا بسكن"],
          answer: 0,
          why: "aimer = يحب، فـ j'aime = أنا بحب. وj'habite = أنا بسكن."
        }
      ],
      homework: {
        tasks: [
          "عدّ من 1 لـ 20 بصوت عالي 3 مرات من غير ما تبص في الدرس.",
          "اكتب سنك بالفرنساوي، وسن 3 من أصحابك أو من أهلك.",
          "اكتب 5 أرقام من اللي بيتقالوا في حياتك اليومية (رقم الأتوبيس، رقم الشقة، رقم التليفون) بالفرنساوي."
        ]
      },
      reading: {
        title: "نص قصير: عيلتي وأرقامي",
        fr: "J'ai dix-huit ans. Mon frère a douze ans. Ma sœur a sept ans. Nous sommes trois enfants à la maison. Mon numéro de téléphone commence par zéro un. J'habite au numéro quinze, rue de l'école.",
        ar: "عندي 18 سنة. أخويا عنده 12 سنة. أختي عندها 7 سنين. إحنا تلاتة ولاد في البيت. رقم تليفوني بيبدأ بـ 01. ساكن في رقم 15، شارع المدرسة.",
        words: [
          { fr: "j'ai … ans", ar: "عندي … سنة" },
          { fr: "un frère", ar: "أخ" },
          { fr: "une sœur", ar: "أخت" },
          { fr: "le numéro", ar: "الرقم" },
          { fr: "dix-huit", ar: "18" },
          { fr: "douze", ar: "12" }
        ],
        questions: [
          {
            type: "mcq",
            q: "الراوي عنده كام سنة؟",
            options: ["18", "12", "7"],
            answer: 0,
            why: "J'ai dix-huit ans: dix-huit = 18."
          },
          {
            type: "mcq",
            q: "أخوه عنده كام سنة؟",
            options: ["12", "18", "15"],
            answer: 0,
            why: "Mon frère a douze ans: douze = 12."
          },
          {
            type: "mcq",
            q: "رقم التليفون بيبدأ بإيه؟",
            options: ["zéro un", "un zéro", "deux"],
            answer: 0,
            why: "commence par zéro un = بيبدأ بـ 01."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «عندي 15 سنة».",
            answers: ["j'ai quinze ans", "jai quinze ans"],
            why: "J'ai quinze ans — السن بالفعل avoir."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "ليه الأرقام الأول؟",
          lines: [
            "الأرقام هي أول حاجة بتفتحلك الباب في الحياة اليومية: السعر، السن، الميعاد، رقم التليفون، رقم الشقة.",
            "من 1 لـ 16 كل رقم له كلمة لوحده، وبعد كده الأرقام بتبدأ تتركب من اللي اتعلمته."
          ]
        },
        {
          kind: "words",
          title: "12 رقم من 1 لـ 12",
          words: [
            { fr: "un", ar: "1"},
            { fr: "deux", ar: "2"},
            { fr: "trois", ar: "3"},
            { fr: "quatre", ar: "4"},
            { fr: "cinq", ar: "5"},
            { fr: "six", ar: "6"},
            { fr: "sept", ar: "7"},
            { fr: "huit", ar: "8"},
            { fr: "neuf", ar: "9"},
            { fr: "dix", ar: "10"},
            { fr: "onze", ar: "11"},
            { fr: "douze", ar: "12"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل",
          lines: [
            { fr: "J'ai vingt ans.", ar: "عندي 20 سنة." },
            { fr: "Quel âge as-tu ?", ar: "عندك كام سنة؟" },
            { fr: "Il y a douze élèves.", ar: "فيه 12 تلميذ." },
            { fr: "Mon numéro est zéro six.", ar: "رقمي 06." }
          ]
        },
        {
          kind: "tip",
          title: "من 13 لـ 16 أسماء لوحدها",
          text: "treize 13، quatorze 14، quinze 15، seize 16. دي مش dix + رقم، دي كلمات كاملة لازم تحفظها زي ما هي."
        },
        {
          kind: "tip",
          title: "من 17 لـ 20 بتركيب",
          text: "dix-sept 17 (10 + 7)، dix-huit 18 (10 + 8)، dix-neuf 19 (10 + 9)، وvingt 20. لاحظ الشرطة بين الجزئين. dix نفسها ملهاش /t/ خالص: dix-sept /dissɛt/ والـ x بتتنطق /s/، dix-huit /dizɥit/ والـ x بتتحول /z/ قدام حرف صائت، dix-neuf /diznœf/."
        },
        {
          kind: "tip",
          title: "إزاي تقول سنك",
          text: "السن في الفرنساوي بالفعل avoir مش être: J'ai dix-huit ans. لو قلت Je suis dix-huit ده غلط شائع بين المصريين. وans بتتنطق /ɑ̃/ والـ s صامتة."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "عندي 18 سنة", fr: "J'ai dix-huit ans." },
            { ar: "عندك كام سنة؟", fr: "Quel âge as-tu ?" },
            { ar: "فيه 12 تلميذ", fr: "Il y a douze élèves." },
            { ar: "رقمي 06", fr: "Mon numéro est zéro six." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "deux", ar: "2"},
            { fr: "six", ar: "6"},
            { fr: "neuf", ar: "9"},
            { fr: "vingt", ar: "20"},
            { fr: "dix-huit", ar: "18"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "7 بالفرنساوي:",
          options: ["sept", "six", "huit"],
          answer: 0,
          why: "sept = 7."
        },
        {
          type: "mcq",
          q: "dix-huit معناها:",
          options: ["18", "8", "10"],
          answer: 0,
          why: "dix (10) + huit (8) = 18."
        },
        {
          type: "mcq",
          q: "20 بالفرنساوي:",
          options: ["vingt", "douze", "seize"],
          answer: 0,
          why: "vingt = 20."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي الرقم 15.",
          answers: ["quinze"],
          why: "quinze = 15، ودي من الأرقام اللي ليها كلمة لوحدها."
        },
        {
          type: "mcq",
          q: "quatorze معناها:",
          options: ["14", "4", "40"],
          answer: 0,
          why: "quatorze = 14، أما quatre = 4."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «عندي 12 سنة».",
          tokens: ["ans", "J'ai", "douze"],
          answer: "J'ai douze ans",
          why: "J'ai + الرقم + ans: J'ai douze ans."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «عندي 7 سنين».",
          answers: ["j'ai sept ans", "jai sept ans"],
          why: "J'ai sept ans — السن بالفعل avoir."
        },
        {
          type: "mcq",
          q: "16 بالفرنساوي:",
          options: ["seize", "six", "soixante"],
          answer: 0,
          why: "seize = 16، وsix = 6."
        },
        {
          type: "match",
          q: "وصّل كل رقم بمعناه.", why: "النطق مش زي الكتابة: trois بتتنطق «تروا»، وonze فيها صوت z.",
          pairs: [
            { fr: "trois", ar: "3" },
            { fr: "cinq", ar: "5" },
            { fr: "neuf", ar: "9" },
            { fr: "onze", ar: "11" }
          ]
        },
        {
          type: "mcq",
          q: "فين الغلط في «Je suis dix-huit ans»؟",
          options: ["لازم J'ai dix-huit ans", "مفيش غلط"],
          answer: 0,
          why: "السن بيتقال بـ avoir: J'ai dix-huit ans."
        }
      ]
    },
    {
      n: 7,
      title: "إزاي تسأل سؤال",
      goal: "تسأل سؤال بسيط بالفرنساوي بطريقتين، وتفهم سؤال موجّه ليك من غير ما تتلخبط.",
      goals: [
        "تسأل بـ est-ce que من غير ما تعكّس ترتيب الكلام",
        "تعرف أدوات السؤال: où، quand، comment، pourquoi، combien",
        "تفرّق بين السؤال بالـ est-ce que والسؤال الرسمي بالرفع"
      ],
      skills: ["كلام", "قواعد"],
      minutes: 14,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "15 بالفرنساوي:",
          options: ["quinze", "cinq", "cinquante"],
          answer: 0,
          why: "quinze = 15، وcinq = 5."
        },
        {
          type: "mcq",
          q: "dix-huit معناها:",
          options: ["18", "8", "80"],
          answer: 0,
          why: "dix (10) + huit (8) = 18."
        },
        {
          type: "mcq",
          q: "«عندي 12 سنة» بالفرنساوي:",
          options: ["J'ai douze ans", "Je suis douze ans"],
          answer: 0,
          why: "السن بالفعل avoir: J'ai douze ans."
        }
      ],
      homework: {
        tasks: [
          "اكتب 6 أسئلة بـ est-ce que على حاجات حواليك (ساكن فين، بتشتغل إمتى، بتحب إيه…).",
          "خد 5 جمل خبرية من الدرس اللي فات وحوّلهم لأسئلة بـ est-ce que.",
          "سجّل نفسك وانت بتسأل الأسئلة الستة، واسمع التسجيل وقارن بنطق الدرس."
        ]
      },
      reading: {
        title: "حوار قصير: أول يوم في الكورس",
        fr: "— Bonjour, tu t'appelles comment ? — Je m'appelle Nour. — Où est-ce que tu habites ? — J'habite à Alexandrie. — Quand est-ce que tu étudies le français ? — Le soir, après le travail. — Pourquoi est-ce que tu apprends le français ? — Parce que je veux travailler en France.",
        ar: "— صباح الخير، اسمك إيه؟ — اسمي نور. — ساكنة فين؟ — ساكنة في الإسكندرية. — بتدرسي الفرنساوي إمتى؟ — بالليل، بعد الشغل. — بتتعلمي الفرنساوي ليه؟ — عشان عايزة أشتغل في فرنسا.",
        words: [
          { fr: "où", ar: "فين" },
          { fr: "quand", ar: "إمتى" },
          { fr: "comment", ar: "إزاي" },
          { fr: "pourquoi", ar: "ليه" },
          { fr: "combien", ar: "كام" },
          { fr: "parce que", ar: "عشان / لأن" }
        ],
        questions: [
          {
            type: "mcq",
            q: "نور ساكنة فين؟",
            options: ["الإسكندرية", "القاهرة", "باريس"],
            answer: 0,
            why: "J'habite à Alexandrie: Alexandrie هي الإسكندرية."
          },
          {
            type: "mcq",
            q: "بتدرس الفرنساوي إمتى؟",
            options: ["بالليل بعد الشغل", "الصبح", "في المدرسة"],
            answer: 0,
            why: "Le soir, après le travail = بالليل، بعد الشغل."
          },
          {
            type: "mcq",
            q: "بتتعلم الفرنساوي ليه؟",
            options: ["عشان عايزة تشتغل في فرنسا", "عشان الامتحان", "عشان السفر بس"],
            answer: 0,
            why: "Parce que je veux travailler en France = عشان عايزة أشتغل في فرنسا."
          },
          {
            type: "input",
            q: "اكتب الكلمة الفرنسية اللي معناها «فين».",
            answers: ["où", "ou"],
            why: "où = فين، وبتتحط في أول السؤال."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "أسهل طريقة تسأل بيها",
          lines: [
            "عشان تسأل بالفرنساوي مش محتاج تعكّس الكلام. حط est-ce que في الأول وسيب الجملة زي ما هي.",
            "Tu parles français (إنت بتتكلم فرنساوي) → Est-ce que tu parles français ? (إنت بتتكلم فرنساوي؟) نفس الترتيب بالظبط."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للسؤال",
          words: [
            { fr: "est-ce que", ar: "أداة سؤال"},
            { fr: "où", ar: "فين"},
            { fr: "quand", ar: "إمتى"},
            { fr: "comment", ar: "إزاي"},
            { fr: "pourquoi", ar: "ليه"},
            { fr: "combien", ar: "كام"},
            { fr: "qui", ar: "مين"},
            { fr: "quoi", ar: "إيه"},
            { fr: "parce que", ar: "عشان / لأن"},
            { fr: "qu'est-ce que", ar: "إيه (في السؤال)"},
            { fr: "le matin", ar: "الصبح"},
            { fr: "le soir", ar: "بالليل"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 أسئلة جاهزة",
          lines: [
            { fr: "Est-ce que tu parles français ?", ar: "إنت بتتكلم فرنساوي؟" },
            { fr: "Où est-ce que tu habites ?", ar: "إنت ساكن فين؟" },
            { fr: "Pourquoi est-ce que tu apprends ?", ar: "بتتعلم ليه؟" },
            { fr: "Quand est-ce que tu étudies ?", ar: "بتدرس إمتى؟" }
          ]
        },
        {
          kind: "tip",
          title: "est-ce que بتبقى qu' قبل حرف متحرك",
          text: "لو الكلمة اللي بعد est-ce que بتبدأ بحرف متحرك، الـ que بتبقى qu': Est-ce qu'il parle ? وEst-ce qu'elle étudie ? مش Est-ce que il."
        },
        {
          kind: "tip",
          title: "أداة السؤال بتيجي قبل est-ce que",
          text: "où، quand، comment، pourquoi، combien بتتحط في الأول خالص: Où est-ce que tu habites ? وفي الكلام العادي السريع بتلاقيها في الآخر: Tu habites où ? الاتنين صح، الأولى أوضح."
        },
        {
          kind: "tip",
          title: "الطريقة الرسمية: الرفع",
          text: "في الرسمي بتحط الضمير بعد الفعل بشرطة: Parles-tu français ? وAs-tu un livre ? دي في الكتابة والمواقف الرسمية. في الكلام اليومي est-ce que أسهل وأشيع، فابدأ بيها."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "إنت بتتكلم فرنساوي؟", fr: "Est-ce que tu parles français ?" },
            { ar: "إنت ساكن فين؟", fr: "Où est-ce que tu habites ?" },
            { ar: "بتدرس إمتى؟", fr: "Quand est-ce que tu étudies ?" },
            { ar: "بتتعلم ليه؟", fr: "Pourquoi est-ce que tu apprends ?" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "est-ce que", ar: "أداة سؤال"},
            { fr: "où", ar: "فين"},
            { fr: "quand", ar: "إمتى"},
            { fr: "pourquoi", ar: "ليه"},
            { fr: "qu'est-ce que", ar: "إيه"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "إزاي تسأل «إنت بتتكلم فرنساوي؟» بالطريقة العادية؟",
          options: ["Est-ce que tu parles français ?", "Tu parles est-ce que français ?"],
          answer: 0,
          why: "est-ce que بتيجي في الأول، والجملة بعدها زي ما هي."
        },
        {
          type: "mcq",
          q: "أداة السؤال اللي معناها «فين»:",
          options: ["où", "quand", "comment"],
          answer: 0,
          why: "où = فين."
        },
        {
          type: "mcq",
          q: "«ليه» بالفرنساوي:",
          options: ["pourquoi", "parce que", "combien"],
          answer: 0,
          why: "pourquoi = ليه (سؤال)، أما parce que = عشان (إجابة)."
        },
        {
          type: "input",
          q: "اكتب أداة السؤال اللي معناها «إمتى».",
          answers: ["quand"],
          why: "quand = إمتى، والـ d صامتة."
        },
        {
          type: "mcq",
          q: "est-ce que قبل il بتبقى:",
          options: ["est-ce qu'il", "est-ce que il"],
          answer: 0,
          why: "الـ que بتبقى qu' قبل حرف متحرك: est-ce qu'il."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «إنت ساكن فين؟»",
          tokens: ["habites", "que", "Où", "tu", "est-ce"],
          answer: "Où est-ce que tu habites",
          why: "أداة السؤال الأول، بعدها est-ce que، بعدها الضمير والفعل."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «بتتعلم ليه؟» (بالـ est-ce que)",
          answers: ["pourquoi est-ce que tu apprends", "pourquoi est-ce que tu apprends ?"],
          why: "Pourquoi est-ce que tu apprends ? — pourquoi في الأول."
        },
        {
          type: "mcq",
          q: "parce que معناها:",
          options: ["عشان / لأن", "ليه"],
          answer: 0,
          why: "parce que بترد بيها على pourquoi: ليه؟ عشان…"
        },
        {
          type: "match",
          q: "وصّل كل أداة بمعناها.", why: "أدوات السؤال بتيجي في أول الجملة، وكلها بتبدأ بـqu- ما عدا où.",
          pairs: [
            { fr: "où", ar: "فين" },
            { fr: "quand", ar: "إمتى" },
            { fr: "comment", ar: "إزاي" },
            { fr: "combien", ar: "كام" }
          ]
        },
        {
          type: "mcq",
          q: "الطريقة الرسمية للسؤال:",
          options: ["Parles-tu français ?", "Tu parles français ?"],
          answer: 0,
          why: "الرسمي بيرفع الضمير بعد الفعل بشرطة: Parles-tu."
        }
      ]
    },
    {
      n: 8,
      title: "النفي: مش (ne … pas)",
      goal: "تنفي أي جملة فرنساوي بترتيب صح، وتفهم النفي لما حد يقوله لك بسرعة.",
      goals: [
        "تحوّل جملة مثبتة لمنفية بـ ne قبل الفعل وpas بعده",
        "تعرف إن ne بتبقى n' قبل حرف متحرك",
        "تفهم النفي في الكلام السريع لما الـ ne بتسقط"
      ],
      skills: ["قواعد", "كلام"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "إزاي تسأل «إنت بتتكلم فرنساوي؟» بالطريقة العادية؟",
          options: ["Est-ce que tu parles français ?", "Tu parles est-ce que français ?"],
          answer: 0,
          why: "est-ce que في الأول والجملة بعدها زي ما هي."
        },
        {
          type: "mcq",
          q: "معنى où:",
          options: ["فين", "إمتى"],
          answer: 0,
          why: "où = فين، وquand = إمتى."
        },
        {
          type: "mcq",
          q: "parce que معناها:",
          options: ["عشان / لأن", "ليه"],
          answer: 0,
          why: "parce que بترد على pourquoi."
        }
      ],
      homework: {
        tasks: [
          "حوّل 6 جمل من الدرس اللي فات للنفي.",
          "اكتب 3 حاجات مش بتحبها و3 حاجات مش بتعملها، كلها بـ ne … pas.",
          "سجّل نفسك وانت بتقول الجمل المنفية، واسمع الـ ne والـ pas مكانهم صح ولا لأ."
        ]
      },
      reading: {
        title: "نص قصير: النهاردة مش فاضي",
        fr: "Aujourd'hui, je ne suis pas libre. Je n'ai pas le temps. Mon ami n'aime pas le café, et il ne travaille pas le vendredi. Nous ne sommes pas à la maison. Ce n'est pas grave, on se voit demain.",
        ar: "النهاردة أنا مش فاضي. معنديش وقت. صاحبي مش بيحب القهوة، ومش بيشتغل يوم الجمعة. إحنا مش في البيت. مش مشكلة، نتقابل بكرة.",
        words: [
          { fr: "ne … pas", ar: "مش" },
          { fr: "je ne suis pas", ar: "أنا مش" },
          { fr: "je n'ai pas", ar: "معنديش" },
          { fr: "il n'aime pas", ar: "هو مش بيحب" },
          { fr: "ce n'est pas grave", ar: "مش مشكلة" },
          { fr: "demain", ar: "بكرة" }
        ],
        questions: [
          {
            type: "mcq",
            q: "الراوي فاضي النهاردة؟",
            options: ["لا، مش فاضي", "آه، فاضي", "مش واضح"],
            answer: 0,
            why: "Je ne suis pas libre = أنا مش فاضي."
          },
          {
            type: "mcq",
            q: "صاحبه بيحب القهوة؟",
            options: ["لا، مش بيحبها", "آه، بيحبها"],
            answer: 0,
            why: "Mon ami n'aime pas le café = صاحبي مش بيحب القهوة."
          },
          {
            type: "mcq",
            q: "صاحبه بيشتغل يوم الجمعة؟",
            options: ["لا، مش بيشتغل", "آه، بيشتغل"],
            answer: 0,
            why: "il ne travaille pas le vendredi = مش بيشتغل يوم الجمعة."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «مش مشكلة».",
            answers: ["ce n'est pas grave", "ce nest pas grave"],
            why: "Ce n'est pas grave — وne بتبقى n' قبل est."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "النفي بيلف الفعل",
          lines: [
            "عشان تنفي جملة في الفرنساوي، بتحط ne قبل الفعل وpas بعده: Je parle → Je ne parle pas.",
            "الفعل بيبقى محصور بين ne وpas، ومش بتغير حاجة تانية في الجملة."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة وصيغة نفي",
          words: [
            { fr: "ne … pas", ar: "مش"},
            { fr: "je ne parle pas", ar: "أنا مش بتكلم"},
            { fr: "tu ne parles pas", ar: "إنت مش بتتكلم"},
            { fr: "il ne parle pas", ar: "هو مش بيتكلم"},
            { fr: "je ne suis pas", ar: "أنا مش (صفة)"},
            { fr: "je n'ai pas", ar: "معنديش"},
            { fr: "il n'aime pas", ar: "هو مش بيحب"},
            { fr: "ce n'est pas", ar: "ده مش (كذا)"},
            { fr: "je ne sais pas", ar: "مش عارف"},
            { fr: "d'accord", ar: "تمام / موافق"},
            { fr: "demain", ar: "بكرة"},
            { fr: "libre", ar: "فاضي"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل منفية",
          lines: [
            { fr: "Je ne suis pas libre.", ar: "أنا مش فاضي." },
            { fr: "Je n'ai pas le temps.", ar: "معنديش وقت." },
            { fr: "Il ne travaille pas le vendredi.", ar: "هو مش بيشتغل يوم الجمعة." },
            { fr: "Ce n'est pas grave.", ar: "مش مشكلة." }
          ]
        },
        {
          kind: "tip",
          title: "الترتيب: ne + فعل + pas",
          text: "ne بتيجي قبل الفعل وpas بعده، ومفيش حاجة تتغير تانية: Je parle → Je ne parle pas. ونفس الترتيب مع أي فعل تاني: Je n'aime pas، Il ne travaille pas."
        },
        {
          kind: "tip",
          title: "ne بتبقى n' قبل حرف متحرك",
          text: "لو الفعل بيبدأ بحرف متحرك، ne بتبقى n' وبتلزق فيه: je ne ai → je n'ai، ce ne est → ce n'est، il ne aime → il n'aime."
        },
        {
          kind: "tip",
          title: "في الكلام السريع ne بتسقط",
          text: "الفرنساويين في الكلام بيرموا الـ ne: «Je parle pas»، «C'est pas grave». ده مسموع وشائع جدًا، لكن في الكتابة والامتحان لازم ne … pas كاملة."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "أنا مش فاضي", fr: "Je ne suis pas libre." },
            { ar: "معنديش وقت", fr: "Je n'ai pas le temps." },
            { ar: "هو مش بيشتغل يوم الجمعة", fr: "Il ne travaille pas le vendredi." },
            { ar: "مش مشكلة", fr: "Ce n'est pas grave." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "je ne parle pas", ar: "أنا مش بتكلم"},
            { fr: "je n'ai pas", ar: "معنديش"},
            { fr: "ce n'est pas", ar: "ده مش (كذا)"},
            { fr: "il n'aime pas", ar: "هو مش بيحب"},
            { fr: "je ne sais pas", ar: "مش عارف"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "نفي «Je parle»:",
          options: ["Je ne parle pas", "Je parle ne pas"],
          answer: 0,
          why: "ne قبل الفعل وpas بعده."
        },
        {
          type: "mcq",
          q: "نفي «Je suis étudiant»:",
          options: ["Je ne suis pas étudiant", "Je suis ne pas étudiant"],
          answer: 0,
          why: "ne + suis + pas: Je ne suis pas étudiant."
        },
        {
          type: "mcq",
          q: "مكان pas في الجملة المنفية:",
          options: ["بعد الفعل", "قبل الفعل"],
          answer: 0,
          why: "pas بتيجي بعد الفعل مباشرة."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «أنا مش بحب» (aimer).",
          answers: ["je n'aime pas", "je naime pas"],
          why: "je + n' + aime + pas = je n'aime pas."
        },
        {
          type: "mcq",
          q: "ne قبل حرف متحرك بتبقى:",
          options: ["n'", "ne زي ما هي"],
          answer: 0,
          why: "ne بتبقى n' قبل متحرك: n'ai، n'aime، n'est."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «هو مش بيشتغل يوم الجمعة».",
          tokens: ["travaille", "ne", "Il", "pas", "vendredi", "le"],
          answer: "Il ne travaille pas le vendredi",
          why: "Il + ne + travaille + pas + le vendredi."
        },
        {
          type: "mcq",
          q: "في الكلام السريع الـ ne:",
          options: ["بتسقط كتير", "مبتسقطش خالص"],
          answer: 0,
          why: "في الكلام بيسيبوا ne برة، لكن في الكتابة لازم تتكتب."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «مش مشكلة».",
          answers: ["ce n'est pas grave", "ce nest pas grave"],
          why: "Ce n'est pas grave."
        },
        {
          type: "match",
          q: "وصّل كل جزء بمعناه.", why: "النفي بيلف الفعل: ne قبله وpas بعده، وn' بتحل محل ne قبل حرف متحرك.",
          pairs: [
            { fr: "ne … pas", ar: "مش" },
            { fr: "n'", ar: "ne قبل حرف متحرك" },
            { fr: "ce n'est pas", ar: "ده مش" },
            { fr: "je ne sais pas", ar: "مش عارف" }
          ]
        },
        {
          type: "mcq",
          q: "الترتيب الصح للنفي:",
          options: ["ne + فعل + pas", "pas + فعل + ne"],
          answer: 0,
          why: "ne قبل الفعل، pas بعده."
        }
      ]
    },
    {
      n: 9,
      title: "الصفات والوصف",
      goal: "توصف حاجة أو شخص بصفة في المكان الصح، وتطابق الصفة مع الاسم.",
      goals: [
        "تحط الصفة بعد الاسم في أغلب الحالات",
        "تطابق الصفة مع الاسم: مؤنث بـ e وجمع بـ s",
        "تعرف الصفات القصيرة اللي بتيجي قبل الاسم"
      ],
      skills: ["قواعد", "كلام"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "نفي «Je parle»:",
          options: ["Je ne parle pas", "Je parle ne pas"],
          answer: 0,
          why: "ne قبل الفعل وpas بعده."
        },
        {
          type: "mcq",
          q: "ne قبل حرف متحرك بتبقى:",
          options: ["n'", "ne زي ما هي"],
          answer: 0,
          why: "ne + aime = n'aime."
        },
        {
          type: "mcq",
          q: "«مش مشكلة» بالفرنساوي:",
          options: ["Ce n'est pas grave", "Ce ne est pas grave"],
          answer: 0,
          why: "ne + est = n'est."
        }
      ],
      homework: {
        tasks: [
          "اوصف أوضتك في 5 جمل بصفات من الدرس (grande، petite، claire، jolie…).",
          "اوصف 3 ناس تعرفهم بصفة واحدة لكل واحد، وخلي بالك من المطابقة (مؤنث/جمع).",
          "سجّل نفسك وانت بتقرا الجمل الخمسة، واسمع هل الـ e والـ s في آخر الصفة مسموعة ولا لأ."
        ]
      },
      reading: {
        title: "نص قصير: بيت صغير",
        fr: "J'habite dans une petite maison. Elle est blanche et très jolie. Mon frère a une grande chambre, mais ma chambre est petite. Le salon est clair. Il y a une vieille table et deux chaises noires.",
        ar: "ساكن في بيت صغير. البيت أبيض وجميل جدًا. أخويا عنده أوضة كبيرة، لكن أوضتي صغيرة. الصالة منوّرة. فيها ترابيزة قديمة وكرسيين لونهم أسود.",
        words: [
          { fr: "petit / petite", ar: "صغير / صغيرة" },
          { fr: "grand / grande", ar: "كبير / كبيرة" },
          { fr: "joli / jolie", ar: "جميل / جميلة" },
          { fr: "blanc / blanche", ar: "أبيض / بيضا" },
          { fr: "noir / noire", ar: "أسود / سودا" },
          { fr: "vieux / vieille", ar: "قديم / قديمة" }
        ],
        questions: [
          {
            type: "mcq",
            q: "البيت اللي ساكن فيه شكله إيه؟",
            options: ["صغير وأبيض", "كبير وأسود", "قديم وأحمر"],
            answer: 0,
            why: "une petite maison … Elle est blanche: صغير وأبيض."
          },
          {
            type: "mcq",
            q: "أوضة أخوه أكبر ولا أصغر من أوضته؟",
            options: ["أكبر", "أصغر", "نفس الحجم"],
            answer: 0,
            why: "Mon frère a une grande chambre, mais ma chambre est petite."
          },
          {
            type: "mcq",
            q: "الكراسي لونها إيه؟",
            options: ["أسود", "أبيض", "أزرق"],
            answer: 0,
            why: "deux chaises noires: noires جمع noire."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «صغيرة» (مؤنث petit).",
            answers: ["petite"],
            why: "petit + e = petite للمؤنث."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "الصفة بتيجي بعد الاسم",
          lines: [
            "في الفرنساوي الصفة عادةً بتيجي بعد الاسم: une maison blanche (بيت أبيض)، مش blanche maison.",
            "والصفة لازم تطابق الاسم: لو الاسم مؤنث تاخد e، ولو جمع تاخد s."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للوصف",
          words: [
            { fr: "petit", ar: "صغير (مذكر)"},
            { fr: "petite", ar: "صغيرة (مؤنث)"},
            { fr: "grand", ar: "كبير (مذكر)"},
            { fr: "grande", ar: "كبيرة (مؤنث)"},
            { fr: "joli", ar: "جميل"},
            { fr: "jolie", ar: "جميلة"},
            { fr: "blanc", ar: "أبيض"},
            { fr: "blanche", ar: "بيضا"},
            { fr: "noir", ar: "أسود"},
            { fr: "noire", ar: "سودا"},
            { fr: "vieux", ar: "قديم"},
            { fr: "vieille", ar: "قديمة"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل وصف",
          lines: [
            { fr: "J'habite dans une petite maison.", ar: "ساكن في بيت صغير." },
            { fr: "Elle est blanche et jolie.", ar: "هي بيضا وجميلة." },
            { fr: "Ma chambre est petite.", ar: "أوضتي صغيرة." },
            { fr: "Il y a deux chaises noires.", ar: "فيه كرسيين سود." }
          ]
        },
        {
          kind: "tip",
          title: "المطابقة: +e للمؤنث و+s للجمع",
          text: "petit → petite → petits → petites. وnoir → noire → noirs → noires. لو الصفة أصلها بيخلص بـ e (زي rouge) مبتاخدش e تانية في المؤنث."
        },
        {
          kind: "tip",
          title: "صفات بتتغير شكلها",
          text: "blanc → blanche، vieux → vieille، beau → belle. دي شوية صفات شاذة لازم تحفظ شكلها في المؤنث، مش بس تضيف e."
        },
        {
          kind: "tip",
          title: "صفات قصيرة بتيجي قبل الاسم",
          text: "grand (كبير)، petit (صغير)، beau (جميل)، joli (حلو)، jeune (صغير في السن)، vieux (قديم)، bon (كويس) — الصفات القصيرة دي بتتحط قبل الاسم في العادي: une grande chambre، un petit café. الباقي كله بعد الاسم: une table blanche."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "ساكن في بيت صغير", fr: "J'habite dans une petite maison." },
            { ar: "هي بيضا وجميلة", fr: "Elle est blanche et jolie." },
            { ar: "أوضتي صغيرة", fr: "Ma chambre est petite." },
            { ar: "فيه كرسيين سود", fr: "Il y a deux chaises noires." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "petit", ar: "صغير"},
            { fr: "petite", ar: "صغيرة"},
            { fr: "grand", ar: "كبير"},
            { fr: "blanche", ar: "بيضا"},
            { fr: "vieille", ar: "قديمة"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "اختر الترتيب الصح:",
          options: ["une maison blanche", "une blanche maison"],
          answer: 0,
          why: "الصفة بعد الاسم: maison blanche."
        },
        {
          type: "mcq",
          q: "مؤنث grand:",
          options: ["grande", "grand"],
          answer: 0,
          why: "grand + e = grande."
        },
        {
          type: "mcq",
          q: "جمع noir (مؤنث):",
          options: ["noires", "noirs"],
          answer: 0,
          why: "noire + s = noires للجمع المؤنث."
        },
        {
          type: "input",
          q: "اكتب الصفة الصح: «بيت أبيض» = une maison …",
          answers: ["blanche"],
          why: "maison مؤنث، فـ blanc بتبقى blanche."
        },
        {
          type: "mcq",
          q: "مؤنث vieux:",
          options: ["vieille", "vieuxe"],
          answer: 0,
          why: "vieux → vieille، صفة شاذة."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «أوضتي صغيرة».",
          tokens: ["petite", "Ma", "est", "chambre"],
          answer: "Ma chambre est petite",
          why: "Ma chambre + est + petite."
        },
        {
          type: "mcq",
          q: "أنهي صفة بتيجي قبل الاسم عادةً؟",
          options: ["grand", "blanc"],
          answer: 0,
          why: "grand من الصفات القصيرة اللي بتتقدم: une grande chambre."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «جميلة» (مؤنث joli).",
          answers: ["jolie"],
          why: "joli + e = jolie."
        },
        {
          type: "match",
          q: "وصّل كل صفة بمعناها.", why: "الصفة بتاخد -e للمؤنث و-s للجمع: grande، noires — والجمع مش بيتنطق.",
          pairs: [
            { fr: "grande", ar: "كبيرة" },
            { fr: "petite", ar: "صغيرة" },
            { fr: "blanche", ar: "بيضا" },
            { fr: "noires", ar: "سود (جمع)" }
          ]
        },
        {
          type: "mcq",
          q: "الصفة لازم تطابق الاسم في:",
          options: ["المذكر/المؤنث والجمع", "مفيش مطابقة"],
          answer: 0,
          why: "الصفة بتاخد e للمؤنث وs للجمع."
        }
      ]
    },
    {
      n: 10,
      title: "الوقت والأيام: إمتى والساعة كام",
      goal: "تقول الساعة وأيام الأسبوع، وتحدد ميعاد بالفرنساوي من غير ما تتلخبط.",
      goals: [
        "تقول الساعة بالفرنساوي (كام الساعة؟)",
        "تعرف أيام الأسبوع السبعة بالترتيب",
        "تحدد ميعاد: à sept heures، le lundi، اليوم/بكرة"
      ],
      skills: ["كلام", "قواعد"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "اختر الترتيب الصح:",
          options: ["une maison blanche", "une blanche maison"],
          answer: 0,
          why: "الصفة بعد الاسم: maison blanche."
        },
        {
          type: "mcq",
          q: "مؤنث grand:",
          options: ["grande", "grand"],
          answer: 0,
          why: "grand + e = grande."
        },
        {
          type: "mcq",
          q: "مؤنث vieux:",
          options: ["vieille", "vieuxe"],
          answer: 0,
          why: "vieux → vieille، صفة شاذة."
        }
      ],
      homework: {
        tasks: [
          "اكتب 5 مواعيد من يومك بالساعة بالفرنساوي (بصحي الساعة…، بفطر الساعة…).",
          "اكتب أيام الأسبوع السبعة بالترتيب من غير ما تبص.",
          "اسأل نفسك بصوت عالي «Quelle heure est-il ?» وجاوب 5 مرات بأوقات مختلفة."
        ]
      },
      reading: {
        title: "نص قصير: يومي بالساعة",
        fr: "Je me lève à sept heures. Je prends le petit déjeuner à sept heures et demie. Le lundi, je travaille de neuf heures à midi. Je déjeune à une heure. Le soir, je rentre à six heures. Je dors à onze heures.",
        ar: "بصحى الساعة سبعة. بفطر الساعة سبعة ونص. يوم الاثنين بشتغل من تسعة للظهر. بتغدى الساعة واحدة. بالليل برجع الساعة ستة. بنام الساعة حداشر.",
        words: [
          { fr: "une heure", ar: "ساعة" },
          { fr: "et demie", ar: "ونص" },
          { fr: "midi", ar: "الظهر" },
          { fr: "le lundi", ar: "يوم الاثنين" },
          { fr: "je me lève", ar: "بصحى" },
          { fr: "je rentre", ar: "برجع" }
        ],
        questions: [
          {
            type: "mcq",
            q: "بيصحى الساعة كام؟",
            options: ["سبعة", "ستة", "حداشر"],
            answer: 0,
            why: "Je me lève à sept heures = بصحى الساعة سبعة."
          },
          {
            type: "mcq",
            q: "بيفطر الساعة كام؟",
            options: ["سبعة ونص", "سبعة", "تسعة"],
            answer: 0,
            why: "à sept heures et demie = سبعة ونص."
          },
          {
            type: "mcq",
            q: "بينام الساعة كام؟",
            options: ["حداشر", "ستة", "واحدة"],
            answer: 0,
            why: "Je dors à onze heures = بنام الساعة حداشر."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «الظهر».",
            answers: ["midi"],
            why: "midi = الظهر (12 الضهر)."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "السؤال عن الساعة",
          lines: [
            "عشان تسأل عن الساعة: Quelle heure est-il ? (كام الساعة؟) والجواب بيبدأ بـ Il est: Il est sept heures.",
            "بعدها بتضيف الكسور: et demie (ونص)، et quart (وربع)، moins le quart (إلا ربع)."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للوقت",
          words: [
            { fr: "une heure", ar: "ساعة"},
            { fr: "une minute", ar: "دقيقة"},
            { fr: "et demie", ar: "ونص"},
            { fr: "midi", ar: "الظهر"},
            { fr: "minuit", ar: "نص الليل"},
            { fr: "lundi", ar: "الاثنين"},
            { fr: "mardi", ar: "الثلاثاء"},
            { fr: "mercredi", ar: "الأربع"},
            { fr: "jeudi", ar: "الخميس"},
            { fr: "vendredi", ar: "الجمعة"},
            { fr: "samedi", ar: "السبت"},
            { fr: "dimanche", ar: "الحد"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل بالوقت",
          lines: [
            { fr: "Quelle heure est-il ?", ar: "كام الساعة؟" },
            { fr: "Il est sept heures et demie.", ar: "الساعة سبعة ونص." },
            { fr: "Le lundi, je travaille à neuf heures.", ar: "كل يوم اثنين بشتغل الساعة تسعة." },
            { fr: "Je rentre à six heures.", ar: "برجع الساعة ستة." }
          ]
        },
        {
          kind: "tip",
          title: "الساعة بتتقال بـ Il est",
          text: "Il est sept heures = الساعة سبعة. ولو واحدة بس: Il est une heure (مش heures). و12 الضهر midi، و12 بالليل minuit."
        },
        {
          kind: "tip",
          title: "le قبل اليوم = كل أسبوع",
          text: "lundi = يوم الاثنين (الجاي عادةً). le lundi = كل يوم اثنين. عشان تقول عندك موعد كل أسبوع، استخدم le: Je travaille le lundi."
        },
        {
          kind: "tip",
          title: "de … à للمواعيد",
          text: "من ساعة لساعة: de neuf heures à midi = من تسعة للظهر. وà مع الساعة: à sept heures = الساعة سبعة."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "كام الساعة؟", fr: "Quelle heure est-il ?" },
            { ar: "الساعة سبعة ونص", fr: "Il est sept heures et demie." },
            { ar: "بشتغل من تسعة للظهر", fr: "Je travaille de neuf heures à midi." },
            { ar: "برجع الساعة ستة", fr: "Je rentre à six heures." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "une heure", ar: "ساعة"},
            { fr: "midi", ar: "الظهر"},
            { fr: "mercredi", ar: "الأربع"},
            { fr: "jeudi", ar: "الخميس"},
            { fr: "dimanche", ar: "الحد"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "إزاي تسأل «كام الساعة؟»",
          options: ["Quelle heure est-il ?", "Quel jour est-il ?"],
          answer: 0,
          why: "heure = ساعة، jour = يوم."
        },
        {
          type: "mcq",
          q: "«الساعة سبعة» بالفرنساوي:",
          options: ["Il est sept heures", "Il est sept heure"],
          answer: 0,
          why: "heures بجمع، إلا واحدة: une heure."
        },
        {
          type: "mcq",
          q: "«ونص» بالفرنساوي:",
          options: ["et demie", "et demi"],
          answer: 0,
          why: "مع heure بنقول et demie."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الظهر».",
          answers: ["midi"],
          why: "midi = 12 الضهر."
        },
        {
          type: "mcq",
          q: "أيام الأسبوع بتبدأ بـ:",
          options: ["lundi", "dimanche"],
          answer: 0,
          why: "lundi الاثنين، وهو أول يوم في الأسبوع الفرنسي."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «برجع الساعة ستة».",
          tokens: ["six", "Je", "heures", "à", "rentre"],
          answer: "Je rentre à six heures",
          why: "Je + rentre + à + six heures."
        },
        {
          type: "mcq",
          q: "«le lundi» معناها:",
          options: ["كل يوم اثنين", "يوم الاثنين الجاي بس"],
          answer: 0,
          why: "le قبل اليوم = كل أسبوع."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الجمعة».",
          answers: ["vendredi"],
          why: "vendredi = الجمعة."
        },
        {
          type: "match",
          q: "وصّل كل يوم بمعناه.", why: "أيام الأسبوع بالفرنساوي كلها مذكرة وبتتكتب بحرف صغير.",
          pairs: [
            { fr: "mardi", ar: "الثلاثاء" },
            { fr: "jeudi", ar: "الخميس" },
            { fr: "samedi", ar: "السبت" },
            { fr: "dimanche", ar: "الحد" }
          ]
        },
        {
          type: "mcq",
          q: "«من تسعة للظهر»:",
          options: ["de neuf heures à midi", "à neuf heures de midi"],
          answer: 0,
          why: "de … à = من … لـ."
        }
      ]
    },
    {
      n: 11,
      title: "في القهوة والمطعم",
      goal: "تطلب أكل وشرب بأدب، وتسأل عن السعر وتفهم الحساب.",
      goals: [
        "تطلب بأدب بـ je voudrais وs'il vous plaît",
        "تسأل عن السعر وتطلب الحساب",
        "تعرف du / de la / des للكمية غير المحددة"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "إزاي تسأل «كام الساعة؟»",
          options: ["Quelle heure est-il ?", "Quel jour est-il ?"],
          answer: 0,
          why: "heure = ساعة، jour = يوم."
        },
        {
          type: "mcq",
          q: "«le lundi» معناها:",
          options: ["كل يوم اثنين", "يوم الاثنين الجاي بس"],
          answer: 0,
          why: "le قبل اليوم = كل أسبوع."
        },
        {
          type: "mcq",
          q: "«من تسعة للظهر»:",
          options: ["de neuf heures à midi", "à neuf heures de midi"],
          answer: 0,
          why: "de … à = من … لـ."
        }
      ],
      homework: {
        tasks: [
          "اكتب طلب كامل لمطعم: أكل + شرب + الحساب، كله بأدب.",
          "اكتب 5 حاجات بتشتريها بـ du / de la / des.",
          "سجّل نفسك وانت بتلعب دور الكاست والزبون في الحوار اللي في الدرس."
        ]
      },
      reading: {
        title: "حوار قصير: في القهوة",
        fr: "— Bonjour, qu'est-ce que vous voulez ? — Je voudrais un café et un sandwich au fromage, s'il vous plaît. — Et pour boire ? — De l'eau, s'il vous plaît. — C'est tout ? — Oui, l'addition s'il vous plaît. — Ça fait trente livres.",
        ar: "— صباح الخير، عايز إيه؟ — عايز قهوة وساندويتش جبنة، لو سمحت. — وللشرب؟ — ماية، لو سمحت. — خلاص كده؟ — آه، الحساب لو سمحت. — الحساب تلاتين جنيه.",
        words: [
          { fr: "je voudrais", ar: "عايز / أطلب" },
          { fr: "s'il vous plaît", ar: "لو سمحت" },
          { fr: "l'addition", ar: "الحساب" },
          { fr: "pour boire", ar: "للشرب" },
          { fr: "c'est tout", ar: "خلاص كده" },
          { fr: "une livre égyptienne", ar: "جنيه مصري (une livre مؤنث — وun livre = كتاب)" }
        ],
        questions: [
          {
            type: "mcq",
            q: "الزبون طلب إيه؟",
            options: ["قهوة وساندويتش جبنة", "شاي وساندويتش", "قهوة بس"],
            answer: 0,
            why: "un café et un sandwich au fromage = قهوة وساندويتش جبنة."
          },
          {
            type: "mcq",
            q: "طلب يشرب إيه؟",
            options: ["ماية", "قهوة", "عصير"],
            answer: 0,
            why: "De l'eau = ماية."
          },
          {
            type: "mcq",
            q: "الحساب كام؟",
            options: ["تلاتين", "أربعين", "عشرين"],
            answer: 0,
            why: "Ça fait trente livres = تلاتين جنيه."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «الحساب».",
            answers: ["l'addition", "laddition", "addition"],
            why: "l'addition = الحساب في المطعم."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "الأدب بيفرق",
          lines: [
            "في القهوة والمطعم مش بتقول «عايز» على طول. بتقول Je voudrais (كنت عايز/أطلب) وبعدها s'il vous plaît.",
            "الفرق بسيط في الكلام بس بيفرق كتير في التعامل: Je veux بتبان فجة ومباشرة زيادة، وJe voudrais مؤدبة."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للقهوة والمطعم",
          words: [
            { fr: "un café", ar: "قهوة"},
            { fr: "un thé", ar: "شاي"},
            { fr: "de l'eau", ar: "ماية"},
            { fr: "un sandwich", ar: "ساندويتش"},
            { fr: "le menu", ar: "المنيو"},
            { fr: "un plat", ar: "طبق"},
            { fr: "l'addition", ar: "الحساب"},
            { fr: "s'il vous plaît", ar: "لو سمحت"},
            { fr: "je voudrais", ar: "كنت عايز / أطلب"},
            { fr: "du pain", ar: "عيش"},
            { fr: "du fromage", ar: "جبنة"},
            { fr: "une livre égyptienne", ar: "جنيه مصري (une livre مؤنث — وun livre = كتاب)"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل في المطعم",
          lines: [
            { fr: "Je voudrais un café, s'il vous plaît.", ar: "عايز قهوة، لو سمحت." },
            { fr: "Qu'est-ce que vous voulez ?", ar: "حضرتك عايز إيه؟" },
            { fr: "L'addition, s'il vous plaît.", ar: "الحساب، لو سمحت." },
            { fr: "Ça fait trente livres.", ar: "الحساب تلاتين جنيه." }
          ]
        },
        {
          kind: "tip",
          title: "du / de la / des للكمية",
          text: "عشان تطلب كمية غير محددة: du مع المذكر (du pain، du fromage)، de la مع المؤنث (de la soupe)، des مع الجمع (des frites)، وde l' قبل متحرك (de l'eau)."
        },
        {
          kind: "tip",
          title: "السؤال عن السعر",
          text: "C'est combien ? = بكام؟ وÇa fait … = الحساب كذا. وفي المطعم بتطلب الحساب بـ L'addition, s'il vous plaît."
        },
        {
          kind: "tip",
          title: "je voudrais مش je veux",
          text: "Je voudrais هي الصيغة المؤدبة اللي بتستخدمها في المطعم والمحل. Je veux صح نحويًا بس بتبان أوامر، فسيبها للأصحاب."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "عايز قهوة لو سمحت", fr: "Je voudrais un café, s'il vous plaît." },
            { ar: "المنيو لو سمحت", fr: "Le menu, s'il vous plaît." },
            { ar: "الحساب لو سمحت", fr: "L'addition, s'il vous plaît." },
            { ar: "بكام؟", fr: "C'est combien ?" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "un café", ar: "قهوة"},
            { fr: "un thé", ar: "شاي"},
            { fr: "de l'eau", ar: "ماية"},
            { fr: "l'addition", ar: "الحساب"},
            { fr: "s'il vous plaît", ar: "لو سمحت"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "إزاي تطلب قهوة بأدب؟",
          options: ["Je voudrais un café, s'il vous plaît.", "Je veux un café."],
          answer: 0,
          why: "je voudrais + s'il vous plaît هي الطريقة المؤدبة."
        },
        {
          type: "mcq",
          q: "«الحساب» في المطعم:",
          options: ["l'addition", "le menu"],
          answer: 0,
          why: "l'addition = الحساب، le menu = المنيو."
        },
        {
          type: "mcq",
          q: "الكمية مع «pain» (مذكر):",
          options: ["du pain", "de la pain"],
          answer: 0,
          why: "du مع المذكر: du pain."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «لو سمحت».",
          answers: ["s'il vous plaît", "sil vous plait"],
          why: "s'il vous plaît — بتتقال في الطلب."
        },
        {
          type: "mcq",
          q: "«بكام؟» بالفرنساوي:",
          options: ["C'est combien ?", "C'est quand ?"],
          answer: 0,
          why: "combien = كام، quand = إمتى."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «عايز ماية لو سمحت».",
          tokens: ["l'eau", "Je", "de", "voudrais", "plaît", "s'il", "vous"],
          answer: "Je voudrais de l'eau s'il vous plaît",
          why: "Je voudrais + de l'eau + s'il vous plaît."
        },
        {
          type: "mcq",
          q: "الكمية مع «frites» (جمع):",
          options: ["des frites", "du frites"],
          answer: 0,
          why: "des مع الجمع."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «قهوة» (بأداة النكرة).",
          answers: ["un café", "un cafe"],
          why: "un café = قهوة واحدة."
        },
        {
          type: "match",
          q: "اربط الكلمة بمعناها.", why: "في الكافيه: un للطلب، le للحاجة المعروفة، وdu للكمية غير المحددة زي du fromage.",
          pairs: [
            { fr: "un thé", ar: "شاي" },
            { fr: "le menu", ar: "المنيو" },
            { fr: "du fromage", ar: "جبنة" },
            { fr: "l'addition", ar: "الحساب" }
          ]
        },
        {
          type: "mcq",
          q: "«Ça fait trente livres» معناها:",
          options: ["الحساب تلاتين جنيه", "الحساب تلاتين يورو"],
          answer: 0,
          why: "livre égyptienne = جنيه مصري."
        }
      ]
    },
    {
      n: 12,
      title: "مراجعة عامة: اختبر نفسك",
      goal: "تراجع كل اللي اتعلمته من الوحدة 1 لـ 11، وتعرف إيه اللي محتاج تعيده قبل ما تكمل.",
      goals: [
        "تراجع القواعد الأساسية كلها في مكان واحد",
        "تحل تدريبات مختلطة من كل الوحدات",
        "تحدد نقاط ضعفك وتعرف إيه اللي تراجعه تاني"
      ],
      skills: ["قواعد", "كلام", "قراءة"],
      minutes: 15,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "إزاي تطلب الحساب في المطعم؟",
          options: ["L'addition, s'il vous plaît.", "Le menu, s'il vous plaît."],
          answer: 0,
          why: "l'addition = الحساب، le menu = المنيو."
        },
        {
          type: "mcq",
          q: "الكمية مع «pain»:",
          options: ["du pain", "de la pain"],
          answer: 0,
          why: "du مع المذكر."
        },
        {
          type: "mcq",
          q: "إزاي تطلب قهوة بأدب؟",
          options: ["Je voudrais un café, s'il vous plaît.", "Je veux un café."],
          answer: 0,
          why: "je voudrais هي الصيغة المؤدبة."
        }
      ],
      homework: {
        tasks: [
          "حل اختبار الوحدة 12 تاني بعد يوم، وقارن النتيجة.",
          "اكتب 10 جمل عن نفسك: اسمك، سنك، سكنك، شغلك، اللي بتحبه، ويومك.",
          "راجع الوحدة اللي جبت فيها أقل درجة، وأعد تدريباتها."
        ]
      },
      reading: {
        title: "نص قصير: هدى",
        fr: "Je m'appelle Hoda. J'ai vingt ans. J'habite au Caire avec ma famille. Je parle arabe et un peu français. Le matin, je prends un café. Je ne travaille pas le vendredi. J'aime la musique, et je voudrais apprendre l'anglais aussi.",
        ar: "اسمي هدى. عندي 20 سنة. ساكنة في القاهرة مع عيلتي. بتكلم عربي وفرنساوي شوية. الصبح بشرب قهوة. مش بشتغل يوم الجمعة. بحب الموسيقى، وعايزة أتعلم إنجليزي كمان.",
        words: [
          { fr: "je m'appelle", ar: "اسمي" },
          { fr: "j'ai … ans", ar: "عندي … سنة" },
          { fr: "j'habite", ar: "ساكن" },
          { fr: "avec", ar: "مع" },
          { fr: "je voudrais", ar: "كنت عايز / أطلب" },
          { fr: "aussi", ar: "كمان" }
        ],
        questions: [
          {
            type: "mcq",
            q: "هدى عندها كام سنة؟",
            options: ["20", "12", "22"],
            answer: 0,
            why: "J'ai vingt ans = عندي 20 سنة."
          },
          {
            type: "mcq",
            q: "بتشتغل يوم الجمعة؟",
            options: ["لا، مش بتشتغل", "آه، بتشتغل"],
            answer: 0,
            why: "Je ne travaille pas le vendredi = مش بشتغل يوم الجمعة."
          },
          {
            type: "mcq",
            q: "عايزة تتعلم إيه كمان؟",
            options: ["إنجليزي", "فرنساوي", "ألماني"],
            answer: 0,
            why: "je voudrais apprendre l'anglais aussi = عايزة أتعلم إنجليزي كمان."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «اسمي».",
            answers: ["je m'appelle", "je mappelle"],
            why: "Je m'appelle + الاسم."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "المراجعة مش اختبار جديد",
          lines: [
            "الدرس ده مش درس جديد. ده مراجعة لكل اللي اتعلمته من الدرس 1 لـ 11: الأصوات، التحيات، être، أدوات التعريف، أفعال -er، الأرقام، السؤال، النفي، الصفات، الوقت، والمطعم.",
            "امشي على البطاقات دي بسرعة، وكل حاجة مش فاكرها ارجع لدرسها."
          ]
        },
        {
          kind: "words",
          title: "12 حاجة لازم تفتكرها",
          words: [
            { fr: "bonjour / bonsoir", ar: "صباح/مساء الخير"},
            { fr: "je suis", ar: "أنا (être)"},
            { fr: "j'ai", ar: "عندي (avoir)"},
            { fr: "le / la / les", ar: "أدوات التعريف"},
            { fr: "je parle", ar: "أنا بتكلم"},
            { fr: "dix-huit", ar: "18"},
            { fr: "est-ce que", ar: "أداة سؤال"},
            { fr: "ne … pas", ar: "مش"},
            { fr: "grande", ar: "كبيرة"},
            { fr: "il est sept heures", ar: "الساعة سبعة"},
            { fr: "l'addition", ar: "الحساب"},
            { fr: "s'il vous plaît", ar: "لو سمحت"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل من كل اللي اتعلمته",
          lines: [
            { fr: "Je m'appelle Hoda et j'habite au Caire.", ar: "اسمي هدى وساكنة في القاهرة." },
            { fr: "Est-ce que tu parles français ?", ar: "إنت بتتكلم فرنساوي؟" },
            { fr: "Je ne travaille pas le vendredi.", ar: "مش بشتغل يوم الجمعة." },
            { fr: "L'addition, s'il vous plaît.", ar: "الحساب، لو سمحت." }
          ]
        },
        {
          kind: "tip",
          title: "ترتيب الجملة",
          text: "الجملة الفرنسية: فاعل + فعل + الباقي. الصفة بعد الاسم في الغالب. والنفي بيلف الفعل: ne + فعل + pas. والسؤال: est-ce que في الأول والجملة زي ما هي."
        },
        {
          kind: "tip",
          title: "الجنس والأدوات",
          text: "كل اسم له جنس. اتعلم الاسم بأداته: un livre، une table، le livre، la table، l'école، les livres. الأداة هي اللي بتقولك الجنس."
        },
        {
          kind: "tip",
          title: "الأفعال اللي خدتها",
          text: "être (je suis, tu es, il est, nous sommes, vous êtes, ils sont)، avoir (j'ai, tu as, il a, nous avons, vous avez, ils ont)، وأفعال -er (parler, aimer, habiter, travailler) اللي بتتصرف بنفس الطريقة."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "اسمي هدى وساكنة في القاهرة", fr: "Je m'appelle Hoda et j'habite au Caire." },
            { ar: "إنت بتتكلم فرنساوي؟", fr: "Est-ce que tu parles français ?" },
            { ar: "مش بشتغل يوم الجمعة", fr: "Je ne travaille pas le vendredi." },
            { ar: "عايزة أتعلم إنجليزي كمان", fr: "Je voudrais apprendre l'anglais aussi." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "je suis", ar: "أنا"},
            { fr: "j'ai", ar: "عندي"},
            { fr: "est-ce que", ar: "أداة سؤال"},
            { fr: "il est sept heures", ar: "الساعة سبعة"},
            { fr: "s'il vous plaît", ar: "لو سمحت"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«أنا مصري» بالفرنساوي:",
          options: ["Je suis égyptien", "Je es égyptien"],
          answer: 0,
          why: "مع je بنقول suis."
        },
        {
          type: "mcq",
          q: "أداة النكرة للمؤنث:",
          options: ["une", "un"],
          answer: 0,
          why: "une للمؤنث."
        },
        {
          type: "mcq",
          q: "«إحنا بنتكلم» (parler):",
          options: ["nous parlons", "nous parlez"],
          answer: 0,
          why: "nous + ons."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «عندي 18 سنة».",
          answers: ["j'ai dix-huit ans", "jai dix huit ans"],
          why: "J'ai dix-huit ans — السن بالفعل avoir."
        },
        {
          type: "mcq",
          q: "«إنت ساكن فين؟» بالفرنساوي:",
          options: ["Où est-ce que tu habites ?", "Quand est-ce que tu habites ?"],
          answer: 0,
          why: "où = فين، quand = إمتى."
        },
        {
          type: "mcq",
          q: "نفي «Je parle»:",
          options: ["Je ne parle pas", "Je parle ne pas"],
          answer: 0,
          why: "ne قبل الفعل وpas بعده."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «صغيرة» (مؤنث petit).",
          answers: ["petite"],
          why: "petit + e = petite."
        },
        {
          type: "mcq",
          q: "«الساعة سبعة»:",
          options: ["Il est sept heures", "Il est sept heure"],
          answer: 0,
          why: "heures بجمع."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «الحساب لو سمحت».",
          tokens: ["l'addition", "plaît", "s'il", "vous"],
          answer: "L'addition s'il vous plaît",
          why: "L'addition + s'il vous plaît."
        },
        {
          type: "match",
          q: "كل كلمة جنبها معناها — وصّلهم.", why: "pourquoi للسؤال عن السبب، وdemain ظرف وقت مش أداة سؤال.",
          pairs: [
            { fr: "où", ar: "فين" },
            { fr: "pourquoi", ar: "ليه" },
            { fr: "quand", ar: "إمتى" },
            { fr: "demain", ar: "بكرة" }
          ]
        }
      ]
    },
    {
      n: 13,
      title: "العيلة والأشخاص",
      goal: "تسمّي أفراد عيلتك، وتقول عندك كام أخ وأخت، وتعرف مين ساكن معاك.",
      goals: [
        "تسمّي أفراد العيلة الأساسيين بأداتهم",
        "تقول عندك كام أخ وأخت بـ avoir",
        "تستخدم mon وma وmes مع أفراد العيلة"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«الساعة سبعة»:",
          options: ["Il est sept heures", "Il est sept heure"],
          answer: 0,
          why: "heures بجمع."
        },
        {
          type: "mcq",
          q: "«le lundi» معناها:",
          options: ["كل يوم اثنين", "يوم الاثنين الجاي بس"],
          answer: 0,
          why: "le قبل اليوم = كل أسبوع."
        },
        {
          type: "mcq",
          q: "«الجمعة» بالفرنساوي:",
          options: ["vendredi", "dimanche"],
          answer: 0,
          why: "vendredi = الجمعة، dimanche = الحد."
        }
      ],
      homework: {
        tasks: [
          "اكتب 6 جمل عن عيلتك: مين في البيت، وأسماءهم، وسنهم.",
          "اكتب عندك كام أخ وأخت بالأرقام بالفرنساوي.",
          "سجّل نفسك وانت بتوصف عيلتك في 30 ثانية، واسمع التسجيل."
        ]
      },
      reading: {
        title: "نص قصير: عيلة يارا",
        fr: "Je m'appelle Yara. Voici ma famille. Mon père s'appelle Hassan et ma mère s'appelle Mona. J'ai un frère et deux sœurs. Mon frère est étudiant. Mes sœurs sont petites. Nous sommes sept à la maison. Ma grand-mère habite avec nous.",
        ar: "اسمي يارا. دي عيلتي. أبويا اسمه حسن وأمي اسمها منى. عندي أخ وأختين. أخويا طالب. أختي الاتنين صغيرين. إحنا سبعة في البيت. جدتي ساكنة معانا.",
        words: [
          { fr: "la famille", ar: "العيلة" },
          { fr: "le père", ar: "الأب" },
          { fr: "la mère", ar: "الأم" },
          { fr: "un frère", ar: "أخ" },
          { fr: "une sœur", ar: "أخت" },
          { fr: "la grand-mère", ar: "الجدة" }
        ],
        questions: [
          {
            type: "mcq",
            q: "يارا عندها كام أخ؟",
            options: ["واحد", "اتنين", "تلاتة"],
            answer: 0,
            why: "J'ai un frère et deux sœurs: أخ واحد وأختين."
          },
          {
            type: "mcq",
            q: "أخوها بيعمل إيه؟",
            options: ["طالب", "مدرّس", "دكتور"],
            answer: 0,
            why: "Mon frère est étudiant = أخويا طالب."
          },
          {
            type: "mcq",
            q: "مين ساكن معاهم كمان؟",
            options: ["جدتها", "عمها", "خالتها"],
            answer: 0,
            why: "Ma grand-mère habite avec nous = جدتي ساكنة معانا."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «الأم» (بالأداة).",
            answers: ["la mère", "la mere"],
            why: "la mère = الأم، ومؤنث فبتاخد la."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "العيلة أول كلام حقيقي",
          lines: [
            "لما تتعرف على حد في فرنسا، أول حاجة بيسألوك عنها بعد اسمك هي عيلتك وشغلك. فالكلمات دي هتستخدمها من أول أسبوع.",
            "وكل كلمة هنا ليها جنس، فاتعلمها بأداتها: le père، la mère، un frère، une sœur."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للعيلة",
          words: [
            { fr: "la famille", ar: "العيلة"},
            { fr: "le père", ar: "الأب (أبويا = mon père)"},
            { fr: "la mère", ar: "الأم (أمي = ma mère)"},
            { fr: "le frère", ar: "الأخ"},
            { fr: "la sœur", ar: "الأخت"},
            { fr: "le fils", ar: "الابن"},
            { fr: "la fille", ar: "البنت"},
            { fr: "les parents", ar: "الأهل"},
            { fr: "le mari", ar: "الزوج"},
            { fr: "la femme", ar: "الزوجة / الست"},
            { fr: "le grand-père", ar: "الجد"},
            { fr: "la grand-mère", ar: "الجدة"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل عن العيلة",
          lines: [
            { fr: "Voici ma famille.", ar: "دي عيلتي." },
            { fr: "J'ai deux frères et une sœur.", ar: "عندي أخين وأخت." },
            { fr: "Mon père est professeur.", ar: "أبويا مدرّس." },
            { fr: "Nous sommes cinq à la maison.", ar: "إحنا خمسة في البيت." }
          ]
        },
        {
          kind: "tip",
          title: "mon وma وmes",
          text: "عشان تقول «أبويا» أو «أمي»: mon مع المذكر (mon père)، ma مع المؤنث (ma mère)، mes مع الجمع (mes frères). وخد بالك، mon بتتقال كمان قبل الكلمة المؤنث اللي بتبدأ بحرف متحرك، زي mon amie، عشان النطق يبقى أسهل."
        },
        {
          kind: "tip",
          title: "عندي أخ = j'ai",
          text: "عدد الإخوة والأخوات بيتقال بفعل avoir مش être: J'ai deux frères، يعني عندي أخين. ولو عندك أخ واحد بس، تقول J'ai un frère."
        },
        {
          kind: "tip",
          title: "أفراد العيلة بأداتهم",
          text: "le père وle frère وle fils وle mari مذكرين. la mère وla sœur وla fille وla femme مؤنث. لاحظ إن la femme معناها الست أو الزوجة، وده بيفرق من السياق."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "دي عيلتي", fr: "Voici ma famille." },
            { ar: "عندي أخين وأخت", fr: "J'ai deux frères et une sœur." },
            { ar: "أبويا مدرّس", fr: "Mon père est professeur." },
            { ar: "إحنا خمسة في البيت", fr: "Nous sommes cinq à la maison." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "la famille", ar: "العيلة"},
            { fr: "le père", ar: "الأب"},
            { fr: "le frère", ar: "الأخ"},
            { fr: "la sœur", ar: "الأخت"},
            { fr: "la grand-mère", ar: "الجدة"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«الأب» بالفرنساوي:",
          options: ["le père", "la mère"],
          answer: 0,
          why: "le père = الأب، la mère = الأم."
        },
        {
          type: "mcq",
          q: "أداة «sœur»:",
          options: ["une", "un"],
          answer: 0,
          why: "sœur مؤنث، فبتاخد une."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «عندي أخ».",
          answers: ["j'ai un frère", "jai un frere"],
          why: "J'ai un frère — عدد الأخوات بفعل avoir."
        },
        {
          type: "mcq",
          q: "«أمي» بالفرنساوي:",
          options: ["ma mère", "mon mère"],
          answer: 0,
          why: "mère مؤنث، فبتاخد ma."
        },
        {
          type: "mcq",
          q: "«إخواتي الولاد» (جمع):",
          options: ["mes frères", "mon frères"],
          answer: 0,
          why: "الجمع بياخد mes."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «إحنا خمسة في البيت».",
          tokens: ["cinq", "Nous", "à", "sommes", "la", "maison"],
          answer: "Nous sommes cinq à la maison",
          why: "Nous + sommes + cinq + à la maison."
        },
        {
          type: "mcq",
          q: "«la fille» معناها:",
          options: ["البنت", "الابن"],
          answer: 0,
          why: "la fille = البنت، le fils = الابن."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الأخت» (بالأداة).",
          answers: ["la sœur", "la soeur"],
          why: "la sœur = الأخت."
        },
        {
          type: "match",
          q: "وصّل بين الكلمة والمعنى.", why: "le للمذكر وla للمؤنث وles للجمع، وles parents معناها الأهل مش الوالدين بس.",
          pairs: [
            { fr: "le frère", ar: "الأخ" },
            { fr: "la sœur", ar: "الأخت" },
            { fr: "le grand-père", ar: "الجد" },
            { fr: "les parents", ar: "الأهل" }
          ]
        },
        {
          type: "mcq",
          q: "«جدتي ساكنة معانا»:",
          options: ["Ma grand-mère habite avec nous", "Mon grand-mère habite avec nous"],
          answer: 0,
          why: "grand-mère مؤنث، فبتاخد ma."
        }
      ]
    },
    {
      n: 14,
      title: "الأكل والشرب",
      goal: "تسمّي الأكل والشرب الأساسي، وتقول بتحب إيه، وتطلب أكل بكمية صح.",
      goals: [
        "تسمّي 12 حاجة من الأكل والشرب",
        "تقول بتحب إيه ومش بتحب إيه",
        "تستخدم du وde la والنفي بـ de صح مع الأكل"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«الأب» بالفرنساوي:",
          options: ["le père", "la mère"],
          answer: 0,
          why: "le père = الأب."
        },
        {
          type: "mcq",
          q: "«أمي» بالفرنساوي:",
          options: ["ma mère", "mon mère"],
          answer: 0,
          why: "mère مؤنث، فبتاخد ma."
        },
        {
          type: "mcq",
          q: "عدد الأخوات بيتقال بفعل:",
          options: ["avoir (j'ai)", "être (je suis)"],
          answer: 0,
          why: "J'ai deux frères."
        }
      ],
      homework: {
        tasks: [
          "اكتب 5 حاجات بتاكلها الصبح و5 بتاكلها بالليل بالفرنساوي.",
          "اكتب 3 حاجات بتحبها و3 مش بتحبها، بـ j'aime وje n'aime pas.",
          "سجّل نفسك وانت بتطلب فطار كامل من مطعم، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: الفطار",
        fr: "Le matin, je prends du pain, du fromage et un café. Je ne mange pas de viande le matin. À midi, je mange du riz et du poulet. J'aime les fruits. Le soir, je bois de l'eau et je mange une pomme.",
        ar: "الصبح باخد عيش وجبنة وقهوة. مش باكل لحمة الصبح. الضهر باكل رز وفراخ. بحب الفاكهة. بالليل بشرب ماية وباكل تفاحة.",
        words: [
          { fr: "le pain", ar: "العيش" },
          { fr: "le fromage", ar: "الجبنة" },
          { fr: "la viande", ar: "اللحمة" },
          { fr: "le poulet", ar: "الفراخ" },
          { fr: "les fruits", ar: "الفاكهة" },
          { fr: "je bois", ar: "بشرب" }
        ],
        questions: [
          {
            type: "mcq",
            q: "بياكل إيه الصبح؟",
            options: ["عيش وجبنة", "رز وفراخ", "لحمة وخضار"],
            answer: 0,
            why: "du pain, du fromage = عيش وجبنة."
          },
          {
            type: "mcq",
            q: "بياكل لحمة الصبح؟",
            options: ["لا، مش بياكل", "آه، بياكل"],
            answer: 0,
            why: "Je ne mange pas de viande le matin."
          },
          {
            type: "mcq",
            q: "بيشرب إيه بالليل؟",
            options: ["ماية", "قهوة", "لبن"],
            answer: 0,
            why: "je bois de l'eau = بشرب ماية."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «العيش» (بالأداة).",
            answers: ["le pain"],
            why: "le pain = العيش."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "الأكل بيدخل في كل كلام",
          lines: [
            "الأكل من أكتر المواضيع اللي هتتكلم فيها، سواء في مطعم أو مع أصحابك أو وانت بتسأل عن حاجة في السوبر ماركت.",
            "وفي الفرنساوي، الأكل ليه طريقة خاصة في الكمية: مرة بتقول الحاجة بشكل عام، ومرة كمية منها، ومرة نافية."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للأكل والشرب",
          words: [
            { fr: "le pain", ar: "العيش"},
            { fr: "le fromage", ar: "الجبنة"},
            { fr: "la viande", ar: "اللحمة"},
            { fr: "le poulet", ar: "الفراخ"},
            { fr: "le poisson", ar: "السمك"},
            { fr: "les légumes", ar: "الخضار"},
            { fr: "les fruits", ar: "الفاكهة"},
            { fr: "le riz", ar: "الرز"},
            { fr: "l'eau", ar: "الماية"},
            { fr: "le lait", ar: "اللبن"},
            { fr: "le sucre", ar: "السكر"},
            { fr: "le sel", ar: "الملح"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل عن الأكل",
          lines: [
            { fr: "J'aime le poulet et le riz.", ar: "بحب الفراخ والرز." },
            { fr: "Je ne mange pas de viande.", ar: "مش باكل لحمة." },
            { fr: "Tu veux du pain ?", ar: "عايز عيش؟" },
            { fr: "Un peu d'eau, s'il vous plaît.", ar: "شوية ماية، لو سمحت." }
          ]
        },
        {
          kind: "tip",
          title: "le مع الأكل بشكل عام",
          text: "لو بتتكلم عن نوع الأكل بشكل عام، بتستخدم le أو la: J'aime le poulet، يعني بحب الفراخ عمومًا، مش فرخة معينة. ونفس الحاجة مع la viande وle riz."
        },
        {
          kind: "tip",
          title: "du وde la للكمية",
          text: "لو بتتكلم عن كمية غير محددة، بتستخدم du مع المذكر وde la مع المؤنث: je mange du pain، je bois de l'eau. ودي نفس اللي خدناها في درس المطعم."
        },
        {
          kind: "tip",
          title: "في النفي du بتبقى de",
          text: "لو نفيته، du وde la وdes كلهم بيبقوا de: Je mange du pain تبقى Je ne mange pas de pain. وقبل حرف صائت de بتبقى d': je ne bois pas d'eau. أما le وla وles فبيفضلوا زي ما هم: Je n'aime pas le café."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "بحب الفراخ والرز", fr: "J'aime le poulet et le riz." },
            { ar: "مش باكل لحمة", fr: "Je ne mange pas de viande." },
            { ar: "عايز عيش؟", fr: "Tu veux du pain ?" },
            { ar: "بشرب ماية", fr: "Je bois de l'eau." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "le pain", ar: "العيش"},
            { fr: "le fromage", ar: "الجبنة"},
            { fr: "la viande", ar: "اللحمة"},
            { fr: "le poisson", ar: "السمك"},
            { fr: "le lait", ar: "اللبن"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«الجبنة» بالفرنساوي:",
          options: ["le fromage", "le pain"],
          answer: 0,
          why: "le fromage = الجبنة، le pain = العيش."
        },
        {
          type: "mcq",
          q: "«بحب الفراخ» (بشكل عام):",
          options: ["J'aime le poulet", "J'aime du poulet"],
          answer: 0,
          why: "الحب بشكل عام بياخد le."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «بشرب ماية».",
          answers: ["je bois de l'eau", "je bois de leau"],
          why: "Je bois de l'eau — de l قبل متحرك."
        },
        {
          type: "mcq",
          q: "نفي «Je mange du pain»:",
          options: ["Je ne mange pas de pain", "Je ne mange pas du pain"],
          answer: 0,
          why: "في النفي du بتبقى de."
        },
        {
          type: "mcq",
          q: "«الرز» بالفرنساوي:",
          options: ["le riz", "le lait"],
          answer: 0,
          why: "le riz = الرز، le lait = اللبن."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «بحب الفاكهة».",
          tokens: ["fruits", "J'aime", "les"],
          answer: "J'aime les fruits",
          why: "J'aime + les fruits."
        },
        {
          type: "mcq",
          q: "الكمية مع «viande» (مؤنث):",
          options: ["de la viande", "du viande"],
          answer: 0,
          why: "de la مع المؤنث."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «عايز عيش؟»",
          answers: ["tu veux du pain", "tu veux du pain ?"],
          why: "Tu veux du pain ? — du للمذكر."
        },
        {
          type: "match",
          q: "اربط كل كلمة بالترجمة بتاعتها.", why: "أسماء الأكل بتاخد أداة: le poulet، وles légumes للجمع.",
          pairs: [
            { fr: "le poulet", ar: "الفراخ" },
            { fr: "le poisson", ar: "السمك" },
            { fr: "les légumes", ar: "الخضار" },
            { fr: "le sel", ar: "الملح" }
          ]
        },
        {
          type: "mcq",
          q: "«مش باكل لحمة»:",
          options: ["Je ne mange pas de viande", "Je ne mange pas la viande"],
          answer: 0,
          why: "في النفي بنقول de، والاتنين مفهومين بس de هي الصح في القاعدة."
        }
      ]
    },
    {
      n: 15,
      title: "البيت والأوضة",
      goal: "تسمّي أجزاء البيت والأثاث، وتوصف بيتك، وتستخدم il y a وحروف المكان صح.",
      goals: [
        "تسمّي 12 حاجة من البيت والأثاث",
        "توصف بيتك بـ il y a وest",
        "تستخدم dans وsur وsous صح"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«مش باكل لحمة»:",
          options: ["Je ne mange pas de viande", "Je ne mange pas du viande"],
          answer: 0,
          why: "في النفي du بتبقى de."
        },
        {
          type: "mcq",
          q: "«بحب الفراخ» (بشكل عام):",
          options: ["J'aime le poulet", "J'aime du poulet"],
          answer: 0,
          why: "الحب بشكل عام بياخد le."
        },
        {
          type: "mcq",
          q: "«بشرب ماية»:",
          options: ["Je bois de l'eau", "Je bois du eau"],
          answer: 0,
          why: "قبل حرف متحرك du بتبقى de l'."
        }
      ],
      homework: {
        tasks: [
          "اكتب 6 حاجات في أوضتك بالفرنساوي، وحدد مكان كل حاجة بـ dans أو sur أو sous.",
          "اكتب 4 جمل عن بيتك بـ il y a، وجملتين بـ est.",
          "سجّل نفسك وانت بتوصف بيتك لصاحبك في 40 ثانية، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: شقتي",
        fr: "J'habite dans un appartement à Paris. Il y a deux chambres, un salon et une cuisine. Ma chambre est petite. Il y a un lit et une table. La cuisine est grande, et il y a un frigo. J'aime ma maison.",
        ar: "بسكن في شقة في باريس. فيها أوضتين وصالة ومطبخ. أوضتي صغيرة. فيها سرير وترابيزة. المطبخ كبير، وفيه تلاجة. بحب بيتي.",
        words: [
          { fr: "j'habite", ar: "بسكن" },
          { fr: "la chambre", ar: "الأوضة" },
          { fr: "la cuisine", ar: "المطبخ" },
          { fr: "le lit", ar: "السرير" },
          { fr: "grand", ar: "كبير" },
          { fr: "petit", ar: "صغير" }
        ],
        questions: [
          {
            type: "mcq",
            q: "ساكن في إيه؟",
            options: ["شقة", "بيت لوحده", "أوضة في فندق"],
            answer: 0,
            why: "J'habite dans un appartement = بسكن في شقة."
          },
          {
            type: "mcq",
            q: "فيه كام أوضة نوم؟",
            options: ["اتنين", "واحدة", "تلاتة"],
            answer: 0,
            why: "deux chambres = أوضتين."
          },
          {
            type: "mcq",
            q: "المطبخ كبير ولا صغير؟",
            options: ["كبير", "صغير"],
            answer: 0,
            why: "La cuisine est grande = المطبخ كبير."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «السرير» (بالأداة).",
            answers: ["le lit"],
            why: "le lit = السرير."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "البيت أول حاجة بتوصفها",
          lines: [
            "لما تتعرف على حد في فرنسا، بعد الاسم والعيلة بييجي سؤال البيت: ساكن فين، وإيه شكل المكان.",
            "وفي الفرنساوي فيه فرق مهم بين حاجتين: إنك تقول فيه إيه (il y a)، وإنك توصف حاجة (est). الفرق ده هو نص الدرس."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للبيت والأثاث",
          words: [
            { fr: "la maison", ar: "البيت"},
            { fr: "l'appartement", ar: "الشقة"},
            { fr: "la chambre", ar: "الأوضة"},
            { fr: "la cuisine", ar: "المطبخ"},
            { fr: "le salon", ar: "الصالة"},
            { fr: "la salle de bain", ar: "الحمام"},
            { fr: "la porte", ar: "الباب"},
            { fr: "la fenêtre", ar: "الشباك"},
            { fr: "le lit", ar: "السرير"},
            { fr: "la table", ar: "الترابيزة"},
            { fr: "la chaise", ar: "الكرسي"},
            { fr: "le frigo", ar: "التلاجة"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل عن البيت",
          lines: [
            { fr: "J'habite dans un appartement.", ar: "بسكن في شقة." },
            { fr: "Mon appartement a deux chambres.", ar: "شقتي فيها أوضتين." },
            { fr: "La cuisine est petite.", ar: "المطبخ صغير." },
            { fr: "Il y a une table dans le salon.", ar: "فيه ترابيزة في الصالة." }
          ]
        },
        {
          kind: "tip",
          title: "il y a يعني «فيه»",
          text: "il y a بتقول إن فيه حاجة موجودة، من غير ما تقول مين صاحبها: Il y a un lit، فيه سرير. ولو عايز توصف الحاجة نفسها، بتستخدم est: Le lit est grand، السرير كبير."
        },
        {
          kind: "tip",
          title: "dans وsur وsous",
          text: "dans يعني جوه: dans la chambre. sur يعني على (ملامس للسطح): sur la table. sous يعني تحت: sous le lit. ودول تلات كلمات هتحتاجهم في أي وصف مكان."
        },
        {
          kind: "tip",
          title: "chez moi وà la maison",
          text: "chez moi معناها عندي في بيتي: Je suis chez moi. وà la maison معناها في البيت بشكل عام: Je suis à la maison. الاتنين صح، بس chez moi أقرب وأدفأ في الكلام."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "بسكن في شقة", fr: "J'habite dans un appartement." },
            { ar: "شقتي فيها أوضتين", fr: "Mon appartement a deux chambres." },
            { ar: "المطبخ صغير", fr: "La cuisine est petite." },
            { ar: "فيه ترابيزة في الصالة", fr: "Il y a une table dans le salon." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "la chambre", ar: "الأوضة"},
            { fr: "la fenêtre", ar: "الشباك"},
            { fr: "la chaise", ar: "الكرسي"},
            { fr: "le lit", ar: "السرير"},
            { fr: "la salle de bain", ar: "الحمام"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«الأوضة» بالفرنساوي:",
          options: ["la chambre", "la chaise"],
          answer: 0,
          why: "la chambre = الأوضة، la chaise = الكرسي."
        },
        {
          type: "mcq",
          q: "«فيه سرير في الأوضة»:",
          options: ["Il y a un lit dans la chambre", "Le lit est dans la chambre"],
          answer: 0,
          why: "il y a بتقول إن فيه حاجة موجودة."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «المطبخ» (بالأداة).",
          answers: ["la cuisine"],
          why: "la cuisine = المطبخ."
        },
        {
          type: "mcq",
          q: "«الكتاب فوق الترابيزة»:",
          options: ["sur la table", "sous la table"],
          answer: 0,
          why: "sur = فوق على السطح، sous = تحت."
        },
        {
          type: "mcq",
          q: "«بسكن في شقة»:",
          options: ["J'habite dans un appartement", "Je suis un appartement"],
          answer: 0,
          why: "habiter = يسكن، وبيتقال مع dans."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «شقتي فيها أوضتين».",
          tokens: ["chambres", "Mon", "deux", "appartement", "a"],
          answer: "Mon appartement a deux chambres",
          why: "Mon appartement + a + deux chambres."
        },
        {
          type: "mcq",
          q: "«الشباك» بالفرنساوي:",
          options: ["la fenêtre", "la porte"],
          answer: 0,
          why: "la fenêtre = الشباك، la porte = الباب."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «التلاجة» (بالأداة).",
          answers: ["le frigo"],
          why: "le frigo = التلاجة."
        },
        {
          type: "match",
          q: "اختار لكل كلمة معناها الصح.", why: "أوض البيت: la cuisine وla salle de bain مؤنث، وle salon وle lit مذكر.",
          pairs: [
            { fr: "la cuisine", ar: "المطبخ" },
            { fr: "le salon", ar: "الصالة" },
            { fr: "le lit", ar: "السرير" },
            { fr: "la salle de bain", ar: "الحمام" }
          ]
        },
        {
          type: "mcq",
          q: "«المطبخ صغير»:",
          options: ["La cuisine est petite", "La cuisine a petite"],
          answer: 0,
          why: "الوصف بـ est، والصفة بتطابق المؤنث: petite."
        }
      ]
    },
    {
      n: 16,
      title: "الاتجاهات والمدينة",
      goal: "تسأل عن مكان في المدينة، وتفهم الرد، وتدي إرشادات بسيطة.",
      goals: [
        "تسمّي 12 حاجة من المدينة والأماكن",
        "تسأل «فين…؟» بـ Où est وOù sont",
        "تدي إرشاد وتفهمه: يمين، شمال، على طول، وقريب/بعيد"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«فيه سرير في الأوضة»:",
          options: ["Il y a un lit dans la chambre", "Le lit est dans la chambre"],
          answer: 0,
          why: "il y a بتقول إن فيه حاجة موجودة."
        },
        {
          type: "mcq",
          q: "«الكرسي تحت الترابيزة»:",
          options: ["sous la table", "sur la table"],
          answer: 0,
          why: "sous = تحت، sur = فوق."
        },
        {
          type: "mcq",
          q: "«أوضتي» (chambre مؤنث):",
          options: ["ma chambre", "mon chambre"],
          answer: 0,
          why: "chambre مؤنث، فبتاخد ma."
        }
      ],
      homework: {
        tasks: [
          "اكتب 5 جمل تسأل فيها عن مكان 5 حاجات مختلفة في مدينتك.",
          "اكتب إرشادات من بيتك للمخبز: يمين، شمال، على طول، بـ tournez وallez.",
          "سجّل نفسك وانت بتدي حد إرشادات للوصول للمحطة، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: فين المحطة؟",
        fr: "Excusez-moi, où est la gare ? Allez tout droit, puis tournez à droite. C'est loin ? Non, c'est près d'ici, cinq minutes à pied. Merci beaucoup. Il y a une pharmacie près de la gare ? Oui, à gauche.",
        ar: "لو سمحت، فين المحطة؟ امشي على طول، وبعدها تاخد يمين. بعيدة؟ لا، قريبة من هنا، خمس دقايق على رجليك. شكرًا جزيلًا. فيه صيدلية قريبة من المحطة؟ آه، على الشمال.",
        words: [
          { fr: "la gare", ar: "المحطة" },
          { fr: "tout droit", ar: "على طول" },
          { fr: "à droite", ar: "على اليمين" },
          { fr: "à gauche", ar: "على الشمال" },
          { fr: "loin", ar: "بعيد" },
          { fr: "près", ar: "قريب" }
        ],
        questions: [
          {
            type: "mcq",
            q: "المحطة بعيدة؟",
            options: ["لا، قريبة", "آه، بعيدة جدًا"],
            answer: 0,
            why: "C'est près d'ici = قريبة من هنا."
          },
          {
            type: "mcq",
            q: "بعد «على طول» بيعمل إيه؟",
            options: ["لف يمين", "لف شمال"],
            answer: 0,
            why: "puis tournez à droite = وبعدها لف يمين."
          },
          {
            type: "mcq",
            q: "الصيدلية فين؟",
            options: ["على الشمال", "على اليمين"],
            answer: 0,
            why: "à gauche = على الشمال."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «على طول».",
            answers: ["tout droit"],
            why: "tout droit = على طول."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "لما تحتاج تسأل عن طريق",
          lines: [
            "في أي مدينة جديدة، أول موقف بتحتاج فيه الفرنساوي هو إنك تسأل عن مكان: المحطة، الصيدلية، الفندق.",
            "والحلو إن الأسئلة دي قصيرة ومكررة، والردود برضه قصيرة، فمش محتاج كلام كتير عشان توصل."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للمدينة والاتجاهات",
          words: [
            { fr: "la rue", ar: "الشارع"},
            { fr: "la ville", ar: "المدينة"},
            { fr: "la gare", ar: "المحطة"},
            { fr: "la station", ar: "محطة المترو"},
            { fr: "l'hôtel", ar: "الفندق"},
            { fr: "la banque", ar: "البنك"},
            { fr: "la pharmacie", ar: "الصيدلية"},
            { fr: "le supermarché", ar: "السوبر ماركت"},
            { fr: "à droite", ar: "على اليمين"},
            { fr: "à gauche", ar: "على الشمال"},
            { fr: "tout droit", ar: "على طول"},
            { fr: "près d'ici", ar: "قريب من هنا"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل للسؤال عن الطريق",
          lines: [
            { fr: "Où est la gare ?", ar: "فين المحطة؟" },
            { fr: "Tournez à droite.", ar: "لف يمين." },
            { fr: "C'est loin ?", ar: "بعيد؟" },
            { fr: "C'est près d'ici.", ar: "قريب من هنا." }
          ]
        },
        {
          kind: "tip",
          title: "Où est وOù sont",
          text: "لما تسأل عن مكان حاجة واحدة، بتقول Où est: Où est la gare ? ولو بتسأل عن أكتر من حاجة، بتقول Où sont: Où sont les toilettes ? والفرق ده نفس فرق est وsont اللي خدناه."
        },
        {
          kind: "tip",
          title: "الأمر مع vous",
          text: "الإرشادات بتتقال بصيغة الأمر مع vous، يعني من غير ما تقول vous: Tournez، لف. Allez، روح. Prenez، خد (وسيلة مواصلات). ودي أسهل صيغة أمر، لأن الفعل تقريبًا زي ما هو."
        },
        {
          kind: "tip",
          title: "à مع الأماكن",
          text: "à droite وà gauche ثابتين. ولو عايز تقول «في البنك» أو «للبنك»، à بتتجوز مع الأداة: à + le = au، زي au supermarché. وà + la = à la، زي à la banque. وقبل متحرك à l'، زي à l'hôtel."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "فين المحطة؟", fr: "Où est la gare ?" },
            { ar: "لف يمين", fr: "Tournez à droite." },
            { ar: "بعيد؟", fr: "C'est loin ?" },
            { ar: "قريب من هنا", fr: "C'est près d'ici." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "la gare", ar: "المحطة"},
            { fr: "à gauche", ar: "على الشمال"},
            { fr: "à droite", ar: "على اليمين"},
            { fr: "tout droit", ar: "على طول"},
            { fr: "la pharmacie", ar: "الصيدلية"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«فين المحطة؟»:",
          options: ["Où est la gare ?", "Qui est la gare ?"],
          answer: 0,
          why: "Où = فين، Qui = مين."
        },
        {
          type: "mcq",
          q: "«على الشمال»:",
          options: ["à gauche", "à droite"],
          answer: 0,
          why: "à gauche = شمال، à droite = يمين."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الصيدلية» (بالأداة).",
          answers: ["la pharmacie"],
          why: "la pharmacie = الصيدلية."
        },
        {
          type: "mcq",
          q: "«فين محطة المترو؟» (سؤال عن مكان):",
          options: ["Où est la station ?", "Quand est la station ?"],
          answer: 0,
          why: "Où للسؤال عن المكان، Quand للوقت."
        },
        {
          type: "mcq",
          q: "«للسوبر ماركت» (à + le):",
          options: ["au supermarché", "à le supermarché"],
          answer: 0,
          why: "à + le = au."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «لف يمين».",
          tokens: ["droite", "Tournez", "à"],
          answer: "Tournez à droite",
          why: "Tournez + à droite."
        },
        {
          type: "mcq",
          q: "«بعيد» بالفرنساوي:",
          options: ["loin", "près"],
          answer: 0,
          why: "loin = بعيد، près = قريب."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «على طول».",
          answers: ["tout droit"],
          why: "tout droit = على طول."
        },
        {
          type: "match",
          q: "وصّل الكلمات بمعانيها.", why: "l' بتحل محل le/la قبل حرف متحرك: l'hôtel — والباقي حسب النوع.",
          pairs: [
            { fr: "la gare", ar: "المحطة" },
            { fr: "la banque", ar: "البنك" },
            { fr: "l'hôtel", ar: "الفندق" },
            { fr: "la rue", ar: "الشارع" }
          ]
        },
        {
          type: "mcq",
          q: "«فين الحمامات؟» (جمع):",
          options: ["Où sont les toilettes ?", "Où est les toilettes ?"],
          answer: 0,
          why: "الجمع بياخد sont."
        }
      ]
    },
    {
      n: 17,
      title: "التسوّق والمقاسات",
      goal: "تشتري حاجة، وتسأل عن السعر والمقاس، وتقول رأيك في السعر.",
      goals: [
        "تسمّي 12 حاجة من التسوّق",
        "تسأل عن السعر والمقاس بـ combien وquelle taille",
        "تستخدم trop وassez وتقول رأيك في السعر"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«فين المحطة؟»:",
          options: ["Où est la gare ?", "Où sont la gare ?"],
          answer: 0,
          why: "المفرد بياخد est."
        },
        {
          type: "mcq",
          q: "«على الشمال»:",
          options: ["à gauche", "à droite"],
          answer: 0,
          why: "à gauche = شمال."
        },
        {
          type: "mcq",
          q: "«للسوبر ماركت» (à + le):",
          options: ["au supermarché", "à le supermarché"],
          answer: 0,
          why: "à + le = au."
        }
      ],
      homework: {
        tasks: [
          "اكتب 5 جمل تسأل فيها عن سعر 5 حاجات في محل.",
          "اكتب حوار قصير في محل هدوم: مقاسك، تجرب، السعر، وقرار.",
          "سجّل نفسك وانت بتشتري جزمة، وتسأل عن المقاس والسعر، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: في المحل",
        fr: "Bonjour, je cherche une chemise. Quelle taille faites-vous ? Je fais du 40. Voilà. Je peux essayer ? Oui, la cabine est là. C'est combien ? Trente euros. C'est un peu cher, mais je la prends.",
        ar: "صباح الخير، بدور على قميص. مقاسك إيه؟ مقاسي 40. اتفضل. أقدر أقيس؟ آه، غرفة القياس هناك. بكام؟ تلاتين يورو. غالية شوية، بس هاخدها.",
        words: [
          { fr: "je cherche", ar: "بدور على" },
          { fr: "la taille", ar: "المقاس" },
          { fr: "essayer", ar: "يجرّب" },
          { fr: "combien", ar: "بكام" },
          { fr: "cher", ar: "غالي" },
          { fr: "je la prends", ar: "هاخدها" }
        ],
        questions: [
          {
            type: "mcq",
            q: "بيدور على إيه؟",
            options: ["قميص", "بنطلون", "جزمة"],
            answer: 0,
            why: "une chemise = قميص."
          },
          {
            type: "mcq",
            q: "مقاسه كام؟",
            options: ["40", "30", "44"],
            answer: 0,
            why: "Je fais du 40 = مقاسي 40."
          },
          {
            type: "mcq",
            q: "السعر كام؟",
            options: ["تلاتين يورو", "تلاتاشر يورو", "مية يورو"],
            answer: 0,
            why: "Trente euros = تلاتين يورو."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «بكام؟»",
            answers: ["c'est combien", "combien"],
            why: "C'est combien ? = بكام؟"
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "التسوّق مش محتاج كلام كتير",
          lines: [
            "في المحل، الكلام بيتكرر: بدور على حاجة، مقاسك إيه، ممكن أجرّب، وبكام ده.",
            "ولو عرفت الأربع جمل دول، تقدر تشتري أي حاجة، لأن الباقي إشارات وأرقام."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للتسوّق",
          words: [
            { fr: "le magasin", ar: "المحل"},
            { fr: "le marché", ar: "السوق"},
            { fr: "le prix", ar: "السعر"},
            { fr: "l'argent", ar: "الفلوس"},
            { fr: "la carte", ar: "الكارت"},
            { fr: "la taille", ar: "المقاس (هدوم)"},
            { fr: "la pointure", ar: "مقاس الجزمة"},
            { fr: "les soldes", ar: "التخفيضات"},
            { fr: "la caisse", ar: "الكاشير"},
            { fr: "le vêtement", ar: "الهدوم"},
            { fr: "la chemise", ar: "القميص"},
            { fr: "le pantalon", ar: "البنطلون"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل في المحل",
          lines: [
            { fr: "Combien ça coûte ?", ar: "بكام ده؟" },
            { fr: "Quelle taille faites-vous ?", ar: "مقاسك إيه؟" },
            { fr: "Je peux essayer ?", ar: "ممكن أجرّب؟" },
            { fr: "C'est trop cher.", ar: "ده غالي أوي." }
          ]
        },
        {
          kind: "tip",
          title: "combien يعني كام",
          text: "combien ça coûte معناها بكام ده. ولو عايز تسأل عن عدد، بتقول combien de: combien de chemises ? يعني كام قميص. ونفس الكلمة ليها استخدامين."
        },
        {
          kind: "tip",
          title: "taille وpointure",
          text: "taille للهدوم، وpointure للجزم. ولما تقول مقاسك، بتقول je fais du 40، يعني مقاسي 40. ودي جملة ثابتة، خدها زي ما هي."
        },
        {
          kind: "tip",
          title: "trop وassez",
          text: "trop معناها أكتر من اللازم: trop cher، غالي أوي. assez معناها كفاية: assez grand، كبير كفاية. ولو عايز تقول أرخص، بتقول moins cher. التلاتة دول بيخلوا كلامك فيه رأي، مش أرقام بس."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "بكام ده؟", fr: "Combien ça coûte ?" },
            { ar: "مقاسك إيه؟", fr: "Quelle taille faites-vous ?" },
            { ar: "ممكن أجرّب؟", fr: "Je peux essayer ?" },
            { ar: "ده غالي أوي", fr: "C'est trop cher." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "le magasin", ar: "المحل"},
            { fr: "la chemise", ar: "القميص"},
            { fr: "les soldes", ar: "التخفيضات"},
            { fr: "la pointure", ar: "مقاس الجزمة"},
            { fr: "le prix", ar: "السعر"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«بكام ده؟»:",
          options: ["Combien ça coûte ?", "Comment ça va ?"],
          answer: 0,
          why: "Combien ça coûte = بكام، Comment ça va = إزيك."
        },
        {
          type: "mcq",
          q: "مقاس الجزمة بيتقال بـ:",
          options: ["la pointure", "la taille"],
          answer: 0,
          why: "pointure للجزم، taille للهدوم."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «القميص» (بالأداة).",
          answers: ["la chemise"],
          why: "la chemise = القميص."
        },
        {
          type: "mcq",
          q: "«ممكن أجرّب؟»:",
          options: ["Je peux essayer ?", "Je peux manger ?"],
          answer: 0,
          why: "essayer = يجرّب. في المحل: Je peux essayer ? = ممكن أجرّب؟"
        },
        {
          type: "mcq",
          q: "«غالي أوي»:",
          options: ["trop cher", "assez cher"],
          answer: 0,
          why: "trop = أكتر من اللازم."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «مقاسي 40».",
          tokens: ["40", "Je", "du", "fais"],
          answer: "Je fais du 40",
          why: "Je fais + du + المقاس."
        },
        {
          type: "mcq",
          q: "«التخفيضات» بالفرنساوي:",
          options: ["les soldes", "les prix"],
          answer: 0,
          why: "les soldes = التخفيضات."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «السوق» (بالأداة).",
          answers: ["le marché", "le marche"],
          why: "le marché = السوق."
        },
        {
          type: "match",
          q: "وصّل الكلمة الفرنساوي بمعناها العربي.", why: "في المحل: le magasin هو المحل، وla caisse الكاشير، وl'argent الفلوس.",
          pairs: [
            { fr: "le magasin", ar: "المحل" },
            { fr: "la caisse", ar: "الكاشير" },
            { fr: "l'argent", ar: "الفلوس" },
            { fr: "le pantalon", ar: "البنطلون" }
          ]
        },
        {
          type: "mcq",
          q: "«مقاسك إيه؟»:",
          options: ["Quelle taille faites-vous ?", "Quel prix faites-vous ?"],
          answer: 0,
          why: "taille = المقاس."
        }
      ]
    },
    {
      n: 18,
      title: "الهوايات والوقت الحر",
      goal: "تتكلم عن هواياتك، وتسأل حد عن وقته الحر، وتستخدم jouer وfaire صح.",
      goals: [
        "تسمّي 12 هواية ونشاط",
        "تسأل وتجاوب عن الوقت الحر",
        "تفرّق بين jouer à وfaire du"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 13,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«بكام ده؟»:",
          options: ["Combien ça coûte ?", "Combien de temps ?"],
          answer: 0,
          why: "Combien ça coûte = بكام."
        },
        {
          type: "mcq",
          q: "«ممكن أجرّب؟»:",
          options: ["Je peux essayer ?", "Je peux manger ?"],
          answer: 0,
          why: "essayer = يجرّب. في المحل: Je peux essayer ? = ممكن أجرّب؟"
        },
        {
          type: "mcq",
          q: "«غالي أوي»:",
          options: ["trop cher", "assez cher"],
          answer: 0,
          why: "trop = أكتر من اللازم."
        }
      ],
      homework: {
        tasks: [
          "اكتب 5 هوايات بتحبها و5 مش بتحبها، بـ j'aime وje n'aime pas.",
          "اكتب 4 جمل عن ويك إندك المعتاد بـ faire du وjouer au.",
          "سجّل نفسك وانت بتسأل صاحبك عن هواياته وتجاوب، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: وقت فراغي",
        fr: "Le week-end, j'aime faire du vélo et jouer au football. Je fais de la musique aussi. Je ne regarde pas beaucoup la télé. Mon ami aime la lecture et le dessin. Le soir, nous écoutons de la musique ensemble.",
        ar: "في الويك إند بحب أركب عجلة وألعب كورة. بعمل مزيكا كمان. مش بتفرج على التليفزيون كتير. صاحبي بيحب القراية والرسم. بالليل بنسمع مزيكا مع بعض.",
        words: [
          { fr: "le week-end", ar: "الويك إند" },
          { fr: "faire du vélo", ar: "يركب عجلة" },
          { fr: "jouer au football", ar: "يلعب كورة" },
          { fr: "la lecture", ar: "القراية" },
          { fr: "le dessin", ar: "الرسم" },
          { fr: "écouter", ar: "يسمع" }
        ],
        questions: [
          {
            type: "mcq",
            q: "بيعمل إيه في الويك إند؟",
            options: ["عجلة وكورة", "قراية ورسم", "سباحة وجري"],
            answer: 0,
            why: "faire du vélo et jouer au football."
          },
          {
            type: "mcq",
            q: "بيتفرج على التليفزيون كتير؟",
            options: ["لا، مش كتير", "آه، كتير"],
            answer: 0,
            why: "Je ne regarde pas beaucoup la télé."
          },
          {
            type: "mcq",
            q: "صاحبه بيحب إيه؟",
            options: ["القراية والرسم", "الكورة والعجلة"],
            answer: 0,
            why: "la lecture et le dessin."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «الرسم» (بالأداة).",
            answers: ["le dessin"],
            why: "le dessin = الرسم."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "الهواية أسهل موضوع للكلام",
          lines: [
            "لما تتعرف على حد، بعد الاسم والشغل بييجي سؤال الهوايات: بتعمل إيه في وقتك؟",
            "والموضوع ده أفعاله قليلة: aimer، faire، jouer — والتلاتة دول بيغطوا معظم الكلام عن الهوايات."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للهوايات",
          words: [
            { fr: "le sport", ar: "الرياضة"},
            { fr: "le football", ar: "الكورة"},
            { fr: "la musique", ar: "المزيكا"},
            { fr: "le film", ar: "الفيلم"},
            { fr: "la lecture", ar: "القراية"},
            { fr: "la marche", ar: "المشي"},
            { fr: "le vélo", ar: "العجلة"},
            { fr: "la natation", ar: "السباحة"},
            { fr: "le jeu", ar: "اللعبة"},
            { fr: "le dessin", ar: "الرسم"},
            { fr: "la photo", ar: "التصوير"},
            { fr: "le voyage", ar: "السفر"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل عن الوقت الحر",
          lines: [
            { fr: "Qu'est-ce que tu fais le week-end ?", ar: "بتعمل إيه في الويك إند؟" },
            { fr: "J'aime jouer au football.", ar: "بحب ألعب كورة." },
            { fr: "Je fais du vélo.", ar: "بركب عجلة." },
            { fr: "Je ne regarde pas beaucoup la télé.", ar: "مش بتفرج على التليفزيون كتير." }
          ]
        },
        {
          kind: "tip",
          title: "jouer à للرياضات والألعاب",
          text: "الرياضة واللعبة بتاخد jouer à: jouer au football، jouer au tennis. وخد بالك، à + le = au، فبتقول au مش à le. ولو اللعبة مؤنث، بتبقى à la: jouer à la pétanque (لعبة الكور المغربي)."
        },
        {
          kind: "tip",
          title: "faire du للأنشطة",
          text: "الأنشطة اللي مش ألعاب بتاخد faire du أو faire de la: faire du vélo، faire de la natation، faire de la musique. ودي القاعدة اللي خدناها في الأكل، بس هنا مع الأنشطة."
        },
        {
          kind: "tip",
          title: "السؤال عن الهواية",
          text: "أشهر سؤال: Qu'est-ce que tu fais le week-end ? يعني بتعمل إيه في الويك إند. ولو عايز تسأل بشكل أسهل: Tu aimes le sport ? يعني بتحب الرياضة؟ وردها آه أو لأ، وده أسهل في البداية."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "بتعمل إيه في الويك إند؟", fr: "Qu'est-ce que tu fais le week-end ?" },
            { ar: "بحب ألعب كورة", fr: "J'aime jouer au football." },
            { ar: "بركب عجلة", fr: "Je fais du vélo." },
            { ar: "مش بتفرج على التليفزيون كتير", fr: "Je ne regarde pas beaucoup la télé." }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "le vélo", ar: "العجلة"},
            { fr: "le jeu", ar: "اللعبة"},
            { fr: "la natation", ar: "السباحة"},
            { fr: "le dessin", ar: "الرسم"},
            { fr: "le voyage", ar: "السفر"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«بحب ألعب كورة»:",
          options: ["J'aime jouer au football", "J'aime faire du football"],
          answer: 0,
          why: "الرياضة بتاخد jouer au."
        },
        {
          type: "mcq",
          q: "«بركب عجلة»:",
          options: ["Je fais du vélo", "Je joue au vélo"],
          answer: 0,
          why: "النشاط بياخد faire du."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «المزيكا» (بالأداة).",
          answers: ["la musique"],
          why: "la musique = المزيكا."
        },
        {
          type: "mcq",
          q: "«بتعمل إيه في الويك إند؟»:",
          options: ["Qu'est-ce que tu fais le week-end ?", "Où est le week-end ?"],
          answer: 0,
          why: "Qu'est-ce que = إيه."
        },
        {
          type: "mcq",
          q: "«السباحة» بالفرنساوي:",
          options: ["la natation", "la marche"],
          answer: 0,
          why: "la natation = السباحة، la marche = المشي."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «بحب القراية».",
          tokens: ["lecture", "J'aime", "la"],
          answer: "J'aime la lecture",
          why: "J'aime + la lecture."
        },
        {
          type: "mcq",
          q: "«بلعب تنس» (à + le):",
          options: ["je joue au tennis", "je joue à le tennis"],
          answer: 0,
          why: "à + le = au."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الفيلم» (بالأداة).",
          answers: ["le film"],
          why: "le film = الفيلم."
        },
        {
          type: "match",
          q: "آخر تمرين وصل: كل كلمة ومعناها.", why: "أسماء الأنشطة غالبًا مذكرة: le vélo وle voyage وle dessin — ما عدا la photo.",
          pairs: [
            { fr: "le vélo", ar: "العجلة" },
            { fr: "la photo", ar: "التصوير" },
            { fr: "le voyage", ar: "السفر" },
            { fr: "le dessin", ar: "الرسم" }
          ]
        },
        {
          type: "mcq",
          q: "«بعمل مزيكا» (de la):",
          options: ["Je fais de la musique", "Je fais du musique"],
          answer: 0,
          why: "musique مؤنث، فبتاخد de la."
        }
      ]
    },
    {
      n: 19,
      title: "مواقف يومية",
      goal: "تتعامل في مواقف الحياة اليومية: ميعاد، دكتور، تليفون، واستمارة.",
      goals: [
        "تسمّي 12 كلمة من مواقف الحياة اليومية",
        "تحجز ميعاد وتقول إيه اللي بيوجعك",
        "تطلب بذوق بـ je voudrais وpouvez-vous"
      ],
      skills: ["كلام", "قراءة"],
      minutes: 14,
      video: { length: "قيد التسجيل", pending: !0, points: [] },
      segments: [],
      warmup: [
        {
          type: "mcq",
          q: "«بركب عجلة»:",
          options: ["Je fais du vélo", "Je joue au vélo"],
          answer: 0,
          why: "النشاط بياخد faire du."
        },
        {
          type: "mcq",
          q: "«بلعب كورة»:",
          options: ["Je joue au football", "Je fais du football"],
          answer: 0,
          why: "الرياضة بتاخد jouer au."
        },
        {
          type: "mcq",
          q: "«بعمل مزيكا» (مؤنث):",
          options: ["Je fais de la musique", "Je fais du musique"],
          answer: 0,
          why: "musique مؤنث، فبتاخد de la."
        }
      ],
      homework: {
        tasks: [
          "اكتب حوار في عيادة دكتور: تحجز ميعاد، تقول الوجع، وتشكر.",
          "اكتب 4 جمل تطلب فيها حاجة بذوق بـ je voudrais وpouvez-vous.",
          "سجّل نفسك وانت بتحجز ميعاد في التليفون، بصوت عالي."
        ]
      },
      reading: {
        title: "نص قصير: في عيادة الدكتور",
        fr: "Bonjour, je voudrais un rendez-vous, s'il vous plaît. Oui, à dix heures. J'ai mal à la tête depuis deux jours. Je vous écris une ordonnance. Pouvez-vous répéter, s'il vous plaît ? Merci beaucoup.",
        ar: "حوار بين مريض والدكتور:\nالمريض: صباح الخير، عايز أحجز ميعاد لو سمحت.\nالسكرتيرة: آه، الساعة عشرة.\nالمريض: عندي صداع من يومين.\nالدكتور: هكتبلك روشتة.\nالمريض: ممكن تعيد، لو سمحت؟ شكرًا جزيلًا.",
        words: [
          { fr: "un rendez-vous", ar: "ميعاد" },
          { fr: "je voudrais", ar: "عايز (بذوق)" },
          { fr: "j'ai mal à la tête", ar: "عندي صداع" },
          { fr: "l'ordonnance", ar: "الروشتة" },
          { fr: "répéter", ar: "يعيد" },
          { fr: "depuis", ar: "من (مدة)" }
        ],
        questions: [
          {
            type: "mcq",
            q: "بيحجز ميعاد الساعة كام؟",
            options: ["عشرة", "اتنين", "خمسة"],
            answer: 0,
            why: "à dix heures = الساعة عشرة."
          },
          {
            type: "mcq",
            q: "عنده وجع فين؟",
            options: ["راسه", "بطنه", "سنانه"],
            answer: 0,
            why: "mal à la tête = صداع."
          },
          {
            type: "mcq",
            q: "الوجع من إمتى؟",
            options: ["من يومين", "من أسبوع"],
            answer: 0,
            why: "depuis deux jours = من يومين."
          },
          {
            type: "input",
            q: "اكتب بالفرنسي: «عايز» (بذوق).",
            answers: ["je voudrais"],
            why: "je voudrais = عايز، بأدب."
          }
        ]
      },
      blocks: [
        {
          kind: "text",
          title: "المواقف اللي مش بتختارها",
          lines: [
            "فيه مواقف بتحصل من غير ما تجهز لها: تعب، تليفون، استمارة في مكتب. والفرنساوي فيها بسيط لو عرفت جمل قليلة.",
            "وفي الدرس ده هتتعلم أهم حاجة في المواقف دي: إزاي تطلب بذوق. لأن الأدب في الفرنساوي مش زيادة، هو اللي بيخلي الناس تساعدك."
          ]
        },
        {
          kind: "words",
          title: "12 كلمة للمواقف اليومية",
          words: [
            { fr: "le rendez-vous", ar: "الميعاد"},
            { fr: "le médecin", ar: "الدكتور"},
            { fr: "l'ordonnance", ar: "الروشتة"},
            { fr: "la douleur", ar: "الوجع"},
            { fr: "le téléphone", ar: "التليفون"},
            { fr: "le message", ar: "الرسالة"},
            { fr: "l'appel", ar: "المكالمة"},
            { fr: "la poste", ar: "البريد"},
            { fr: "le formulaire", ar: "الاستمارة"},
            { fr: "la signature", ar: "التوقيع"},
            { fr: "le travail", ar: "الشغل"},
            { fr: "l'aide", ar: "المساعدة"}
          ]
        },
        {
          kind: "dialogue",
          title: "4 جمل للمواقف",
          lines: [
            { fr: "J'ai un rendez-vous à dix heures.", ar: "عندي ميعاد الساعة عشرة." },
            { fr: "Je voudrais prendre un rendez-vous.", ar: "عايز أحجز ميعاد." },
            { fr: "J'ai mal à la tête.", ar: "عندي صداع." },
            { fr: "Pouvez-vous répéter, s'il vous plaît ?", ar: "ممكن تعيد، لو سمحت؟" }
          ]
        },
        {
          kind: "tip",
          title: "rendez-vous وprendre",
          text: "rendez-vous معناها ميعاد، وبتتقال في الدكتور وفي الشغل وفي أي حجز. ولو عايز تحجز، بتقول prendre un rendez-vous. ولو عندك ميعاد جاهز، بتقول j'ai un rendez-vous."
        },
        {
          kind: "tip",
          title: "avoir mal à للوجع",
          text: "الوجع بيتقال بـ avoir mal à + العضو: mal à la tête، صداع. mal au ventre، وجع بطن، لأن à + le = au. mal aux dents، وجع سنان، لأن à + les = aux. فالقاعدة واحدة، والفرق في الأداة."
        },
        {
          kind: "tip",
          title: "الطلب بذوق",
          text: "je voudrais معناها كنت عايز / أطلب، وأكتر أدب من je veux. وpouvez-vous + الفعل معناها «ممكن تعمل…؟»، زي Pouvez-vous répéter. الاتنين دول هيفتحوا لك أي باب في فرنسا."
        },
        {
          kind: "say",
          title: "قولها من غير ما تبص",
          items: [
            { ar: "عندي ميعاد الساعة عشرة", fr: "J'ai un rendez-vous à dix heures." },
            { ar: "عايز أحجز ميعاد", fr: "Je voudrais prendre un rendez-vous." },
            { ar: "عندي صداع", fr: "J'ai mal à la tête." },
            { ar: "ممكن تعيد، لو سمحت؟", fr: "Pouvez-vous répéter, s'il vous plaît ?" }
          ]
        },
        {
          kind: "pron",
          title: "تدريب نطق بتقيّم فيه نفسك",
          items: [
            { fr: "le rendez-vous", ar: "الميعاد"},
            { fr: "le médecin", ar: "الدكتور"},
            { fr: "l'ordonnance", ar: "الروشتة"},
            { fr: "la douleur", ar: "الوجع"},
            { fr: "le formulaire", ar: "الاستمارة"}
          ]
        }
      ],
      exercises: [
        {
          type: "mcq",
          q: "«عايز أحجز ميعاد»:",
          options: ["Je voudrais prendre un rendez-vous", "Je veux prendre un rendez-vous"],
          answer: 0,
          why: "je voudrais أدب من je veux — الكلمة دي بتخلّي الطلب مؤدب."
        },
        {
          type: "mcq",
          q: "«عندي وجع بطن» (à + le):",
          options: ["J'ai mal au ventre", "J'ai mal à le ventre"],
          answer: 0,
          why: "à + le = au."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «الدكتور» (بالأداة).",
          answers: ["le médecin", "le medecin"],
          why: "le médecin = الدكتور."
        },
        {
          type: "mcq",
          q: "«ممكن تعيد؟»:",
          options: ["Pouvez-vous répéter ?", "Voulez-vous répéter ?"],
          answer: 0,
          why: "pouvez-vous = ممكن تعمل."
        },
        {
          type: "mcq",
          q: "«الروشتة» بالفرنساوي:",
          options: ["l'ordonnance", "la signature"],
          answer: 0,
          why: "l'ordonnance = الروشتة."
        },
        {
          type: "order",
          q: "رتّب الكلمات: «عندي ميعاد».",
          tokens: ["rendez-vous", "J'ai", "un"],
          answer: "J'ai un rendez-vous",
          why: "J'ai + un rendez-vous."
        },
        {
          type: "mcq",
          q: "«وجع سنان» (à + les):",
          options: ["mal aux dents", "mal à les dents"],
          answer: 0,
          why: "à + les = aux."
        },
        {
          type: "input",
          q: "اكتب بالفرنسي: «التليفون» (بالأداة).",
          answers: ["le téléphone", "le telephone"],
          why: "le téléphone = التليفون."
        },
        {
          type: "match",
          q: "وصّل كل كلمة بالمعنى بتاعها.", why: "rendez-vous معناها ميعاد محدد باتفاق، مش أي وقت.",
          pairs: [
            { fr: "le rendez-vous", ar: "الميعاد" },
            { fr: "la poste", ar: "البريد" },
            { fr: "le formulaire", ar: "الاستمارة" },
            { fr: "le travail", ar: "الشغل" }
          ]
        },
        {
          type: "mcq",
          q: "«عندي صداع»:",
          options: ["J'ai mal à la tête", "Je suis mal à la tête"],
          answer: 0,
          why: "الوجع بيتقال بـ avoir، مش être."
        }
      ]
    }
  ],
  fi = [
    {
      group: "u قصاد ou",
      note: "حرف u شفايف مدوّرة ومصفّرة. أما ou أطول، والشفايف مدوّرة أكتر، والصوت جاي من ورا.",
      items: [
        {
          type: "mcq",
          q: "اسمع: الكلمة اللي فيها u ولا ou؟",
          listen: "tu",
          options: ["tu", "tout"],
          answer: 0,
          why: "tu يعني إنت، وفيها u قصيرة. tout يعني كل حاجة، وفيها ou أطول."
        },
        {
          type: "mcq",
          q: "اسمع: الكلمة اللي فيها u ولا ou؟",
          listen: "roue",
          options: ["rue", "roue"],
          answer: 1,
          why: "roue يعني عجلة، وفيها ou. rue يعني شارع، وفيها u."
        },
        {
          type: "mcq",
          q: "اسمع: الكلمة اللي فيها u ولا ou؟",
          listen: "dessus",
          options: ["dessus", "dessous"],
          answer: 0,
          why: "dessus يعني فوق، وفيها u. dessous يعني تحت، وفيها ou."
        }
      ]
    },
    {
      group: "on / an / in",
      note: "التلاتة أصوات أنفية، والفرق بينهم في شكل البق والشفايف: on مدوّرة، an مفتوحة، in مدوّرة وضيقة.",
      items: [
        {
          type: "mcq",
          q: "اسمع: on ولا an؟",
          listen: "bon",
          options: ["bon", "banc"],
          answer: 0,
          why: "bon يعني كويس، وفيها on أنفية. banc يعني دكة، وفيها an مفتوحة."
        },
        {
          type: "mcq",
          q: "اسمع: on ولا an؟",
          listen: "sans",
          options: ["son", "sans"],
          answer: 1,
          why: "sans يعني من غير، وفيها an. son يعني بتاعه، وفيها on."
        },
        {
          type: "mcq",
          q: "اسمع: in ولا on؟",
          listen: "vin",
          options: ["vin", "vent"],
          answer: 0,
          why: "vin يعني نبيت، وفيها in. vent يعني ريح، وفيها an."
        }
      ]
    },
    {
      group: "الساكن في الآخر",
      note: "آخر الكلمة غالبًا صامت في المذكر، وبيتنطق في المؤنث.",
      items: [
        {
          type: "mcq",
          q: "اسمع: مذكر ولا مؤنث؟",
          listen: "petite",
          options: ["petit", "petite"],
          answer: 1,
          why: "petite بتنطق الـt في الآخر. petit الـt صامتة."
        },
        {
          type: "mcq",
          q: "اسمع: مذكر ولا مؤنث؟",
          listen: "grand",
          options: ["grand", "grande"],
          answer: 0,
          why: "grand الـd صامتة. grande بتنطق الـd."
        },
        {
          type: "mcq",
          q: "اسمع: مذكر ولا مؤنث؟",
          listen: "française",
          options: ["français", "française"],
          answer: 1,
          why: "française بتنطق الـs. français الـs صامتة."
        }
      ]
    },
    {
      group: "أصوات بتتلخبط",
      note: "beau فيها o مقفولة من غير أنف. bon فيها on أنفية. deux فيها eu. doux فيها ou.",
      items: [
        {
          type: "mcq",
          q: "اسمع: beau ولا bon؟",
          listen: "bon",
          options: ["beau", "bon"],
          answer: 1,
          why: "bon فيها on أنفية. beau فيها o مقفولة من غير أنف."
        },
        {
          type: "mcq",
          q: "اسمع: deux ولا doux؟",
          listen: "deux",
          options: ["deux", "doux"],
          answer: 0,
          why: "deux = اتنين، فيها eu. doux = ناعم، فيها ou."
        }
      ]
    }
  ],
  Lp = [
    { ch: "A a", name: "a", ipa: "/a/", ar: "آه" },
    { ch: "B b", name: "bé", ipa: "/be/", ar: "بيه" },
    { ch: "C c", name: "cé", ipa: "/se/", ar: "سيه" },
    { ch: "D d", name: "dé", ipa: "/de/", ar: "ديه" },
    { ch: "E e", name: "e", ipa: "/ə/", ar: "أُه خفيفة" },
    { ch: "F f", name: "effe", ipa: "/ɛf/", ar: "إف" },
    { ch: "G g", name: "gé", ipa: "/ʒe/", ar: "چيه" },
    { ch: "H h", name: "ache", ipa: "/aʃ/", ar: "آش" },
    { ch: "I i", name: "i", ipa: "/i/", ar: "إي" },
    { ch: "J j", name: "ji", ipa: "/ʒi/", ar: "چي" },
    { ch: "K k", name: "ka", ipa: "/ka/", ar: "كا" },
    { ch: "L l", name: "elle", ipa: "/ɛl/", ar: "إل" },
    { ch: "M m", name: "emme", ipa: "/ɛm/", ar: "إم" },
    { ch: "N n", name: "enne", ipa: "/ɛn/", ar: "إن" },
    { ch: "O o", name: "o", ipa: "/o/", ar: "أو" },
    { ch: "P p", name: "pé", ipa: "/pe/", ar: "پيه" },
    { ch: "Q q", name: "cu", ipa: "/ky/", ar: "كُو" },
    { ch: "R r", name: "erre", ipa: "/ɛʁ/", ar: "إغ من الزور" },
    { ch: "S s", name: "esse", ipa: "/ɛs/", ar: "إس" },
    { ch: "T t", name: "té", ipa: "/te/", ar: "تيه" },
    { ch: "U u", name: "u", ipa: "/y/", ar: "أُو مصفّرة" },
    { ch: "V v", name: "vé", ipa: "/ve/" },
    { ch: "W w", name: "double vé", ipa: "/dublə ve/" },
    { ch: "X x", name: "ixe", ipa: "/iks/", ar: "إكس" },
    { ch: "Y y", name: "i grec", ipa: "/iɡʁɛk/", ar: "إي جريك" },
    { ch: "Z z", name: "zède", ipa: "/zɛd/", ar: "زيد" }
  ],
  wo = [
    {
      title: "أصوات مركّبة",
      note: "حرفين أو تلاتة بيتنطقوا صوت واحد. دوس «اسمع» تسمع الصوت جوه كلمة حقيقية.",
      items: [
        { snd: "ou", ex: "roue", exAr: "عجلة" },
        { snd: "oi", ex: "moi", exAr: "أنا" },
        { snd: "au / eau", ex: "beau", exAr: "جميل" },
        { snd: "eu", ex: "deux", exAr: "اتنين" },
        { snd: "ui", ex: "huit", exAr: "تمانية" },
        { snd: "ch", ex: "chat", exAr: "قط" },
        { snd: "gn", ex: "montagne", exAr: "جبل" },
        { snd: "qu", ex: "quatre", exAr: "أربعة" },
        { snd: "ç", ex: "ça", exAr: "دي / كده" }
      ]
    },
    {
      title: "أصوات أنفية",
      note: "الصوت بيطلع من المناخير. الفرق بينهم في شكل البق والشفايف، مش في الحرف.",
      items: [
        { snd: "on", ex: "bon", exAr: "كويس" },
        { snd: "an", ex: "banc", exAr: "دكة" },
        { snd: "in", ex: "vin", exAr: "نبيت" }
      ]
    },
    {
      title: "حركات فوق الحروف",
      note: "الحركة بتغيّر نطق الحرف، مش شكله بس.",
      items: [
        { snd: "é", ex: "café", exAr: "قهوة" },
        { snd: "è / ê", ex: "mère", exAr: "أم" }
      ]
    }
  ],
  I = (e, n, t, r) => ({ type: "mcq", q: e, options: n, answer: t, why: r }),
  qs = [
    {
      id: "journee",
      level: "A1",
      reading: {
        title: "يومي",
        fr: "Je m'appelle Karim. Je me lève à sept heures. Je prends le petit déjeuner : du pain et du café. Après, je vais à l'école à pied. L'école est près de ma maison. À midi, je mange avec mes amis. Le soir, je rentre à la maison et je regarde la télévision. Je dors à onze heures.",
        ar: "اسمي كريم. بصحى الساعة سبعة. بفطر: عيش وقهوة. بعد كده، بروح المدرسة على رجلي. المدرسة قريبة من بيتي. الساعة 12، باكل مع أصحابي. بالليل، برجع البيت وبتفرج على التليفزيون. بنام الساعة 11.",
        words: [
          { fr: "je me lève", ar: "بصحى" },
          { fr: "le petit déjeuner", ar: "الفطار" },
          { fr: "à pied", ar: "على رجلي" },
          { fr: "près de", ar: "قريب من" },
          { fr: "je rentre", ar: "برجع" },
          { fr: "je dors", ar: "بنام" },
          { fr: "je m'appelle", ar: "اسمي" },
          { fr: "les amis", ar: "أصحابي" },
          { fr: "après", ar: "بعد كده" },
          { fr: "le café", ar: "قهوة" },
          { fr: "les heures", ar: "الساعات / الساعة" },
          { fr: "l'école", ar: "المدرسة" },
          { fr: "la maison", ar: "البيت" },
          { fr: "je mange", ar: "باكل" },
          { fr: "à midi", ar: "الساعة 12 / الضهر" },
          { fr: "onze", ar: "حداشر" },
          { fr: "le pain", ar: "عيش" },
          { fr: "sept", ar: "سبعة" },
          { fr: "avec", ar: "مع" },
          { fr: "je regarde", ar: "بتفرج على" },
          { fr: "la télévision", ar: "التليفزيون" },
          { fr: "je prends", ar: "باخد" },
          { fr: "le soir", ar: "بالليل" },
          { fr: "je vais", ar: "بروح" }
        ],
        questions: [
          I(
            "كريم بيصحى الساعة كام؟",
            ["سبعة", "عشرة", "حداشر"],
            0,
            "النص بيقول «à sept heures» يعني سبعة.",
          ),
          I(
            "بيروح المدرسة إزاي؟",
            ["بالعربية", "على رجليه", "بالأتوبيس"],
            1,
            "«à pied» يعني على رجلي.",
          ),
          I(
            "بيرجع البيت بيعمل إيه؟",
            ["بيتفرج على التليفزيون", "بيذاكر", "بيطبخ"],
            0,
            "«je regarde la télévision» يعني بتفرج على التليفزيون.",
          )
        ]
      }
    },
    {
      id: "famille",
      level: "A1",
      reading: {
        title: "عيلتي",
        fr: "J'habite au Caire avec ma famille. Mon père s'appelle Ahmed. Il travaille dans un bureau. Ma mère s'appelle Mona. Elle travaille dans une école. J'ai un frère et une sœur. Mon frère est petit, il a huit ans. Ma sœur est grande, elle a dix-sept ans. Nous sommes cinq à la maison.",
        ar: "أنا ساكن في القاهرة مع عيلتي. أبويا اسمه أحمد. بيشتغل في مكتب. أمي اسمها منى. بتشتغل في مدرسة. عندي أخ واخت. أخويا صغير، عنده 8 سنين. أختي كبيرة، عندها 17 سنة. إحنا خمسة في البيت.",
        words: [
          { fr: "ma famille", ar: "عيلتي" },
          { fr: "j'habite", ar: "أنا ساكن" },
          { fr: "un bureau", ar: "مكتب" },
          { fr: "une sœur", ar: "أخت" },
          { fr: "il a huit ans", ar: "عنده 8 سنين" },
          { fr: "nous sommes", ar: "إحنا (في العدد)" },
          { fr: "mon père", ar: "أبويا" },
          { fr: "ma mère", ar: "أمي" },
          { fr: "il travaille", ar: "بيشتغل" },
          { fr: "elle travaille", ar: "بتشتغل" },
          { fr: "un frère", ar: "أخ" },
          { fr: "petit", ar: "صغير" },
          { fr: "grande", ar: "كبيرة" },
          { fr: "dix-sept", ar: "سبعة عشر" },
          { fr: "cinq", ar: "خمسة" },
          { fr: "ans", ar: "سنين" },
          { fr: "la maison", ar: "البيت" },
          { fr: "avec", ar: "مع" },
          { fr: "j'ai", ar: "عندي" },
          { fr: "s'appelle", ar: "اسمه / اسمها" },
          { fr: "l'école", ar: "مدرسة" },
          { fr: "école", ar: "مدرسة" }
        ],
        questions: [
          I(
            "بابا بيشتغل فين؟",
            ["في مكتب", "في مدرسة", "في مطعم"],
            0,
            "«Il travaille dans un bureau» يعني في مكتب.",
          ),
          I(
            "أخويا عنده كام سنة؟",
            ["8", "17", "5"],
            0,
            "«il a huit ans» يعني 8 سنين.",
          ),
          I(
            "إحنا كام واحد في البيت؟",
            ["خمسة", "تلاتة", "سبعة"],
            0,
            "«Nous sommes cinq» يعني إحنا خمسة.",
          )
        ]
      }
    },
    {
      id: "cafe",
      level: "A1",
      reading: {
        title: "في القهوة",
        fr: "Le matin, je vais au café avec mon ami Ali. Je prends un café et il prend un thé. Le café est petit mais propre. Le serveur est gentil. Nous parlons du travail et du football. Après une heure, je paie et nous sortons. Le café coûte deux euros.",
        ar: "الصبح، بروح القهوة مع صاحبي علي. أنا باخد قهوة وهو بياخد شاي. القهوة صغيرة بس نضيفة. الويتر لطيف. بنتكلم عن الشغل والكورة. بعد ساعة، بدفع وبنخرج. القهوة بتتكلف 2 يورو.",
        words: [
          { fr: "le serveur", ar: "الويتر" },
          { fr: "gentil", ar: "لطيف" },
          { fr: "nous parlons", ar: "بنتكلم" },
          { fr: "je paie", ar: "بدفع" },
          { fr: "propre", ar: "نضيف" },
          { fr: "un ami", ar: "صاحب" },
          { fr: "après", ar: "بعد كده" },
          { fr: "le café", ar: "قهوة" },
          { fr: "il coûte", ar: "تمنه" },
          { fr: "deux", ar: "اتنين" },
          { fr: "des euros", ar: "يورو" },
          { fr: "le football", ar: "كورة قدم" },
          { fr: "une heure", ar: "ساعة" },
          { fr: "le matin", ar: "الصبح" },
          { fr: "petit", ar: "صغير" },
          { fr: "je prends", ar: "باخد" },
          { fr: "il prend", ar: "بياخد" },
          { fr: "nous sortons", ar: "بنخرج" },
          { fr: "le thé", ar: "شاي" },
          { fr: "le travail", ar: "شغل" },
          { fr: "je vais", ar: "بروح" }
        ],
        questions: [
          I(
            "علي بياخد إيه؟",
            ["قهوة", "شاي", "مية"],
            1,
            "«il prend un thé» يعني بياخد شاي.",
          ),
          I(
            "القهوة عاملة إزاي؟",
            ["صغيرة بس نضيفة", "كبيرة ووسخة", "غالية"],
            0,
            "«petit mais propre» يعني صغيرة بس نضيفة.",
          ),
          I(
            "القهوة بكام؟",
            ["2 يورو", "10 يورو", "5 يورو"],
            0,
            "«deux euros» يعني 2 يورو.",
          )
        ]
      }
    },
    {
      id: "maison",
      level: "A1",
      reading: {
        title: "بيتي",
        fr: "Ma maison est petite. Il y a deux chambres, une cuisine et un salon. Dans ma chambre, il y a un lit, une table et une chaise. La cuisine est blanche. J'aime ma maison parce qu'elle est calme. Devant la maison, il y a un petit jardin avec un arbre.",
        ar: "بيتي صغير. فيه أوضتين ومطبخ وصالة. في أوضتي، فيه سرير وترابيزة وكُرسي. المطبخ أبيض. بحب بيتي لأنه هادي. قدام البيت، فيه جنينة صغيرة فيها شجرة.",
        words: [
          { fr: "il y a", ar: "فيه" },
          { fr: "une chambre", ar: "أوضة نوم" },
          { fr: "une cuisine", ar: "مطبخ" },
          { fr: "calme", ar: "هادي / هادية" },
          { fr: "un arbre", ar: "شجرة" },
          { fr: "blanche", ar: "بيضا" },
          { fr: "une chaise", ar: "كرسي" },
          { fr: "des chambres", ar: "أوض" },
          { fr: "deux", ar: "اتنين" },
          { fr: "devant", ar: "قدام" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "un jardin", ar: "جنينة" },
          { fr: "un lit", ar: "سرير" },
          { fr: "la maison", ar: "البيت" },
          { fr: "parce que", ar: "عشان" },
          { fr: "petite", ar: "صغيرة" },
          { fr: "petit", ar: "صغير" },
          { fr: "qu'elle", ar: "إنها" },
          { fr: "le salon", ar: "صالة" },
          { fr: "la table", ar: "ترابيزة" }
        ],
        questions: [
          I(
            "فيه كام أوضة نوم؟",
            ["اتنين", "أربعة", "واحدة"],
            0,
            "«deux chambres» يعني أوضتين.",
          ),
          I(
            "المطبخ لونه إيه؟",
            ["أبيض", "أزرق", "أحمر"],
            0,
            "«La cuisine est blanche» يعني المطبخ أبيض.",
          ),
          I(
            "قدام البيت فيه إيه؟",
            ["جنينة صغيرة", "عربية", "مدرسة"],
            0,
            "«un petit jardin» يعني جنينة صغيرة.",
          )
        ]
      }
    },
    {
      id: "marche",
      level: "A1",
      reading: {
        title: "في السوق",
        fr: "Le samedi, je vais au marché avec ma mère. Nous achetons du pain, des tomates et des pommes. Ma mère aime les fruits. Le pain coûte un euro. Les tomates coûtent deux euros. Le vendeur est très sympa. Nous rentrons à la maison à midi.",
        ar: "يوم السبت، بروح السوق مع أمي. بنشتري عيش وطماطم وتفاح. أمي بتحب الفاكهة. العيش بيتكلف 1 يورو. الطماطم بتتكلف 2 يورو. البياع لطيف جدًا. بنرجع البيت الساعة 12.",
        words: [
          { fr: "un marché", ar: "سوق" },
          { fr: "nous achetons", ar: "بنشتري" },
          { fr: "les fruits", ar: "الفاكهة" },
          { fr: "un vendeur", ar: "بياع" },
          { fr: "sympa", ar: "لطيف" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "il coûte", ar: "تمنه" },
          { fr: "ils coûtent", ar: "تمنهم" },
          { fr: "deux", ar: "اتنين" },
          { fr: "un euro", ar: "يورو" },
          { fr: "la maison", ar: "البيت" },
          { fr: "à midi", ar: "الساعة 12 / الضهر" },
          { fr: "ma mère", ar: "أمي" },
          { fr: "le pain", ar: "عيش" },
          { fr: "des pommes", ar: "تفاح" },
          { fr: "nous rentrons", ar: "بنرجع" },
          { fr: "il aime", ar: "بيحب" },
          { fr: "des euros", ar: "يورو" },
          { fr: "samedi", ar: "السبت" },
          { fr: "des tomates", ar: "طماطم" },
          { fr: "je vais", ar: "بروح" }
        ],
        questions: [
          I(
            "بيروحوا السوق إمتى؟",
            ["السبت", "الحد", "الجمعة"],
            0,
            "«Le samedi» يعني يوم السبت.",
          ),
          I(
            "الطماطم بكام؟",
            ["2 يورو", "1 يورو", "3 يورو"],
            0,
            "«deux euros» يعني 2 يورو.",
          ),
          I(
            "مين بيحب الفاكهة؟",
            ["أمي", "البياع", "أنا"],
            0,
            "«Ma mère aime les fruits».",
          )
        ]
      }
    },
    {
      id: "rue",
      level: "A1",
      reading: {
        title: "في الشارع",
        fr: "Dans ma rue, il y a une école, une pharmacie et un petit restaurant. Le matin, il y a beaucoup de voitures et de bus. Les enfants vont à l'école à pied. À midi, le restaurant est plein. Le soir, la rue est calme et les magasins sont fermés.",
        ar: "في شارعي، فيه مدرسة وصيدلية ومطعم صغير. الصبح، فيه عربيات كتير وأتوبيسات. الأطفال بيروحوا المدرسة على رجلهم. الساعة 12، المطعم بيبقى مليان. بالليل، الشارع هادي والمحلات مقفولة.",
        words: [
          { fr: "une rue", ar: "شارع" },
          { fr: "une pharmacie", ar: "صيدلية" },
          { fr: "beaucoup de", ar: "كتير من" },
          { fr: "plein", ar: "مليان" },
          { fr: "fermé", ar: "مقفول" },
          { fr: "le bus", ar: "أتوبيس" },
          { fr: "calme", ar: "هادي" },
          { fr: "des enfants", ar: "أطفال" },
          { fr: "fermés", ar: "مقفولين" },
          { fr: "l'école", ar: "المدرسة" },
          { fr: "des magasins", ar: "محلات" },
          { fr: "le matin", ar: "الصبح" },
          { fr: "à midi", ar: "الساعة 12 / الضهر" },
          { fr: "petit", ar: "صغير" },
          { fr: "à pied", ar: "على رجلي" },
          { fr: "un restaurant", ar: "مطعم" },
          { fr: "le soir", ar: "بالليل" },
          { fr: "des voitures", ar: "عربيات" },
          { fr: "vont", ar: "بيروحوا" },
          { fr: "l'école", ar: "مدرسة" },
          { fr: "école", ar: "مدرسة" }
        ],
        questions: [
          I(
            "فيه في الشارع إيه؟",
            ["صيدلية ومطعم", "بحر ومتحف", "مطار"],
            0,
            "النص بيقول «une pharmacie et un petit restaurant».",
          ),
          I(
            "المطعم بيمتلي إمتى؟",
            ["الساعة 12", "الصبح بدري", "بالليل"],
            0,
            "«À midi, le restaurant est plein».",
          ),
          I(
            "بالليل الشارع عامل إزاي؟",
            ["هادي والمحلات مقفولة", "زحمة أوي", "فاضي خالص"],
            0,
            "«le soir, la rue est calme et les magasins sont fermés».",
          )
        ]
      }
    },
    {
      id: "dejeuner",
      level: "A1",
      reading: {
        title: "الغدا",
        fr: "À midi, je mange avec ma famille. Nous mangeons du riz, du poulet et de la salade. J'aime beaucoup le poulet. Ma sœur n'aime pas le riz, elle mange du pain. Nous buvons de l'eau. Après le déjeuner, je bois un café et je lis un livre.",
        ar: "الساعة 12، باكل مع عيلتي. بناكل رز وفراخ وسلطة. بحب الفراخ جدًا. أختي مش بتحب الرز، بتاكل عيش. بنشرب مية. بعد الغدا، بشرب قهوة وبقرا كتاب.",
        words: [
          { fr: "nous mangeons", ar: "بناكل" },
          { fr: "le poulet", ar: "فراخ" },
          { fr: "une salade", ar: "سلطة" },
          { fr: "nous buvons", ar: "بنشرب" },
          { fr: "je lis", ar: "بقرا" },
          { fr: "après", ar: "بعد كده" },
          { fr: "beaucoup", ar: "كتير" },
          { fr: "je bois", ar: "بشرب" },
          { fr: "le café", ar: "قهوة" },
          { fr: "le déjeuner", ar: "الغدا" },
          { fr: "ma famille", ar: "عيلتي" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "l'eau", ar: "مية" },
          { fr: "un livre", ar: "كتاب" },
          { fr: "je mange", ar: "باكل" },
          { fr: "à midi", ar: "الساعة 12 / الضهر" },
          { fr: "je n'aime pas", ar: "مش بحب" },
          { fr: "le pain", ar: "عيش" },
          { fr: "le riz", ar: "رز" },
          { fr: "ma sœur", ar: "أختي" }
        ],
        questions: [
          I(
            "بناكل إيه في الغدا؟",
            ["رز وفراخ وسلطة", "بسكويت وشاي", "سمك وبطاطس"],
            0,
            "النص بيقول «du riz, du poulet et de la salade».",
          ),
          I(
            "مين مش بيحب الرز؟",
            ["أختي", "أنا", "أمي"],
            0,
            "«Ma sœur n'aime pas le riz».",
          ),
          I(
            "بعد الغدا بعمل إيه؟",
            ["بشرب قهوة وبقرا", "بنام", "بروح الشغل"],
            0,
            "«je bois un café et je lis un livre».",
          )
        ]
      }
    },
    {
      id: "travail",
      level: "A1",
      reading: {
        title: "شغلي",
        fr: "Je travaille dans une petite entreprise. Je commence à neuf heures et je finis à cinq heures. Mon bureau est près de la fenêtre. J'ai un ordinateur et un téléphone. J'aime mes collègues. À midi, je mange un sandwich. Le vendredi et le samedi, je ne travaille pas.",
        ar: "بشتغل في شركة صغيرة. ببدأ الساعة 9 وبخلص الساعة 5. مكتبي قريب من الشباك. عندي كمبيوتر وتليفون. بحب زمايلي. الساعة 12، باكل ساندويتش. الجمعة والسبت، مش بشتغل.",
        words: [
          { fr: "une entreprise", ar: "شركة" },
          { fr: "je commence", ar: "ببدأ" },
          { fr: "je finis", ar: "بخلص" },
          { fr: "un ordinateur", ar: "كمبيوتر" },
          { fr: "mes collègues", ar: "زمايلي" },
          { fr: "un bureau", ar: "مكتب" },
          { fr: "cinq", ar: "خمسة" },
          { fr: "une fenêtre", ar: "شباك" },
          { fr: "des heures", ar: "ساعات" },
          { fr: "j'ai", ar: "عندي" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "je mange", ar: "باكل" },
          { fr: "à midi", ar: "الساعة 12 / الضهر" },
          { fr: "neuf", ar: "تسعة" },
          { fr: "petite", ar: "صغيرة" },
          { fr: "près de", ar: "قريب من" },
          { fr: "samedi", ar: "السبت" },
          { fr: "un sandwich", ar: "ساندويتش" },
          { fr: "il travaille", ar: "بيشتغل" },
          { fr: "le téléphone", ar: "تليفون" },
          { fr: "vendredi", ar: "الجمعة" }
        ],
        questions: [
          I(
            "بيبدأ الشغل الساعة كام؟",
            ["9", "5", "12"],
            0,
            "«Je commence à neuf heures».",
          ),
          I(
            "بياكل إيه الساعة 12؟",
            ["ساندويتش", "رز", "سلطة"],
            0,
            "«je mange un sandwich».",
          ),
          I(
            "إمتى مش بيشتغل؟",
            ["من الأحد للخميس", "الجمعة والسبت", "كل يوم"],
            1,
            "«Le vendredi et le samedi, je ne travaille pas» يعني مش بيشتغل فيهم.",
          )
        ]
      }
    },
    {
      id: "weekend",
      level: "A1",
      reading: {
        title: "الويكند",
        fr: "Le week-end, je ne travaille pas. Le samedi matin, je fais le ménage et je lave ma voiture. L'après-midi, je vais au cinéma avec un ami. Le soir, nous mangeons dans un restaurant. Le dimanche, je reste à la maison et je regarde un film.",
        ar: "في الويكند، مش بشتغل. صباح السبت، بنضف البيت وبغسل عربيتي. بعد الضهر، بروح السينما مع صاحبي. بالليل، بناكل في مطعم. يوم الحد، بفضل في البيت وبتفرج على فيلم.",
        words: [
          { fr: "le week-end", ar: "الويكند" },
          { fr: "je fais le ménage", ar: "بنضف البيت" },
          { fr: "je lave", ar: "بغسل" },
          { fr: "l'après-midi", ar: "بعد الضهر" },
          { fr: "je reste", ar: "بفضل" },
          { fr: "un ami", ar: "صاحب" },
          { fr: "le cinéma", ar: "سينما" },
          { fr: "dimanche", ar: "الحد" },
          { fr: "un film", ar: "فيلم" },
          { fr: "la maison", ar: "البيت" },
          { fr: "nous mangeons", ar: "بناكل" },
          { fr: "le matin", ar: "الصبح" },
          { fr: "je regarde", ar: "بتفرج على" },
          { fr: "un restaurant", ar: "مطعم" },
          { fr: "samedi", ar: "السبت" },
          { fr: "le soir", ar: "بالليل" },
          { fr: "je travaille", ar: "بشتغل" },
          { fr: "je vais", ar: "بروح" },
          { fr: "la voiture", ar: "عربية" }
        ],
        questions: [
          I(
            "صباح السبت بيعمل إيه؟",
            ["بينضف البيت وبيغسل العربية", "بيروح الشغل", "بيطبخ"],
            0,
            "«je fais le ménage et je lave ma voiture».",
          ),
          I(
            "بيروح السينما مع مين؟",
            ["مع صاحبه", "لوحده", "مع أمه"],
            0,
            "«avec un ami».",
          ),
          I(
            "يوم الحد بيعمل إيه؟",
            ["بيفضل في البيت", "بيروح السوق", "بيشتغل"],
            0,
            "«Le dimanche, je reste à la maison».",
          )
        ]
      }
    },
    {
      id: "temps",
      level: "A1",
      reading: {
        title: "الطقس",
        fr: "En été, il fait très chaud au Caire. Je bois beaucoup d'eau. En hiver, il fait froid et il pleut. J'aime le printemps parce que le temps est bon. Aujourd'hui, il fait beau et le ciel est bleu. Je vais sortir avec mes amis.",
        ar: "في الصيف، الجو حر جدًا في القاهرة. بشرب مية كتير. في الشتا، الجو برد وبتنزل مطرة. بحب الربيع لأن الجو بيبقى حلو. النهارده، الجو حلو والسما زرقا. هخرج مع أصحابي.",
        words: [
          { fr: "l'été", ar: "الصيف" },
          { fr: "l'hiver", ar: "الشتا" },
          { fr: "il fait chaud", ar: "الجو حر" },
          { fr: "il fait froid", ar: "الجو برد" },
          { fr: "il pleut", ar: "بتنزل مطرة" },
          { fr: "le temps", ar: "الجو" },
          { fr: "aujourd'hui", ar: "النهارده" },
          { fr: "le printemps", ar: "الربيع" },
          { fr: "le ciel", ar: "السما" },
          { fr: "je vais sortir", ar: "هخرج" },
          { fr: "des amis", ar: "أصحاب" },
          { fr: "beau", ar: "حلو" },
          { fr: "beaucoup", ar: "كتير" },
          { fr: "bleu", ar: "أزرق" },
          { fr: "je bois", ar: "بشرب" },
          { fr: "bon", ar: "كويس" },
          { fr: "de l'eau", ar: "مية" },
          { fr: "l'hiver", ar: "الشتا" },
          { fr: "j'aime", ar: "بحب" },
          { fr: "parce que", ar: "عشان" },
          { fr: "l'été", ar: "الصيف" },
          { fr: "de l'eau", ar: "مية" },
          { fr: "l'hiver", ar: "الشتا" },
          { fr: "l'été", ar: "الصيف" },
          { fr: "l'hiver", ar: "الشتا" },
          { fr: "l'été", ar: "الصيف" },
          { fr: "d'eau", ar: "مية" },
          { fr: "hiver", ar: "الشتا" },
          { fr: "été", ar: "الصيف" }
        ],
        questions: [
          I(
            "في الصيف الجو عامل إزاي في القاهرة؟",
            ["حر جدًا", "برد", "مطر"],
            0,
            "«il fait très chaud».",
          ),
          I(
            "إمتى بتنزل مطرة؟",
            ["في الشتا", "في الصيف", "في الربيع"],
            0,
            "«En hiver, il fait froid et il pleut».",
          ),
          I(
            "النهارده الجو عامل إزاي؟",
            ["حلو", "برد", "حر"],
            0,
            "«Aujourd\\'hui, il fait beau».",
          )
        ]
      }
    }
  ],
  Pp = 20,
  Wn = (e) => e >= Pp,
  zp = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9"],
  x = (e) => String(e).replace(/[0-9]/g, (n) => zp[Number(n)]),
  Mp = [
    "يناير",
    "فبراير",
    "مارس",
    "أبريل",
    "مايو",
    "يونيو",
    "يوليو",
    "أغسطس",
    "سبتمبر",
    "أكتوبر",
    "نوفمبر",
    "ديسمبر"
  ],
  Rp = (e) => {
    if (!e || typeof e !== "string") return "—";
    const n = an();
    if (e === n) return "النهاردة";
    if (e === nn(n, 1)) return "بكرة";
    if (e === nn(n, 2)) return "بعد بكرة";
    if (e === nn(n, -1)) return "امبارح";
    const [t, r, l] = e.split("-").map(Number);
    return !t || !r || !l ? e : `${x(l)} ${Mp[r - 1]}`;
  },
  Tp = (e) =>
    e === 1
      ? "كلمة جديدة"
      : e === 2
        ? "كلمتين جديدتين"
        : e >= 3 && e <= 10
          ? "كلمات جديدة"
          : "كلمة جديدة",
  pl = 10;
function Ap(e) {
  const n = new Set(e),
    t = an();
  let r = n.has(t) ? t : nn(t, -1),
    l = 0,
    i = 0;
  for (let a = 0; a < 400; a += 1)
    if (n.has(r)) ((l += 1), (r = nn(r, -1)));
    else if (i < 1) ((i += 1), (r = nn(r, -1)));
    else break;
  return l;
}
const ml = [1, 3, 7, 16, 35],
  Uc = (e) =>
    `${e.getFullYear()}-${String(e.getMonth() + 1).padStart(2, "0")}-${String(e.getDate()).padStart(2, "0")}`,
  an = () => Uc(new Date()),
  nn = (e, n) => {
    const t = new Date(e + "T00:00:00");
    return (t.setDate(t.getDate() + n), Uc(t));
  };
function Fp(e) {
  return e.type === "mcq"
    ? e.options[e.answer]
    : e.type === "input"
      ? xs(e.answers)
      : e.type === "order"
        ? e.answer
        : e.pairs.map((n) => `${n.fr} = ${n.ar}`).join(" · ");
}
function Op(e) {
  const n = [],
    t = (r, l, i) =>
      n.push({
        id: `${e.n}:${r}:${l}`,
        l: e.n,
        b: 0,
        due: an(),
        w: 0,
        k: r,
        f: l,
        a: i
      });
  return (
    e.blocks.forEach((r) => {
      (r.kind === "words" && r.words.forEach((l) => t("word", l.fr, l.ar)),
        r.kind === "pron" && r.items.forEach((l) => t("sound", l.fr, l.hint)));
    }),
    e.exercises.forEach((r) => t("q", r.q, Fp(r))),
    n
  );
}
const hl = {
    done: [],
    scores: {},
    last: null,
    hw: [],
    srs: {},
    mistakes: {},
    days: []
  },
  Vc = R.createContext("/");
function No() {
  if (typeof window > "u" || !window.location) return "/";
  const e = window.location.hash.replace(/^#/, "").split("?")[0];
  if (e.startsWith("/")) return e;
  const n = window.location.pathname
    .replace(/index\.html$/, "")
    .replace(/\/+$/, "");
  return n === "" ? "/" : n;
}
function Wc(e) {
  if (typeof window === "undefined") return;
  try {
    window.history.replaceState(Object.assign({}, window.history.state || {}, { __pleoScroll: window.scrollY }), "", window.location.href);
  } catch (x) {}
  try { window.history.pushState({ __pleoScroll: 0 }, "", e); } catch (x) { window.location.assign(e); return; }
  window.dispatchEvent(new Event("frnav"));
  var top = function () { window.scrollTo(0, 0); };
  if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(top); else top();
}
function qp() {
  const [e, n] = R.useState(No);
  return (
    R.useEffect(() => {
      const t = () => n(No());
      const onPop = (ev) => {
        t();
        const st = ev && ev.state;
        const y = st && typeof st.__pleoScroll === "number" ? st.__pleoScroll : null;
        if (y !== null) {
          const restore = () => window.scrollTo(0, y);
          if (typeof window.requestAnimationFrame === "function") window.requestAnimationFrame(restore); else restore();
        }
      };
      window.addEventListener("popstate", onPop);
      window.addEventListener("frnav", t);
      return () => {
        window.removeEventListener("popstate", onPop);
        window.removeEventListener("frnav", t);
      };
    }, []),
    e
  );
}
function M({ to: e, className: n, children: t, ...r }) {
  return s.jsx("a", {
    className: n,
    href: e,
    ...r,
    onClick: (l) => {
      const i = l;
      i.defaultPrevented ||
        i.button !== 0 ||
        i.metaKey ||
        i.ctrlKey ||
        i.shiftKey ||
        i.altKey ||
        (i.preventDefault(), Wc(e));
    },
    children: t
  });
}
function Kn({ to: e, end: n, className: t, children: r, ...o }) {
  const l = R.useContext(Vc),
    i = n ? l === e : l === e || l.startsWith(`${e}/`);
  return s.jsx(M, {
    to: e,
    className: t,
    "aria-current": i ? "page" : void 0,
    ...o,
    children: r
  });
}
const oa = typeof window < "u" && "speechSynthesis" in window;
let Fr = null;
function ko(e) {
  if (!oa) return;
  const n = new SpeechSynthesisUtterance(e);
  ((n.lang = "fr-FR"),
    (n.rate = 0.85),
    window.speechSynthesis.cancel(),
    window.speechSynthesis.speak(n));
}
function jt(e) {
  if (!e) return;
  (Fr && (Fr.pause(), (Fr = null)), oa && window.speechSynthesis.cancel());
  const n = Cp(e);
  if (!n) {
    ko(e);
    return;
  }
  const t = new Audio(n);
  Fr = t;
  let r = !1;
  const l = () => {
    r || ((r = !0), ko(e));
  };
  t.addEventListener("error", l);
  const i = t.play();
  i && typeof i.catch == "function" && i.catch(l);
}
function xs(e) {
  return e.find((n) => n.normalize("NFD") !== n) || e[0];
}
function fe(e) {
  return e
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[.,!?;:«»"'’]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
function fe2(e) {
  return fe(e)
    .replace(/^(le |la |les |un |une |des |du |de la |l )/, "")
    .trim();
}
var PLEO_SYN = {
  bonjour: ["salut", "bonjour"],
  salut: ["bonjour", "salut"],
  merci: ["merci", "merci beaucoup"],
  "merci beaucoup": ["merci", "merci beaucoup"],
  "au revoir": ["au revoir", "a bientot"],
  "a bientot": ["au revoir", "a bientot"],
  cafe: ["cafe", "un cafe", "le cafe"],
  "s il vous plait": ["s il vous plait", "s il te plait"]
};

var PLEO_ART = ["le", "la", "les", "un", "une", "des", "du", "de", "l"];
function PleoLev(a, b) {
  if (a === b) return 0;
  var m = a.length, n = b.length, prev = [], cur = [], i, j, t;
  for (j = 0; j <= n; j += 1) prev[j] = j;
  for (i = 1; i <= m; i += 1) {
    cur[0] = i;
    for (j = 1; j <= n; j += 1) {
      cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    t = prev; prev = cur; cur = t;
  }
  return prev[n];
}
function PleoStem(w) { return w.replace(/(e|es|ent|ons|ez|s|x)$/, ""); }
function PleoGrade(given, answers) {
  var raw = String(given || "");
  var list = (answers || []).map(function (x) { return String(x); });
  function toks(t) {
    return String(t).replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean).map(function (w) { return fe(w); }).filter(Boolean);
  }
  var tg = toks(raw);
  if (!tg.length || !list.length) return { ok: false, msg: "" };
  for (var i = 0; i < list.length; i += 1) {
    var a = fe(list[i]);
    var g = tg.join(" ");
    if (a === g) return { ok: true, msg: "" };
    if (fe2(list[i]) === fe2(raw)) return { ok: true, msg: "" };
    if ((PLEO_SYN[a] || []).indexOf(g) >= 0) return { ok: true, msg: "" };
    if ((PLEO_SYN[g] || []).indexOf(a) >= 0) return { ok: true, msg: "" };
  }
  var g2 = tg.join(" ");
  var best = list[0], bd = 1e9;
  list.forEach(function (x) { var d = PleoLev(fe(x), g2); if (d < bd) { bd = d; best = x; } });
  for (var bi = 0; bi < list.length; bi += 1) {
    if (fe(list[bi]).replace(/ /g, "") === fe(best).replace(/ /g, "") && list[bi].indexOf("'") >= 0 && best.indexOf("'") < 0) { best = list[bi]; break; }
  }
  var taRawAll = String(best).replace(/[.,!?;:«»"]/g, " ").split(/\s+/).filter(Boolean);
  var ta = taRawAll.map(function (w) { return fe(w); }).filter(Boolean);
  var issues = [];
  if (ta.length === 1 && tg.length > 1) {
    var hit = null;
    tg.forEach(function (w) { if (PleoLev(w, ta[0]) <= 2) hit = w; });
    if (hit) issues.push({ k: "spelling", m: "غلطة إملاء في «" + hit + "» — الصح «" + taRawAll[0] + "»" });
    else issues.push({ k: "grammar", m: "المطلوب كلمة واحدة بس: «" + taRawAll[0] + "»" });
  } else if (tg.length !== ta.length) {
    var missing = [], extra = [];
    ta.forEach(function (w) {
      if (tg.indexOf(w) >= 0) return;
      var rawW = w;
      for (var q = 0; q < taRawAll.length; q += 1) { if (fe(taRawAll[q]) === w) { rawW = taRawAll[q]; break; } }
      missing.push(rawW);
    });
    tg.forEach(function (w) { if (ta.indexOf(w) < 0) extra.push(w); });
    if (missing.length) issues.push({ k: "grammar", m: "ناقص كلمة: «" + missing.join(" ") + "»" });
    else if (extra.length) issues.push({ k: "grammar", m: "فيه كلمة زيادة: «" + extra.join(" ") + "»" });
  } else {
    for (var k2 = 0; k2 < ta.length; k2 += 1) {
      var x = tg[k2], y = ta[k2];
      if (x === y) continue;
      if (PLEO_ART.indexOf(x) >= 0 && PLEO_ART.indexOf(y) >= 0) {
        issues.push({ k: "grammar", m: "الأداة غلط: «" + x + "» مكان «" + y + "» — الأداة بتتبع جنس الاسم وعدده" });
        continue;
      }
      if (x.replace(/e$/, "") === y.replace(/e$/, "") || x.replace(/s$/, "") === y.replace(/s$/, "")) {
        issues.push({ k: "grammar", m: "المطابقة غلط: «" + x + "» — الصح «" + y + "» (الصفة لازم تطابق الاسم)" });
        continue;
      }
      if (PleoStem(x) === PleoStem(y) && PleoStem(x).length >= 3) {
        issues.push({ k: "grammar", m: "تصريف الفعل غلط: «" + x + "» — الصح «" + y + "»" });
        continue;
      }
      if (PleoLev(x, y) <= 2) issues.push({ k: "spelling", m: "غلطة إملاء في «" + x + "» — الصح «" + y + "»" });
      else issues.push({ k: "word", m: "الكلمة غلط: «" + x + "» — الصح «" + y + "»" });
    }
  }
  if (!issues.length) return { ok: false, msg: "مش مطابقة. الصح: «" + best + "». " };
  var hasG = issues.some(function (i2) { return i2.k === "grammar"; });
  var head = hasG ? "غلطة نحو: " : issues[0].k === "spelling" ? "" : "كلمة غلط: ";
  var tail = ta.length > 1 ? ". الصح كاملة: «" + best + "». " : ". ";
  return { ok: false, msg: head + issues[0].m + tail };
}
function Oe({ text: e }) {
  const [pl, setPl] = R.useState(false),
    tm = R.useRef(null);
  const go = () => {
    (setPl(true), jt(e));
    tm.current && clearTimeout(tm.current);
    tm.current = setTimeout(() => setPl(false), 1600);
  };
  R.useEffect(() => () => { tm.current && clearTimeout(tm.current); }, []);
  return e
    ? s.jsxs("button", {
        type: "button",
        className: "fr-speak" + (pl ? " is-playing" : ""),
        "aria-label": `اسمع ${e}`,
        "aria-pressed": pl ? "true" : "false",
        onClick: go,
        children: [
          s.jsxs("svg", {
            viewBox: "0 0 24 24",
            width: "15",
            height: "15",
            "aria-hidden": "true",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.8",
            strokeLinecap: "round",
            strokeLinejoin: "round",
            children: [
              s.jsx("path", { d: "M11 5 6.5 9H3v6h3.5L11 19V5Z" }),
              s.jsx("path", { d: "M15.5 8.5a5 5 0 0 1 0 7" }),
              s.jsx("path", { d: "M18 6a8.5 8.5 0 0 1 0 12" })
            ]
          }),
          s.jsx("span", { children: pl ? "بيتشغل" : "اسمع" })
        ]
      })
    : null;
}
function Dp({ size: e = 42, tone: tn }) {
  var col = tn === "white" ? "#ffffff" : "var(--brand)";
  var soft = tn === "white" ? "rgba(255,255,255,0.55)" : "rgba(37,99,235,0.38)";
  var BARS = [[7.7, 17.5, 13, 1], [16.7, 13, 22, 0], [25.7, 15.5, 17, 1], [34.7, 10, 28, 0]];
  return s.jsx("svg", {
    width: e,
    height: e,
    viewBox: "0 0 48 48",
    "aria-label": "Parléo",
    role: "img",
    children: BARS.map(function (b, i) {
      return s.jsx("rect", {
        x: b[0],
        y: b[1],
        width: 5.6,
        height: b[2],
        rx: 3.08,
        fill: b[3] ? soft : col
      }, i);
    })
  });
}
const So = {
  account: s.jsxs(s.Fragment, { children: [
    s.jsx("circle", { cx: "12", cy: "8", r: "3.6" }),
    s.jsx("path", { d: "M5 20c0-3.7 3-5.6 7-5.6s7 1.9 7 5.6", strokeLinecap: "round" })
  ] }),
  home: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }),
      s.jsx("path", {
        d: "M3 10a2 2 0 0 1 .709-1.528l7-6a2 2 0 0 1 2.582 0l7 6A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  course: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }),
      s.jsx("path", { d: "M22 10v6", strokeLinecap: "round" }),
      s.jsx("path", {
        d: "M6 12.5V16a6 3 0 0 0 12 0v-3.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  video: s.jsxs(s.Fragment, {
    children: [
      s.jsx("rect", { x: "3", y: "3", width: "18", height: "18", rx: "2" }),
      s.jsx("path", {
        d: "M9 9.003a1 1 0 0 1 1.517-.859l4.997 2.997a1 1 0 0 1 0 1.718l-4.997 2.997A1 1 0 0 1 9 14.996z",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  tests: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M8 4h8a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2Z"
      }),
      s.jsx("path", { d: "M9 10h6M9 14h4", strokeLinecap: "round" })
    ]
  }),
  progress: s.jsxs(s.Fragment, {
    children: [
      s.jsx("circle", { cx: "12", cy: "12", r: "8" }),
      s.jsx("path", {
        d: "M12 8v4.5l3 1.8",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  review: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", { d: "M4 12a8 8 0 1 0 2.6-5.9", strokeLinecap: "round" }),
      s.jsx("path", {
        d: "M4 4.5V9h4.5",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  sounds: s.jsx(s.Fragment, {
    children: s.jsx("path", {
      d: "M4 10v4M8 7v10M12 4v16M16 8v8M20 10v4",
      strokeLinecap: "round"
    })
  }),
  grammar: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", { d: "M12 4v16", strokeLinecap: "round" }),
      s.jsx("path", {
        d: "M4 7V5a1 1 0 0 1 1-1h14a1 1 0 0 1 1 1v2",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }),
      s.jsx("path", { d: "M9 20h6", strokeLinecap: "round" })
    ]
  }),
  reading: s.jsxs(s.Fragment, {
    children: [
      s.jsx("rect", { width: "8", height: "18", x: "3", y: "3", rx: "1" }),
      s.jsx("path", { d: "M7 3v18", strokeLinecap: "round" }),
      s.jsx("path", {
        d: "M20.4 18.9c.2.5-.1 1.1-.6 1.3l-1.9.7c-.5.2-1.1-.1-1.3-.6L11.1 5.1c-.2-.5.1-1.1.6-1.3l1.9-.7c.5-.2 1.1.1 1.3.6Z",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      })
    ]
  }),
  speak: s.jsxs(s.Fragment, {
    children: [
      s.jsx("rect", { x: "9", y: "3.5", width: "6", height: "10", rx: "3" }),
      s.jsx("path", {
        d: "M6 11.5a6 6 0 0 0 12 0M12 17.5V21",
        strokeLinecap: "round"
      })
    ]
  }),
  placement: s.jsxs(s.Fragment, {
    children: [
      s.jsx("circle", { cx: "12", cy: "12", r: "8" }),
      s.jsx("circle", { cx: "12", cy: "12", r: "3.5" }),
      s.jsx("circle", { cx: "12", cy: "12", r: "0.6", fill: "currentColor" })
    ]
  }),
  mistakes: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M6 4.5h9L19 8.5v11a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 5 19.5v-13A1.5 1.5 0 0 1 6.5 4.5Z",
        strokeLinejoin: "round"
      }),
      s.jsx("path", { d: "M12 10v4.5M12 17.2v.1", strokeLinecap: "round" })
    ]
  }),
  letters: s.jsxs(s.Fragment, {
    children: [
      s.jsx("path", {
        d: "M4 18 9 6l5 12M6 14h6",
        strokeLinecap: "round",
        strokeLinejoin: "round"
      }),
      s.jsx("circle", { cx: "17.5", cy: "15", r: "2.5" }),
      s.jsx("path", { d: "M20 12.5V18", strokeLinecap: "round" })
    ]
  })
};
function Ip({ name: e, className: n }) {
  return s.jsx("svg", {
    className: n,
    viewBox: "0 0 24 24",
    "aria-hidden": "true",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: "1.8",
    children: So[e] || So.home
  });
}
const $p = [
    { to: "/", label: "الرئيسية", end: !0 },
    { to: "/course", label: "الكورس" },
    { to: "/videos", label: "الفيديوهات" },
    { to: "/tests", label: "الاختبارات" },
    { to: "/reading", label: "المكتبة" },
    { to: "/progress", label: "تقدّمي" }
  ],
  Bp = [
    {
      label: "التعلّم",
      items: [
        { to: "/", label: "الرئيسية", icon: "home", end: !0 },
        { to: "/course", label: "الكورس", icon: "course" },
        { to: "/videos", label: "الفيديوهات", icon: "video" }
      ]
    },
    {
      label: "المحتوى",
      items: [
        
        { to: "/grammar", label: "القواعد", icon: "grammar" },
        { to: "/reading", label: "المكتبة", icon: "reading" }
      ]
    },
    {
      label: "التدريب",
      items: [
        { to: "/tests", label: "الاختبارات", icon: "tests" },
        { to: "/review", label: "مراجعة النهاردة", icon: "review" },
        { to: "/mistakes", label: "دفتر الغلطات", icon: "mistakes" },
        { to: "/placement", label: "تحديد المستوى", icon: "placement" },
        { to: "/speak", label: "تدريب النطق", icon: "speak" }
      ]
    },
    {
      label: "متابعتك",
      items: [{ to: "/progress", label: "تقدّمي", icon: "progress" }, { to: "/account", label: "حسابي", icon: "account", hard: !0 }]
    }
  ];
var PLEO_MORE_ROUTES = ["/tests", "/review", "/mistakes", "/placement", "/speak", "/progress", "/account"];
function pleoMoreCls(to) { return PLEO_MORE_ROUTES.indexOf(to) >= 0 ? " fr-side-more-item" : ""; }
function pleoToggleMore(ev) {
  var open = document.documentElement.classList.toggle("fr-more-open");
  if (ev && ev.currentTarget && ev.currentTarget.setAttribute) ev.currentTarget.setAttribute("aria-expanded", open ? "true" : "false");
}
function pleoCloseMore() { document.documentElement.classList.remove("fr-more-open"); var b = document.querySelector(".fr-more-btn"); if (b) b.setAttribute("aria-expanded", "false"); }
function Up({ children: e, progress: n, pending: t }) {
  R.useEffect(function () {
    function center() {
      try {
        var a = document.querySelector('.fr-side [aria-current="page"]');
        if (a && a.scrollIntoView) a.scrollIntoView({ block: "nearest", inline: "center" });
      } catch (err) {}
    }
    center();
    var t1 = setTimeout(center, 400);
    window.addEventListener("frnav", center);
    return function () { clearTimeout(t1); window.removeEventListener("frnav", center); };
  }, []);
  return s.jsxs("div", {
    className: "fr-shell",
    dir: "rtl",
    children: [
      s.jsx("style", { children: "@media (max-width:1023px){.fr-letter-ipa{font-size:12px;color:#2563eb;direction:ltr;font-family:ui-monospace,monospace}.fr-sections-grid{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.fr-sect-tile{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;min-height:100px;padding:14px 8px;border:1px solid #dbeafe;border-radius:16px;background:#2563eb;color:#475569;text-decoration:none;font-size:12.5px;font-weight:700;line-height:1.3;text-align:center}.fr-sect-tile .fr-side-ico{width:22px;height:22px;opacity:.95}.fr-sect-tile span{max-width:100%;overflow:hidden;text-overflow:ellipsis}.fr-sect-tile.is-locked{opacity:.92}.fr-sect-lock{display:inline-flex;align-items:center;gap:3px;font-size:9px;font-weight:600;color:#2563eb;margin-top:2px}.fr-sect-lock svg{width:10px;height:10px;flex:0 0 auto}@media(min-width:760px){.fr-sections-grid{grid-template-columns:repeat(4,minmax(0,1fr))}}.fr-side{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:4px!important;overflow-x:auto!important;overflow-y:hidden!important;overscroll-behavior-x:contain;touch-action:pan-x pan-y;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none;padding:6px 6px calc(6px + env(safe-area-inset-bottom,0px))!important}.fr-side::-webkit-scrollbar{display:none;height:0}.fr-side-group{display:contents!important}.fr-side-label{display:none!important}.fr-side .fr-side-link{display:flex!important;flex:0 0 auto!important;min-width:0!important;width:auto!important;flex-direction:column!important;align-items:center;justify-content:center;gap:3px!important;height:56px!important;min-height:56px!important;padding:4px 10px!important;margin:0!important;border:1px solid var(--border-strong)!important;border-radius:12px!important;background:transparent!important;color:#475569!important;font-size:10.5px!important;font-weight:700!important;line-height:1.15!important;white-space:nowrap!important;overflow:visible!important;text-decoration:none!important;text-align:center}.fr-side .fr-side-link .fr-side-ico{width:18px!important;height:18px!important;opacity:.9;flex:0 0 auto}.fr-side .fr-side-link>span{flex:0 0 auto!important;max-width:none!important;overflow:visible!important;text-overflow:clip!important;white-space:nowrap!important}.fr-side a[href='/']{order:1}.fr-side a[href='/progress']{order:2}.fr-side a[href='/account']{order:3}.fr-side a[href='/course']{order:4}.fr-side a[href='/videos']{order:5}.fr-side a[href='/tests']{order:6}.fr-side a[href='/reading']{order:7}.fr-side a[href='/grammar']{order:8}.fr-side a[href='/placement']{order:9}.fr-side a[href='/review']{order:10}.fr-side a[href='/mistakes']{order:11}.fr-side a[href='/speak']{order:12}.fr-main{padding-bottom:calc(110px + env(safe-area-inset-bottom,0px))!important}.fr-side .fr-side-link[aria-current='page']{background:var(--primary)!important;border-color:var(--primary)!important;color:#fff!important}}.fr-top-actions .fr-install-btn{background:var(--primary)!important;border-color:var(--primary)!important;color:#fff!important;font-weight:700;white-space:nowrap;gap:6px;padding:0 12px;flex:0 0 auto}.fr-top-actions .fr-install-btn:hover{filter:brightness(.96)}.fr-install-btn svg{flex:0 0 auto;display:block}@media (max-width:560px){.fr-brand-sub{display:none!important}.fr-top-inner{gap:10px!important}.fr-top-actions{margin-inline-start:auto!important;gap:6px!important}.fr-top-actions .fr-btn-small{padding:0 10px!important;font-size:12.5px!important}}@media (max-width:1023px){.fr-shell .fr-side{display:flex!important;flex-direction:row!important;flex-wrap:nowrap!important;align-items:stretch!important;gap:2px!important;overflow:visible!important;padding:6px 4px calc(6px + env(safe-area-inset-bottom,0px))!important}.fr-shell .fr-side .fr-side-group{display:contents!important}.fr-shell .fr-side .fr-side-label{display:none!important}.fr-shell .fr-side a.fr-side-link{flex:1 1 0!important;width:auto!important;min-width:0!important;max-width:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;padding:4px 2px!important;min-height:52px!important;border:1px solid transparent!important;border-radius:12px!important;font-size:10.5px!important;line-height:1.15!important;white-space:nowrap!important;overflow:hidden!important;text-align:center!important}.fr-shell .fr-side a.fr-side-link>span{display:block!important;max-width:100%!important;overflow:hidden!important;text-overflow:ellipsis!important;white-space:nowrap!important;font-size:10.5px!important;font-weight:700!important}.fr-shell .fr-side a.fr-side-link .fr-side-ico{width:18px!important;height:18px!important;flex:0 0 auto!important}.fr-shell .fr-side a[href='/reading'],.fr-shell .fr-side a[href='/grammar'],.fr-shell .fr-side a[href='/placement'],.fr-shell .fr-side a[href='/review'],.fr-shell .fr-side a[href='/mistakes'],.fr-shell .fr-side a[href='/speak']{display:none!important}.fr-shell .fr-side a[href='/']{order:1}.fr-shell .fr-side a[href='/course']{order:2}.fr-shell .fr-side a[href='/videos']{order:3}.fr-shell .fr-side a[href='/tests']{order:4}.fr-shell .fr-side a[href='/progress']{order:5}.fr-shell .fr-side a[href='/account']{order:6}.fr-shell .fr-side a[href='/videos']>span{font-size:0!important}.fr-shell .fr-side a[href='/videos']>span::after{content:'\u0641\u064a\u062f\u064a\u0648\u0647\u0627\u062a';font-size:10.5px;font-weight:700}.fr-shell .fr-side a[href='/tests']>span{font-size:0!important}.fr-shell .fr-side a[href='/tests']>span::after{content:'\u0627\u062e\u062a\u0628\u0627\u0631\u0627\u062a';font-size:10.5px;font-weight:700}.fr-shell .fr-side a.fr-side-link[aria-current='page'],.fr-shell .fr-side a.fr-side-link.is-active{background:var(--primary)!important;border-color:var(--primary)!important;color:#fff!important}.fr-shell .fr-side a.fr-side-link[aria-current='page'] .fr-side-ico,.fr-shell .fr-side a.fr-side-link.is-active .fr-side-ico{color:#fff!important;opacity:1!important}}" }),
      s.jsx("header", {
        className: "fr-top",
        children: s.jsxs("div", {
          className: "fr-top-inner",
          children: [
            s.jsxs(M, {
              to: "/",
              className: "fr-brand",
              "aria-label": "Parléo — الرئيسية",
              children: [
                s.jsx(Dp, { size: 34 }),
                s.jsxs("span", {
                  className: "fr-brand-col",
                  children: [
                    s.jsx("span", {
                      className: "fr-brand-word",
                      children: "PARLÉO"
                    }),
                    s.jsx("span", {
                      className: "fr-brand-sub",
                      children: "French Learning Academy"
                    })
                  ]
                })
              ]
            }),
            s.jsx("nav", {
              className: "fr-top-nav",
              "aria-label": "التنقل الرئيسي",
              children: $p.map((r) =>
                s.jsx(
                  Kn,
                  {
                    to: r.to,
                    end: r.end,
                    className: "fr-top-link",
                    children: r.label
                  },
                  r.to,
                ),
              )
            }),
            s.jsx("div", {
              className: "fr-top-actions",
              children: null
            })
          ]
        })
      }),
      s.jsxs("div", {
        className: "fr-layout",
        children: [
          s.jsx("aside", {
            className: "fr-side",
            id: "fr-side-more",
            "aria-label": "أقسام المنصة",
            onClick: function (ev) { var t = ev.target; if (t && t.closest && t.closest(".fr-side-link") && !t.closest(".fr-more-btn")) pleoCloseMore(); },
            children: [Bp.map((r) =>
              s.jsxs(
                pleoIsDesk() ? "details" : "div",
                {
                  className: "fr-side-group",
                  open: pleoIsDesk() ? r.items.some(function (l) { return window.location.pathname === l.to || (l.to !== "/" && window.location.pathname.indexOf(l.to) === 0); }) : undefined,
                  children: [
                    s.jsx(pleoIsDesk() ? "summary" : "span", {
                      className: "fr-side-label",
                      children: r.label
                    }),
                    r.items.map((l) =>
                      l.hard
                        ? s.jsxs("a", {
                            href: l.to,
                            className: "fr-side-link" + pleoMoreCls(l.to),
                            "data-nav-link": "1",
                            children: [
                              s.jsx(Ip, { name: l.icon, className: "fr-side-ico" }),
                              s.jsx("span", { children: l.label })
                            ]
                          }, l.to)
                        : s.jsxs(
                        Kn,
                        {
                          to: l.to,
                          end: l.end,
                          className: "fr-side-link" + ((l.to === "/course" && window.location.pathname.indexOf("/lesson") === 0) || (l.to === "/videos" && window.location.pathname.indexOf("/video/") === 0) || (l.to === "/reading" && window.location.pathname.indexOf("/reading/") === 0) ? " is-active" : "") + pleoMoreCls(l.to),
                          "data-nav-link": "1",
                          children: [
                            s.jsx(Ip, {
                              name: l.icon,
                              className: "fr-side-ico"
                            }),
                            s.jsx("span", { children: l.label })
                          ]
                        },
                        l.to,
                      ),
                    )
                  ]
                },
                r.label,
              ),
            ),
          ]}),
          s.jsxs("main", {
            className: "fr-main",
            children: [
              e,
              s.jsxs("footer", {
                className: "fr-foot",
                children: [
                  s.jsxs("span", {
                    className: "fr-muted fr-small",
                    style: { display: "flex", alignItems: "center", gap: "6px" },
                    children: [
                      s.jsx(Dp, { size: 16 }),
                      "PARLÉO · مستوى A1‏",
                      s.jsx("span", {
                        className: "fr-build",
                        style: { display: "block", fontSize: "10.5px", opacity: 0.65, direction: "ltr", textAlign: "right", marginTop: "2px" },
                        children: "نسخة " + ((typeof document !== "undefined" && document.querySelector('meta[name="pleo-build"]') && document.querySelector('meta[name="pleo-build"]').getAttribute("content")) || "dev")
                      })
                    ]
                  }),
                  s.jsxs("span", {
                    className: "fr-muted fr-small fr-foot-links",
                    children: [
                      s.jsx(M, { to: "/about", children: "عن المنصة" }),
                      s.jsx(M, { to: "/privacy", children: "الخصوصية" }),
                      s.jsx(M, { to: "/terms", children: "الشروط" }),
                      s.jsx(M, { to: "/refund", children: "الاسترداد" }),
                      s.jsx(M, { to: "/changelog", children: "سجل التحديثات" }),
                      (window.__pleoAuthed ? s.jsx(M, { to: "/account", children: "حسابي" }) : s.jsx(M, { to: "/login", children: "دخول" }))
                    ]
                  }),
                  t
                    ? s.jsx("span", {
                        className: "fr-muted fr-tiny",
                        children: "بيجهّز التقدّم..."
                      })
                    : null
                ]
              })
            ]
          })
        ]
      }),
      null,
      s.jsx("span", {
        className: "fr-hidden",
        "aria-hidden": "true",
        children: n.done.length
      })
    ]
  });
}
function wt({ value: e, max: n, label: t = "نسبة التقدّم" }) {
  const r = n > 0 ? Math.round((e / n) * 100) : 0;
  return s.jsx("div", {
    className: "fr-bar",
    role: "progressbar",
    "aria-label": `${t}: ${r}%`,
    "aria-valuenow": r,
    "aria-valuemin": 0,
    "aria-valuemax": 100,
    children: s.jsx("span", { style: { width: `${r}%` } })
  });
}
function Vp({ progress: e }) {
  var v;
  const n = an(),
    t = Object.values(e.srs || {}).filter((h) => h.due <= n).length,
    r = Ap(e.days || []),
    l = Math.floor((((v = e.time) == null ? void 0 : v[n]) || 0) / 60),
    i = Z.filter((h) => !Wn(h.n)),
    o = i.find((h) => !e.done.includes(h.n)) || i[0] || Z[0],
    u = e.done.length > 0,
    c = i.every((h) => e.done.includes(h.n));
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("h1", { className: "fr-h1", children: "أهلاً بيك" }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "مستوى A1، درس ورا درس. كل درس من 10 لـ 15 دقيقة شغل حقيقي."
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-vshelf",
        children: [
          s.jsxs("div", {
            className: "fr-between",
            children: [
              s.jsx("h2", { className: "fr-h2", children: "ابدأ بالفيديو" }),
              s.jsx("span", {
                className: "fr-muted fr-small",
                children: "شغّله هنا على طول"
              })
            ]
          }),
          s.jsx("ul", {
            className: "fr-vlist",
            children: Zp.map((h, f) =>
              s.jsxs(
                "li",
                {
                  className: "fr-vitem",
                  children: [
                    s.jsxs("div", {
                      className: "fr-vhead",
                      children: [
                        s.jsx("span", {
                          className: "fr-vtitle",
                          children: h.title
                        }),
                        s.jsx("span", {
                          className: "fr-chip",
                          children: h.len
                        })
                      ]
                    }),
                    s.jsx("video", {
                      className: "fr-vplayer",
                      controls: !0,
                      playsInline: !0,
                      preload: "metadata",
                      poster: h.poster,
                      src: h.src
                    })
                  ]
                },
                h.slug,
              ),
            )
          })
        ]
      }),
      s.jsxs("div", {
        className: "fr-home-grid",
        children: [
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "A1" }),
                  s.jsxs("span", {
                    className: "fr-muted",
                    children: [x(e.done.length), " من ", x(ge.total), " جزء"]
                  })
                ]
              }),
              s.jsx(wt, { value: e.done.length, max: ge.total }),
              c
                ? s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("h2", {
                        className: "fr-h2",
                        children: "الجزء الأول خلص"
                      }),
                      s.jsx("p", {
                        className: "fr-next-title",
                        children: "الجزء التاني والتالت مفتوحين دلوقتي. اللي بعد كده قيد التطوير لحد ما محتواه يجهز."
                      }),
                      s.jsx(M, {
                        className: "fr-btn fr-btn-primary",
                        to: "/course",
                        children: "شوف باقي الأجزاء"
                      })
                    ]
                  })
                : s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("h2", {
                        className: "fr-h2",
                        children: u ? "كمّل من حيث ما وقفت" : "ابدأ من هنا"
                      }),
                      s.jsxs("p", {
                        className: "fr-next-title",
                        children: ["الجزء ", x(o.n), ": ", o.title]
                      }),
                      s.jsxs("p", {
                        className: "fr-muted fr-small",
                        children: [
                          "إنت خلّصت ",
                          x(Math.round((e.done.length / ge.total) * 100)),
                          "٪ من A1 · المهمة الجاية: ",
                          x(o.segments.length),
                          " " + arN(o.segments.length, "مقطع فيديو", "مقطعين فيديو", "مقاطع فيديو", "مقطع فيديو") + "، و",
                          x(o.exercises.length),
                          " تدريب، وواجب."
                        ]
                      }),
                      s.jsx(M, {
                        className: "fr-btn fr-btn-primary",
                        to: `/lesson/${o.n}`,
                        children: u ? "كمّل الجزء" : "ابدأ الدرس الأول (مجاني)"
                      })
                    ]
                  })
            ]
          }),
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "قراءة" }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "مكتبة القراءة"
                  })
                ]
              }),
              s.jsxs("p", {
                className: "fr-next-title",
                children: [x(qs.length), " ", arN(qs.length, "نص", "نصين", "نصوص", "نصًا"), " على مستوى A1"]
              }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "نصوص قصيرة، والكلمات الجديدة بتتضاف للمراجعة بزرار واحد."
              }),
              s.jsx(M, {
                className: "fr-btn",
                to: "/reading",
                children: "افتح المكتبة"
              })
            ]
          }),
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "أصوات" }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "تدريب الأصوات"
                  })
                ]
              }),
              s.jsx("p", {
                className: "fr-next-title",
                children: "u قصاد ou، والحروف الأنفية، والساكن في الآخر"
              }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "أزواج صوتية بتتلخبط المصري، والتصحيح على الصوت الغلط نفسه."
              })

            ]
          }),
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", {
                    className: "fr-chip",
                    children: "تحديد مستوى"
                  }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "18 سؤالًا"
                  })
                ]
              }),
              s.jsx("p", {
                className: "fr-next-title",
                children: "مش عارف تبدأ منين؟"
              }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "18 سؤالًا من الأجزاء المكتوبة، ونتيجتهم بتقولك نقطة البداية."
              }),
              s.jsx(M, {
                className: "fr-btn",
                to: "/placement",
                children: "اختبر مستواك"
              })
            ]
          }),
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "مراجعة" }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "مراجعة النهاردة"
                  })
                ]
              }),
              s.jsx("p", {
                className: "fr-next-title",
                children:
                  t > 0
                    ? `${x(t)} عنصر مستحق النهاردة`
                    : "مفيش عناصر مستحقة النهاردة"
              }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "كل كلمة وصوت وسؤال بيرجع لك على ميعاد: يوم، 3، 7، 16، 35. عرفتها = تطلع صندوق، نسيتها = ترجع بكرة. الحد 20 عنصر في الجلسة."
              }),
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsxs("span", {
                    className: "fr-muted fr-small",
                    children: ["هدف النهاردة: ", x(l), " من ", x(pl), " ", arN(pl, "دقيقة", "دقيقتين", "دقايق", "دقيقة")]
                  }),
                  s.jsxs("span", {
                    className: "fr-muted fr-small",
                    children: ["سلسلة: ", x(r), " ", arN(r, "يوم", "يومين", "أيام", "يوم")]
                  })
                ]
              }),
              s.jsx(wt, { value: Math.min(l, pl), max: pl }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "الهدف 10 دقايق شغل حقيقي. سلسلة الأيام فيها يوم راحة مجاني واحد، ومفيش قلوب ولا أرواح ولا ليدربورد."
              }),
              s.jsxs("div", {
                className: "fr-row",
                children: [
                  s.jsx(M, {
                    className: "fr-btn fr-btn-primary",
                    to: "/review",
                    children: t > 0 ? "ابدأ المراجعة" : "افتح المراجعة"
                  }),
                  s.jsx(M, {
                    className: "fr-btn",
                    to: "/mixed",
                    children: "مراجعة مخلوطة"
                  })
                ]
              }),
              s.jsx(M, {
                className: "fr-muted fr-small",
                to: "/mistakes",
                children: "دفتر الغلطات"
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "ليه تتعلم الفرنساوي؟" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "مش عشان تمتحن. عشان تقدر تقول وتفهم في مواقف حقيقية، من أول أسبوع."
          }),
          s.jsxs("div", {
            className: "fr-home-grid",
            children: [
              s.jsxs("section", {
                className: "fr-card fr-card-next",
                children: [
                  s.jsxs("div", {
                    className: "fr-between",
                    children: [
                      s.jsx("span", { className: "fr-chip", children: "شغل" }),
                      s.jsx("span", {
                        className: "fr-muted fr-small",
                        children: "فرنسا · بلجيكا · كندا · سويسرا"
                      })
                    ]
                  }),
                  s.jsx("p", {
                    className: "fr-next-title",
                    children: "فرنساوي الشغل، مش الرفاهية"
                  }),
                  s.jsx("p", {
                    className: "fr-muted fr-small",
                    children:
                      "شركات كتير في مصر بتتعامل مع فرنسا وبلجيكا وكندا، وسيرتك بالفرنساوي بتفتح لك شغل أكتر ومرتب أعلى."
                  })
                ]
              }),
              s.jsxs("section", {
                className: "fr-card fr-card-next",
                children: [
                  s.jsxs("div", {
                    className: "fr-between",
                    children: [
                      s.jsx("span", { className: "fr-chip", children: "سفر" }),
                      s.jsx("span", {
                        className: "fr-muted fr-small",
                        children: "المطار · المطعم · الدكتور"
                      })
                    ]
                  }),
                  s.jsx("p", {
                    className: "fr-next-title",
                    children: "تتعامل من غير وسيط"
                  }),
                  s.jsx("p", {
                    className: "fr-muted fr-small",
                    children:
                      "جمل قصيرة بتفرق أكتر من حفظ 1000 كلمة: تسأل، تفهم الرد، وتخلّص اللي إنت عايزه لوحدك."
                  })
                ]
              }),
              s.jsxs("section", {
                className: "fr-card fr-card-next",
                children: [
                  s.jsxs("div", {
                    className: "fr-between",
                    children: [
                      s.jsx("span", {
                        className: "fr-chip",
                        children: "محتوى"
                      }),
                      s.jsx("span", {
                        className: "fr-muted fr-small",
                        children: "أفلام · كتب · موسيقى"
                      })
                    ]
                  }),
                  s.jsx("p", {
                    className: "fr-next-title",
                    children: "تفهمها من غير ترجمة"
                  }),
                  s.jsx("p", {
                    className: "fr-muted fr-small",
                    children:
                      "الأصوات والقواعد اللي هنا هي نفسها اللي هتسمعها في فيلم أو أغنية، فاللي بتتعلمه بيشتغل بره الدرس."
                  })
                ]
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "اللي جاي بعد كده" }),
          s.jsxs("section", {
            className: "fr-card fr-card-next",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "الطريق" }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "A1 → A2 → B1 → B2"
                  })
                ]
              }),
              s.jsx("p", {
                className: "fr-next-title",
                children: "الطريق واضح، والخطوة الأولى 10 دقايق"
              }),
              s.jsxs("p", {
                className: "fr-muted fr-small",
                children: [
                  "تخلّص الـ",
                  x(ge.total),
                  " جزء بتوع A1، وفي آخر كل مستوى اختبار قصير بيقولك إنت فين وناقصك إيه. الشغل اليومي: درس جديد، ومراجعة النهاردة، وتدريب أصوات. سلسلتك فيها يوم راحة واحد، ومفيش قلوب ولا خصم أيام."
                ]
              }),
              s.jsxs("div", {
                className: "fr-row",
                children: [
                  s.jsx(M, {
                    className: "fr-btn fr-btn-primary",
                    to: "/course",
                    children: "ابدأ الدرس الأول (مجاني)"
                  }),
                  s.jsx(M, {
                    className: "fr-btn",
                    to: "/progress",
                    children: "شوف تقدّمي"
                  })
                ]
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-stats fr-stats-brand",
        children: [
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(ge.total) }),
              s.jsx("span", { children: "جزء في A1" })
            ]
          }),
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(Z.length) }),
              s.jsx("span", { children: "فيديوهات جاهزة" })
            ]
          }),
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(jo.length) }),
              s.jsx("span", { children: "مستوى" })
            ]
          })
        ]
      }),
      s.jsx("p", {
        className: "fr-muted fr-small",
        children:
          "الخريطة 19 وحدة، والـ19 مكتوبين وكاملين. وده مش معناه إن A1 خلص: المنهج بيغطي مواضيع المستوى، لكن مفيش تقييم آلي للنطق ولا للكلام الحر، ومفيش شهادة. المستوى اللي بعده لسه بيتعمل."
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "المستويات" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children: "نفس المستويات اللي متعوّد عليها من الإنجليزي. اللي متاح دلوقتي A1، وA2 هو اللي بعده."
          }),
          s.jsx("ul", {
            className: "fr-levels",
            children: jo.map((h) =>
              s.jsx(
                "li",
                {
                  children: h.now
                    ? s.jsxs(M, {
                        className: "fr-level is-now",
                        to: "/course",
                        children: [
                          s.jsx("span", {
                            className: "fr-level-code",
                            children: h.code
                          }),
                          s.jsx("span", {
                            className: "fr-level-line",
                            children: h.line
                          }),
                          s.jsx("span", {
                            className: "fr-badge",
                            children: "ابدأ من هنا"
                          })
                        ]
                      })
                    : s.jsxs("div", {
                        className: "fr-level",
                        children: [
                          s.jsx("span", {
                            className: "fr-level-code",
                            children: h.code
                          }),
                          s.jsx("span", {
                            className: "fr-level-line",
                            children: h.line
                          }),
                          s.jsx("span", {
                            className: "fr-muted fr-small",
                            children: "لسه"
                          })
                        ]
                      })
                },
                h.code,
              ),
            )
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "مرجع سريع" }),
          s.jsxs(M, {
            className: "fr-card fr-card-link",
            dir: "rtl",
            to: "/grammar",
            children: [
              s.jsxs("span", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "قواعد" }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "صفحة واحدة بـ7 أقسام"
                  })
                ]
              }),
              s.jsx("span", {
                className: "fr-course-title",
                children: "القواعد الأساسية"
              }),
              s.jsx("span", {
                className: "fr-muted fr-small",
                children:
                  "مذكر ومؤنث، أدوات، ضمائر، être و avoir، نفي، سؤال، وترتيب الجملة. كل قاعدة بمثال تسمعه."
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "الكورس" }),
          s.jsxs(M, {
            className: "fr-card fr-card-link",
            dir: "rtl",
            to: "/course",
            children: [
              s.jsxs("span", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "A1" }),
                  s.jsxs("span", {
                    className: "fr-muted fr-small",
                    children: [x(ge.total), " جزء"]
                  })
                ]
              }),
              s.jsxs("span", {
                className: "fr-course-title",
                children: [ge.title, " من الصفر"]
              }),
              s.jsx("span", {
                className: "fr-muted fr-small",
                children:
                  "أول درس مجاني، والمستوى الكامل " + PLEO_PRICE() + " جنيه."
              })
            ]
          })
        ]
      })
    ]
  });
}
function unitPassed(pg, n2) {
  const v = pg && pg.scores ? pg.scores["t" + n2] : null;
  return !!(v && v.total > 0 && v.right / v.total >= 0.7 && ((pg.done || []).indexOf(Number(n2)) >= 0));
}
function Wp({ progress: pgr }) {
  const pDone = {};
  for (let k = 1; k <= ge.total; k++) if (unitPassed(pgr, k)) pDone[k] = true;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "المستوى A1" }),
          s.jsxs("h1", {
            className: "fr-h1",
            children: [ge.title, " من الصفر"]
          }),
          s.jsx("p", { className: "fr-sub", children: ge.blurb }),
          s.jsxs("details", {
            style: { marginTop: 6 },
            children: [
              s.jsx("summary", { className: "fr-muted fr-small", style: { cursor: "pointer" }, children: "DELF/DALF: إحنا مش جهة مانحة — التفاصيل" }),
              s.jsx("p", { className: "fr-muted fr-small", style: { margin: "6px 0 0" }, children: ge.blurbFull })
            ]
          }),
          s.jsxs("div", {
            className: "fr-note",
            children: [
              s.jsx("strong", { children: "أول درس مجاني. المستوى الكامل " + PLEO_PRICE() + " جنيه." }),
              s.jsx(PleoOfferNote, {}),
              s.jsx("span", {
                className: "fr-muted fr-small",
                children:
                  "الخريطة 19 وحدة، والـ19 مكتوبين وكاملين. اللي بيغطيه المستوى: النطق، التحيات، être وavoir، أدوات التعريف، أفعال -er، الأرقام، السؤال، النفي، الصفات، الوقت، المطعم، العيلة، الأكل، البيت، الاتجاهات، التسوّق، الهوايات، ومواقف يومية. الوحدات الـ19 مكتوبة وكاملة، وكل وحدة ليها فيديو شرح متاح. ابدأ بشرح الدرس، واتعلم الكلمات والنطق، وطبّق في القراءة والتدريبات، وبعدها حل الواجب وراجع ملخصك. اجتياز اختبار الوحدة يتطلب 70٪ على الأقل."
              }),
              s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", style: { marginTop: "10px" }, to: "/subscribe", children: "اشترك في المستوى كامل" })
            ]
          })
        ]
      }),
      s.jsx("ol", {
        className: "fr-parts",
        children: Array.from({ length: ge.total }, (e, n) => n + 1).map((e) => {
          const n = Z.find((t) => t.n === e);
          return n && Wn(e)
            ? s.jsx(
                "li",
                {
                  children: s.jsxs("div", {
                    className: "fr-part is-paid",
                    children: [
                      s.jsx("span", { className: "fr-part-n", children: x(e) }),
                      s.jsxs("span", {
                        className: "fr-part-body",
                        children: [
                          s.jsx("span", {
                            className: "fr-part-title",
                            children: n.title
                          }),
                          s.jsxs("span", {
                            className: "fr-muted fr-small",
                            children: [
                              "قيد التطوير · ",
                              x(n.minutes),
                              " دقيقة لما يجهز"
                            ]
                          })
                        ]
                      }),
                      s.jsxs("svg", {
                        className: "fr-lock",
                        viewBox: "0 0 24 24",
                        width: "15",
                        height: "15",
                        "aria-hidden": "true",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: "1.8",
                        strokeLinecap: "round",
                        children: [
                          s.jsx("rect", {
                            x: "5",
                            y: "10.5",
                            width: "14",
                            height: "9.5",
                            rx: "2.5"
                          }),
                          s.jsx("path", {
                            d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
                          })
                        ]
                      })
                    ]
                  })
                },
                e,
              )
            : n
              ? s.jsx(
                  "li",
                  {
                    children: s.jsxs(M, {
                      className: "fr-part",
                      to: `/lesson/${e}`,
                      children: [
                        s.jsx("span", {
                          className: "fr-part-n",
                          children: x(e)
                        }),
                        s.jsxs("span", {
                          className: "fr-part-body",
                          children: [
                            s.jsx("span", {
                              className: "fr-part-title",
                              children: n.title
                            }),
                            pDone[e]
                              ? s.jsx("span", { className: "fr-badge", children: "مكتملة" })
                              : null,
                            s.jsxs("span", {
                              className: "fr-muted fr-small",
                              children: ((window.PLEO_VLEN && window.PLEO_VLEN[e]) ? "فيديو " + window.PLEO_VLEN[e] + " · " : "") + (e === 1 ? "مجاني" : "ضمن المستوى")
                            })
                          ]
                        }),
                        s.jsx("span", {
                          className: "fr-part-go",
                          "aria-hidden": "true",
                          children: "‹"
                        })
                      ]
                    })
                  },
                  e,
                )
              : s.jsx(
                  "li",
                  {
                    children: s.jsxs("div", {
                      className: "fr-part is-locked",
                      children: [
                        s.jsx("span", {
                          className: "fr-part-n",
                          children: x(e)
                        }),
                        s.jsxs("span", {
                          className: "fr-part-body",
                          children: [
                            s.jsx("span", {
                              className: "fr-part-title",
                              children: Hp[e] || "جزء جديد"
                            }),
                            s.jsx("span", {
                              className: "fr-muted fr-small",
                              children: "قيد التطوير — نعمل على تجهيز محتوى الوحدة دي لتكون متاحة قريبًا"
                            })
                          ]
                        }),
                        s.jsx("span", {
                          className: "fr-lock",
                          "aria-hidden": "true",
                          children: "🔒"
                        })
                      ]
                    })
                  },
                  e,
                );
        })
      })
    ]
  });
}
const Hp = {
  2: "التحيّات والتعريف بنفسك",
  3: "أنا وإنت: فعل être والجنسيات",
  4: "أدوات التعريف: le، la، un، une",
  5: "أفعال -er في الحاضر",
  6: "الأرقام والعمر",
  7: "إزاي تسأل سؤال",
  8: "النفي: مش",
  9: "الصفات والوصف",
  10: "الوقت والأيام",
  11: "في القهوة والمطعم",
  12: "مراجعة المستوى A1",
  13: "العيلة والأشخاص",
  14: "الأكل والشرب",
  15: "البيت والأوضة",
  16: "الاتجاهات والمدينة",
  17: "التسوّق والمقاسات",
  18: "الهوايات والوقت الحر",
  19: "مواقف يومية"
};
function Qp({ progress: e, reset: n }) {
  const [t, r] = R.useState(!1),
    l = Object.values(e.scores).reduce((a, o) => a + o.right, 0),
    i = Object.values(e.scores).reduce((a, o) => a + o.total, 0),
    unitPass = (e.done || []).filter(function (n2) { return unitPassed(e, n2); }).length,
    legacy = (e.done || []).filter(function (n2) { return !unitPassed(e, n2); }),
    [legacySeen, setLegacySeen] = R.useState(function () {
      try {
        return localStorage.getItem("parleo-legacy-notice-v1") === "seen";
      } catch (err) {
        return true;
      }
    });
  const [bkMsg, setBkMsg] = R.useState(null);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "تقدّمي" }),
          s.jsx("h1", {
            className: "fr-h1",
            children:
              unitPass === 0
                ? "لسه مفيش وحدة خلّصتها"
                : unitPass === 1
                  ? "وحدة واحدة خلّصتها"
                  : `${x(unitPass)} وحدة خلّصتها`
          }),
          s.jsx("p", {
            className: "fr-sub",
            children: `بدأت ${x(e.done.length)} من ${x(ge.total)} وحدة، وعدّيت اختبار ${x(unitPass)} منها. الوحدة بتتحسب خلصت لما تحل تدريباتها وتاخد 70٪ أو أكتر في اختبارها. تقدّمك محفوظ في المتصفح اللي بتفتح بيه.`
          })
        ]
      }),
      !legacySeen && legacy.length > 0
        ? s.jsxs("section", {
            className: "fr-note",
            children: [
              s.jsx("p", {
                children: `غيّرنا معيار إكمال الوحدة: بقى لازم تحل تدريبات الدرس وتاخد 70٪ أو أكتر في اختبار الوحدة. الوحدة ${legacy.map(function (n2) { return x(n2); }).join("، ")} كانت متسجّلة عندك «مكتملة»، ودلوقتي بتتحسب «بدأتها» لحد ما تعدّي الاختبار. تقدّمك القديم زي ما هو، ومفيش حاجة اتقفلت.`
              }),
              s.jsx("button", {
                className: "fr-btn fr-btn-small",
                onClick: function () {
                  try {
                    localStorage.setItem("parleo-legacy-notice-v1", "seen");
                  } catch (err) {}
                  setLegacySeen(!0);
                },
                children: "تمام، فهمت"
              })
            ]
          })
        : null,
      s.jsx(PleoDash, { progress: e }),
      s.jsx(PleoBackup, {}),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "تقريرك" }),
          (() => {
            const a = Object.values(e.scores),
              o = a.reduce((f, y) => f + y.right, 0),
              u = a.reduce((f, y) => f + y.total, 0),
              c = u ? Math.round((o / u) * 100) : 0,
              v = Object.values(e.srs || {}).filter((f) => f.b >= 3).length,
              h = Object.values(e.mistakes || {})
                .sort((f, y) => y.n - f.n)
                .slice(0, 5);
            return s.jsxs(s.Fragment, {
              children: [
                s.jsxs("p", {
                  className: "fr-p",
                  children: [
                    u === 0
                      ? "لسه محلتش أي سؤال، فمفيش دقة تتحسب. أول ما تحل، الرقم هيظهر هنا."
                      : "دقتك في كل اللي عملته: " + x(c) + "٪ — صح " + x(o) + " من " + x(u) + "."
                  ]
                }),
                s.jsxs("p", {
                  className: "fr-p",
                  children: [
                    v === 0
                      ? "لسه مفيش عناصر وصلت مرحلة الإتقان. الإتقان معناه إن الكلمة ترجع لك صح أكتر من مرة، مش مرة واحدة."
                      : "أتقنت " + x(v) + " عنصر — يعني وصلوا الصندوق الثالث أو أعلى. الرقم ده مختلف عن «رجعت لها صح» اللي فوق: ده إتقان مش مجرد ضغطة واحدة."
                  ]
                }),
                s.jsx("p", {
                  className: "fr-muted fr-small",
                  children: "أضعف اللي عندك:"
                }),
                h.length === 0
                  ? s.jsx("p", {
                      className: "fr-muted fr-small",
                      children: "مفيش حاجة متسجّلة كضعيفة دلوقتي."
                    })
                  : s.jsx("ul", {
                      className: "fr-missed",
                      children: h.map((f, y) =>
                        s.jsxs(
                          "li",
                          {
                            children: [
                              s.jsx("span", {
                                className: "fr-missed-q",
                                dir: "auto",
                                children: f.q
                              }),
                              s.jsx("span", {
                                className: "fr-missed-a",
                                dir: "auto",
                                children: f.a
                              })
                            ]
                          },
                          y,
                        ),
                      )
                    })
              ]
            });
          })()
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "تغطية المفردات" }),
          (() => {
            const a = e.srs || {},
              o = Object.values(a).filter((v) => v.k === "word"),
              u = o.filter((v) => v.b >= 1).length,
              c = o.length ? Math.round((u / o.length) * 100) : 0;
            return s.jsxs(s.Fragment, {
              children: [
                s.jsxs("p", {
                  className: "fr-p",
                  children: [
                    o.length === 0
                      ? "لسه ما دخلتش كلمات في المراجعة — أول ما تعلّم درس، كلماته بترجع لك هنا."
                      : u === 0
                        ? "لسه محلتش أي كلمة في المراجعة. عندك " + x(o.length) + " " + arN(o.length, "كلمة", "كلمتين", "كلمات", "كلمة") + " مستنية ترجع لك."
                        : "رجعت لها صح: " + x(u) + " من " + x(o.length) + " " + arN(o.length, "كلمة", "كلمتين", "كلمات", "كلمة") + " في المراجعة (" + x(c) + "٪). " + x(o.length - u) + " " + arN(o.length - u, "كلمة", "كلمتين", "كلمات", "كلمة") + " لسه بترجع لك."
                  ]
                }),
                s.jsx(wt, { value: u, max: o.length || 1 }),
                s.jsx("p", {
                  className: "fr-muted fr-small",
                  children:
                    "الأرقام دي تقديرية ومش مقياس رسمي، واللي يهم إنك تكمل مراجعة كلماتك بانتظام."
                })
              ]
            });
          })()
        ]
      }),
      s.jsxs("section", {
        className: "fr-stats",
        children: [
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(e.done.length) }),
              s.jsx("span", { children: "درس بدأته" })
            ]
          }),
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(l) }),
              s.jsx("span", { children: "إجابة صح" })
            ]
          }),
          s.jsxs("div", {
            className: "fr-stat",
            children: [
              s.jsx("strong", { children: x(i - l) }),
              s.jsx("span", { children: "إجابة غلط" })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "خريطة A1" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "دليل الخريطة: «خلصتها» لما تعدّي اختبار الوحدة، و«بدأتها» لما تحل تدريباتها من غير ما تعدّي الاختبار، و«مفتوح» متاح دلوقتي، و«قيد التطوير» لسه بيتعمل (مش عقوبة على غلط)."
          }),
          s.jsx("div", {
            className: "fr-map",
            children: Array.from({ length: ge.total }, (a, o) => o + 1).map(
              (a) => {
                const ps = unitPassed(e, a),
                  o = e.done.includes(a),
                  u = Wn(a),
                  c = ps ? "خلصتها" : o ? "بدأتها" : u ? "قيد التطوير" : "مفتوح";
                return s.jsxs(
                  "div",
                  {
                    className: `fr-map-cell${ps ? " is-done" : ""}${u ? " is-locked" : ""}`,
                    children: [
                      s.jsx("span", { className: "fr-map-n", children: x(a) }),
                      s.jsx("span", { className: "fr-map-s", children: c })
                    ]
                  },
                  a,
                );
              },
            )
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "الدروس" }),
          s.jsx("ul", {
            className: "fr-list",
            children: Z.map((a) => {
              const o = e.scores[String(a.n)];
              return s.jsxs(
                "li",
                {
                  className: "fr-row",
                  children: [
                    s.jsxs("span", {
                      className: "fr-row-title",
                      children: ["الدرس ", x(a.n), ": ", a.title]
                    }),
                    s.jsx("span", {
                      className: "fr-muted fr-small",
                      children: e.done.includes(a.n)
                        ? o
                          ? o.total > 0
                            ? `بدأتها · ${x(o.right)} من ${x(o.total)} صح`
                            : "بدأتها · من غير إجابات"
                          : "بدأتها"
                        : Wn(a.n)
                          ? "قيد التطوير"
                          : "مفتوح"
                    })
                  ]
                },
                a.n,
              );
            })
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "نسخة احتياطية من تقدمك" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "تقدمك محفوظ على الجهاز ده بس. نزّل نسخة واحتفظ بها، ولو غيّرت المتصفح أو الجهاز ارجعها من هنا."
          }),
          s.jsxs("div", {
            className: "fr-row",
            children: [
              s.jsx("button", {
                type: "button",
                className: "fr-btn",
                onClick: () => {
                  try {
                    var raw = localStorage.getItem("fr-a1-progress.v1") || "{}";
                    var blob = new Blob([raw], { type: "application/json" });
                    var a = document.createElement("a");
                    a.href = URL.createObjectURL(blob);
                    a.download = "parleo-progress-" + new Date().toISOString().slice(0, 10) + ".json";
                    document.body.appendChild(a);
                    a.click();
                    document.body.removeChild(a);
                    setBkMsg("نزلت النسخة. خليها في مكان آمن.");
                  } catch (er) {
                    setBkMsg("مش قادر أعمل النسخة هنا. جرّب من متصفح تاني.");
                  }
                },
                children: "نزّل نسخة"
              }),
              s.jsx("label", {
                className: "fr-btn",
                children: [
                  "رجّع نسخة",
                  s.jsx("input", {
                    type: "file",
                    accept: ".json,application/json",
                    style: { display: "none" },
                    onChange: (ev) => {
                      var f = ev.target.files && ev.target.files[0];
                      if (!f) return;
                      var rd = new FileReader();
                      rd.onload = () => {
                        try {
                          var o = JSON.parse(String(rd.result || "{}"));
                          if (!o || typeof o !== "object" || Array.isArray(o)) throw 0;
                          localStorage.setItem("fr-a1-progress.v1", JSON.stringify(o));
                          setBkMsg("تم. بنعيد تحميل الصفحة عشان التقدم الجديد يظهر.");
                          setTimeout(() => location.reload(), 900);
                        } catch (er) {
                          setBkMsg("الملف ده مش نسخة صالحة من تقدم Parléo.");
                        }
                      };
                      rd.readAsText(f);
                    }
                  })
                ]
              })
            ]
          }),
          bkMsg ? s.jsx("p", { className: "fr-fb ok", children: bkMsg }) : null
        ]
      }),
      s.jsx("section", {
        className: "fr-section",
        children: s.jsx("button", {
          type: "button",
          className: t ? "fr-btn fr-btn-danger" : "fr-btn",
          onClick: () => {
            t ? (n(), r(!1)) : r(!0);
          },
          children: t ? "متأكد؟ دوس تاني وكل التقدّم يتمسح" : "امسح التقدّم"
        })
      })
    ]
  });
}
function Hc({ variant: e }) {
  const n = e === "round",
    t = e === "half",
    r = e === "nasal",
    l = e === "throat",
    i = n ? 13 : t ? 10 : 7,
    a = n ? 8 : t ? 11 : 13;
  return s.jsxs("svg", {
    viewBox: "6 8 122 78",
    className: "fr-mouth",
    "aria-hidden": "true",
    children: [
      s.jsx("path", {
        d: "M16 70C16 38 38 16 68 16s50 20 50 50",
        fill: "none",
        stroke: "#14243A",
        strokeWidth: "3",
        strokeLinecap: "round",
        opacity: "0.85"
      }),
      s.jsx("ellipse", {
        cx: "104",
        cy: "50",
        rx: i,
        ry: a,
        fill: "none",
        stroke: "#b45309",
        strokeWidth: "3.2"
      }),
      s.jsx("path", {
        d: "M64 70c10 0 18-5 24-12",
        fill: "none",
        stroke: "#14243A",
        strokeWidth: "2.4",
        strokeLinecap: "round",
        opacity: "0.6"
      }),
      r
        ? s.jsxs("g", {
            stroke: "#b45309",
            strokeWidth: "2.4",
            fill: "none",
            strokeLinecap: "round",
            children: [
              s.jsx("path", { d: "M40 24c-3-9 4-15 12-14" }),
              s.jsx("path", { d: "M56 8l6 4-6 4" })
            ]
          })
        : null,
      l
        ? s.jsx("g", {
            stroke: "#b45309",
            strokeWidth: "2.4",
            fill: "none",
            strokeLinecap: "round",
            children: s.jsx("path", { d: "M28 58c4-4 8 4 12 0s8 4 12 0" })
          })
        : null
    ]
  });
}
function Jp({ title: e, intro: n, items: t, noSpeak: ns }) {
  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: e }),
      n ? s.jsx("p", { className: "fr-muted fr-small", children: n }) : null,
      s.jsx("div", {
        className: "fr-cards",
        children: t.map((r, l) =>
          s.jsxs(
            "article",
            {
              className: "fr-scene",
              children: [
                r.mouth ? s.jsx(Hc, { variant: r.mouth }) : null,
                s.jsxs("div", {
                  className: "fr-scene-body",
                  children: [
                    s.jsx("span", {
                      className: "fr-scene-label",
                      dir: "ltr",
                      children: r.label
                    }),
                    s.jsx("span", {
                      className: "fr-scene-sub",
                      dir: "auto",
                      children: r.sub
                    }),
                    r.say
                      ? s.jsx("span", {
                          className: "fr-scene-say",
                          children: r.say
                        })
                      : null
                  ]
                }),
                r.speak && !ns ? s.jsx(Oe, { text: r.speak }) : null
              ]
            },
            l,
          ),
        )
      })
    ]
  });
}
function Kp({ items: e }) {
  const [n, t] = R.useState({});
  return s.jsx("ul", {
    className: "fr-say-list",
    children: e.map((r, l) =>
      s.jsxs(
        "li",
        {
          className: "fr-say-item",
          children: [
            s.jsx("span", { className: "fr-say-ar", children: r.ar }),
            n[l]
              ? s.jsxs("span", {
                  className: "fr-say-fr",
                  children: [
                    s.jsx("span", {
                      className: "fr-fr",
                      dir: "ltr",
                      children: r.fr
                    }),
                    s.jsx(Oe, { text: r.fr })
                  ]
                })
              : s.jsx("button", {
                  type: "button",
                  className: "fr-reveal",
                  onClick: () => t({ ...n, [l]: !0 }),
                  children: "قولها الأول، وبعدين شوف"
                })
          ]
        },
        l,
      ),
    )
  });
}
function bp({ items: e }) {
  return s.jsxs("section", {
    className: "fr-section fr-warmup",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "مراجعة سريعة قبل ما تبدأ" }),
      s.jsx("p", {
        className: "fr-muted fr-small",
        children: "أسئلة من الجزء اللي فات، عشان اللي اتعلمته ميطيرش."
      }),
      e.map((n, t) =>
        s.jsx(Et, { ex: n, index: 100 + t, onAnswer: () => {} }, `warm-${t}`),
      )
    ]
  });
}
function Et({ ex: e, index: n, onAnswer: t }) {
  const [r, l] = R.useState({ correct: null, given: "" }),
    [i, a] = R.useState(""),
    [o, u] = R.useState([]),
    [c, v] = R.useState([]),
    [h, f] = R.useState(null),
    [y, w] = R.useState(null),
    N = r.correct !== null;
  function T() {
    (l({ correct: null, given: "" }), a(""), u([]), v([]), f(null), w(null));
  }
  function p(j, k, E) {
    (l({ correct: j, given: k }), t(n, j, { q: e.q, correct: E }));
  }
  if (e.type === "mcq")
    return s.jsxs("div", {
      className: "fr-ex",
      children: [
        s.jsx("p", { className: "fr-ex-q", children: e.q }),
        e.listen
          ? s.jsxs("div", {
              className: "fr-between",
              children: [
                s.jsx("button", {
                  type: "button",
                  className: "fr-btn fr-btn-small",
                  onClick: () => jt(e.listen || ""),
                  children: "اسمع الكلمة"
                }),
                s.jsx("span", {
                  className: "fr-muted fr-tiny",
                  children: "اسمع الأول، وبعدين اختار"
                })
              ]
            })
          : null,
        s.jsx("div", {
          className: "fr-options",
          children: e.options.map((j, k) => {
            let E = "fr-opt";
            return (
              N &&
                (k === e.answer
                  ? (E += " is-right")
                  : r.given === j
                    ? (E += " is-wrong")
                    : (E += " is-off")),
              s.jsxs(
                "button",
                {
                  type: "button",
                  lang: /[\u0600-\u06FF]/.test(j) ? "ar" : "fr",
                  className: E,
                  disabled: N,
                  onClick: () => p(k === e.answer, j, e.options[e.answer]),
                  children: [
                    j,
                    /[\u0600-\u06FF]/.test(j)
                      ? null
                      : j.includes(" ") || /^[A-Za-zÀ-ÿ'’]+$/.test(j)
                        ? s.jsx(Oe, { text: j })
                        : null
                  ]
                },
                j,
              )
            );
          })
        }),
        N
          ? s.jsxs("p", {
              className: r.correct ? "fr-fb ok" : "fr-fb bad",
              children: [
                r.correct ? "صح. " : `غلط. الصح: ${e.options[e.answer]}. `, s.jsx("span", { className: "fr-fb-why", children: "ليه؟ " }),
                e.why,
                e.extra
                  ? s.jsx("span", {
                      className: "fr-fb-extra",
                      children: e.extra
                    })
                  : null
              ]
            })
          : null,
        N && !r.correct
          ? s.jsx("button", {
              type: "button",
              className: "fr-btn fr-btn-small",
              onClick: T,
              children: "جرّب تاني"
            })
          : null
      ]
    });
  if (e.type === "input") {
    const j = () => {
      const k = fe(i),
        E = e.answers.some(function (g) { var fg = fe(g); return fg === k || fe2(g) === fe2(k) || (PLEO_SYN[fg] || []).indexOf(k) >= 0 || (PLEO_SYN[k] || []).indexOf(fg) >= 0; }) && k.length > 0;
      p(E, i, xs(e.answers));
    };
    return s.jsxs("div", {
      className: "fr-ex",
      children: [
        s.jsx("p", { className: "fr-ex-q", children: e.q }),
        e.listen
          ? s.jsxs("div", {
              className: "fr-between",
              children: [
                s.jsx("button", {
                  type: "button",
                  className: "fr-btn fr-btn-small",
                  onClick: () => jt(e.listen || ""),
                  children: "اسمع الكلمة"
                }),
                s.jsx("span", {
                  className: "fr-muted fr-tiny",
                  children: "اسمع، وبعدين اكتب اللي سمعته"
                })
              ]
            })
          : null,
        s.jsxs("div", {
          className: "fr-inputrow",
          children: [
            s.jsx("input", {
              className: "fr-input",
              dir: "ltr",
              value: i,
              disabled: N,
              onChange: (k) => a(k.target.value),
              onKeyDown: (k) => {
                k.key === "Enter" && !N && j();
              },
              placeholder: "اكتب بالفرنساوي",
              "aria-label": e.q
            }),
            s.jsx("button", {
              type: "button",
              className: "fr-btn fr-btn-small",
              disabled: N || i.trim() === "",
              onClick: j,
              children: "تحقّق"
            })
          ]
        }),
        N
          ? s.jsxs("p", {
              className: r.correct ? "fr-fb ok" : "fr-fb bad",
              children: [
                r.correct ? "صح. " : PleoGrade(i, e.answers).msg, s.jsx("span", { className: "fr-fb-why", children: "ليه؟ " }),
                e.why,
                e.extra
                  ? s.jsx("span", {
                      className: "fr-fb-extra",
                      children: e.extra
                    })
                  : null
              ]
            })
          : null,
        N && !r.correct
          ? s.jsx("button", {
              type: "button",
              className: "fr-btn fr-btn-small",
              onClick: T,
              children: "جرّب تاني"
            })
          : null
      ]
    });
  }
  if (e.type === "order") {
    const j = () => p(fe(o.join(" ")) === fe(e.answer), o.join(" "), e.answer);
    return s.jsxs("div", {
      className: "fr-ex",
      children: [
        s.jsx("p", { className: "fr-ex-q", children: e.q }),
        s.jsxs("div", {
          className: "fr-built",
          "aria-live": "polite",
          children: [
            o.length === 0
              ? s.jsx("span", {
                  className: "fr-muted fr-small",
                  children: "دوس على الكلمات بالترتيب"
                })
              : null,
            o.map((k, E) =>
              s.jsx(
                "button",
                {
                  type: "button",
                  className: "fr-token is-picked",
                  disabled: N,
                  onClick: () => u(o.filter((g, _) => _ !== E)),
                  children: k
                },
                `${k}-${E}`,
              ),
            )
          ]
        }),
        s.jsx("div", {
          className: "fr-tokens",
          children: e.tokens.map((k, E) =>
            s.jsx(
              "button",
              {
                type: "button",
                className: "fr-token",
                disabled: N || o.includes(k),
                onClick: () => u([...o, k]),
                children: k
              },
              `${k}-${E}`,
            ),
          )
        }),
        N
          ? s.jsxs(s.Fragment, {
              children: [
                s.jsxs("p", {
                  className: r.correct ? "fr-fb ok" : "fr-fb bad",
                  children: [
                    r.correct ? "صح. " : `غلط. الصح: ${e.answer}. `, s.jsx("span", { className: "fr-fb-why", children: "ليه؟ " }),
                    e.why,
                    e.extra
                      ? s.jsx("span", {
                          className: "fr-fb-extra",
                          children: e.extra
                        })
                      : null
                  ]
                }),
                r.correct
                  ? null
                  : s.jsx("button", {
                      type: "button",
                      className: "fr-btn fr-btn-small",
                      onClick: T,
                      children: "جرّب تاني"
                    })
              ]
            })
          : s.jsx("button", {
              type: "button",
              className: "fr-btn fr-btn-small",
              disabled: o.length !== e.tokens.length,
              onClick: j,
              children: "تحقّق"
            })
      ]
    });
  }
  const d = e.pairs,
    m = c.length === d.length,
    S = (j) => {
      c.includes(j) || f(j);
    },
    L = (j) => {
      if (!h) return;
      const k = d.find((E) => E.fr === h);
      if (k && k.ar === j) {
        const E = [...c, h];
        (v(E),
          f(null),
          E.length === d.length &&
            (l({ correct: !0, given: "all" }),
            t(n, !0, {
              q: e.q,
              correct: d.map((g) => `${g.fr} = ${g.ar}`).join(" · ")
            })));
      } else (w(j), setTimeout(() => w(null), 600), f(null));
    };
  return s.jsxs("div", {
    className: "fr-ex",
    children: [
      s.jsx("p", { className: "fr-ex-q", children: e.q }),
      s.jsxs("div", {
        className: "fr-match",
        children: [
          s.jsx("div", {
            className: "fr-col",
            children: d.map((j) =>
              s.jsxs(
                "button",
                {
                  type: "button",
                  className: `fr-token ${c.includes(j.fr) ? "is-matched" : h === j.fr ? "is-picked" : ""}`,
                  onClick: () => S(j.fr),
                  disabled: c.includes(j.fr),
                  children: [j.fr, s.jsx(Oe, { text: j.fr })]
                },
                j.fr,
              ),
            )
          }),
          s.jsx("div", {
            className: "fr-col",
            children: d.map((j) =>
              s.jsx(
                "button",
                {
                  type: "button",
                  className: `fr-token ${c.includes(j.fr) ? "is-matched" : y === j.ar ? "is-wrong" : ""}`,
                  onClick: () => L(j.ar),
                  disabled: m,
                  children: j.ar
                },
                j.ar,
              ),
            )
          })
        ]
      }),
      m
        ? s.jsx("p", { className: "fr-fb ok", children: "تم، كلهم صح." })
        : null
    ]
  });
}
function Qc({ lesson: e, items: n0, onScore: t, srvId: pleoSrv }) {
  var n = (function (list, srv) {
    if (srv || !list) return list;
    return list.map(function (it) {
      if (!it || it.type !== "mcq" || !it.options || typeof it.answer !== "number") return it;
      var seed = 7, str = String(it.q || "");
      for (var i = 0; i < str.length; i++) seed = (seed * 31 + str.charCodeAt(i)) % 2147483647;
      var idx = it.options.map(function (_, k) { return k; });
      for (var j = idx.length - 1; j > 0; j--) {
        seed = (seed * 1103515245 + 12345) % 2147483648;
        var k2 = seed % (j + 1), tmp = idx[j]; idx[j] = idx[k2]; idx[k2] = tmp;
      }
      var opts = idx.map(function (k3) { return it.options[k3]; });
      var ans = idx.indexOf(it.answer);
      if (ans < 0) return it;
      return Object.assign({}, it, { options: opts, answer: ans });
    });
  })(n0, pleoSrv);

  const [r, l] = R.useState({}),
    [i, a] = R.useState({}),
    [o, u] = R.useState(null),
    [pleoWarn, pleoSetWarn] = R.useState(0),
    [pleoRev, pleoSetRev] = R.useState(null),
    [pleoBusy, pleoSetBusy] = R.useState(!1),
    c = (f, y) => {
      if (f.type === "mcq") return r[y] === f.options[f.answer];
      if (f.type === "input") {
        const w = fe(i[y] || "");
        return w.length > 0 && f.answers.some(function (N) { var fn = fe(N); return fn === w || fe2(N) === fe2(i[y] || "") || (PLEO_SYN[fn] || []).indexOf(w) >= 0 || (PLEO_SYN[w] || []).indexOf(fn) >= 0; });
      }
      return f.type === "order" ? fe(r[y] || "") === fe(f.answer) : !1;
    },
    v = (f) =>
      f.type === "mcq"
        ? f.options[f.answer]
        : f.type === "input"
          ? xs(f.answers)
          : f.type === "order"
            ? f.answer
            : "",
    h = (pleoForce) => {
      var pleoAns = 0;
      n.forEach((N, T) => {
        if (N.type === "mcq") {
          if (r[T] !== void 0 && r[T] !== null && r[T] !== "") pleoAns += 1;
        } else if (fe(i[T] || "").length > 0 || fe(r[T] || "").length > 0) pleoAns += 1;
      });
      if (pleoAns === 0) { pleoSetWarn(-1); return; }
      if (pleoAns < n.length && pleoWarn !== 2 && !pleoForce) { pleoSetWarn(n.length - pleoAns); return; }
      pleoSetWarn(0);
      if (pleoSrv) {
        if (pleoBusy) return;
        pleoSetBusy(!0);
        const pleoSend = {};
        n.forEach((N, T) => {
          pleoSend[T] = N.type === "input" ? (fe(i[T] || "").length > 0 ? i[T] : "") : r[T] === void 0 || r[T] === null ? "" : r[T];
        });
        fetch("/api/quiz", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ attempt_id: pleoSrv, answers: pleoSend })
        })
          .then(function (res) { return res.json().then(function (d) { return { s: res.status, d: d }; }); })
          .then(function (o2) {
            pleoSetBusy(!1);
            if (o2.s !== 200 || !o2.d || !o2.d.ok) { pleoSetWarn(-2); return; }
            const rev = n.map(function (N, T) {
              const rv = (o2.d.reveal || [])[T] || {};
              return Object.assign({}, N, rv);
            });
            const miss = [];
            rev.forEach(function (N, T) {
              const rv = (o2.d.review || [])[T];
              if (!rv || rv.ok !== true) miss.push({ q: N.q, correct: v(N), why: N.why || '' });
            });
            pleoSetRev(rev);
            const w2 = { right: o2.d.right, total: o2.d.total, missed: miss, un: o2.d.answered === void 0 ? 0 : Math.max(0, o2.d.total - o2.d.answered) };
            (u(w2), t(w2));
          })
          .catch(function () { pleoSetBusy(!1); pleoSetWarn(-2); });
        return;
      }
      const f = [];
      let y = 0;
      n.forEach((N, T) => {
        c(N, T) ? (y += 1) : f.push({ q: N.q, correct: v(N), sk: N.sk || [], why: N.why || "" });
      });
      const w = { right: y, total: n.length, missed: f, un: n.length - pleoAns };
      (u(w), t(w));
    };
  return s.jsxs("div", {
    className: "fr-test",
    children: [
      (pleoRev || n).map((f, y) =>
        f.type === "mcq"
          ? s.jsxs(
              "div",
              {
                className: "fr-ex",
                children: [
                  s.jsxs("p", {
                    className: "fr-ex-q",
                    children: [x(y + 1), ". ", f.q]
                  }),
                  s.jsx("div", {
                    className: "fr-options",
                    children: f.options.map((w) => {
                      let N = "fr-opt";
                      return (
                        o
                          ? w === f.options[f.answer]
                            ? (N += " is-right")
                            : r[y] === w
                              ? (N += " is-wrong")
                              : (N += " is-off")
                          : r[y] === w && (N += " is-picked"),
                        s.jsx(
                          "button",
                          {
                            type: "button",
                            className: N,
                            disabled: o !== null,
                            onClick: () => l({ ...r, [y]: w }),
                            children: w
                          },
                          w,
                        )
                      );
                    })
                  })
                ]
              },
              `${e}-t${y}`,
            )
          : f.type === "input"
            ? s.jsxs(
                "div",
                {
                  className: "fr-ex",
                  children: [
                    s.jsxs("p", {
                      className: "fr-ex-q",
                      children: [x(y + 1), ". ", f.q]
                    }),
                    f.listen
                      ? s.jsxs("div", {
                          className: "fr-between",
                          children: [
                            s.jsx("button", {
                              type: "button",
                              className: "fr-btn fr-btn-small",
                              onClick: () => jt(f.listen || ""),
                              children: "اسمع الكلمة"
                            }),
                            s.jsx("span", {
                              className: "fr-muted fr-tiny",
                              children: "اسمع، وبعدين اكتب اللي سمعته"
                            })
                          ]
                        })
                      : null,
                    s.jsx("input", {
                      className: "fr-input",
                      dir: "ltr",
                      placeholder: "اكتب بالفرنساوي",
                      "aria-label": f.q,
                      disabled: o !== null,
                      value: i[y] || "",
                      onChange: (w) => a({ ...i, [y]: w.target.value })
                    }),
                    o
                      ? s.jsxs("p", {
                          className: c(f, y) ? "fr-fb ok" : "fr-fb bad",
                          children: [
                            c(f, y) ? "صح. " : PleoGrade(i[y], f.answers).msg,
                            s.jsx("span", { className: "fr-fb-why", children: " ليه؟ " }),
                            pleoWhy(f.why, f.answers[0])
                          ]
                        })
                      : null
                  ]
                },
                `${e}-t${y}`,
              )
            : s.jsxs(
                "div",
                {
                  className: "fr-ex",
                  children: [
                    s.jsxs("p", {
                      className: "fr-ex-q",
                      children: [x(y + 1), ". ", f.q]
                    }),
                    s.jsx("div", {
                      className: "fr-tokens",
                      children: f.tokens.map((w, N) =>
                        s.jsx(
                          "button",
                          {
                            type: "button",
                            className: "fr-token",
                            disabled: o !== null,
                            onClick: () =>
                              l({ ...r, [y]: `${r[y] || ""} ${w}`.trim() }),
                            children: w
                          },
                          `${w}-${N}`,
                        ),
                      )
                    }),
                    s.jsx("p", {
                      className: "fr-muted fr-small",
                      dir: "ltr",
                      children: r[y] || "—"
                    }),
                    o
                      ? s.jsxs("p", {
                          className: c(f, y) ? "fr-fb ok" : "fr-fb bad",
                          children: ["الصح: ", f.answer, " · ", f.why]
                        })
                      : null
                  ]
                },
                `${e}-t${y}`,
              ),
      ),
      o
        ? null
        : s.jsxs(s.Fragment, {
            children: [
              pleoWarn === -2
                ? s.jsx("p", {
                    className: "fr-note-warn",
                    children: "النتيجة مش وصلت للسيرفر. اتأكد من الاتصال وجرّب تاني — الاختبار مش بيتحسب من المتصفح."
                  })
                : null,
              pleoWarn === -1
                ? s.jsx("p", {
                    className: "fr-note-warn",
                    children: "لسه مفيش أي إجابة. جاوب سؤال واحد على الأقل عشان النتيجة تتحسب — التصحيح الفاضي بيضيّع نتيجتك القديمة."
                  })
                : null,
              pleoWarn > 0 && pleoWarn !== 2
                ? s.jsx("p", {
                    className: "fr-note-warn",
                    children: "لسه فيه " + x(pleoWarn) + " " + arN(pleoWarn, "سؤال", "سؤالين", "أسئلة", "سؤالًا") + " من غير إجابة. دوس «صحّح رغم كده» لو عايز تحسبها كده."
                  })
                : null,
              s.jsx("button", {
                type: "button",
                className: "fr-btn fr-btn-primary fr-btn-wide",
                disabled: pleoBusy,
                onClick: () => {
                  if (pleoWarn > 0 && pleoWarn !== 2) { pleoSetWarn(2); h(true); return; }
                  h();
                },
                children: pleoBusy ? "بيتصحح…" : pleoWarn > 0 && pleoWarn !== 2 ? "صحّح رغم كده" : "صحّح الاختبار"
              })
            ]
          })
    ]
  });
}
function Yp(e, n) {
  const t = e.length,
    r = n.length,
    l = Array.from({ length: t + 1 }, (i, a) => [a, ...Array(r).fill(0)]);
  for (let i = 0; i <= r; i++) l[0][i] = i;
  for (let i = 1; i <= t; i++)
    for (let a = 1; a <= r; a++)
      l[i][a] = Math.min(
        l[i - 1][a] + 1,
        l[i][a - 1] + 1,
        l[i - 1][a - 1] + (e[i - 1] === n[a - 1] ? 0 : 1),
      );
  return l[t][r];
}
function Jc(e, n) {
  const t = fe(e),
    r = fe(n);
  if (!t || !r) return 0;
  const l = Yp(t, r);
  return Math.max(0, Math.round((1 - l / Math.max(t.length, r.length)) * 100));
}
function Xp({ target: e }) {
  const [n, t] = R.useState({ status: "idle" }),
    r = () => {
      const l = window,
        i = l.SpeechRecognition || l.webkitSpeechRecognition;
      if (!i) {
        t({
          status: "error",
          msg: "المتصفح ده مش بيدعم التعرّف على الكلام، فمفيش نسبة."
        });
        return;
      }
      const a = new i();
      ((a.lang = "fr-FR"),
        (a.interimResults = !1),
        (a.maxAlternatives = 1),
        t({ status: "listening" }),
        (a.onresult = (o) => {
          const u = o.results[0][0].transcript;
          t({ status: "done", score: Jc(u, e), heard: u });
        }),
        (a.onerror = (o) => {
          const u = o && o.error ? String(o.error) : "unknown",
            c =
              u === "not-allowed" || u === "service-not-allowed"
                ? "المايك مقفول في الصفحة دي. العارض مش سامح للصفحة تفتح المايك، فمش بندّي نسبة وهمية. التدريب ده بيشتغل لما المنصة تبقى على دومين."
                : u === "no-speech"
                  ? "مسمعتش حاجة. دوس تاني وقولها أوضح."
                  : "حصلت مشكلة في المايك (" +
                    u +
                    "). جرّب تاني أو استخدم التقييم الذاتي تحت.";
          t({ status: "error", msg: c });
        }));
      try {
        a.start();
      } catch {
        t({ status: "error", msg: "مش قادر أفتح المايك هنا." });
      }
    };
  return s.jsxs("div", {
    className: "fr-speakcheck",
    children: [
      s.jsx("button", {
        type: "button",
        className: "fr-mark",
        onClick: r,
        disabled: n.status === "listening",
        children: n.status === "listening" ? "بسمعك..." : "جرّب نطقك بالمايك"
      }),
      n.status === "done"
        ? s.jsxs("span", {
            className: n.score && n.score >= 75 ? "fr-fb ok" : "fr-fb bad",
            children: [
              x(n.score),
              "٪ ",
              n.score && n.score >= 75 ? "· تمام، قلتها صح" : "· قرّب تاني",
              " · سمعت: ",
              n.heard
            ]
          })
        : null,
      n.status === "error"
        ? s.jsx("span", { className: "fr-fb bad", children: n.msg })
        : null
    ]
  });
}
function Kc({ items: e, onScore: n }) {
  const [t, r] = R.useState({}),
    l = Object.keys(t).length,
    i = Object.values(t).filter(Boolean).length,
    a = l === e.length,
    o = (u, c) => {
      const v = { ...t, [u]: c };
      (r(v),
        Object.keys(v).length === e.length &&
          n(Object.values(v).filter(Boolean).length, e.length));
    };
  return s.jsxs("div", {
    className: "fr-pron",
    children: [
      s.jsx("p", {
        className: "fr-muted fr-small",
        children:
          "اسمع الجملة، قولها بصوت عالي، وبعدين قيّم نفسك بصراحة. التطبيق مش بيحلل صوتك، التقييم منك إنت."
      }),
      s.jsx("ul", {
        className: "fr-pron-list",
        children: e.map((u, c) =>
          s.jsxs(
            "li",
            {
              className: "fr-pron-item",
              children: [
                s.jsxs("div", {
                  className: "fr-pron-main",
                  children: [
                    s.jsx("span", {
                      className: "fr-fr",
                      dir: "ltr",
                      children: u.fr
                    }),
                    s.jsx("span", { className: "fr-pron-ar", children: u.ar })
                  ]
                }),
                s.jsx(Xp, { target: u.fr }),
                s.jsxs("div", {
                  className: "fr-pron-actions",
                  children: [
                    s.jsx(Oe, { text: u.fr }),
                    s.jsx("button", {
                      type: "button",
                      className: t[c] === !0 ? "fr-mark is-ok" : "fr-mark",
                      onClick: () => o(c, !0),
                      children: "قلتها صح"
                    }),
                    s.jsx("button", {
                      type: "button",
                      className: t[c] === !1 ? "fr-mark is-bad" : "fr-mark",
                      onClick: () => o(c, !1),
                      children: "محتاج أتدرب"
                    })
                  ]
                })
              ]
            },
            c,
          ),
        )
      }),
      a
        ? s.jsxs("p", {
            className: "fr-fb ok",
            children: ["تدريب النطق: ", x(i), " من ", x(e.length), "."]
          })
        : s.jsxs("p", {
            className: "fr-muted fr-small",
            children: [x(l), " من ", x(e.length)]
          })
    ]
  });
}
function bc({ reading: e, onAnswer: n }) {
  const [t, r] = R.useState(!1),
    [l, i] = R.useState({}),
    a = Object.values(l).filter(Boolean).length;
  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "القراءة" }),
      s.jsx("p", { className: "fr-next-title", children: e.title }),
      s.jsx("p", {
        className: "fr-muted fr-small",
        children:
          "اقرا الفرنسي الأول من غير ترجمة، وجاوب من النص. مش لازم تفهم كل كلمة، المهم تفهم الفكرة."
      }),
      s.jsxs("div", {
        className: "fr-read",
        children: [
          s.jsx("p", { className: "fr-read-text", dir: "ltr", children: e.fr }),
          s.jsx(Oe, { text: e.fr })
        ]
      }),
      s.jsx("button", {
        type: "button",
        className: "fr-btn fr-btn-small",
        onClick: () => r(!t),
        children: t ? "اخفي الترجمة" : "شوف الترجمة بعد ما تحاول"
      }),
      t ? s.jsx("p", { className: "fr-p", children: e.ar }) : null,
      s.jsx("div", {
        className: "fr-cards",
        children: e.words.map((o) =>
          s.jsxs(
            "article",
            {
              className: "fr-scene",
              children: [
                s.jsxs("div", {
                  className: "fr-scene-body",
                  children: [
                    s.jsx("span", {
                      className: "fr-scene-label",
                      dir: "ltr",
                      children: o.fr
                    }),
                    s.jsx("span", {
                      className: "fr-scene-sub",
                      children: o.ar
                    })
                  ]
                }),
                s.jsx(Oe, { text: o.fr })
              ]
            },
            o.fr,
          ),
        )
      }),
      s.jsxs("div", {
        className: "fr-between",
        children: [
          s.jsx("strong", { className: "fr-h2", children: "أسئلة الفهم" }),
          s.jsxs("span", {
            className: "fr-muted fr-small",
            children: [x(a), " من ", x(e.questions.length)]
          })
        ]
      }),
      e.questions.map((o, u) =>
        s.jsx(
          Et,
          {
            ex: o,
            index: 1e3 + u,
            onAnswer: (c, v, h) => {
              (i((f) => ({ ...f, [c]: v })), n(c, v, h));
            }
          },
          u,
        ),
      )
    ]
  });
}
function Qx() {
  var items = [
    {
      type: "mcq",
      q: "كلمة cinq فيها أنهي صوت أنفي؟",
      options: ["الصوت /ɛ̃/ (in)", "الصوت /ɔ̃/ (on)", "الصوت /ɑ̃/ (an)"],
      answer: 0,
      why: "cinq /sɛ̃k/ فيها in الأنفية، والنون مش بتتنطق حرف لوحدها."
    },
    {
      type: "mcq",
      q: "أنهي كلمة فيها صوت eu /ø/؟",
      options: ["salut", "café", "deux"],
      answer: 2,
      why: "deux /dø/ فيها eu، وشفايفك مدوّرة. salut و café مفيهمش الصوت ده."
    },
    {
      type: "mcq",
      q: "في café الـ é مقفولة ولا مفتوحة؟",
      options: ["مفتوحة زي e في pen", "مقفولة زي «كافيه»", "صامتة في آخر الكلمة"],
      answer: 1,
      why: "é مقفولة /e/ زي «إيه» من غير مد، وè مفتوحة /ɛ/ زي e في pen. الفرق في الانفتاح مش في الطول."
    },
    {
      type: "mcq",
      q: "«garçon» معناها إيه؟",
      options: ["ولد", "قهوة", "شكرًا"],
      answer: 0,
      why: "garçon = ولد، والـ ç فيها بتتنطق /s/."
    },
    {
      type: "mcq",
      q: "«Un café, s'il vous plaît» معناها إيه؟",
      options: ["مع السلامة، أشوفك قريب", "قهوة، لو سمحت", "شكرًا جزيلًا"],
      answer: 1,
      why: "دي جملة الدرس: قهوة، لو سمحت. s'il vous plaît = لو سمحت."
    },
    {
      type: "mcq",
      q: "عايز تقول «مع السلامة» — تقول إيه؟",
      options: ["bonjour", "merci", "au revoir"],
      answer: 2,
      why: "au revoir = مع السلامة، وbonjour = مرحبًا، وmerci = شكرًا."
    }
  ];
  var st = R.useState({}),
    ans = st[0],
    setAns = st[1],
    rd = R.useState(0),
    round = rd[0],
    setRound = rd[1],
    keys = Object.keys(ans),
    answered = keys.length,
    right = keys.filter(function (k) {
      return ans[k];
    }).length;
  return s.jsxs("section", {
    id: "lesson-exercises",
    className: "fr-section fr-exercise-box",
    children: [
      s.jsxs("div", {
        className: "fr-between",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "تدريبات مكتوبة على الدرس" }),
          s.jsxs("span", {
            className: "fr-muted fr-small",
            children: [x(answered), " من ", x(items.length), " · ", x(right), " صح"]
          })
        ]
      }),
      s.jsx("p", {
        className: "fr-muted fr-small",
        children: "ستة أسئلة من اللي في الصفحة دي: الأصوات والكلمات والجمل. دوس على الاختيار وهتعرف على طول صح ولا غلط."
      }),
      items.map(function (ex, i) {
        return s.jsx(
          Et,
          {
            ex: ex,
            index: 100 + i,
            onAnswer: function (idx, ok) {
              setAns(function (a) {
                var b = Object.assign({}, a);
                b[idx] = !!ok;
                return b;
              });
            }
          },
          String(round) + "-" + i,
        );
      }),
      s.jsxs("div", {
        className: "fr-between",
        children: [
          s.jsx("span", {
            className: "fr-muted fr-small",
            children:
              answered === 0
                ? "لسه ما جاوبتش"
                : answered === items.length
                  ? "خلّصت الستة: " + x(right) + " صح من " + x(items.length)
                  : "جاوبت " + x(answered) + " من " + x(items.length)
          }),
          s.jsx("button", {
            type: "button",
            className: "fr-btn fr-btn-small",
            onClick: function () {
              setAns({});
              setRound(round + 1);
            },
            children: "جرّب تاني"
          })
        ]
      })
    ]
  });
}
function PleoSndTbl() {
  var SND = { u: "u", eu: "eu", on: "on", an: "an", in: "in", "é / è": "e" };
  var rows = [
    { l: "u", sym: "/y/", ex: "tu", note: "شفايفك مدورة زي ما بتصفر، والصوت بيطلع من قدام الفم." },
    { l: "eu", sym: "/ø/", ex: "deux", note: "شفايفك مدوّرة، والصوت في وسط الفم بين الفتح والضم." },
    { l: "r", sym: "/ʁ/", ex: "merci", note: "من الزور وبخفّة، من غير شدّة ولا تكرار." },
    { l: "j", sym: "/ʒ/", ex: "bonjour", note: "صوت مجهور من وسط الفم، شفايفك متقدّمة والزور بيتهزّ (زي s في measure الإنجليزية)، ومش زي الجيم المصرية. بيتكتب j، أو g قبل e/i/y (manger، girafe)." },
    { l: "on", sym: "/ɔ̃/", ex: "bonjour", note: "صوت واحد من الأنف، من غير نون كاملة في الآخر." },
    { l: "an", sym: "/ɑ̃/", ex: "français", note: "صوت أنفي مختلف عن on، مش نفس الصوت — زي France /fʁɑ̃s/." },
    { l: "in", sym: "/ɛ̃/", ex: "cinq", note: "صوت أنفي مختلف عن الاتنين اللي فوق." },
    { l: "é / è", sym: "/e/ · /ɛ/", ex: "café · père", note: "é مقفولة /e/ (الفم شبه مقفول)، وè مفتوحة /ɛ/ (الفم أوسع) — زي e في كلمة pen. الفرق في درجة الانفتاح، مش في الطول." }
  ];
  return s.jsxs("table", {
        className: "fr-table fr-snd",
        children: [
          s.jsx("thead", {
            children: s.jsxs("tr", {
              children: [
                s.jsx("th", { children: "الحرف" }),
                s.jsx("th", { children: "مثال" })
              ]
            })
          }),
          s.jsx("tbody", {
            children: rows.flatMap(function (r, i) {
              return [
                s.jsxs(
                  "tr",
                  {
                    className: "fr-snd-row",
                    children: [
                      s.jsx("td", {
                        className: "fr-snd-l",
                        children: s.jsxs("button", {
                          type: "button",
                          className: "fr-snd-lb",
                          "aria-label": "اسمع الصوت",
                          onClick: function () {
                            jt(SND[r.l] || r.ex);
                          },
                          children: [
                            s.jsx("span", { className: "fr-snd-dot", "aria-hidden": "true" }),
                            s.jsx("span", { children: r.l }),
                            s.jsx("span", { className: "fr-snd-sym", dir: "ltr", children: r.sym })
                          ]
                        })
                      }),
                      s.jsxs("td", {
                        className: "fr-snd-ex",
                        children: [
                          s.jsx("span", { className: "fr-fr", dir: "ltr", children: r.ex })
                        ]
                      })
                    ]
                  },
                  "r" + i,
                ),
                s.jsx(
                  "tr",
                  {
                    className: "fr-snd-note",
                    children: s.jsx("td", { colSpan: 2, children: r.note })
                  },
                  "n" + i,
                )
              ];
            })
          })
        ]
  });
}
function PleoStep({ n: num, title: t, line: l, nextHref: nh, nextLabel: nl, children: ch }) {
  return s.jsxs("section", {
    className: "fr-section fr-step",
    id: "step-" + num,
    children: [
      s.jsxs("div", {
        className: "fr-part fr-part-static",
        children: [
          s.jsx("span", { className: "fr-part-n", children: x(num) }),
          s.jsxs("span", {
            className: "fr-part-body",
            children: [
              s.jsx("span", { className: "fr-part-title", children: t }),
              s.jsx("span", { className: "fr-muted fr-small", children: l })
            ]
          }),
          num === 1
            ? s.jsx("span", { className: "fr-chip", children: "ابدأ هنا" })
            : s.jsx("a", {
                className: "fr-part-go",
                href: "#step-" + (num + 1),
                "aria-hidden": "true",
                children: "‹"
              })
        ]
      }),
      ch,
      s.jsx("a", {
        className: "fr-btn fr-btn-primary fr-btn-wide",
        href: nh,
        children: nl
      })
    ]
  });
}
function PleoSeq({ nodes: ns, kinds: ks, start: st, on: en, tot: tt, titles: tl, nextTo: nt, onNext: onc }) {
  if (!en) return ns;
  var count = 0;
  for (var i = 0; i < ns.length; i++) {
    if (ns[i] && !(ks && ks[i] === "step")) count++;
  }
  var total = tt || st + count;
  var n = st;
  return ns.map(function (node, i) {
    if (!node) return null;
    if (ks && ks[i] === "step") return node;
    n++;
    var num = n;
    var last = num === total;
    return s.jsxs(
      "section",
      {
        className: "fr-section fr-step",
        id: "step-" + num,
        children: [
          s.jsxs("div", {
            className: "fr-part fr-part-static",
            children: [
              s.jsx("span", { className: "fr-part-n", children: x(num) }),
              s.jsxs("span", {
                className: "fr-part-body",
                children: [
                  tl && tl[i]
                    ? s.jsx("span", { className: "fr-part-title", children: tl[i] })
                    : null
                ]
              }),
              num === 1
                ? s.jsx("span", { className: "fr-chip", children: "ابدأ هنا" })
                : s.jsx("a", {
                    className: "fr-part-go",
                    href: "#step-" + (num + 1),
                    "aria-hidden": "true",
                    children: "‹"
                  })
            ]
          }),
          node,
          s.jsx("a", {
            className: "fr-btn fr-btn-primary fr-btn-wide",
            href: nt || (last ? "/tests" : "#step-" + (num + 1)),
            onClick: onc || void 0,
            children: nt ? "كمّل للمرحلة اللي بعدها" : last ? "خلصت الدرس — روح للاختبارات" : "كمّل للخطوة اللي بعدها"
          })
        ]
      },
      i,
    );
  });
}
function PleoSayBtn({ text: t, audio: au }) {
  return s.jsx("button", {
    type: "button",
    className: "fr-speak fr-speak-ico",
    "aria-label": "اسمع " + t,
    onClick: function () {
      if (au) {
        try {
          var a = new Audio(au);
          a.play();
          return;
        } catch (e) {}
      }
      jt(t);
    },
    children: s.jsxs("svg", {
      viewBox: "0 0 24 24",
      width: 16,
      height: 16,
      "aria-hidden": "true",
      fill: "none",
      stroke: "currentColor",
      strokeWidth: "1.8",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      children: [
        s.jsx("path", { d: "M11 5 6.5 9H3v6h3.5L11 19V5Z" }),
        s.jsx("path", { d: "M15.5 8.5a5 5 0 0 1 0 7" }),
        s.jsx("path", { d: "M18 6a8.5 8.5 0 0 1 0 12" })
      ]
    })
  });
}
function PleoWords({ words: ws }) {
  return s.jsx("ul", {
    className: "fr-words",
    children: ws.map(function (w) {
      return s.jsxs(
        "li",
        {
          className: "fr-word",
          children: [
            s.jsxs("div", {
              className: "fr-word-main",
              children: [
                s.jsx("span", { className: "fr-fr", dir: "ltr", children: w.fr }),
                pleoPron(w.fr) ? s.jsx("span", { className: "fr-ipa", dir: "ltr", children: pleoPron(w.fr).ipa }) : null,
                __hasRec(w.fr) ? null : s.jsx("span", { className: "fr-tiny fr-muted", children: "صوت المتصفح" })
              ]
            }),
            s.jsx(PleoSayBtn, { text: w.fr }),
            s.jsx("span", { className: "fr-word-ar", children: w.ar })
          ]
        },
        w.fr,
      );
    })
  });
}
function PleoLines({ lines: ls }) {
  return s.jsx("ol", {
    className: "fr-dialogue",
    children: ls.map(function (l, i) {
      return s.jsx(
        "li",
        {
          className: "fr-line fr-line-solo",
          children: [
            s.jsxs("div", {
              className: "fr-line-body",
              children: [
                s.jsx("span", { className: "fr-fr", dir: "ltr", children: l.fr }),
                s.jsx("span", { className: "fr-line-ar", children: l.ar }),
                __hasRec(l.fr) ? null : s.jsx("span", { className: "fr-tiny fr-muted", children: "صوت المتصفح" })
              ]
            }),
            s.jsx(PleoSayBtn, { text: l.fr })
          ]
        },
        i,
      );
    })
  });
}
const PLEO_OUT = {
  1: [
    { id: "1-1", t: "تطلّع أصوات u و eu و r من غير ما تحوّلها لصوت عربي", ex: [0, 3, 5] },
    { id: "1-2", t: "تعرف إمتى الحرف الأخير بيتنطق وإمتى بيتسكت", ex: [4, 7] },
    { id: "1-3", t: "تصلّح أشهر غلطة مصرية في نطق j في bonjour", ex: [1, 6, 8, 9] }
  ],
  2: [
    { id: "2-1", t: "تسلّم في الوقت الصح: bonjour ولا bonsoir", ex: [0, 3] },
    { id: "2-2", t: "تفرّق بين tu و vous وتعرف إمتى تقول كل واحدة", ex: [2, 4] },
    { id: "2-3", t: "تعرّف نفسك في 3 جمل وتقفل الكلام زي الفرنساويين", ex: [1, 5, 6, 7, 8, 9] }
  ],
  3: [
    { id: "3-1", t: "تصرف فعل être مع كل الضمائر من غير تفكير", ex: [4, 5, 7] },
    { id: "3-2", t: "تحوّل الجنسية من مذكر لمؤنث وتعرف أنهي جنسيات نطقها بيتغير", ex: [0, 3, 6, 9] },
    { id: "3-3", t: "تقول إنت منين وإنت بتعرّف نفسك في حوار", ex: [1, 2, 8] }
  ],
  5: [
    { id: "5-1", t: "تصرّف فعل -er مع كل ضمير من غير ما تنسى النهاية", ex: [0, 2, 3, 7] },
    { id: "5-2", t: "تعرف إن je وtu وil وils بيتنطقوا نفس النطق في الأفعال اللي أولها ساكن، والفرق في nous وvous", ex: [4, 8] },
    { id: "5-3", t: "تحكي عن نفسك بجملة فيها فعل: j'habite، j'aime، je parle", ex: [1, 5, 6, 9] }
  ],
  6: [
    { id: "6-1", t: "تعدّ من 1 لـ 12 من غير ما تفكر", ex: [0, 1, 3, 9] },
    { id: "6-2", t: "تعرف 13 لـ 20 وإزاي الأرقام الكبيرة بتركب", ex: [2, 4, 7] },
    { id: "6-3", t: "تقول سنك بالفعل الصح (avoir) مش être", ex: [5, 6, 8] }
  ],
  7: [
    { id: "7-1", t: "تسأل بـ est-ce que من غير ما تعكّس الكلام", ex: [0, 2, 6] },
    { id: "7-2", t: "تستخدم أدوات السؤال في مكانها الصح", ex: [1, 3, 5, 9] },
    { id: "7-3", t: "تعرف الفرق بين est-ce que والرفع الرسمي", ex: [4, 7, 8] }
  ],
  8: [
    { id: "8-1", t: "تنفي جملة بترتيب ne + فعل + pas", ex: [0, 1, 3, 9] },
    { id: "8-2", t: "تعرف إن ne بتبقى n' قبل متحرك", ex: [4, 6, 8] },
    { id: "8-3", t: "تفهم النفي المسموع وفي الكتابة", ex: [2, 5, 7] }
  ],
  9: [
    { id: "9-1", t: "تحط الصفة بعد الاسم في مكانها الصح", ex: [0, 5, 9] },
    { id: "9-2", t: "تطابق الصفة: مؤنث وجمع", ex: [1, 2, 3, 7] },
    { id: "9-3", t: "تعرف الصفات الشاذة واللي بتتقدم", ex: [4, 6, 8] }
  ],
  10: [
    { id: "10-1", t: "تقول الساعة وتسأل عنها", ex: [0, 1, 2, 3] },
    { id: "10-2", t: "تعرف أيام الأسبوع", ex: [4, 7, 8] },
    { id: "10-3", t: "تحدد ميعاد بـ à وde … à وle", ex: [5, 6, 9] }
  ],
  11: [
    { id: "11-1", t: "تطلب بأدب بـ je voudrais وs'il vous plaît", ex: [0, 3, 5, 7] },
    { id: "11-2", t: "تسأل عن السعر وتطلب الحساب", ex: [1, 4, 9] },
    { id: "11-3", t: "تستخدم du / de la / des صح", ex: [2, 6, 8] }
  ],
  12: [
    { id: "12-1", t: "تراجع الأدوات والجنس والأفعال الأساسية", ex: [0, 1, 2, 3] },
    { id: "12-2", t: "تراجع السؤال والنفي", ex: [4, 5, 7] },
    { id: "12-3", t: "تراجع الوصف والمطعم والمفردات", ex: [6, 8, 9] }
  ],
  13: [
    { id: "13-1", t: "تسمّي أفراد العيلة بأداتهم", ex: [0, 1, 6, 7] },
    { id: "13-2", t: "تقول عندك كام أخ وأخت", ex: [2, 5, 8] },
    { id: "13-3", t: "تستخدم mon وma وmes صح", ex: [3, 4, 9] }
  ],
  14: [
    { id: "14-1", t: "تسمّي الأكل والشرب الأساسي", ex: [0, 4, 8] },
    { id: "14-2", t: "تقول بتحب إيه بـ le وla", ex: [1, 5, 7] },
    { id: "14-3", t: "تستخدم du وde la وde في النفي", ex: [2, 3, 6, 9] }
  ],
  15: [
    { id: "15-1", t: "تسمّي أجزاء البيت والأثاث", ex: [0, 2, 6, 7] },
    { id: "15-2", t: "توصف بيتك بـ il y a وest", ex: [1, 4, 9] },
    { id: "15-3", t: "تستخدم dans وsur وsous", ex: [3, 5, 8] }
  ],
  16: [
    { id: "16-1", t: "تسمّي أماكن المدينة", ex: [0, 2, 7] },
    { id: "16-2", t: "تسأل «فين…؟» صح", ex: [3, 9] },
    { id: "16-3", t: "تدي إرشاد وتفهمه", ex: [1, 4, 5, 6, 8] }
  ],
  17: [
    { id: "17-1", t: "تسمّي حاجات التسوّق", ex: [0, 2, 6, 7] },
    { id: "17-2", t: "تسأل عن السعر والمقاس", ex: [1, 3, 9] },
    { id: "17-3", t: "تقول رأيك في السعر", ex: [4, 5, 8] }
  ],
  18: [
    { id: "18-1", t: "تسمّي الهوايات", ex: [0, 2, 4, 7] },
    { id: "18-2", t: "تسأل وتجاوب عن الوقت الحر", ex: [3, 5, 9] },
    { id: "18-3", t: "تفرّق بين jouer à وfaire du", ex: [1, 6, 8] }
  ],
  19: [
    { id: "19-1", t: "تسمّي كلمات المواقف اليومية", ex: [0, 2, 4, 7] },
    { id: "19-2", t: "تحجز ميعاد وتقول الوجع", ex: [1, 5, 9] },
    { id: "19-3", t: "تطلب بذوق", ex: [3, 6, 8] }
  ]
};
function Gp({ lesson: e, stage: st, onFinish: n, hwSaved: t, onHw: r, progress: pg, save: sv }) {
  if (e.n === 1 && !e.__reord) {
    e.__reord = 1;
    var __lead = [];
    while (e.blocks.length && e.blocks[0].kind === "text") __lead.push(e.blocks.shift());
    var __dj = -1;
    for (var __i = 0; __i < e.blocks.length; __i++) {
      if (e.blocks[__i].kind === "dialogue") { __dj = __i; break; }
    }
    if (__lead.length && __dj >= 0) e.blocks.splice.apply(e.blocks, [__dj + 1, 0].concat(__lead));
  }
  var __S = st || "intro";
  var __wc = 0, __lc = 0;
  for (var __bi = 0; __bi < e.blocks.length; __bi++) {
    if (e.blocks[__bi].kind === "words") __wc += e.blocks[__bi].words.length;
    if (e.blocks[__bi].kind === "dialogue") __lc += e.blocks[__bi].lines.length;
  }
  var __bl = e.blocks.filter(function (g) {
    if (__S === "words") return g.kind === "words" || g.kind === "dialogue";
    if (__S === "pronunciation") return g.kind !== "words" && g.kind !== "dialogue";
    return false;
  });
  var __STAGES = [
    { k: "intro", n: 1, t: "بداية الدرس" },
    { k: "words", n: 2, t: "الكلمات والجمل" },
    { k: "pronunciation", n: 3, t: "النطق" },
    { k: "reading", n: 4, t: "القراءة" },
    { k: "practice", n: 5, t: "التدريبات" },
    { k: "homework", n: 6, t: "الواجب" },
    { k: "complete", n: 7, t: "الملخص" }
  ];
  var __NX = {
    words: "/lesson/" + e.n + "/pronunciation",
    pronunciation: "/lesson/" + e.n + "/reading",
    reading: "/lesson/" + e.n + "/practice",
    practice: "/lesson/" + e.n + "/homework",
    homework: "/lesson/" + e.n + "/complete",
    complete: "/course"
  };
  var __prog = {};
  try { __prog = JSON.parse(localStorage.getItem("parleo.stages." + e.n) || "{}") || {}; } catch (e9) { __prog = {}; }
  var __any = false;
  for (var __k in __prog) { __any = true; }
  var __resume = null;
  if (__any) { for (var __q = 0; __q < __STAGES.length; __q++) { if (__prog[__STAGES[__q].k] !== "complete") { __resume = __STAGES[__q].k; break; } } }
  var __okey = "parleo.outcomes." + e.n;
  var __out = function (id) {
    try { var m = JSON.parse(localStorage.getItem(__okey) || "{}") || {}; return m[id] || { a: 0, r: 0, last: null, at: null }; } catch (e6) { return { a: 0, r: 0, last: null, at: null }; }
  };
  var __rec = function (idx, ok) {
    var list = PLEO_OUT[e.n] || [], oid = null;
    for (var q2 = 0; q2 < list.length; q2++) { if (list[q2].ex.indexOf(idx) >= 0) { oid = list[q2].id; break; } }
    if (!oid) return;
    try {
      var m = JSON.parse(localStorage.getItem(__okey) || "{}") || {};
      var r0 = m[oid] || { a: 0, r: 0, last: null, at: null };
      m[oid] = { a: r0.a + 1, r: r0.r + (ok ? 1 : 0), last: !!ok, at: new Date().toISOString().slice(0, 10) };
      localStorage.setItem(__okey, JSON.stringify(m));
    } catch (e5) {}
  };
  var __markDone = function () {
    try { var m = JSON.parse(localStorage.getItem("parleo.stages." + e.n) || "{}") || {}; m[st] = "complete"; localStorage.setItem("parleo.stages." + e.n, JSON.stringify(m)); } catch (e8) {}
  };
  R.useEffect(function () {
    if (st !== "words" || !sv || !pg) return;
    var cur = pg.srs || {}, add = {}, ch = false;
    e.blocks.forEach(function (b) {
      if (b.kind === "words") b.words.forEach(function (w) { var id = "l" + e.n + ":w:" + w.fr; if (!cur[id]) { add[id] = { id: id, l: 0, b: 0, due: an(), w: 0, k: "word", f: w.fr, a: w.ar }; ch = true; } });
      if (b.kind === "dialogue") b.lines.forEach(function (l3) { var id = "l" + e.n + ":s:" + l3.fr; if (!cur[id]) { add[id] = { id: id, l: 0, b: 0, due: an(), w: 0, k: "sentence", f: l3.fr, a: l3.ar }; ch = true; } });
    });
    if (ch) sv(Object.assign({}, pg, { srs: Object.assign({}, cur, add), days: Array.from(new Set([].concat(pg.days || [], [an()]))) }));
  }, [st]);

  R.useEffect(function () {
    if (!st) return;
    try { var m = JSON.parse(localStorage.getItem("parleo.stages." + e.n) || "{}") || {}; if (!m[st]) { m[st] = "started"; localStorage.setItem("parleo.stages." + e.n, JSON.stringify(m)); } } catch (e7) {}
  }, [st]);

  const [l, i] = R.useState({}),
    [a, o] = R.useState(!1),
    [u, c] = R.useState(!!t),
    [v, h] = R.useState(null),
    f = Object.keys(l)
      .map(Number)
      .filter((g) => g < 100),
    y = f.length,
    w = f.filter((g) => l[g].correct).length,
    N = Object.values(l)
      .filter((g) => !g.correct)
      .map((g) => g.missed),
    T = (g) => {
      const _ = e.exercises
          .map((te, be) => (g(te, be) ? be : -1))
          .filter((te) => te >= 0),
        F = _.filter((te) => l[te] && l[te].correct).length,
        b = _.filter((te) => !!l[te]).length;
      return { right: F, total: _.length, answered: b };
    },
    p = T((g) => g.type === "mcq" && !!g.listen),
    d = T((g) => g.type === "input"),
    m = e.reading.questions.map((g, _) => 1e3 + _),
    S = {
      right: m.filter((g) => l[g] && l[g].correct).length,
      total: m.length,
      answered: m.filter((g) => !!l[g]).length
    },
    L = e.blocks.reduce(
      (g, _) => g + (_.kind === "pron" ? _.items.length : 0),
      0,
    ),
    j = v
      ? { right: v.right, total: v.total, answered: v.total }
      : { right: 0, total: L, answered: 0 },
    k = [
      { name: "الاستماع", ...p },
      { name: "القراءة", ...S },
      { name: "الكتابة", ...d },
      { name: "التحدث", ...j }
    ],
    E = k.filter(
      (g) => g.answered > 0 && g.total > 0 && g.right / g.total < 0.7,
    );
  return s.jsxs(s.Fragment, {
    children: [
      s.jsx("p", {
        className: "fr-level-line",
        children: "مستوى A1 · فرنساوي من الصفر"
      }),
      st ? s.jsxs("section", { className: "fr-section fr-intro", children: [ s.jsxs("div", { className: "fr-card", children: [ s.jsxs("div", { className: "fr-between", children: [ s.jsx("span", { className: "fr-chip", children: "مرحلة " + x({ words: 2, pronunciation: 3, reading: 4, practice: 5, homework: 6, complete: 7 }[st]) + " من 7" }), s.jsx("span", { className: "fr-muted fr-small", children: "الدرس " + x(e.n) }) ] }), s.jsx("p", { className: "fr-muted fr-small", style: { margin: 0, fontWeight: 600 }, children: e.title }), s.jsx("h1", { className: "fr-h1", style: { margin: 0 }, children: { words: "الكلمات والجمل", pronunciation: "النطق", reading: "القراءة", practice: "التدريبات", homework: "الواجب", complete: "ملخص الدرس" }[st] }), s.jsx("p", { className: "fr-goal", style: { margin: 0 }, children: { words: "هنا هتسمع كل كلمة وتقولها بصوتك، وبعدها تقرا الجمل.", pronunciation: "هنا هتسمع الأصوات وتجربها، وفي الآخر تدريب نطق بتقيّم فيه نفسك — مفيش تقييم آلي.", reading: "هنا هتقرا النص مرة كاملة، وبعدها تجاوب على الأسئلة.", practice: "جاوب كل تدريب، وهتشوف تفسير الإجابة على طول، صح كانت أو غلط.", homework: "مهمة قصيرة تثبّت الدرس، اعملها في 10 دقايق.", complete: "شوف اللي خلصته ونتيجة كل هدف، وبعدها اختار خطوتك الجاية." }[st] }), s.jsx("p", { className: "fr-muted fr-small", style: { margin: 0 }, children: (e.n === 1 ? { words: "فيديو الشرح الأول، وبعده 12 كلمة و4 جمل.", pronunciation: "جدول الأصوات، وفيديو تدريب الأصوات، وتلات قواعد، وبعدهم تدريب صوتي.", reading: "نص قصير وأسئلة عليه.", practice: "اختيار من متعدد وكتابة، مع تصحيح وتفسير.", homework: "مهمة قصيرة تثبّت اللي اتعلمته.", complete: "شوف اللي خلصته في الدرس ده." } : { words: x(__wc) + " " + arN(__wc, "كلمة", "كلمتين", "كلمات", "كلمة") + " و" + x(__lc) + " " + arN(__lc, "جملة", "جملتين", "جمل", "جملة") + "، بمعانيها ونطقها.", pronunciation: "قواعد النطق، وتدريب صوتي، وتدريب النطق.", reading: "نص قصير وأسئلة عليه.", practice: "اختيار من متعدد وكتابة، مع تصحيح وتفسير.", homework: "مهمة قصيرة تثبّت اللي اتعلمته.", complete: "شوف اللي خلصته في الدرس ده." })[st] }) ] }), s.jsx("div", { className: "fr-strip", style: { display: "flex", flexWrap: "wrap", gap: "6px" }, children: __STAGES.map(function (sg) { var v = __prog[sg.k] || ""; return s.jsxs("a", { className: "fr-dot" + (sg.k === st ? " is-cur" : v === "complete" ? " is-done" : ""), href: sg.k === "intro" ? "/lesson/" + e.n : "/lesson/" + e.n + "/" + sg.k, title: sg.t, "aria-label": sg.t, style: { width: "auto", height: "auto", minWidth: 0, padding: "4px 9px", borderRadius: "999px", display: "inline-flex", alignItems: "center", gap: "5px", fontSize: "11px", lineHeight: 1.2 }, children: [ x(sg.n), s.jsx("span", { style: { fontWeight: 600 }, children: sg.t }) ] }, sg.k); }) }) ] }) : null,
      st ? null : ((e.video && e.video.pending) || !(window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n])
        ? s.jsxs("section", {
            className: "fr-section fr-intro",
            children: [
              s.jsxs("div", {
                className: "fr-card",
                children: [
                  s.jsxs("div", {
                    className: "fr-between",
                    children: [
                      s.jsx("span", {
                        className: "fr-chip",
                        children:
                          window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]
                            ? "فيديو الدرس"
                            : "قيد التسجيل"
                      }),
                      s.jsx("span", {
                        className: "fr-muted fr-small",
                        children:
                          window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]
                            ? "شوف الفيديو الأول، وبعدها كمّل المراحل"
                            : "شوف الفيديو الأول، وبعده المراحل"
                      })
                    ]
                  }),
                  s.jsx(PleoVideo, { n: e.n }),
                  s.jsx("h1", { className: "fr-h1", style: { margin: 0 }, children: e.title }),
                  ((String(location.pathname).replace(/\/$/, "") === "/lesson/1") && (window.PLEO_VIDEOS || {})["1-words"]) ? s.jsxs("div", { className: "fr-card", style: { marginTop: 14 }, children: [ s.jsx("div", { className: "fr-between", children: [ s.jsx("span", { className: "fr-chip", children: "فيديو الكلمات" }), s.jsx("span", { className: "fr-muted fr-small", children: "الحروف الأول، وبعدها الكلمات" }) ] }), s.jsx(PleoVideo, { n: "1-words" }) ] }) : null,
                  s.jsx("p", {
                    className: "fr-muted fr-small",
                    style: { margin: 0 },
                    children: "كل مراحل الدرس جاهزة ومكتوبة، والفيديو فوق."
                  })
                ]
              })
            ]
          })
        : s.jsxs("section", {
        className: "fr-section fr-intro",
        children: [
          s.jsxs("div", {
            className: "fr-card",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsxs("span", {
                    className: "fr-chip",
                    children: ["فيديو ", (window.PLEO_VLEN && window.PLEO_VLEN[e.n]) || (e.video && e.video.length ? e.video.length : ua)]
                  }),
                  s.jsx("span", {
                    className: "fr-muted fr-small",
                    children: "اتفرج بالترتيب"
                  })
                ]
              }),
              s.jsx("h1", {
                className: "fr-h1",
                style: { margin: 0 },
                children: e.title
              }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                style: { margin: 0 },
                children: e.n === 1 ? "إزاي تنطق أول كلمات فرنساوي صح." : e.goal
              }),
              s.jsx("span", {
                className: "fr-part-go",
                "aria-hidden": "true",
                children: "‹"
              })
            ]
          }),
          s.jsx(PleoVideo, { n: e.n }),
          ((String(location.pathname).replace(/\/$/, "") === "/lesson/1") && (window.PLEO_VIDEOS || {})["1-words"])
            ? s.jsxs("div", { className: "fr-card", style: { marginTop: 14 }, children: [
                s.jsx("div", { className: "fr-between", children: [
                  s.jsx("span", { className: "fr-chip", children: "فيديو الكلمات" }),
                  s.jsx("span", { className: "fr-muted fr-small", children: "الحروف الأول، وبعدها الكلمات" })
                ] }),
                s.jsx(PleoVideo, { n: "1-words" })
              ] })
            : null
        ]
      })),
      st ? null : s.jsxs("section", {
        className: "fr-card",
        children: [
          s.jsx("strong", { children: "أول مرة تتعلم فرنساوي؟ ابدأ من هنا" }),
          s.jsx("span", {
            className: "fr-muted fr-small",
            children:
              "مش محتاج تكون عارف أي كلمة مسبقًا. امشِ مع المراحل بالترتيب: اسمع الكلمة، قولها بصوتك، جرّب التدريبات، وراجع أخطاءك. ولو قفلت ورجعت، بيكمّل من آخر مرحلة وصلت لها — تقدّمك بيتحفظ في المتصفح، ولو دخلت بحسابك بيتزامن مع حسابك، فتلاقي الدروس اللي خلصتها على أي جهاز تدخل منه."
          }),
          s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", to: "/lesson/" + e.n + "/words", children: "ابدأ المرحلة الأولى" })
        ]
      }),
      st ? null : s.jsxs("section", {
        className: "fr-section fr-path",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "مسار الدرس" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            style: { margin: "0 0 10px" },
            children:
              "ابدأ بشرح الدرس، واتعلم الكلمات والنطق، وطبّق في القراءة والتدريبات، وبعدها حل الواجب وراجع ملخصك. اجتياز اختبار الوحدة يتطلب 70٪ على الأقل. سبع مراحل بالترتيب، كل مرحلة صفحة لوحدها، وفي آخرها زرار بيوديك للي بعدها." 
          }),
          s.jsx("div", {
            className: "fr-stagebar",
            children: __STAGES.map(function (sg) {
              var v = __prog[sg.k] || "";
              return s.jsxs("a", {
                className: "fr-stage-seg" + (v === "complete" ? " is-done" : v === "started" ? " is-on" : ""),
                href: sg.k === "intro" ? "/lesson/" + e.n : "/lesson/" + e.n + "/" + sg.k,
                children: [ s.jsx("span", { className: "fr-stage-n", children: x(sg.n) }), s.jsx("span", { className: "fr-stage-t", children: sg.t }) ]
              }, sg.k);
            })
          }),
          s.jsxs("div", {
            className: "fr-card",
            style: { marginTop: "12px" },
            children: [
              s.jsx("strong", { children: "هتتعلم إيه؟" }),
              s.jsxs("ul", { className: "fr-learn", children: e.n === 1 ? [
                s.jsx("li", { children: "12 كلمة جديدة" }),
                s.jsx("li", { children: "4 جمل فرنسية" }),
                s.jsx("li", { children: "أساسيات نطق الأصوات اللي مش في العربي" }),
                s.jsx("li", { children: "تفهم نص فرنسي قصير" })
              ] : (e.goals || []).map(function (gg, gi) { return s.jsx("li", { children: gg }, gi); }) }),
              s.jsx("span", { className: "fr-muted fr-small", children: (window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]) ? ("المدة: الفيديو لوحده " + ((window.PLEO_VLEN && window.PLEO_VLEN[e.n]) || e.video.length) + "، والباقي 6 مراحل قصيرة تقدر تقسّمها على جلسات · مستوى A1") : "المدة: 7 مراحل قصيرة تقدر تقسّمها على جلسات · مستوى A1 · فيديو الشرح لسه بيتسجل" })
            ]
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-primary fr-btn-wide",
            style: { marginTop: "12px" },
            to: __resume ? "/lesson/" + e.n + "/" + __resume : "/lesson/" + e.n + "/words",
            children: __resume ? "كمّل من حيث وقفت" : "ابدأ الدرس"
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-wide",
            style: { marginTop: "8px" },
            to: "/course",
            children: "رجوع للكورس"
          })
        ]
      }),
      e.warmup && e.warmup.length > 0 && st === "words" ? s.jsx(bp, { items: e.warmup }) : null,
      st === "words" && e.n === 1 ? s.jsxs("section", {
        className: "fr-section",
        children: s.jsxs("div", {
          className: "fr-card fr-vidcard",
          children: [
            s.jsxs("div", { className: "fr-between", children: [
              s.jsx("span", { className: "fr-chip", children: "4:10" }),
              s.jsx("span", { className: "fr-muted fr-small", children: "تدريب الكلمات والجمل" })
            ] }),
            s.jsx("video", { className: "fr-video-el fr-video-portrait", controls: !0, preload: "none", poster: "/img/poster-1-words-1c849fce.jpg", src: "/video/v216fc0638704a71ba7e9-1c5b4da8.mp4" }),
            s.jsx("a", { href: "#words-start", className: "fr-btn fr-btn-small", style: { marginTop: 8, alignSelf: "flex-start" }, children: "تخطى الشرح وابدأ الكلمات" })
          ]
        })
      }) : null,
      PleoSeq({ nodes: __bl.map((g, _) => {
        if (st === "words" && g.kind === "words")
          return s.jsxs("div", {
            id: "words-start",
            className: "fr-wordgroups",
            children: Array.from({ length: Math.max(3, Math.ceil(g.words.length / 4)) }, function (_, gi) { return gi; }).map(function (gi) {
              var ch = g.words.slice(gi * 4, gi * 4 + 4);
              return s.jsxs("div", {
                className: "fr-wordgroup",
                children: [
                  s.jsx("span", { className: "fr-wordgroup-t", children: ch.length === 1 ? "مجموعة " + x(gi + 1) + " · كلمة " + x(gi * 4 + 1) : "مجموعة " + x(gi + 1) + " · كلمات " + x(gi * 4 + 1) + "–" + x(gi * 4 + ch.length) }),
                  s.jsx("ul", {
                    className: "fr-words",
                    children: ch.map(function (w) {
                      return s.jsxs("li", {
                        className: "fr-word",
                        children: [
                          s.jsxs("div", { className: "fr-word-main", children: [
                            s.jsx("span", { className: "fr-fr", dir: "ltr", children: w.fr }),
                            pleoPron(w.fr)
                              ? s.jsx("span", { className: "fr-ipa", dir: "ltr", children: pleoPron(w.fr).ipa })
                              : null,
                            __hasRec(w.fr) ? null : s.jsx("span", { className: "fr-tiny fr-muted", children: "صوت المتصفح" })
                          ] }),
                          s.jsx(PleoSayBtn, { text: w.fr, audio: pleoPron(w.fr) ? pleoPron(w.fr).audio : null }),
                          s.jsx("span", { className: "fr-word-ar", children: w.ar })
                        ]
                      }, w.fr);
                    })
                  })
                ]
              }, gi);
            })
          });
        if (e.n === 1 && (!st || st === "pronunciation") && g.kind === "cards")
          return s.jsx(
            PleoStep,
            {
              n: 1,
              title: "الأصوات",
              line: "خد الجدول سطر سطر: كل سطر صوت واحد، وجنبه الرمز الصوتي وكلمة فيها الصوت ده.",
              nextHref: st ? __NX[st] : "#step-2",
              nextLabel: st ? "كمّل للمرحلة اللي بعدها" : "التالي: الكلمات",
              children: s.jsxs(s.Fragment, {
                children: [
                  s.jsxs("div", {
                    className: "fr-card fr-vidcard",
                    children: [
                      s.jsxs("div", {
                        className: "fr-between",
                        children: [
                          s.jsx("span", { className: "fr-chip", children: "1:21" }),
                          s.jsx("span", {
                            className: "fr-muted fr-small",
                            children: "تدريب الأصوات"
                          })
                        ]
                      }),
                      s.jsx("video", {
                        className: "fr-video-el fr-video-portrait",
                        controls: !0,
                        preload: "none",
                        src: "/video/v4af9bf3051a1d12f5424-0445998d.mp4"
                      })
                    ]
                  }),
                  s.jsx("h3", { className: "fr-h2", style: { marginTop: 20 }, children: "الحروف الفرنساوية الـ26" }),
                  s.jsx("p", { className: "fr-muted fr-small", children: "اسم الحرف في الفرنساوي مش هو الصوت اللي بيمثله في الكلمة. دوس «اسمع» تسمع اسم الحرف، وبعدها الأصوات." }),
                  s.jsx("div", { className: "fr-letters", children: Lp.map(function (l) { return s.jsxs("div", { className: "fr-letter", children: [ s.jsx("span", { className: "fr-letter-ch", dir: "ltr", children: l.ch }), s.jsx("span", { className: "fr-letter-name", dir: "ltr", children: l.name }), s.jsx("span", { className: "fr-letter-ipa", dir: "ltr", children: l.ipa }), s.jsx("button", { type: "button", className: "fr-btn fr-btn-small fr-letter-btn", onClick: function () { jt("letter:" + l.ch.charAt(0).toLowerCase()); }, children: "اسمع" }) ] }, l.ch); }) }),
                  s.jsx(PleoSndTbl, {})
                ]
              })
            },
            _,
          );
        if (e.n === 1 && !st && g.kind === "words")
          return s.jsx(
            PleoStep,
            {
              n: 2,
              title: "الكلمات",
              line: "دول 12 كلمة من الدرس. اقرا الفرنساوي، وبص على النطق اللي جنبه، وقولها بصوت عالي.",
              nextHref: "#step-3",
              nextLabel: "التالي: الجمل",
              children: s.jsxs(s.Fragment, {
                children: [
                  s.jsxs("div", {
                    className: "fr-card fr-vidcard",
                    children: [
                      s.jsxs("div", {
                        className: "fr-between",
                        children: [
                          s.jsx("span", { className: "fr-chip", children: "4:10" }),
                          s.jsx("span", {
                            className: "fr-muted fr-small",
                            children: "تدريب الكلمات والجمل"
                          })
                        ]
                      }),
                      s.jsx("video", {
                        className: "fr-video-el fr-video-portrait",
                        controls: !0,
                        preload: "none",
                        poster: "/img/poster-1-words-1c849fce.jpg",
                        src: "/video/v216fc0638704a71ba7e9-1c5b4da8.mp4"
                      })
                    ]
                  }),
                  s.jsx(PleoWords, { words: g.words })
                ]
              })
            },
            _,
          );
        if (e.n === 1 && !st && g.kind === "dialogue")
          return s.jsx(
            PleoStep,
            {
              n: 3,
              title: "الجمل",
              line: "أربع جمل صغيرة. قولها بصوت عالي زي ما هي، ومش لازم تفهم كل كلمة.",
              nextHref: "#step-4",
              nextLabel: "كمّل للخطوة اللي بعدها",
              children: s.jsx(PleoLines, { lines: g.lines })
            },
            _,
          );
        return g.kind === "text"
          ? s.jsxs(
              "section",
              {
                className: "fr-section",
                children: [
                  s.jsx("h2", { className: "fr-h2", children: g.title }),
                  g.lines.map((F, b) =>
                    s.jsx("p", { className: "fr-p", children: F }, b),
                  )
                ]
              },
              _,
            )
          : g.kind === "table"
            ? s.jsxs(
                "section",
                {
                  className: "fr-section",
                  children: [
                    s.jsx("h2", { className: "fr-h2", children: g.title }),
                    s.jsxs("table", {
                      className: "fr-table",
                      children: [
                        s.jsx("thead", {
                          children: s.jsxs("tr", {
                            children: [
                              s.jsx("th", { children: g.head[0] }),
                              s.jsx("th", { children: g.head[1] })
                            ]
                          })
                        }),
                        s.jsx("tbody", {
                          children: g.rows.map((F, b) =>
                            s.jsxs(
                              "tr",
                              {
                                children: [
                                  s.jsx("td", { dir: "auto", children: F[0] }),
                                  s.jsx("td", { children: F[1] })
                                ]
                              },
                              b,
                            ),
                          )
                        })
                      ]
                    })
                  ]
                },
                _,
              )
            : g.kind === "cards"
              ? s.jsx(Jp, { title: g.title, intro: g.intro, items: g.items }, _)
              : g.kind === "words"
                ? s.jsxs(
                    "section",
                    {
                      className: "fr-section",
                      children: [
                        s.jsx("h2", { className: "fr-h2", children: g.title }),
                        s.jsx("ul", {
                          className: "fr-words",
                          children: g.words.map((F) =>
                            s.jsxs(
                              "li",
                              {
                                className: "fr-word",
                                children: [
                                  s.jsxs("div", {
                                    className: "fr-word-main",
                                    children: [
                                      s.jsx("span", {
                                        className: "fr-fr",
                                        dir: "ltr",
                                        children: F.fr
                                      })
                                    ]
                                  }),
                                  s.jsx("span", {
                                    className: "fr-word-ar",
                                    children: F.ar
                                  }),
                                  s.jsx(PleoSayBtn, { text: F.fr })
                                ]
                              },
                              F.fr,
                            ),
                          )
                        })
                      ]
                    },
                    _,
                  )
                : g.kind === "dialogue"
                  ? s.jsxs(
                      "section",
                      {
                        className: "fr-section",
                        children: [
                          s.jsx("h2", {
                            className: "fr-h2",
                            children: g.title
                          }),
                          s.jsx("ol", {
                            className: "fr-dialogue",
                            children: g.lines.map((F, b) =>
                              s.jsxs(
                                "li",
                                {
                                  className: "fr-line",
                                  children: [
                                    F.who
                                      ? s.jsx("span", {
                                          className: "fr-who",
                                          children: F.who
                                        })
                                      : null,
                                    s.jsxs("div", {
                                      className: "fr-line-body",
                                      children: [
                                        s.jsx("span", {
                                          className: "fr-fr",
                                          dir: "ltr",
                                          children: F.fr
                                        }),
                                        s.jsx("span", {
                                          className: "fr-line-ar",
                                          children: F.ar
                                        }),
                                        __hasRec(F.fr) ? null : s.jsx("span", { className: "fr-tiny fr-muted", children: "صوت المتصفح" })
                                      ]
                                    }),
                                    s.jsx(PleoSayBtn, { text: F.fr })
                                  ]
                                },
                                b,
                              ),
                            )
                          })
                        ]
                      },
                      _,
                    )
                  : g.kind === "pron"
                    ? s.jsxs(
                        "section",
                        {
                          className: "fr-section",
                          children: [
                            s.jsx("h2", {
                              className: "fr-h2",
                              children: g.title
                            }),
                            s.jsx(Kc, {
                              items: g.items,
                              onScore: (F, b) => h({ right: F, total: b })
                            })
                          ]
                        },
                        _,
                      )
                    : g.kind === "say"
                      ? s.jsxs(
                          "section",
                          {
                            className: "fr-section",
                            children: [
                              s.jsx("h2", {
                                className: "fr-h2",
                                children: g.title
                              }),
                              s.jsx("p", {
                                className: "fr-muted fr-small",
                                children:
                                  "اقرا العربي، قول الفرنساوي بصوت عالي، وبعدين شوف الصح."
                              }),
                              s.jsx(Kp, { items: g.items })
                            ]
                          },
                          _,
                        )
                      : s.jsx(
                          "section",
                          {
                            className: "fr-section",
                            children: s.jsxs("div", {
                              className: "fr-tip",
                              children: [
                                s.jsx("strong", {
                                  className: "fr-tip-title",
                                  children: g.title
                                }),
                                s.jsx("p", {
                                  className: "fr-p",
                                  children: g.text
                                })
                              ]
                            })
                          },
                          _,
                        );
      }), kinds: e.n === 1 ? __bl.map(function (b) { return b.kind === "cards" && (!st || st === "pronunciation") ? "step" : !st && (b.kind === "words" || b.kind === "dialogue") ? "step" : "wrap"; }) : null, titles: e.n === 1 ? __bl.reduce(function (a, b, i) { if (b.title && b.kind !== "cards" && b.kind !== "words" && b.kind !== "dialogue") a[i] = b.title; return a; }, {}) : null, start: st === "pronunciation" ? 1 : st ? 0 : 3, tot: 14, on: !!st || e.n === 1, nextTo: st && st !== "complete" ? __NX[st] : null, onNext: st ? __markDone : null }),
      PleoSeq({ nodes: [ s.jsx(bc, {
        reading: e.reading,
        onAnswer: (g, _, F) =>
          i((b) => ({ ...b, [g]: { correct: _, missed: F } }))
      }),
      s.jsxs("section", {
        className: "fr-section fr-exercise-box",
        children: [
          s.jsxs("div", {
            className: "fr-between",
            children: [
              s.jsx("h2", { className: "fr-h2", children: "تدريبات" }),
              s.jsxs("span", {
                className: "fr-muted fr-small",
                children: [
                  x(y),
                  " من ",
                  x(e.exercises.length),
                  " · ",
                  x(w),
                  " صح"
                ]
              })
            ]
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "التصحيح هنا بيقارن إجابتك بالإجابة الصح على طول، ويقولك الصح إيه لو غلطت. ده مش ذكاء اصطناعي بيقيّم كلامك، وبيشتغل من غير نت."
          }),
          s.jsx(wt, { value: y, max: e.exercises.length }),
          e.exercises.map((g, _) =>
            s.jsx(
              Et,
              {
                ex: g,
                index: _,
                onAnswer: (F, b, te) => {
                  __rec(F, b);
                  i((be) => ({ ...be, [F]: { correct: b, missed: te } }));
                }
              },
              `${e.n}-${_}`,
            ),
          )
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsxs("div", {
            className: "fr-between",
            children: [
              s.jsx("h2", { className: "fr-h2", children: "الواجب" }),
              s.jsx("span", {
                className: "fr-muted fr-small",
                children: u ? "تم التسليم" : "لسه"
              })
            ]
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "الواجب بتعمله بره التطبيق، في كشكول أو بصوتك. التطبيق بس بيسجّل إنك سلّمته."
          }),
          s.jsx("ol", {
            className: "fr-video-points",
            children: e.homework.tasks.map((g, _) =>
              s.jsx("li", { children: g }, _),
            )
          }),
          s.jsx("button", {
            type: "button",
            className: u
              ? "fr-btn fr-btn-primary fr-btn-wide"
              : "fr-btn fr-btn-wide",
            onClick: () => {
              (c(!u), r && r(!u));
            },
            children: u ? "سلّمت الواجب" : "علّم إنك سلّمت الواجب"
          }),
          s.jsx(PleoWriting, { n: e.n })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "مهاراتك في الدرس" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "ده مش بوابة ومش بيمنعك تكمّل. ده بس بيقولك إيه اللي وقفت فيه، عشان ترجعله."
          }),
          k.map((g) =>
            s.jsxs(
              "div",
              {
                className: "fr-skill",
                children: [
                  s.jsxs("div", {
                    className: "fr-between",
                    children: [
                      s.jsx("span", {
                        className: "fr-row-title",
                        children: g.name
                      }),
                      s.jsx("span", {
                        className: "fr-muted fr-small",
                        children:
                          g.total === 0
                            ? "لسه مفيش أسئلة"
                            : g.answered === 0
                              ? `لسه ما جربتهاش (${x(g.total)} ${g.total === 1 ? "سؤال" : g.total === 2 ? "سؤالين" : (g.total >= 11 ? "سؤالًا" : "أسئلة")})`
                              : `${x(g.right)} من ${x(g.total)}`
                      })
                    ]
                  }),
                  s.jsx(wt, { value: g.right, max: g.total || 1 })
                ]
              },
              g.name,
            ),
          ),
          E.length > 0
            ? s.jsxs("div", {
                className: "fr-tip",
                children: [
                  s.jsx("strong", {
                    className: "fr-tip-title",
                    children: "تحذير قبل ما تكمّل"
                  }),
                  s.jsxs("p", {
                    className: "fr-p",
                    children: [
                      E.map(
                        (g) => `${g.name} ${x(g.right)}/${x(g.total)}`,
                      ).join(" · "),
                      " — ينفع تكمّل عادي، بس الأفضل تعيد الأسئلة الغلط الأول وتدوس «جرّب تاني»."
                    ]
                  })
                ]
              })
            : null
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "أهداف الدرس" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "كل هدف مربوط بالتدريبات اللي بتقيسه. الأرقام دي من إجاباتك إنت، مش تقدير." }),
          s.jsx("ul", { className: "fr-learn", children: (PLEO_OUT[e.n] || []).map(function (o3) {
            var st3 = __out(o3.id);
            return s.jsx("li", {
              children: [o3.t, " — ", st3.a === 0 ? "لسه ما اتدربتش" : x(st3.r) + " من " + x(st3.a) + " صح" + (st3.last === false ? " · آخر مرة غلط" : " · آخر مرة صح")]
            }, o3.id);
          }) })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          a
            ? s.jsxs("div", {
                className: "fr-card fr-done",
                children: [
                  s.jsxs("strong", {
                    children: ["تم، خلّصت الجزء ", x(e.n), "."]
                  }),
                  s.jsxs("span", {
                    className: "fr-muted fr-small",
                    children: [
                      "تدريبات ",
                      x(w),
                      "/",
                      x(e.exercises.length),
                      N.length ? ` · محتاج تراجع ${x(N.length)}` : ""
                    ]
                  }),
                  s.jsx(M, {
                    className: "fr-btn fr-btn-primary",
                    to: "/tests",
                    children: "الاختبارات"
                  })
                ]
              })
            : s.jsx("button", {
                type: "button",
                className: "fr-btn fr-btn-primary fr-btn-wide",
                onClick: () => {
                  (n(e.n, { right: w, total: y }), o(!0));
                },
                children: "علّم إنك شفت الشرح وحليت التدريبات"
              }),
          y < e.exercises.length
            ? s.jsxs("p", {
                className: "fr-muted fr-small",
                children: [
                  "جاوبت ",
                  x(y),
                  " من ",
                  x(e.exercises.length),
                  " تدريب. اللي مجاوبتوش مش هيتحسب غلط. خلاص الوحدة = المراحل السبعة + 70٪ في اختبار الوحدة. الواجب مش شرط للخلاص، بس هو اللي بيثبّت الدرس."
                ]
              })
            : null,
          s.jsx(M, {
            className: "fr-btn fr-btn-primary fr-btn-wide",
            to: e.n < Z.length ? "/lesson/" + (e.n + 1) : "/course",
            children: e.n < Z.length ? "الدرس التالي" : "رجوع للكورس"
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-wide",
            style: { marginTop: "8px" },
            to: "/lesson/" + e.n + "/words",
            children: "راجع كلمات الدرس"
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-wide",
            style: { marginTop: "8px" },
            to: "/tests",
            children: "اختبار الوحدة"
          })
        ]
      }),
      e.n === 1 ? s.jsx(Qx, {}) : null
      ].filter(function (n2, i2) { if (!st && e.n !== 1) return false; var MM = { reading: [0], practice: [1, 6], homework: [2], complete: [3, 4, 5] }; return (MM[st] || []).indexOf(i2) >= 0; }), titles: st ? ({ reading: { 0: "القراءة" }, practice: { 0: "تدريبات", 1: "تدريبات مكتوبة على الدرس" }, homework: { 0: "الواجب" }, complete: { 0: "مهاراتك في الدرس", 1: "أهداف الدرس", 2: "خلّص الدرس" } }[st] || null) : { 0: "القراءة", 1: "تدريبات", 2: "الواجب", 3: "مهاراتك في الدرس", 4: "خلّص الدرس", 5: "تدريبات مكتوبة على الدرس" }, start: st ? 0 : 8, on: !!st || e.n === 1, nextTo: st && st !== "complete" ? __NX[st] : null, onNext: st ? __markDone : null })
    ]
  });
}
const js = "/video/v60084ebf12ad4a560d18-8479cbba.mp4",
  ua = "9:54",
  cr = [
    {
      slug: "why-french",
      title: "ليه تتعلم الفرنساوي؟",
      len: "17:18",
      src: "/video/vb9112574bbaf666bdceb-87aae24a.mp4",
      poster: "/img/p-why-french-d228fca6.jpg",
      d: "أرقام سوق الفرنساوي في مصر والهجرة والترجمة، وبعدها إيه اللي بيفرق فعلاً لما تبدأ تتعلم. الفيديو ده مش درس لغة، ده إجابة على سؤال «ليه أضيّع وقت فيه؟»."
    },
    {
      slug: "jobs-language",
      title: "إزاي فرصة الشغل بتيجي لما تتعلم لغة؟",
      len: "15:00",
      src: "/video/v4b277ff8ae14944e592a-b175c12e.mp4",
      poster: "/img/p-jobs-45f8c5a3.jpg",
      d: "مسارات الشغل اللي بتتفتح باللغة: خدمة العملاء، الترجمة، التدريس، والشغل الحر. مع أمثلة على اللي بيتطلبه كل مسار فعلاً."
    }
  ],
  Zp = [
    { slug: "letters", title: "إزاي الفرنساوي بيتنطق", len: ua, src: js },
    ...cr
  ];
class em extends Kr.Component {
  constructor(n) {
    (super(n), (this.state = { err: null }));
  }
  static getDerivedStateFromError(n) {
    return { err: String(n) };
  }
  render() {
    return this.state.err
      ? s.jsxs("div", {
          className: "fr-card",
          children: [
            s.jsx("strong", { children: "حصل خطأ" }),
            s.jsx("span", {
              className: "fr-muted fr-small",
              dir: "ltr",
              children: this.state.err
            })
          ]
        })
      : this.props.children;
  }
}
function Eo({ video: e }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/videos",
            children: "› الفيديوهات"
          }),
          s.jsxs("p", {
            className: "fr-kicker",
            children: ["فيديو مستقل · ", e.len]
          }),
          s.jsx("h1", { className: "fr-h1", children: e.title })
        ]
      }),
      s.jsx("section", {
        className: "fr-section",
        children: s.jsx("video", {
          className: "fr-video-el fr-video-fit",
          controls: !0,
          poster: e.poster,
          src: e.src
        })
      }),
      e.d
        ? s.jsx("section", {
            className: "fr-section",
            children: s.jsx("p", { className: "fr-p", children: e.d })
          })
        : null
    ]
  });
}
function nm({ progress: e }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "ركن الفيديوهات" }),
          s.jsx("h1", { className: "fr-h1", children: "فيديوهات الشرح" }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "كل جزء له فيديو مقسّم أجزاء صغيرة، وكل جزء بيقف على سؤال. أول ما الفيديو يخلص، بيوديك على الاختبارات."
          })
        ]
      }),
      s.jsx("ol", {
        className: "fr-parts",
        children: Z.map((n) =>
          s.jsxs(
            Kr.Fragment,
            {
              children: [
                s.jsx("li", {
                  children: Wn(n.n)
                    ? s.jsxs("div", {
                        className: "fr-part is-paid",
                        children: [
                          s.jsx("span", {
                            className: "fr-part-n",
                            children: x(n.n)
                          }),
                          s.jsxs("span", {
                            className: "fr-part-body",
                            children: [
                              s.jsx("span", {
                                className: "fr-part-title",
                                children: n.title
                              }),
                              s.jsx("span", {
                                className: "fr-muted fr-small",
                                children: "قيد التطوير — الفيديو لسه بيتسجل"
                              })
                            ]
                          }),
                          s.jsxs("svg", {
                            className: "fr-lock",
                            viewBox: "0 0 24 24",
                            width: "15",
                            height: "15",
                            "aria-hidden": "true",
                            fill: "none",
                            stroke: "currentColor",
                            strokeWidth: "1.8",
                            strokeLinecap: "round",
                            children: [
                              s.jsx("rect", {
                                x: "5",
                                y: "10.5",
                                width: "14",
                                height: "9.5",
                                rx: "2.5"
                              }),
                              s.jsx("path", {
                                d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
                              })
                            ]
                          })
                        ]
                      })
                    : s.jsxs(M, {
                        className: "fr-part",
                        to: `/video/${n.n}`,
                        children: [
                          s.jsx("span", {
                            className: "fr-part-n",
                            children: x(n.n)
                          }),
                          s.jsxs("span", {
                            className: "fr-part-body",
                            children: [
                              s.jsx("span", {
                                className: "fr-part-title",
                                children: n.title
                              }),
                              s.jsx("span", {
                                className: "fr-muted fr-small",
                                children:
                                  n.n === 1
                                    ? `فيديو الحروف · ${ua} · مجاني`
                                    : `${x(n.segments.length)} أجزاء · ${n.video.length} · ضمن المستوى`
                              })
                            ]
                          }),
                          s.jsx("span", {
                            className: "fr-part-go",
                            "aria-hidden": "true",
                            children: "‹"
                          })
                        ]
                      })
                }),
                n.n === 1
                  ? cr.map((t) =>
                      s.jsx(
                        "li",
                        {
                          children: s.jsxs(M, {
                            className: "fr-part",
                            to: `/video/${t.slug}`,
                            children: [
                              s.jsx("span", {
                                className: "fr-part-n",
                                "aria-hidden": "true",
                                children: "▶"
                              }),
                              s.jsxs("span", {
                                className: "fr-part-body",
                                children: [
                                  s.jsx("span", {
                                    className: "fr-part-title",
                                    children: t.title
                                  }),
                                  s.jsxs("span", {
                                    className: "fr-muted fr-small",
                                    children: [
                                      "فيديو مستقل · ",
                                      t.len,
                                      " · مجاني"
                                    ]
                                  })
                                ]
                              }),
                              s.jsx("span", {
                                className: "fr-part-go",
                                "aria-hidden": "true",
                                children: "‹"
                              })
                            ]
                          })
                        },
                        t.slug,
                      ),
                    )
                  : null
              ]
            },
            n.n,
          ),
        )
      }),
      s.jsxs("p", {
        className: "fr-muted fr-small",
        children: [x(e.done.length), " جزء خلصته من ", x(ge.total), "."]
      })
    ]
  });
}
function vl({ lesson: e }) {
  const n = () => Wc("/tests"),
    [t, r] = R.useState({}),
    l = Object.keys(t).length,
    i = e.segments.length;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/videos",
            children: "› الفيديوهات"
          }),
          s.jsxs("p", {
            className: "fr-kicker",
            children: ["شرح الفيديو · ", (window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]) ? ((window.PLEO_VLEN && window.PLEO_VLEN[e.n]) || e.video.length) : "قيد الإعداد"]
          }),
          s.jsx("h1", { className: "fr-h1", children: e.title })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]
            ? s.jsx(PleoVideo, { n: e.n })
            : s.jsxs("div", {
                className: "fr-video",
                children: [
                  s.jsx("span", {
                    className: "fr-video-play",
                    "aria-hidden": "true",
                    children: s.jsx("svg", {
                      viewBox: "0 0 24 24",
                      width: "26",
                      height: "26",
                      fill: "currentColor",
                      children: s.jsx("path", {
                        d: "M8 5.5v13l11-6.5-11-6.5Z"
                      })
                    })
                  }),
                  s.jsxs("span", {
                    className: "fr-video-meta",
                    children: ["فيديو الشرح · ", (window.PLEO_VIDEOS && window.PLEO_VIDEOS[e.n]) ? ((window.PLEO_VLEN && window.PLEO_VLEN[e.n]) || e.video.length) : "قيد الإعداد"]
                  }),
                  s.jsx("span", {
                    className: "fr-video-note",
                    children:
                      "الفيديو قيد الإعداد · ابدأ بالتدريبات والمقاطع المتاحة تحت"
                  })
                ]
              }),
          s.jsxs("div", {
            className: "fr-between",
            children: [
              s.jsx("strong", {
                className: "fr-h2",
                children: "أجزاء الفيديو"
              }),
              i > 0
                ? s.jsxs("span", {
                    className: "fr-muted fr-small",
                    children: ["اتفرجت على ", x(l), " من ", x(i)]
                  })
                : s.jsx("span", { className: "fr-muted fr-small", children: "مفيش أجزاء مقسّمة للفيديو ده" })
            ]
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "كل جزء بيقف على سؤال. ينفع تتخطى السؤال وتكمّل، بس الإجابة هي اللي بتثبّت الجزء. التوقيتات دي هي اللي الفيديو هيتقطع عليها."
          }),
          s.jsx(wt, { value: l, max: i })
        ]
      }),
      e.segments.map((a) =>
        s.jsxs(
          "section",
          {
            className: "fr-section fr-seg",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsxs("span", {
                    className: "fr-seg-title",
                    children: ["الجزء ", x(a.n), ": ", a.title]
                  }),
                  s.jsxs("span", {
                    className: "fr-seg-time",
                    dir: "ltr",
                    children: [a.from, " – ", a.to]
                  })
                ]
              }),
              s.jsx("ol", {
                className: "fr-video-points",
                children: a.points.map((o, u) =>
                  s.jsx("li", { children: o }, u),
                )
              }),
              s.jsxs("div", {
                className: "fr-seg-quiz",
                children: [
                  s.jsx(Et, {
                    ex: a.quiz,
                    index: a.n,
                    onAnswer: () => r((o) => ({ ...o, [a.n]: !0 }))
                  }),
                  t[a.n]
                    ? null
                    : s.jsx("button", {
                        type: "button",
                        className: "fr-btn fr-btn-small",
                        onClick: () => r((o) => ({ ...o, [a.n]: !0 })),
                        children: "اتخطى السؤال ده"
                      })
                ]
              })
            ]
          },
          a.n,
        ),
      ),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          l < i
            ? s.jsxs("p", {
                className: "fr-muted fr-small",
                children: [
                  "لسه ",
                  x(i - l),
                  " مقاطع من غير إجابة. الأسئلة دي هي اللي بتثبّت الدرس، مش شكل."
                ]
              })
            : null,
          s.jsx("button", {
            type: "button",
            className: "fr-btn fr-btn-primary fr-btn-wide",
            onClick: n,
            children:
              l === i ? "خلصت الفيديو · ودّيني الاختبارات" : "روح للاختبارات"
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-wide",
            to: `/lesson/${e.n}`,
            children: "التدريبات والواجب"
          })
        ]
      })
    ]
  });
}


function PleoResults() {
  const [st, setSt] = R.useState({ loading: true, email: null, scores: {}, error: "" });
  R.useEffect(() => {
    fetch("/api/results", { credentials: "same-origin" })
      .then(async (r) => ({ ok: r.ok, status: r.status, body: await r.json().catch(() => ({})) }))
      .then((d) => {
        if (d.ok) setSt({ loading: false, email: d.body.email, scores: d.body.scores || {}, error: "" });
        else if (d.status === 401) setSt({ loading: false, email: null, scores: {}, error: "لازم تدخل الأول." });
        else if (d.body && d.body.error === "store_not_configured") setSt({ loading: false, email: null, scores: {}, error: "حفظ النتايج على السيرفر لسه مش متظبط." });
        else setSt({ loading: false, email: null, scores: {}, error: "مش قادر أجيب النتايج دلوقتي." });
      })
      .catch(() => setSt({ loading: false, email: null, scores: {}, error: "مش قادر أجيب النتايج دلوقتي." }));
  }, []);
  const rows = Object.keys(st.scores || {}).map((k) => ({ k, sc: st.scores[k] }));
  rows.sort((a, b) => b.sc.right / b.sc.total - a.sc.right / a.sc.total);
  const label = (k) => {
    if (k.indexOf("tl") === 0) return "اختبار الدرس " + x(k.slice(2));
    if (k.indexOf("t") === 0) return "اختبار الوحدة " + x(k.slice(1));
    return k;
  };
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, { className: "fr-back", to: "/tests", children: "› الاختبارات" }),
          s.jsx("p", { className: "fr-kicker", children: "نتايجي" }),
          s.jsx("h1", { className: "fr-h1", children: "نتايجك على الحساب" }),
          s.jsx("p", {
            className: "fr-goal",
            children: st.email ? "النتايج دي محفوظة على إيميل " + st.email + " وبتظهر على أي جهاز تدخل منه." : "النتايج بتتحفظ على حسابك بعد الدخول."
          })
        ]
      }),
      s.jsx("section", {
        className: "fr-section",
        children: st.loading
          ? s.jsx("p", { className: "fr-muted", children: "بيحمّل..." })
          : st.error
            ? s.jsxs("div", {
                className: "fr-card",
                children: [
                  s.jsx("p", { className: "fr-fb bad", children: st.error }),
                  s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", to: "/login", children: "دخول" })
                ]
              })
            : rows.length === 0
              ? s.jsx("p", { className: "fr-muted", children: "مفيش نتايج محفوظة على الحساب لحد دلوقتي." })
              : s.jsx("ul", {
                  className: "fr-parts",
                  children: rows.map((r) =>
                    s.jsx(
                      "li",
                      {
                        children: s.jsxs("div", {
                          className: "fr-part",
                          children: [
                            s.jsx("span", {
                              className: "fr-part-n",
                              children: x(Math.round((r.sc.right / r.sc.total) * 100)) + "٪"
                            }),
                            s.jsxs("span", {
                              className: "fr-part-body",
                              children: [
                                s.jsx("span", { className: "fr-part-title", children: label(r.k) }),
                                s.jsx("span", {
                                  className: "fr-muted fr-small",
                                  children: x(r.sc.right) + " من " + x(r.sc.total)
                                })
                              ]
                            })
                          ]
                        })
                      },
                      r.k
                    )
                  )
                })
      })
    ]
  });
}
function PleoLogin() {
  const [em, setEm] = R.useState("");
  const [code, setCode] = R.useState("");
  const [pw, setPw] = R.useState("");
  const [pw2, setPw2] = R.useState("");
  const [mode, setMode] = R.useState("password");
  const [msg, setMsg] = R.useState("");
  const [bad, setBad] = R.useState(false);
  const [busy, setBusy] = R.useState(false);
  const [who, setWho] = R.useState(null);
  R.useEffect(() => {
    fetch("/api/session", { credentials: "same-origin" })
      .then((r) => r.json())
      .then((d) => setWho(d && d.authed ? d.email : null))
      .catch(() => setWho(null));
  }, []);
  const say = (t, isBad) => { setMsg(t); setBad(!!isBad); };

function pleoAcct() { try { return localStorage.getItem("parleo.acct") || ""; } catch (e) { return ""; } }
function pleoSetAcct(e) { try { localStorage.setItem("parleo.acct", String(e || "")); } catch (_) {} }
function pleoWipeLocal() {
  try {
    var kill = [];
    for (var i = 0; i < localStorage.length; i++) {
      var k = localStorage.key(i);
      if (!k) continue;
      if (k.indexOf("fr-a1-progress") === 0 || k.indexOf("parleo.") === 0 || k.indexOf("parleo-") === 0 || k.indexOf("parleo-writing") === 0) kill.push(k);
    }
    for (var j = 0; j < kill.length; j++) localStorage.removeItem(kill[j]);
  } catch (e) {}
}
  const migrateLocalProgress = async () => {
    try {
      const raw = window.localStorage.getItem("fr-a1-progress.v1");
      if (!raw) return;
      const p = JSON.parse(raw);
      if (!p || typeof p !== "object") return;
      await fetch("/api/progress", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ done: Array.isArray(p.done) ? p.done : [], cur: p.cur || null, srs: Number(p.srs) || 0 })
      });
    } catch (e) {}
  };
  const afterAuth = async (whoEmail) => {
    try {
      var prev = pleoAcct();
      if (prev && whoEmail && prev !== whoEmail) { pleoWipeLocal(); }
      pleoSetAcct(whoEmail || "");
    } catch (e) {}
    await migrateLocalProgress();
    let next = "/";
    try {
      const q = new URLSearchParams(window.location.search).get("next");
      if (q && q.charAt(0) === "/" && q.charAt(1) !== "/") next = q;
    } catch (e) {}
    window.location.assign(next);
  };
  const register = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    if (pw.length < 10) { say("الباسورد 10 حروف على الأقل.", true); return; }
    if (pw !== pw2) { say("الباسوردين مش زي بعض.", true); return; }
    setBusy(true); say("");
    try {
      const r = await fetch("/api/register", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em, password: pw })
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) { await afterAuth(em); return; }
      if (d.error === "email_taken") say("الإيميل ده معمول له حساب بالفعل. سجّل دخول.", true);
      else if (d.error === "weak_password") say("الباسورد 10 حروف على الأقل.", true);
      else if (d.error === "bad_email") say("اكتب إيميل صح، زي name@example.com.", true);
      else say("حصلت مشكلة. جرب تاني.", true);
    } catch (e) {
      say("مش قادر أوصل للسيرفر. جرب تاني.", true);
    } finally {
      setBusy(false);
    }
  };
  const signin = async (ev) => {
    ev.preventDefault();
    if (busy) return;
    setBusy(true); say("");
    try {
      const r = await fetch("/api/login", {
        method: "POST",
        credentials: "same-origin",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: em, password: pw })
      });
      const d = await r.json().catch(() => ({}));
      if (r.ok && d.ok) { await afterAuth(em); return; }
      if (d.error === "bad_email") say("اكتب إيميل صح، زي name@example.com.", true);
      else if (d.error === "missing_password") say("اكتب الباسورد.", true);
      else if (d.error === "invalid_credentials") say("الإيميل أو الباسورد غلط. جرب تاني.", true);
      else say("حصلت مشكلة. جرب تاني.", true);
    } catch (e) {
      say("مش قادر أوصل للسيرفر. جرب تاني.", true);
    } finally {
      setBusy(false);
    }
  };
  const out = async () => {
    await fetch("/api/logout", { method: "POST", credentials: "same-origin" }).catch(() => {});
    try { window.localStorage.removeItem("pleo_account"); } catch (e) {}
    setWho(null); setPw(""); setCode(""); setMsg("");
    window.location.assign("/login");
  };
  const emailField = s.jsx("input", {
    className: "fr-input", dir: "ltr", type: "email", autoComplete: "email", inputMode: "email",
    required: true, value: em, onChange: (e2) => setEm(e2.target.value), placeholder: "name@example.com"
  });
  const msgNode = msg ? s.jsx("p", { className: "fr-fb " + (bad ? "bad" : "ok"), children: msg }) : null;
  const linkBtn = (label, fn) => s.jsx("button", {
    type: "button",
    className: "fr-btn fr-btn-wide",
    onClick: () => { setMsg(""); setBad(false); fn(); },
    children: label
  });
  let body = null;
  if (who) {
    body = s.jsxs("div", {
      className: "fr-card",
      children: [
        s.jsxs("strong", { children: ["إنت داخل بإيميل ", who] }),
        s.jsx("p", { className: "fr-muted fr-small", children: "نتايج الاختبارات بتتحفظ على حسابك وبتظهر على أي جهاز تدخل منه." }),
        s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", to: "/", children: "روح للرئيسية" }),
        s.jsx("button", { type: "button", className: "fr-btn fr-btn-wide", onClick: out, children: "تسجيل الخروج" })
      ]
    });
  } else if (mode === "register") {
    body = s.jsxs("form", {
      className: "fr-card", onSubmit: register,
      children: [
        s.jsx("label", { className: "fr-muted fr-small", children: "الإيميل" }),
        emailField,
        s.jsx("label", { className: "fr-muted fr-small", children: "الباسورد (10 حروف على الأقل)" }),
        s.jsx("input", {
          className: "fr-input", dir: "ltr", type: "password", autoComplete: "new-password", required: true,
          value: pw, onChange: (e2) => setPw(e2.target.value), placeholder: "••••••••"
        }),
        s.jsx("label", { className: "fr-muted fr-small", children: "الباسورد تاني" }),
        s.jsx("input", {
          className: "fr-input", dir: "ltr", type: "password", autoComplete: "new-password", required: true,
          value: pw2, onChange: (e2) => setPw2(e2.target.value), placeholder: "••••••••"
        }),
        s.jsx("button", { type: "submit", className: "fr-btn fr-btn-primary fr-btn-wide", disabled: busy, children: busy ? "بيعمل الحساب..." : "اعمل حساب" }),
        msgNode,
        linkBtn("عندي حساب بالفعل", () => setMode("password"))
      ]
    });
  } else if (mode === "password") {
    body = s.jsxs("form", {
      className: "fr-card", onSubmit: signin,
      children: [
        s.jsx("label", { className: "fr-muted fr-small", children: "الإيميل" }),
        emailField,
        s.jsx("label", { className: "fr-muted fr-small", children: "الباسورد" }),
        s.jsx("input", {
          className: "fr-input", dir: "ltr", type: "password", autoComplete: "current-password", required: true,
          value: pw, onChange: (e2) => setPw(e2.target.value), placeholder: "••••••••"
        }),
        s.jsx("button", { type: "submit", className: "fr-btn fr-btn-primary fr-btn-wide", disabled: busy, children: busy ? "بيدخل..." : "دخول" }),
        msgNode,
        linkBtn("معندكش حساب؟ اعمل حساب جديد", () => setMode("register"))
      ]
    });
  }
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "الدخول" }),
          s.jsx("h1", { className: "fr-h1", children: "دخول المنصة" }),
          s.jsx("p", { className: "fr-goal", children: "اعمل حساب مجاني بأي إيميل وباسورد، وادخل بيهم في أي وقت. الحساب بيفتح الاشتراك وبيحفظ تقدّمك ونتايج اختباراتك على أي جهاز." }),
          s.jsx("p", { className: "fr-muted fr-small", style: { margin: "6px 0 0" }, children: "الدرس المفتوح «إزاي الفرنساوي بيتنطق» متاح من غير حساب. الحساب بيحفظ تقدّمك ونتايجك، والاشتراك بيتفتح على نفس الإيميل." }),
          s.jsx("a", { href: "/course", className: "fr-btn fr-btn-small", style: { marginTop: 8, display: "inline-block" }, children: "ابدأ بالدرس المفتوح من غير حساب" })
        ]
      }),
      s.jsx("section", { className: "fr-section", children: body })
    ]
  });
}

function tm({ progress: e }) {
  const n = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19];
  const done = [];
  n.forEach((t) => {
    const a = e.scores["tl" + t];
    if (a && a.total) done.push({ label: "اختبار الدرس " + x(t), to: "/tests/lesson/" + t, sc: a });
  });
  n.forEach((t) => {
    const a = e.scores["t" + t];
    if (a && a.total) done.push({ label: "اختبار الوحدة " + x(t), to: "/test/" + t, sc: a });
  });
  done.sort((a, b) => b.sc.right / b.sc.total - a.sc.right / a.sc.total);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "ركن الاختبارات" }),
          s.jsx("h1", { className: "fr-h1", children: "اختار الاختبار" }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "كل اختبار على وحدة: من 8 لـ 11 سؤالًا — أسئلة الوحدة + 3 أسئلة مراجعة من الوحدات اللي قبلها. الوحدة والدرس هنا نفس الحاجة: 19 وحدة، كل واحدة درس. عدد الأسئلة بيكبر وحدة ورا وحدة لأن كل وحدة بتاخد سؤال مراجعة من كل وحدة قبلها (لحد 3)، فالوحدة 1 من غير مراجعة. اختيار من متعدد وكتابة، بيتصحح لوحده، والنتيجة بتظهر في الآخر مع اللي محتاج تراجعه. ده مش امتحان شامل."
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-small",
            to: "/results",
            children: "احفظ نتايجك على حسابك (اختياري)"
          })
        ]
      }),
      done.length
        ? s.jsxs("section", {
            className: "fr-section",
            children: [
              s.jsx("h2", { className: "fr-h2", children: "نتايجك" }),
              s.jsx("p", {
                className: "fr-muted fr-small",
                children: "كل اختبار عملته ونتيجته، الأقوى الأول."
              }),
              s.jsx("ul", {
                className: "fr-parts",
                children: done.map((d) =>
                  s.jsx(
                    "li",
                    {
                      children: s.jsxs(M, {
                        className: "fr-part",
                        to: d.to,
                        children: [
                          s.jsx("span", {
                            className: "fr-part-n",
                            children: x(Math.round((d.sc.right / d.sc.total) * 100)) + "٪"
                          }),
                          s.jsxs("span", {
                            className: "fr-part-body",
                            children: [
                              s.jsx("span", { className: "fr-part-title", children: d.label }),
                              s.jsx("span", {
                                className: "fr-muted fr-small",
                                children: x(d.sc.right) + " من " + x(d.sc.total)
                              })
                            ]
                          })
                        ]
                      })
                    },
                    d.to
                  )
                )
              })
            ]
          })
        : null,
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "اختبار على كل درس" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "اختبار قصير على كلمات الدرس وتدريباته. اختبار الوحدة أطول وفيه 3 أسئلة مراجعة من اللي قبله. بيتصحح لوحده، وكل إجابة غلط جنبها شرح."
          }),
          s.jsx("ul", {
            className: "fr-parts",
            children: n.map((t) => {
              const sc = e.scores["tl" + t];
              return s.jsx(
                "li",
                {
                  children: s.jsxs(M, {
                    className: "fr-part",
                    to: "/tests/lesson/" + t,
                    children: [
                      s.jsx("span", { className: "fr-part-n", children: x(t) }),
                      s.jsxs("span", {
                        className: "fr-part-body",
                        children: [
                          s.jsx("span", {
                            className: "fr-part-title",
                            children: "اختبار الدرس " + x(t)
                          }),
                          s.jsx("span", {
                            className: "fr-muted fr-small",
                            children: "7 أسئلة · حوالي 14 دقيقة · " + (sc
                              ? "آخر نتيجة " + x(sc.right) + "/" + x(sc.total) + " · " + x(Math.round((sc.right / sc.total) * 100)) + "٪"
                              : "لسه ما حلّتوش")
                          })
                        ]
                      })
                    ]
                  })
                },
                "lt" + t
              );
            })
          })
        ]
      }),
      s.jsxs("ul", {
        className: "fr-parts",
        children: [
          n.map((t) => {
            const r = { length: t === 1 ? 8 : 8 + Math.min(3, t - 1) },
              l = Wn(t),
              i = e.scores["t" + t];
            return s.jsx(
              "li",
              {
                children: l
                  ? s.jsxs("div", {
                      className: "fr-part is-paid",
                      children: [
                        s.jsx("span", {
                          className: "fr-part-n",
                          children: x(t)
                        }),
                        s.jsxs("span", {
                          className: "fr-part-body",
                          children: [
                            s.jsx("span", {
                              className: "fr-part-title",
                              children:
                                "اختبار الوحدة " + x(t)
                            }),
                            s.jsx("span", {
                              className: "fr-muted fr-small",
                              children:
                                "مقفول — مش متاح دلوقتي."
                            })
                          ]
                        }),
                        s.jsxs("svg", {
                          className: "fr-lock",
                          viewBox: "0 0 24 24",
                          width: "15",
                          height: "15",
                          "aria-hidden": "true",
                          fill: "none",
                          stroke: "currentColor",
                          strokeWidth: "1.8",
                          strokeLinecap: "round",
                          children: [
                            s.jsx("rect", {
                              x: "5",
                              y: "10.5",
                              width: "14",
                              height: "9.5",
                              rx: "2.5"
                            }),
                            s.jsx("path", {
                              d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5"
                            })
                          ]
                        })
                      ]
                    })
                  : s.jsxs(M, {
                      className: "fr-part",
                      to: `/test/${t}`,
                      children: [
                        s.jsx("span", {
                          className: "fr-part-n",
                          children: x(t)
                        }),
                        s.jsxs("span", {
                          className: "fr-part-body",
                          children: [
                            s.jsx("span", {
                              className: "fr-part-title",
                              children:
                                "اختبار الوحدة " + x(t)
                            }),
                            s.jsxs("span", {
                              className: "fr-muted fr-small",
                              children: [
                                x(r.length),
                                " " + arN(r.length, "سؤال", "سؤالين", "أسئلة", "سؤالًا") + " · حوالي ",
                                x(Math.max(6, r.length * 2)),
                                " " + arN(Math.max(6, r.length * 2), "دقيقة", "دقيقتين", "دقايق", "دقيقة") + " · النجاح من 70٪ — يعني ",
                                x(Math.ceil(r.length * 0.7)),
                                " صح على الأقل من " + x(r.length)
                              ]
                            }),
                            s.jsxs("span", {
                              className: "fr-muted fr-small",
                              children: [
                                t === 1
                                  ? "متاح من غير شروط"
                                  : "متاح · الوحدة " + x(t) + " + 3 أسئلة مراجعة من اللي قبلها",
                                i
                                  ? " · آخر نتيجة " +
                                    x(i.right) +
                                    "/" +
                                    x(i.total)
                                  : ""
                              ]
                            })
                          ]
                        }),
                        s.jsx("span", {
                          className: "fr-part-go",
                          "aria-hidden": "true",
                          children: "‹"
                        })
                      ]
                    })
              },
              t,
            );
          }),
          s.jsx("li", {
            children: s.jsxs(M, {
              className: "fr-part",
              to: "/speak",
              children: [
                s.jsx("span", { className: "fr-part-n", children: "•" }),
                s.jsxs("span", {
                  className: "fr-part-body",
                  children: [
                    s.jsx("span", {
                      className: "fr-part-title",
                      children: "التحدث: سجّل صوتك"
                    }),
                    s.jsx("span", {
                      className: "fr-muted fr-small",
                      children:
                        "تسجيل + سماع نفسك + تقييم، وكلمات محتاجة تدريب · محتاج مايك"
                    })
                  ]
                }),
                s.jsx("span", {
                  className: "fr-part-go",
                  "aria-hidden": "true",
                  children: "‹"
                })
              ]
            })
          }),
          s.jsx("li", {
            children: s.jsxs(M, {
              className: "fr-part",
              to: "/pron/1",
              children: [
                s.jsx("span", { className: "fr-part-n", children: "ن" }),
                s.jsxs("span", {
                  className: "fr-part-body",
                  children: [
                    s.jsx("span", {
                      className: "fr-part-title",
                      children: "تدريب النطق"
                    }),
                    s.jsxs("span", {
                      className: "fr-muted fr-small",
                      children: [
                        x(
                          Z[0].blocks.reduce(
                            (t, r) =>
                              t + (r.kind === "pron" ? r.items.length : 0),
                            0,
                          ),
                        ),
                        " جمل · بتسمع الجملة، تقولها بصوتك، وتقيّم نفسك — التطبيق مش بيحلل نطقك، ومحتاج مايك"
                      ]
                    })
                  ]
                }),
                s.jsx("span", {
                  className: "fr-part-go",
                  "aria-hidden": "true",
                  children: "‹"
                })
              ]
            })
          })
        ]
      })
    ]
  });
}

(function () {
  var FREE = {"1": ["اكتب بالفرنسي: «صباح الخير» وشكرًا.", ["bonjour merci", "bonjour et merci"], "bonjour + merci."], "2": ["اكتب بالفرنسي: «اسمي سارة، تشرفت».", ["je m'appelle sara enchanté", "je m'appelle sara enchantée"], "je m'appelle + enchanté/ée."], "3": ["اكتب بالفرنسي: «أنا مصري».", ["je suis égyptien", "moi je suis égyptien"], "je suis + الجنسية."], "4": ["اكتب بالفرنسي: «الكتاب والترابيزة».", ["le livre et la table", "la table et le livre"], "le + la + et."], "5": ["اكتب بالفرنسي: «أنا بحب القهوة».", ["j'aime le café", "j'aime bien le café"], "j'aime + le café."], "6": ["اكتب بالفرنسي: «عندي 15 سنة».", ["j'ai quinze ans", "j'ai 15 ans"], "السن بـ avoir."], "7": ["اكتب سؤال بالفرنسي: «إنت منين؟».", ["tu es d'où", "d'où tu es"], "d'où + être."], "8": ["اكتب بالفرنسي: «أنا مش فاضي».", ["je ne suis pas libre", "moi je ne suis pas libre"], "ne + الفعل + pas."], "9": ["اكتب بالفرنسي: «قهوة سودا».", ["un café noir", "café noir", "le café noir"], "الصفة بعد الاسم: un café noir."], "10": ["اكتب بالفرنسي: «الساعة سبعة ونص».", ["il est sept heures et demie", "sept heures et demie"], "il est + الساعة."], "11": ["اكتب بالفرنسي: «عايز شاي لو سمحت».", ["je voudrais un thé s'il vous plaît", "je voudrais un thé"], "je voudrais + الطلب."], "12": ["اكتب بالفرنسي: «هي فرنساوية».", ["elle est française", "c'est une française"], "elle est + الجنسية."], "13": ["اكتب بالفرنسي: «عندي أخ وأخت».", ["j'ai un frère et une sœur", "j'ai une sœur et un frère"], "j'ai + un/une."], "14": ["اكتب بالفرنسي: «باكل عيش وجبنة».", ["je mange du pain et du fromage", "je mange du fromage et du pain"], "du + du."], "15": ["اكتب بالفرنسي: «فيه ترابيزة في الصالة».", ["il y a une table dans le salon", "dans le salon il y a une table"], "il y a + المكان."], "16": ["اكتب بالفرنسي: «روح على طول وبعدها لف يمين».", ["allez tout droit puis tournez à droite", "allez tout droit et tournez à droite"], "الأمر مع vous."], "17": ["اكتب بالفرنسي: «بكام القميص؟».", ["combien coûte la chemise", "la chemise coûte combien"], "combien + السعر."], "18": ["اكتب بالفرنسي: «بلعب كورة وبسمع مزيكا».", ["je joue au football et j'écoute de la musique", "j'écoute de la musique et je joue au football"], "jouer au / écouter de la."], "19": ["اكتب بالفرنسي: «عايز أحجز ميعاد لو سمحت».", ["je voudrais prendre un rendez-vous s'il vous plaît", "je voudrais un rendez-vous s'il vous plaît"], "je voudrais + rendez-vous."]};
  var GLOSS = {"1": [["je m'appelle", "اسمي"], ["français", "فرنساوي"], ["j'aime", "بحب"], ["le café", "القهوة"], ["le matin", "الصبح"], ["je vais", "بروح (aller)"], ["au travail", "للشغل"], ["je rentre", "برجع"], ["la maison", "البيت"], ["j'ai", "عندي"], ["un chat", "قط"], ["il s'appelle", "اسمه"], ["gris", "رمادي"], ["le samedi", "يوم السبت"], ["le cinéma", "السينما"], ["un ami", "صاحب"], ["voilà", "ها هو"], ["la vie", "الحياة"], ["simple", "بسيط"], ["où", "فين"]], "3": [["ma famille", "عيلتي"], ["au Caire", "في القاهرة"], ["médecin", "دكتور"], ["professeure", "مدرّسة"], ["un frère", "أخ"], ["il s'appelle", "اسمه"], ["étudiant", "طالب"], ["nous sommes", "إحنا (être)"], ["à la maison", "في البيت"], ["j'aime", "بحب"], ["le français", "الفرنساوي"], ["mon amie", "صاحبتي"], ["mais", "بس / لكن"], ["elle parle", "بتتكلم"], ["arabe", "عربي"], ["le week-end", "الويك إند"], ["nous mangeons", "بناكل"], ["ensemble", "مع بعض"], ["avec", "مع"]], "10": [["je me lève", "بصحى"], ["je prends", "باخد"], ["le petit déjeuner", "الفطار"], ["je travaille", "بشتغل"], ["de … à", "من … لـ"], ["je déjeune", "بتغدى"], ["je dors", "بنام"], ["le soir", "بالليل"]], "19": [["s'il vous plaît", "لو سمحت"], ["dix heures", "الساعة عشرة"], ["pouvez-vous", "ممكن حضرتك"], ["merci beaucoup", "شكرًا جزيلًا"], ["voilà", "اتفضل"]]};
  var CHALLENGE = [1, 3, 10, 19];
  var lessons = (typeof Z !== "undefined" && Z) || [];
  var byN = {};
  lessons.forEach(function (L) { byN[L.n] = L; });
  lessons.forEach(function (L) {
    var ex = L.exercises || (L.exercises = []);
    var has = function (q) { for (var i = 0; i < ex.length; i += 1) if (ex[i].q === q) return true; return false; };
    var words = [];
    (L.blocks || []).forEach(function (b) {
      if (b && b.kind === "words" && b.words) b.words.forEach(function (w) { if (w && w.fr && w.ar) words.push(w); });
    });
    var lines = [];
    (L.blocks || []).forEach(function (b) {
      if (b && b.kind === "dialogue" && b.lines) b.lines.forEach(function (l) { if (l && l.fr && l.ar) lines.push(l); });
    });
    if (lines.length) {
      var pick = null, toks = [];
      for (var li = 0; li < lines.length; li += 1) {
        var cand = lines[(L.n + li) % lines.length];
        var ct = cand.fr.replace(/[.,!?]/g, "").split(" ").filter(function (x) { return x.length > 0; });
        if (ct.length >= 4) { pick = cand; toks = ct; break; }
      }
      if (!pick) {
        for (var lj = 0; lj < lines.length; lj += 1) {
          var c2 = lines[(L.n + lj) % lines.length];
          var ct2 = c2.fr.replace(/[.,!?]/g, "").split(" ").filter(function (x) { return x.length > 0; });
          if (ct2.length >= 3) { pick = c2; toks = ct2; break; }
        }
      }
      if (pick) {
        var idx = Math.max(1, Math.floor(toks.length / 2));
        var word = toks[idx];
        var masked = toks.slice(0, idx).join(" ") + " … " + toks.slice(idx + 1).join(" ");
        var q1 = "كمّل الجملة: «" + masked + "» — اكتب الكلمة الناقصة. (معنى الجملة: «" + pick.ar + "»)";
        if (!has(q1)) ex.push({ type: "input", q: q1, answers: [word], why: pick.fr + " = " + pick.ar });
      }
    }
    var typeable = words.filter(function (w) { var f = (w && w.fr) || ""; return f && f.indexOf(" ") < 0 && f.indexOf("/") < 0 && f.indexOf("…") < 0 && f.length < 24; });
    if (typeable.length) {
      var pool = typeable;
      var dw = pool[(L.n * 3) % pool.length];
      var q2 = "إملاء: اسمع الكلمة واكتبها بالفرنسي.";
      if (!has(q2)) ex.push({ type: "input", q: q2, listen: dw.fr, answers: [dw.fr], why: dw.fr + " = " + dw.ar });
    }
    var f = FREE[L.n];
    if (f && f[0] && !has(f[0])) ex.push({ type: "input", q: f[0], answers: f[1], why: f[2] });
    var g = GLOSS[L.n];
    var rd = L.reading;
    if (g && rd && rd.words) {
      g.forEach(function (pair) {
        for (var i = 0; i < rd.words.length; i += 1) if (rd.words[i].fr === pair[0]) return;
        rd.words.push({ fr: pair[0], ar: pair[1] });
      });
    }
    if (CHALLENGE.indexOf(L.n) >= 0 && rd && rd.title.indexOf("قراءة تحدّي") < 0) rd.title = rd.title + " · قراءة تحدّي";
  });
})();
function PleoExam({ id, minutes, children }) {
  var LK = "parleo-examlock.v1";
  var LOCK_MIN = 90;
  var readLocks = function () {
    try { return JSON.parse(localStorage.getItem(LK) || "{}") || {}; } catch (e) { return {}; }
  };
  var writeLock = function (ms) {
    try { var m = readLocks(); m[id] = Date.now() + ms; localStorage.setItem(LK, JSON.stringify(m)); } catch (e) {}
  };
  var clearLock = function () {
    try { var m = readLocks(); delete m[id]; localStorage.setItem(LK, JSON.stringify(m)); } catch (e) {}
  };
  var st0 = R.useState(function () { var m = readLocks(); return (m[id] || 0) > Date.now() ? "locked" : "ready"; });
  var mode = st0[0], setMode = st0[1];
  var st1 = R.useState(function () { var m = readLocks(); return m[id] || 0; });
  var until = st1[0], setUntil = st1[1];
  var st2 = R.useState((minutes || 8) * 60);
  var left = st2[0], setLeft = st2[1];
  var st3 = R.useState(0);
  var tick = st3[0], setTick = st3[1];
  var doneRef = R.useRef(false);

  var submitNow = function () {
    try {
      var btns = Array.prototype.slice.call(document.querySelectorAll("button"));
      var b1 = btns.filter(function (b) { return /صحّح الاختبار/.test(b.textContent || ""); })[0];
      if (b1) b1.click();
      setTimeout(function () {
        var b2 = Array.prototype.slice.call(document.querySelectorAll("button")).filter(function (b) { return /صحّح رغم كده/.test(b.textContent || ""); })[0];
        if (b2) b2.click();
      }, 400);
    } catch (e) {}
  };

  R.useEffect(function () {
    if (mode !== "live") return;
    var t = setInterval(function () {
      setLeft(function (v) {
        if (v <= 1) {
          clearInterval(t);
          setMode("timeup");
          setTimeout(submitNow, 60);
          return 0;
        }
        return v - 1;
      });
    }, 1000);
    var onHide = function () {
      if (document.visibilityState === "hidden" && !doneRef.current && mode === "live") {
        writeLock(LOCK_MIN * 60000);
        setUntil(Date.now() + LOCK_MIN * 60000);
        setMode("cancelled");
      }
    };
    var onUnload = function () {
      if (!doneRef.current) writeLock(LOCK_MIN * 60000);
    };
    document.addEventListener("visibilitychange", onHide);
    window.addEventListener("beforeunload", onUnload);
    return function () {
      clearInterval(t);
      document.removeEventListener("visibilitychange", onHide);
      window.removeEventListener("beforeunload", onUnload);
      if (!doneRef.current && mode === "live") writeLock(LOCK_MIN * 60000);
    };
  }, [mode]);

  R.useEffect(function () {
    if (mode !== "locked" && mode !== "cancelled") return;
    var t2 = setInterval(function () { setTick(function (v) { return v + 1; }); }, 15000);
    return function () { clearInterval(t2); };
  }, [mode]);

  var mm = function (n) { var m = Math.max(0, Math.ceil(n / 60000)), h = Math.floor(m / 60), r = m % 60; var hs = h === 0 ? "" : (h === 1 ? "ساعة" : x(h) + " ساعة"); if (h === 0) return x(r) + " دقيقة"; if (r === 0) return hs; return hs + " و" + x(r) + " دقيقة"; };

  if (mode === "ready") {
    return s.jsxs("section", {
      className: "fr-section",
      children: s.jsxs("div", {
        className: "fr-card",
        children: [
          s.jsx("strong", { children: "جاهز تبدأ؟" }),
          s.jsxs("p", { className: "fr-muted fr-small", children: [
            "الوقت بيبدأ لما تدوس «ابدأ الاختبار» — ",
            x(minutes || 8),
            " دقيقة، والأسئلة كلها بتتصحح في الآخر."
          ] }),
          s.jsx("p", { className: "fr-muted fr-small", children: "لو خرجت قبل ما تدوس ابدأ، مفيش حاجة بتتلغي ومفيش قفل." }),
          s.jsx("p", { className: "fr-muted fr-small", children: "بعد ما تدوس ابدأ: لو خرجت قبل ما تخلّص، المحاولة بتتلغي والاختبار بيتقفل 90 دقيقة." }),
          s.jsx("button", {
            type: "button",
            className: "fr-btn fr-btn-primary fr-btn-wide",
            onClick: function () { setMode("live"); },
            children: "ابدأ الاختبار"
          })
        ]
      })
    });
  }

  if (mode === "locked" || mode === "cancelled") {
    var remaining = until - Date.now();
    if (remaining <= 0) {
      clearLock();
      setTimeout(function () { setMode("ready"); setLeft((minutes || 8) * 60); }, 0);
    }
    return s.jsxs("section", {
      className: "fr-section",
      children: s.jsxs("div", {
        className: "fr-card",
        children: [
          s.jsx("strong", { children: mode === "cancelled" ? "المحاولة اتلغت" : "الاختبار مقفول مؤقتًا" }),
          s.jsxs("p", { className: "fr-muted fr-small", children: [
            "خرجت من الاختبار قبل ما تخلّصه، فالمحاولة دي اتلغت. تقدر ترجع للاختبار ده بعد ",
            remaining > 0 ? mm(remaining) : "لحظات",
            "."
          ] }),
          s.jsx("p", { className: "fr-muted fr-small", children: "الحظر ده محفوظ في المتصفح على الجهاز ده. لو مسحت بيانات المتصفح، الحظر بيتشال معاها." }),
          s.jsx(M, { className: "fr-btn fr-btn-small", to: "/tests", children: "رجوع للاختبارات" })
        ]
      })
    });
  }

  var frac = Math.max(0, Math.min(1, left / ((minutes || 8) * 60)));
  var warn = left <= 60;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("div", {
        className: "fr-card",
        style: { marginBottom: "12px", borderColor: warn ? "#fecaca" : undefined },
        children: [
          s.jsxs("div", { className: "fr-between", children: [
            s.jsx("strong", { children: mode === "timeup" ? "الوقت خلص — بيتصحح" : "الوقت المتبقي" }),
            s.jsx("span", { className: "fr-muted fr-small", style: { fontVariantNumeric: "tabular-nums" }, children: Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2) })
          ] }),
          s.jsx("div", { style: { height: "6px", borderRadius: "999px", background: "rgba(255,255,255,.12)", marginTop: "8px", overflow: "hidden" }, children:
            s.jsx("div", { style: { width: Math.round(frac * 100) + "%", height: "100%", background: warn ? "#fef2f2" : "#2563eb", transition: "width 1s linear" } })
          }),
          s.jsx("p", { className: "fr-muted fr-small", style: { marginTop: "8px" }, children: "لو خرجت من الصفحة أو بدّلت تاب قبل ما تخلّص، المحاولة بتتلغي والاختبار بيتقفل 90 دقيقة." })
        ]
      }),
      s.jsx("div", {
        ref: function () {},
        onClick: function () {},
        children: children
      })
    ]
  });
}


function pleoSkillRows(items, missed) {
  var mk = {};
  (missed || []).forEach(function (m) { if (m && m.q) mk[m.q] = 1; });
  var order = ["اختيار", "كتابة", "إملاء", "استماع", "تركيب جملة"];
  var agg = [];
  (items || []).forEach(function (it) {
    if (!it) return;
    var k = it.type === "order" ? "تركيب جملة" : it.listen ? (it.type === "input" ? "إملاء" : "استماع") : it.type === "input" ? "كتابة" : "اختيار";
    var row = null;
    for (var q = 0; q < agg.length; q += 1) if (agg[q].k === k) row = agg[q];
    if (!row) { row = { k: k, r: 0, n: 0 }; agg.push(row); }
    row.n += 1;
    if (!mk[it.q]) row.r += 1;
  });
  agg.sort(function (a, b) { return order.indexOf(a.k) - order.indexOf(b.k); });
  var weak = null;
  agg.forEach(function (a) { if (a.n > 0 && a.r < a.n && (!weak || a.r / a.n < weak.r / weak.n)) weak = a; });
  return { agg: agg, weak: weak };
}

function PleoProduce({ unit }) {
  var KEY = "parleo-produce.v1." + unit;
  var st = R.useState("");
  var txt = st[0], setTxt = st[1];
  var sc = R.useState([false, false, false]);
  var chk = sc[0], setChk = sc[1];
  var done = R.useState(false);
  var saved = done[0], setSaved = done[1];
  R.useEffect(function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return;
      var d = JSON.parse(raw);
      if (d && typeof d.t === "string") setTxt(d.t);
      if (d && Array.isArray(d.c)) setChk([!!d.c[0], !!d.c[1], !!d.c[2]]);
      setSaved(!0);
    } catch (e) {}
  }, []);
  var persist = function (t, c) {
    try { localStorage.setItem(KEY, JSON.stringify({ t: t, c: c })); } catch (e) {}
    setSaved(!0);
  };
  var items = ["الجملة فيها فعل مصرّف صح", "استخدمت كلمة أو تعبير من الدرس", "الترتيب: فاعل + فعل + باقي الجملة"];
  return s.jsxs("div", {
    style: { marginTop: "14px", paddingTop: "12px", borderTop: "1px solid rgba(255,255,255,.08)" },
    children: [
      s.jsx("strong", { children: "مهمة إنتاج — جملتين من عندك" }),
      s.jsx("p", { className: "fr-muted fr-small", children: "اكتب جملتين بالفرنساوي عن اللي اتعلمته في الدرس ده، من عندك مش منقولة. الدرجة اللي فوق محسوبة من أسئلة الاختبار بس — المهمة دي بتقيس حاجة تانية: إنك تقدر تنتج." }),
      s.jsx("textarea", {
        className: "fr-input",
        rows: 3,
        dir: "ltr",
        style: { width: "100%", marginTop: "6px" },
        placeholder: "J'habite au Caire. J'aime le café.",
        value: txt,
        onChange: function (ev) { setTxt(ev.target.value); persist(ev.target.value, chk); }
      }),
      s.jsx("p", { className: "fr-muted fr-small", style: { marginTop: "8px" }, children: "قيّم نفسك بصراحة:" }),
      s.jsx("div", {
        children: items.map(function (label, ix) {
          return s.jsxs("label", {
            style: { display: "flex", gap: "8px", alignItems: "center", margin: "6px 0", cursor: "pointer" },
            children: [
              s.jsx("input", {
                type: "checkbox",
                checked: !!chk[ix],
                onChange: function () {
                  var c = chk.slice();
                  c[ix] = !c[ix];
                  setChk(c);
                  persist(txt, c);
                }
              }),
              s.jsx("span", { className: "fr-muted fr-small", children: label })
            ]
          }, ix);
        })
      }),
      s.jsx("p", { className: "fr-muted fr-small", children: saved ? "محفوظة على الجهاز ده." : "التقييم هنا منك إنت — مفيش تصحيح آلي للكتابة الحرة." })
    ]
  });
}
function yl({ n: e, onDone: n, lessonTest: lt }) {
  const [tq, pleoSetTq] = R.useState(null),
    [pleoSrvId, pleoSetSrvId] = R.useState(null),
    [pleoErr, pleoSetErr] = R.useState(""),
    t = tq || [],
    [r, l] = R.useState(null),
    [i, a] = R.useState(0);
  R.useEffect(() => {
    let alive = !0;
    fetch(lt ? "/api/quiz?lesson=" + e : "/api/quiz?t=" + e, { credentials: "same-origin" })
      .then(function (res) {
        if (res.status === 401) {
          pleoSetErr("الاختبار مش متاح دلوقتي. حدّث الصفحة وجرّب تاني.");
          return null;
        }
        return res.json();
      })
      .then(function (d) {
        if (!alive || !d) return;
        if (!d.questions || (!d.attempt_id && !d.anon)) { pleoSetErr("الاختبار مش متاح دلوقتي. حدّث الصفحة وجرّب تاني."); return; }
        (pleoSetTq(d.questions), pleoSetSrvId(d.anon ? null : d.attempt_id));
      })
      .catch(function () { if (alive) pleoSetErr("مفيش اتصال بالسيرفر، فالاختبار مش هيشتغل."); });
    return function () { alive = !1; };
  }, [e, lt]);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/tests",
            children: "› الاختبارات"
          }),
          s.jsxs("p", {
            className: "fr-kicker",
            children: [x(t.length), " ", t.length >= 3 && t.length <= 10 ? "أسئلة" : "سؤالًا"]
          }),
          s.jsx("h1", {
            className: "fr-h1",
            children: lt ? "اختبار الدرس " + x(e) : "اختبار الوحدة " + x(e)
          }),
          s.jsxs("p", {
            className: "fr-goal",
            children: [
              lt
                ? x(t.length) + " سؤالًا على درس " + x(e) + " بس: تدريبات الدرس ومفرداته."
                : e === 1
                  ? x(t.length) + " سؤالًا على محتوى الوحدة الأولى."
                  : "اختبار الوحدة " + x(e) + ": " + x(t.length) + " سؤالًا على محتوى الوحدة الحالية ومراجعة مختارة من الوحدات السابقة.",
              " جاوب كله وبعدين صحّح."
            ]
          })
        ]
      }),
      pleoErr
        ? s.jsx("section", {
            className: "fr-section",
            children: s.jsxs("div", {
              className: "fr-card",
              children: [
                s.jsx("strong", { children: "الاختبار مش فاتح" }),
                s.jsx("p", { className: "fr-muted fr-small", children: pleoErr })
              ]
            })
          })
        : t.length === 0
          ? s.jsx("section", {
              className: "fr-section",
              children: s.jsx("div", { className: "fr-card", children: s.jsx("p", { className: "fr-muted", children: "بيحمّل الاختبار…" }) })
            })
          : s.jsx("section", {
        className: "fr-section",
        children: s.jsx(
          PleoExam,
          {
            id: (lt ? "l" : "t") + e + ":" + i,
            minutes: Math.max(10, t.length * 2),
            children: s.jsx(
              Qc,
              {
                lesson: e,
                items: t,
                srvId: pleoSrvId,
                onScore: (o) => {
                  (l(o), n(lt ? "l" + e : e, { right: o.right, total: o.total, missed: o.missed || [] }));
                  if (!pleoSrvId) return;
                }
              }
            )
          },
          i,
        )
      }),
      r
        ? s.jsx("section", {
            className: "fr-section",
            children: s.jsxs("div", {
              className: "fr-card",
              children: [
                s.jsxs("strong", {
                  children: [
                    "النتيجة: ",
                    x(r.right),
                    " من ",
                    x(r.total),
                    " (",
                    x(Math.round((r.right / r.total) * 100)),
                    "٪)"
                  ]
                }),
                s.jsxs("span", {
                  className: "fr-muted fr-small",
                  children: [
                    x(r.right),
                    " صح · ",
                    x(r.total - r.right - (r.un || 0)),
                    " غلط",
                    r.un ? " · " + x(r.un) + " مش متجاوب" : ""
                  ]
                }),
                (function () {
                  var sk = pleoSkillRows(t, r.missed);
                  if (!sk.agg.length) return null;
                  return s.jsxs("div", { style: { marginTop: "8px" }, children: [
                    s.jsx("p", { className: "fr-muted fr-small", style: { margin: 0 }, children: "تقسيم الأسئلة على المهارات: " + sk.agg.map(function (a) { return a.k + " " + x(a.r) + "/" + x(a.n); }).join(" · ") }),
                    sk.weak ? s.jsx("p", { className: "fr-muted fr-small", style: { margin: "4px 0 0" }, children: "أضعف جزء: " + sk.weak.k + " — راجع تدريبات الدرس في الجزء ده قبل ما تعيد." }) : null
                  ] });
                })(),
                s.jsx("span", {
                  className: "fr-muted fr-small",
                  children:
                    r.right >= Math.ceil(r.total * 0.7)
                      ? e >= 3
                        ? "نجحت. ده آخر اختبار متاح دلوقتي."
                        : "نجحت. الاختبار اللي بعده موجود في ركن الاختبارات."
                      : "لسه تحت درجة النجاح. راجع الدروس اللي تحت، وبعدين عيد الاختبار من الأول."
                }),
                r.missed.length === 0
                  ? s.jsx("span", {
                      className: "fr-muted fr-small",
                      children: "مفيش غلط."
                    })
                  : s.jsx("ul", {
                      className: "fr-missed",
                      children: r.missed.map((o, u) =>
                        s.jsxs(
                          "li",
                          {
                            children: [
                              s.jsx("span", {
                                className: "fr-missed-q",
                                children: o.q
                              }),
                              s.jsxs("span", {
                                className: "fr-missed-a",
                                dir: "auto",
                                children: ["الصح: ", o.correct]
                              }),
                              o.why
                                ? s.jsxs("span", {
                                    className: "fr-missed-why",
                                    children: ["ليه؟ ", o.why]
                                  })
                                : null
                            ]
                          },
                          u,
                        ),
                      )
                    }),
                s.jsx("div", {
                  className: "fr-row",
                  children: [1, 2, 3]
                    .slice(0, e)
                    .map((o) =>
                      s.jsxs(
                        M,
                        {
                          className: "fr-btn fr-btn-small",
                          to: `/lesson/${o}`,
                          children: ["راجع الجزء ", x(o)]
                        },
                        o,
                      ),
                    )
                }),
                r.right >= Math.ceil(r.total * 0.7)
                  ? s.jsx("button", {
                      type: "button",
                      className: "fr-btn fr-btn-primary fr-btn-wide",
                      onClick: () => {
                        (l(null), a((o) => o + 1));
                      },
                      children: "عيد الاختبار"
                    })
                  : s.jsxs(s.Fragment, {
                      children: [
                        s.jsx(M, {
                          className: "fr-btn fr-btn-primary fr-btn-wide",
                          to: "/review",
                          children: "راجع غلطاتك (حوالي 2 دقيقة)"
                        }),
                        s.jsx("button", {
                          type: "button",
                          className: "fr-btn fr-btn-wide",
                          onClick: () => {
                            (l(null), a((o) => o + 1));
                          },
                          children: "أعد الاختبار دلوقتي"
                        })
                      ]
                    }),
                s.jsx(PleoProduce, { unit: e }),
                s.jsx(M, {
                  className: "fr-btn fr-btn-wide",
                  to: "/tests",
                  children: "رجوع للاختبارات"
                })
              ]
            })
          })
        : null
    ]
  });
}
const Co = [
    {
      sound: "u",
      mouth: "round",
      tip: "شفايف مدوّرة لقدام زي ما بتصفّر، من غير ما تفتح بؤك",
      word: "tu",
      ar: "إنت (لصاحبك)"
    },
    {
      sound: "ou",
      mouth: "round",
      tip: "زي u بس الشفايف مدوّرة أكتر والصوت أطول وورا",
      word: "tout",
      ar: "كل حاجة"
    },
    {
      sound: "eu",
      mouth: "half",
      tip: "شفايف مدوّرة وشبه مفتوحة",
      word: "deux",
      ar: "اتنين"
    }
  ],
  gl = [
    { word: "tu", answer: "u" },
    { word: "tout", answer: "ou" },
    { word: "deux", answer: "eu" },
    { word: "rue", answer: "u" }
  ];
function rm() {
  const [e, n] = R.useState({}),
    t = gl.filter((r, l) => e[l] === r.answer).length;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", {
            className: "fr-h2",
            children: "قارن الأصوات: u / ou / eu"
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "اسمع التلاتة ورا بعض. الفرق بينهم هو الفرق بين «tu» و«tout»."
          }),
          s.jsx("div", {
            className: "fr-cards",
            children: Co.map((r) =>
              s.jsxs(
                "article",
                {
                  className: "fr-scene",
                  children: [
                    s.jsx(Hc, { variant: r.mouth }),
                    s.jsxs("div", {
                      className: "fr-scene-body",
                      children: [
                        s.jsx("span", {
                          className: "fr-scene-label",
                          dir: "ltr",
                          children: r.sound
                        }),
                        s.jsx("span", {
                          className: "fr-scene-sub",
                          children: r.tip
                        }),
                        s.jsxs("span", {
                          className: "fr-scene-say",
                          dir: "ltr",
                          children: [r.word, " · ", r.ar]
                        })
                      ]
                    }),
                    s.jsx(Oe, { text: r.word })
                  ]
                },
                r.sound,
              ),
            )
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", {
            className: "fr-h2",
            children: "اختبار استماع: أنهي صوت سمعته؟"
          }),
          oa
            ? s.jsxs(s.Fragment, {
                children: [
                  s.jsxs("p", {
                    className: "fr-muted fr-small",
                    children: [
                      "دوس «اسمع الكلمة»، وبعدين اختار الصوت اللي سمعته. النتيجة ",
                      x(t),
                      " من ",
                      x(gl.length),
                      "."
                    ]
                  }),
                  gl.map((r, l) =>
                    s.jsxs(
                      "div",
                      {
                        className: "fr-ex",
                        children: [
                          s.jsxs("div", {
                            className: "fr-between",
                            children: [
                              s.jsx("button", {
                                type: "button",
                                className: "fr-btn fr-btn-small",
                                onClick: () => jt(r.word),
                                children: "اسمع الكلمة"
                              }),
                              e[l]
                                ? s.jsx("span", {
                                    className:
                                      e[l] === r.answer
                                        ? "fr-fb ok"
                                        : "fr-fb bad",
                                    children:
                                      e[l] === r.answer
                                        ? "صح"
                                        : "الصح: " + r.answer
                                  })
                                : null
                            ]
                          }),
                          s.jsx("div", {
                            className: "fr-options",
                            children: Co.map((i) => {
                              let a = "fr-opt";
                              return (
                                e[l] &&
                                  (i.sound === r.answer
                                    ? (a += " is-right")
                                    : i.sound === e[l]
                                      ? (a += " is-wrong")
                                      : (a += " is-off")),
                                s.jsx(
                                  "button",
                                  {
                                    type: "button",
                                    className: a,
                                    disabled: !!e[l],
                                    onClick: () =>
                                      n((o) => ({ ...o, [l]: i.sound })),
                                    children: i.sound
                                  },
                                  i.sound,
                                )
                              );
                            })
                          })
                        ]
                      },
                      r.word,
                    ),
                  )
                ]
              })
            : s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  "الصوت مش شغال في المتصفح ده، فاختبار الاستماع مش هيشتغل هنا. المقارنة فوق مكتوبة."
              })
        ]
      })
    ]
  });
}
function sm({ progress: e, save: n }) {
  const t = e.srs || {},
    r = an(),
    fIds = (e.focus || []).filter((id) => t[id]).slice(0, 5),
    l = fIds
      .map((id) => t[id])
      .concat(Object.values(t).filter((h) => h.due <= r && fIds.indexOf(h.id) < 0))
      .slice(0, 20),
    [i, a] = R.useState(0),
    [o, u] = R.useState(!1),
    c = l[i],
    v = (h) => {
      var N;
      if (!c) return;
      const f =
          h === !0
            ? {
                ...c,
                b: Math.min(c.b + 1, ml.length - 1),
                due: nn(r, ml[Math.min(c.b + 1, ml.length - 1)])
              }
            : h === 2
              ? { ...c, due: nn(r, 3) }
              : { ...c, b: 0, w: c.w + 1, due: nn(r, 1) },
        y = { ...t, [c.id]: f },
        w = { ...(e.mistakes || {}) };
      (h !== !1 ||
        (w[c.id] = {
          q: c.f,
          a: c.a,
          l: c.l,
          due: nn(r, 1),
          n: (((N = w[c.id]) == null ? void 0 : N.n) || 0) + 1
        }),
        n({
          ...e,
          srs: y,
          mistakes: w,
          focus: (e.focus || []).filter((id) => id !== c.id),
          days: Array.from(new Set([...(e.days || []), r]))
        }),
        u(!1),
        a((T) => T + 1));
    };
  return c
    ? s.jsxs(s.Fragment, {
        children: [
          s.jsxs("header", {
            className: "fr-lesson-head",
            children: [
              s.jsx(M, {
                className: "fr-back",
                to: "/",
                children: "› الرئيسية"
              }),
              s.jsxs("p", {
                className: "fr-kicker",
                children: [
                  "مراجعة النهاردة · ",
                  x(i + 1),
                  " من ",
                  x(Math.min(l.length, 20)), l.length > 20 ? ` · من أصل ${x(l.length)} مستحق` : ""
                ]
              }),
              s.jsx("h1", {
                className: "fr-h1",
                children:
                  c.k === "word"
                    ? "الكلمة دي معناها إيه؟"
                    : c.k === "sentence"
                      ? "الجملة دي معناها إيه؟"
                    : c.k === "sound"
                      ? "الصوت ده بيتنطق إزاي؟"
                      : "افتكر الإجابة"
              })
            ]
          }),
          s.jsxs("div", {
            className: "fr-card",
            children: [
              s.jsx("p", {
                className: "fr-row-title",
                dir: "auto",
                children: c.f
              }),
              c.k !== "q" ? s.jsx(Oe, { text: c.f }) : null,
              o
                ? s.jsxs(s.Fragment, {
                    children: [
                      s.jsx("p", {
                        className: "fr-p",
                        dir: "auto",
                        children: c.a
                      }),
                      s.jsxs("div", {
                        className: "fr-row",
                        children: [
                          s.jsx("button", {
                            type: "button",
                            className: "fr-btn fr-btn-primary",
                            onClick: () => v(!0),
                            children: "عرفتها"
                          }),
                          s.jsx("button", {
                            type: "button",
                            className: "fr-btn",
                            onClick: () => v(2),
                            children: "مش متأكد"
                          }),
                          s.jsx("button", {
                            type: "button",
                            className: "fr-btn",
                            onClick: () => v(!1),
                            children: "نسيتها"
                          })
                        ]
                      })
                    ]
                  })
                : s.jsx("button", {
                    type: "button",
                    className: "fr-btn fr-btn-primary fr-btn-wide",
                    onClick: () => u(!0),
                    children: "شوف الإجابة"
                  })
            ]
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "تقييمك لنفسك هو اللي بيحدد ميعاد المراجعة الجاي، مش درجة بتتحسب."
          })
        ]
      })
    : s.jsxs(s.Fragment, {
        children: [
          s.jsxs("header", {
            className: "fr-hero",
            children: [
              s.jsx("p", {
                className: "fr-kicker",
                children: "مراجعة النهاردة"
              }),
              s.jsx("h1", {
                className: "fr-h1",
                children:
                  i === 0
                    ? "مفيش حاجة مستحقة النهاردة"
                    : "خلصت مراجعة النهاردة"
              }),
              s.jsx("p", {
                className: "fr-sub",
                children:
                  "المراجعة بتتبني على اللي خلّصته. كل عنصر بيرجع لك بعد يوم، وبعدها 3، 7، 16، 35 يوم لو عرفته. غلطت؟ يرجع بكرة."
              })
            ]
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-primary fr-btn-wide",
            to: "/",
            children: "رجوع للرئيسية"
          })
        ]
      });
}
const lm = (() => {
  const e = new Set();
  return (
    Z.forEach((n) =>
      n.blocks.forEach((t) => {
        (t.kind === "words" && t.words.forEach((r) => e.add(fe(r.fr))),
          t.kind === "pron" && t.items.forEach((r) => e.add(fe(r.fr))));
      }),
    ),
    e
  );
})();
function Yc(e, n = []) {
  if (typeof e !== "string" || !e) return 0;
  const t = e
    .split(/[^A-Za-zÀ-ÿ'’-]+/)
    .filter((i) => i.length > 1)
    .map((i) => fe(i));
  if (!t.length) return 0;
  const r = new Set(n.map((i) => fe(i))),
    l = t.filter((i) => lm.has(i) || r.has(i)).length;
  return Math.round((l / t.length) * 100);
}
function im() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "مكتبة القراءة" }),
          s.jsx("h1", { className: "fr-h1", children: "اقرا نصوص على مستواك" }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "كل نص مكتوب من الصفر لمستوى A1، بجمل قصيرة ومفردات من الدروس. الكلمات الجديدة مشروحة، وبتتضاف للمراجعة بزرار واحد. «تغطية من مفردات الكورس 14٪» يعني 14٪ من كلمات النص انت اتعلمتها في الدروس — كل ما الرقم يعلى، النص يبقى أسهل عليك. النصوص ممكن تستخدم تراكيب بسيطة قبل ما توصل درسها: il y a (فيه)، parce que (عشان/لأن)، وmon / ma / mes (بتاعي / بتاعتي / بتوعي) — مش مطلوب تحفظها، بس تفهمها من السياق، وكل نص فيه كلماته الجديدة مشروحة تحته."
          })
        ]
      }),
      qs.map((e) =>
        s.jsxs(
          M,
          {
            className: "fr-card fr-card-link",
            to: `/reading/${e.id}`,
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", {
                    className: "fr-row-title",
                    children: e.reading.title
                  }),
                  s.jsx("span", { className: "fr-chip", children: e.level })
                ]
              }),
              s.jsxs("span", {
                className: "fr-muted fr-small",
                children: [
                  "تغطية من مفردات الكورس · نسبة كلمات النص اللي اتعلمتها في الدروس ",
                  x(
                    Yc(
                      e.reading.fr,
                      e.reading.words.map((n) => n.fr),
                    ),
                  ),
                  "٪ · ",
                  x(e.reading.words.length),
                  " ",
                  Tp(e.reading.words.length),
                  " · ",
                  x(e.reading.questions.length),
                  " " + arN(e.reading.questions.length, "سؤال فهم", "سؤالين فهم", "أسئلة فهم", "سؤالًا فهم")
                ]
              })
            ]
          },
          e.id,
        ),
      ),
      s.jsx(M, {
        className: "fr-btn fr-btn-wide",
        to: "/",
        children: "رجوع للرئيسية"
      })
    ]
  });
}
function am({ id: e, progress: n, save: t }) {
  const r = qs.find((o) => o.id === e),
    [l, i] = R.useState(null);
  if (!r)
    return s.jsxs(s.Fragment, {
      children: [
        s.jsx("h1", { className: "fr-h1", children: "النص مش موجود" }),
        s.jsx(M, {
          className: "fr-btn fr-btn-wide",
          to: "/reading",
          children: "رجوع للمكتبة"
        })
      ]
    });
  const a = () => {
    const o = { ...(n.srs || {}) };
    let u = 0;
    (r.reading.words.forEach((c) => {
      const v = `lib:word:${c.fr}`;
      o[v] ||
        ((o[v] = {
          id: v,
          l: 0,
          b: 0,
          due: an(),
          w: 0,
          k: "word",
          f: c.fr,
          a: c.ar
        }),
        (u += 1));
    }),
      t({ ...n, srs: o, days: Array.from(new Set([...(n.days || []), an()])) }),
      i(u));
  };
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/reading",
            children: "› المكتبة"
          }),
          s.jsxs("p", {
            className: "fr-kicker",
            children: ["قراءة · ", r.level]
          }),
          s.jsx("h1", { className: "fr-h1", children: r.reading.title }),
          s.jsxs("p", {
            className: "fr-muted fr-small",
            children: [
              "تغطية من مفردات الكورس · نسبة كلمات النص اللي اتعلمتها في الدروس ",
              x(
                Yc(
                  r.reading.fr,
                  r.reading.words.map((o) => o.fr),
                ),
              ),
              "٪"
            ]
          })
        ]
      }),
      s.jsx(bc, { reading: r.reading, onAnswer: () => {} }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "كلمات النص" }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "دوس على أي كلمة تسمعها. الزرار تحت بيحوّلهم لعناصر مراجعة، وبيرجعوا لك بعد يوم."
          }),
          s.jsx("button", {
            type: "button",
            className: "fr-btn fr-btn-primary fr-btn-wide",
            onClick: a,
            children: "ضيف كلمات النص للمراجعة"
          }),
          l !== null
            ? s.jsx("p", {
                className: "fr-muted fr-small",
                children:
                  l === 0
                    ? "كلمات النص دي متضافة عندك بالفعل."
                    : `اتضاف ${x(l)} ${l === 1 ? "كلمة" : "كلمات"} للمراجعة.`
              })
            : null
        ]
      }),
      s.jsx(M, {
        className: "fr-btn fr-btn-wide",
        to: "/review",
        children: "روح للمراجعة"
      })
    ]
  });
}
const om = [
  {
    id: "atelier",
    name: "ATELIER FRANÇAIS",
    tag: "التحريري الباريسي",
    bg: "#F5F1E8",
    fg: "#ffffff"
  },
  {
    id: "lab",
    name: "PARLÉO LAB",
    tag: "لوحة المعمل",
    bg: "#EEF3F8",
    fg: "#eff6ff"
  },
  {
    id: "playground",
    name: "PARLÉO PLAYGROUND",
    tag: "الاستوديو المرح",
    bg: "#FFF7F0",
    fg: "#fffbeb"
  },
  {
    id: "nocturne",
    name: "PARLÉO NOCTURNE",
    tag: "الاستوديو الليلي",
    bg: "#eff6ff",
    fg: "#F4F7FA"
  }
];
function um() {
  return s.jsxs("div", {
    style: { padding: "24px 16px 60px", direction: "rtl" },
    children: [
      s.jsx("h1", {
        style: { margin: "0 0 6px", fontSize: 24 },
        children: "أربع اتجاهات تصميم — معاينة"
      }),
      s.jsx("p", {
        style: { margin: "0 0 24px", fontSize: 14, color: "#4E5866" },
        children:
          "كل اتجاه معروض على شاشة الرئيسية الحقيقية بمحتوى المنصة، 390 بكسل، من التوكنز والكود اللي في ملف الاتجاهات. التصميم الحالي للمنصة متغيّرش."
      }),
      s.jsx("div", {
        style: {
          display: "flex",
          gap: 24,
          overflowX: "auto",
          paddingBottom: 12
        },
        children: om.map((e) =>
          s.jsxs(
            "section",
            {
              style: { flex: "0 0 auto", width: 390 },
              children: [
                s.jsxs("header", {
                  style: { marginBottom: 8 },
                  children: [
                    s.jsx("strong", {
                      style: {
                        display: "block",
                        fontSize: 15,
                        color: "#14243A"
                      },
                      children: e.name
                    }),
                    s.jsx("span", {
                      style: { fontSize: 12, color: "#4E5866" },
                      children: e.tag
                    })
                  ]
                }),
                s.jsx("div", {
                  style: {
                    width: 390,
                    height: 844,
                    border: "1px solid #D6DAE0",
                    borderRadius: 18,
                    overflow: "hidden",
                    background: e.bg
                  },
                  children: s.jsx("iframe", {
                    src: `/designs/${e.id}.html`,
                    title: e.name,
                    width: 390,
                    height: 844,
                    style: { border: 0, display: "block" }
                  })
                }),
                s.jsx("a", {
                  href: `/designs/${e.id}.html`,
                  style: {
                    display: "inline-block",
                    marginTop: 8,
                    fontSize: 13,
                    color: "#14243A"
                  },
                  children: "افتح الاتجاه لوحده"
                })
              ]
            },
            e.id,
          ),
        )
      })
    ]
  });
}
function cm() {
  const [nq, pleoSetNq] = R.useState(null),
    [pleoSrvId, pleoSetSrvId] = R.useState(null),
    [pleoErr, pleoSetErr] = R.useState(""),
    n = nq || [],
    [t, r] = R.useState(null),
    [l, i] = R.useState(0),
    a = t ? Math.round((t.right / t.total) * 100) : 0;
  R.useEffect(() => {
    let alive = !0;
    fetch("/api/quiz?placement=1", { credentials: "same-origin" })
      .then(function (res) {
        if (res.status === 401) {
          pleoSetErr("تحديد المستوى مش متاح دلوقتي. حدّث الصفحة وجرّب تاني.");
          return null;
        }
        return res.json();
      })
      .then(function (d) {
        if (!alive || !d) return;
        if (!d.questions || (!d.attempt_id && !d.anon)) { pleoSetErr("التحديد مش متاح دلوقتي. حدّث الصفحة وجرّب تاني."); return; }
        (pleoSetNq(d.questions), pleoSetSrvId(d.anon ? null : d.attempt_id));
      })
      .catch(function () { if (alive) pleoSetErr("مفيش اتصال بالسيرفر، فالتحديد مش هيشتغل."); });
    return function () { alive = !1; };
  }, []);
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, { className: "fr-back", to: "/", children: "› الرئيسية" }),
          s.jsx("p", {
            className: "fr-kicker",
            children: "اختبار تحديد المستوى · الجزء الأول"
          }),
          s.jsxs("h1", {
            className: "fr-h1",
            children: [x(n.length), " سؤالًا يحدّدوا تبدأ منين"]
          }),
          s.jsx("p", {
            className: "fr-goal",
            children:
              "أسئلة من أساسيات الوحدات 1–3 (النطق والتحيات وفعل être). ده مش امتحان رسمي، وبيقولك تبدأ من أنهى وحدة جوه الجزء ده — مش مستوى A1 كله." + " الوقت: " + x(Math.max(10, n.length * 2)) + " دقيقة (دقيقتين لكل سؤال)، ولو خرجت قبل ما تخلّص المحاولة بتتلغي."
          })
        ]
      }),
      s.jsx("section", {
        className: "fr-section",
        children: pleoErr
          ? s.jsx("div", { className: "fr-card", children: s.jsx("p", { className: "fr-muted", children: pleoErr }) })
          : n.length === 0
            ? s.jsx("div", { className: "fr-card", children: s.jsx("p", { className: "fr-muted", children: "بيحمّل التحديد…" }) })
            : s.jsx(PleoExam, { id: "p:0", minutes: Math.max(10, n.length * 2), children: s.jsx(Qc, { lesson: 0, items: n, srvId: pleoSrvId, onScore: r }) }, l)
      }),
      t
        ? s.jsx("section", {
            className: "fr-section",
            children: s.jsxs("div", {
              className: "fr-card",
              children: [
                s.jsxs("strong", {
                  children: [
                    "نتيجتك: ",
                    x(t.right),
                    " من ",
                    x(t.total),
                    " (",
                    x(a),
                    "٪)"
                  ]
                }),
                (function () {
                  var sk = pleoSkillRows(n, t.missed);
                  if (!sk.agg.length) return null;
                  return s.jsxs("div", { style: { marginTop: "8px" }, children: [
                    s.jsx("p", { className: "fr-muted fr-small", style: { margin: 0 }, children: "تقسيم الأسئلة على المهارات: " + sk.agg.map(function (z) { return z.k + " " + x(z.r) + "/" + x(z.n); }).join(" · ") }),
                    sk.weak ? s.jsx("p", { className: "fr-muted fr-small", style: { margin: "4px 0 0" }, children: "أضعف جزء: " + sk.weak.k }) : null
                  ] });
                })(),
                s.jsx("span", {
                  className: "fr-muted fr-small",
                  children:
                    a >= 80
                      ? "مستواك أعلى من الجزء الأول. ابدأ من الجزء التاني على طول، ولو حسّيت إنه سهل ارجع للاختبار التراكمي."
                      : a >= 50
                        ? "فاهم جزء من الأساسيات. ابدأ من الجزء الأول كامل، وركّز على الأصوات والقراءة."
                        : "ابدأ من الجزء الأول من الأول. ده مش تأخير، ده أسرع طريق."
                }),
                s.jsxs("div", {
                  className: "fr-row",
                  children: [
                    s.jsx(M, {
                      className: "fr-btn fr-btn-primary",
                      to: "/lesson/1",
                      children: "ابدأ الجزء الأول"
                    }),
                    s.jsx("button", {
                      type: "button",
                      className: "fr-btn",
                      onClick: () => {
                        (r(null), i((o) => o + 1));
                      },
                      children: "عيد التحديد"
                    })
                  ]
                }),
                t.missed.length
                  ? s.jsx("ul", {
                      className: "fr-missed",
                      children: t.missed
                        .slice(0, 5)
                        .map((o, u) =>
                          s.jsxs(
                            "li",
                            {
                              children: [
                                s.jsx("span", {
                                  className: "fr-missed-q",
                                  children: o.q
                                }),
                                s.jsxs("span", {
                                  className: "fr-missed-a",
                                  dir: "auto",
                                  children: ["الصح: ", o.correct]
                                })
                              ]
                            },
                            u,
                          ),
                        )
                    })
                  : null
              ]
            })
          })
        : null
    ]
  });
}
function dm() {
  const [e, n] = R.useState({}),
    t = fi.reduce((l, i) => l + i.items.length, 0);
  Object.keys(e).length;
  const r = Object.values(e).filter(Boolean).length;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, { className: "fr-back", to: "/", children: "› الرئيسية" }),
          s.jsx("p", { className: "fr-kicker", children: "تدريب الأصوات" }),
          s.jsx("h1", { className: "fr-h1", children: "الحروف والأصوات" }),
          s.jsx("p", {
            className: "fr-goal",
            children:
              "ابدأ بالحروف الـ26، كل حرف لوحده: اسمه ونطقه. بعد كده الأصوات المركّبة والحركات، وفي الآخر الكلمات اللي بتتلخبط."
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", {
            className: "fr-h2",
            children: "1. الحروف الفرنساوية الـ26"
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "اسم الحرف في الفرنساوي مش هو الصوت اللي بيمثله في الكلمة. دوس «اسمع» تسمع اسم الحرف."
          }),
          s.jsx("div", {
            className: "fr-letters",
            children: Lp.map((l) =>
              s.jsxs(
                "div",
                {
                  className: "fr-letter",
                  children: [
                    s.jsx("span", {
                      className: "fr-letter-ch",
                      dir: "ltr",
                      children: l.ch
                    }),
                    s.jsx("span", {
                      className: "fr-letter-name",
                      dir: "ltr",
                      children: l.name
                    }),
                    s.jsx("button", {
                      type: "button",
                      className: "fr-btn fr-btn-small fr-letter-btn",
                      onClick: () => jt(l.name),
                      children: "اسمع"
                    })
                  ]
                },
                l.ch,
              ),
            )
          })
        ]
      }),
      wo.map((l, i) =>
        s.jsxs(
          "section",
          {
            className: "fr-section",
            children: [
              s.jsxs("h2", {
                className: "fr-h2",
                children: [x(i + 2), ". ", l.title]
              }),
              s.jsx("p", { className: "fr-muted fr-small", children: l.note }),
              s.jsx("div", {
                className: "fr-snds",
                children: l.items.map((a) =>
                  s.jsxs(
                    "div",
                    {
                      className: "fr-snd",
                      children: [
                        s.jsx("span", {
                          className: "fr-snd-x",
                          dir: "ltr",
                          children: a.snd
                        }),
                        s.jsxs("span", {
                          className: "fr-snd-ex",
                          children: [
                            s.jsx("span", { dir: "ltr", children: a.ex }),
                            " · ",
                            a.exAr
                          ]
                        }),
                        s.jsx("button", {
                          type: "button",
                          className: "fr-btn fr-btn-small",
                          onClick: () => jt(a.ex),
                          children: "اسمع"
                        })
                      ]
                    },
                    a.snd,
                  ),
                )
              })
            ]
          },
          l.title,
        ),
      ),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsxs("h2", {
            className: "fr-h2",
            children: [x(wo.length + 2), ". الكلمات اللي بتتلخبط"]
          }),
          s.jsxs("p", {
            className: "fr-muted fr-small",
            children: [
              "اسمع كلمة، واختار اللي سمعته بالظبط. النتيجة ",
              x(r),
              " من ",
              x(t),
              " صح."
            ]
          }),
          fi.map((l, i) =>
            s.jsxs(
              "div",
              {
                className: "fr-snd-group",
                children: [
                  s.jsx("h3", { className: "fr-h3", children: l.group }),
                  s.jsx("p", {
                    className: "fr-muted fr-small",
                    children: l.note
                  }),
                  l.items.map((a, o) =>
                    s.jsx(
                      Et,
                      {
                        ex: a,
                        index: i * 100 + o,
                        onAnswer: (u, c) =>
                          n((v) => ({ ...v, [String(u)]: c }))
                      },
                      `${i}-${o}`,
                    ),
                  )
                ]
              },
              i,
            ),
          )
        ]
      }),
      s.jsx(M, {
        className: "fr-btn fr-btn-wide",
        to: "/",
        children: "رجوع للرئيسية"
      })
    ]
  });
}
function fm({ progress: e }) {
  const n = Object.values(e.mistakes || {}).sort((t, r) =>
    t.due < r.due ? -1 : 1,
  );
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "دفتر الغلطات" }),
          s.jsx("h1", {
            className: "fr-h1",
            children:
              n.length === 0
                ? "مفيش غلطات متسجّلة"
                : `${x(n.length)} حاجة محتاجة مراجعة`
          }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "كل حاجة نسيتها في المراجعة بتتسجّل هنا لوحدها، وبترجع لك بكرة."
          })
        ]
      }),
      n.length === 0
        ? null
        : s.jsx("ul", {
            className: "fr-missed",
            children: n.map((t, r) =>
              s.jsxs(
                "li",
                {
                  children: [
                    s.jsx("span", {
                      className: "fr-missed-q",
                      dir: "auto",
                      children: t.q
                    }),
                    s.jsxs("span", {
                      className: "fr-missed-a",
                      dir: "auto",
                      children: ["الصح: ", t.a]
                    }),
                    s.jsxs("span", {
                      className: "fr-muted fr-tiny",
                      children: [
                        "من الجزء ",
                        x(t.l),
                        " · ", t.due < an() ? "متأخر من " : "بترجع ",
                        Rp(t.due),
                        " · غلطت ",
                        x(t.n),
                        " مرة"
                      ]
                    }),
                    s.jsx(M, {
                      className: "fr-btn fr-btn-small",
                      to: `/lesson/${t.l}`,
                      children: "راجع الدرس"
                    })
                  ]
                },
                r,
              ),
            )
          }),
      s.jsx(M, {
        className: "fr-btn fr-btn-primary fr-btn-wide",
        to: "/review",
        children: "روح للمراجعة"
      })
    ]
  });
}
function pm() {
  const e = Z.filter((a) => !Wn(a.n)).flatMap((a) => a.exercises),
    [n] = R.useState(() => {
      const a = [...e];
      for (let o = a.length - 1; o > 0; o -= 1) {
        const u = Math.floor(Math.random() * (o + 1));
        [a[o], a[u]] = [a[u], a[o]];
      }
      return a.slice(0, 10);
    }),
    [t, r] = R.useState({}),
    l = Object.keys(t).length,
    i = Object.values(t).filter(Boolean).length;
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, { className: "fr-back", to: "/", children: "› الرئيسية" }),
          s.jsx("p", { className: "fr-kicker", children: "مراجعة مخلوطة" }),
          s.jsx("h1", {
            className: "fr-h1",
            children: "10 أسئلة من الدروس اللي فاتت"
          }),
          s.jsx("p", {
            className: "fr-goal",
            children:
              "الأسئلة دي مش مرتّبة بالدرس، ومخلوطة بقصد. الخلط بيصعّب التدريب شوية، بس بيثبّت أكتر في الاختبار اللي بعد أسبوع."
          }),
          s.jsxs("span", {
            className: "fr-muted fr-small",
            children: [x(l), " من ", x(n.length), " · ", x(i), " صح"]
          })
        ]
      }),
      n.map((a, o) =>
        s.jsx(
          Et,
          { ex: a, index: o, onAnswer: (u, c) => r((v) => ({ ...v, [u]: c })) },
          `mix-${o}`,
        ),
      ),
      s.jsx(M, {
        className: "fr-btn fr-btn-wide",
        to: "/",
        children: "رجوع للرئيسية"
      })
    ]
  });
}
function PleoSpeakIndex({ lessons: allL }) {
  var units = allL || [];
  var [sel, setSel] = R.useState(function () {
    try {
      var v = localStorage.getItem("parleo-speak-last");
      return v ? Number(v) : null;
    } catch (e) {
      return null;
    }
  });
  var stats = function (n) {
    try {
      return JSON.parse(localStorage.getItem("parleo-speak." + n) || "{}");
    } catch (e) {
      return {};
    }
  };
  var lesson = sel ? units.filter(function (L) { return L.n === sel; })[0] : null;
  if (sel && lesson)
    return s.jsxs(s.Fragment, {
      children: [
        s.jsxs("header", {
          className: "fr-lesson-head",
          children: [
            s.jsx("button", {
              type: "button",
              className: "fr-back",
              onClick: function () { setSel(null); },
              children: "› كل الوحدات"
            }),
            s.jsx("p", { className: "fr-kicker", children: "تدريب النطق" }),
            s.jsx("h1", { className: "fr-h1", children: "وحدة " + x(lesson.n) + " · " + lesson.title })
          ]
        }),
        s.jsx(mm, { lesson: lesson, lessons: [lesson] })
      ]
    });
  var last = null;
  try { last = Number(localStorage.getItem("parleo-speak-last")) || null; } catch (e) {}
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "تدريب النطق" }),
          s.jsx("h1", { className: "fr-h1", children: "اختار وحدة ودرّب نطقها" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "كل وحدة لوحدها. اسمع الكلمة، سجّل صوتك، واسمع نفسك جنبها. مفيش تقييم آلي للنطق: التسجيل بيتسمع على جهازك وبس ومش بيتبعت ولا بيتخزن."
          }),
          last
            ? s.jsx("button", {
                type: "button",
                className: "fr-btn fr-btn-primary fr-btn-wide",
                onClick: function () { setSel(last); },
                children: "كمّل من حيث وقفت · وحدة " + x(last)
              })
            : null
        ]
      }),
      s.jsx("section", {
        className: "fr-section",
        children: s.jsx("ul", {
          className: "fr-parts",
          children: units.map(function (L) {
            var words = L.blocks.filter(function (b) { return b.kind === "words"; }).flatMap(function (b) { return b.words; });
            var done = Object.keys(stats(L.n)).length;
            return s.jsxs(
              "li",
              {
                children: s.jsxs("button", {
                  type: "button",
                  className: "fr-part",
                  onClick: function () { setSel(L.n); },
                  children: [
                    s.jsx("span", { className: "fr-part-n", children: x(L.n) }),
                    s.jsxs("span", {
                      className: "fr-part-body",
                      children: [
                        s.jsx("span", { className: "fr-part-title", children: L.title }),
                        s.jsx("span", {
                          className: "fr-muted fr-small",
                          children:
                            x(words.length) + " كلمة · اتعمل " + x(done) + " · فاضل " + x(Math.max(0, words.length - done))
                        })
                      ]
                    }),
                    s.jsx("span", { className: "fr-part-go", "aria-hidden": "true", children: "‹" })
                  ]
                })
              },
              L.n,
            );
          })
        })
      })
    ]
  });
}
function PleoClip(props) {
  var src = props.src;
  var onClear = props.onClear;
  var ref = R.useRef(null);
  var st = R.useState(false), playing = st[0], setPlaying = st[1];
  var du = R.useState(0), dur = du[0], setDur = du[1];
  var cu = R.useState(0), cur = cu[0], setCur = cu[1];
  R.useEffect(function () {
    var a = ref.current;
    if (!a) return;
    function meta() { if (isFinite(a.duration) && a.duration > 0) setDur(a.duration); }
    function tick() { setCur(a.currentTime || 0); }
    function end() { setPlaying(false); setCur(0); try { a.currentTime = 0; } catch (e) {} }
    function pl() { setPlaying(true); }
    function pa() { setPlaying(false); }
    a.addEventListener("loadedmetadata", meta);
    a.addEventListener("durationchange", meta);
    a.addEventListener("timeupdate", tick);
    a.addEventListener("ended", end);
    a.addEventListener("play", pl);
    a.addEventListener("pause", pa);
    return function () {
      a.removeEventListener("loadedmetadata", meta);
      a.removeEventListener("durationchange", meta);
      a.removeEventListener("timeupdate", tick);
      a.removeEventListener("ended", end);
      a.removeEventListener("play", pl);
      a.removeEventListener("pause", pa);
    };
  }, [src]);
  function toggle() {
    var a = ref.current;
    if (!a) return;
    if (a.paused) { var p = a.play(); if (p && p.catch) p.catch(function () {}); }
    else { a.pause(); }
  }
  function fmt(t) {
    var v = Math.max(0, Math.round(Number(t) || 0));
    var m = Math.floor(v / 60);
    var sec = v % 60;
    return x(m) + ":" + (sec < 10 ? "0" : "") + x(sec);
  }
  return s.jsxs("div", { className: "fr-clip", children: [
    s.jsx("audio", { ref: ref, src: src, preload: "metadata", className: "fr-clip-audio" }, "clip"),
    s.jsx("button", {
      type: "button",
      className: "fr-clip-play" + (playing ? " is-on" : ""),
      onClick: toggle,
      "aria-label": playing ? "وقّف التسجيل" : "شغّل التسجيل",
      children: playing ? "إيقاف" : "تشغيل"
    }),
    s.jsx("span", { className: "fr-clip-time", children: fmt(cur) + " / " + fmt(dur) }),
    s.jsx("button", { type: "button", className: "fr-clip-clear", onClick: onClear, children: "امسح وسجّل تاني" })
  ] });
}

function mm({ lesson: e, lessons: allL }) {
  const n = allL
    ? allL.flatMap(function (L) {
        return L.blocks
          .filter(function (b) {
            return b.kind === "words";
          })
          .flatMap(function (b) {
            return b.words.map(function (w) {
              return { fr: w.fr, ar: w.ar + " · وحدة " + L.n };
            });
          });
      })
    : e.blocks.flatMap((j) => (j.kind === "pron" ? j.items : [])),
    [t, r] = R.useState(null),
    [l, i] = R.useState({}),
    [a, o] = R.useState({}),
    [u, c] = R.useState(null),
    [v, h] = R.useState(""), [bz, setBz] = R.useState(!1),
    f = Kr.useRef(null), sr = Kr.useRef(null), sil = Kr.useRef(null),
    y = Kr.useRef([]),
    w =
      typeof navigator < "u" &&
      !!navigator.mediaDevices &&
      typeof navigator.mediaDevices.getUserMedia == "function" &&
      typeof MediaRecorder < "u",
    N =
      typeof window < "u"
        ? window.SpeechRecognition || window.webkitSpeechRecognition
        : void 0,
    T = Object.keys(a).map((j) => a[Number(j)]),
    p = T.length
      ? Math.round(T.reduce((j, k) => j + k.score, 0) / T.length)
      : 0,
    d = Array.from(new Set(T.flatMap((j) => j.missing)));
  async function m(j) {
    (h(""), c(j));
    try {
      const k = await navigator.mediaDevices.getUserMedia({ audio: !0 }),
        E = new MediaRecorder(k);
      ((y.current = []),
        (E.ondataavailable = (g) => y.current.push(g.data)),
        (E.onstop = () => {
          const g = new Blob(y.current, { type: E.mimeType || "audio/webm" });
          (i((_) => ({ ..._, [j]: URL.createObjectURL(g) })),
            k.getTracks().forEach((_) => _.stop()),
            clearSilence(),
            r(null));
        }),
        (f.current = E),
        E.start(),
        startSilence(k),
        r(j),
        c(null),
        L(j));
    } catch (k) {
      const E = k instanceof Error ? k.name : "error";
      (r(null),
        c(null),
        h(
          E === "NotAllowedError"
            ? "المتصفح رفض إذن المايك. اضغط على أيقونة القفل جنب العنوان، اسمح بالميكروفون، وبعدين جرّب تاني."
            : "مش قادر أفتح المايك في المتصفح ده (" +
                E +
                "). جرّب من متصفح تاني على نفس اللينك.",
        ));
    }
  }
  function S() {
    f.current && f.current.state !== "inactive" && f.current.stop();
    c(null);
    try {
      if (sr.current && sr.current.state !== "inactive") sr.current.stop();
    } catch (e5) {}
    clearSilence();
    setBz(!0);
    setTimeout(function () { setBz(!1); }, 1600);
  }
  function clearSilence() {
    try {
      if (sil.current && sil.current.timer) clearInterval(sil.current.timer);
      if (sil.current && sil.current.cx) sil.current.cx.close();
    } catch (e6) {}
    sil.current = null;
  }
  function startSilence(stream) {
    clearSilence();
    try {
      var ACx = window.AudioContext || window.webkitAudioContext;
      if (!ACx) return;
      var cx = new ACx(),
        srcN = cx.createMediaStreamSource(stream),
        an = cx.createAnalyser();
      an.fftSize = 1024;
      srcN.connect(an);
      var buf = new Uint8Array(an.fftSize);
      var st0 = { cx: cx, timer: 0, spoke: false, silent: 0 };
      st0.timer = setInterval(function () {
        try {
          an.getByteTimeDomainData(buf);
          var sum = 0;
          for (var i2 = 0; i2 < buf.length; i2 += 1) {
            var dv = (buf[i2] - 128) / 128;
            sum += dv * dv;
          }
          var rms = Math.sqrt(sum / buf.length);
          if (rms > 0.045) { st0.spoke = true; st0.silent = 0; }
          else if (st0.spoke) {
            st0.silent += 100;
            if (st0.silent >= 850) {
              clearSilence();
              if (f.current && f.current.state === "recording") S();
            }
          }
        } catch (e7) {}
      }, 100);
      sil.current = st0;
    } catch (e8) {}
  }
  function sc(j, k, txt, fin) {
    const _ = txt || "",
      F = k
        .split(/\s+/)
        .map((Pn) => Pn.replace(/[.,!?;:«»"'’]/g, ""))
        .filter(Boolean),
      b = fe(_),
      te = F.filter((Pn) => b.indexOf(fe(Pn)) === -1),
      be = Jc(_, k);
    (o((Pn) => ({ ...Pn, [j]: { heard: _, score: be, missing: te } })),
      fin &&
        (function () {
          try {
            var sk = "parleo-speak." + e.n;
            var prev = JSON.parse(localStorage.getItem(sk) || "{}");
            prev[k] = be;
            localStorage.setItem(sk, JSON.stringify(prev));
            localStorage.setItem("parleo-speak-last", String(e.n));
          } catch (er) {}
        })());
    if (fin) { c(null); setBz(!1); }
  }
  function L(j) {
    if (!N) {
      h(
        "المتصفح ده مش بيدعم التعرف على الكلام، فمش هينفع يقارن كلامك. التسجيل نفسه شغال.",
      );
      return;
    }
    const k = n[j].fr,
      E = new N();
    ((E.lang = "fr-FR"),
      (E.interimResults = !0),
      (E.continuous = !0),
      (E.maxAlternatives = 1),
      (E.onresult = (g) => {
        var rs = g.results[g.results.length - 1];
        var txt = rs && rs[0] ? rs[0].transcript || "" : "";
        if (txt) sc(j, k, txt, !!(rs && rs.isFinal));
      }),
      (E.onerror = (g) => {
        const _ = g && g.error ? g.error : "error";
        (c(null),
          h(
            _ === "not-allowed" || _ === "service-not-allowed"
              ? "المتصفح مش سامح بالتعرف على الكلام. اسمح بالمايك من إعدادات الموقع وجرّب تاني."
              : "التعرف على الكلام وقف (" + _ + "). جرّب تاني في مكان أهدى.",
          ));
      }),
      E.start());
  }
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/tests",
            children: "› الاختبارات"
          }),
          s.jsx("p", { className: "fr-kicker", children: "التحدث" }),
          s.jsx("h1", { className: "fr-h1", children: "سجّل صوتك واسمعه" }),
          s.jsx("p", {
            className: "fr-goal",
            children:
              "كل جملة: اسمعها من المتصفح، سجّل نفسك، اسمع نفسك، وبعدين خد تقييم. التقييم بيقارن الكلام اللي المتصفح سمعو بالجملة الصح — مش تحليل صوت فونيم بفونيم."
          })
        ]
      }),
      w
        ? null
        : s.jsx("section", {
            className: "fr-section",
            children: s.jsxs("div", {
              className: "fr-tip",
              children: [
                s.jsx("strong", {
                  className: "fr-tip-title",
                  children: "التسجيل مش متاح هنا"
                }),
                s.jsx("p", {
                  className: "fr-p",
                  children:
                    "المتصفح ده مش بيسيب الصفحة تفتح المايك (المشكلة مش في الموقع). افتح اللينك في متصفح عادي على الموبايل أو الكمبيوتر وهتلاقي التسجيل شغال."
                })
              ]
            })
          }),
      v
        ? s.jsx("section", {
            className: "fr-section",
            children: s.jsxs("div", {
              className: "fr-tip",
              children: [
                s.jsx("strong", {
                  className: "fr-tip-title",
                  children: "ملاحظة"
                }),
                s.jsx("p", { className: "fr-p", children: v })
              ]
            })
          })
        : null,
      T.length > 0
        ? s.jsxs("section", {
            className: "fr-section",
            children: [
              s.jsx("h2", { className: "fr-h2", children: "نتيجتك" }),
              s.jsxs("div", {
                className: "fr-stats",
                children: [
                  s.jsxs("div", {
                    className: "fr-stat",
                    children: [
                      s.jsxs("strong", { children: [x(p), "٪"] }),
                      s.jsx("span", { children: "متوسط" })
                    ]
                  }),
                  s.jsxs("div", {
                    className: "fr-stat",
                    children: [
                      s.jsx("strong", { children: x(T.length) }),
                      s.jsx("span", { children: "جملة" })
                    ]
                  }),
                  s.jsxs("div", {
                    className: "fr-stat",
                    children: [
                      s.jsx("strong", { children: x(d.length) }),
                      s.jsx("span", { children: "كلمة محتاجة تدريب" })
                    ]
                  })
                ]
              }),
              d.length
                ? s.jsxs("p", {
                    className: "fr-p",
                    children: [
                      "كلمات محتاجة تدريب: ",
                      s.jsx("span", { dir: "ltr", children: d.join(" · ") })
                    ]
                  })
                : null
            ]
          })
        : null,
      n.map((j, k) => {
        const E = a[k];
        return s.jsxs(
          "section",
          {
            className: "fr-section fr-pron-item",
            children: [
              s.jsxs("div", {
                className: "fr-pron-main",
                children: [
                  s.jsx("span", {
                    className: "fr-fr",
                    dir: "ltr",
                    children: j.fr
                  }),
                  pleoPron(j.fr) ? s.jsx("span", { className: "fr-ipa", dir: "ltr", children: pleoPron(j.fr).ipa }) : null
                ]
              }),
              s.jsxs("div", {
                className: "fr-pron-actions",
                children: [
                  s.jsx("button", {
                    type: "button",
                    className: "fr-btn fr-btn-small",
                    onClick: () => jt(j.fr),
                    children: "اسمع الصح"
                  }),
                  t === k
                    ? s.jsx("button", {
                        type: "button",
                        className: "fr-btn fr-btn-small fr-btn-danger",
                        onClick: S,
                        children: "وقّف التسجيل"
                      })
                    : s.jsx("button", {
                        type: "button",
                        className: "fr-btn fr-btn-small",
                        disabled: u === k,
                        onClick: () => m(k),
                        children: u === k ? "بطلب إذن المايك…" : "سجّل صوتك"
                      }),
                  l[k]
                    ? s.jsx(PleoClip, {
                        src: l[k],
                        onClear: function () {
                          var old = l[k];
                          try { URL.revokeObjectURL(old); } catch (e0) {}
                          i(function (prev) {
                            var nx = {};
                            for (var kk in prev) { if (kk !== String(k)) nx[kk] = prev[kk]; }
                            return nx;
                          });
                          o(function (prev) {
                            var nx = {};
                            for (var kk in prev) { if (kk !== String(k)) nx[kk] = prev[kk]; }
                            return nx;
                          });
                          h("");
                          c(null);
                          r(null);
                        }
                      })
                    : null
                ]
              }),
              u === k
                ? s.jsx("p", {
                    className: "fr-muted fr-small",
                    children: "بنسجّل… اتكلم عادي"
                  })
                : t === k
                  ? s.jsx("p", {
                      className: "fr-muted fr-small",
                      children: "بنسجّل… دوس «وقّف التسجيل» لما تخلص"
                    })
                  : bz
                    ? s.jsx("p", {
                        className: "fr-muted fr-small",
                        children: "بنحسب النتيجة…"
                      })
                    : null,
              E
                ? s.jsxs("p", {
                    className: E.score >= 75 ? "fr-fb ok" : "fr-fb bad",
                    children: [
                      x(E.score),
                      "٪ — اللي اتسمع: «",
                      E.heard,
                      "»",
                      E.missing.length
                        ? s.jsxs("span", {
                            className: "fr-fb-extra",
                            children: [
                              "كلمات محتاجة تدريب: ",
                              E.missing.join(" · ")
                            ]
                          })
                        : null
                    ]
                  })
                : null
            ]
          },
          k,
        );
      })
    ]
  });
}
function hm({ lesson: e }) {
  const n = e.blocks.filter((t) => t.kind === "pron");
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/tests",
            children: "› الاختبارات"
          }),
          s.jsx("p", { className: "fr-kicker", children: "تدريب النطق" }),
          s.jsx("h1", { className: "fr-h1", children: "قولها بصوت عالي" })
        ]
      }),
      s.jsx(rm, {}),
      n.map((t, r) =>
        s.jsxs(
          "section",
          {
            className: "fr-section",
            children: [
              s.jsx("h2", {
                className: "fr-h2",
                children: "تدريب النطق: قول الجملة"
              }),
              s.jsx(Kc, { items: t.items, onScore: () => {} })
            ]
          },
          r,
        ),
      )
    ]
  });
}
const vm = [
  {
    title: "1. المذكر والمؤنث",
    video: "/video/grammar/g1-1b8f263f.mp4",
    poster: "/img/grammar-1-80bf3499.jpg",
    line: "كل اسم في الفرنساوي يا مذكر يا مؤنث، والصفة بتمشي ورا الاسم. الأصل إن المؤنث بياخد e (petit → petite). فيه 4 حالات أساسية، وبعدهم استثناءات لازم تحفظها — كل واحدة لوحدها تحت.",
    items: [
      { head: "1) صفة منتهية بـe — ما بتتغيرش: facile → facile" },
      { head: "2) منتهية بـeux — بتبقى euse: heureux → heureuse، curieux → curieuse" },
      { head: "3) منتهية بـf — بتبقى ve: neuf → neuve" },
      { head: "4) منتهية بـer — بتبقى ère: léger → légère" },
      { head: "استثناءات شكلها بيتغيّر خالص: beau → belle، vieux → vieille، nouveau → nouvelle، blanc → blanche، long → longue، doux → douce، faux → fausse" },
      { head: "صفات بتضاعف الحرف الأخير: bon → bonne، gentil → gentille، gros → grosse، bas → basse" },
      { head: "وفي صفات قصيرة شائعة بتيجي قبل الاسم (شوف 13)" },
      { fr: "un étudiant", ar: "طالب (مذكر)" },
      { fr: "une étudiante", ar: "طالبة (مؤنث)" },
      { fr: "un livre", ar: "كتاب" },
      { fr: "une table", ar: "ترابيزة" },
      { fr: "petit → petite", ar: "صغير → صغيرة" },
      { head: "علامات النهاية: حاجات بتساعدك تخمّن جنس الاسم، مش قاعدة مضمونة" },
      { fr: "nation", ipa: "/na.sjɔ̃/", g: "مؤنث", ar: "أمة" },
      { fr: "beauté", ipa: "/bo.te/", g: "مؤنث", ar: "جمال" },
      { fr: "moment", ipa: "/mɔ.mɑ̃/", g: "مذكر", ar: "لحظة" },
      { fr: "voyage", ipa: "/vwa.jaʒ/", g: "مذكر", ar: "رحلة" }
    ]
  },
  {
    title: "2. أدوات التعريف والتنكير",
    video: "/video/grammar/g2-90c386c7.mp4",
    poster: "/img/grammar-2-3c4c59db.jpg",
    line: "le للمذكر، la للمؤنث، les للجمع. والتنكير un / une / des. الاختصار بيحصل مع à وde: à + le = au، à + les = aux، de + le = du، de + les = des، وقبل متحرك à l' وde l'.",
    items: [
      { fr: "le livre", ar: "الكتاب" },
      { fr: "la table", ar: "الترابيزة" },
      { fr: "les livres", ar: "الكتب" },
      { fr: "un café", ar: "قهوة (واحدة)" },
      { fr: "à + le = au — Je vais au marché.", ar: "أنا بروح السوق." },
      { fr: "à + les = aux — Je parle aux élèves.", ar: "بكلّم الطلبة — «parler à» يعني تخاطب حد؛ «مع» تبقى parler avec." },
      { fr: "à + l' = à l' — Je suis à l'hôtel.", ar: "أنا في الفندق." },
      { fr: "de + le = du — Je suis du Caire.", ar: "أنا من القاهرة." },
      { fr: "de + les = des — Je viens des États-Unis.", ar: "أنا من أمريكا." },
      { fr: "de + l' = de l' — près de l'école", ar: "قريب من المدرسة." }
    ]
  },
  {
    title: "3. الضمائر",
    video: "/video/grammar/g3-78a2fdac.mp4",
    poster: "/img/grammar-3-18f80472.jpg",
    line: "ست مجموعات للضمير: أنا، إنت، هو/هي، إحنا، إنتو/حضرتك، هم. كل مجموعة ليها تصريف فعل مختلف، وil/elle وils/elles بيتصرّفوا مع بعض في كل مجموعة.",
    items: [
      { fr: "je", ar: "أنا" },
      { fr: "tu", ar: "إنت (لصاحبك)" },
      { fr: "il / elle", ar: "هو / هي" },
      { fr: "nous", ar: "إحنا" },
      { fr: "vous", ar: "إنتو / حضرتك (رسمي)" },
      { fr: "ils / elles", ar: "هم (مذكر) / هم (مؤنث)" }
    ]
  },
  {
    title: "4. être و avoir (و il y a)",
    video: "/video/grammar/g4-0d1b1bd3.mp4",
    poster: "/img/grammar-4-ebf6a05b.jpg",
    line: "être = يكون، avoir = عنده. الجدولين كاملين، والسن بيتقال بـ avoir، و«فيه» بتتقال il y a.",
    items: [
      { fr: "je suis", ar: "أنا" },
      { fr: "tu es", ar: "إنت" },
      { fr: "il est / elle est", ar: "هو / هي" },
      { fr: "nous sommes", ar: "إحنا (في العدد)" },
      { fr: "vous êtes", ar: "إنتو / حضرتك" },
      { fr: "ils sont / elles sont", ar: "هم (مذكر) / هم (مؤنث)" },
      { fr: "j'ai", ar: "عندي" },
      { fr: "tu as", ar: "عندك" },
      { fr: "il a / elle a", ar: "عنده / عندها" },
      { fr: "nous avons", ar: "عندنا" },
      { fr: "vous avez", ar: "عندكو" },
      { fr: "ils ont / elles ont", ar: "عندهم" },
      { fr: "J'ai vingt ans.", ar: "عندي عشرين سنة." },
      { fr: "Il y a un livre.", ar: "فيه كتاب." }
    ]
  },
  {
    title: "5. النفي",
    video: "/video/grammar/g5-c3c4ece5.mp4",
    poster: "/img/grammar-5-1a95a3c3.jpg",
    line: "النفي بيتلف حوالين الفعل: ne قبل الفعل و pas بعده. في الكلام السريع الـ ne بتتاكل، وفي الكتابة لازم تيجي كاملة. وبعد النفي du / de la / des بتبقى de.",
    items: [
      { fr: "je ne suis pas égyptien", ar: "أنا مش مصري" },
      { fr: "je ne parle pas français", ar: "أنا مش بتكلم فرنساوي" },
      { fr: "je n'ai pas de temps", ar: "معنديش وقت" },
      { fr: "Je ne bois pas de lait.", ar: "مش بشرب لبن." }
    ]
  },
  {
    title: "6. السؤال",
    video: "/video/grammar/g6-87cb14cb.mp4",
    poster: "/img/grammar-6-934ebb07.jpg",
    line: "أسهل طريقة: est-ce que في الأول، والترتيب بيفضل زي الجملة العادية. أو ارفع صوتك في الآخر.",
    items: [
      { fr: "Est-ce que tu es égyptien ?", ar: "إنت مصري؟" },
      { fr: "Tu es égyptien ?", ar: "إنت مصري؟ (بالنبرة)" },
      { fr: "Est-ce que vous parlez français ?", ar: "حضرتك بتتكلم فرنساوي؟" },
      { fr: "Qu'est-ce que tu fais ?", ar: "بتعمل إيه؟" }
    ]
  },
  {
    title: "7. تكوين الجملة",
    video: "/video/grammar/g7-b44621c1.mp4",
    poster: "/img/grammar-7-6f9dbab9.jpg",
    line: "الترتيب: فاعل + فعل + الباقي. الصفة بعد الاسم في أغلب الحالات (والاستثناء في 13).",
    items: [
      { fr: "Je parle français.", ar: "أنا بتكلم فرنساوي." },
      { fr: "Elle est égyptienne.", ar: "هي مصرية." },
      { fr: "un café chaud", ar: "قهوة سخنة (الصفة بعد الاسم)" }
    ]
  },
  {
    title: "8. الجمع",
    video: "/video/grammar/g8-d241bf17.mp4",
    poster: "/img/grammar-8-1f35d081.jpg",
    line: "الجمع في الكتابة غالبًا بياخد s، وأداة التعريف بتبقى les والتنكير des. الصفة بتجمع مع الاسم.",
    items: [
      { fr: "une table → des tables", ar: "ترابيزة → ترابيزات" },
      { fr: "le livre → les livres", ar: "الكتاب → الكتب" },
      { fr: "petite → petites", ar: "صغيرة → صغيرين" },
      { fr: "noir → noirs", ar: "أسود → سود" }
    ]
  },
  {
    title: "9. الكمية (du / de la / de l' / des)",
    video: "/video/grammar/g9-23c138a8.mp4",
    poster: "/img/grammar-9-5c47ff3c.jpg",
    line: "لما تقول كمية غير محددة: du مع المذكر، de la مع المؤنث، de l' قبل متحرك، des مع الجمع.",
    items: [
      { fr: "du pain", ar: "عيش (شوية)" },
      { fr: "de la soupe", ar: "شوربة (شوية)" },
      { fr: "de l'eau", ar: "ماية" },
      { fr: "des frites", ar: "بطاطس مقلية (شوية)" },
      { fr: "Je voudrais du thé.", ar: "كنت عايز شاي." }
    ]
  },
  {
    title: "10. الملكية (mon / ma / mes)",
    video: "/video/grammar/g10-34d0b619.mp4",
    poster: "/img/grammar-10-27011a54.jpg",
    line: "mon مع المذكر، ma مع المؤنث، mes مع الجمع. وton / ta / tes وson / sa / ses بنفس القاعدة. بس فيه حالة واحدة بتغيّر ma / ta / sa: لو الاسم مؤنث ويبدأ بصوت صائت أو h صامتة، بنستخدم mon / ton / son عشان نتجنب التقاء صوتين صائتين: mon amie، mon école، ton idée، son histoire. والاسم بيفضل مؤنث عادي — mon amie يعني صاحبتي بنت.",
    items: [
      { fr: "mon père", ar: "أبويا" },
      { fr: "ma mère", ar: "أمي" },
      { fr: "mes frères", ar: "إخواتي (الولاد)" },
      { fr: "ton livre / ta table / tes livres", ar: "كتابك / ترابيزتك / كتبك" }
    ]
  },
  {
    title: "11. الأمر",
    video: "/video/grammar/g11-436033ad.mp4",
    poster: "/img/grammar-11-2e98acf8.jpg",
    line: "الأمر مع حضرتك (vous) بيبقى نفس شكل الفعل من غير ما تقول vous. ودي الصيغة اللي بتتقال في الإرشادات.",
    items: [
      { fr: "Tournez à droite.", ar: "لف يمين." },
      { fr: "Allez tout droit.", ar: "روح على طول." },
      { fr: "Prenez le bus.", ar: "خد الأتوبيس." }
    ]
  },
  {
    title: "12. الأرقام",
    video: "/video/grammar/g12-5d308e6e.mp4",
    poster: "/img/grammar-12-68deed27.jpg",
    line: "من 1 لـ 16 كلمات لازم تحفظها، وبعد كده بتتجمع بالشرطة: dix + sept = dix-sept. والسن بيتقال بفعل avoir.",
    items: [
      { fr: "un, deux, trois, quatre, cinq", ar: "1، 2، 3، 4، 5" },
      { fr: "six, sept, huit, neuf, dix", ar: "6، 7، 8، 9، 10" },
      { fr: "onze … seize", ar: "11 … 16 (كلمات كاملة)" },
      { fr: "dix-sept, dix-huit, dix-neuf, vingt", ar: "17، 18، 19، 20" },
      { fr: "J'ai quinze ans.", ar: "عندي 15 سنة." }
    ]
  },
  {
    title: "13. صفات بتيجي قبل الاسم",
    video: "/video/grammar/g13-f2f7bc86.mp4",
    poster: "/img/grammar-13-0a379297.jpg",
    line: "الأصل إن الصفة تيجي بعد الاسم (un café chaud، une voiture rouge). اللي بتيجي قبله مجموعة صغيرة من الصفات القصيرة الشائعة: الجمال (beau، joli)، السن (jeune، vieux، nouveau)، الحجم (grand، petit، gros)، الحكم (bon، mauvais)، والترتيب (premier، dernier، deuxième…). وشوية صفات معناها بيتغيّر حسب مكانها: un grand homme = راجل عظيم، لكن un homme grand = راجل طويل. فلما تشك، حطّها بعد الاسم.",
    items: [
      { fr: "une grande chambre", ar: "أوضة كبيرة" },
      { fr: "un petit café", ar: "قهوة صغيرة" },
      { fr: "une jolie fille", ar: "بنت جميلة" },
      { fr: "un vieux livre", ar: "كتاب قديم" },
      { fr: "مقارنة: un café chaud", ar: "قهوة سخنة (الصفة بعد الاسم)" }
    ]
  }
];;
const GSRC = {
  "1. المذكر والمؤنث": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/25840/banque-de-depannage-linguistique/la-grammaire/ladjectif/formation-de-ladjectif-au-feminin", "BDL — تأنيث الصفة"],
  "2. أدوات التعريف والتنكير": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/24332/la-grammaire/la-grammaire-actuelle/les-classes-de-mots-et-les-groupes/les-determinants", "BDL — المحدِّدات (le / la / les، un / une / des)"],
  "3. الضمائر": ["https://dictionnaire.lerobert.com/guide/pronoms-personnels", "Le Robert — الضمائر الشخصية"],
  "5. النفي": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/23905/la-syntaxe/la-negation-et-la-restriction/generalites-sur-la-negation", "BDL — النفي"],
  "6. السؤال": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/24267/la-grammaire/la-grammaire-actuelle/la-phrase/les-formes-de-phrases", "BDL — صيغ الجملة (السؤال)"],
  "7. تكوين الجملة": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/24263/la-grammaire/la-grammaire-actuelle/la-phrase/la-phrase-de-base", "BDL — الجملة الأساسية"],
  "8. الجمع": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/la-grammaire/le-nom/pluriel-des-noms", "BDL — جمع الأسماء"],
  "9. الكمية (du / de la / de l' / des)": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/fiche-gdt/fiche/26559622/determinant-partitif", "BDL / GDT — المحدِّد الكمّي (du، de la، des)"],
  "10. الملكية (mon / ma / mes)": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/24157/la-grammaire/les-determinants/determinants-possessifs/mon-ton-et-son-devant-des-mots-feminins", "BDL — mon / ton / son قبل الاسم المؤنث"],
  "11. الأمر": ["https://vitrinelinguistique.oqlf.gouv.qc.ca/24203/la-grammaire/le-verbe/conjugaison/formes-de-limperatif", "BDL — الأمر (impératif)"],
  "13. صفات بتيجي قبل الاسم": ["https://nos-langues.canada.ca/cles-de-la-redaction/adjectif-place-de-ladjectif-avec-un-nom", "Clés de la rédaction (كندا) — مكان الصفة"]
};
function ym() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, { className: "fr-back", to: "/", children: "› الرئيسية" }),
          s.jsx("p", { className: "fr-kicker", children: "القواعد" }),
          s.jsx("h1", {
            className: "fr-h1",
            children: "القواعد في صفحة واحدة فيها 13 قسم"
          }),
          s.jsx("p", {
            className: "fr-goal",
            children:
              "كل حاجة هنا بقاعدة واحدة ومثالين تسمعهم. مش درس، ده مرجع ترجعله وقت ما تحتاجه."
          })
        ]
      }),
      vm.map((e) =>
        s.jsxs(
          "section",
          {
            className: "fr-section",
            children: [
              s.jsx("h2", { className: "fr-h2", children: e.title }),
              s.jsx("p", { className: "fr-p", children: e.line }),
              e.video
                ? (window.PLEO_YT_G && window.PLEO_YT_G[e.title])
                  ? s.jsx("div", {
                      className: "fr-card fr-vidcard",
                      children: s.jsxs(s.Fragment, {
                        children: [
                          s.jsx("div", {
                            className: "fr-videowrap",
                            style: { position: "relative", width: "100%", paddingTop: "56.25%", borderRadius: "12px", overflow: "hidden", background: "#ffffff" },
                            children: s.jsx("iframe", {
                              src: "https://www.youtube-nocookie.com/embed/" + window.PLEO_YT_G[e.title] + "?rel=0&modestbranding=1&playsinline=1",
                              title: e.title,
                              loading: "lazy",
                              allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen",
                              allowFullScreen: !0,
                              style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }
                            })
                          }),
                          s.jsx("p", { className: "fr-muted fr-small", style: { margin: "6px 0 0" }, children: [
                            "الفيديو مش شغّال؟ ",
                            s.jsx("a", { href: e.video, target: "_blank", rel: "noopener", style: { textDecoration: "underline" }, children: "شغّله من ملف الدرس" })
                          ] })
                        ]
                      })
                    })
                  : s.jsx("div", {
                      className: "fr-card fr-vidcard",
                      children: s.jsx("video", {
                        className: "fr-video-el fr-video-fit",
                        controls: !0,
                        playsInline: !0,
                        preload: "metadata",
                        poster: e.poster,
                        src: e.video
                      })
                    })
                : null,
              GSRC[e.title]
                ? s.jsx("p", {
                    className: "fr-muted fr-small",
                    children: [
                      "المصدر: ",
                      s.jsx("a", {
                        href: GSRC[e.title][0],
                        target: "_blank",
                        rel: "noopener noreferrer",
                        children: GSRC[e.title][1]
                      })
                    ]
                  })
                : null,
              s.jsx("ul", {
                className: "fr-words",
                children: e.items.map((n) =>
                  n.head
                    ? s.jsx("li", { className: "fr-words-head", children: n.head }, n.head)
                    : s.jsxs(
                    "li",
                    {
                      className: "fr-word",
                      children: [
                        s.jsxs("div", {
                          className: "fr-word-main",
                          children: [
                            s.jsxs("div", {
                              className: "fr-word-row",
                              children: [
                                s.jsx("span", { className: "fr-fr", dir: "ltr", children: n.fr }),
                                n.g ? s.jsx("span", { className: "fr-chip fr-chip-g", children: n.g }) : null
                              ]
                            }),
                            n.ipa ? s.jsx("span", { className: "fr-ipa", dir: "ltr", children: n.ipa }) : null
                          ]
                        }),
                        s.jsx("span", {
                          className: "fr-word-ar",
                          children: n.ar
                        }),
                        s.jsx(Oe, { text: n.say || n.fr })
                      ]
                    },
                    n.fr,
                  ),
                )
              })
            ]
          },
          e.title,
        ),
      ),
      s.jsx("section", {
        className: "fr-section",
        children: s.jsx(M, {
          className: "fr-btn fr-btn-primary fr-btn-wide",
          to: "/lesson/1",
          children: "ارجع للدرس الأول"
        })
      })
    ]
  });
}
function _o({ lesson: e }) {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-lesson-head",
        children: [
          s.jsx(M, {
            className: "fr-back",
            to: "/course",
            children: "› الكورس"
          }),
          s.jsxs("p", {
            className: "fr-kicker",
            children: ["الجزء ", x(e.n), " من ", x(ge.total)]
          }),
          s.jsx("h1", { className: "fr-h1", children: e.title })
        ]
      }),
      s.jsxs("section", {
        className: "fr-card fr-lockcard",
        children: [
          s.jsxs("svg", {
            className: "fr-lock-big",
            viewBox: "0 0 24 24",
            width: "34",
            height: "34",
            "aria-hidden": "true",
            fill: "none",
            stroke: "currentColor",
            strokeWidth: "1.6",
            strokeLinecap: "round",
            children: [
              s.jsx("rect", {
                x: "5",
                y: "10.5",
                width: "14",
                height: "9.5",
                rx: "2.5"
              }),
              s.jsx("path", { d: "M8.5 10.5V8a3.5 3.5 0 0 1 7 0v2.5" })
            ]
          }),
          s.jsx("strong", { children: "الجزء ده قيد التطوير" }),
          s.jsx("p", {
            className: "fr-p",
            children:
              "المستوى الكامل " + PLEO_PRICE() + " جنيه، وأول درس مجاني، وده اللي تقدر تحكم بيه على الشكل. المستويات اللي بعد كده قيد التطوير لحد ما محتواها يجهز."
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children:
              "مقفول — المستوى ده لسه بيتكتب، ومفيش دفع بيتاخد عليه هنا."
          }),
          s.jsx(M, {
            className: "fr-btn fr-btn-primary fr-btn-wide",
            to: "/lesson/1",
            children: "ارجع للجزء الأول"
          })
        ]
      })
    ]
  });
}
const xl = {
  "/": {
    title: "Parléo · منصة تعلم الفرنساوي للمصريين — مستوى A1",
    desc: "منصة Parléo لتعلم الفرنساوي بالعربي المصري: دروس قصيرة، تدريبات، مراجعة متباعدة، قراءة متدرجة، وتدريب نطق."
  },
  "/course": {
    title: "كورس الفرنساوي A1 كامل — Parléo",
    desc: "كورس فرنساوي من الصفر بالعربي المصري: مستوى A1 في 19 وحدة، أول درس مجاني."
  },
  "/videos": {
    title: "فيديوهات المنهج — Parléo",
    desc: "سلسلة الفيديوهات بالترتيب: ليه تتعلم الفرنساوي وفرص الشغل، الكلمات، القواعد، وإزاي تسمع أفلام وأحسن قنوات."
  },
  "/video/why-french": {
    title: "ليه تتعلم الفرنساوي؟ — Parléo",
    desc: "فيديو 17:18 عن أرقام سوق الفرنساوي في مصر والهجرة والترجمة، بمصادر لكل رقم."
  },
  "/video/jobs-language": {
    title: "إزاي فرصة الشغل بتيجي لما تتعلم لغة؟ — Parléo",
    desc: "فيديو 15:00 عن مسارات الشغل اللي بتتفتح باللغة: خدمة العملاء، الترجمة، التدريس، الشغل الحر، والسفر."
  },
  "/tests": {
    title: "اختبارات الوحدات — Parléo",
    desc: "اختبار على كل وحدة: من 8 لـ 11 سؤال، ومراجعة مختارة من اللي قبلها، بتصحيح ونتيجة ومراجعة."
  },
  "/about": {
    title: "عن المنصة — Parléo",
    desc: "مين بيعمل Parléo، مين بيراجع المحتوى، وإزاي بيتكتب ويتنشر."
  },
  "/subscribe": {
    title: "الاشتراك — Parléo",
    desc: "خطوات الاشتراك في مستوى A1: السعر، إيه اللي داخل فيه، التحويل على إنستا باي، والتفعيل اليدوي."
  },
  "/refund": {
    title: "سياسة الاسترداد — Parléo",
    desc: "استرداد كامل خلال 14 يوم من أول دفعة، من غير أسئلة."
  },
  "/changelog": {
    title: "سجل التحديثات — Parléo",
    desc: "كل تصحيح محتوى أو إضافة، بتاريخها."
  },
  "/speak": {
    title: "سجّل صوتك واسمعه — Parléo",
    desc: "تدريب نطق: تسمع، تسجّل، وتسمع نفسك. مفيش تقييم آلي — التسجيل على جهازك ومش بيتبعت."
  },
  "/sounds": {
    title: "تدريب الأصوات: u/ou والحروف الأنفية — Parléo",
    desc: "أزواج صوتية بتوجع المصري في الفرنساوي، وتصحيح على الصوت الغلط نفسه."
  },
  "/grammar": {
    title: "القواعد الأساسية في 13 قسم — Parléo",
    desc: "مرجع قواعد قصير، كل قاعدة بمثال تسمعه."
  },
  "/reading": {
    title: "مكتبة القراءة المتدرجة — Parléo",
    desc: "10 نصوص قصيرة لمستوى A1 بترجمة مصرية وكلمات جديدة بتدخل المراجعة."
  },
  "/review": {
    title: "مراجعة النهاردة — Parléo",
    desc: "المراجعة المتباعدة: كل عنصر بيرجع بعد يوم، 3، 7، 16، 35 يوم."
  },
  "/mixed": {
    title: "مراجعة مخلوطة — Parléo",
    desc: "10 أسئلة عشوائية من الدروس اللي فاتت."
  },
  "/mistakes": {
    title: "دفتر الغلطات — Parléo",
    desc: "كل حاجة نسيتها بتتسجّل وبترجع لك بكرة."
  },
  "/placement": {
    title: "اختبار تحديد المستوى (الوحدات 1–3) — Parléo",
    desc: "18 سؤال على أساسيات الوحدات 1–3، بتقولك تبدأ منين في أول A1 — مش مستوى A1 كله."
  },
  "/skills": {
    title: "مهاراتي: قياس المستوى في 5 مهارات — Parléo",
    desc: "تقييم للمفردات والقواعد والاستماع والقراءة والكتابة، كل مهارة لوحدها، مع تقرير وخطوة تالية."
  },
  "/progress": {
    title: "تقدّمي — Parléo",
    desc: "الدروس اللي خلّصتها، الدقة، تغطية المفردات، وسلسلة الأيام."
  }
};
function gm(e) {
  if (xl[e]) return xl[e];
  const vv = e.match(/^\/videos\/(\d+)/);
  if (vv) {
    const pp = SERIES.filter((q) => q.n === Number(vv[1]))[0];
    if (pp)
      return {
        title: "الجزء " + x(vv[1]) + ": " + pp.title + " — Parléo",
        desc: pp.desc
      };
  }
  const n = e.match(/^\/lesson\/(\d+)/);
  if (n)
    return {
      title: `الدرس ${x(n[1])} — Parléo`,
      desc: "درس من مستوى A1 في منصة Parléo."
    };
  const t = e.match(/^\/video\/(\d+)/);
  if (t)
    return {
      title: `فيديو الجزء ${x(t[1])} — Parléo`,
      desc: "فيديو شرح الجزء مع أسئلة بين الأجزاء."
    };
  const r = e.match(/^\/reading\/([\w-]+)/);
  if (r) {
    const l = qs.find((i) => i.id === r[1]);
    if (l)
      return {
        title: `${l.reading.title} — نص قراءة A1 — Parléo`,
        desc: `نص قراءة قصير لمستوى A1 بعنوان «${l.reading.title}» مع ترجمة مصرية وأسئلة فهم.`
      };
  }
  return xl["/"];
}

/* ================= الصلاحيات — مكان واحد للتغيير ================= */
var PLEO_ACCESS = {
  // صفحات مفتوحة لأي حد حتى من غير اشتراك (تعريف بالمنصة بس، مش محتوى تعليمي)
  freePaths: ["/", "/start", "/course", "/subscribe", "/videos", "/reading/journee", "/about", "/privacy", "/terms", "/refund", "/changelog", "/login", "/account", "/progress"],
  // أرقام الدروس المفتوحة في المجاني
  freeLessons: [1],
  // مراحل الدرس المفتوح: null = الدرس كله بكل مراحله
  freeStages: null,
  // هل الامتحانات (اختبارات الوحدات والدروس وتحديد المستوى) مفتوحة للمجاني؟
  freeExams: false,
  price: "1500",
  instapay: "01117152563",
  join: "https://wa.me/201117152563?text=%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B4%D8%AA%D8%B1%D9%83+%D9%81%D9%8A+%D8%A8%D8%A7%D8%B1%D9%84%D9%8A%D9%88+%E2%80%94+%D9%85%D8%B3%D8%AA%D9%88%D9%89+A1",
  whatsapp: "https://wa.me/201117152563?text=%D8%AD%D9%88%D9%91%D9%84%D8%AA+%D9%A1%D9%A5%D9%A0%D9%A0+%D8%B9%D9%84%D9%89+%D8%A5%D9%86%D8%B3%D8%AA%D8%A7+%D8%A8%D8%A7%D9%8A+%E2%80%94+%D8%AF%D9%8A+%D8%B5%D9%88%D8%B1%D8%A9+%D8%A7%D9%84%D8%AA%D8%AD%D9%88%D9%8A%D9%84"
};
function pleoFreeAllows(path) {
  var A = PLEO_ACCESS;
  var p = String(path || "/");
  var cut = p.indexOf("?");
  if (cut >= 0) p = p.slice(0, cut);
  p = p.replace(/\/+$/, "") || "/";
  if (p.indexOf("/test") === 0 || p.indexOf("/placement") === 0 || p.indexOf("/mixed") === 0) return A.freeExams === true;
  for (var i = 0; i < A.freePaths.length; i++) {
    var u = A.freePaths[i];
    if (u === "/") { if (p === "/") return true; continue; }
    if (p === u || p.indexOf(u + "/") === 0) return true;
  }
  var m = p.match(/^\/lesson\/(\d+)(?:\/([a-z]+))?$/);
  if (m) {
    var n = Number(m[1]);
    if (A.freeLessons.indexOf(n) < 0) return false;
    if (!A.freeStages) return true;
    var st = m[2] && m[2] !== "intro" ? m[2] : "intro";
    return A.freeStages.indexOf(st) >= 0;
  }
  return false;
}
function PleoLocked({ path }) {
  var A = PLEO_ACCESS;
  return s.jsx("section", {
    className: "fr-section",
    children: s.jsxs("div", {
      className: "fr-card",
      children: [
        s.jsx("strong", { children: "المحتوى ده للمشتركين" }),
        s.jsxs("p", { className: "fr-muted fr-small", children: [
          "المستوى الكامل ",
          A.price,
          " جنيه. المفتوح لأي حد من غير دفع: الدرس الأول «إزاي الفرنساوي بيتنطق» وأول نص في المكتبة («يومي»)."
        ] }),
        s.jsxs("p", { className: "fr-muted fr-small", children: [
          "للاشتراك: حوّل على إنستا باي ",
          A.instapay,
          " وابعت صورة التحويل على واتساب، وهنفعّلك المستوى كله."
        ] }),
        s.jsx("p", { className: "fr-muted fr-small", children: "الوصول للمستوى كامل بيتفتح على إيميلك بعد التفعيل اليدوي، وبيفضل مفتوح من غير تاريخ انتهاء. دفعة واحدة، مفيش تجديد." }),
        s.jsx(PleoOfferNote, {}),
        s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", to: "/subscribe", children: "اشترك — شوف الخطوات" }),
        s.jsx("a", { className: "fr-btn fr-btn-wide", style: { marginTop: "8px" }, href: A.join, target: "_blank", rel: "noopener noreferrer", children: "كلّمنا على واتساب" }),
        s.jsx(M, { className: "fr-btn fr-btn-wide", style: { marginTop: "8px" }, to: "/lesson/1", children: "ابدأ بالدرس المفتوح" })
      ]
    })
  });
}
function pleoGate(path, plan, render) {
  if (plan === null || plan === undefined) return null;
  if (plan === "full") return render();
  if (pleoFreeAllows(path)) return render();
  return s.jsx(PleoLocked, { path: path });
}
/* ================================================================ */

function xm() {
  const e = qp();
  R.useEffect(() => {
    const v = gm(e);
    document.title = v.title;
    const h = document.querySelector('meta[name="description"]');
    h && h.setAttribute("content", v.desc);
  }, [e]);
  const [n, t, r] = _p("fr-a1-progress.v1", hl),
    l = R.useRef(0);
  R.useEffect(() => {
    const v = setInterval(() => {
      if (document.hidden || ((l.current += 15), l.current < 60)) return;
      const h = l.current;
      l.current = 0;
      const f = an(),
        y = { ...(n.time || {}) };
      ((y[f] = (y[f] || 0) + h),
        t({
          ...n,
          time: y,
          days: Array.from(new Set([...(n.days || []), f]))
        }));
    }, 15e3);
    return () => clearInterval(v);
  }, [n, t]);
  const i = n || hl,
    a = (v, h) => {
      if (!r.ready) return;
      const f = Z.find((N) => N.n === v),
        y = f ? Op(f) : [],
        w = { ...(i.srs || {}) };
      (y.forEach((N) => {
        w[N.id] || (w[N.id] = N);
      }),
        t({
          ...i,
          done: i.done.includes(v) ? i.done : [...i.done, v],
          scores: { ...i.scores, [String(v)]: h },
          last: v,
          srs: w,
          mistakes: i.mistakes || {},
          days: Array.from(new Set([...(i.days || []), an()]))
        }));
    },
    o = (v, h) => {
      if (!r.ready) return;
      const mm = { ...(i.mistakes || {}) },
        ss = { ...(i.srs || {}) },
        fc = [];
      (h && h.missed ? h.missed : []).forEach(function (x2) {
        if (!x2 || !x2.q) return;
        const pv = mm[x2.q];
        mm[x2.q] = { q: x2.q, a: x2.correct, n: (pv ? pv.n : 0) + 1 };
        (x2.sk || []).forEach(function (k) {
          Object.keys(ss).forEach(function (id) {
            if (id.slice(-(k.length + 1)) !== ":" + k) return;
            const it = ss[id];
            ss[id] = { ...it, b: Math.max(0, (it.b || 0) - 1), w: (it.w || 0) + 1, due: nn(an(), 1) };
            if (fc.indexOf(id) < 0 && fc.length < 5) fc.push(id);
          });
        });
      });
      t({ ...i, scores: { ...i.scores, [`t${v}`]: h }, mistakes: mm, srs: ss, focus: fc });
    },
    u = (v, h) => {
      if (!r.ready) return;
      const f = i.hw || [],
        y = h ? Array.from(new Set([...f, v])) : f.filter((w) => w !== v);
      t({ ...i, hw: y });
    },
    c = () => {
      r.ready && t(hl);
    };
  var planSt = R.useState(null),
    planV = planSt[0],
    setPlanV = planSt[1];
  R.useEffect(function () {
    var sp = window.__pleoSess;
    if (!sp || !sp.then) { setPlanV("free"); return; }
    sp.then(function (d) { var pv = d && d.plan === "full" ? "full" : "free"; window.__pleoPlan = pv; setPlanV(pv); }).catch(function () { window.__pleoPlan = "free"; setPlanV("free"); });
  }, []);
  return s.jsx(Vc.Provider, {
    value: e,
    children: s.jsx(Up, {
      progress: i,
      pending: !r.ready || planV === null,
      children: s.jsx(em, {
        children:
          pleoGate(e, planV, () => (
          e === "/videos"
            ? s.jsx(SeriesIndexV2, { progress: i })
            : e.startsWith("/videos/")
              ? s.jsx(SeriesEpisode, { n: Number(e.slice(8)) || 1 })
              : e === "/video/why-french"
              ? s.jsx(Eo, { video: cr[0] })
              : e === "/video/jobs-language"
                ? s.jsx(Eo, { video: cr[1] })
                : e === "/video/1"
                  ? s.jsx(vl, { lesson: Z[0] })
                  : e === "/video/2"
                    ? s.jsx(vl, { lesson: Z[1] })
                    : e === "/video/3"
                      ? s.jsx(vl, { lesson: Z[2] })
                      : e === "/video/4"
                        ? s.jsx(vl, { lesson: Z[3] })
                        : e === "/video/5"
                          ? s.jsx(vl, { lesson: Z[4] })
                          : e === "/video/6"
                            ? s.jsx(vl, { lesson: Z[5] })
                            : e === "/video/7"
                              ? s.jsx(vl, { lesson: Z[6] })
                              : e === "/video/8"
                                ? s.jsx(vl, { lesson: Z[7] })
                                : e === "/video/9"
                                  ? s.jsx(vl, { lesson: Z[8] })
                                : e === "/video/10"
                                  ? s.jsx(vl, { lesson: Z[9] })
                                : e === "/video/11"
                                  ? s.jsx(vl, { lesson: Z[10] })
                                : e === "/video/12"
                                  ? s.jsx(vl, { lesson: Z[11] })
                                : e === "/video/13"
                                  ? s.jsx(vl, { lesson: Z[12] })
                                : e === "/video/14"
                                  ? s.jsx(vl, { lesson: Z[13] })
                                : e === "/video/15"
                                  ? s.jsx(vl, { lesson: Z[14] })
                                : e === "/video/16"
                                  ? s.jsx(vl, { lesson: Z[15] })
                                : e === "/video/17"
                                  ? s.jsx(vl, { lesson: Z[16] })
                                : e === "/video/18"
                                  ? s.jsx(vl, { lesson: Z[17] })
                                : e === "/video/19"
                                  ? s.jsx(vl, { lesson: Z[18] })
                      : e === "/results"
                        ? s.jsx(PleoResults, {})
                        : e === "/login"
                        ? s.jsx(PleoLogin, {})
                        : e.indexOf("/tests/lesson/") === 0
                        ? s.jsx(yl, {
                            n: Number(e.split("/").pop()),
                            onDone: o,
                            lessonTest: !0
                          })
                        : e === "/tests"
                        ? s.jsx(tm, { progress: i })
                        : e === "/test/1"
                          ? s.jsx(yl, { n: 1, onDone: o })
                          : e === "/test/2"
                            ? s.jsx(yl, { n: 2, onDone: o })
                            : e === "/test/3"
                              ? s.jsx(yl, { n: 3, onDone: o })
                              : e === "/test/4"
                                ? s.jsx(yl, { n: 4, onDone: o })
                                : e === "/test/5"
                                  ? s.jsx(yl, { n: 5, onDone: o })
                                  : e === "/test/6"
                                    ? s.jsx(yl, { n: 6, onDone: o })
                                    : e === "/test/7"
                                      ? s.jsx(yl, { n: 7, onDone: o })
                                      : e === "/test/8"
                                        ? s.jsx(yl, { n: 8, onDone: o })
                                        : e === "/test/9"
                                          ? s.jsx(yl, { n: 9, onDone: o })
                                          : e === "/test/10"
                                            ? s.jsx(yl, { n: 10, onDone: o })
                                            : e === "/test/11"
                                              ? s.jsx(yl, { n: 11, onDone: o })
                                              : e === "/test/12"
                                                ? s.jsx(yl, { n: 12, onDone: o })
                                                : e === "/test/13"
                                                  ? s.jsx(yl, { n: 13, onDone: o })
                                                  : e === "/test/14"
                                                    ? s.jsx(yl, { n: 14, onDone: o })
                                                  : e === "/test/15"
                                                    ? s.jsx(yl, { n: 15, onDone: o })
                                                  : e === "/test/16"
                                                    ? s.jsx(yl, { n: 16, onDone: o })
                                                  : e === "/test/17"
                                                    ? s.jsx(yl, { n: 17, onDone: o })
                                                  : e === "/test/18"
                                                    ? s.jsx(yl, { n: 18, onDone: o })
                                                  : e === "/test/19"
                                                    ? s.jsx(yl, { n: 19, onDone: o })
                              : e === "/review"
                                ? s.jsx(sm, { progress: i, save: t })
                                : e === "/mixed"
                                  ? s.jsx(pm, {})
                                  : e === "/mistakes"
                                    ? s.jsx(fm, { progress: i })
                                    : e === "/sounds"
                                      ? s.jsx(dm, {})
                                      : e === "/skills"
                                        ? s.jsx(PleoSkills, {})
                                        : e === "/placement"
                                        ? s.jsx(cm, {})
                                        
: e === "/reading"
                                            ? s.jsx(im, {})
                                            : e.startsWith("/reading/")
                                              ? s.jsx(am, {
                                                  id: e.replace(
                                                    "/reading/",
                                                    "",
                                                  ),
                                                  progress: i,
                                                  save: t
                                                })
                                              : e === "/speak"
                                                ? s.jsx(PleoSpeakIndex, { lessons: Z })
                                                : e === "/pron/1"
                                                  ? s.jsx(hm, { lesson: Z[0] })
                                                  : e === "/course"
                                                    ? s.jsx(Wp, { progress: i })
                                                    : e === "/subscribe"
                                                    ? s.jsx(PleoSubscribe, {})
                                                    : /^\/lesson\/([1-9]|1[0-9])(?:\/(intro|words|pronunciation|reading|practice|homework|complete))?$/.test(e)
                                                        ? (function () {
                                                            var lm = e.match(/^\/lesson\/([1-9]|1[0-9])(?:\/([a-z]+))?$/),
                                                              ln = Number(lm[1]),
                                                              sg = lm[2] && lm[2] !== "intro" ? lm[2] : undefined,
                                                              lz = Z[ln - 1];
                                                            if (!lz) return s.jsx(PleoNotFound, {});
                                                            return s.jsx(Gp, {
                                                              lesson: lz,
                                                              stage: sg,
                                                              onFinish: a,
                                                              hwSaved: (i.hw || []).includes(ln),
                                                              onHw: (v) => u(ln, v),
                                                              progress: i,
                                                              save: t
                                                            });
                                                          })()
                                                          : e === "/grammar"
                                                            ? s.jsx(ym, {})
                                                            : e === "/about"
                                                              ? s.jsx(PleoAbout, {})
                                                            : e === "/refund"
                                                              ? s.jsx(PleoRefund, {})
                                                            : e === "/changelog"
                                                              ? s.jsx(PleoChangelog, {})
                                                            : e === "/privacy"
                                                              ? s.jsx(PleoPrivacy, {})
                                                            : e === "/terms"
                                                              ? s.jsx(PleoTerms, {})
                                                            : e === "/progress"
                                                              ? s.jsx(Qp, {
                                                                  progress: i,
                                                                  reset: c
                                                                })
                                                              : e === "/start"
                                                                ? s.jsx(HomeV2, { progress: i })
                                                                : e === "/"
                                                                  ? s.jsx(PleoLanding, {})
                                                                  : s.jsx(PleoNotFound, {})))
      })
    })
  });
}
var Lo;
(Lo = document.getElementById("seo")) == null || Lo.remove();
window.location.hash.startsWith("#/") &&
  window.history.replaceState(null, "", window.location.hash.replace(/^#/, ""));
/* ============================================================
   Parléo — home page + videos series (added 2026-12-15)
   Runs inside the app bundle. Uses the bundle's module-scope
   bindings: R (React), s (jsx runtime), M (link), Z (lessons),
   cr (standalone videos), x (Arabic digits), an (today key),
   Wn (is-paid), ge (course meta).
   ============================================================ */

const SERIES_KEY = "fr-a1-videos.v1";

const SERIES = [
  {
    n: 1,
    title: "ليه تتعلم الفرنساوي + فرص الشغل",
    len: "32:18",
    short: "ليه أتعلم فرنساوي أصلاً، وإيه الشغل اللي بيتفتح باللغة.",
    desc:
      "الجزء الأول بيجاوب على أول سؤال: ليه أصلاً أتعلم فرنساوي، وإيه الشركات والشغل اللي بيتفتح باللغة. فيديوهين ورا بعض.",
    state: "live",
    videos: [
      {
        slug: "why-french",
        title: "ليه تتعلم الفرنساوي؟",
        len: cr[0].len,
        src: cr[0].src,
        poster: cr[0].poster,
        note: "أرقام سوق الفرنساوي في مصر، والهجرة، والترجمة."
      },
      {
        slug: "jobs-language",
        title: "إزاي فرصة الشغل بتيجي لما تتعلم لغة؟",
        len: cr[1].len,
        src: cr[1].src,
        poster: cr[1].poster,
        note: "خدمة العملاء، الترجمة، التدريس، الشغل الحر، والسفر."
      }
    ]
  },
  {
    n: 2,
    title: "الكلمات",
    len: "1:16",
    short: "كلمات البيت والشغل والسوق والأكل بمعناها وبصوتها.",
    desc:
      "الجزء التاني: الكلمات اللي بتستعملها كل يوم — البيت، الشغل، السوق، والأكل — كل كلمة بمعناها بالعربي وبصوتها الصح.",
    state: "live",
    videos: [
      { slug: "ep2", title: "الحلقة 2: الكلمات", len: "1:16", src: "/video/vda3f4239ec8b13235861-c457fbce.mp4", poster: "/img/p-ep2-e085ef7c.jpg", note: "كلمات البيت والعيلة، والشغل والسوق، والأكل والمطعم." }
    ]
  },
  {
    n: 3,
    title: "القواعد",
    len: "1:45",
    short: "الضمائر والأفعال والسؤال والنفي، من غير حفظ.",
    desc:
      "الجزء التالت: القواعد اللي بتخليك تركّب جملة صح من غير حفظ، وبأقل كلام ممكن.",
    state: "live",
    videos: [
      { slug: "ep3", title: "الحلقة 3: القواعد", len: "1:45", src: "/video/vf36b7b61ca980f9ba76d-eded2fd3.mp4", poster: "/img/p-ep3-a433c787.jpg", note: "الضمائر والفعل être و avoir، والسؤال والنفي." }
    ]
  },
  {
    n: 4,
    title: "إزاي تسمع أفلام وأحسن قنوات",
    len: "1:35",
    short: "إزاي تسمع فيلم وتفهم، وأحسن قنوات يوتيوب.",
    desc:
      "الجزء الرابع: إزاي تسمع فيلم فرنساوي وتفهم منه، وأحسن قنوات يوتيوب تتعلم منها.",
    state: "live",
    videos: [
      { slug: "ep4", title: "الحلقة 4: إزاي تسمع أفلام", len: "1:35", src: "/video/v230cd1855021fc10cd50-6bddd920.mp4", poster: "/img/p-ep4-b43b685d.jpg", note: "إزاي تسمع فيلم من غير ترجمة، وأحسن قنوات يوتيوب، وتمرين سماع يومي." }
    ]
  }
];

function seriesRead() {
  try {
    const raw = localStorage.getItem(SERIES_KEY);
    const o = raw ? JSON.parse(raw) : {};
    return o && typeof o === "object" ? o : {};
  } catch (e) {
    return {};
  }
}

function seriesWrite(o) {
  try {
    localStorage.setItem(SERIES_KEY, JSON.stringify(o));
  } catch (e) {}
}

function useSeriesWatched() {
  const [w, setW] = R.useState(seriesRead);
  const mark = (n, on) => {
    const next = Object.assign({}, w);
    if (on) next[String(n)] = an();
    else delete next[String(n)];
    setW(next);
    seriesWrite(next);
  };
  return [w, mark];
}

function SeriesRow({ part: p, watched: watched }) {
  const live = p.state === "live";
  const title = "الحلقة " + x(p.n) + ": " + p.title;
  const body = R.createElement(
    "span",
    { className: "fr-part-body" },
    R.createElement("span", { className: "fr-part-title" }, title),
    R.createElement(
      "span",
      { className: "fr-part-meta" },
      p.len ? R.createElement("span", { className: "fr-part-len" }, "المدة " + p.len) : null,
      R.createElement("span", { className: "fr-muted fr-small" }, p.short || p.desc),
    ),
  );
  if (!live) {
    return R.createElement(
      "li",
      null,
      R.createElement(
        "div",
        { className: "fr-part is-paid" },
        R.createElement("span", { className: "fr-part-n" }, x(p.n)),
        body,
        R.createElement("span", { className: "fr-badge fr-badge-soon" }, "لسه بيتعمل"),
      ),
    );
  }
  return R.createElement(
    "li",
    null,
    R.createElement(
      M,
      { className: "fr-part", to: "/videos/" + p.n },
      R.createElement("span", { className: "fr-part-n" }, x(p.n)),
      body,
      watched
        ? R.createElement("span", { className: "fr-watch-done", title: "اتشاف" }, "✓")
        : R.createElement("span", { className: "fr-part-go", "aria-hidden": "true" }, "‹"),
    ),
  );
}

function SeriesIndex({ progress: e }) {
  const [w] = useSeriesWatched();
  const liveParts = SERIES.filter((p) => p.state === "live");
  const watchedCount = liveParts.filter((p) => w[String(p.n)]).length;
  const status =
    watchedCount > 0
      ? "شوفت " + x(watchedCount) + " من " + x(SERIES.length)
      : "لسه ما شفتش ولا حلقة";
  return R.createElement(
    R.Fragment,
    null,
    R.createElement(
      "header",
      { className: "fr-hero" },
      R.createElement("p", { className: "fr-kicker" }, "سلسلة الفيديوهات"),
      R.createElement("h1", { className: "fr-h1" }, "فيديوهات المنهج"),
      R.createElement(
        "p",
        { className: "fr-sub" },
        "أربع أجزاء بالترتيب. كل جزء بيبني على اللي قبله، ومفيش فيديو بيتكرر أو بيتوهك.",
      ),
      R.createElement(
        "div",
        { className: "fr-hero-actions" },
        R.createElement(
          M,
          { className: "fr-btn fr-btn-primary", to: "/videos/1" },
          "ابدأ بالحلقة 1",
        ),
        R.createElement(M, { className: "fr-btn", to: "/course" }, "الكورس"),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement(
        "div",
        { className: "fr-between" },
        R.createElement("h2", { className: "fr-h2" }, "الحلقات"),
        R.createElement("span", { className: "fr-muted fr-small" }, status),
      ),
      R.createElement(
        "ol",
        { className: "fr-parts" },
        SERIES.map((p) =>
          R.createElement(SeriesRow, {
            key: p.n,
            part: p,
            watched: !!w[String(p.n)]
          }),
        ),
      ),
    ),
  );
}

function SeriesEpisode({ n }) {
  const part = SERIES.filter((p) => p.n === n)[0] || SERIES[0];
  const [w, mark] = useSeriesWatched();
  const watched = !!w[String(part.n)];
  const prev = SERIES.filter((p) => p.n === part.n - 1)[0];
  const next = SERIES.filter((p) => p.n === part.n + 1)[0];
  const live = part.state === "live";
  const nav = R.createElement(
    "nav",
    { className: "fr-epnav" },
    prev
      ? R.createElement(
          M,
          { className: "fr-btn fr-btn-small", to: "/videos/" + prev.n },
          "› السابق: الجزء " + x(prev.n),
        )
      : R.createElement(
          "span",
          { className: "fr-btn fr-btn-small is-off" },
          "› السابق",
        ),
    R.createElement(
      M,
      { className: "fr-btn fr-btn-small", to: "/videos" },
      "كل الأجزاء",
    ),
    next
      ? R.createElement(
          M,
          { className: "fr-btn fr-btn-small", to: "/videos/" + next.n },
          "التالي: الجزء " + x(next.n) + " ‹",
        )
      : R.createElement(
          "span",
          { className: "fr-btn fr-btn-small is-off" },
          "التالي ‹",
        ),
  );
  return R.createElement(
    R.Fragment,
    null,
    R.createElement(
      "header",
      { className: "fr-lesson-head" },
      R.createElement(M, { className: "fr-back", to: "/videos" }, "› كل الفيديوهات"),
      R.createElement(
        "p",
        { className: "fr-kicker" },
        "الجزء " + x(part.n) + " من " + x(SERIES.length),
      ),
      R.createElement("h1", { className: "fr-h1" }, part.title),
      R.createElement("p", { className: "fr-sub" }, part.desc),
      watched
        ? R.createElement(
            "span",
            { className: "fr-badge", style: { marginTop: "12px", alignSelf: "flex-start" } },
            "✓ اتشاف",
          )
        : null,
    ),
    live
      ? R.createElement(
          "section",
          { className: "fr-section" },
          R.createElement(
            "ul",
            { className: "fr-vlist" },
            part.videos.map((v) =>
              R.createElement(
                "li",
                { key: v.slug, className: "fr-vitem" },
                R.createElement(
                  "div",
                  { className: "fr-vhead" },
                  R.createElement("span", { className: "fr-vtitle" }, v.title),
                  R.createElement("span", { className: "fr-chip" }, v.len),
                ),
                R.createElement(
                  "p",
                  { className: "fr-muted fr-small", style: { margin: 0 } },
                  v.note,
                ),
                window.__pleoPlan === "full" || (part.n === 1 && v.slug === "why-french")
                  ? R.createElement("video", {
                      className: "fr-vplayer",
                      controls: true,
                      playsInline: true,
                      preload: "metadata",
                      poster: v.poster,
                      src: v.src,
                      onEnded: () => mark(part.n, true)
                    })
                  : R.createElement(
                      "div",
                      { className: "fr-card", style: { padding: "16px", textAlign: "center" } },
                      R.createElement("strong", { style: { display: "block", marginBottom: "6px" } }, "الفيديو ده للمشتركين"),
                      R.createElement(
                        "p",
                        { className: "fr-muted fr-small", style: { margin: "0 0 10px" } },
                        "المستوى الكامل " + PLEO_PRICE() + " جنيه. للاشتراك: حوّل على إنستا باي 01117152563 وابعت صورة التحويل على واتساب.",
                      ),
                      R.createElement(
                        "a",
                        {
                          className: "fr-btn fr-btn-primary fr-btn-wide",
                          href: PLEO_ACCESS.whatsapp,
                          target: "_blank",
                          rel: "noopener noreferrer",
                        },
                        "اشترك على واتساب",
                      ),
                    ),
              ),
            ),
          ),
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement(
              "button",
              {
                className: "fr-btn fr-btn-small",
                onClick: () => mark(part.n, !watched)
              },
              watched ? "شيل علامة «اتشاف»" : "علّم إنك شوفت الجزء",
            ),
            R.createElement(
              M,
              { className: "fr-btn fr-btn-small", to: "/tests" },
              "اختبر نفسك",
            ),
          ),
        )
      : R.createElement(
          "section",
          { className: "fr-card fr-lockcard" },
          R.createElement("span", { className: "fr-chip" }, "لسه بيتعمل"),
          R.createElement("h2", { className: "fr-h2" }, "الجزء ده لسه بيتعمل"),
          R.createElement(
            "p",
            { className: "fr-muted fr-small", style: { margin: 0 } },
            "هيتنزل هنا أول ما يخلص، وهتلاقي إشعار في نفس المكان.",
          ),
          R.createElement(
            "ul",
            { className: "fr-goals" },
            (part.points || []).map((t, i) => R.createElement("li", { key: i }, t)),
          ),
        ),
    nav,
  );
}

function NewHome({ progress: e }) {
  const today = an();
  const due = Object.values(e.srs || {}).filter((h) => h.due <= today).length;
  const avail = Z.filter((l) => !Wn(l.n));
  const nextLesson = avail.filter((l) => !e.done.includes(l.n))[0];
  const doneCount = e.done.length;
  const steps = [
    { n: 1, t: "الحروف والأصوات", d: "26 حرف، وكل حرف بصوته", to: "/sounds" },
    { n: 2, t: "الكلمات", d: "كلمات من يومك بمعناها", to: "/course" },
    { n: 3, t: "الجمل", d: "جمل بتقولها في حياتك", to: "/grammar" },
    { n: 4, t: "الاختبار", d: "في آخر كل جزء", to: "/tests" }
  ];
  return R.createElement(
    R.Fragment,
    null,
    R.createElement(
      "header",
      { className: "fr-hero" },
      R.createElement("p", { className: "fr-kicker" }, "مستوى A1 · فرنساوي من الصفر"),
      R.createElement("h1", { className: "fr-h1" }, "ابدأ من هنا"),
      R.createElement(
        "p",
        { className: "fr-sub" },
        "الطريق واضح: فيديو الجزء الأول، وبعده الحروف، ثم الكلمات، ثم الجمل، وفي الآخر الاختبار.",
      ),
      R.createElement(
        "div",
        { className: "fr-hero-actions" },
        R.createElement(
          M,
          { className: "fr-btn fr-btn-primary", to: "/videos/1" },
          "ابدأ بالفيديو — الجزء 1",
        ),
        R.createElement(M, { className: "fr-btn", to: "/sounds" }, "الحروف والأصوات"),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "النهاردة"),
      R.createElement(
        "div",
        { className: "fr-home-grid" },
        R.createElement(
          "section",
          { className: "fr-card fr-card-next" },
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement("span", { className: "fr-chip" }, "مراجعة"),
            R.createElement(
              "span",
              { className: "fr-muted fr-small" },
              due > 0 ? x(due) + " مستحق" : "مفيش حاجة مستحقة",
            ),
          ),
          R.createElement(
            "h3",
            { className: "fr-h2" },
            due > 0 ? "عندك " + x(due) + " حاجة تراجعها" : "مفيش مراجعة النهاردة",
          ),
          R.createElement(
            "p",
            { className: "fr-muted fr-small" },
            due > 0
              ? "كلمات وأصوات وأسئلة رجعت لك على ميعادها."
              : "المراجعة بترجع لوحدها بعد يوم و3 و7 أيام.",
          ),
          R.createElement(
            M,
            { className: "fr-btn" + (due > 0 ? " fr-btn-primary" : ""), to: "/review" },
            due > 0 ? "ابدأ المراجعة" : "افتح صفحة المراجعة",
          ),
        ),
        R.createElement(
          "section",
          { className: "fr-card fr-card-next" },
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement("span", { className: "fr-chip" }, "A1"),
            R.createElement(
              "span",
              { className: "fr-muted fr-small" },
              x(doneCount) + " من " + x(ge.total) + " جزء",
            ),
          ),
          nextLesson
            ? R.createElement(
                R.Fragment,
                null,
                R.createElement("h3", { className: "fr-h2" }, "كمّل الدرس"),
                R.createElement(
                  "p",
                  { className: "fr-next-title" },
                  "الجزء " + x(nextLesson.n) + ": " + nextLesson.title,
                ),
                R.createElement(
                  M,
                  { className: "fr-btn fr-btn-primary", to: "/lesson/" + nextLesson.n },
                  "افتح الجزء",
                ),
              )
            : R.createElement(
                R.Fragment,
                null,
                R.createElement("h3", { className: "fr-h2" }, "الجزء الأول خلص"),
                R.createElement(
                  "p",
                  { className: "fr-muted fr-small" },
                  "الجزء التاني والتالت مفتوحين دلوقتي. اللي بعد كده قيد التطوير لحد ما محتواه يجهز.",
                ),
                R.createElement(M, { className: "fr-btn", to: "/course" }, "شوف باقي الأجزاء"),
              ),
        ),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "الفيديوهات"),
      R.createElement(
        M,
        { className: "fr-card fr-card-link", to: "/videos" },
        R.createElement(
          "div",
          { className: "fr-between" },
          R.createElement("span", { className: "fr-chip" }, "4 أجزاء"),
          R.createElement("span", { className: "fr-muted fr-small" }, "الحلقة 1 متاحة"),
        ),
        R.createElement(
          "span",
          { className: "fr-part-title", style: { fontSize: "16px" } },
          "سلسلة الفيديوهات: من ليه تتعلم فرنساوي لحد إزاي تسمع أفلام",
        ),
        R.createElement(
          "span",
          { className: "fr-muted fr-small" },
          "الجزء 1: ليه تتعلم الفرنساوي + فرص الشغل — فيديوهين، 32:18",
        ),
        R.createElement(
          "span",
          { className: "fr-btn fr-btn-primary", style: { alignSelf: "flex-start" } },
          "افتح الفيديوهات",
        ),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "الطريق"),
      R.createElement(
        "ol",
        { className: "fr-parts" },
        steps.map((st) =>
          R.createElement(
            "li",
            { key: st.n },
            R.createElement(
              M,
              { className: "fr-part", to: st.to },
              R.createElement("span", { className: "fr-part-n" }, x(st.n)),
              R.createElement(
                "span",
                { className: "fr-part-body" },
                R.createElement("span", { className: "fr-part-title" }, st.t),
                R.createElement("span", { className: "fr-muted fr-small" }, st.d),
              ),
              R.createElement("span", { className: "fr-part-go", "aria-hidden": "true" }, "‹"),
            ),
          ),
        ),
      ),
    ),
  );
}

/* ===== Parléo — guided start, listening practice, honest availability (added 2026-12-17) ===== */
function pDaysFromToday(due) {
  try {
    var t = Date.parse(an() + "T00:00:00");
    var d = Date.parse(String(due) + "T00:00:00");
    if (isNaN(t) || isNaN(d)) return null;
    return Math.round((d - t) / 864e5);
  } catch (err) {
    return null;
  }
}
function pReviewInfo(pr) {
  var items = Object.keys(pr.srs || {}).map(function (k) {
    return pr.srs[k];
  });
  var today = an();
  var due = items.filter(function (h) {
    return h && h.due && h.due <= today;
  }).length;
  var future = items
    .filter(function (h) {
      return h && h.due && h.due > today;
    })
    .map(function (h) {
      return h.due;
    })
    .sort();
  var next = future.length ? future[0] : null;
  var days = (pr.days || []).slice().sort();
  return {
    total: items.length,
    due: due,
    next: next,
    inDays: next ? pDaysFromToday(next) : null,
    last: days.length ? days[days.length - 1] : null
  };
}
var LP_ITEMS = [
  {
    slug: "bonjour-madame-comment-allez-vous",
    fr: "Bonjour madame, comment allez-vous ?",
    ar: "صباح الخير يا مدام، إزيك؟",
    opts: ["صباح الخير يا مدام، إزيك؟", "اسم حضرتك إيه؟", "أنا من القاهرة."],
    a: 0
  },
  {
    slug: "ca-va-bien-merci-et-vous",
    fr: "Ça va bien, merci. Et vous ?",
    ar: "أنا كويس، شكرًا. وانت؟",
    opts: ["معلش، مش فاهم.", "أنا كويس، شكرًا. وانت؟", "إلى اللقاء."],
    a: 1
  },
  {
    slug: "comment-vous-vous-appelez",
    fr: "Comment vous vous appelez ?",
    ar: "اسم حضرتك إيه؟",
    opts: ["حضرتك منين؟", "حضرتك بتشتغل فين؟", "اسم حضرتك إيه؟"],
    a: 2
  },
  {
    slug: "je-suis-egyptien-je-suis-du-caire",
    fr: "Je suis égyptien, je suis du Caire.",
    ar: "أنا مصري، ومن القاهرة.",
    opts: ["أنا فرنساوي، ومن باريس.", "أنا مصري، ومن القاهرة.", "أنا من إسكندرية."],
    a: 1
  },
  {
    slug: "moi-je-suis-francaise-je-suis-de-lyon",
    fr: "Moi, je suis française, je suis de Lyon.",
    ar: "أنا فرنسية، ومن ليون.",
    opts: ["أنا فرنسية، ومن ليون.", "أنا مصرية، ومن القاهرة.", "أنا من باريس."],
    a: 0
  },
  {
    slug: "merci-beaucoup-au-revoir-bonne-journee",
    fr: "Merci beaucoup, au revoir, bonne journée !",
    ar: "شكرًا جزيلًا، إلى اللقاء، نهارك سعيد!",
    opts: ["صباح الخير، إزيك؟", "معلش، أنا مش فاهم.", "شكرًا جزيلًا، إلى اللقاء، نهارك سعيد!"],
    a: 2
  },
  {
    slug: "il-a-huit-ans",
    fr: "Il a huit ans.",
    ar: "عنده 8 سنين.",
    opts: ["عنده 8 سنين.", "عنده 5 سنين.", "هو من القاهرة."],
    a: 0
  },
  {
    slug: "je-me-leve",
    fr: "Je me lève.",
    ar: "أنا بصحى (بقوم من النوم).",
    opts: ["أنا بنام.", "أنا بصحى (بقوم من النوم).", "أنا باكل."],
    a: 1
  }
];
function ListenPractice() {
  var st = R.useState(0),
    i = st[0],
    setI = st[1];
  var sp = R.useState(null),
    pick = sp[0],
    setPick = sp[1];
  var sr = R.useState(!1),
    slow = sr[0],
    setSlow = sr[1];
  var au = R.useRef(null);
  var it = LP_ITEMS[i];
  var answered = pick !== null;
  var right = answered && pick === it.a;
  var play = function (rate) {
    var a = au.current;
    if (!a) return;
    try {
      a.currentTime = 0;
      a.playbackRate = rate || 1;
      var p = a.play();
      p && p.catch && p.catch(function () {});
    } catch (err) {}
  };
  var next = function () {
    setPick(null);
    setI((i + 1) % LP_ITEMS.length);
  };
  return R.createElement(
    "section",
    { className: "fr-card", id: "listen" },
    R.createElement("span", { className: "fr-chip" }, "تدريب استماع"),
    R.createElement("h2", { className: "fr-h2", style: { marginTop: "10px" } }, "اسمع الأول، جاوب بعدين"),
    R.createElement(
      "p",
      { className: "fr-muted fr-small", style: { margin: "0 0 14px" } },
      "جملة من الحياة اليومية. اسمعها، اختار معناها، وبعد ما تجاوب هيظهر لك النص الفرنسي. الجملة " + x(i + 1) + " من " + x(LP_ITEMS.length) + ".",
    ),
    R.createElement("audio", { ref: au, src: "/audio/" + it.slug + ".mp3", preload: "none" }),
    R.createElement(
      "div",
      { className: "p-row-btns" },
      R.createElement(
        "button",
        { className: "fr-btn fr-btn-primary", onClick: function () { play(slow ? 0.75 : 1); } },
        answered ? "اسمع تاني" : "اسمع الجملة",
      ),
      R.createElement(
        "button",
        { className: "fr-btn fr-btn-small", onClick: function () { setSlow(!slow); play(!slow ? 0.75 : 1); } },
        slow ? "سرعة عادية" : "أبطأ شوية",
      ),
    ),
    R.createElement(
      "div",
      { style: { marginTop: "16px" } },
      it.opts.map(function (o, k) {
        var cls = "p-lp-opt";
        if (answered && k === it.a) cls += " is-ok";
        else if (answered && k === pick) cls += " is-no";
        return R.createElement(
          "button",
          {
            key: k,
            className: cls,
            onClick: function () {
              if (!answered) setPick(k);
            },
            "aria-pressed": pick === k
          },
          o,
        );
      }),
    ),
    answered
      ? R.createElement(
          "div",
          { style: { marginTop: "14px" } },
          R.createElement(
            "p",
            { className: "fr-small", style: { margin: 0, fontWeight: 700 } },
            right ? "صح ✔" : "لأ، الصح هو اللي بالأخضر.",
          ),
          R.createElement("div", { className: "p-lp-fr", dir: "ltr" }, it.fr),
          R.createElement("div", { className: "p-lp-ar" }, it.ar),
          R.createElement(
            "div",
            { className: "p-row-btns" },
            R.createElement("button", { className: "fr-btn fr-btn-small", onClick: function () { play(1); } }, "اسمع تاني"),
            R.createElement("button", { className: "fr-btn fr-btn-small", onClick: next }, "الجملة اللي بعدها"),
          ),
        )
      : R.createElement(
          "p",
          { className: "fr-muted fr-small", style: { marginTop: "14px" } },
          "متخمنش من غير ما تسمع: دوس «اسمع الجملة» الأول.",
        ),
  );
}
function SeriesIndexV2({ progress: e }) {
  var w = useSeriesWatched()[0];
  var liveParts = SERIES.filter(function (p) {
    return p.state === "live";
  });
  var watchedCount = liveParts.filter(function (p) {
    return w[String(p.n)];
  }).length;
  return R.createElement(
    R.Fragment,
    null,
    R.createElement(
      "header",
      { className: "fr-hero" },
      R.createElement("p", { className: "fr-kicker" }, "سلسلة الفيديوهات"),
      R.createElement("h1", { className: "fr-h1" }, "فيديوهات المنهج"),
      R.createElement(
        "p",
        { className: "fr-sub" },
        "أربع حلقات تعريفية بالترتيب، وكلها متاحة دلوقتي. فيديوهات شرح كل وحدة موجودة جوه الدرس نفسه.",
      ),
      R.createElement(
        "div",
        { className: "fr-hero-actions" },
        R.createElement(M, { className: "fr-btn fr-btn-primary", to: "/videos/1" }, "ابدأ بالحلقة 1"),
        R.createElement(M, { className: "fr-btn", to: "/course" }, "وحدات المنهج"),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "الفيديو مش المنهج كله"),
      R.createElement(
        "div",
        { className: "fr-note" },
        R.createElement("strong", null, "الفرق بين الاتنين"),
        R.createElement(
          "span",
          { className: "fr-muted fr-small" },
          "المنهج " + x(ge.total) + " وحدة. كل وحدة فيها: شرح + تدريبات + قراءة + واجب + اختبار. السلسلة دي هي جزء الشرح بس، ومكانها جنب الوحدات مش بدالها.",
        ),
      ),
      R.createElement(
        "div",
        { className: "fr-note", style: { marginTop: "12px" } },
        R.createElement("strong", null, "المتاح دلوقتي"),
        R.createElement(
          "span",
          { className: "fr-muted fr-small" },
          "الحلقات الأربعة متاحة · فيديو شرح لكل وحدة من الوحدات الـ" + x(ge.total) + " كلها متاح · الحروف والأصوات · مكتبة القراءة · تدريب النطق.",
        ),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement(
        "div",
        { className: "fr-between" },
        R.createElement("h2", { className: "fr-h2" }, "الحلقات"),
        R.createElement(
          "span",
          { className: "fr-muted fr-small" },
          watchedCount > 0 ? "شوفت " + x(watchedCount) + " من " + x(SERIES.length) : "لسه ما شفتش ولا حلقة",
        ),
      ),
      R.createElement(
        "ol",
        { className: "fr-parts" },
        SERIES.map(function (p) {
          return R.createElement(SeriesRow, { key: p.n, part: p, watched: !!w[String(p.n)] });
        }),
      ),
    ),
  );
}


function PleoSections() {
  var items = [
    { to: "/progress", label: "تقدّمي", icon: "progress" },
    { to: "/account", label: "حسابي", icon: "account" },
    { to: "/course", label: "الكورس", icon: "course" },
    { to: "/videos", label: "الفيديوهات", icon: "video" },
    { to: "/tests", label: "الاختبارات", icon: "tests" },
    { to: "/reading", label: "المكتبة", icon: "reading" },
    { to: "/grammar", label: "القواعد", icon: "grammar" },
    { to: "/placement", label: "تحديد المستوى", icon: "placement" },
    { to: "/review", label: "مراجعة النهاردة", icon: "review" },
    { to: "/mistakes", label: "دفتر الغلطات", icon: "mistakes" },
    { to: "/speak", label: "تدريب النطق", icon: "speak" }
  ];
  var openForFree = ["/", "/start", "/course", "/videos", "/grammar", "/reading", "/subscribe", "/about", "/privacy", "/terms", "/refund", "/changelog", "/login", "/account", "/progress"];
  var planState = R.useState(window.__pleoPlan || "free");
  var plan = planState[0];
  var setPlan = planState[1];
  R.useEffect(function () {
    var sp = window.__pleoSess;
    if (sp && sp.then) {
      sp.then(function (d) { setPlan(d && d.plan === "full" ? "full" : "free"); }).catch(function () {});
    }
  }, []);
  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "كل أقسام المنصة" }),
      s.jsx("p", { className: "fr-muted fr-small", children: "دوسة واحدة على أي قسم." }),
      s.jsx("div", {
        className: "fr-sections-grid",
        children: items.map(function (it) {
          var locked = plan !== "full" && openForFree.indexOf(it.to) < 0;
          return s.jsxs(M, {
            to: it.to,
            className: "fr-sect-tile" + (locked ? " is-locked" : ""),
            children: [
              s.jsx(Ip, { name: it.icon, className: "fr-side-ico" }),
              s.jsx("span", { children: it.label }),
              locked ? s.jsxs("span", {
                className: "fr-sect-lock",
                children: [
                  s.jsxs("svg", {
                    viewBox: "0 0 24 24", width: 10, height: 10, fill: "none", stroke: "currentColor",
                    strokeWidth: 2, "aria-hidden": "true",
                    children: [
                      s.jsx("rect", { x: 4, y: 10, width: 16, height: 10, rx: 2 }),
                      s.jsx("path", { d: "M8 10V7a4 4 0 0 1 8 0v3" })
                    ]
                  }),
                  "للمشتركين"
                ]
              }) : null
            ]
          }, it.to);
        })
      })
    ]
  });
}

function pleoLogout() {
  return fetch("/api/logout", { method: "POST", credentials: "same-origin" })
    .catch(function () {})
    .then(function () {
      try {
        var kill = [];
        for (var i = 0; i < window.localStorage.length; i += 1) {
          var k = window.localStorage.key(i);
          if (k && (k === "pleo_account" || k === "pleo_email" || k.indexOf("pleo:email") === 0)) kill.push(k);
        }
        kill.forEach(function (k) { window.localStorage.removeItem(k); });
        window.localStorage.removeItem("pleo_account");
      } catch (e) {}
      window.location.assign("/login?out=1");
    });
}

function PleoInstallBtn() {
  var st = R.useState(0), bump = st[1];
  R.useEffect(function () {
    function on() { bump(function (v) { return v + 1; }); }
    window.addEventListener("pleo:install", on);
    window.addEventListener("appinstalled", function () { try { window.localStorage.setItem("pleo-installed", "1"); } catch (e) {} });
    window.addEventListener("appinstalled", on);
    return function () {
      window.removeEventListener("pleo:install", on);
      window.removeEventListener("appinstalled", on);
    };
  }, []);
  var installed = false;
  try {
    installed = !!((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true);
    if (!installed) { try { installed = window.localStorage.getItem("pleo-installed") === "1"; } catch (e2) {} }
  } catch (e) { installed = false; }
  if (installed) return null;
  var click = function () {
    var a = window.__pleoInstall || {};
    try { if (window.__pleoInstallSheet) window.__pleoInstallSheet(); } catch (e) {}
    if (a.available && typeof a.prompt === "function") {
      try { a.prompt(); } catch (e) {}
    }
  };
  function pleoManualInstall() {
    try {
      if (document.getElementById("pleoManualInstall")) return;
      var host = location.origin + "/";
      var wrap = document.createElement("div");
      wrap.id = "pleoManualInstall";
      wrap.setAttribute("role", "dialog");
      wrap.setAttribute("aria-modal", "true");
      wrap.setAttribute("aria-label", "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642");
      wrap.style.cssText = "position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center";
      wrap.innerHTML =
        '<div style="width:100%;max-width:520px;background:#fff;border-radius:18px 18px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px rgba(15,23,42,.18);font-family:inherit">' +
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">' +
        '<strong style="font-size:15px;color:#0f172a">\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643</strong>' +
        '<button type="button" id="pleoManualClose" aria-label="\u0625\u063a\u0644\u0627\u0642" style="width:34px;height:34px;border-radius:999px;border:1px solid #e3e8ef;background:#fff;color:#52627a;font-size:16px;line-height:1">\u00d7</button>' +
        '</div>' +
        '<ol style="margin:0 0 12px;padding-inline-start:18px;color:#334155;font-size:13.5px;line-height:1.9">' +
        '<li>\u0627\u0641\u062a\u062d \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062a\u0635\u0641\u062d (\u0627\u0644\u062a\u0644\u0627\u062a \u0646\u0642\u0637 \u0641\u0648\u0642 \u0639\u0644\u0649 \u0627\u0644\u064a\u0645\u064a\u0646).</li>' +
        '<li>\u0627\u062e\u062a\u0627\u0631 \u00ab\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u00bb \u0623\u0648 \u00ab\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629\u00bb.</li>' +
        '<li>\u0644\u0648 \u0645\u0634 \u0644\u0627\u0642\u064a\u0647\u0627\u060c \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0646\u0635\u0629 \u0641\u064a \u0643\u0631\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u062f\u064a \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.</li>' +
        '</ol>' +
        '<div style="display:flex;gap:8px">' +
        '<button type="button" id="pleoManualCopy" style="flex:1;height:44px;border-radius:12px;border:0;background:#2563eb;color:#fff;font-weight:700;font-size:14px;font-family:inherit">\u0627\u0646\u0633\u062e \u0644\u064a\u0646\u0643 \u0627\u0644\u0645\u0646\u0635\u0629</button>' +
        '<button type="button" id="pleoManualOk" style="flex:1;height:44px;border-radius:12px;border:1px solid #e3e8ef;background:#fff;color:#334155;font-weight:700;font-size:14px;font-family:inherit">\u062a\u0645\u0627\u0645</button>' +
        '</div></div>';
      document.body.appendChild(wrap);
      function close() { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      wrap.addEventListener("click", function (ev) { if (ev.target === wrap) close(); });
      var c = document.getElementById("pleoManualClose"); if (c) c.addEventListener("click", close);
      var ok = document.getElementById("pleoManualOk"); if (ok) ok.addEventListener("click", close);
      var cp = document.getElementById("pleoManualCopy");
      if (cp) cp.addEventListener("click", function () {
        var done = function () { cp.textContent = "\u0627\u062a\u0646\u0633\u062e \u2713"; };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(host).then(done, function () { try { window.prompt("\u0627\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643:", host); } catch (e) {} }); }
          else { window.prompt("\u0627\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643:", host); }
        } catch (e) {}
      });
    } catch (e) {}
  }
  return s.jsxs("button", {
    type: "button",
    className: "fr-btn fr-btn-small fr-install-btn",
    onClick: click,
    "aria-label": "\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642",
    title: "\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0639\u0644\u0649 \u0634\u0627\u0634\u062a\u0643",
    children: [
      s.jsx("svg", {
        width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor",
        strokeWidth: "2", strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true",
        children: [
          s.jsx("path", { d: "M12 3v11" }),
          s.jsx("path", { d: "M7.5 10.5 12 15l4.5-4.5" }),
          s.jsx("path", { d: "M5 20h14" })
        ]
      }),
      s.jsx("span", { children: "\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642" })
    ]
  });
}

function PleoLogoutBtn({ small }) {
  var st = R.useState(null), who = st[0], setWho = st[1];
  var bs = R.useState(false), busy = bs[0], setBusy = bs[1];
  R.useEffect(function () {
    var p0 = window.__pleoSess;
    if (p0 && p0.then) p0.then(function (d) { setWho(d && d.authed ? d.email : null); }).catch(function () {});
  }, []);
  if (!who) return null;
  var out = async function () {
    if (busy) return;
    setBusy(true);
    try { await fetch("/api/logout", { method: "POST", credentials: "same-origin" }); } catch (e) {}
    try {
      var kill = [];
      for (var i = 0; i < window.localStorage.length; i += 1) {
        var k = window.localStorage.key(i);
        if (k && (k === "pleo_account" || k === "pleo_email" || k.indexOf("pleo:email") === 0)) kill.push(k);
      }
      kill.forEach(function (k) { window.localStorage.removeItem(k); });
      window.localStorage.removeItem("pleo_account");
    } catch (e) {}
    window.location.assign("/login?out=1");
  };
  return s.jsx("button", {
    type: "button",
    className: "fr-btn fr-btn-small",
    onClick: out,
    disabled: busy,
    children: busy ? "..." : "خروج"
  });
}


function PleoSubscribe() {
  var A = PLEO_ACCESS;
  var step = function (n, t, d) {
    return s.jsxs("li", { className: "fr-part fr-part-static", children: [
      s.jsx("span", { className: "fr-part-n", children: String(n) }),
      s.jsxs("span", { className: "fr-part-body", children: [
        s.jsx("span", { className: "fr-part-title", children: t }),
        s.jsx("span", { className: "fr-muted fr-small", children: d })
      ] })
    ] });
  };
  return s.jsxs(s.Fragment, { children: [
    s.jsxs("header", { className: "fr-hero", children: [
      s.jsx("p", { className: "fr-kicker", children: "الاشتراك" }),
      s.jsx("h1", { className: "fr-h1", children: "اشترك في مستوى A1" }),
      s.jsx("p", { className: "fr-sub", children: "دفعة واحدة، مفيش اشتراك شهري ومفيش تجديد تلقائي. التفعيل يدوي بعد التحويل، وبيتم على نفس الإيميل اللي سجلت بيه." }),
      s.jsx("p", { style: { fontWeight: 800, fontSize: "22px", color: "#0f172a", margin: "10px 0 0" }, children: PLEO_PRICE() + " جنيه للمستوى كامل" }),
      s.jsx(PleoOfferNote, {})
    ] }),
    s.jsxs("section", { className: "fr-section", children: [
      s.jsx("h2", { className: "fr-h2", children: "إيه اللي داخل في السعر" }),
      s.jsxs("div", { className: "fr-card", children: [
        s.jsx("p", { className: "fr-p", children: "19 وحدة كاملة: فيديو شرح لكل وحدة، كلمات وجمل بالنطق، تدريبات، قراءة، واجب، وملخص، واختبار في آخر كل وحدة." }),
        s.jsx("p", { className: "fr-p", children: "مرجع القواعد كامل، مكتبة القراءة المتدرجة، ودفتر الغلطات والمراجعة المتباعدة." }),
        s.jsx("p", { className: "fr-p", children: "الوصول بيفضل مفتوح على إيميلك من غير تاريخ انتهاء." })
      ] })
    ] }),
    s.jsxs("section", { className: "fr-section", children: [
      s.jsxs("div", { className: "fr-card", children: [
        s.jsx("strong", { children: "التحويل باسم: معاذ مصطفى" }),
        s.jsx("p", { className: "fr-muted fr-small", children: "رقم إنستا باي: " + A.instapay + ". اتأكد إن الاسم الظاهر لك قبل ما تأكد التحويل هو «معاذ مصطفى»." }),
        s.jsx("p", { className: "fr-muted fr-small", children: "التفعيل خلال 24 ساعة كحد أقصى من التحويل، وبيتم على نفس الإيميل اللي سجلت بيه. مفيش تفعيل تلقائي." })
      ] })
    ] }),
    s.jsxs("section", { className: "fr-section", children: [
      s.jsx("h2", { className: "fr-h2", children: "خطوات الاشتراك" }),
      s.jsxs("ol", { style: { listStyle: "none", padding: 0, margin: 0 }, children: [
        step(1, "اعمل حسابك الأول", "بأي إيميل، من صفحة الدخول. التفعيل بيتم على نفس الإيميل اللي سجلت بيه، فلو مش عامل حساب اعمله قبل التحويل."),
        step(2, "حوّل السعر على إنستا باي", "الرقم: " + A.instapay + " — " + PLEO_PRICE() + " جنيه للمستوى كامل. التحويل باسم معاذ مصطفى."),
        step(3, "ابعت صورة التحويل على واتساب", "على نفس الرقم، واكتب الإيميل اللي سجلت بيه على المنصة."),
        step(4, "استنى التفعيل", "التفعيل يدوي، وبحد أقصى 24 ساعة من التحويل. أول ما نأكد التحويل، المستوى كامل بيتفتح على إيميلك.")
      ] })
    ] }),
    s.jsxs("section", { className: "fr-section", children: [
      s.jsxs("div", { className: "fr-card", children: [
        s.jsx("strong", { children: "مفيش تفعيل تلقائي" }),
        s.jsx("p", { className: "fr-muted fr-small", children: "التحويل بيراجعه حد مننا. مفيش بيانات كارت بتتاخد على المنصة، ومفيش تجديد تلقائي." }),
        s.jsx("p", { className: "fr-muted fr-small", children: "استرداد كامل خلال 14 يوم من التحويل، من غير أسئلة — التفاصيل في سياسة الاسترداد تحت." }),
        s.jsx("a", { className: "fr-btn fr-btn-primary fr-btn-wide", href: A.join, target: "_blank", rel: "noopener noreferrer", children: "افتح واتساب وابعت «عايز أشترك»" }),
        s.jsx(M, { className: "fr-btn fr-btn-wide", style: { marginTop: "8px" }, to: "/refund", children: "سياسة الاسترداد" })
      ] })
    ] })
  ] });
}



function arNum(n) { return String(n).replace(/[0-9]/g, function (d) { return "0123456789"[Number(d)]; }); }
function PleoPriceLine() {
  var st = R.useState(null), of = st[0], setOf = st[1];
  R.useEffect(function () {
    var sp = window.__pleoSess;
    if (!sp || !sp.then) return;
    sp.then(function (d) { setOf(d && d.offer ? d.offer : null); }).catch(function () {});
  }, []);
  var active = !!(of && of.active && Number(of.left) > 0);
  var total = (of && Number(of.total)) || 5;
  var main = active
    ? "عرض الافتتاح — " + PLEO_PRICE() + " جنيه لأول " + total + " مشتركين، لحد 31 ديسمبر"
    : "المستوى كامل " + PLEO_PRICE() + " جنيه — دفعة واحدة، مفيش تجديد";
  return s.jsxs("div", { className: "fr-price-line", style: { margin: "12px 0 14px" }, children: [
    s.jsx("p", { style: { fontWeight: 800, fontSize: "17px", color: "#0f172a", margin: 0 }, children: main }),
    active ? s.jsx("p", { className: "fr-muted fr-small", style: { margin: "4px 0 0" }, children: "فاضل " + of.left + " من " + total + " · السعر بعد كده بيتغيّر" }) : null
  ] });
}
function PleoOfferNote() {
  var st = R.useState(null), of = st[0], setOf = st[1];
  R.useEffect(function () {
    var sp = window.__pleoSess;
    if (!sp || !sp.then) return;
    sp.then(function (d) { setOf(d && d.offer ? d.offer : null); }).catch(function () {});
  }, []);
  if (!of || !of.active || !(Number(of.left) > 0)) return null;
  var total = Number(of.total) || 5;
  return s.jsx("p", { className: "fr-muted fr-small", style: { fontWeight: 700, color: "#1d4ed8", margin: "6px 0 0" }, children: "عرض الافتتاح — " + PLEO_PRICE() + " جنيه لأول " + total + " مشتركين لحد 31 ديسمبر · فاضل " + of.left + " من " + total });
}

function PleoQuickAuth() {
  var em = R.useState(""), emV = em[0], setEm = em[1];
  var pw = R.useState(""), pwV = pw[0], setPw = pw[1];
  var pw2 = R.useState(""), pw2V = pw2[0], setPw2 = pw2[1];
  var md = R.useState("login"), mdV = md[0], setMd = md[1];
  var ms = R.useState(""), msV = ms[0], setMs = ms[1];
  var bd = R.useState(false), bdV = bd[0], setBd = bd[1];
  var bs = R.useState(false), bsV = bs[0], setBs = bs[1];
  var wh = R.useState(null), whV = wh[0], setWh = wh[1];
  R.useEffect(function () {
    var sp0 = window.__pleoSess;
    if (!sp0 || !sp0.then) return;
    sp0.then(function (d) { setWh(d && d.authed ? d.email : null); }).catch(function () {});
  }, []);
  var say = function (t, bad) { setMs(t); setBd(!!bad); };
  var go = async function (ev) {
    if (ev) ev.preventDefault();
    if (bsV) return;
    var email = String(emV || "").trim();
    if (!email) { say("اكتب إيميلك الأول.", true); return; }
    if (!pwV) { say("اكتب الباسورد.", true); return; }
    if (mdV === "register") {
      if (pwV.length < 8) { say("الباسورد 10 حروف على الأقل.", true); return; }
      if (pwV !== pw2V) { say("الباسوردين مش زي بعض.", true); return; }
    }
    setBs(true); say("");
    try {
      var url = mdV === "register" ? "/api/register" : "/api/login";
      var r = await fetch(url, { method: "POST", credentials: "same-origin", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ email: email, password: pwV }) });
      var d = await r.json().catch(function () { return {}; });
      if ((r.ok && d && d.ok) || r.status === 201) { window.location.assign("/course"); return; }
      if (d && d.error === "invalid_credentials") say("الباسورد غلط. جرب تاني.", true);
      else if (d && d.error === "no_account") { setMd("register"); say("الإيميل دا مش مسجل عندنا. اكتب باسورد واضغط «اعمل الحساب وادخل» وهيتعمل على طول.", true); }
      else if (d && d.error === "claim_required") { setMd("register"); say("الإيميل دا متسجل عندنا من غير باسورد. اكتب باسورد واضغط «اعمل الحساب وادخل» وهيتفعّل.", true); }
      else if (d && d.error === "email_taken") { setMd("login"); say("الإيميل ده معمول له حساب. اكتب الباسورد بتاعك واضغط دخول.", true); }
      else if (d && d.error === "too_many_requests") say("جرّبت كتير. استنى ربع ساعة وجرب تاني.", true);
      else if (d && d.error === "weak_password") say("الباسورد 10 حروف على الأقل.", true);
      else if (d && d.error === "bad_email") say("اكتب إيميل صح، زي name@example.com.", true);
      else say("حصلت مشكلة. جرب تاني.", true);
    } catch (e) {
      say("مش قادر أوصل للسيرفر. جرب تاني.", true);
    } finally {
      setBs(false);
    }
  };
  if (whV) { return null; }
  return s.jsxs("form", {
    className: "fr-card",
    style: { marginTop: "14px" },
    onSubmit: go,
    children: [
      s.jsx("strong", { children: mdV === "register" ? "اعمل حسابك" : "ادخل بحسابك" }),
      s.jsx("p", { className: "fr-muted fr-small", children: mdV === "register" ? "إيميل وباسورد وبس. الحساب بيفتح الاشتراك وبيحفظ تقدّمك." : "اكتب إيميلك والباسورد وادخل على طول." }),
      s.jsx("label", { className: "fr-muted fr-small", children: "الإيميل" }),
      s.jsx("input", {
        className: "fr-input", dir: "ltr", type: "email", autoComplete: "email", inputMode: "email", required: true,
        value: emV, onChange: function (e2) { setEm(e2.target.value); }, placeholder: "name@example.com"
      }),
      s.jsx("label", { className: "fr-muted fr-small", children: "الباسورد" }),
      s.jsx("input", {
        className: "fr-input", dir: "ltr", type: "password", autoComplete: mdV === "register" ? "new-password" : "current-password", required: true,
        value: pwV, onChange: function (e2) { setPw(e2.target.value); }, placeholder: "••••••••"
      }),
      mdV === "register" ? s.jsx("input", {
        className: "fr-input", dir: "ltr", type: "password", autoComplete: "new-password", required: true,
        style: { marginTop: "8px" },
        value: pw2V, onChange: function (e2) { setPw2(e2.target.value); }, placeholder: "الباسورد تاني"
      }) : null,
      s.jsx("button", {
        type: "submit",
        className: "fr-btn fr-btn-primary fr-btn-wide",
        disabled: bsV,
        children: bsV ? "لحظة..." : (mdV === "register" ? "اعمل الحساب وادخل" : "دخول")
      }),
      msV ? s.jsx("p", { className: "fr-fb " + (bdV ? "bad" : "ok"), children: msV }) : null,
      s.jsx("button", {
        type: "button",
        className: "fr-btn fr-btn-wide",
        style: { marginTop: "8px" },
        onClick: function () { setMs(""); setBd(false); setMd(mdV === "register" ? "login" : "register"); },
        children: mdV === "register" ? "عندي حساب بالفعل" : "معندكش حساب؟ اعمل حساب جديد"
      })
    ]
  });
}

function PleoLanding() {
  if (window.__PLEO_HOME_HTML) return s.jsx("div", { className: "ph2-root", dangerouslySetInnerHTML: { __html: window.__PLEO_HOME_HTML } });
  var SKILLS = [
    { t: "الكلمات والجمل", d: "كلمات الدرس بمعانيها ونطقها العربي، وجنب كل واحدة زرار تسمعها.", to: "/lesson/1/words" },
    { t: "النطق", d: "الأصوات اللي مش في العربي، وقواعد النطق، وتدريب بتقيّم فيه نفسك.", to: "/lesson/1/pronunciation" },
    { t: "القراءة", d: "نص فرنسي قصير وأسئلة عليه.", to: "/lesson/1/reading" },
    { t: "التدريبات والواجب", d: "اختيار من متعدد وكتابة، بيتصحح على طول، وبعده واجب قصير.", to: "/lesson/1/practice" }
  ];
  var STG = [
    { n: 1, t: "بداية الدرس", d: "ماذا هتتعلم، وكم دقيقة، وزرار واحد تبدأ بيه." },
    { n: 2, t: "الكلمات والجمل", d: "كلمات الدرس وجمله، وجنب كل واحدة زرار تسمعها." },
    { n: 3, t: "النطق", d: "جدول الأصوات، وقواعد النطق، وتدريب تقييم ذاتي." },
    { n: 4, t: "القراءة", d: "نص قصير وأسئلة عليه." },
    { n: 5, t: "التدريبات", d: "اختيار من متعدد وكتابة، مع تصحيح وتفسير." },
    { n: 6, t: "الواجب", d: "مهمة قصيرة تثبّت اللي اتعلمته." },
    { n: 7, t: "الملخص", d: "أهداف الدرس وحالة كل هدف من إجاباتك إنت." }
  ];
  var TOOLS = [
    { t: "المراجعة المتباعدة", d: "الكلمة بترجع لك بعد يوم، وبعدها 3 و7 و16 و35 يوم.", to: "/review" },
    { t: "الاختبارات", d: "اختبار على كل وحدة، ومراجعة مختارة من اللي قبلها.", to: "/tests" },
    { t: "مكتبة القراءة", d: "نصوص قصيرة بترجمة مصرية وأسئلة.", to: "/reading" },
    { t: "القواعد", d: "مرجع قواعد قصير في 13 قسم، كل قاعدة بمثال تسمعه.", to: "/grammar" },
    { t: "تحديد المستوى", d: "18 سؤال على أساسيات الوحدات 1–3، بيقولوك تبدأ منين.", to: "/placement" },
    { t: "الفيديوهات", d: "سلسلة شرح منفصلة عن الوحدات.", to: "/videos" }
  ];
  var LV = [
    { c: "A1", s: "19 درس مكتوب وكامل دلوقتي · فيديو شرح لكل وحدة", now: !0 },
    { c: "A2", s: "قريب" },
    { c: "B1", s: "قيد التطوير" },
    { c: "B2", s: "قيد التطوير" },
    { c: "C1", s: "قيد التطوير" },
  ];
  var FAQ = [
    { q: "محتاج خبرة سابقة؟", a: "لا. الدرس الأول بيبدأ من الأصوات اللي مش موجودة في العربي، قبل أي كلمة." },
    { q: "السعر إيه؟", a: "أول درس مجاني. المستوى الكامل " + PLEO_PRICE() + " جنيه (ألف وخمسمية جنيه). للاشتراك: حوّل على إنستا باي 01117152563 وابعت صورة التحويل على واتساب، وهنفعّلك المستوى. والدرس المفتوح لأي حد هو «إزاي الفرنساوي بيتنطق»." },
    { q: "محتاج أعمل حساب؟", a: "اعمل حساب مجاني بأي إيميل — ده اللي بيفتح لك الدرس المفتوح وبيحفظ تقدمك ونتايجك على أي جهاز. الاشتراك بعد التحويل بيتفتح على نفس الإيميل." },
    { q: "الشهادة رسمية؟", a: "لأ. بنحضّرك لمستوى A1 بس دلوقتي، والشهادة الرسمية بتتاخد من المركز المعتمد — Parléo مش جهة مانحة." },
    { q: "إيه المتاح دلوقتي بالظبط؟", a: "من غير اشتراك: درس «إزاي الفرنساوي بيتنطق» كامل، وصفحات المنصة التعريفية. مع الاشتراك: 19 درس من مواضيع A1، كل درس 7 مراحل، وجدول الأصوات وتدريب النطق والمراجعة والاختبارات ومكتبة القراءة والقواعد وتحديد المستوى والفيديوهات. باقي المستويات قيد التطوير ومكتوب عليها كده." }
  ];
  function part(o, i) {
    // information only: these four never navigate
    return s.jsxs("li", {
      children: s.jsxs("div", {
        className: "fr-part fr-part-static",
        children: [
          s.jsx("span", { className: "fr-part-n", children: x(i + 1) }),
          s.jsxs("span", {
            className: "fr-part-body",
            children: [
              s.jsx("span", { className: "fr-part-title", children: o.t }),
              s.jsx("span", { className: "fr-muted fr-small", children: o.d })
            ]
          })
        ]
      })
    }, o.t);
  }
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "شرح بالعربي المصري · مستوى A1" }),
          s.jsx("h1", { className: "fr-h1", children: "اتعلم الفرنساوي من الصفر، خطوة بخطوة" }),
          s.jsx("p", {
            className: "fr-sub",
            children:
              "كل درس سبع مراحل قصيرة: بداية، كلمات، نطق، قراءة، تدريبات، واجب، وملخص. بتسمع، وبتسجل صوتك، والاختيارات والكتابة بيتصححوا على طول، والنطق بتقيّمه إنت."
          }),
          s.jsx(PleoPriceLine, {}),
          s.jsxs("div", {
            className: "fr-hero-actions",
            children: [
              s.jsx(M, { className: "fr-btn fr-btn-primary", to: "/course", children: "ابدأ الدرس الأول مجانًا" }),
              s.jsx(M, { className: "fr-btn", to: "/subscribe", children: "اشترك" })
            ]
          }),
          s.jsx(PleoQuickAuth, {})
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("div", {
            className: "fr-card fr-vidcard",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "1:35" }),
                  s.jsx("span", { className: "fr-muted fr-small", children: "المنصة في دقيقة ونص — وبعده تبدأ الدرس على طول" })
                ]
              }),
              s.jsx("video", {
                className: "fr-video-el",
                controls: !0,
                playsInline: !0,
                preload: "none",
                poster: "/img/ad-poster-2cd15cae.jpg",
                src: "/video/v56276e4774f7204ac821-be738a85.mp4"
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "إيه اللي هتتعلمه؟" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "لمحة سريعة على اللي جوه الدرس الأول — الدرس كامل سبع مراحل، وكلهم تحت." }),
          s.jsx("ul", { className: "fr-parts", children: SKILLS.map(part) })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "رحلة الدرس من الداخل" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "ابدأ بشرح الدرس، واتعلم الكلمات والنطق، وطبّق في القراءة والتدريبات، وبعدها حل الواجب وراجع ملخصك. اجتياز اختبار الوحدة يتطلب 70٪ على الأقل. وكل مرحلة صفحة لوحدها، وشريط صغير فوق بيوريك إنت فين." }),
          s.jsx("ul", {
            className: "fr-parts",
            children: STG.map(function (g, i) {
              return s.jsxs("li", {
                children: s.jsxs("div", {
                  className: "fr-part fr-part-static",
                  children: [
                    s.jsx("span", { className: "fr-part-n", children: x(g.n) }),
                    s.jsxs("span", {
                      className: "fr-part-body",
                      children: [
                        s.jsx("span", { className: "fr-part-title", children: g.t }),
                        s.jsx("span", { className: "fr-muted fr-small", children: g.d })
                      ]
                    })
                  ]
                })
              }, g.n);
            })
          }),
          s.jsxs("div", {
            className: "fr-card",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "من جوّه المنصة" }),
                  s.jsx("span", { className: "fr-muted fr-small", children: "مسار الدرس والكلمات" })
                ]
              }),
              s.jsx("div", {
                className: "fr-shots",
                children: [
                  s.jsx("div", { className: "fr-shot", children: s.jsx("img", { src: "/img/land-path-5607cd67.png", alt: "مسار الدرس", loading: "lazy" }) }),
                  s.jsx("div", { className: "fr-shot", children: s.jsx("img", { src: "/img/land-words-455cc253.png", alt: "صفحة الكلمات", loading: "lazy" }) })
                ]
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "Parléo بالأرقام" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "أرقام المنتج الفعلي، مش أرقام تسويقية." }),
          s.jsxs("div", {
            className: "fr-stats fr-stats-brand",
            children: [
              s.jsxs("div", { className: "fr-stat", children: [s.jsx("strong", { dir: "ltr", children: x(ge.total) }), s.jsx("span", { children: "وحدة مكتوبة" })] }),
              s.jsxs("div", { className: "fr-stat", children: [s.jsx("strong", { children: x(7) }), s.jsx("span", { children: "مراحل لكل درس" })] }),
              s.jsxs("div", { className: "fr-stat", children: [s.jsx("strong", { dir: "ltr", children: x(PLEO_FILE_COUNT) }), s.jsx("span", { children: "تسجيل صوتي" })] })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "النطق والاستماع" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "أغلب الكلمات والجمل ليها تسجيل صوتي حقيقي — 649 ملف لحد دلوقتي. صوت المتصفح بديل بس لو الملف مش راضي يتحمّل، وبيبان إنه صوت آلي." }),
          s.jsx("ul", {
            className: "fr-parts",
            children: [
              { t: "جدول الأصوات", d: "8 أصوات فرنساوي مش في العربي، وكل سطر بتسمعه.", to: "/sounds" },
              { t: "تدريب النطق", d: "تسمع الجملة، تقولها، وتقيّم نفسك — مفيش تقييم آلي.", to: "/pron/1" },
              { t: "سجّل صوتك", d: "تسمع، تسجّل، تسمع نفسك، وتشوف الكلام اللي المتصفح سمعه.", to: "/speak" }
            ].map(part)
          }),
          s.jsx("div", {
            className: "fr-shots",
            children: [
              s.jsx("div", { className: "fr-shot", children: s.jsx("img", { src: "/img/land-exam-79c1fe0e.png", alt: "تدريب النطق", loading: "lazy" }) }),
              s.jsx("div", { className: "fr-shot", children: s.jsx("img", { src: "/img/land-review-9d25a65b.png", alt: "المراجعة", loading: "lazy" }) })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "أدوات تساعدك تتعلم وتراجع" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "كل واحدة منهم جوه المنصة." }),
          s.jsx("ul", { className: "fr-parts", children: TOOLS.map(part) })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "خريطة المستويات" }),
          s.jsx("p", { className: "fr-muted fr-small", children: "بنمشي على نفس مستويات الإطار الأوروبي، والمتاح مكتوب عليه." }),
          s.jsx("ul", {
            className: "fr-levels",
            children: LV.map(function (l) {
              return s.jsxs("li", {
                className: "fr-level" + (l.now ? " is-now" : ""),
                children: [
                  s.jsx("span", { className: "fr-level-code", children: l.c }),
                  s.jsx("span", { className: "fr-level-line", children: l.s }),
                  l.now ? s.jsx("span", { className: "fr-badge", children: "متاح" }) : null
                ]
              }, l.c);
            })
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "اتعلم على مسار واضح" }),
          s.jsx("p", {
            className: "fr-p",
            children:
              "المنهج مبني على التدرج: تسمع، تقول، تقرا، تتدرب، وتتقفل الدرس بملخص بيقولك إنت فين. والشهادة الرسمية بتتاخد من المركز المعتمد — إحنا بنحضّرك لمستوى A1 بترتيب مواضيع المستوى ده، ومش جهة مانحة."
          }),
          s.jsxs("div", {
            className: "fr-card fr-vidcard",
            children: [
              s.jsxs("div", {
                className: "fr-between",
                children: [
                  s.jsx("span", { className: "fr-chip", children: "17:18" }),
                  s.jsx("span", { className: "fr-muted fr-small", children: "ليه الفرنساوي؟" })
                ]
              }),
              s.jsx("video", {
                className: "fr-video-el fr-video-fit",
                controls: !0,
                playsInline: !0,
                preload: "none",
                poster: "/img/p-why-french-d228fca6.jpg",
                src: "/video/vb9112574bbaf666bdceb-87aae24a.mp4"
              })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "ابدأ من هنا" }),
          s.jsxs("div", {
            className: "fr-row",
            children: [
              s.jsx(M, { className: "fr-btn fr-btn-primary", to: "/course", children: "ابدأ الدرس الأول مجانًا" }),
              s.jsx(M, { className: "fr-btn", to: "/start", children: "كمّل من حيث وقفت" })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "السعر" }),
          s.jsxs("div", {
            className: "fr-card",
            children: [
              s.jsx("p", { className: "fr-row-title", children: "أول درس مجاني." }),
              s.jsx("p", { className: "fr-row-title", style: { fontSize: "22px" }, children: "المستوى الكامل " + PLEO_PRICE() + " جنيه" }),
              s.jsx("p", { className: "fr-muted fr-small", children: "دفعة واحدة بتفتح المستوى كامل على إيميلك بعد التفعيل اليدوي، وبيفضل مفتوح من غير تاريخ انتهاء. اللي داخل في السعر: 19 وحدة، فيديو شرح وكلمات ونطق لكل وحدة، التدريبات والواجبات والاختبارات، مرجع القواعد، ومكتبة القراءة." }),
              s.jsx("p", { className: "fr-muted fr-small", children: "الدرس المفتوح لأي حد هو «إزاي الفرنساوي بيتنطق». باقي الدروس والامتحانات بتتفتح بعد الاشتراك. للاشتراك: حوّل على إنستا باي 01117152563 وابعت صورة التحويل على واتساب، وهنفعّلك المستوى." }),
              s.jsx(M, { className: "fr-btn fr-btn-primary fr-btn-wide", to: "/subscribe", children: "اشترك — 1500 جنيه للمستوى كامل" }),
              s.jsx("a", { className: "fr-btn fr-btn-wide", style: { marginTop: "8px" }, href: "https://wa.me/201117152563?text=%D8%B9%D8%A7%D9%8A%D8%B2+%D8%A3%D8%B4%D8%AA%D8%B1%D9%83+%D9%81%D9%8A+%D8%A8%D8%A7%D8%B1%D9%84%D9%8A%D9%88+%E2%80%94+%D9%85%D8%B3%D8%AA%D9%88%D9%89+A1", target: "_blank", rel: "noopener noreferrer", children: "كلّمنا على واتساب" })
            ]
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section fr-faq",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "أسئلة شائعة" }),
          FAQ.map(function (f) {
            return s.jsxs("details", {
              children: [s.jsx("summary", { children: f.q }), s.jsx("p", { children: f.a })]
            }, f.q);
          })
        ]
      })
    ]
  });
}

function PleoPrivacy() {
  const sec = (t, items) =>
    s.jsxs("section", {
      className: "fr-section",
      children: [
        s.jsx("h2", { className: "fr-h2", children: t }),
        s.jsx("div", {
          className: "fr-card",
          children: items.map(function (x, i) {
            return s.jsx("p", { className: "fr-p", children: x }, i);
          })
        })
      ]
    });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "الخصوصية" }),
          s.jsx("h1", { className: "fr-h1", children: "إيه اللي بناخده منك، وفين بيروح" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "مكتوبة بالعربي البسيط، من غير كلام قانوني. آخر تحديث: 20 ديسمبر 2026."
          })
        ]
      }),
      sec("إيه اللي بيتخزن على جهازك", [
        "تقدّمك: الوحدات اللي بدأتها، ومراحلها، ونتايج الاختبارات، والأيام اللي دخلت فيها.",
        "المراجعة المتباعدة: الكلمات والعناصر اللي محتاجة ترجع لك، وميعادها.",
        "دفتر الغلطات: الأسئلة اللي غلطت فيها والإجابة الصح.",
        "مسودات الكتابة الحرة، ومحاولات تدريب النطق، ونتايج تقييم المهارات.",
        "كل ده متخزن في localStorage في المتصفح اللي بتفتح بيه."
      ]),
      sec("لو دخلت بحساب", [
        "بنحفظ إيميلك، والباسورد مش بيتخزن كنص عادي: بيتخزن في صورة تجزئة آمنة باستخدام bcrypt — إحنا نفسنا مش بنشوف الباسورد.",
        "الاسم الأول والأخير ورقم التليفون لو كتبتهم بنفسك في صفحة «حسابي». مش مطلوبين للدخول.",
        "تقدّمك ونتايجك وآخر دخول وآخر نشاط، عشان تقدمك يفضل معاك لو غيّرت المتصفح أو الجهاز.",
        "مكان التخزين: قاعدة بيانات على Vercel (خدمة KV). الاشتراك على Vercel، والوصول مقفول على صاحب المنصة.",
        "لو سبت الحساب من غير استخدام، بياناتك بتفضل زي ما هي لحد ما تطلب مسحها."
      ]),
      sec("الصوت", [
        "تسجيل الصوت في صفحة «سجّل صوتك» بيتم جوّه المتصفح نفسه.",
        "التسجيل مش بيتبعت لأي خادم، ومش بيتخزن عندنا، وبيتمسح أول ما تقفل الصفحة.",
        "مفيش تحليل صوتي تلقائي ولا تصحيح نطق آلي: اللي بيتحسب هو اللي إنت نفسك بتقوله عن نفسك بعد ما تسمع التسجيل.",
        "مفيش أي خدمة خارجية بتسمع تسجيلك."
      ]),
      sec("اللي مش بنعمله", [
        "مفيش تحليلات خارجية ولا تتبع ولا إعلانات ولا بيكسلات من مواقع تانية.",
        "مفيش بيع أو تأجير لأي بيانات، ومفيش مشاركة مع أي طرف تالت لأغراض تسويق.",
        "مفيش قراءة لبياناتك من حسابات تانية: كل طالب بيشوف تقدّمه هو بس."
      ]),
      sec("مين بيشوف بياناتك", [
        "إنت، وصاحب المنصة (وصول إداري لصيانة الحسابات والأعطال).",
        "مفيش طالب تاني بيقدر يشوف اسمك أو تقدمك.",
        "المحتوى اللي بتكتبه في التدريبات بيفضل على جهازك، مش في حسابك."
      ]),
      sec("إزاي تمسح بياناتك", [
        "من جوه المنصة: صفحة «تقدّمي» فيها زر «ابدأ من الأول» بيمسح تقدمك من المتصفح.",
        "من المتصفح: امسح بيانات الموقع (Clear site data) وده بيمسح كل حاجة محفوظة على جهازك.",
        "لمسح الحساب نفسه (الإيميل والاسم والرقم والتقدم على الخادم): ابعت طلب لصاحب المنصة من نفس القناة اللي بتدخل بيها، وهنمسح الحساب خلال 7 أيام."
      ]),
      sec("لو حصل تغيير", [
        "أي تغيير في الصفحة دي بيتكتب في سجل التحديثات قبل ما ينزل.",
        "لو أضفنا نوع بيانات جديد، هنقول هنا إيه هو وليه، قبل ما نستخدمه."
      ])
    ]
  });
}
function PleoTerms() {
  const sec = (t, items) =>
    s.jsxs("section", {
      className: "fr-section",
      children: [
        s.jsx("h2", { className: "fr-h2", children: t }),
        s.jsx("div", {
          className: "fr-card",
          children: items.map(function (x, i) {
            return s.jsx("p", { className: "fr-p", children: x }, i);
          })
        })
      ]
    });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "الشروط" }),
          s.jsx("h1", { className: "fr-h1", children: "شروط استخدام بسيطة" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "مكتوبة بلغة واضحة. آخر تحديث: 20 ديسمبر 2026."
          })
        ]
      }),
      sec("المنصة بتقدّم إيه", [
        "Parléo منصة تعليم فرنساوي بالعربي المصري، محتواها مكتوب لمساعدتك تبدأ من الصفر.",
        "المحتوى الحالي بيغطي مستوى A1 (الوحدات 1–19). اللي بعده لسه قيد التطوير وبيظهر في المنصة كده.",
        "المحتوى للتعلم الشخصي. تقدر تستخدمه في بيتك أو شغلك، بس مش من حقك تبيعه أو تنشره كأنه بتاعك."
      ]),
      sec("الشهادة ومستوى المنهج", [
        "Parléo مش جهة مانحة شهادات، ومش مركز امتحانات معتمد، ومش بديل عن DELF أو DALF.",
        "DELF وDALF شهادات رسمية بتتاخد من مراكز معتمدة من السفارة الفرنسية (Institut français)، والمنصة مش بتصدرها ولا بتتوسط فيها.",
        "الاختبارات هنا للتدريب بس: بتقولك إنت فين في المنهج، مش بتديك مستوى رسمي.",
        "مفيش ضمان إنك توصل لمستوى معين أو تعدّي امتحان رسمي. النتيجة بتعتمد على تمرينك إنت."
      ]),
      sec("استخدامك للمنصة", [
        "متحاولش تعطّل الموقع أو تسيء استخدامه، ومتحاولش تدخل على حساب حد تاني.",
        "الصفحات والملفات بتتحدّث من وقت للتاني، فممكن تلاقي حاجة اتغيرت. التغييرات بتتسجل في سجل التحديثات."
      ]),
      sec("الدفع والاسترداد", [
        "الدفع بيتم بتحويل إنستا باي على 01117152563، والتفعيل يدوي بعد صورة التحويل على واتساب.",
        "مفيش بيانات كارت بتتاخد على المنصة، والسعر وسياسة الاسترداد منشورين قبل أي تحويل.",
        "دفعة واحدة للمستوى كامل، والتفعيل يدوي على نفس الإيميل بعد التحويل، والوصول بيفضل مفتوح من غير تاريخ انتهاء.",
        "الاسترداد الكامل خلال 14 يوم من التحويل، وتفاصيله في صفحة الاسترداد."
      ]),
      sec("الدعم", [
        "في الفترة دي، أي مشكلة أو تصحيح محتوى بيتبعت لصاحب المنصة مباشرة، وبنرد في أقرب وقت."
      ]),
      sec("بياناتك", [
        "تفاصيل إيه اللي بناخده منك موجودة في صفحة الخصوصية، وهي جزء من الشروط دي."
      ]),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsxs("div", {
            className: "fr-row",
            children: [
              s.jsx(M, { className: "fr-btn", to: "/privacy", children: "صفحة الخصوصية" }),
              s.jsx(M, { className: "fr-btn", to: "/refund", children: "سياسة الاسترداد" }),
              s.jsx(M, { className: "fr-btn", to: "/changelog", children: "سجل التحديثات" })
            ]
          })
        ]
      })
    ]
  });
}
function PleoAbout() {
  const sec = (t, items) =>
    s.jsxs("section", {
      className: "fr-section",
      children: [
        s.jsx("h2", { className: "fr-h2", children: t }),
        s.jsx("div", {
          className: "fr-card",
          children: items.map(function (x, i) {
            return s.jsx("p", { className: "fr-p", children: x }, i);
          })
        })
      ]
    });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "عن المنصة" }),
          s.jsx("h1", { className: "fr-h1", children: "عن المنصة" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "منصة فرنساوي بالعربي المصري، مكتوبة ومراجَعة قبل النشر، والتعديلات الكبيرة بتتسجّل في سجل التحديثات بتاريخها."
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("h2", { className: "fr-h2", children: "مين ورا Parléo" }),
          s.jsxs("div", {
            className: "fr-card",
            children: [
              s.jsx("p", { className: "fr-p", children: "Parléo منصة مستقلة، شغل شخصي: المحتوى والتطوير والمراجعة بيتعملوا بواحد مش بفريق أو بشركة كبيرة." }),
              s.jsx("p", { className: "fr-p", children: "مفيش هنا أي وعد بشهادة معتمدة: المنصة مش جهة مانحة ولا مركز امتحانات، والشهادات الرسمية للفرنساوي (DELF وDALF) بتتاخد من مراكز معتمدة من Institut français." }),
              s.jsx("p", { className: "fr-p", style: { border: "1px dashed #2563eb", borderRadius: "10px", padding: "10px 12px", background: "#eff6ff", fontWeight: 700 }, children: "الاسم / الجهة المسؤولة: [لسه مش محدد — يتكتب هنا]" })
            ]
          })
        ]
      }),
      sec("المنصة دي إيه", [
        "Parléo بتعلّم الفرنساوي لمصريين بيبدأوا من الصفر، بشرح بالعربي المصري وبمنهج مرتب على وحدات.",
        "كل وحدة: فيديو شرح، كلمات وجمل بالنطق، تدريبات، قراءة، واجب، وملخص. والاختبار في آخر الوحدة.",
        "المحتوى الحالي مستوى A1 (19 وحدة). اللي بعده بيتضاف تدريجيًا وبيظهر في المنصة إنه قيد التطوير."
      ]),
      sec("إزاي بيتعمل المحتوى", [
        "الدروس بتتكتب على المنصة نفسها، وكل كلمة وقاعدة فرنسية بتتراجع قبل النشر.",
        "المراجعة بتغطي الفرنساوي نفسه: الكلمات، النطق بالـIPA، والقواعد — والقواعد اللي اتراجعت ليها مصادرها مفتوحة تحت كل مجموعة في صفحة القواعد.",
        "الصوت بيتسجل ويتسمع ويتقارن بالنطق الصح قبل ما يتحط في الدرس.",
        "أي تعديل بعد النشر بيتسجل في سجل التحديثات بتاريخه."
      ]),
      sec("إزاي بنراجع", [
        "كل وحدة بتتكتب، بتتراجع لغويًا، وبتتجرب على المنصة (الصوت، التدريبات، الاختبار) قبل النشر.",
        "الأخطاء اللي بتوصلنا من الطلبة بتتصلّح وبتتسجل في سجل التحديثات بتاريخها.",
        "المحتوى بيتكتب ويتشيّك لغويًا قبل النشر، وأي تصحيح بيوصلنا بيتسجّل في سجل التحديثات."
      ]),
      sec("حدود المنهج", [
        "المنصة بتغطي A1 في النسخة الحالية، ومش جهة مانحة لشهادات DELF أو DALF، ومفيش شهادة معتمدة بتتصدر من هنا.",
        "الاختبارات هنا للتدريب وتحديد نقطة البداية، مش بديل عن امتحان رسمي."
      ]),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsxs("div", {
            className: "fr-row",
            children: [
              s.jsx(M, { className: "fr-btn fr-btn-primary", to: "/course", children: "شوف المنهج" }),
              s.jsx(M, { className: "fr-btn", to: "/changelog", children: "سجل التحديثات" }),
              s.jsx(M, { className: "fr-btn", to: "/refund", children: "الاسترداد" })
            ]
          })
        ]
      })
    ]
  });
}
function PleoRefund() {
  const sec = (t, items) =>
    s.jsxs("section", {
      className: "fr-section",
      children: [
        s.jsx("h2", { className: "fr-h2", children: t }),
        s.jsx("div", {
          className: "fr-card",
          children: items.map(function (x, i) {
            return s.jsx("p", { className: "fr-p", children: x }, i);
          })
        })
      ]
    });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "الاسترداد" }),
          s.jsx("h1", { className: "fr-h1", children: "سياسة الاسترداد" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "آخر تحديث: 20 ديسمبر 2026."
          })
        ]
      }),
      sec("دلوقتي", [
        "الدفع بيتم بتحويل إنستا باي على 01117152563، والتفعيل يدوي بعد ما تبعت صورة التحويل على واتساب.",
        "مفيش بيانات كارت بتتاخد هنا، ومفيش تجديد تلقائي."
      ]),
      sec("لو حوّلت", [
        "السعر مكتوب قبل أي تحويل: " + PLEO_PRICE() + " جنيه للمستوى الكامل، وأول درس مجاني.",
        "دفعة واحدة بس: مفيش اشتراك شهري، مفيش تجديد تلقائي، ومفيش أي خصم تاني بعد كده.",
        "بعد التحويل، ابعت صورة التحويل على واتساب، والتفعيل يدوي على نفس الإيميل اللي سجلت بيه. الوصول للمستوى كامل بيفضل مفتوح من غير تاريخ انتهاء.",
        "استرداد كامل خلال 14 يوم من التحويل، من غير أسئلة."
      ]),
      sec("إزاي تطلب استرداد", [
        "ابعت على واتساب 01117152563 واكتب إنك عايز استرداد، ومعاك صورة التحويل.",
        "بنرد على طلبات الاسترداد خلال 3 أيام عمل، والفلوس بترجع على نفس وسيلة الدفع."
      ]),
      sec("إيه اللي مش بنعمله", [
        "مفيش رسوم خفية، ومفيش خصم من غير ما تعرف، ومفيش بيع بيانات."
      ])
    ]
  });
}
function PleoChangelog() {
  const entry = (date, items) =>
    s.jsxs("section", {
      className: "fr-section",
      children: [
        s.jsx("h2", { className: "fr-h2", children: date }),
        s.jsx("div", {
          className: "fr-card",
          children: items.map(function (x, i) {
            return s.jsx("p", { className: "fr-p", children: x }, i);
          })
        })
      ]
    });
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "سجل التحديثات" }),
          s.jsx("h1", { className: "fr-h1", children: "كل تعديل في المحتوى، بتاريخه" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "بنكتب هنا أي تصحيح محتوى أو إضافة، عشان تعرف إيه اللي اتغير وإمتى. آخر تعديل مسجّل: 20 ديسمبر 2026."
          })
        ]
      }),
      entry("20 ديسمبر 2026", [
        "قواعد 1: قاعدة تأنيث الصفة اتكملت بكل الاستثناءات (facile → facile، heureux → heureuse، beau → belle، bon → bonne…).",
        "قواعد 10: اتضافت حالة mon / ton / son قبل الاسم المؤنث اللي يبدأ بمتحرك (mon amie، mon école).",
        "قواعد 13: مكان الصفة اتوضح بالتفصيل، مع الفرق بين un grand homme وun homme grand.",
        "درس 1: تصحيح شرح é وè — الفرق في درجة الانفتاح مش في الطول.",
        "صوت /ʒ/ اتضاف لجدول الأصوات ولكارت النطق في درس 1.",
        "صفحة القواعد: 4 كلمات لعلامات النهاية (nation، beauté، moment، voyage) بالنطق والمعنى، مع توضيح إنها علامات مش قاعدة.",
        "39 مقطع صوتي فرنسي حقيقي اتضاف، وصفحة القواعد بقت بتشغّل ملفات صوت بدل صوت المتصفح.",
        "قراءة الوحدة 1: 3 كلمات ناقصة اتضافت (je vais، je rentre، le samedi).",
        "الاختبارات: الاسم والوصف بقوا «اختبارات الوحدات» — 12 لـ 15 سؤال + 3 مراجعة.",
        "تحديد المستوى: اتوضح إنه على الوحدات 1–3، مش مستوى A1 كله.",
        "تنظيف نتايج الاختبارات القديمة اللي طولها مش طول الاختبار الحالي."
      ]),
      entry("19 ديسمبر 2026", [
        "صفحة «تقدّمي»: إصلاح تراكب شارة «مفتوح» على اسم الدرس، وتوحيد شكل قوائم الدروس.",
        "مدة كل حلقة اتكتبت على كارت الفيديو من الملف نفسه.",
        "شاشة بداية باللوجو، وأيقونات maskable للموبايل.",
        "تحديث المنصة بقى تلقائي من غير أي رسالة «فيه تحديث»."
      ])
    ]
  });
}
function pleoWhy(why, answer) {
  if (!why) return "";
  var a = answer || "";
  if (!a) return why;
  var fw = fe(why), fa = fe(a);
  if (fa && fw.indexOf(fa) === 0) {
    var rest = why.slice(a.length).replace(/^\s*[=\u060C,:\-]\s*/, "");
    if (rest.length > 3) return rest;
  }
  return why;
}
/* ==== فيديوهات الدروس: حط هنا لينك يوتيوب (أو معرّف الفيديو) لكل وحدة ====
   مثال: 1: "https://www.youtube.com/watch?v=XXXXXXXXXXX"  أو  "XXXXXXXXXXX"
   أو ملف مباشر: 1: "https://cdn.example.com/lesson-1.mp4"
   اللي مش موجود هنا بيظهر عليه «قيد التسجيل». */
window.PLEO_VIDEOS = {"1": "/video/v60084ebf12ad4a560d18-8479cbba.mp4", "1-words": "/video/v216fc0638704a71ba7e9-1c5b4da8.mp4", "2": "/video/v782894e5ab12a8eebc52-69660516.mp4", "3": "/video/v9e61e78272dda3fd80fb-607ff0ec.mp4", "4": "/video/vf5b456853eb41ebfa8c1-cefd299a.mp4", "5": "/video/vb5cafe6dc53466c7f49d-353c1e71.mp4", "6": "/video/v2c592f4e85b7d1705c7e-a45f4736.mp4", "7": "/video/v2c1fd0813b45c665a816-33fa78c7.mp4", "8": "/video/v684f2c20fc891e918fd6-dd83a9be.mp4", "9": "/video/va40404000db5a9a86e41-c59cf6d7.mp4", "10": "/video/v58e39c79bd82ef97e6a2-904faa29.mp4", "11": "/video/vb602f1bb68dc13e1a8cd-8ac723d3.mp4", "12": "/video/v945263053693d9db15be-ba77f15a.mp4", "13": "/video/vb7b2c9b399616c5541d6-24cb529a.mp4", "14": "/video/vcae81fac77fabb706bca-feb11e07.mp4", "15": "/video/v2cfcbeed7752ee8225d6-1a9874e6.mp4", "16": "/video/v6d0f2d176da33da1e4d0-e8edba7d.mp4", "17": "/video/v05abadba68ce9c76c547-0f30aeb3.mp4", "18": "/video/v18ca9c2831a58e203efb-6e888303.mp4", "19": "/video/va0c0e31fd022978e106f-b12cc523.mp4"};
window.PLEO_YT = {}; /* الوحدات 3 و12-19 مؤقتًا على الملف المحلي لحد ما يترفعوا بيوتيوب */
window.PLEO_YT_G = {"1. المذكر والمؤنث": "F5T-Psx-ZZk", "2. أدوات التعريف والتنكير": "U6n7-lmDR1s", "3. الضمائر": "WRzijp3gEfQ", "4. être و avoir (و il y a)": "yKzZ_zFtARI", "5. النفي": "pNCe5zbvvRM", "6. السؤال": "UeQKkCxaSR8", "7. تكوين الجملة": "C0DseeeDPWM", "8. الجمع": "kneCbF_mYkc", "9. الكمية (du / de la / de l' / des)": "J5IWipJKXmo", "11. الأمر": "B_5uvZudxSo"}; /* فيديوهات القواعد: مفتاح = عنوان القسم */ /* دروس ليها إمبد يوتيوب: { "1": "VIDEO_ID" } */
window.PLEO_VLEN = {"1": "9:54", "2": "8:34", "3": "7:38", "4": "8:22", "5": "9:14", "6": "9:45", "7": "7:50", "8": "7:44", "9": "8:26", "10": "8:56", "11": "8:46", "12": "8:28", "13": "8:50", "14": "8:26", "15": "8:18", "16": "7:42", "17": "7:04", "18": "7:29", "19": "7:42"};
window.PLEO_POSTERS = {"1": "/img/poster-1-e3fec324.jpg", "1-words": "/img/poster-1-words-1c849fce.jpg", "2": "/img/poster-2-f6c570f1.jpg", "3": "/img/poster-3-ea9a8e98.jpg", "4": "/img/poster-4-ce68d4ba.jpg", "5": "/img/poster-5-b8c9b534.jpg", "6": "/img/poster-6-205fc402.jpg", "7": "/img/poster-7-fb4d75b0.jpg", "8": "/img/poster-8-4cdea1d7.jpg", "9": "/img/poster-9-8189f636.jpg", "10": "/img/poster-10-ac9bcea0.jpg", "11": "/img/poster-11-3c5d526c.jpg", "12": "/img/poster-12-fe6a0031.jpg", "13": "/img/poster-13-1008b218.jpg", "14": "/img/poster-14-5be82514.jpg", "15": "/img/poster-15-b6462b1e.jpg", "16": "/img/poster-16-55617afa.jpg", "17": "/img/poster-17-e3e77cd7.jpg", "18": "/img/poster-18-df51189e.jpg", "19": "/img/poster-19-f101d2a3.jpg"};
/* ==== بيانات النطق: IPA + ملف صوت لكل كلمة ====
   الشكل: window.PLEO_PRON = { "salut": { ipa: "/sa.ly/", audio: "/audio/salut.mp3" } }
   القاعدة: لو IPA موجود والصوت ناقص (أو العكس) الكلمة تتحسب «قيد التسجيل» وميتعرضش نصف بيانات.
   خلي PLEO_PRON_READY = true أول ما الملفات توصل. */
window.PLEO_PRON = {
    "aimer": { ipa: "/ɛ.me/", audio: "/audio/aimer.mp3" },
    "américain / américaine": { ipa: "/a.me.ʁi.kɛ̃/ · /a.me.ʁi.kɛn/", audio: "/audio/americain-americaine.mp3" },
    "anglais / anglaise": { ipa: "/ɑ̃.ɡlɛ/ · /ɑ̃.ɡlɛz/", audio: "/audio/anglais-anglaise.mp3" },
    "au revoir": { ipa: "/o ʁə.vwaʁ/", audio: "/audio/au-revoir.mp3" },
    "blanc": { ipa: "/blɑ̃/", audio: "/audio/blanc.mp3" },
    "blanche": { ipa: "/blɑ̃ʃ/", audio: "/audio/blanche.mp3" },
    "bonjour": { ipa: "/bɔ̃.ʒuʁ/", audio: "/audio/bonjour.mp3" },
    "bonjour / bonsoir": { ipa: "/bɔ̃.ʒuʁ/ · /bɔ̃.swaʁ/", audio: "/audio/bonjour-bonsoir.mp3" },
    "bonne journée": { ipa: "/bɔn ʒuʁ.ne/", audio: "/audio/bonne-journee.mp3" },
    "bonsoir": { ipa: "/bɔ̃.swaʁ/", audio: "/audio/bonsoir.mp3" },
    "café": { ipa: "/ka.fe/", audio: "/audio/cafe.mp3" },
    "ce n'est pas": { ipa: "/sə nɛ pa/", audio: "/audio/ce-n-est-pas.mp3" },
    "cinq": { ipa: "/sɛ̃k/", audio: "/audio/cinq.mp3" },
    "combien": { ipa: "/kɔ̃.bjɛ̃/", audio: "/audio/combien.mp3" },
    "comment": { ipa: "/kɔ.mɑ̃/", audio: "/audio/comment.mp3" },
    "d'accord": { ipa: "/da.kɔʁ/", audio: "/audio/d-accord.mp3" },
    "d'où": { ipa: "/du/", audio: "/audio/d-ou.mp3" },
    "de l'eau": { ipa: "/də lo/", audio: "/audio/de-l-eau.mp3" },
    "de rien": { ipa: "/də ʁjɛ̃/", audio: "/audio/de-rien.mp3" },
    "demain": { ipa: "/də.mɛ̃/", audio: "/audio/demain.mp3" },
    "des cafés": { ipa: "/de ka.fe/", audio: "/audio/des-cafes.mp3" },
    "deux": { ipa: "/dø/", audio: "/audio/deux.mp3" },
    "dimanche": { ipa: "/di.mɑ̃ʃ/", audio: "/audio/dimanche.mp3" },
    "dix": { ipa: "/dis/", audio: "/audio/dix.mp3" },
    "dix-huit": { ipa: "/di.zɥit/", audio: "/audio/dix-huit.mp3" },
    "douze": { ipa: "/duz/", audio: "/audio/douze.mp3" },
    "du fromage": { ipa: "/dy fʁɔ.maʒ/", audio: "/audio/du-fromage.mp3" },
    "du pain": { ipa: "/dy pɛ̃/", audio: "/audio/du-pain.mp3" },
    "elle est": { ipa: "/ɛ.lɛ/", audio: "/audio/elle-est.mp3" },
    "en Égypte": { ipa: "/ɑ̃.n‿e.ʒipt/", audio: "/audio/en-egypte.mp3" },
    "enchanté": { ipa: "/ɑ̃.ʃɑ̃.te/", audio: "/audio/enchante.mp3" },
    "est-ce que": { ipa: "/ɛs.kə/", audio: "/audio/est-ce-que.mp3" },
    "et demie": { ipa: "/e də.mi/", audio: "/audio/et-demie.mp3" },
    "français": { ipa: "/fʁɑ̃.sɛ/", audio: "/audio/francais.mp3" },
    "français / française": { ipa: "/fʁɑ̃.sɛ/ · /fʁɑ̃.sɛz/", audio: "/audio/francais-francaise.mp3" },
    "garçon": { ipa: "/ɡaʁ.sɔ̃/", audio: "/audio/garcon.mp3" },
    "grand": { ipa: "/ɡʁɑ̃/", audio: "/audio/grand.mp3" },
    "grande": { ipa: "/ɡʁɑ̃d/", audio: "/audio/grande.mp3" },
    "habiter": { ipa: "/a.bi.te/", audio: "/audio/habiter.mp3" },
    "huit": { ipa: "/ɥit/", audio: "/audio/huit.mp3" },
    "il est": { ipa: "/i.lɛ/", audio: "/audio/il-est.mp3" },
    "il est sept heures": { ipa: "/i.lɛ sɛ.t‿œʁ/", audio: "/audio/il-est-sept-heures.mp3" },
    "il n'aime pas": { ipa: "/il nɛm pa/", audio: "/audio/il-n-aime-pas.mp3" },
    "il ne parle pas": { ipa: "/il nə paʁl pa/", audio: "/audio/il-ne-parle-pas.mp3" },
    "ils parlent": { ipa: "/il paʁl/", audio: "/audio/ils-parlent.mp3" },
    "j'ai": { ipa: "/ʒe/", audio: "/audio/j-ai.mp3" },
    "j'aime": { ipa: "/ʒɛm/", audio: "/audio/j-aime.mp3" },
    "j'habite": { ipa: "/ʒa.bit/", audio: "/audio/j-habite.mp3" },
    "je m'appelle": { ipa: "/ʒə ma.pɛl/", audio: "/audio/je-m-appelle.mp3" },
    "je n'ai pas": { ipa: "/ʒə nɛ pa/", audio: "/audio/je-n-ai-pas.mp3" },
    "je ne parle pas": { ipa: "/ʒə nə paʁl pa/", audio: "/audio/je-ne-parle-pas.mp3" },
    "je ne sais pas": { ipa: "/ʒə nə sɛ pa/", audio: "/audio/je-ne-sais-pas.mp3" },
    "je ne suis pas": { ipa: "/ʒə nə sɥi pa/", audio: "/audio/je-ne-suis-pas.mp3" },
    "je parle": { ipa: "/ʒə paʁl/", audio: "/audio/je-parle.mp3" },
    "je suis": { ipa: "/ʒə sɥi/", audio: "/audio/je-suis.mp3" },
    "je voudrais": { ipa: "/ʒə vu.dʁɛ/", audio: "/audio/je-voudrais.mp3" },
    "jeudi": { ipa: "/ʒø.di/", audio: "/audio/jeudi.mp3" },
    "joli": { ipa: "/ʒɔ.li/", audio: "/audio/joli.mp3" },
    "jolie": { ipa: "/ʒɔ.li/", audio: "/audio/jolie.mp3" },
    "l'addition": { ipa: "/la.di.sjɔ̃/", audio: "/audio/l-addition.mp3" },
    "l'aide": { ipa: "/lɛd/", audio: "/audio/l-aide.mp3" },
    "l'ami": { ipa: "/la.mi/", audio: "/audio/l-ami.mp3" },
    "l'appartement": { ipa: "/la.paʁ.tə.mɑ̃/", audio: "/audio/l-appartement.mp3" },
    "l'appel": { ipa: "/la.pɛl/", audio: "/audio/l-appel.mp3" },
    "l'argent": { ipa: "/laʁ.ʒɑ̃/", audio: "/audio/l-argent.mp3" },
    "l'eau": { ipa: "/lo/", audio: "/audio/l-eau.mp3" },
    "l'hôtel": { ipa: "/lo.tɛl/", audio: "/audio/l-hotel.mp3" },
    "l'ordonnance": { ipa: "/lɔʁ.dɔ.nɑ̃s/", audio: "/audio/l-ordonnance.mp3" },
    "l'école": { ipa: "/le.kɔl/", audio: "/audio/l-ecole.mp3" },
    "la France": { ipa: "/la fʁɑ̃s/", audio: "/audio/la-france.mp3" },
    "la banque": { ipa: "/la bɑ̃k/", audio: "/audio/la-banque.mp3" },
    "la caisse": { ipa: "/la kɛs/", audio: "/audio/la-caisse.mp3" },
    "la carte": { ipa: "/la kaʁt/", audio: "/audio/la-carte.mp3" },
    "la chaise": { ipa: "/la ʃɛz/", audio: "/audio/la-chaise.mp3" },
    "la chambre": { ipa: "/la ʃɑ̃bʁ/", audio: "/audio/la-chambre.mp3" },
    "la chemise": { ipa: "/la ʃə.miz/", audio: "/audio/la-chemise.mp3" },
    "la cuisine": { ipa: "/la kɥi.zin/", audio: "/audio/la-cuisine.mp3" },
    "la douleur": { ipa: "/la du.lœʁ/", audio: "/audio/la-douleur.mp3" },
    "la famille": { ipa: "/la fa.mij/", audio: "/audio/la-famille.mp3" },
    "la femme": { ipa: "/la fam/", audio: "/audio/la-femme.mp3" },
    "la fenêtre": { ipa: "/la fə.nɛtʁ/", audio: "/audio/la-fenetre.mp3" },
    "la fille": { ipa: "/la fij/", audio: "/audio/la-fille.mp3" },
    "la gare": { ipa: "/la ɡaʁ/", audio: "/audio/la-gare.mp3" },
    "la grand-mère": { ipa: "/la ɡʁɑ̃.mɛʁ/", audio: "/audio/la-grand-mere.mp3" },
    "la lecture": { ipa: "/la lɛk.tyʁ/", audio: "/audio/la-lecture.mp3" },
    "la maison": { ipa: "/la mɛ.zɔ̃/", audio: "/audio/la-maison.mp3" },
    "la marche": { ipa: "/la maʁʃ/", audio: "/audio/la-marche.mp3" },
    "la musique": { ipa: "/la my.zik/", audio: "/audio/la-musique.mp3" },
    "la mère": { ipa: "/la mɛʁ/", audio: "/audio/la-mere.mp3" },
    "la natation": { ipa: "/la na.ta.sjɔ̃/", audio: "/audio/la-natation.mp3" },
    "la pharmacie": { ipa: "/la faʁ.ma.si/", audio: "/audio/la-pharmacie.mp3" },
    "la photo": { ipa: "/la fɔ.to/", audio: "/audio/la-photo.mp3" },
    "la pointure": { ipa: "/la pwɛ̃.tyʁ/", audio: "/audio/la-pointure.mp3" },
    "la porte": { ipa: "/la pɔʁt/", audio: "/audio/la-porte.mp3" },
    "la poste": { ipa: "/la pɔst/", audio: "/audio/la-poste.mp3" },
    "la rue": { ipa: "/la ʁy/", audio: "/audio/la-rue.mp3" },
    "la salle de bain": { ipa: "/la sal də bɛ̃/", audio: "/audio/la-salle-de-bain.mp3" },
    "la signature": { ipa: "/la si.ɲa.tyʁ/", audio: "/audio/la-signature.mp3" },
    "la station": { ipa: "/la sta.sjɔ̃/", audio: "/audio/la-station.mp3" },
    "la sœur": { ipa: "/la sœʁ/", audio: "/audio/la-s-ur.mp3" },
    "la table": { ipa: "/la tabl/", audio: "/audio/la-table.mp3" },
    "la taille": { ipa: "/la taj/", audio: "/audio/la-taille.mp3" },
    "la viande": { ipa: "/la vjɑ̃d/", audio: "/audio/la-viande.mp3" },
    "la ville": { ipa: "/la vil/", audio: "/audio/la-ville.mp3" },
    "le / la / les": { ipa: "/lə/ · /la/ · /le/", audio: "/audio/le-la-les.mp3" },
    "le dessin": { ipa: "/lə de.sɛ̃/", audio: "/audio/le-dessin.mp3" },
    "le film": { ipa: "/lə film/", audio: "/audio/le-film.mp3" },
    "le fils": { ipa: "/lə fis/", audio: "/audio/le-fils.mp3" },
    "le football": { ipa: "/lə fut.bol/", audio: "/audio/le-football.mp3" },
    "le formulaire": { ipa: "/lə fɔʁ.my.lɛʁ/", audio: "/audio/le-formulaire.mp3" },
    "le frigo": { ipa: "/lə fʁi.ɡo/", audio: "/audio/le-frigo.mp3" },
    "le fromage": { ipa: "/lə fʁɔ.maʒ/", audio: "/audio/le-fromage.mp3" },
    "le frère": { ipa: "/lə fʁɛʁ/", audio: "/audio/le-frere.mp3" },
    "le grand-père": { ipa: "/lə ɡʁɑ̃.pɛʁ/", audio: "/audio/le-grand-pere.mp3" },
    "le jeu": { ipa: "/lə ʒø/", audio: "/audio/le-jeu.mp3" },
    "le lait": { ipa: "/lə lɛ/", audio: "/audio/le-lait.mp3" },
    "le lit": { ipa: "/lə li/", audio: "/audio/le-lit.mp3" },
    "le livre": { ipa: "/lə livʁ/", audio: "/audio/le-livre.mp3" },
    "le magasin": { ipa: "/lə ma.ɡa.zɛ̃/", audio: "/audio/le-magasin.mp3" },
    "le marché": { ipa: "/lə maʁ.ʃe/", audio: "/audio/le-marche.mp3" },
    "le mari": { ipa: "/lə ma.ʁi/", audio: "/audio/le-mari.mp3" },
    "le matin": { ipa: "/lə ma.tɛ̃/", audio: "/audio/le-matin.mp3" },
    "le menu": { ipa: "/lə mə.ny/", audio: "/audio/le-menu.mp3" },
    "le message": { ipa: "/lə mɛ.saʒ/", audio: "/audio/le-message.mp3" },
    "le médecin": { ipa: "/lə med.sɛ̃/", audio: "/audio/le-medecin.mp3" },
    "le pain": { ipa: "/lə pɛ̃/", audio: "/audio/le-pain.mp3" },
    "le pantalon": { ipa: "/lə pɑ̃.ta.lɔ̃/", audio: "/audio/le-pantalon.mp3" },
    "le poisson": { ipa: "/lə pwa.sɔ̃/", audio: "/audio/le-poisson.mp3" },
    "le poulet": { ipa: "/lə pu.lɛ/", audio: "/audio/le-poulet.mp3" },
    "le prix": { ipa: "/lə pʁi/", audio: "/audio/le-prix.mp3" },
    "le père": { ipa: "/lə pɛʁ/", audio: "/audio/le-pere.mp3" },
    "le rendez-vous": { ipa: "/lə ʁɑ̃.de.vu/", audio: "/audio/le-rendez-vous.mp3" },
    "le riz": { ipa: "/lə ʁi/", audio: "/audio/le-riz.mp3" },
    "le salon": { ipa: "/lə sa.lɔ̃/", audio: "/audio/le-salon.mp3" },
    "le sel": { ipa: "/lə sɛl/", audio: "/audio/le-sel.mp3" },
    "le soir": { ipa: "/lə swaʁ/", audio: "/audio/le-soir.mp3" },
    "le sport": { ipa: "/lə spɔʁ/", audio: "/audio/le-sport.mp3" },
    "le sucre": { ipa: "/lə sykʁ/", audio: "/audio/le-sucre.mp3" },
    "le supermarché": { ipa: "/lə sy.pɛʁ.maʁ.ʃe/", audio: "/audio/le-supermarche.mp3" },
    "le travail": { ipa: "/lə tʁa.vaj/", audio: "/audio/le-travail.mp3" },
    "le téléphone": { ipa: "/lə te.le.fɔn/", audio: "/audio/le-telephone.mp3" },
    "le voyage": { ipa: "/lə vwa.jaʒ/", audio: "/audio/le-voyage.mp3" },
    "le vélo": { ipa: "/lə ve.lo/", audio: "/audio/le-velo.mp3" },
    "le vêtement": { ipa: "/lə vɛt.mɑ̃/", audio: "/audio/le-vetement.mp3" },
    "les fruits": { ipa: "/le fʁɥi/", audio: "/audio/les-fruits.mp3" },
    "les livres": { ipa: "/le livʁ/", audio: "/audio/les-livres.mp3" },
    "les légumes": { ipa: "/le le.ɡym/", audio: "/audio/les-legumes.mp3" },
    "les parents": { ipa: "/le pa.ʁɑ̃/", audio: "/audio/les-parents.mp3" },
    "les soldes": { ipa: "/le sɔld/", audio: "/audio/les-soldes.mp3" },
    "libre": { ipa: "/libʁ/", audio: "/audio/libre.mp3" },
    "lundi": { ipa: "/lœ̃.di/", audio: "/audio/lundi.mp3" },
    "mardi": { ipa: "/maʁ.di/", audio: "/audio/mardi.mp3" },
    "merci": { ipa: "/mɛʁ.si/", audio: "/audio/merci.mp3" },
    "mercredi": { ipa: "/mɛʁ.kʁə.di/", audio: "/audio/mercredi.mp3" },
    "midi": { ipa: "/mi.di/", audio: "/audio/midi.mp3" },
    "minuit": { ipa: "/mi.nɥi/", audio: "/audio/minuit.mp3" },
    "ne … pas": { ipa: "/nə … pa/", audio: "/audio/ne-pas.mp3" },
    "neuf": { ipa: "/nœf/", audio: "/audio/neuf.mp3" },
    "noir": { ipa: "/nwaʁ/", audio: "/audio/noir.mp3" },
    "noire": { ipa: "/nwaʁ/", audio: "/audio/noire.mp3" },
    "nous parlons": { ipa: "/nu paʁ.lɔ̃/", audio: "/audio/nous-parlons.mp3" },
    "onze": { ipa: "/ɔ̃z/", audio: "/audio/onze.mp3" },
    "où": { ipa: "/u/", audio: "/audio/ou.mp3" },
    "parce que": { ipa: "/paʁs.kə/", audio: "/audio/parce-que.mp3" },
    "parler": { ipa: "/paʁ.le/", audio: "/audio/parler.mp3" },
    "petit": { ipa: "/pə.ti/", audio: "/audio/petit.mp3" },
    "petite": { ipa: "/pə.tit/", audio: "/audio/petite.mp3" },
    "pourquoi": { ipa: "/puʁ.kwa/", audio: "/audio/pourquoi.mp3" },
    "professeur": { ipa: "/pʁɔ.fe.sœʁ/", audio: "/audio/professeur.mp3" },
    "près d'ici": { ipa: "/pʁɛ di.si/", audio: "/audio/pres-d-ici.mp3" },
    "qu'est-ce que": { ipa: "/kɛs.kə/", audio: "/audio/qu-est-ce-que.mp3" },
    "quand": { ipa: "/kɑ̃/", audio: "/audio/quand.mp3" },
    "quatre": { ipa: "/katʁ/", audio: "/audio/quatre.mp3" },
    "qui": { ipa: "/ki/", audio: "/audio/qui.mp3" },
    "quoi": { ipa: "/kwa/", audio: "/audio/quoi.mp3" },
    "s'il vous plaît": { ipa: "/sil vu plɛ/", audio: "/audio/s-il-vous-plait.mp3" },
    "salut": { ipa: "/sa.ly/", audio: "/audio/salut.mp3" },
    "samedi": { ipa: "/sam.di/", audio: "/audio/samedi.mp3" },
    "sept": { ipa: "/sɛt/", audio: "/audio/sept.mp3" },
    "six": { ipa: "/sis/", audio: "/audio/six.mp3" },
    "tout": { ipa: "/tu/", audio: "/audio/tout.mp3" },
    "tout droit": { ipa: "/tu dʁwa/", audio: "/audio/tout-droit.mp3" },
    "travailler": { ipa: "/tʁa.va.je/", audio: "/audio/travailler.mp3" },
    "trois": { ipa: "/tʁwa/", audio: "/audio/trois.mp3" },
    "tu": { ipa: "/ty/", audio: "/audio/tu.mp3" },
    "tu es": { ipa: "/ty ɛ/", audio: "/audio/tu-es.mp3" },
    "tu ne parles pas": { ipa: "/ty nə paʁl pa/", audio: "/audio/tu-ne-parles-pas.mp3" },
    "tu parles": { ipa: "/ty paʁl/", audio: "/audio/tu-parles.mp3" },
    "un": { ipa: "/œ̃/", audio: "/audio/un.mp3" },
    "un café": { ipa: "/œ̃ ka.fe/", audio: "/audio/un-cafe.mp3" },
    "un homme": { ipa: "/œ̃.n‿ɔm/", audio: "/audio/un-homme.mp3" },
    "un livre": { ipa: "/œ̃ livʁ/", audio: "/audio/un-livre.mp3" },
    "un plat": { ipa: "/œ̃ pla/", audio: "/audio/un-plat.mp3" },
    "un sandwich": { ipa: "/œ̃ sɑ̃.dwitʃ/", audio: "/audio/un-sandwich.mp3" },
    "un thé": { ipa: "/œ̃ te/", audio: "/audio/un-the.mp3" },
    "une": { ipa: "/yn/", audio: "/audio/une.mp3" },
    "une femme": { ipa: "/yn fam/", audio: "/audio/une-femme.mp3" },
    "une heure": { ipa: "/yn œʁ/", audio: "/audio/une-heure.mp3" },
    "une livre égyptienne": { ipa: "/yn livʁ e.ʒip.sjɛn/", audio: "/audio/une-livre-egyptienne.mp3" },
    "une minute": { ipa: "/yn mi.nyt/", audio: "/audio/une-minute.mp3" },
    "une porte": { ipa: "/yn pɔʁt/", audio: "/audio/une-porte.mp3" },
    "une table": { ipa: "/yn tabl/", audio: "/audio/une-table.mp3" },
    "vendredi": { ipa: "/vɑ̃.dʁə.di/", audio: "/audio/vendredi.mp3" },
    "vieille": { ipa: "/vjɛj/", audio: "/audio/vieille.mp3" },
    "vieux": { ipa: "/vjø/", audio: "/audio/vieux.mp3" },
    "vous": { ipa: "/vu/", audio: "/audio/vous.mp3" },
    "vous parlez": { ipa: "/vu paʁ.le/", audio: "/audio/vous-parlez.mp3" },
    "à bientôt": { ipa: "/a bjɛ̃.to/", audio: "/audio/a-bientot.mp3" },
    "à droite": { ipa: "/a dʁwat/", audio: "/audio/a-droite.mp3" },
    "à gauche": { ipa: "/a ɡoʃ/", audio: "/audio/a-gauche.mp3" },
    "égyptien / égyptienne": { ipa: "/e.ʒip.sjɛ̃/ · /e.ʒip.sjɛn/", audio: "/audio/egyptien-egyptienne.mp3" },
    "étudiant / étudiante": { ipa: "/e.ty.djɑ̃/ · /e.ty.djɑ̃t/", audio: "/audio/etudiant-etudiante.mp3" },
    "étudier": { ipa: "/e.ty.dje/", audio: "/audio/etudier.mp3" }
  };
window.PLEO_PRON_READY = true;
function pleoPron(fr) {
  if (!window.PLEO_PRON_READY) return null;
  var m = window.PLEO_PRON || {};
  var e = m[fr] || m[String(fr).toLowerCase()];
  if (!e || !e.ipa || !e.audio) return null;
  return e;
}
function PleoVideo({ n }) {
  var pleoVState = R.useState("idle"), pleoVst = pleoVState[0], pleoVset = pleoVState[1];
  var pleoVTry = R.useState(0), pleoVtry = pleoVTry[0], pleoVretry = pleoVTry[1];
  var src = (window.PLEO_VIDEOS || {})[n];
  if (!src) return null;
  var yt = (window.PLEO_YT || {})[n];
  if (yt) {
    var ytId = String(yt).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
    var yId = ytId ? ytId[1] : String(yt);
    return s.jsxs(s.Fragment, {
      children: [
        s.jsx("div", {
          className: "fr-videowrap",
          style: { position: "relative", width: "100%", paddingTop: "56.25%", marginTop: "10px", borderRadius: "12px", overflow: "hidden", background: "#ffffff" },
          children: s.jsx("iframe", {
            src: "https://www.youtube-nocookie.com/embed/" + yId + "?rel=0&modestbranding=1&playsinline=1",
            title: "فيديو الدرس",
            loading: "lazy",
            allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen",
            allowFullScreen: !0,
            style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }
          })
        }),
        s.jsx("p", { className: "fr-muted fr-small", style: { margin: "6px 0 0" }, children: [
          "الفيديو مش شغّال؟ ",
          s.jsx("a", { href: src, target: "_blank", rel: "noopener", style: { textDecoration: "underline" }, children: "شغّله من ملف الدرس" })
        ] })
      ]
    });
  }
  var m = String(src).match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{11})/);
  var id = m ? m[1] : (/^[A-Za-z0-9_-]{11}$/.test(String(src)) ? String(src) : null);
  if (id)
    return s.jsx("div", {
      className: "fr-videowrap",
      style: { position: "relative", width: "100%", paddingTop: "56.25%", marginTop: "10px", borderRadius: "12px", overflow: "hidden", background: "#ffffff" },
      children: s.jsx("iframe", {
        src: "https://www.youtube-nocookie.com/embed/" + id + "?rel=0&modestbranding=1&playsinline=1",
        title: "فيديو الدرس",
        loading: "lazy",
        allow: "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen",
        allowFullScreen: !0,
        style: { position: "absolute", inset: 0, width: "100%", height: "100%", border: 0 }
      })
    });
  return s.jsxs("div", {
    children: [
      pleoVst === "error"
        ? s.jsxs("div", {
            className: "fr-note",
            style: { marginTop: "10px" },
            children: [
              s.jsx("strong", { children: "الفيديو مش بيتحمّل دلوقتي" }),
              s.jsx("span", { className: "fr-muted fr-small", children: "اتأكد من النت وجرّب تاني. لو المشكلة كمّلت، افتح الملف مباشرة." }),
              s.jsxs("div", { className: "fr-row", style: { gap: "8px", marginTop: "8px", flexWrap: "wrap" }, children: [
                s.jsx("button", {
                  type: "button",
                  className: "fr-btn fr-btn-small",
                  onClick: function () { pleoVset("idle"); pleoVretry(pleoVtry + 1); },
                  children: "إعادة المحاولة"
                }),
                s.jsx("a", { className: "fr-btn fr-btn-small", href: src, target: "_blank", rel: "noopener", children: "افتح الفيديو" })
              ] })
            ]
          })
        : null,
      pleoVst === "idle" || pleoVst === "loading"
        ? s.jsx("p", { className: "fr-muted fr-small", style: { margin: "8px 0 0" }, children: "بيحمّل الفيديو…" })
        : null,
      s.jsx("video", {
        key: "v" + pleoVtry,
        className: "fr-video-el" + (n === "1-words" ? " fr-video-portrait" : ""),
        controls: !0,
        playsInline: !0,
        preload: "metadata",
        poster: (window.PLEO_POSTERS || {})[n] || undefined,
        style: { marginTop: "10px", width: "100%", borderRadius: "12px" },
        src: src,
        onLoadedMetadata: function () { pleoVset("ready"); },
        onCanPlay: function () { pleoVset("ready"); },
        onError: function () { pleoVset("error"); }
      })
    ]
  });
}
function PleoWriting({ n }) {
  var KEY = "parleo-writing.v2." + n;
  var lesson = (typeof Z !== "undefined" ? Z : []).filter(function (L) { return L.n === n; })[0];
  var blocks = lesson && lesson.blocks ? lesson.blocks : [];
  var words = blocks.filter(function (b) { return b.kind === "words"; }).flatMap(function (b) { return b.words; });
  var dialogue = blocks.filter(function (b) { return b.kind === "dialogue"; }).flatMap(function (b) { return b.lines; });
  var __kw = words.map(function (w) { return w.fr; }).filter(function (f) { return f && f.indexOf(" ") < 0 && f.indexOf("…") < 0 && f.length < 20; });
  var needed = (__kw.length >= 3 ? __kw : words.map(function (w) { return w.fr; })).slice(0, 3);
  var model = dialogue.slice(0, 3);
  var empty = ["", "", ""];

  var init = (function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (raw) {
        var d = JSON.parse(raw);
        if (d && Array.isArray(d.sentences)) {
          return {
            sentences: [d.sentences[0] || "", d.sentences[1] || "", d.sentences[2] || ""],
            checks: d.checks || [false, false, false, false],
            history: Array.isArray(d.history) ? d.history : []
          };
        }
      }
    } catch (e) {}
    return { sentences: empty.slice(), checks: [false, false, false, false], history: [] };
  })();

  var [sent, setSent] = R.useState(init.sentences);
  var [checks, setChecks] = R.useState(init.checks);
  var [hist, setHist] = R.useState(init.history);
  var [msg, setMsg] = R.useState("");
  var [openModel, setOpenModel] = R.useState(false);

  var persist = function (nextSent, nextChecks, nextHist) {
    try {
      localStorage.setItem(KEY, JSON.stringify({ v: 2, sentences: nextSent, checks: nextChecks, history: nextHist, savedAt: Date.now() }));
    } catch (e) {}
  };
  var countWords = function (t) {
    return t.trim() ? t.trim().split(/\s+/).filter(Boolean).length : 0;
  };
  var total = sent.reduce(function (a, t) { return a + countWords(t); }, 0);
  var filled = sent.filter(function (t) { return countWords(t) > 0; }).length;
  var setOne = function (i, v) {
    var next = sent.slice();
    next[i] = v;
    setSent(next);
    setMsg("");
    persist(next, checks, hist);
  };
  var saveDraft = function () {
    var nextHist = [{ at: Date.now(), sentences: sent.slice() }].concat(hist).slice(0, 5);
    setHist(nextHist);
    persist(sent, checks, nextHist);
    setMsg("اتحفظت المسودة على جهازك.");
  };
  var newAttempt = function () {
    if (total === 0) {
      setMsg("اكتب جملة واحدة على الأقل الأول.");
      return;
    }
    var nextHist = [{ at: Date.now(), sentences: sent.slice() }].concat(hist).slice(0, 5);
    setHist(nextHist);
    persist(empty.slice(), [false, false, false, false], nextHist);
    setSent(empty.slice());
    setChecks([false, false, false, false]);
    setMsg("المحاولة اتسجلت في السجل، والمربعات فضيت لمحاولة جديدة.");
  };
  var restore = function (h) {
    setSent(h.sentences.slice());
    persist(h.sentences.slice(), checks, hist);
    setMsg("رجّعت المحاولة دي.");
  };
  var toggleCheck = function (i) {
    var next = checks.slice();
    next[i] = !next[i];
    setChecks(next);
    persist(sent, next, hist);
  };
  var fmt = function (ts) {
    try {
      return new Date(ts).toLocaleString("ar-EG", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" });
    } catch (e) {
      return "";
    }
  };

  var checksList = [
    "استخدمت الكلمات المطلوبة: " + needed.join(" · "),
    "الجملة مفهومة لو حد قراها لوحده",
    "ترتيب الكلمات صح: فاعل + فعل + باقي الجملة",
    "استخدمت القاعدة اللي في الدرس"
  ];

  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "تدريب كتابة جوّه التطبيق (اختياري)" }),
      s.jsxs("p", {
        className: "fr-muted fr-small",
        children: ["ده تدريب اختياري جوّه التطبيق، ملوش علاقة بتسليم الواجب اللي فوق (الواجب بتعمله بره التطبيق، في كشكول أو بصوتك). اكتب 3 جمل فرنسية من عندك، مش منقولة من الدرس. لازم تستخدم الكلمات دي: " + needed.join(" · ") + "."]
      }),
      sent.map(function (t, i) {
        return s.jsxs(
          "div",
          {
            className: "fr-wr-sent",
            children: [
              s.jsxs("div", { className: "fr-wr-head", children: [
                s.jsx("span", { className: "fr-wr-n", children: x(i + 1) }),
                s.jsx("span", { className: "fr-muted fr-small", children: x(countWords(t)) + " كلمة" })
              ] }),
              s.jsx("input", {
                className: "fr-input fr-wr-input",
                dir: "ltr",
                value: t,
                placeholder: i === 0 ? "Je m'appelle…" : i === 1 ? "J'habite…" : "J'aime…",
                onChange: function (ev) { setOne(i, ev.target.value); }
              })
            ]
          },
          "s" + i
        );
      }),
      s.jsxs("div", {
        className: "fr-between fr-wr-bar",
        children: [
          s.jsx("span", { className: "fr-muted fr-small", children: "المجموع: " + x(total) + " " + arN(total, "كلمة", "كلمتين", "كلمات", "كلمة") + " · جمل مكتوبة: " + x(filled) + " من 3" }),
          s.jsxs("div", { className: "fr-wr-actions", children: [
            s.jsx("button", { type: "button", className: "fr-btn fr-btn-small", onClick: saveDraft, children: "احفظ المسودة" }),
            s.jsx("button", { type: "button", className: "fr-btn fr-btn-small", onClick: newAttempt, children: "محاولة جديدة" })
          ] })
        ]
      }),
      msg ? s.jsx("p", { className: "fr-note fr-wr-msg", children: msg }) : null,
      s.jsxs("div", {
        className: "fr-card fr-wr-check",
        children: [
          s.jsx("p", { className: "fr-wr-check-t", children: "راجع كتابتك بنفسك" }),
          checksList.map(function (label, i) {
            return s.jsxs(
              "label",
              {
                className: "fr-wr-check-row",
                children: [
                  s.jsx("input", { type: "checkbox", checked: !!checks[i], onChange: function () { toggleCheck(i); } }),
                  s.jsx("span", { children: label })
                ]
              },
              "c" + i
            );
          }),
          s.jsx("p", {
            className: "fr-muted fr-small",
            children: "التقييم هنا ذاتي: إنت اللي بتراجع كتابتك، مفيش مدرس ولا ذكاء اصطناعي بيصحح. صياغتك لو مختلفة عن المثال مش معناها غلط — الفرنساوي فيه أكتر من طريقة صح."
          })
        ]
      }),
      s.jsxs("div", {
        className: "fr-card fr-wr-model",
        children: [
          s.jsxs("button", {
            type: "button",
            className: "fr-wr-model-t",
            onClick: function () { setOpenModel(!openModel); },
            children: ["مثال استرشادي من الدرس", s.jsx("span", { className: "fr-wr-caret", children: openModel ? "▲" : "▼" })]
          }),
          openModel
            ? s.jsx("ul", {
                className: "fr-wr-model-list",
                children: model.map(function (l, i) {
                  return s.jsxs(
                    "li",
                    { children: [
                      s.jsx("span", { className: "fr-wr-fr", dir: "ltr", children: l.fr }),
                      s.jsx("span", { className: "fr-muted fr-small", children: l.ar })
                    ] },
                    "m" + i
                  );
                })
              })
            : null,
          s.jsx("p", {
            className: "fr-muted fr-small",
            children: "ده مثال من جمل الدرس، مش إجابة نموذجية لحياتك. لو كتبت حاجة مختلفة بنفس القاعدة، ده صح برضه."
          })
        ]
      }),
      hist.length
        ? s.jsxs("div", {
            className: "fr-card fr-wr-hist",
            children: [
              s.jsx("p", { className: "fr-wr-check-t", children: "محاولاتك السابقة" }),
              s.jsx("ul", {
                className: "fr-wr-hist-list",
                children: hist.map(function (h, i) {
                  return s.jsxs(
                    "li",
                    { children: [
                      s.jsx("span", { className: "fr-muted fr-small", children: fmt(h.at) + " · " + x(h.sentences.filter(function (q) { return q.trim(); }).length) + " جملة" }),
                      s.jsx("button", { type: "button", className: "fr-btn fr-btn-small", onClick: function () { restore(h); }, children: "رجّعها" })
                    ] },
                    "h" + i
                  );
                })
              }),
              s.jsx("p", { className: "fr-muted fr-small", children: "كل ده محفوظ على جهازك بس. مفيش حاجة بتترفع لأي خادم." })
            ]
          })
        : null
    ]
  });
}
function PleoNotFound() {
  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", {
        className: "fr-hero",
        children: [
          s.jsx("p", { className: "fr-kicker", children: "404" }),
          s.jsx("h1", { className: "fr-h1", children: "الصفحة دي مش موجودة" }),
          s.jsx("p", {
            className: "fr-sub",
            children: "يمكن اللينك قديم، أو الصفحة اتغيّر اسمها. اللي تحت ده اللي شغال دلوقتي."
          })
        ]
      }),
      s.jsxs("section", {
        className: "fr-section",
        children: [
          s.jsx("ul", {
            className: "fr-parts",
            children: [
              { t: "الرئيسية", d: "صفحة المنصة", to: "/" },
              { t: "الكورس", d: "الوحدات المتاحة", to: "/course" },
              { t: "الكورس", d: "ابدأ من هنا لو أول مرة", to: "/course" },
              { t: "مراجعة النهاردة", d: "اللي مستحق من كلماتك", to: "/review" },
              { t: "الخصوصية", d: "إيه اللي بناخده وفين بيروح", to: "/privacy" }
            ].map(function (o, i) {
              return s.jsxs("li", {
                children: s.jsxs(M, {
                  className: "fr-part",
                  to: o.to,
                  children: [
                    s.jsx("span", { className: "fr-part-n", children: x(i + 1) }),
                    s.jsxs("span", {
                      className: "fr-part-body",
                      children: [
                        s.jsx("span", { className: "fr-part-title", children: o.t }),
                        s.jsx("span", { className: "fr-muted fr-small", children: o.d })
                      ]
                    }),
                    s.jsx("span", { className: "fr-part-go", "aria-hidden": "true", children: "‹" })
                  ]
                })
              }, o.to);
            })
          })
        ]
      })
    ]
  });
}
function HomeV2({ progress: e }) {
  var pr = e || {};
  var rv = pReviewInfo(pr);
  var doneCount = (pr.done || []).length;
  var scored = Object.keys(pr.scores || {}).length > 0;
  var started = doneCount > 0 || !!pr.last;
  var completedUnits = Object.keys(pr.scores || {}).filter(function (k) {
    var v = pr.scores[k];
    return k.indexOf("t") === 0 && v && v.total > 0 && v.right / v.total >= 0.7 && (pr.done || []).indexOf(Number(k.slice(1))) >= 0;
  });
  var unitDone = completedUnits.length > 0;
  var t1 = (pr.scores || {}).t1;
  var t1Tried = !!(t1 && t1.total > 0);
  var unitPending = started && !unitDone;
  var current = 1;
  var resumeTo = unitPending ? "/tests" : pr.last ? "/lesson/" + pr.last : "/lesson/1";
  var lastLesson = pr.last ? Z.filter(function (l) { return l.n === pr.last; })[0] : null;
  var resumeLabel = unitPending
    ? t1Tried
      ? "أعد اختبار الوحدة 1"
      : "روح لاختبار الوحدة 1"
    : pr.last
      ? "كمّل الدرس " + x(pr.last) + (lastLesson ? ": " + lastLesson.title : "")
      : "ابدأ الدرس 1";
  var steps = [
    { n: 1, t: "بداية الدرس", d: "هتتعلم إيه، والمدة، وابدأ الدرس", to: "/lesson/1" },
    { n: 2, t: "الكلمات والجمل", d: "فيديو الشرح، وبعده 12 كلمة و4 جمل", to: "/lesson/1/words" },
    { n: 3, t: "النطق", d: "جدول الأصوات، وفيديو الأصوات، وقواعد النطق", to: "/lesson/1/pronunciation" },
    { n: 4, t: "القراءة", d: "نص قصير وأسئلة عليه", to: "/lesson/1/reading" },
    { n: 5, t: "التدريبات", d: "اختيار من متعدد وكتابة، بتصحيح وتفسير", to: "/lesson/1/practice" },
    { n: 6, t: "الواجب", d: "مهمة قصيرة تثبّت اللي اتعلمته", to: "/lesson/1/homework" },
    { n: 7, t: "الملخص", d: "شوف اللي خلصته في الدرس ده", to: "/lesson/1/complete" }
  ];
  return R.createElement(
    R.Fragment,
    null,
    R.createElement(
      "section",
      { className: "fr-section fr-intro" },
      R.createElement("p", { className: "fr-kicker" }, "مستوى A1 · فرنساوي من الصفر"),
      R.createElement(M, {
        className: "fr-card fr-card-link",
        to: "/videos/1",
        children: [
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement("span", { className: "fr-chip" }, "فيديوهين · 32:18"),
            R.createElement("span", { className: "fr-muted fr-small" }, "اتفرج بالترتيب"),
          ),
          R.createElement("h1", { className: "fr-h1", style: { margin: 0 } }, "ليه تتعلم الفرنساوي"),
          R.createElement(
            "p",
            { className: "fr-muted fr-small", style: { margin: 0 } },
            "فرص الشغل — إزاي اللغة بتفتح شغل",
          ),
          R.createElement("span", { className: "fr-part-go", "aria-hidden": "true" }, "‹")
        ]
      }),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "مسار البداية"),
      R.createElement(
        "p",
        { className: "fr-muted fr-small", style: { margin: "0 0 10px" } },
        "ابدأ بشرح الدرس، واتعلم الكلمات والنطق، وطبّق في القراءة والتدريبات، وبعدها حل الواجب وراجع ملخصك. اجتياز اختبار الوحدة يتطلب 70٪ على الأقل. وانت في الدرس: سبع مراحل، الأفضل تمشي بالترتيب وتقدر تفتح أي واحدة، واللي عليه «ابدأ هنا» هي الجاية ليك.",
      ),
      R.createElement(
        "ol",
        { className: "fr-parts" },
        steps.map(function (s) {
          var isCur = s.n === current;
          return R.createElement(
            "li",
            { key: s.n },
            R.createElement(
              M,
              { className: "fr-part", to: s.to },
              R.createElement("span", { className: "fr-part-n" }, x(s.n)),
              R.createElement(
                "span",
                { className: "fr-part-body" },
                R.createElement("span", { className: "fr-part-title" }, s.t),
                R.createElement("span", { className: "fr-muted fr-small" }, s.d),
              ),
              isCur
                ? R.createElement("span", { className: "fr-chip" }, "ابدأ هنا")
                : R.createElement("span", { className: "fr-part-go", "aria-hidden": "true" }, "‹"),
            ),
          );
        }),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "النهاردة"),
      R.createElement(
        "div",
        { className: "fr-home-grid" },
        R.createElement(
          "section",
          { className: "fr-card fr-card-next" },
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement("span", { className: "fr-chip" }, "مراجعة"),
            R.createElement(
              "span",
              { className: "fr-muted fr-small" },
              rv.due > 0 ? x(rv.due) + " مستحق" : rv.total ? "مفيش حاجة مستحقة" : "لسه ما جربتهاش",
            ),
          ),
          R.createElement(
            "h3",
            { className: "fr-h2" },
            rv.due > 0 ? "عندك " + x(rv.due) + " حاجة تراجعها" : rv.total ? "مفيش مراجعة النهاردة" : "المراجعة لسه ما بدأت",
          ),
          R.createElement(
            "p",
            { className: "fr-muted fr-small", style: { margin: 0 } },
            rv.due > 0
              ? "كلمات وأصوات وأسئلة من اللي خلصته، رجعت لك على ميعادها."
              : rv.total
                ? "المراجعة الجاية: " + (rv.inDays === null ? "قريب" : rv.inDays <= 0 ? "النهاردة" : "بعد " + x(rv.inDays) + " يوم") + " · هترجع لك " + x(rv.total) + " عنصر (كلمات، أصوات، وأسئلة)."
                : "أول ما تخلص درس، كلماته وأصواته بيرجعوا لك بعد يوم، 3 أيام، و7 أيام.",
          ),
          rv.last
            ? R.createElement(
                "p",
                { className: "fr-muted fr-small", style: { margin: "6px 0 0" } },
                "آخر مراجعة: " + rv.last,
              )
            : null,
          R.createElement(
            M,
            { className: "fr-btn" + (rv.due > 0 ? " fr-btn-primary" : ""), to: "/review" },
            rv.due > 0 ? "ابدأ المراجعة" : "شوف صفحة المراجعة",
          ),
        ),
        R.createElement(
          "section",
          { className: "fr-card fr-card-next" },
          R.createElement(
            "div",
            { className: "fr-between" },
            R.createElement("span", { className: "fr-chip" }, "A1"),
            R.createElement(
              "span",
              { className: "fr-muted fr-small" },
              x(doneCount) + " من " + x(ge.total) + " وحدة",
            ),
          ),
          R.createElement(
            "h3",
            { className: "fr-h2" },
            pr.last ? "كمّل الدرس " + x(pr.last) : "لسه مفتحتش أول درس",
          ),
          R.createElement(
            "p",
            { className: "fr-muted fr-small", style: { margin: 0 } },
            pr.last
              ? "الدرس اللي وقفت عنده محفوظ في المتصفح، ويرجع لك لما تفتح تاني."
              : "الوحدة 1 فيها فيديو وتدريبات وواجب واختبار. أول درس مجاني.",
          ),
          R.createElement(
            M,
            { className: "fr-btn" + (pr.last ? " fr-btn-primary" : ""), to: pr.last ? "/lesson/" + pr.last : "/lesson/1" },
            pr.last ? "افتح الجزء" : "افتح الوحدة 1",
          ),
        ),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement(ListenPractice, null),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "بعد ما تخلص المتاح"),
      R.createElement(
        "p",
        { className: "fr-muted fr-small", style: { margin: "0 0 10px" } },
        "المتاح دلوقتي: الوحدات 1 لـ 19 مكتوبة وكاملة، وكل وحدة ليها فيديو شرح وصوت مسجل لكل كلمة وجملة، ومعاها الحروف والأصوات، مكتبة القراءة، تدريب النطق، والمراجعة. اللي لسه بيتعمل: توسيع A1 بمستويات أعلى (A2 وطالع)، وزيادة نصوص القراءة والفيديوهات. لحد ما تنزل، دي أحسن حاجات تعملها:",
      ),
      R.createElement(
        "div",
        { className: "fr-cards" },
        R.createElement(M, { className: "fr-card fr-card-link", to: "/review" }, "راجع كلماتك وأصواتك (مراجعة متباعدة)"),
        R.createElement(M, { className: "fr-card fr-card-link", to: "/mistakes" }, "دفتر الغلطات: شوف اللي بتغلط فيه"),
        R.createElement(M, { className: "fr-card fr-card-link", to: "/reading" }, "اقرا نص قصير بصوت وترجمة"),
        R.createElement(M, { className: "fr-card fr-card-link", to: "/speak" }, "درّب نطقك بالميكروفون"),
      ),
    ),
    R.createElement(
      "section",
      { className: "fr-section" },
      R.createElement("h2", { className: "fr-h2" }, "الفيديوهات"),
      R.createElement(
        M,
        { className: "fr-card fr-card-link", to: "/videos" },
        R.createElement(
          "div",
          { className: "fr-between" },
          R.createElement("span", { className: "fr-chip" }, "سلسلة منفصلة عن الوحدات"),
          R.createElement("span", { className: "fr-muted fr-small" }, "الحلقة 1 متاحة"),
        ),
        R.createElement(
          "span",
          { className: "fr-part-title", style: { fontSize: "16px" } },
          "أربع حلقات شرح: ليه تتعلم فرنساوي، الكلمات، القواعد، وإزاي تسمع أفلام",
        ),
        R.createElement(
          "span",
          { className: "fr-muted fr-small" },
          "الحلقات الأربعة متاحة: الحلقة 1 فيها فيديوهين (32:18)، والحلقات 2–4 قصيرة (من دقيقة لدقيقتين) وبتركّز على الكلمات والقواعد والاستماع.",
        ),
        R.createElement(
          "span",
          { className: "fr-btn fr-btn-primary", style: { alignSelf: "flex-start" } },
          "افتح الفيديوهات",
        ),
      ),
    ),
  );
}

/* ============================================================
   Parléo — skills assessment + report (added 2026-12-19)
   Local only: results live in localStorage["parleo-skills.v1"].
   ============================================================ */
function PleoPct(props) {
  return s.jsx("span", { className: "fr-pct", dir: "ltr", children: x(props && props.n != null ? props.n : 0) + "٪" });
}
function PleoSkillSeed(n) {
  var s = n || 1;
  return function () {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}
function PleoShuffle(arr, rnd) {
  var a = arr.slice();
  for (var i = a.length - 1; i > 0; i--) {
    var j = Math.floor(rnd() * (i + 1));
    var t = a[i];
    a[i] = a[j];
    a[j] = t;
  }
  return a;
}
function PleoPickDistinct(pool, n, rnd, exclude) {
  var out = [];
  var guard = 0;
  while (out.length < n && guard < 400) {
    guard++;
    var v = pool[Math.floor(rnd() * pool.length)];
    if (!v) continue;
    if (exclude && exclude.indexOf(v) > -1) continue;
    if (out.indexOf(v) > -1) continue;
    out.push(v);
  }
  return out;
}
function PleoSkillBank() {
  var bank = { vocab: [], grammar: [], listening: [], reading: [] };
  var rnd = PleoSkillSeed(20261219);
  var lessons = (typeof Z !== "undefined" ? Z : []) || [];

  lessons.forEach(function (L) {
    var words = [];
    (L.blocks || []).forEach(function (b) {
      if (b.kind === "words" && b.words) words = words.concat(b.words);
    });
    if (!words.length) return;
    var meanings = words.map(function (w) { return w.ar; });
    words.forEach(function (w) {
      if (!w.fr || !w.ar) return;
      var wrong = PleoPickDistinct(meanings, 3, rnd, [w.ar]);
      if (wrong.length < 3) return;
      var opts = PleoShuffle([w.ar].concat(wrong), rnd);
      bank.vocab.push({
        skill: "vocab",
        unit: L.n,
        q: "معنى «" + w.fr + "» إيه؟",
        options: opts,
        answer: opts.indexOf(w.ar),
        why: "«" + w.fr + "» معناها: " + w.ar + "."
      });
    });
    var frs = words.map(function (w) { return w.fr; }).filter(Boolean);
    frs.forEach(function (fr) {
      var wrong = PleoPickDistinct(frs, 3, rnd, [fr]);
      if (wrong.length < 3) return;
      var opts = PleoShuffle([fr].concat(wrong), rnd);
      bank.listening.push({
        skill: "listening",
        unit: L.n,
        q: "اسمع الكلمة، واختار اللي سمعته.",
        say: fr,
        options: opts,
        answer: opts.indexOf(fr),
        why: "الكلمة كانت «" + fr + "» من وحدة " + x(L.n) + "."
      });
    });
    (L.exercises || []).forEach(function (ex) {
      if (!ex || ex.type !== "mcq" || !ex.options || typeof ex.answer !== "number") return;
      var t = String(ex.q || "");
      var isRule = /الحرف|الـ|قاعدة|بيتنطق|مذكر|مؤنث|نفي|سؤال|أداة|فعل|جمع|تصريف|ترتيب|بتاع|الفرق/.test(t);
      if (!isRule) return;
      bank.grammar.push({
        skill: "grammar",
        unit: L.n,
        q: ex.q,
        options: ex.options,
        answer: ex.answer,
        why: ex.why || ""
      });
    });
  });

  var readings = (typeof qs !== "undefined" ? qs : []) || [];
  readings.forEach(function (r) {
    var rd = r.reading || {};
    (rd.questions || []).forEach(function (q) {
      if (!q || !q.options || typeof q.answer !== "number") return;
      bank.reading.push({
        skill: "reading",
        unit: null,
        passage: rd.fr || "",
        passageAr: rd.ar || "",
        q: q.q,
        options: q.options,
        answer: q.answer,
        why: q.why || ""
      });
    });
  });
  return bank;
}
function PleoSkillStore() {
  var KEY = "parleo-skills.v1";
  var empty = { v: 1, runs: [] };
  var read = function () {
    try {
      var raw = localStorage.getItem(KEY);
      if (!raw) return empty;
      var d = JSON.parse(raw);
      if (!d || !Array.isArray(d.runs)) return empty;
      return d;
    } catch (e) {
      return empty;
    }
  };
  var write = function (d) {
    try {
      localStorage.setItem(KEY, JSON.stringify(d));
    } catch (e) {}
  };
  return { read: read, write: write, KEY: KEY };
}
var PLEO_SKILL_NAMES = {
  vocab: "المفردات",
  grammar: "القواعد",
  listening: "الاستماع",
  reading: "القراءة",
  writing: "الكتابة"
};
function PleoSkillBuildTest(seed) {
  var bank = PleoSkillBank();
  var rnd = PleoSkillSeed(seed || Date.now() % 100000);
  var items = [];
  items = items.concat(PleoShuffle(bank.vocab, rnd).slice(0, 5));
  items = items.concat(PleoShuffle(bank.grammar, rnd).slice(0, 5));
  items = items.concat(PleoShuffle(bank.listening, rnd).slice(0, 5));
  items = items.concat(PleoShuffle(bank.reading, rnd).slice(0, 4));
  return PleoShuffle(items, rnd);
}
function PleoSkills() {
  var store = PleoSkillStore();
  var [data, setData] = R.useState(function () { return store.read(); });
  var [mode, setMode] = R.useState("home");
  var [items, setItems] = R.useState([]);
  var [idx, setIdx] = R.useState(0);
  var [picked, setPicked] = R.useState(null);
  var [answers, setAnswers] = R.useState([]);
  var [wr, setWr] = R.useState(["", "", ""]);
  var [writing, setWriting] = R.useState(false);
  var [retention, setRetention] = R.useState(false);
  var [wrChecks, setWrChecks] = R.useState([false, false, false]);

  var start = function () {
    var t = PleoSkillBuildTest(Math.floor(Math.random() * 99999) + 1);
    if (!t.length) {
      return;
    }
    setItems(t);
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setWr(["", "", ""]);
    setWrChecks([false, false, false]);
    setWriting(false);
    setRetention(false);
    setMode("run");
  };

  var startRetention = function () {
    var bank = PleoSkillBank();
    var lastRun0 = (data.runs || [])[0];
    var units = (lastRun0 && lastRun0.weakUnits && lastRun0.weakUnits.length) ? lastRun0.weakUnits : [];
    var pool = [];
    ["vocab", "grammar", "listening", "reading"].forEach(function (k) {
      bank[k].forEach(function (item) {
        if (!units.length || units.indexOf(item.unit) > -1) pool.push(item);
      });
    });
    if (pool.length < 10) {
      ["vocab", "grammar", "listening", "reading"].forEach(function (k) {
        pool = pool.concat(bank[k]);
      });
    }
    var rnd = PleoSkillSeed(Math.floor(Math.random() * 99999) + 7);
    var picked = PleoShuffle(pool, rnd).slice(0, 10);
    if (!picked.length) return;
    setItems(picked);
    setIdx(0);
    setPicked(null);
    setAnswers([]);
    setWr(["", "", ""]);
    setWrChecks([false, false, false]);
    setWriting(false);
    setRetention(true);
    setMode("run");
  };

  var finish = function (all) {
    var per = {};
    ["vocab", "grammar", "listening", "reading", "writing"].forEach(function (k) {
      per[k] = { r: 0, t: 0 };
    });
    var weakUnits = {};
    all.forEach(function (a) {
      if (!a || !a.skill) return;
      per[a.skill].t += 1;
      if (a.ok) per[a.skill].r += 1;
      else if (a.unit) weakUnits[a.unit] = (weakUnits[a.unit] || 0) + 1;
    });
    // writing is scored structurally: sentences written + words used
    var wSent = wr.filter(function (t) { return t.trim().length > 2; }).length;
    var wWords = wr.reduce(function (acc, t) { return acc + (t.trim() ? t.trim().split(/\s+/).filter(Boolean).length : 0); }, 0);
    var wOk = (wSent >= 3 ? 2 : wSent) + (wWords >= 9 ? 1 : 0) + (wrChecks.filter(Boolean).length >= 2 ? 1 : 0);
    per.writing = { r: Math.min(4, wOk), t: 4 };
    setWriting(false);
    if (retention) {
      var rr = 0;
      var tt = 0;
      all.forEach(function (a) {
        if (!a || !a.skill) return;
        tt += 1;
        if (a.ok) rr += 1;
      });
      var nextR = { v: 1, runs: data.runs || [], retention: [{ at: Date.now(), r: rr, t: tt }].concat(data.retention || []).slice(0, 10) };
      store.write(nextR);
      setData(nextR);
      setMode("done");
      return;
    }
    var run = {
      at: Date.now(),
      per: per,
      weakUnits: Object.keys(weakUnits).map(Number),
      writingWords: wWords,
      writingSentences: wSent
    };
    var next = { v: 1, runs: [run].concat(data.runs || []).slice(0, 10) };
    store.write(next);
    setData(next);
    setMode("done");
  };

  var answer = function (choice) {
    var it = items[idx];
    if (picked !== null) return;
    setPicked(choice);
    var ok = choice === it.answer;
    setAnswers(answers.concat([{ skill: it.skill, unit: it.unit, ok: ok }]));
    if (it.say) {
      try { jt(it.say); } catch (e) {}
    }
  };
  var nextQ = function () {
    if (idx + 1 >= items.length) {
      if (retention) {
        finish(answers);
        return;
      }
      setWriting(true);
      return;
    }
    setIdx(idx + 1);
    setPicked(null);
  };

  var last = (data.runs || [])[0];

  if (mode === "run") {
    var it = items[idx];
    var isWriting = writing || !it;
    if (isWriting) {
      return s.jsxs(s.Fragment, {
        children: [
          s.jsxs("header", { className: "fr-lesson-head", children: [
            s.jsx("p", { className: "fr-kicker", children: "تقييم المهارات" }),
            s.jsx("h1", { className: "fr-h1", children: "الكتابة" }),
            s.jsx("p", { className: "fr-goal", children: "اكتب 3 جمل فرنسية من عندك. الدرجة هنا على الشكل: عدد الجمل، طولها، واستخدام الكلمات — مش تصحيح لغوي." })
          ] }),
          s.jsx("section", { className: "fr-section", children: [0, 1, 2].map(function (i) {
            return s.jsxs("div", { className: "fr-wr-sent", children: [
              s.jsxs("div", { className: "fr-wr-head", children: [
                s.jsx("span", { className: "fr-wr-n", children: x(i + 1) }),
                s.jsx("span", { className: "fr-muted fr-small", children: x(wr[i].trim() ? wr[i].trim().split(/\s+/).filter(Boolean).length : 0) + " كلمة" })
              ] }),
              s.jsx("input", {
                className: "fr-input fr-wr-input",
                dir: "ltr",
                value: wr[i],
                placeholder: i === 0 ? "Je m'appelle…" : i === 1 ? "J'habite…" : "J'aime…",
                onChange: function (ev) {
                  var n2 = wr.slice();
                  n2[i] = ev.target.value;
                  setWr(n2);
                }
              })
            ] }, "w" + i);
          }) }),
          s.jsxs("section", { className: "fr-section", children: [
            s.jsx("p", { className: "fr-wr-check-t", children: "راجع بنفسك قبل ما تخلص" }),
            ["كتبت 3 جمل كاملة", "كل جملة فيها فعل", "الجمل مفهومة لو حد قراها لوحده"].map(function (label, i) {
              return s.jsxs("label", { className: "fr-wr-check-row", children: [
                s.jsx("input", { type: "checkbox", checked: !!wrChecks[i], onChange: function () {
                  var n2 = wrChecks.slice();
                  n2[i] = !n2[i];
                  setWrChecks(n2);
                } }),
                s.jsx("span", { children: label })
              ] }, "wc" + i);
            }),
            s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary fr-btn-wide", onClick: function () { finish(answers); }, children: "خلّص وشوف التقرير" }),
            s.jsx("p", { className: "fr-muted fr-small", children: "التقييم ذاتي: مفيش مدرس ولا ذكاء اصطناعي بيصحح كتابتك، والدرجة دي على الشكل مش على اللغة." })
          ] })
        ]
      });
    }
    return s.jsxs(s.Fragment, {
      children: [
        s.jsxs("header", { className: "fr-lesson-head", children: [
          s.jsx("p", { className: "fr-kicker", children: (retention ? "اختبار بعد فترة" : "تقييم المهارات") + " · " + PLEO_SKILL_NAMES[it.skill] }),
          s.jsx("h1", { className: "fr-h1", children: x(idx + 1) + " من " + x(items.length + 1) }),
          s.jsx("p", { className: "fr-goal", children: "سؤال واحد في المرة، والتصحيح بيظهر على طول مع السبب." })
        ] }),
        it.passage
          ? s.jsxs("section", { className: "fr-section", children: [
              s.jsxs("div", { className: "fr-card", children: [
                s.jsx("p", { className: "fr-wr-fr", dir: "ltr", children: it.passage }),
                s.jsx("p", { className: "fr-muted fr-small", children: it.passageAr })
              ] })
            ] })
          : null,
        s.jsxs("section", { className: "fr-section", children: [
          s.jsx("p", { className: "fr-p", dir: "auto", children: it.q }),
          it.say
            ? s.jsx("button", { type: "button", className: "fr-btn fr-btn-small", onClick: function () { try { jt(it.say); } catch (e) {} }, children: "اسمع تاني" })
            : null,
          s.jsx("div", { className: "fr-sk-opts", children: it.options.map(function (o, i) {
            var cls = "fr-sk-opt";
            if (picked !== null) {
              if (i === it.answer) cls += " fr-sk-ok";
              else if (i === picked) cls += " fr-sk-bad";
            }
            return s.jsx("button", {
              type: "button",
              className: cls,
              disabled: picked !== null,
              onClick: function () { answer(i); },
              children: o
            }, "o" + i);
          }) }),
          picked !== null
            ? s.jsxs("div", { className: "fr-note", children: [
                s.jsx("p", { children: picked === it.answer ? "صح." : "الرد الصح: " + it.options[it.answer] }),
                it.why ? s.jsx("p", { className: "fr-muted fr-small", children: it.why }) : null,
                s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary", onClick: nextQ, children: "التالي" })
              ] })
            : null
        ] })
      ]
    });
  }

  if (mode === "done" && retention) {
    var ret = (data.retention || [])[0] || { r: 0, t: 0 };
    var rpct = ret.t ? Math.round((ret.r / ret.t) * 100) : 0;
    return s.jsxs(s.Fragment, {
      children: [
        s.jsxs("header", { className: "fr-hero", children: [
          s.jsx("p", { className: "fr-kicker", children: "اختبار بعد فترة" }),
          s.jsx("h1", { className: "fr-h1", children: ["الاحتفاظ ", s.jsx(PleoPct, { n: rpct })] }),
          s.jsx("p", { className: "fr-sub", children: "الاختبار ده بيقيس اللي فضل معاك من اللي درسته، مش اللي لسه قدامك. النتيجة بتتحفظ بتاريخها وبتتقارن باللي قبلها." })
        ] }),
        s.jsxs("section", { className: "fr-section", children: [
          s.jsx("p", { className: "fr-p", children: "صح " + x(ret.r) + " من " + x(ret.t) + " في " + new Date(ret.at).toLocaleString("ar-EG", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }) + "." }),
          (data.retention || []).length > 1
            ? s.jsx("p", { className: "fr-muted fr-small", children: "الاختبارات السابقة: " + (data.retention || []).slice(1, 5).map(function (h) { return x(h.t ? Math.round((h.r / h.t) * 100) : 0) + "٪"; }).join(" · ") })
            : null,
          s.jsxs("div", { className: "fr-wr-actions", children: [
            s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary", onClick: function () { setMode("home"); setRetention(false); }, children: "رجوع" }),
            s.jsx("button", { type: "button", className: "fr-btn", onClick: startRetention, children: "اختبار تاني" })
          ] })
        ] })
      ]
    });
  }
  if (mode === "done" && last) {
    var rows = ["vocab", "grammar", "listening", "reading", "writing"].map(function (k) {
      var p = last.per[k] || { r: 0, t: 0 };
      var pct = p.t ? Math.round((p.r / p.t) * 100) : 0;
      return { k: k, name: PLEO_SKILL_NAMES[k], pct: pct, r: p.r, t: p.t };
    });
    var strong = rows.filter(function (r) { return r.pct >= 80; });
    var weak = rows.filter(function (r) { return r.pct < 60; }).sort(function (a, b) { return a.pct - b.pct; });
    var measured = rows.filter(function (r) { return r.t > 0; });
    var overall = measured.length ? Math.round(measured.reduce(function (a, r) { return a + r.pct; }, 0) / measured.length) : 0;
    return s.jsxs(s.Fragment, {
      children: [
        s.jsxs("header", { className: "fr-hero", children: [
          s.jsx("p", { className: "fr-kicker", children: "تقرير المهارات" }),
          s.jsx("h1", { className: "fr-h1", children: ["المستوى العام ", s.jsx(PleoPct, { n: overall })] }),
          s.jsx("p", { className: "fr-muted fr-small", children: "التقييم ده اتعمل في " + new Date(last.at).toLocaleString("ar-EG", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" }) }),
          s.jsx("p", { className: "fr-sub", children: "ده متوسط المهارات اللي اتقاست في الجلسة دي بس. النجاح في اختبار واحد مش دليل على إتقان A1 كامل — التقييم بيتغير مع كل جلسة." })
        ] }),
        s.jsx("section", { className: "fr-section", children: rows.map(function (r) {
          return s.jsxs("div", { className: "fr-sk-row", children: [
            s.jsxs("div", { className: "fr-sk-top", children: [
              s.jsx("span", { className: "fr-sk-name", children: r.name }),
              s.jsxs("span", { className: "fr-muted fr-small", children: r.t > 0 ? [s.jsx(PleoPct, { n: r.pct }), " · صح " + x(r.r) + " من " + x(r.t)] : "مش مقاسة في الجلسة دي" })
            ] }),
            s.jsx("div", { className: "fr-sk-bar", children: s.jsx("span", { className: "fr-sk-fill", style: { width: r.pct + "%" } }) })
          ] }, r.k);
        }) }),
        s.jsxs("section", { className: "fr-section", children: [
          s.jsx("h2", { className: "fr-h2", children: "اللي بعده" }),
          s.jsxs("p", { className: "fr-p", children: [
            strong.length ? "قوي عندك: " + strong.map(function (r) { return r.name; }).join("، ") + ". " : "",
            weak.length ? "محتاج شغل: " + weak.map(function (r) { return r.name; }).join("، ") + "." : "مفيش مهارة تحت 60٪ في الجلسة دي."
          ] }),
          last.weakUnits && last.weakUnits.length
            ? s.jsxs("p", { className: "fr-p", children: ["راجع الوحدات: " + last.weakUnits.sort(function (a, b) { return a - b; }).map(function (n2) { return x(n2); }).join("، ") + "."] })
            : null,
          s.jsx("p", { className: "fr-muted fr-small", children: weak.length ? "أقرب خطوة: " + (weak[0].k === "vocab" ? "مراجعة المفردات في /review" : weak[0].k === "grammar" ? "صفحات القواعد في /grammar" : weak[0].k === "listening" ? "تدريب النطق والسماع في /speak" : weak[0].k === "reading" ? "نصوص القراءة في /reading" : "مربع الكتابة في مرحلة الواجب") + "." : "كمّل وحدات جديدة، وأعد التقييم بعد أسبوع." }),
          s.jsxs("div", { className: "fr-wr-actions", children: [
            s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary", onClick: start, children: "تقييم جديد" }),
            s.jsx(M, { className: "fr-btn", to: "/progress", children: "روح لتقدّمي" })
          ] })
        ] })
      ]
    });
  }

  return s.jsxs(s.Fragment, {
    children: [
      s.jsxs("header", { className: "fr-hero", children: [
        s.jsx("p", { className: "fr-kicker", children: "المهارات" }),
        s.jsx("h1", { className: "fr-h1", children: "قيس مستواك في 5 مهارات" }),
        s.jsx("p", { className: "fr-sub", children: "19 سؤال على المفردات والقواعد والاستماع والقراءة، ومهمة كتابة قصيرة. كل مهارة بتتحسب لوحدها، والنتيجة بتتحفظ على جهازك بس." })
      ] }),
      s.jsxs("section", { className: "fr-section", children: [
        s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary fr-btn-wide", onClick: start, children: last ? "أعد التقييم" : "ابدأ التقييم" }),
        last
          ? s.jsxs("div", { className: "fr-card", children: [
              s.jsx("p", { className: "fr-wr-check-t", children: "آخر تقييم" }),
              s.jsxs("p", { className: "fr-muted fr-small", children: [new Date(last.at).toLocaleDateString("ar-EG"), " · المستوى العام ", x(Math.round(["vocab", "grammar", "listening", "reading", "writing"].reduce(function (a, k) { return a + ((last.per[k] && last.per[k].t) ? (last.per[k].r / last.per[k].t) * 100 : 0); }, 0) / 5)), "٪"] }),
              s.jsx("div", { className: "fr-sk-history", children: (data.runs || []).slice(0, 6).reverse().map(function (run, i) {
                var pct = Math.round(["vocab", "grammar", "listening", "reading", "writing"].reduce(function (a, k) { return a + ((run.per[k] && run.per[k].t) ? (run.per[k].r / run.per[k].t) * 100 : 0); }, 0) / 5);
                return s.jsxs("div", { className: "fr-sk-hist-col", children: [
                  s.jsx("span", { className: "fr-sk-hist-bar", style: { height: Math.max(6, pct) + "%" } }),
                  s.jsx("span", { className: "fr-sk-hist-v", children: x(pct) })
                ] }, "r" + i);
              }) })
            ] })
          : null,
        last
          ? s.jsxs("div", { className: "fr-card", children: [
              s.jsx("p", { className: "fr-wr-check-t", children: "اختبار بعد فترة" }),
              s.jsx("p", { className: "fr-muted fr-small", children: (data.retention || []).length
                ? "آخر اختبار احتفاظ: " + x((data.retention[0].t ? Math.round((data.retention[0].r / data.retention[0].t) * 100) : 0)) + "٪ · " + new Date(data.retention[0].at).toLocaleDateString("ar-EG")
                : "بعد أسبوع من التقييم، اعمل الاختبار ده: 10 أسئلة من أضعف حاجة عندك، بيقيس اللي فضل معاك فعلاً." }),
              s.jsx("button", { type: "button", className: "fr-btn fr-btn-small", onClick: startRetention, children: "ابدأ اختبار بعد فترة" })
            ] })
          : null,
        s.jsx("p", { className: "fr-muted fr-small", children: "النتيجة محفوظة في المتصفح ده بس. مفيش حساب، ومفيش رفع لأي خادم." })
      ] })
    ]
  });
}


function PleoBackup() {
  var st = R.useState(""), msg = st[0], setMsg = st[1];
  var exp = function () {
    try {
      var out = { app: "parleo", v: 1, at: new Date().toISOString(), data: {} };
      for (var i = 0; i < localStorage.length; i += 1) {
        var k = localStorage.key(i);
        if (!k) continue;
        if (k.indexOf("fr-a1-progress") === 0 || k.indexOf("parleo-") === 0) out.data[k] = localStorage.getItem(k);
      }
      var blob = new Blob([JSON.stringify(out, null, 1)], { type: "application/json" });
      var a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "parleo-progress-" + new Date().toISOString().slice(0, 10) + ".json";
      document.body.appendChild(a);
      a.click();
      a.remove();
      setMsg("نزّلنا الملف. احتفظ بيه، وارجعه على أي جهاز من «استورد ملف».");
    } catch (e) {
      setMsg("مقدرتش أجهّز الملف. جرّب متصفح تاني.");
    }
  };
  var imp = function (ev) {
    var f = ev.target.files && ev.target.files[0];
    if (!f) return;
    var rd = new FileReader();
    rd.onload = function () {
      try {
        var o = JSON.parse(String(rd.result));
        if (!o || !o.data || typeof o.data !== "object") throw new Error("bad");
        var n = 0;
        Object.keys(o.data).forEach(function (k) {
          if (k.indexOf("fr-a1-progress") === 0 || k.indexOf("parleo-") === 0) {
            localStorage.setItem(k, o.data[k]);
            n += 1;
          }
        });
        if (!n) throw new Error("empty");
        setMsg("تم استيراد التقدم. بنعيد تحميل الصفحة…");
        setTimeout(function () { location.reload(); }, 900);
      } catch (e) {
        setMsg("الملف مش صالح. تأكد إنه الملف اللي نزّلته من هنا.");
      }
    };
    rd.readAsText(f);
  };
  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "نقل التقدم لجهاز تاني" }),
      s.jsx("p", {
        className: "fr-muted fr-small",
        children: "تقدمك محفوظ في المتصفح ده بس. لو غيّرت الموبايل أو مسحت بيانات المتصفح بيروح. نزّل ملف واحتفظ بيه، وارجعه في أي وقت ومن أي جهاز."
      }),
      s.jsxs("div", {
        className: "fr-row",
        children: [
          s.jsx("button", { type: "button", className: "fr-btn fr-btn-primary", onClick: exp, children: "صدّر تقدمي (ملف)" }),
          s.jsxs("label", {
            className: "fr-btn",
            children: [
              "استورد ملف",
              s.jsx("input", {
                type: "file",
                accept: "application/json,.json",
                onChange: imp,
                style: { display: "none" }
              })
            ]
          })
        ]
      }),
      msg ? s.jsx("p", { className: "fr-muted fr-small", children: msg }) : null
    ]
  });
}

/* ---- progress dashboard pieces ---- */
function PleoDash({ progress: pg }) {
  var p = pg || {};
  var done = p.done || [];
  var totalUnits = (typeof ge !== "undefined" && ge.total) ? ge.total : 19;
  var scores = p.scores || {};
  var srs = p.srs || {};
  var today = typeof an === "function" ? an() : "";
  var dueCount = Object.values(srs).filter(function (v) { return v && v.due && today && v.due <= today; }).length;
  var upcoming = Object.values(srs)
    .map(function (v) { return v && v.due; })
    .filter(function (d) { return d && today && d > today; })
    .sort();
  var nextDue = upcoming.length ? upcoming[0] : null;
  var unitScores = Object.keys(scores).map(function (k) {
    var v = scores[k] || { right: 0, total: 0 };
    return { n: Number(String(k).replace(/^t/, "")), pct: v.total ? Math.round((v.right / v.total) * 100) : 0, right: v.right, total: v.total };
  }).filter(function (u) { return u.total > 0; });
  var mastered = unitScores.filter(function (u) { return u.pct >= 70; }).length;
  var completion = Math.round((done.length / totalUnits) * 100);
  var mastery = unitScores.length ? Math.round(unitScores.reduce(function (a, u) { return a + u.pct; }, 0) / unitScores.length) : 0;
  var skills = null;
  try {
    var raw = localStorage.getItem("parleo-skills.v1");
    if (raw) {
      var d = JSON.parse(raw);
      if (d && d.runs && d.runs.length) skills = d.runs;
    }
  } catch (e) {}
  var lastRun = skills ? skills[0] : null;
  var skillRows = lastRun
    ? ["vocab", "grammar", "listening", "reading", "writing"].map(function (k) {
        var v = lastRun.per[k] || { r: 0, t: 0 };
        return { k: k, name: PLEO_SKILL_NAMES[k], pct: v.t ? Math.round((v.r / v.t) * 100) : 0 };
      })
    : [];
  var nextStep = null;
  if (skillRows.length) {
    var weakest = skillRows.slice().sort(function (a, b) { return a.pct - b.pct; })[0];
    nextStep = weakest.pct >= 80 ? "المستوى ثابت — جرّب وحدة جديدة." : "ابدأ بـ" + weakest.name + ".";
  }

  return s.jsxs("section", {
    className: "fr-section",
    children: [
      s.jsx("h2", { className: "fr-h2", children: "لوحة التقدم" }),
      s.jsxs("div", { className: "fr-dash" , children: [
        s.jsxs("div", { className: "fr-dash-cell", children: [
          s.jsx("span", { className: "fr-dash-v", children: s.jsx(PleoPct, { n: completion }) }),
          s.jsx("span", { className: "fr-dash-l", children: "إكمال الكورس" })
        ] }),
        s.jsxs("div", { className: "fr-dash-cell", children: [
          s.jsx("span", { className: "fr-dash-v", children: s.jsx(PleoPct, { n: mastery }) }),
          s.jsx("span", { className: "fr-dash-l", children: "إتقان الوحدات" })
        ] }),
        s.jsxs("div", { className: "fr-dash-cell", children: [
          s.jsx("span", { className: "fr-dash-v", children: x(mastered) + "/" + x(totalUnits) }),
          s.jsx("span", { className: "fr-dash-l", children: "وحدات عدّيتها" })
        ] }),
        s.jsxs("div", { className: "fr-dash-cell", children: [
          s.jsx("span", { className: "fr-dash-v", children: dueCount === 0 ? "مفيش" : x(dueCount) }),
          s.jsx("span", { className: "fr-dash-l", children: "كلمة مستحقة النهاردة" })
        ] })
      ] }),
      dueCount > 0
        ? s.jsxs("p", { className: "fr-muted fr-small", children: ["عندك ", x(dueCount), " ", arN(dueCount, "كلمة", "كلمتين", "كلمات", "كلمة"), " مستحقة النهاردة. ", s.jsx(M, { to: "/review", children: "افتح مراجعة النهاردة" })] })
        : nextDue
          ? s.jsx("p", { className: "fr-muted fr-small", children: "المراجعة الجاية: " + nextDue })
          : s.jsx("p", { className: "fr-muted fr-small", children: "مفيش مراجعة مجدولة — ابدأ وحدة والكلمات هتتجدول لوحدها." }),
      skillRows.length
        ? s.jsxs("div", { className: "fr-dash-skills", children: [
            s.jsx("p", { className: "fr-wr-check-t", children: "المهارات الخمس (آخر تقييم)" }),
            skillRows.map(function (r) {
              return s.jsxs("div", { className: "fr-sk-row", children: [
                s.jsxs("div", { className: "fr-sk-top", children: [
                  s.jsx("span", { className: "fr-sk-name", children: r.name }),
                  s.jsx("span", { className: "fr-muted fr-small", children: s.jsx(PleoPct, { n: r.pct }) })
                ] }),
                s.jsx("div", { className: "fr-sk-bar", children: s.jsx("span", { className: "fr-sk-fill", style: { width: r.pct + "%" } }) })
              ] }, r.k);
            }),
            s.jsx("p", { className: "fr-muted fr-small", children: ["آخر تقييم: ", s.jsx(PleoPct, { n: (function () {
              var m = skillRows.filter(function (r) { return lastRun.per[r.k] && lastRun.per[r.k].t > 0; });
              return m.length ? Math.round(m.reduce(function (a, r) { return a + r.pct; }, 0) / m.length) : 0;
            })() }), " · " + new Date(lastRun.at).toLocaleString("ar-EG", { day: "numeric", month: "numeric", hour: "2-digit", minute: "2-digit" })] }),
            nextStep ? s.jsx("p", { className: "fr-p", children: "الخطوة الجاية: " + nextStep }) : null
          ] })
        : s.jsxs("div", { className: "fr-dash-skills", children: [
            s.jsx("p", { className: "fr-muted fr-small", children: "لسه معملتش تقييم المهارات، فمفيش قياس للمستوى." }),
            s.jsx(M, { className: "fr-btn fr-btn-small", to: "/skills", children: "اعمل تقييم المهارات" })
          ] }),
      unitScores.length
        ? s.jsxs("div", { className: "fr-dash-tests", children: [
            s.jsx("p", { className: "fr-wr-check-t", children: "نتائج الاختبارات" }),
            s.jsx("div", { className: "fr-dash-bars", children: unitScores.map(function (u) {
              return s.jsxs("div", { className: "fr-dash-bar-col", children: [
                s.jsx("span", { className: "fr-dash-bar", style: { height: Math.max(6, u.pct) + "%" }, title: "وحدة " + u.n + " · " + u.pct + "٪" }),
                s.jsx("span", { className: "fr-dash-bar-l", children: x(u.n) })
              ] }, "u" + u.n);
            }) })
          ] })
        : null
    ]
  });
}

function pleoIsDesk() {
  try { return !!(window.matchMedia && window.matchMedia("(min-width:1024px)").matches); } catch (e) { return false; }
}
function pleoPublicRoute() {
  try {
    var p = window.location.pathname.replace(/\/+$/, "") || "/";
    var PUB = ["/", "/course", "/videos", "/grammar", "/tests", "/test", "/review", "/mistakes", "/mixed", "/placement", "/reading", "/speak", "/sounds", "/pron", "/lesson", "/subscribe", "/about", "/refund", "/changelog", "/privacy", "/terms", "/start"];
    for (var i = 0; i < PUB.length; i++) {
      var u = PUB[i];
      if (u === "/") { if (p === "/") return true; continue; }
      if (p === u || p.indexOf(u + "/") === 0) return true;
    }
    return false;
  } catch (e) { return false; }
}
(function(){
  var el = document.getElementById("root");
  // one session probe for the whole page: everything account-specific waits on it,
  // so a signed-out visitor never fires unauthorised requests.
  window.__pleoSess = fetch("/api/session", { credentials: "same-origin" })
    .then(function (r) { return r.json(); })
    .then(function (d) {
      window.__pleoAuthed = !!(d && d.authed);
      try {
        if (d && d.authed && d.email) {
          var __prev = localStorage.getItem("parleo.acct") || "";
          if (__prev && __prev !== d.email) {
            var __kill = [];
            for (var __i = 0; __i < localStorage.length; __i++) {
              var __k = localStorage.key(__i);
              if (!__k) continue;
              if (__k.indexOf("fr-a1-progress") === 0 || __k.indexOf("parleo.") === 0 || __k.indexOf("parleo-") === 0 || __k.indexOf("parleo-writing") === 0) __kill.push(__k);
            }
            for (var __j = 0; __j < __kill.length; __j++) localStorage.removeItem(__kill[__j]);
            localStorage.setItem("parleo.acct", d.email);
            try { if (!sessionStorage.getItem("parleo.wiped")) { sessionStorage.setItem("parleo.wiped", "1"); window.location.reload(); } } catch (__r) {}
            return d;
          }
          localStorage.setItem("parleo.acct", d.email);
          try {
            var __flag = "parleo.pulled." + d.email;
            if (!sessionStorage.getItem(__flag)) {
              sessionStorage.setItem(__flag, "1");
              fetch("/api/progress", { credentials: "same-origin" })
                .then(function (r) { return r.json(); })
                .then(function (p) {
                  if (p && p.state && typeof p.state === "object") {
                    var __cur = localStorage.getItem("fr-a1-progress.v1") || "";
                    var __next = JSON.stringify(p.state);
                    if (__next !== __cur) { localStorage.setItem("fr-a1-progress.v1", __next); window.location.reload(); }
                  } else { pleoPushProgress(); }
                })
                .catch(function () {});
            }
          } catch (__p) {}
        }
      } catch (__e) {}
      return d || { authed: false };
    })
    .catch(function () { window.__pleoAuthed = false; return { authed: false }; });
  // render straight away: waiting on the round trip put it in front of first paint.
  // the gate itself is enforced on the server (page.func redirects protected routes).
  try { Bc(el).render(s.jsx(xm, {})); } catch (e) {}
  window.__pleoSess.then(function (d) {
    if (!d || !d.authed) { if (!pleoPublicRoute()) { window.location.replace("/login"); } }
  });
})();
;(function () {
  if (typeof document === "undefined" || window.__parleoOneVideo) return;
  window.__parleoOneVideo = true;
  document.addEventListener(
    "play",
    function (ev) {
      var t = ev.target;
      if (!t || t.tagName !== "VIDEO") return;
      var all = document.querySelectorAll("video");
      for (var i = 0; i < all.length; i++) {
        var v = all[i];
        if (v !== t && !v.paused) {
          try {
            v.pause();
          } catch (err) {}
        }
      }
    },
    true,
  );
})();

;(function(){try{window.addEventListener("pageshow",function(ev){if(!ev.persisted)return;fetch("/api/session",{credentials:"same-origin"}).then(function(r){return r.json()}).then(function(d){if((!d||!d.authed)&&!pleoPublicRoute())window.location.replace("/login")}).catch(function(){if(!pleoPublicRoute())window.location.replace("/login")})})}catch(e){}})();

;(function(){try{if(!("serviceWorker" in navigator))return;window.addEventListener("load",function(){try{navigator.serviceWorker.register("/sw.js",{scope:"/"}).catch(function(){})}catch(e){}})}catch(e){}})();
;(function () {
  // pull: another device may have finished lessons for this account already
  try {
    if (typeof window === "undefined" || !window.fetch || !window.localStorage) return;
    var STAGES = ["intro", "words", "pronunciation", "reading", "practice", "homework", "complete"];
    var KEY = "parleo.synced.v1";
    (window.__pleoSess || Promise.resolve({ authed: false }))
      .then(function (ss) { return ss && ss.authed ? fetch("/api/progress", { credentials: "same-origin" }) : null; })
      .then(function (r) { return r && r.ok ? r.json() : null; })
      .then(function (d) {
        if (!d || !d.ok) return;
        var changed = false;
        (d.done || []).forEach(function (n) {
          var k = "parleo.stages." + n;
          var m = {};
          try { m = JSON.parse(localStorage.getItem(k) || "{}") || {}; } catch (e) { m = {}; }
          var full = true;
          STAGES.forEach(function (st) { if (m[st] !== "complete") { full = false; m[st] = "complete"; } });
          if (!full) { localStorage.setItem(k, JSON.stringify(m)); changed = true; }
        });
        try {
          var p = JSON.parse(localStorage.getItem("fr-a1-progress.v1") || "{}") || {};
          var before = (p.done || []).length;
          p.done = Array.from(new Set((p.done || []).concat(d.done || []))).sort(function (a, b) { return a - b; });
          if (p.done.length !== before) { localStorage.setItem("fr-a1-progress.v1", JSON.stringify(p)); changed = true; }
        } catch (e2) {}
        if (changed && !sessionStorage.getItem(KEY)) {
          sessionStorage.setItem(KEY, "1");
          window.location.reload();
        }
      })
      .catch(function () {});
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof window === "undefined" || !window.fetch || !window.localStorage) return;
    var STAGES = ["intro", "words", "pronunciation", "reading", "practice", "homework", "complete"];
    function collect() {
      var out = { done: [], cur: null, srs: 0 };
      for (var n = 1; n <= 19; n++) {
        var raw = null;
        try { raw = localStorage.getItem("parleo.stages." + n); } catch (e) { raw = null; }
        if (!raw) continue;
        var m = {};
        try { m = JSON.parse(raw) || {}; } catch (e2) { m = {}; }
        var pending = null;
        for (var i = 0; i < STAGES.length; i++) {
          if (m[STAGES[i]] !== "complete") { pending = STAGES[i]; break; }
        }
        if (!pending) out.done.push(n);
        else if (!out.cur || n > out.cur.n) out.cur = { n: n, stage: pending };
      }
      try {
        var p = JSON.parse(localStorage.getItem("fr-a1-progress.v1") || "{}") || {};
        if (Array.isArray(p.done)) {
          for (var j = 0; j < p.done.length; j++) {
            var d = Number(p.done[j]);
            if (d >= 1 && d <= 19 && out.done.indexOf(d) < 0) out.done.push(d);
          }
        }
        if (p.srs && typeof p.srs === "object") out.srs = Object.keys(p.srs).length;
      } catch (e3) {}
      out.done.sort(function (a, b) { return a - b; });
      return out;
    }
    var lastSent = "";
    function push() {
      try {
        if (!window.__pleoAuthed) return;
        var c = collect();
        var s = JSON.stringify(c);
        if (s === lastSent) return;
        lastSent = s;
        fetch("/api/progress", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: s,
          keepalive: true
        }).catch(function () { lastSent = ""; });
      } catch (e) {}
    }
    window.addEventListener("load", function () { setTimeout(push, 2000); });
    setInterval(push, 60000);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") push();
    });
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof window === "undefined" || !window.fetch || !window.localStorage) return;
    var STAGES = ["intro", "words", "pronunciation", "reading", "practice", "homework", "complete"];
    function collect() {
      var out = { done: [], cur: null, srs: 0 };
      for (var n = 1; n <= 19; n++) {
        var raw = null;
        try { raw = localStorage.getItem("parleo.stages." + n); } catch (e) { raw = null; }
        if (!raw) continue;
        var m = {};
        try { m = JSON.parse(raw) || {}; } catch (e2) { m = {}; }
        var pending = null;
        for (var i = 0; i < STAGES.length; i++) {
          if (m[STAGES[i]] !== "complete") { pending = STAGES[i]; break; }
        }
        if (!pending) out.done.push(n);
        else if (!out.cur || n > out.cur.n) out.cur = { n: n, stage: pending };
      }
      try {
        var p = JSON.parse(localStorage.getItem("fr-a1-progress.v1") || "{}") || {};
        if (Array.isArray(p.done)) {
          for (var j = 0; j < p.done.length; j++) {
            var d = Number(p.done[j]);
            if (d >= 1 && d <= 19 && out.done.indexOf(d) < 0) out.done.push(d);
          }
        }
        if (p.srs && typeof p.srs === "object") out.srs = Object.keys(p.srs).length;
      } catch (e3) {}
      out.done.sort(function (a, b) { return a - b; });
      return out;
    }
    var lastSent = "";
    function push() {
      try {
        if (!window.__pleoAuthed) return;
        var c = collect();
        var s = JSON.stringify(c);
        if (s === lastSent) return;
        lastSent = s;
        fetch("/api/progress", {
          method: "POST",
          credentials: "same-origin",
          headers: { "Content-Type": "application/json" },
          body: s,
          keepalive: true
        }).catch(function () { lastSent = ""; });
      } catch (e) {}
    }
    window.addEventListener("load", function () { setTimeout(push, 2000); });
    setInterval(push, 60000);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") push();
    });
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    var KEY = "parleo-install-dismissed.v1";
    var deferred = null;
    function isStandalone() {
      try {
        return !!((window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) || window.navigator.standalone === true);
      } catch (e) { return false; }
    }
    function sync() {
      var api = window.__pleoInstall || {};
      api.available = !!deferred;
      api.installed = isStandalone();
      api.prompt = function () {
        var d = deferred;
        if (!d) return false;
        deferred = null;
        try { d.prompt(); } catch (e) { return false; }
        try { d.userChoice.then(function () { sync(); }).catch(function () { sync(); }); } catch (e2) { sync(); }
        return true;
      };
      window.__pleoInstall = api;
      try { window.dispatchEvent(new Event("pleo:install")); } catch (e) {}
    }
    window.__pleoInstall = { available: false, installed: isStandalone(), prompt: function () { return false; } };
    window.addEventListener("beforeinstallprompt", function (e) {
      try { e.preventDefault(); } catch (err) {}
      deferred = e;
      sync();
    });
    window.addEventListener("appinstalled", function () {
      try { localStorage.setItem(KEY, "1"); } catch (e) {}
      deferred = null;
      sync();
    });
    sync();
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof window === "undefined" || !window.fetch || !window.localStorage) return;
    var EMAIL = "demo@parleo.app";
    var DATA = {"srs":[{"id":"l1:w:salut","l":1,"f":"salut","a":"أهلاً (بين الأصحاب)","b":2},{"id":"l1:w:bonjour","l":1,"f":"bonjour","a":"صباح الخير (تحية النهار)","b":3},{"id":"l1:w:merci","l":1,"f":"merci","a":"شكرًا","b":2},{"id":"l1:w:au revoir","l":1,"f":"au revoir","a":"مع السلامة","b":3},{"id":"l1:w:tu","l":1,"f":"tu","a":"إنت","b":2},{"id":"l1:w:tout","l":1,"f":"tout","a":"كل حاجة","b":3},{"id":"l2:w:bonjour","l":2,"f":"bonjour","a":"صباح الخير (تحية النهار)","b":1},{"id":"l2:w:bonsoir","l":2,"f":"bonsoir","a":"مساء الخير","b":2},{"id":"l2:w:salut","l":2,"f":"salut","a":"أهلاً / سلام","b":1},{"id":"l2:w:comment","l":2,"f":"comment","a":"إزاي","b":2},{"id":"l2:w:vous","l":2,"f":"vous","a":"إنت (رسمي) / إنتو","b":1}],"mis":[{"q":"شكرًا","a":"merci","l":1,"n":3},{"q":"مع السلامة","a":"au revoir","l":1,"n":2},{"q":"إنت","a":"tu","l":1,"n":1},{"q":"مساء الخير","a":"bonsoir","l":2,"n":2},{"q":"أهلاً / سلام","a":"salut","l":2,"n":1}],"scores":{"t1":{"right":11,"total":12},"t2":{"right":10,"total":13}},"done":[1,2]};
    var STAGES = { intro: "complete", words: "complete", pronunciation: "complete", reading: "complete", practice: "complete", homework: "complete", complete: "complete" };
    function day(off) {
      var d = new Date();
      d.setDate(d.getDate() + off);
      return d.toISOString().slice(0, 10);
    }
    function build() {
      var srs = {};
      for (var i = 0; i < DATA.srs.length; i++) {
        var w = DATA.srs[i];
        srs[w.id] = { id: w.id, l: w.l, b: w.b, due: day(i < 3 ? 0 : i - 2), w: i % 3, k: "word", f: w.f, a: w.a };
      }
      var mis = {};
      for (var j = 0; j < DATA.mis.length; j++) {
        var m = DATA.mis[j];
        mis[m.q] = { q: m.q, a: m.a, l: m.l, due: day(0), n: m.n };
      }
      var days = [day(-6), day(-4), day(-3), day(-1), day(0)];
      return {
        done: DATA.done,
        scores: DATA.scores,
        last: DATA.done[DATA.done.length - 1] || null,
        hw: [],
        srs: srs,
        mistakes: mis,
        days: days,
        focus: [DATA.srs[0].id, DATA.srs[1].id],
        time: {}
      };
    }
    function apply() {
      try {
        if (localStorage.getItem("fr-a1-progress.v1")) return false;
        localStorage.setItem("fr-a1-progress.v1", JSON.stringify(build()));
        localStorage.setItem("parleo.stages.1", JSON.stringify(STAGES));
        localStorage.setItem("parleo.stages.2", JSON.stringify(STAGES));
        return true;
      } catch (e) {
        return false;
      }
    }
    function run() {
      try {
        if (localStorage.getItem("fr-a1-progress.v1")) return;
        if (sessionStorage.getItem("parleo-demo-seeded") === "1") return;
        (window.__pleoSess || Promise.resolve({ authed: false }))
          .then(function (ss) { return ss && ss.authed ? fetch("/api/profile", { credentials: "same-origin" }) : null; })
          .then(function (r) { return r && r.ok ? r.json() : null; })
          .then(function (p) {
            if (!p || String(p.email || "").toLowerCase() !== EMAIL) return;
            if (sessionStorage.getItem("parleo-demo-seeded") === "1") return;
            sessionStorage.setItem("parleo-demo-seeded", "1");
            if (apply()) location.reload();
          })
          .catch(function () {});
      } catch (e) {}
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    var KEY = "parleo-splash-shown.v1";
    function seen() {
      try { return sessionStorage.getItem(KEY) === "1"; } catch (e) { return false; }
    }
    function markSeen() {
      try { sessionStorage.setItem(KEY, "1"); } catch (e) {}
    }
    function build() {
      var wrap = document.createElement("div");
      wrap.id = "pleo-splash";
      wrap.innerHTML =
        '<div class="pleo-splash-inner" aria-hidden="true">' +
        '<svg class="pleo-splash-mark" viewBox="0 0 48 48" width="88" height="88">' +
        '<rect x="7.7" y="17.5" width="5.6" height="13" rx="3.08" fill="rgba(37,99,235,0.38)"/>' +
        '<rect x="16.7" y="13" width="5.6" height="22" rx="3.08" fill="#2563eb"/>' +
        '<rect x="25.7" y="15.5" width="5.6" height="17" rx="3.08" fill="rgba(37,99,235,0.38)"/>' +
        '<rect x="34.7" y="10" width="5.6" height="28" rx="3.08" fill="#2563eb"/>' +
        "</svg>" +
        '<span class="pleo-splash-word" dir="ltr">PARL\u00c9O</span>' +
        "</div>" +
        '';
      return wrap;
    }
    function run() {
      try {
        if (seen()) return;
        if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
        markSeen();
        var el = build();
        document.body.appendChild(el);
        var done = false;
        function kill() { if (done) return; done = true; if (el && el.parentNode) el.parentNode.removeChild(el); }
        function out() {
          if (done) return;
          var a = null;
          try { a = el.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 280, easing: "ease", fill: "forwards" }); } catch (e) {}
          setTimeout(kill, 300);
        }
        var bars = el.querySelectorAll(".pleo-splash-mark rect");
        for (var i = 0; i < bars.length; i++) {
          try { bars[i].animate([{ transform: "scaleY(0)" }, { transform: "scaleY(1)" }], { duration: 440, delay: i * 70, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" }); } catch (e) {}
        }
        var w = el.querySelector(".pleo-splash-word");
        if (w) { try { w.animate([{ opacity: 0, transform: "translateY(7px)" }, { opacity: 1, transform: "translateY(0px)" }], { duration: 360, delay: 360, easing: "cubic-bezier(.22,1,.36,1)", fill: "both" }); } catch (e) {} }
        setTimeout(out, 1150);
        setTimeout(kill, 1600);
      } catch (e) {}
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", run);
    else run();
  } catch (e) {}
})();
;(function () {
  try {
    if (typeof navigator === "undefined" || !("serviceWorker" in navigator)) return;
    var hadController = !!navigator.serviceWorker.controller;
    var reloaded = false;

    navigator.serviceWorker.addEventListener("controllerchange", function () {
      if (!hadController || reloaded) return;
      reloaded = true;
      window.location.reload();
    });

    function promote(reg) {
      try {
        if (reg.waiting) reg.waiting.postMessage({ type: "SKIP_WAITING" });
      } catch (e) {}
      try {
        reg.addEventListener("updatefound", function () {
          var nw = reg.installing;
          if (!nw) return;
          nw.addEventListener("statechange", function () {
            if (nw.state === "installed" && navigator.serviceWorker.controller) {
              try { nw.postMessage({ type: "SKIP_WAITING" }); } catch (e) {}
            }
          });
        });
      } catch (e) {}
    }

    function boot() {
      try {
        navigator.serviceWorker.register("/sw.js", { scope: "/", updateViaCache: "none" }).then(function (reg) {
          promote(reg);
          try { reg.update(); } catch (e) {}
          setInterval(function () { try { reg.update(); } catch (e) {} }, 60 * 60 * 1000);
          document.addEventListener("visibilitychange", function () {
            if (document.visibilityState === "visible") { try { reg.update(); } catch (e) {} }
          });
        }).catch(function () {});
      } catch (e) {}
    }

    if (document.readyState === "complete") boot();
    else window.addEventListener("load", boot);
  } catch (e) {}
})();;
(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  var PLEO_PREFETCH = ["/course", "/videos", "/grammar", "/reading"];
  function warm() {
    try {
      var c = navigator.connection || {};
      if (c.saveData || /(^|-)2g$/.test(c.effectiveType || "")) return;
      for (var i = 0; i < PLEO_PREFETCH.length; i++) {
        var u = PLEO_PREFETCH[i];
        if (document.querySelector('link[rel="prefetch"][href="' + u + '"]')) continue;
        var l = document.createElement("link");
        l.rel = "prefetch";
        l.as = "document";
        l.href = u;
        document.head.appendChild(l);
      }
    } catch (e) {}
  }
  function schedule() {
    if (typeof window.requestIdleCallback === "function") window.requestIdleCallback(warm, { timeout: 3000 });
    else setTimeout(warm, 1500);
  }
  if (document.readyState === "complete") schedule();
  else window.addEventListener("load", schedule, { once: true });
})();
;(function () {
  if (typeof window === "undefined" || !window.history || !window.history.replaceState) return;
  try {
    if (!window.history.state || typeof window.history.state.__pleoScroll !== "number") {
      window.history.replaceState(Object.assign({}, window.history.state || {}, { __pleoScroll: window.scrollY }), "", window.location.href);
    }
  } catch (e) {}
  var t = null;
  window.addEventListener("scroll", function () {
    if (t) return;
    t = setTimeout(function () {
      t = null;
      try {
        window.history.replaceState(Object.assign({}, window.history.state || {}, { __pleoScroll: window.scrollY }), "", window.location.href);
      } catch (e) {}
    }, 120);
  }, { passive: true });
})();

/* auto-update self-test 1797899685 */
/* Parléo install UI — bottom sheet + one-time bar. Plain DOM, no framework.
   Works even when the page shell is stale: it only needs window.__pleoInstall (optional). */
;(function () {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  if (window.__pleoInstallUI) return;
  window.__pleoInstallUI = true;

  var BAR_KEY = "pleo-install-bar.v1";

  function standalone() {
    try {
      if (window.matchMedia && window.matchMedia("(display-mode: standalone)").matches) return true;
      if (window.navigator.standalone === true) return true;
      if (window.localStorage && window.localStorage.getItem("pleo-installed") === "1") return true;
    } catch (e) {}
    return false;
  }
  function isIOS() {
    try { return /iPad|iPhone|iPod/.test(navigator.userAgent) && !window.MSStream; } catch (e) { return false; }
  }
  function css() {
    if (document.getElementById("pleo-install-css")) return;
    var s = document.createElement("style");
    s.id = "pleo-install-css";
    s.textContent = [
      "#pleoSheetWrap{position:fixed;inset:0;z-index:9999;display:none}",
      "#pleoSheetWrap.on{display:block}",
      "#pleoSheetWrap .pleo-bd{position:absolute;inset:0;background:rgba(15,23,42,.42)}",
      "#pleoSheetWrap .pleo-sheet{position:absolute;left:0;right:0;bottom:0;background:#fff;border-radius:18px 18px 0 0;padding:10px 16px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px rgba(15,23,42,.18);max-height:80vh;overflow:auto;direction:rtl;font-family:system-ui,'Segoe UI',Tahoma,sans-serif}",
      "#pleoSheetWrap .pleo-grab{width:38px;height:4px;border-radius:99px;background:#e2e8f0;margin:4px auto 12px}",
      "#pleoSheetWrap h2{font-size:16px;font-weight:800;color:#0f172a;margin:0 0 10px}",
      "#pleoSheetWrap ol{margin:0;padding:0 18px 0 0;color:#0f172a;font-size:13.5px;line-height:1.9}",
      "#pleoSheetWrap ol li{margin:0 0 2px}",
      "#pleoSheetWrap .pleo-note{color:#52627a;font-size:12px;margin:10px 0 0}",
      "#pleoSheetWrap .pleo-btns{display:flex;gap:8px;margin-top:14px}",
      "#pleoSheetWrap button{flex:1 1 0;min-height:44px;border-radius:12px;font:inherit;font-size:13.5px;font-weight:700;cursor:pointer;border:1px solid #2563eb}",
      "#pleoSheetWrap #pleoCopy{background:#fff;color:#2563eb}",
      "#pleoSheetWrap #pleoDone{background:#2563eb;color:#fff}",
      "#pleoInstallBar{position:relative;display:flex;align-items:center;gap:10px;margin:10px 12px 0;padding:10px 12px;border:1px solid #bfdbfe;background:#eff6ff;border-radius:12px;direction:rtl;font-family:system-ui,'Segoe UI',Tahoma,sans-serif}",
      "#pleoInstallBar .pleo-bar-t{flex:1 1 auto;color:#0f172a;font-size:12.5px;font-weight:700;line-height:1.35;cursor:pointer}",
      "#pleoInstallBar .pleo-bar-go{flex:0 0 auto;background:#2563eb;color:#fff;border:1px solid #2563eb;border-radius:10px;min-height:34px;padding:0 12px;font-size:12px;font-weight:700;cursor:pointer}",
      "#pleoInstallBar .pleo-bar-x{flex:0 0 auto;width:30px;height:30px;border-radius:8px;border:1px solid #cbd5e1;background:#fff;color:#475569;font-size:16px;line-height:1;cursor:pointer}"
    ].join("");
    document.head.appendChild(s);
  }

  function build() {
    if (document.getElementById("pleoSheetWrap")) return;
    css();
    var w = document.createElement("div");
    w.id = "pleoSheetWrap";
    var ios = isIOS();
    var steps = ios
      ? ["دوس على زرار المشاركة في سفاري (المربع اللي فيه سهم فوق).", "اختار «إضافة إلى الشاشة الرئيسية» وبعدها «إضافة»."]
      : ["افتح قائمة المتصفح (التلات نقط فوق على اليمين).", "اختار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية»."];
    w.innerHTML =
      '<div class="pleo-bd" data-pleo-close="1"></div>' +
      '<div class="pleo-sheet" role="dialog" aria-modal="true" aria-labelledby="pleoSheetTitle">' +
        '<div class="pleo-grab"></div>' +
        '<h2 id="pleoSheetTitle">ثبّت التطبيق على جهازك</h2>' +
        '<ol><li>' + steps[0] + '</li><li>' + steps[1] + '</li></ol>' +
        '<p class="pleo-note">بعد التثبيت هتلاقي أيقونة Parléo على شاشتك، وتفتح المنصة بضغطة واحدة.</p>' +
        '<div class="pleo-btns"><button type="button" id="pleoCopy">انسخ اللينك</button><button type="button" id="pleoDone">تم</button></div>' +
      '</div>';
    document.body.appendChild(w);

    w.addEventListener("click", function (ev) {
      var t = ev.target;
      if (!t) return;
      if (t.getAttribute && t.getAttribute("data-pleo-close")) close();
      if (t.id === "pleoDone") close();
      if (t.id === "pleoCopy") {
        var url = location.origin + "/";
        var done = function () { t.textContent = "اتنسخ ✓"; setTimeout(function () { t.textContent = "انسخ اللينك"; }, 1800); };
        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(url).then(done, fallback);
          } else { fallback(); }
        } catch (e) { fallback(); }
        function fallback() {
          try {
            var ta = document.createElement("textarea");
            ta.value = url; ta.setAttribute("readonly", ""); ta.style.position = "fixed"; ta.style.opacity = "0";
            document.body.appendChild(ta); ta.select(); document.execCommand("copy"); ta.remove(); done();
          } catch (e) { t.textContent = url; }
        }
      }
    });
    document.addEventListener("keydown", function (ev) { if (ev.key === "Escape") close(); });
  }

  function open() {
    if (standalone()) return;
    build();
    var w = document.getElementById("pleoSheetWrap");
    if (w) w.className = "on";
    try { document.documentElement.style.overflow = "hidden"; } catch (e) {}
  }
  function close() {
    var w = document.getElementById("pleoSheetWrap");
    if (w) w.className = "";
    try { document.documentElement.style.overflow = ""; } catch (e) {}
  }
  window.__pleoOpenInstall = open;
  window.__pleoCloseInstall = close;

  function showBar() {
    try {
      if (standalone()) return;
      if (localStorage.getItem(BAR_KEY) === "1") return;
    } catch (e) {}
    if (document.getElementById("pleoInstallBar")) return;
    var host = document.querySelector(".fr-main") || document.querySelector("main");
    if (!host) return;
    css();
    var bar = document.createElement("div");
    bar.id = "pleoInstallBar";
    bar.innerHTML =
      '<span class="pleo-bar-t">ثبّت المنصة على شاشتك</span>' +
      '<button type="button" class="pleo-bar-go">تثبيت</button>' +
      '<button type="button" class="pleo-bar-x" aria-label="إغلاق">×</button>';
    host.insertBefore(bar, host.firstChild);
    bar.querySelector(".pleo-bar-go").addEventListener("click", function () { if (window.__pleoInstallSheet) { window.__pleoInstallSheet(); } else { open(); } });
    bar.querySelector(".pleo-bar-t").addEventListener("click", function () { if (window.__pleoInstallSheet) { window.__pleoInstallSheet(); } else { open(); } });
    bar.querySelector(".pleo-bar-x").addEventListener("click", function () {
      try { localStorage.setItem(BAR_KEY, "1"); } catch (e) {}
      bar.remove();
    });
  }

  window.addEventListener("load", function () { setTimeout(showBar, 1200); });
})();
;(function () {
  try {
    if (typeof window === "undefined" || typeof document === "undefined") return;
    var CSS = '<style id="pleo-onebar-css">'
      + 'html body .fr-shell .fr-side{overflow-x:auto!important;flex-wrap:nowrap!important;scrollbar-width:none;z-index:80!important;background:#fff!important;border-top:1px solid #e3e8ef!important}'
      + 'html body .fr-shell .fr-side{padding-bottom:calc(12px + env(safe-area-inset-bottom,0px))!important}'
      + 'html body .fr-shell .fr-side::-webkit-scrollbar{display:none;height:0}'
      + 'html body .fr-shell .fr-side a.fr-side-link,.fr-shell .fr-side a.fr-side-more-item{flex:0 0 auto!important;width:auto!important;min-width:0!important;max-width:none!important;display:flex!important;flex-direction:column!important;align-items:center!important;justify-content:center!important;gap:3px!important;height:56px!important;min-height:56px!important;padding:4px 10px!important;border:1px solid var(--border-strong)!important;border-radius:12px!important;background:transparent!important;color:#475569!important;font-size:10.5px!important;font-weight:700!important;line-height:1.15!important;white-space:nowrap!important;margin:0!important;overflow:visible!important}'
      + 'html body .fr-shell .fr-side a.fr-side-more-item{display:flex!important;order:0!important}'
      + 'html body .fr-shell .fr-side a.fr-side-link{order:0!important}'
      + 'html body .fr-shell .fr-side a.fr-side-link>span,.fr-shell .fr-side a.fr-side-more-item>span{overflow:visible!important;text-overflow:clip!important;white-space:nowrap!important;max-width:none!important;flex:0 0 auto!important}'
      + 'html body .fr-shell .fr-side a .fr-side-ico{width:18px!important;height:18px!important;flex:0 0 auto!important}'
      + '.fr-more-btn,.fr-more-break{display:none!important}'
      + 'html body .fr-shell .fr-side a[aria-current="page"]{background:#2563eb!important;border-color:#2563eb!important;color:#fff!important}'
      + 'html body #pleo-splash{pointer-events:auto!important;animation:none!important;background:#fff!important}'
      + 'html body #pleo-splash .pleo-splash-inner,html body #pleo-splash .pleo-splash-mark,html body #pleo-splash .pleo-splash-word,html body #pleo-splash .pleo-splash-sub{animation:none!important}'
      + 'html body #pleo-splash .pleo-splash-sub{display:none!important}'
      + 'html body #pleo-splash .pleo-splash-skip{position:absolute!important;top:calc(env(safe-area-inset-top,0px) + 12px)!important;right:12px!important;left:auto!important;width:40px!important;height:40px!important;border-radius:999px!important;border:1px solid #e3e8ef!important;background:#fff!important;color:#52627a!important;font-size:18px!important;line-height:1!important;display:flex!important;align-items:center!important;justify-content:center!important;padding:0!important;cursor:pointer!important;pointer-events:auto!important;z-index:10001!important;animation:none!important;transform:none!important}'
      + '</style>';

    window.__pleoInstallSheet = function () {
      try {
        if (document.getElementById("pleoManualInstall")) return;
        var host = location.origin + "/";
        var wrap = document.createElement("div");
        wrap.id = "pleoManualInstall";
        wrap.setAttribute("role", "dialog");
        wrap.setAttribute("aria-modal", "true");
        wrap.setAttribute("aria-label", "\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642");
        wrap.style.cssText = "position:fixed;inset:0;z-index:10050;background:rgba(15,23,42,.45);display:flex;align-items:flex-end;justify-content:center";
        wrap.innerHTML =
          '<div style="width:100%;max-width:520px;background:#fff;border-radius:18px 18px 0 0;padding:18px 16px calc(18px + env(safe-area-inset-bottom,0px));box-shadow:0 -8px 30px rgba(15,23,42,.18);font-family:inherit">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:10px">' +
          '<strong style="font-size:15px;color:#0f172a">\u062b\u0628\u0651\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642 \u0639\u0644\u0649 \u062c\u0647\u0627\u0632\u0643</strong>' +
          '<button type="button" id="pleoManualClose" aria-label="\u0625\u063a\u0644\u0627\u0642" style="width:34px;height:34px;border-radius:999px;border:1px solid #e3e8ef;background:#fff;color:#52627a;font-size:16px;line-height:1">\u00d7</button>' +
          '</div>' +
          '<ol style="margin:0 0 12px;padding-inline-start:18px;color:#334155;font-size:13.5px;line-height:1.9">' +
          '<li>\u0627\u0641\u062a\u062d \u0642\u0627\u0626\u0645\u0629 \u0627\u0644\u0645\u062a\u0635\u0641\u062d (\u0627\u0644\u062a\u0644\u0627\u062a \u0646\u0642\u0637 \u0641\u0648\u0642 \u0639\u0644\u0649 \u0627\u0644\u064a\u0645\u064a\u0646).</li>' +
          '<li>\u0627\u062e\u062a\u0627\u0631 \u00ab\u062a\u062b\u0628\u064a\u062a \u0627\u0644\u062a\u0637\u0628\u064a\u0642\u00bb \u0623\u0648 \u00ab\u0625\u0636\u0627\u0641\u0629 \u0625\u0644\u0649 \u0627\u0644\u0634\u0627\u0634\u0629 \u0627\u0644\u0631\u0626\u064a\u0633\u064a\u0629\u00bb.</li>' +
          '<li>\u0644\u0648 \u0645\u0634 \u0644\u0627\u0642\u064a\u0647\u0627\u060c \u0627\u0641\u062a\u062d \u0627\u0644\u0645\u0646\u0635\u0629 \u0641\u064a \u0643\u0631\u0648\u0645 \u0645\u0646 \u0627\u0644\u0642\u0627\u0626\u0645\u0629 \u062f\u064a \u0648\u062c\u0631\u0651\u0628 \u062a\u0627\u0646\u064a.</li>' +
          '</ol>' +
          '<div style="display:flex;gap:8px">' +
          '<button type="button" id="pleoManualCopy" style="flex:1;height:44px;border-radius:12px;border:0;background:#2563eb;color:#fff;font-weight:700;font-size:14px;font-family:inherit">\u0627\u0646\u0633\u062e \u0644\u064a\u0646\u0643 \u0627\u0644\u0645\u0646\u0635\u0629</button>' +
          '<button type="button" id="pleoManualOk" style="flex:1;height:44px;border-radius:12px;border:1px solid #e3e8ef;background:#fff;color:#334155;font-weight:700;font-size:14px;font-family:inherit">\u062a\u0645\u0627\u0645</button>' +
          '</div></div>';
        document.body.appendChild(wrap);
        function close() { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
        wrap.addEventListener("click", function (ev) { if (ev.target === wrap) close(); });
        var c = document.getElementById("pleoManualClose"); if (c) c.addEventListener("click", close);
        var ok = document.getElementById("pleoManualOk"); if (ok) ok.addEventListener("click", close);
        var cp = document.getElementById("pleoManualCopy");
        if (cp) cp.addEventListener("click", function () {
          var done = function () { cp.textContent = "\u0627\u062a\u0646\u0633\u062e \u2713"; };
          try {
            if (navigator.clipboard && navigator.clipboard.writeText) { navigator.clipboard.writeText(host).then(done, function () { try { window.prompt("\u0627\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643:", host); } catch (e) {} }); }
            else { window.prompt("\u0627\u0646\u0633\u062e \u0627\u0644\u0644\u064a\u0646\u0643:", host); }
          } catch (e) {}
        });
      } catch (e) {}
    };
    window.__pleoOpenInstall = window.__pleoInstallSheet;
    function ensure() {
      if (!document.getElementById("pleo-onebar-css")) { var d = document.createElement("div"); d.innerHTML = CSS; document.head.appendChild(d.firstChild); }
      var side = document.querySelector(".fr-side");
      if (!side) return;
      var cur = side.querySelector('[aria-current="page"]');
      if (cur && !side.__pleoScrolled) {
        side.__pleoScrolled = 1;
        try { cur.scrollIntoView({ block: "nearest", inline: "center" }); } catch (e) {}
      }
    }
    function tick() { try { ensure(); } catch (e) {} }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", tick); else tick();
    setTimeout(tick, 600); setTimeout(tick, 1500);
    window.addEventListener("popstate", function () { setTimeout(tick, 120); });
  } catch (e) {}
})();
