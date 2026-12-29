(() => {
  var Lh = Object.create;
  var to = Object.defineProperty;
  var xh = Object.getOwnPropertyDescriptor;
  var Nh = Object.getOwnPropertyNames;
  var Th = Object.getPrototypeOf,
    Ph = Object.prototype.hasOwnProperty;
  var Oh = (a, s) => () => {
    try {
      return (s || a((s = { exports: {} }).exports, s), s.exports);
    } catch (i) {
      throw ((s = 0), i);
    }
  };
  var Rh = (a, s, i, f) => {
    if ((s && typeof s == "object") || typeof s == "function")
      for (let u of Nh(s))
        !Ph.call(a, u) &&
          u !== i &&
          to(a, u, {
            get: () => s[u],
            enumerable: !(f = xh(s, u)) || f.enumerable,
          });
    return a;
  };
  var Bh = (a, s, i) => (
    (i = a != null ? Lh(Th(a)) : {}),
    Rh(
      s || !a || !a.__esModule
        ? to(i, "default", { value: a, enumerable: !0 })
        : i,
      a,
    )
  );
  var fo = Oh((cn, lo) => {
    (function (a, s) {
      typeof cn == "object" && typeof lo < "u"
        ? s(cn)
        : typeof define == "function" && define.amd
          ? define(["exports"], s)
          : ((a = typeof globalThis < "u" ? globalThis : a || self),
            s((a.PgnParser = {})));
    })(cn, function (a) {
      "use strict";
      function s(B) {
        return B &&
          B.__esModule &&
          Object.prototype.hasOwnProperty.call(B, "default")
          ? B.default
          : B;
      }
      var i = { exports: {} },
        f = i.exports,
        u;
      function p() {
        return (
          u ||
            ((u = 1),
            (function (B) {
              (function (W, F) {
                B.exports && (B.exports = F());
              })(f, function () {
                function W(c, P) {
                  function t() {
                    this.constructor = c;
                  }
                  ((t.prototype = P.prototype), (c.prototype = new t()));
                }
                function F(c, P, t, H) {
                  var z = Error.call(this, c);
                  return (
                    Object.setPrototypeOf &&
                      Object.setPrototypeOf(z, F.prototype),
                    (z.expected = P),
                    (z.found = t),
                    (z.location = H),
                    (z.name = "SyntaxError"),
                    z
                  );
                }
                W(F, Error);
                function Q(c, P, t) {
                  return (
                    (t = t || " "),
                    c.length > P
                      ? c
                      : ((P -= c.length), (t += t.repeat(P)), c + t.slice(0, P))
                  );
                }
                ((F.prototype.format = function (c) {
                  var P = "Error: " + this.message;
                  if (this.location) {
                    var t = null,
                      H;
                    for (H = 0; H < c.length; H++)
                      if (c[H].source === this.location.source) {
                        t = c[H].text.split(/\r\n|\n|\r/g);
                        break;
                      }
                    var z = this.location.start,
                      a0 =
                        this.location.source &&
                        typeof this.location.source.offset == "function"
                          ? this.location.source.offset(z)
                          : z,
                      o0 =
                        this.location.source + ":" + a0.line + ":" + a0.column;
                    if (t) {
                      var E0 = this.location.end,
                        f0 = Q("", a0.line.toString().length, " "),
                        t0 = t[z.line - 1],
                        e0 = z.line === E0.line ? E0.column : t0.length + 1,
                        l0 = e0 - z.column || 1;
                      P +=
                        `
 --> ` +
                        o0 +
                        `
` +
                        f0 +
                        ` |
` +
                        a0.line +
                        " | " +
                        t0 +
                        `
` +
                        f0 +
                        " | " +
                        Q("", z.column - 1, " ") +
                        Q("", l0, "^");
                    } else
                      P +=
                        `
 at ` + o0;
                  }
                  return P;
                }),
                  (F.buildMessage = function (c, P) {
                    var t = {
                      literal: function (t0) {
                        return '"' + z(t0.text) + '"';
                      },
                      class: function (t0) {
                        var e0 = t0.parts.map(function (l0) {
                          return Array.isArray(l0)
                            ? a0(l0[0]) + "-" + a0(l0[1])
                            : a0(l0);
                        });
                        return (
                          "[" + (t0.inverted ? "^" : "") + e0.join("") + "]"
                        );
                      },
                      any: function () {
                        return "any character";
                      },
                      end: function () {
                        return "end of input";
                      },
                      other: function (t0) {
                        return t0.description;
                      },
                    };
                    function H(t0) {
                      return t0.charCodeAt(0).toString(16).toUpperCase();
                    }
                    function z(t0) {
                      return t0
                        .replace(/\\/g, "\\\\")
                        .replace(/"/g, '\\"')
                        .replace(/\0/g, "\\0")
                        .replace(/\t/g, "\\t")
                        .replace(/\n/g, "\\n")
                        .replace(/\r/g, "\\r")
                        .replace(/[\x00-\x0F]/g, function (e0) {
                          return "\\x0" + H(e0);
                        })
                        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e0) {
                          return "\\x" + H(e0);
                        });
                    }
                    function a0(t0) {
                      return t0
                        .replace(/\\/g, "\\\\")
                        .replace(/\]/g, "\\]")
                        .replace(/\^/g, "\\^")
                        .replace(/-/g, "\\-")
                        .replace(/\0/g, "\\0")
                        .replace(/\t/g, "\\t")
                        .replace(/\n/g, "\\n")
                        .replace(/\r/g, "\\r")
                        .replace(/[\x00-\x0F]/g, function (e0) {
                          return "\\x0" + H(e0);
                        })
                        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (e0) {
                          return "\\x" + H(e0);
                        });
                    }
                    function o0(t0) {
                      return t[t0.type](t0);
                    }
                    function E0(t0) {
                      var e0 = t0.map(o0),
                        l0,
                        R0;
                      if ((e0.sort(), e0.length > 0)) {
                        for (l0 = 1, R0 = 1; l0 < e0.length; l0++)
                          e0[l0 - 1] !== e0[l0] && ((e0[R0] = e0[l0]), R0++);
                        e0.length = R0;
                      }
                      switch (e0.length) {
                        case 1:
                          return e0[0];
                        case 2:
                          return e0[0] + " or " + e0[1];
                        default:
                          return (
                            e0.slice(0, -1).join(", ") +
                            ", or " +
                            e0[e0.length - 1]
                          );
                      }
                    }
                    function f0(t0) {
                      return t0 ? '"' + z(t0) + '"' : "end of input";
                    }
                    return "Expected " + E0(c) + " but " + f0(P) + " found.";
                  }));
                function Z(c, P) {
                  P = P !== void 0 ? P : {};
                  var t = {},
                    H = P.grammarSource,
                    z = { pgn: gt, tags: da, game: Vr, games: Ep },
                    a0 = gt,
                    o0 = "\uFEFF",
                    E0 = "Event",
                    f0 = "event",
                    t0 = "Site",
                    e0 = "site",
                    l0 = "Date",
                    R0 = "date",
                    ce = "Round",
                    Ft = "round",
                    Kt = "White",
                    Qe = "white",
                    It = "Black",
                    Dt = "black",
                    Le = "Result",
                    Ut = "result",
                    Ye = "WhiteTitle",
                    Gt = "Whitetitle",
                    ue = "whitetitle",
                    qt = "whiteTitle",
                    Xe = "BlackTitle",
                    Zt = "Blacktitle",
                    Wt = "blacktitle",
                    Ht = "blackTitle",
                    Vt = "WhiteELO",
                    zt = "WhiteElo",
                    Je = "Whiteelo",
                    Qt = "whiteelo",
                    Yt = "whiteElo",
                    et = "BlackELO",
                    Xt = "BlackElo",
                    Jt = "Blackelo",
                    er = "blackelo",
                    tr = "blackElo",
                    tt = "WhiteUSCF",
                    rr = "WhiteUscf",
                    nr = "Whiteuscf",
                    ir = "whiteuscf",
                    rt = "whiteUscf",
                    sr = "BlackUSCF",
                    ar = "BlackUscf",
                    or = "Blackuscf",
                    lr = "blackuscf",
                    fr = "blackUscf",
                    cr = "WhiteNA",
                    ur = "WhiteNa",
                    pr = "Whitena",
                    hr = "whitena",
                    nt = "whiteNa",
                    gr = "whiteNA",
                    dr = "BlackNA",
                    mr = "BlackNa",
                    vr = "Blackna",
                    kr = "blackna",
                    $r = "blackNA",
                    br = "blackNa",
                    Cr = "WhiteType",
                    yr = "Whitetype",
                    wr = "whitetype",
                    _r = "whiteType",
                    y = "BlackType",
                    Z0 = "Blacktype",
                    x0 = "blacktype",
                    pe = "blackType",
                    R = "EventDate",
                    W0 = "Eventdate",
                    c0 = "eventdate",
                    B0 = "eventDate",
                    Er = "EventSponsor",
                    M0 = "Eventsponsor",
                    it = "eventsponsor",
                    st = "eventSponsor",
                    D = "Section",
                    Ar = "section",
                    at = "Stage",
                    Mr = "stage",
                    ot = "Board",
                    Sr = "board",
                    Lr = "Opening",
                    xr = "opening",
                    lt = "Variation",
                    ft = "variation",
                    Nr = "SubVariation",
                    Tr = "Subvariation",
                    Pr = "subvariation",
                    ct = "subVariation",
                    xe = "ECO",
                    Or = "Eco",
                    Rr = "eco",
                    ut = "NIC",
                    Br = "Nic",
                    v0 = "nic",
                    b = "Time",
                    w = "time",
                    _ = "UTCTime",
                    U = "UTCtime",
                    q = "UtcTime",
                    n0 = "Utctime",
                    G0 = "utctime",
                    he = "utcTime",
                    Ni = "UTCDate",
                    Ti = "UTCdate",
                    Pi = "UtcDate",
                    Oi = "Utcdate",
                    Ri = "utcdate",
                    Bi = "utcDate",
                    ji = "TimeControl",
                    Fi = "Timecontrol",
                    Ki = "timecontrol",
                    Ii = "timeControl",
                    Di = "SetUp",
                    Ui = "Setup",
                    Gi = "setup",
                    qi = "setUp",
                    Zi = "FEN",
                    Wi = "Fen",
                    Hi = "fen",
                    Vi = "Termination",
                    zi = "termination",
                    Qi = "Annotator",
                    Yi = "annotator",
                    Xi = "Mode",
                    Ji = "mode",
                    es = "PlyCount",
                    ts = "Plycount",
                    rs = "plycount",
                    ns = "plyCount",
                    is = "Variant",
                    ss = "variant",
                    as = "WhiteRatingDiff",
                    os = "BlackRatingDiff",
                    ls = "WhiteFideId",
                    fs = "BlackFideId",
                    cs = "WhiteTeam",
                    us = "BlackTeam",
                    ps = "Clock",
                    hs = "WhiteClock",
                    gs = "BlackClock",
                    jr = '"',
                    ds = "\\",
                    Fr = ".",
                    Ne = ":",
                    Ln = "/",
                    ms = "?",
                    Kr = "-",
                    xn = "+",
                    vs = "*",
                    ks = "1-0",
                    $s = "0-1",
                    bs = "1/2-1/2",
                    Cs = "1/2",
                    ys = "=",
                    ws = "%csl",
                    _s = "%cal",
                    Nn = "%",
                    Es = "%eval",
                    As = "[%",
                    Ms = "}",
                    Ir = ",",
                    Go = "Y",
                    qo = "G",
                    Zo = "R",
                    Wo = "B",
                    Ho = "O",
                    Vo = "C",
                    zo = "{",
                    Qo = "[",
                    Yo = "]",
                    Xo = ";",
                    Ss = "clk",
                    Ls = "egt",
                    xs = "emt",
                    Ns = "mct",
                    Jo = "(",
                    el = ")",
                    Ts = " ",
                    tl = "e.p.",
                    Ps = "O-O-O",
                    Os = "O-O",
                    rl = "@",
                    Rs = "Z0",
                    Dr = "+-",
                    Bs = "$$$",
                    nl = "#",
                    il = "$",
                    js = "!!",
                    Fs = "??",
                    Ks = "!?",
                    Is = "?!",
                    sl = "!",
                    al = "\u203C",
                    ol = "\u2047",
                    ll = "\u2049",
                    fl = "\u2048",
                    cl = "\u25A1",
                    ul = "\u221E",
                    pl = "\u2A72",
                    hl = "\u2A71",
                    gl = "\xB1",
                    dl = "\u2213",
                    Ds = "-+",
                    ml = "\u2A00",
                    vl = "\u27F3",
                    kl = "\u2192",
                    $l = "\u2191",
                    bl = "\u21C6",
                    Cl = "D",
                    yl = "x",
                    Te = /^[ \t\n\r]/,
                    Us = /^[\n\r]/,
                    Gs = /^[\-a-zA-Z0-9_.]/,
                    wl = /^[^"\\\r\n]/,
                    H0 = /^[0-9?]/,
                    j0 = /^[0-9]/,
                    _l = /^[BNW]/,
                    qs = /^[^\n\r]/,
                    El = /^[1-8a-h]/,
                    Al = /^[RNBQKP]/,
                    Ml = /^[RNBQ]/,
                    Sl = /^[a-h]/,
                    Ll = /^[1-8]/,
                    xl = /^[\-x]/,
                    Nl = d("\uFEFF", !1),
                    Tl = d("Event", !1),
                    Pl = d("event", !1),
                    Ol = d("Site", !1),
                    Rl = d("site", !1),
                    Bl = d("Date", !1),
                    jl = d("date", !1),
                    Fl = d("Round", !1),
                    Kl = d("round", !1),
                    Il = d("White", !1),
                    Dl = d("white", !1),
                    Ul = d("Black", !1),
                    Gl = d("black", !1),
                    ql = d("Result", !1),
                    Zl = d("result", !1),
                    Wl = d("WhiteTitle", !1),
                    Hl = d("Whitetitle", !1),
                    Vl = d("whitetitle", !1),
                    zl = d("whiteTitle", !1),
                    Ql = d("BlackTitle", !1),
                    Yl = d("Blacktitle", !1),
                    Xl = d("blacktitle", !1),
                    Jl = d("blackTitle", !1),
                    ef = d("WhiteELO", !1),
                    tf = d("WhiteElo", !1),
                    rf = d("Whiteelo", !1),
                    nf = d("whiteelo", !1),
                    sf = d("whiteElo", !1),
                    af = d("BlackELO", !1),
                    of = d("BlackElo", !1),
                    lf = d("Blackelo", !1),
                    ff = d("blackelo", !1),
                    cf = d("blackElo", !1),
                    uf = d("WhiteUSCF", !1),
                    pf = d("WhiteUscf", !1),
                    hf = d("Whiteuscf", !1),
                    gf = d("whiteuscf", !1),
                    df = d("whiteUscf", !1),
                    mf = d("BlackUSCF", !1),
                    vf = d("BlackUscf", !1),
                    kf = d("Blackuscf", !1),
                    $f = d("blackuscf", !1),
                    bf = d("blackUscf", !1),
                    Cf = d("WhiteNA", !1),
                    yf = d("WhiteNa", !1),
                    wf = d("Whitena", !1),
                    _f = d("whitena", !1),
                    Ef = d("whiteNa", !1),
                    Af = d("whiteNA", !1),
                    Mf = d("BlackNA", !1),
                    Sf = d("BlackNa", !1),
                    Lf = d("Blackna", !1),
                    xf = d("blackna", !1),
                    Nf = d("blackNA", !1),
                    Tf = d("blackNa", !1),
                    Pf = d("WhiteType", !1),
                    Of = d("Whitetype", !1),
                    Rf = d("whitetype", !1),
                    Bf = d("whiteType", !1),
                    jf = d("BlackType", !1),
                    Ff = d("Blacktype", !1),
                    Kf = d("blacktype", !1),
                    If = d("blackType", !1),
                    Df = d("EventDate", !1),
                    Uf = d("Eventdate", !1),
                    Gf = d("eventdate", !1),
                    qf = d("eventDate", !1),
                    Zf = d("EventSponsor", !1),
                    Wf = d("Eventsponsor", !1),
                    Hf = d("eventsponsor", !1),
                    Vf = d("eventSponsor", !1),
                    zf = d("Section", !1),
                    Qf = d("section", !1),
                    Yf = d("Stage", !1),
                    Xf = d("stage", !1),
                    Jf = d("Board", !1),
                    ec = d("board", !1),
                    tc = d("Opening", !1),
                    rc = d("opening", !1),
                    nc = d("Variation", !1),
                    ic = d("variation", !1),
                    sc = d("SubVariation", !1),
                    ac = d("Subvariation", !1),
                    oc = d("subvariation", !1),
                    lc = d("subVariation", !1),
                    fc = d("ECO", !1),
                    cc = d("Eco", !1),
                    uc = d("eco", !1),
                    pc = d("NIC", !1),
                    hc = d("Nic", !1),
                    gc = d("nic", !1),
                    dc = d("Time", !1),
                    mc = d("time", !1),
                    vc = d("UTCTime", !1),
                    kc = d("UTCtime", !1),
                    $c = d("UtcTime", !1),
                    bc = d("Utctime", !1),
                    Cc = d("utctime", !1),
                    yc = d("utcTime", !1),
                    wc = d("UTCDate", !1),
                    _c = d("UTCdate", !1),
                    Ec = d("UtcDate", !1),
                    Ac = d("Utcdate", !1),
                    Mc = d("utcdate", !1),
                    Sc = d("utcDate", !1),
                    Lc = d("TimeControl", !1),
                    xc = d("Timecontrol", !1),
                    Nc = d("timecontrol", !1),
                    Tc = d("timeControl", !1),
                    Pc = d("SetUp", !1),
                    Oc = d("Setup", !1),
                    Rc = d("setup", !1),
                    Bc = d("setUp", !1),
                    jc = d("FEN", !1),
                    Fc = d("Fen", !1),
                    Kc = d("fen", !1),
                    Ic = d("Termination", !1),
                    Dc = d("termination", !1),
                    Uc = d("Annotator", !1),
                    Gc = d("annotator", !1),
                    qc = d("Mode", !1),
                    Zc = d("mode", !1),
                    Wc = d("PlyCount", !1),
                    Hc = d("Plycount", !1),
                    Vc = d("plycount", !1),
                    zc = d("plyCount", !1),
                    Qc = d("Variant", !1),
                    Yc = d("variant", !1),
                    Xc = d("WhiteRatingDiff", !1),
                    Jc = d("BlackRatingDiff", !1),
                    e1 = d("WhiteFideId", !1),
                    t1 = d("BlackFideId", !1),
                    r1 = d("WhiteTeam", !1),
                    n1 = d("BlackTeam", !1),
                    i1 = d("Clock", !1),
                    s1 = d("WhiteClock", !1),
                    a1 = d("BlackClock", !1),
                    Zs = ha("whitespace"),
                    Pe = N0(
                      [
                        " ",
                        "	",
                        `
`,
                        "\r",
                      ],
                      !1,
                      !1,
                    ),
                    Ws = N0(
                      [
                        `
`,
                        "\r",
                      ],
                      !1,
                      !1,
                    ),
                    Hs = N0(
                      ["-", ["a", "z"], ["A", "Z"], ["0", "9"], "_", "."],
                      !1,
                      !1,
                    ),
                    Ur = d('"', !1),
                    o1 = N0(
                      [
                        '"',
                        "\\",
                        "\r",
                        `
`,
                      ],
                      !0,
                      !1,
                    ),
                    Vs = d("\\", !1),
                    V0 = N0([["0", "9"], "?"], !1, !1),
                    Gr = d(".", !1),
                    F0 = N0([["0", "9"]], !1, !1),
                    Oe = d(":", !1),
                    Tn = d("/", !1),
                    l1 = N0(["B", "N", "W"], !1, !1),
                    zs = d("?", !1),
                    qr = d("-", !1),
                    Pn = d("+", !1),
                    Qs = d("*", !1),
                    f1 = d("1-0", !1),
                    c1 = d("0-1", !1),
                    u1 = d("1/2-1/2", !1),
                    p1 = d("1/2", !1),
                    On = d("=", !1),
                    h1 = d("%csl", !1),
                    g1 = d("%cal", !1),
                    Rn = d("%", !1),
                    d1 = d("%eval", !1),
                    m1 = d("[%", !1),
                    Ys = d("}", !1),
                    Xs = yp(),
                    Js = N0(
                      [
                        `
`,
                        "\r",
                      ],
                      !0,
                      !1,
                    ),
                    Zr = d(",", !1),
                    v1 = d("Y", !1),
                    k1 = d("G", !1),
                    $1 = d("R", !1),
                    b1 = d("B", !1),
                    C1 = d("O", !1),
                    y1 = d("C", !1),
                    w1 = d("{", !1),
                    _1 = d("[", !1),
                    E1 = d("]", !1),
                    A1 = d(";", !1),
                    M1 = d("clk", !1),
                    S1 = d("egt", !1),
                    L1 = d("emt", !1),
                    x1 = d("mct", !1),
                    N1 = d("(", !1),
                    T1 = d(")", !1),
                    P1 = ha("integer"),
                    ea = d(" ", !1),
                    O1 = d("e.p.", !1),
                    R1 = d("O-O-O", !1),
                    B1 = d("O-O", !1),
                    j1 = d("@", !1),
                    F1 = d("Z0", !1),
                    ta = d("+-", !1),
                    K1 = d("$$$", !1),
                    I1 = d("#", !1),
                    D1 = d("$", !1),
                    U1 = d("!!", !1),
                    G1 = d("??", !1),
                    q1 = d("!?", !1),
                    Z1 = d("?!", !1),
                    W1 = d("!", !1),
                    H1 = d("\u203C", !1),
                    V1 = d("\u2047", !1),
                    z1 = d("\u2049", !1),
                    Q1 = d("\u2048", !1),
                    Y1 = d("\u25A1", !1),
                    X1 = d("\u221E", !1),
                    J1 = d("\u2A72", !1),
                    e2 = d("\u2A71", !1),
                    t2 = d("\xB1", !1),
                    r2 = d("\u2213", !1),
                    n2 = d("-+", !1),
                    i2 = d("\u2A00", !1),
                    s2 = d("\u27F3", !1),
                    a2 = d("\u2192", !1),
                    o2 = d("\u2191", !1),
                    l2 = d("\u21C6", !1),
                    f2 = d("D", !1),
                    c2 = N0(
                      [
                        ["1", "8"],
                        ["a", "h"],
                      ],
                      !1,
                      !1,
                    ),
                    u2 = N0(["R", "N", "B", "Q", "K", "P"], !1, !1),
                    p2 = N0(["R", "N", "B", "Q"], !1, !1),
                    h2 = N0([["a", "h"]], !1, !1),
                    g2 = N0([["1", "8"]], !1, !1),
                    d2 = d("x", !1),
                    m2 = N0(["-", "x"], !1, !1),
                    ra = function (e, n) {
                      return n;
                    },
                    v2 = function (e, n) {
                      return [e].concat(n);
                    },
                    k2 = function (e) {
                      return e;
                    },
                    $2 = function (e, n, l) {
                      var o = Jr;
                      return (
                        (Jr = []),
                        { tags: e, gameComment: n, moves: l, messages: o }
                      );
                    },
                    na = function (e, n) {
                      return n;
                    },
                    b2 = function (e, n) {
                      var l = {};
                      return (
                        [e].concat(n).forEach(function (o) {
                          l[o.name] = o.value;
                        }),
                        l
                      );
                    },
                    C2 = function (e) {
                      return e === null ? {} : ((e.messages = Jr), e);
                    },
                    y2 = function (e) {
                      return e;
                    },
                    w2 = function (e) {
                      return { name: "Event", value: e };
                    },
                    _2 = function (e) {
                      return { name: "Site", value: e };
                    },
                    E2 = function (e) {
                      return { name: "Date", value: e };
                    },
                    A2 = function (e) {
                      return { name: "Round", value: e };
                    },
                    M2 = function (e) {
                      return { name: "WhiteTitle", value: e };
                    },
                    S2 = function (e) {
                      return { name: "BlackTitle", value: e };
                    },
                    L2 = function (e) {
                      return { name: "WhiteElo", value: e };
                    },
                    x2 = function (e) {
                      return { name: "BlackElo", value: e };
                    },
                    N2 = function (e) {
                      return { name: "WhiteUSCF", value: e };
                    },
                    T2 = function (e) {
                      return { name: "BlackUSCF", value: e };
                    },
                    P2 = function (e) {
                      return { name: "WhiteNA", value: e };
                    },
                    O2 = function (e) {
                      return { name: "BlackNA", value: e };
                    },
                    R2 = function (e) {
                      return { name: "WhiteType", value: e };
                    },
                    B2 = function (e) {
                      return { name: "BlackType", value: e };
                    },
                    j2 = function (e) {
                      return { name: "White", value: e };
                    },
                    F2 = function (e) {
                      return { name: "Black", value: e };
                    },
                    K2 = function (e) {
                      return { name: "Result", value: e };
                    },
                    I2 = function (e) {
                      return { name: "EventDate", value: e };
                    },
                    D2 = function (e) {
                      return { name: "EventSponsor", value: e };
                    },
                    U2 = function (e) {
                      return { name: "Section", value: e };
                    },
                    G2 = function (e) {
                      return { name: "Stage", value: e };
                    },
                    q2 = function (e) {
                      return { name: "Board", value: e };
                    },
                    Z2 = function (e) {
                      return { name: "Opening", value: e };
                    },
                    W2 = function (e) {
                      return { name: "Variation", value: e };
                    },
                    H2 = function (e) {
                      return { name: "SubVariation", value: e };
                    },
                    V2 = function (e) {
                      return { name: "ECO", value: e };
                    },
                    z2 = function (e) {
                      return { name: "NIC", value: e };
                    },
                    Q2 = function (e) {
                      return { name: "Time", value: e };
                    },
                    Y2 = function (e) {
                      return { name: "UTCTime", value: e };
                    },
                    X2 = function (e) {
                      return { name: "UTCDate", value: e };
                    },
                    J2 = function (e) {
                      return { name: "TimeControl", value: e };
                    },
                    eu = function (e) {
                      return { name: "SetUp", value: e };
                    },
                    tu = function (e) {
                      return { name: "FEN", value: e };
                    },
                    ru = function (e) {
                      return { name: "Termination", value: e };
                    },
                    nu = function (e) {
                      return { name: "Annotator", value: e };
                    },
                    iu = function (e) {
                      return { name: "Mode", value: e };
                    },
                    su = function (e) {
                      return { name: "PlyCount", value: e };
                    },
                    au = function (e) {
                      return { name: "Variant", value: e };
                    },
                    ou = function (e) {
                      return { name: "WhiteRatingDiff", value: e };
                    },
                    lu = function (e) {
                      return { name: "BlackRatingDiff", value: e };
                    },
                    fu = function (e) {
                      return { name: "WhiteFideId", value: e };
                    },
                    cu = function (e) {
                      return { name: "BlackFideId", value: e };
                    },
                    uu = function (e) {
                      return { name: "WhiteTeam", value: e };
                    },
                    pu = function (e) {
                      return { name: "BlackTeam", value: e };
                    },
                    hu = function (e) {
                      return { name: "Clock", value: e };
                    },
                    gu = function (e) {
                      return { name: "WhiteClock", value: e };
                    },
                    du = function (e) {
                      return { name: "BlackClock", value: e };
                    },
                    mu = function (e, n) {
                      return (
                        T0({
                          key: e,
                          value: n,
                          message: `Format of tag: "${e}" not correct: "${n}"`,
                        }),
                        { name: e, value: n }
                      );
                    },
                    vu = function (e, n) {
                      return (
                        T0({
                          key: e,
                          value: n,
                          message: `Tag: "${e}" not known: "${n}"`,
                        }),
                        { name: e, value: n }
                      );
                    },
                    ku = function (e) {
                      return e.join("");
                    },
                    $u = function (e) {
                      return e.map((n) => n.char || n).join("");
                    },
                    bu = function () {
                      return { type: "char", char: "\\" };
                    },
                    Cu = function () {
                      return { type: "char", char: '"' };
                    },
                    yu = function (e) {
                      return e;
                    },
                    wu = function (e, n, l) {
                      return {
                        value:
                          "" + e.join("") + "." + n.join("") + "." + l.join(""),
                        year: ve(e),
                        month: ve(n),
                        day: ve(l),
                      };
                    },
                    _u = function (e, n, l, o) {
                      let v = e.join("") + ":" + n.join("") + ":" + l.join(""),
                        E = 0;
                      return (
                        o &&
                          ((v = v + "." + o),
                          T0({
                            message: `Unusual use of millis in time: ${v}`,
                          }),
                          ve(o)),
                        {
                          value: v,
                          hour: ve(e),
                          minute: ve(n),
                          second: ve(l),
                          millis: E,
                        }
                      );
                    },
                    Eu = function (e) {
                      return e.join("");
                    },
                    Au = function (e) {
                      return e;
                    },
                    Mu = function (e, n) {
                      return e + "/" + n;
                    },
                    Su = function (e) {
                      return e;
                    },
                    Lu = function (e) {
                      return e;
                    },
                    xu = function (e) {
                      return (
                        e ||
                        (T0({ message: "Tag TimeControl has to have a value" }),
                        "")
                      );
                    },
                    ia = function (e, n) {
                      return n;
                    },
                    Nu = function (e, n) {
                      let l = [e].concat(n);
                      return ((l.value = l.map((o) => o.value).join(":")), l);
                    },
                    Tu = function (e) {
                      return e;
                    },
                    Pu = function () {
                      return { kind: "unknown", value: "?" };
                    },
                    Ou = function () {
                      return { kind: "unlimited", value: "-" };
                    },
                    Ru = function (e, n, l) {
                      return {
                        kind: "movesInSecondsIncrement",
                        moves: e,
                        seconds: n,
                        increment: l,
                        value: "" + e + "/" + n + "+" + l,
                      };
                    },
                    Bu = function (e, n) {
                      return {
                        kind: "movesInSeconds",
                        moves: e,
                        seconds: n,
                        value: "" + e + "/" + n,
                      };
                    },
                    ju = function (e, n) {
                      return {
                        kind: "increment",
                        seconds: e,
                        increment: n,
                        value: "" + e + "+" + n,
                      };
                    },
                    Fu = function (e) {
                      return { kind: "suddenDeath", seconds: e, value: "" + e };
                    },
                    Ku = function (e) {
                      return { kind: "hourglass", seconds: e, value: "*" + e };
                    },
                    Iu = function (e) {
                      return e;
                    },
                    Du = function (e) {
                      return e;
                    },
                    Uu = function (e) {
                      return e;
                    },
                    Gu = function (e) {
                      return e;
                    },
                    qu = function () {
                      return "1/2-1/2";
                    },
                    Zu = function (e) {
                      return e;
                    },
                    Wu = function (e) {
                      return e;
                    },
                    Hu = function () {
                      return 0;
                    },
                    Vu = function () {
                      return (
                        T0({ message: 'Use "-" for an unknown value' }),
                        0
                      );
                    },
                    zu = function (e) {
                      return Hn(e);
                    },
                    Qu = function (e, n, l, o, v, E, L, j) {
                      var X = j || [],
                        s0 = {};
                      return (
                        (s0.moveNumber = n),
                        (s0.notation = l),
                        E && (s0.commentAfter = E.comment),
                        e && (s0.commentMove = e.comment),
                        v && (s0.drawOffer = !0),
                        (s0.variations = L || []),
                        (s0.nag = o || null),
                        X.unshift(s0),
                        (s0.commentDiag = E),
                        X
                      );
                    },
                    Yu = function (e) {
                      return e;
                    },
                    Xu = function (e) {
                      return [e];
                    },
                    sa = function (e, n) {
                      return n;
                    },
                    Ju = function (e, n) {
                      return Y0([e].concat(n));
                    },
                    e5 = function () {},
                    t5 = function (e) {
                      return e;
                    },
                    r5 = function (e) {
                      return { comment: e };
                    },
                    aa = function (e, n) {
                      return n;
                    },
                    n5 = function (e, n) {
                      return Y0([{ colorFields: e }].concat(n[0]));
                    },
                    oa = function (e, n) {
                      return n;
                    },
                    i5 = function (e, n) {
                      return Y0([{ colorArrows: e }].concat(n[0]));
                    },
                    la = function (e, n, l) {
                      return l;
                    },
                    s5 = function (e, n, l) {
                      var o = {};
                      return ((o[e] = n), Y0([o].concat(l[0])));
                    },
                    fa = function (e, n, l) {
                      return l;
                    },
                    a5 = function (e, n, l) {
                      var o = {};
                      return ((o[e] = n), Y0([o].concat(l[0])));
                    },
                    ca = function (e, n) {
                      return n;
                    },
                    o5 = function (e, n) {
                      var l = {};
                      return ((l.eval = parseFloat(e)), Y0([l].concat(n[0])));
                    },
                    ua = function (e, n, l) {
                      return l;
                    },
                    l5 = function (e, n, l) {
                      var o = {};
                      return ((o[e] = n.join("")), Y0([o].concat(l[0])));
                    },
                    pa = function (e, n) {
                      return n;
                    },
                    f5 = function (e, n) {
                      return n.length > 0
                        ? Y0([{ comment: eo(e.join("")) }].concat(Ja(n[0])))
                        : { comment: e.join("") };
                    },
                    c5 = function (e) {
                      return e;
                    },
                    u5 = function (e) {
                      return e;
                    },
                    p5 = function (e) {
                      return e.join("");
                    },
                    h5 = function (e, n) {
                      var l = [];
                      l.push(e);
                      for (var o = 0; o < n.length; o++) l.push(n[o][2]);
                      return l;
                    },
                    g5 = function (e, n) {
                      return e + n;
                    },
                    d5 = function (e, n) {
                      var l = [];
                      l.push(e);
                      for (var o = 0; o < n.length; o++) l.push(n[o][2]);
                      return l;
                    },
                    m5 = function (e, n, l) {
                      return e + n + l;
                    },
                    v5 = function () {
                      return "Y";
                    },
                    k5 = function () {
                      return "G";
                    },
                    $5 = function () {
                      return "R";
                    },
                    b5 = function () {
                      return "B";
                    },
                    C5 = function () {
                      return "O";
                    },
                    y5 = function () {
                      return "C";
                    },
                    w5 = function (e, n) {
                      return e + n;
                    },
                    _5 = function () {
                      return "clk";
                    },
                    E5 = function () {
                      return "egt";
                    },
                    A5 = function () {
                      return "emt";
                    },
                    M5 = function () {
                      return "mct";
                    },
                    S5 = function (e, n, l, o) {
                      let v = n;
                      return (
                        e
                          ? (v = e + v)
                          : T0({ message: "Hours and minutes missing" }),
                        e &&
                          (e.match(/:/g) || []).length == 2 &&
                          e.search(":") == 2 &&
                          T0({
                            message: "Only 1 digit for hours normally used",
                          }),
                        l
                          ? (v += l)
                          : T0({
                              message: "Only 2 digit for seconds normally used",
                            }),
                        o &&
                          (T0({
                            message: "Unusual use of millis in clock value",
                          }),
                          (v += "." + o)),
                        v
                      );
                    },
                    L5 = function (e, n, l) {
                      let o = n;
                      return (
                        e
                          ? (o = e + o)
                          : T0({ message: "Hours and minutes missing" }),
                        e &&
                          (e.match(/:/g) || []).length == 2 &&
                          e.search(":") == 1 &&
                          T0({
                            message: "Only 2 digits for hours normally used",
                          }),
                        l
                          ? (o += l)
                          : T0({
                              message: "Only 2 digit for seconds normally used",
                            }),
                        o
                      );
                    },
                    x5 = function (e, n) {
                      return n ? e + n : (T0({ message: "No hours found" }), e);
                    },
                    N5 = function (e, n) {
                      let l = e;
                      return (n ? (l += n + ":") : (l += ":"), l);
                    },
                    T5 = function (e, n) {
                      let l = e;
                      return (
                        n
                          ? (l += n + ":")
                          : ((l += ":"),
                            T0({
                              message:
                                "Only 2 digits for minutes normally used",
                            })),
                        l
                      );
                    },
                    P5 = function (e) {
                      return e;
                    },
                    O5 = function (e, n) {
                      var l = n || [];
                      return (l.unshift(e), l);
                    },
                    R5 = function (e) {
                      return e;
                    },
                    B5 = function (e) {
                      return Hn(e);
                    },
                    j5 = function () {
                      return "";
                    },
                    F5 = function (e, n, l, o, v, E, L) {
                      var j = {};
                      return (
                        (j.fig = e || null),
                        (j.disc = n || null),
                        (j.strike = l || null),
                        (j.col = o),
                        (j.row = v),
                        (j.check = L || null),
                        (j.promotion = E),
                        (j.notation =
                          (e || "") +
                          (n || "") +
                          (l || "") +
                          o +
                          v +
                          (E || "") +
                          (L || "")),
                        j
                      );
                    },
                    K5 = function (e, n, l, o, v, E, L, j) {
                      var X = {};
                      return (
                        (X.fig = e || null),
                        (X.strike = o == "x" ? o : null),
                        (X.col = v),
                        (X.row = E),
                        (X.notation =
                          (e && e !== "P" ? e : "") +
                          n +
                          l +
                          (o == "x" ? o : "-") +
                          v +
                          E +
                          (L || "") +
                          (j || "")),
                        (X.check = j || null),
                        (X.promotion = L),
                        X
                      );
                    },
                    I5 = function (e, n, l, o, v, E) {
                      var L = {};
                      return (
                        (L.fig = e || null),
                        (L.strike = n || null),
                        (L.col = l),
                        (L.row = o),
                        (L.check = E || null),
                        (L.promotion = v),
                        (L.notation =
                          (e || "") +
                          (n || "") +
                          l +
                          o +
                          (v || "") +
                          (E || "")),
                        L
                      );
                    },
                    D5 = function (e) {
                      var n = {};
                      return (
                        (n.notation = "O-O-O" + (e || "")),
                        (n.check = e || null),
                        n
                      );
                    },
                    U5 = function (e) {
                      var n = {};
                      return (
                        (n.notation = "O-O" + (e || "")),
                        (n.check = e || null),
                        n
                      );
                    },
                    G5 = function (e, n, l) {
                      var o = {};
                      return (
                        (o.fig = e),
                        (o.drop = !0),
                        (o.col = n),
                        (o.row = l),
                        (o.notation = e + "@" + n + l),
                        o
                      );
                    },
                    q5 = function () {
                      var e = {};
                      return ((e.notation = "Z0"), e);
                    },
                    Z5 = function (e) {
                      return e[1];
                    },
                    W5 = function (e) {
                      return e[1];
                    },
                    H5 = function (e) {
                      return "=" + e;
                    },
                    V5 = function (e, n) {
                      var l = n || [];
                      return (l.unshift(e), l);
                    },
                    z5 = function (e) {
                      return "$" + e;
                    },
                    Q5 = function () {
                      return "$3";
                    },
                    Y5 = function () {
                      return "$4";
                    },
                    X5 = function () {
                      return "$5";
                    },
                    J5 = function () {
                      return "$6";
                    },
                    ep = function () {
                      return "$1";
                    },
                    tp = function () {
                      return "$2";
                    },
                    rp = function () {
                      return "$3";
                    },
                    np = function () {
                      return "$4";
                    },
                    ip = function () {
                      return "$5";
                    },
                    sp = function () {
                      return "$6";
                    },
                    ap = function () {
                      return "$7";
                    },
                    op = function () {
                      return "$10";
                    },
                    lp = function () {
                      return "$13";
                    },
                    fp = function () {
                      return "$14";
                    },
                    cp = function () {
                      return "$15";
                    },
                    up = function () {
                      return "$16";
                    },
                    pp = function () {
                      return "$17";
                    },
                    hp = function () {
                      return "$18";
                    },
                    gp = function () {
                      return "$19";
                    },
                    dp = function () {
                      return "$22";
                    },
                    mp = function () {
                      return "$32";
                    },
                    vp = function () {
                      return "$36";
                    },
                    kp = function () {
                      return "$40";
                    },
                    $p = function () {
                      return "$132";
                    },
                    bp = function () {
                      return "$220";
                    },
                    r = P.peg$currPos | 0,
                    $ = r,
                    Re = [{ line: 1, column: 1 }],
                    I0 = r,
                    Wr = P.peg$maxFailExpected || [],
                    h = P.peg$silentFails | 0,
                    pt;
                  if (P.startRule) {
                    if (!(P.startRule in z))
                      throw new Error(
                        `Can't start parsing from rule "` + P.startRule + '".',
                      );
                    a0 = z[P.startRule];
                  }
                  function Cp() {
                    return Bn($, r);
                  }
                  function d(e, n) {
                    return { type: "literal", text: e, ignoreCase: n };
                  }
                  function N0(e, n, l) {
                    return {
                      type: "class",
                      parts: e,
                      inverted: n,
                      ignoreCase: l,
                    };
                  }
                  function yp() {
                    return { type: "any" };
                  }
                  function wp() {
                    return { type: "end" };
                  }
                  function ha(e) {
                    return { type: "other", description: e };
                  }
                  function ga(e) {
                    var n = Re[e],
                      l;
                    if (n) return n;
                    if (e >= Re.length) l = Re.length - 1;
                    else for (l = e; !Re[--l];);
                    for (
                      n = Re[l], n = { line: n.line, column: n.column };
                      l < e;
                    )
                      (c.charCodeAt(l) === 10
                        ? (n.line++, (n.column = 1))
                        : n.column++,
                        l++);
                    return ((Re[e] = n), n);
                  }
                  function Bn(e, n, l) {
                    var o = ga(e),
                      v = ga(n),
                      E = {
                        source: H,
                        start: { offset: e, line: o.line, column: o.column },
                        end: { offset: n, line: v.line, column: v.column },
                      };
                    return E;
                  }
                  function g(e) {
                    r < I0 || (r > I0 && ((I0 = r), (Wr = [])), Wr.push(e));
                  }
                  function _p(e, n, l) {
                    return new F(F.buildMessage(e, n), e, n, l);
                  }
                  function Hr() {
                    var e;
                    return (
                      c.charCodeAt(r) === 65279
                        ? ((e = o0), r++)
                        : ((e = t), h === 0 && g(Nl)),
                      e
                    );
                  }
                  function Ep() {
                    var e, n, l, o, v, E;
                    if (((e = r), Hr(), N(), (n = r), (l = Vr()), l !== t)) {
                      for (
                        o = [],
                          v = r,
                          N(),
                          E = Vr(),
                          E !== t
                            ? (($ = v), (v = ra(l, E)))
                            : ((r = v), (v = t));
                        v !== t;
                      )
                        (o.push(v),
                          (v = r),
                          N(),
                          (E = Vr()),
                          E !== t
                            ? (($ = v), (v = ra(l, E)))
                            : ((r = v), (v = t)));
                      (($ = n), (n = v2(l, o)));
                    } else ((r = n), (n = t));
                    return (n === t && (n = null), ($ = e), (e = k2(n)), e);
                  }
                  function Vr() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      Hr(),
                      (n = da()),
                      (l = In()),
                      l === t && (l = null),
                      (o = gt()),
                      o !== t
                        ? (($ = e), (e = $2(n, l, o)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function da() {
                    var e, n, l, o, v, E;
                    if (((e = r), Hr(), N(), (n = r), (l = jn()), l !== t)) {
                      for (
                        o = [],
                          v = r,
                          N(),
                          E = jn(),
                          E !== t
                            ? (($ = v), (v = na(l, E)))
                            : ((r = v), (v = t));
                        v !== t;
                      )
                        (o.push(v),
                          (v = r),
                          N(),
                          (E = jn()),
                          E !== t
                            ? (($ = v), (v = na(l, E)))
                            : ((r = v), (v = t)));
                      (($ = n), (n = b2(l, o)));
                    } else ((r = n), (n = t));
                    return (
                      n === t && (n = null),
                      (l = N()),
                      ($ = e),
                      (e = C2(n)),
                      e
                    );
                  }
                  function jn() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = ge()),
                      n !== t
                        ? (N(),
                          (l = Ap()),
                          l !== t
                            ? (N(),
                              (o = z0()),
                              o !== t
                                ? (($ = e), (e = y2(l)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ap() {
                    var e, n, l, o, v;
                    return (
                      (e = r),
                      (n = Mp()),
                      n !== t
                        ? ((l = N()),
                          (o = r0()),
                          o !== t ? (($ = e), (e = w2(o))) : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e === t &&
                        ((e = r),
                        (n = Sp()),
                        n !== t
                          ? ((l = N()),
                            (o = r0()),
                            o !== t
                              ? (($ = e), (e = _2(o)))
                              : ((r = e), (e = t)))
                          : ((r = e), (e = t)),
                        e === t &&
                          ((e = r),
                          (n = va()),
                          n !== t
                            ? ((l = N()),
                              (o = Fn()),
                              o !== t
                                ? (($ = e), (e = E2(o)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)),
                          e === t &&
                            ((e = r),
                            (n = Lp()),
                            n !== t
                              ? ((l = N()),
                                (o = r0()),
                                o !== t
                                  ? (($ = e), (e = A2(o)))
                                  : ((r = e), (e = t)))
                              : ((r = e), (e = t)),
                            e === t &&
                              ((e = r),
                              (n = Tp()),
                              n !== t
                                ? ((l = N()),
                                  (o = r0()),
                                  o !== t
                                    ? (($ = e), (e = M2(o)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t)),
                              e === t &&
                                ((e = r),
                                (n = Pp()),
                                n !== t
                                  ? ((l = N()),
                                    (o = r0()),
                                    o !== t
                                      ? (($ = e), (e = S2(o)))
                                      : ((r = e), (e = t)))
                                  : ((r = e), (e = t)),
                                e === t &&
                                  ((e = r),
                                  (n = $a()),
                                  n !== t
                                    ? ((l = N()),
                                      (o = Ia()),
                                      o !== t
                                        ? (($ = e), (e = L2(o)))
                                        : ((r = e), (e = t)))
                                    : ((r = e), (e = t)),
                                  e === t &&
                                    ((e = r),
                                    (n = ba()),
                                    n !== t
                                      ? ((l = N()),
                                        (o = Ia()),
                                        o !== t
                                          ? (($ = e), (e = x2(o)))
                                          : ((r = e), (e = t)))
                                      : ((r = e), (e = t)),
                                    e === t &&
                                      ((e = r),
                                      (n = Ca()),
                                      n !== t
                                        ? ((l = N()),
                                          (o = ht()),
                                          o !== t
                                            ? (($ = e), (e = N2(o)))
                                            : ((r = e), (e = t)))
                                        : ((r = e), (e = t)),
                                      e === t &&
                                        ((e = r),
                                        (n = ya()),
                                        n !== t
                                          ? ((l = N()),
                                            (o = ht()),
                                            o !== t
                                              ? (($ = e), (e = T2(o)))
                                              : ((r = e), (e = t)))
                                          : ((r = e), (e = t)),
                                        e === t &&
                                          ((e = r),
                                          (n = Op()),
                                          n !== t
                                            ? ((l = N()),
                                              (o = r0()),
                                              o !== t
                                                ? (($ = e), (e = P2(o)))
                                                : ((r = e), (e = t)))
                                            : ((r = e), (e = t)),
                                          e === t &&
                                            ((e = r),
                                            (n = Rp()),
                                            n !== t
                                              ? ((l = N()),
                                                (o = r0()),
                                                o !== t
                                                  ? (($ = e), (e = O2(o)))
                                                  : ((r = e), (e = t)))
                                              : ((r = e), (e = t)),
                                            e === t &&
                                              ((e = r),
                                              (n = Bp()),
                                              n !== t
                                                ? ((l = N()),
                                                  (o = r0()),
                                                  o !== t
                                                    ? (($ = e), (e = R2(o)))
                                                    : ((r = e), (e = t)))
                                                : ((r = e), (e = t)),
                                              e === t &&
                                                ((e = r),
                                                (n = jp()),
                                                n !== t
                                                  ? ((l = N()),
                                                    (o = r0()),
                                                    o !== t
                                                      ? (($ = e), (e = B2(o)))
                                                      : ((r = e), (e = t)))
                                                  : ((r = e), (e = t)),
                                                e === t &&
                                                  ((e = r),
                                                  (n = xp()),
                                                  n !== t
                                                    ? ((l = N()),
                                                      (o = r0()),
                                                      o !== t
                                                        ? (($ = e), (e = j2(o)))
                                                        : ((r = e), (e = t)))
                                                    : ((r = e), (e = t)),
                                                  e === t &&
                                                    ((e = r),
                                                    (n = Np()),
                                                    n !== t
                                                      ? ((l = N()),
                                                        (o = r0()),
                                                        o !== t
                                                          ? (($ = e),
                                                            (e = F2(o)))
                                                          : ((r = e), (e = t)))
                                                      : ((r = e), (e = t)),
                                                    e === t &&
                                                      ((e = r),
                                                      (n = ka()),
                                                      n !== t
                                                        ? ((l = N()),
                                                          (o = uh()),
                                                          o !== t
                                                            ? (($ = e),
                                                              (e = K2(o)))
                                                            : ((r = e),
                                                              (e = t)))
                                                        : ((r = e), (e = t)),
                                                      e === t &&
                                                        ((e = r),
                                                        (n = wa()),
                                                        n !== t
                                                          ? ((l = N()),
                                                            (o = Fn()),
                                                            o !== t
                                                              ? (($ = e),
                                                                (e = I2(o)))
                                                              : ((r = e),
                                                                (e = t)))
                                                          : ((r = e), (e = t)),
                                                        e === t &&
                                                          ((e = r),
                                                          (n = Fp()),
                                                          n !== t
                                                            ? ((l = N()),
                                                              (o = r0()),
                                                              o !== t
                                                                ? (($ = e),
                                                                  (e = D2(o)))
                                                                : ((r = e),
                                                                  (e = t)))
                                                            : ((r = e),
                                                              (e = t)),
                                                          e === t &&
                                                            ((e = r),
                                                            (n = Kp()),
                                                            n !== t
                                                              ? ((l = N()),
                                                                (o = r0()),
                                                                o !== t
                                                                  ? (($ = e),
                                                                    (e = U2(o)))
                                                                  : ((r = e),
                                                                    (e = t)))
                                                              : ((r = e),
                                                                (e = t)),
                                                            e === t &&
                                                              ((e = r),
                                                              (n = Ip()),
                                                              n !== t
                                                                ? ((l = N()),
                                                                  (o = r0()),
                                                                  o !== t
                                                                    ? (($ = e),
                                                                      (e =
                                                                        G2(o)))
                                                                    : ((r = e),
                                                                      (e = t)))
                                                                : ((r = e),
                                                                  (e = t)),
                                                              e === t &&
                                                                ((e = r),
                                                                (n = _a()),
                                                                n !== t
                                                                  ? ((l = N()),
                                                                    (o = ht()),
                                                                    o !== t
                                                                      ? (($ =
                                                                          e),
                                                                        (e =
                                                                          q2(
                                                                            o,
                                                                          )))
                                                                      : ((r =
                                                                          e),
                                                                        (e =
                                                                          t)))
                                                                  : ((r = e),
                                                                    (e = t)),
                                                                e === t &&
                                                                  ((e = r),
                                                                  (n = Dp()),
                                                                  n !== t
                                                                    ? ((l =
                                                                        N()),
                                                                      (o =
                                                                        r0()),
                                                                      o !== t
                                                                        ? (($ =
                                                                            e),
                                                                          (e =
                                                                            Z2(
                                                                              o,
                                                                            )))
                                                                        : ((r =
                                                                            e),
                                                                          (e =
                                                                            t)))
                                                                    : ((r = e),
                                                                      (e = t)),
                                                                  e === t &&
                                                                    ((e = r),
                                                                    (n = Up()),
                                                                    n !== t
                                                                      ? ((l =
                                                                          N()),
                                                                        (o =
                                                                          r0()),
                                                                        o !== t
                                                                          ? (($ =
                                                                              e),
                                                                            (e =
                                                                              W2(
                                                                                o,
                                                                              )))
                                                                          : ((r =
                                                                              e),
                                                                            (e =
                                                                              t)))
                                                                      : ((r =
                                                                          e),
                                                                        (e =
                                                                          t)),
                                                                    e === t &&
                                                                      ((e = r),
                                                                      (n =
                                                                        Gp()),
                                                                      n !== t
                                                                        ? ((l =
                                                                            N()),
                                                                          (o =
                                                                            r0()),
                                                                          o !==
                                                                          t
                                                                            ? (($ =
                                                                                e),
                                                                              (e =
                                                                                H2(
                                                                                  o,
                                                                                )))
                                                                            : ((r =
                                                                                e),
                                                                              (e =
                                                                                t)))
                                                                        : ((r =
                                                                            e),
                                                                          (e =
                                                                            t)),
                                                                      e === t &&
                                                                        ((e =
                                                                          r),
                                                                        (n =
                                                                          qp()),
                                                                        n !== t
                                                                          ? ((l =
                                                                              N()),
                                                                            (o =
                                                                              r0()),
                                                                            o !==
                                                                            t
                                                                              ? (($ =
                                                                                  e),
                                                                                (e =
                                                                                  V2(
                                                                                    o,
                                                                                  )))
                                                                              : ((r =
                                                                                  e),
                                                                                (e =
                                                                                  t)))
                                                                          : ((r =
                                                                              e),
                                                                            (e =
                                                                              t)),
                                                                        e ===
                                                                          t &&
                                                                          ((e =
                                                                            r),
                                                                          (n =
                                                                            Zp()),
                                                                          n !==
                                                                          t
                                                                            ? ((l =
                                                                                N()),
                                                                              (o =
                                                                                r0()),
                                                                              o !==
                                                                              t
                                                                                ? (($ =
                                                                                    e),
                                                                                  (e =
                                                                                    z2(
                                                                                      o,
                                                                                    )))
                                                                                : ((r =
                                                                                    e),
                                                                                  (e =
                                                                                    t)))
                                                                            : ((r =
                                                                                e),
                                                                              (e =
                                                                                t)),
                                                                          e ===
                                                                            t &&
                                                                            ((e =
                                                                              r),
                                                                            (n =
                                                                              Ea()),
                                                                            n !==
                                                                            t
                                                                              ? ((l =
                                                                                  N()),
                                                                                (o =
                                                                                  Ra()),
                                                                                o !==
                                                                                t
                                                                                  ? (($ =
                                                                                      e),
                                                                                    (e =
                                                                                      Q2(
                                                                                        o,
                                                                                      )))
                                                                                  : ((r =
                                                                                      e),
                                                                                    (e =
                                                                                      t)))
                                                                              : ((r =
                                                                                  e),
                                                                                (e =
                                                                                  t)),
                                                                            e ===
                                                                              t &&
                                                                              ((e =
                                                                                r),
                                                                              (n =
                                                                                Aa()),
                                                                              n !==
                                                                              t
                                                                                ? ((l =
                                                                                    N()),
                                                                                  (o =
                                                                                    Ra()),
                                                                                  o !==
                                                                                  t
                                                                                    ? (($ =
                                                                                        e),
                                                                                      (e =
                                                                                        Y2(
                                                                                          o,
                                                                                        )))
                                                                                    : ((r =
                                                                                        e),
                                                                                      (e =
                                                                                        t)))
                                                                                : ((r =
                                                                                    e),
                                                                                  (e =
                                                                                    t)),
                                                                              e ===
                                                                                t &&
                                                                                ((e =
                                                                                  r),
                                                                                (n =
                                                                                  Ma()),
                                                                                n !==
                                                                                t
                                                                                  ? ((l =
                                                                                      N()),
                                                                                    (o =
                                                                                      Fn()),
                                                                                    o !==
                                                                                    t
                                                                                      ? (($ =
                                                                                          e),
                                                                                        (e =
                                                                                          X2(
                                                                                            o,
                                                                                          )))
                                                                                      : ((r =
                                                                                          e),
                                                                                        (e =
                                                                                          t)))
                                                                                  : ((r =
                                                                                      e),
                                                                                    (e =
                                                                                      t)),
                                                                                e ===
                                                                                  t &&
                                                                                  ((e =
                                                                                    r),
                                                                                  (n =
                                                                                    Sa()),
                                                                                  n !==
                                                                                  t
                                                                                    ? ((l =
                                                                                        N()),
                                                                                      (o =
                                                                                        fh()),
                                                                                      o !==
                                                                                      t
                                                                                        ? (($ =
                                                                                            e),
                                                                                          (e =
                                                                                            J2(
                                                                                              o,
                                                                                            )))
                                                                                        : ((r =
                                                                                            e),
                                                                                          (e =
                                                                                            t)))
                                                                                    : ((r =
                                                                                        e),
                                                                                      (e =
                                                                                        t)),
                                                                                  e ===
                                                                                    t &&
                                                                                    ((e =
                                                                                      r),
                                                                                    (n =
                                                                                      Wp()),
                                                                                    n !==
                                                                                    t
                                                                                      ? ((l =
                                                                                          N()),
                                                                                        (o =
                                                                                          r0()),
                                                                                        o !==
                                                                                        t
                                                                                          ? (($ =
                                                                                              e),
                                                                                            (e =
                                                                                              eu(
                                                                                                o,
                                                                                              )))
                                                                                          : ((r =
                                                                                              e),
                                                                                            (e =
                                                                                              t)))
                                                                                      : ((r =
                                                                                          e),
                                                                                        (e =
                                                                                          t)),
                                                                                    e ===
                                                                                      t &&
                                                                                      ((e =
                                                                                        r),
                                                                                      (n =
                                                                                        Hp()),
                                                                                      n !==
                                                                                      t
                                                                                        ? ((l =
                                                                                            N()),
                                                                                          (o =
                                                                                            r0()),
                                                                                          o !==
                                                                                          t
                                                                                            ? (($ =
                                                                                                e),
                                                                                              (e =
                                                                                                tu(
                                                                                                  o,
                                                                                                )))
                                                                                            : ((r =
                                                                                                e),
                                                                                              (e =
                                                                                                t)))
                                                                                        : ((r =
                                                                                            e),
                                                                                          (e =
                                                                                            t)),
                                                                                      e ===
                                                                                        t &&
                                                                                        ((e =
                                                                                          r),
                                                                                        (n =
                                                                                          Vp()),
                                                                                        n !==
                                                                                        t
                                                                                          ? ((l =
                                                                                              N()),
                                                                                            (o =
                                                                                              r0()),
                                                                                            o !==
                                                                                            t
                                                                                              ? (($ =
                                                                                                  e),
                                                                                                (e =
                                                                                                  ru(
                                                                                                    o,
                                                                                                  )))
                                                                                              : ((r =
                                                                                                  e),
                                                                                                (e =
                                                                                                  t)))
                                                                                          : ((r =
                                                                                              e),
                                                                                            (e =
                                                                                              t)),
                                                                                        e ===
                                                                                          t &&
                                                                                          ((e =
                                                                                            r),
                                                                                          (n =
                                                                                            zp()),
                                                                                          n !==
                                                                                          t
                                                                                            ? ((l =
                                                                                                N()),
                                                                                              (o =
                                                                                                r0()),
                                                                                              o !==
                                                                                              t
                                                                                                ? (($ =
                                                                                                    e),
                                                                                                  (e =
                                                                                                    nu(
                                                                                                      o,
                                                                                                    )))
                                                                                                : ((r =
                                                                                                    e),
                                                                                                  (e =
                                                                                                    t)))
                                                                                            : ((r =
                                                                                                e),
                                                                                              (e =
                                                                                                t)),
                                                                                          e ===
                                                                                            t &&
                                                                                            ((e =
                                                                                              r),
                                                                                            (n =
                                                                                              Qp()),
                                                                                            n !==
                                                                                            t
                                                                                              ? ((l =
                                                                                                  N()),
                                                                                                (o =
                                                                                                  r0()),
                                                                                                o !==
                                                                                                t
                                                                                                  ? (($ =
                                                                                                      e),
                                                                                                    (e =
                                                                                                      iu(
                                                                                                        o,
                                                                                                      )))
                                                                                                  : ((r =
                                                                                                      e),
                                                                                                    (e =
                                                                                                      t)))
                                                                                              : ((r =
                                                                                                  e),
                                                                                                (e =
                                                                                                  t)),
                                                                                            e ===
                                                                                              t &&
                                                                                              ((e =
                                                                                                r),
                                                                                              (n =
                                                                                                La()),
                                                                                              n !==
                                                                                              t
                                                                                                ? ((l =
                                                                                                    N()),
                                                                                                  (o =
                                                                                                    ht()),
                                                                                                  o !==
                                                                                                  t
                                                                                                    ? (($ =
                                                                                                        e),
                                                                                                      (e =
                                                                                                        su(
                                                                                                          o,
                                                                                                        )))
                                                                                                    : ((r =
                                                                                                        e),
                                                                                                      (e =
                                                                                                        t)))
                                                                                                : ((r =
                                                                                                    e),
                                                                                                  (e =
                                                                                                    t)),
                                                                                              e ===
                                                                                                t &&
                                                                                                ((e =
                                                                                                  r),
                                                                                                (n =
                                                                                                  Yp()),
                                                                                                n !==
                                                                                                t
                                                                                                  ? ((l =
                                                                                                      N()),
                                                                                                    (o =
                                                                                                      r0()),
                                                                                                    o !==
                                                                                                    t
                                                                                                      ? (($ =
                                                                                                          e),
                                                                                                        (e =
                                                                                                          au(
                                                                                                            o,
                                                                                                          )))
                                                                                                      : ((r =
                                                                                                          e),
                                                                                                        (e =
                                                                                                          t)))
                                                                                                  : ((r =
                                                                                                      e),
                                                                                                    (e =
                                                                                                      t)),
                                                                                                e ===
                                                                                                  t &&
                                                                                                  ((e =
                                                                                                    r),
                                                                                                  (n =
                                                                                                    Xp()),
                                                                                                  n !==
                                                                                                  t
                                                                                                    ? ((l =
                                                                                                        N()),
                                                                                                      (o =
                                                                                                        r0()),
                                                                                                      o !==
                                                                                                      t
                                                                                                        ? (($ =
                                                                                                            e),
                                                                                                          (e =
                                                                                                            ou(
                                                                                                              o,
                                                                                                            )))
                                                                                                        : ((r =
                                                                                                            e),
                                                                                                          (e =
                                                                                                            t)))
                                                                                                    : ((r =
                                                                                                        e),
                                                                                                      (e =
                                                                                                        t)),
                                                                                                  e ===
                                                                                                    t &&
                                                                                                    ((e =
                                                                                                      r),
                                                                                                    (n =
                                                                                                      Jp()),
                                                                                                    n !==
                                                                                                    t
                                                                                                      ? ((l =
                                                                                                          N()),
                                                                                                        (o =
                                                                                                          r0()),
                                                                                                        o !==
                                                                                                        t
                                                                                                          ? (($ =
                                                                                                              e),
                                                                                                            (e =
                                                                                                              lu(
                                                                                                                o,
                                                                                                              )))
                                                                                                          : ((r =
                                                                                                              e),
                                                                                                            (e =
                                                                                                              t)))
                                                                                                      : ((r =
                                                                                                          e),
                                                                                                        (e =
                                                                                                          t)),
                                                                                                    e ===
                                                                                                      t &&
                                                                                                      ((e =
                                                                                                        r),
                                                                                                      (n =
                                                                                                        eh()),
                                                                                                      n !==
                                                                                                      t
                                                                                                        ? ((l =
                                                                                                            N()),
                                                                                                          (o =
                                                                                                            r0()),
                                                                                                          o !==
                                                                                                          t
                                                                                                            ? (($ =
                                                                                                                e),
                                                                                                              (e =
                                                                                                                fu(
                                                                                                                  o,
                                                                                                                )))
                                                                                                            : ((r =
                                                                                                                e),
                                                                                                              (e =
                                                                                                                t)))
                                                                                                        : ((r =
                                                                                                            e),
                                                                                                          (e =
                                                                                                            t)),
                                                                                                      e ===
                                                                                                        t &&
                                                                                                        ((e =
                                                                                                          r),
                                                                                                        (n =
                                                                                                          th()),
                                                                                                        n !==
                                                                                                        t
                                                                                                          ? ((l =
                                                                                                              N()),
                                                                                                            (o =
                                                                                                              r0()),
                                                                                                            o !==
                                                                                                            t
                                                                                                              ? (($ =
                                                                                                                  e),
                                                                                                                (e =
                                                                                                                  cu(
                                                                                                                    o,
                                                                                                                  )))
                                                                                                              : ((r =
                                                                                                                  e),
                                                                                                                (e =
                                                                                                                  t)))
                                                                                                          : ((r =
                                                                                                              e),
                                                                                                            (e =
                                                                                                              t)),
                                                                                                        e ===
                                                                                                          t &&
                                                                                                          ((e =
                                                                                                            r),
                                                                                                          (n =
                                                                                                            rh()),
                                                                                                          n !==
                                                                                                          t
                                                                                                            ? ((l =
                                                                                                                N()),
                                                                                                              (o =
                                                                                                                r0()),
                                                                                                              o !==
                                                                                                              t
                                                                                                                ? (($ =
                                                                                                                    e),
                                                                                                                  (e =
                                                                                                                    uu(
                                                                                                                      o,
                                                                                                                    )))
                                                                                                                : ((r =
                                                                                                                    e),
                                                                                                                  (e =
                                                                                                                    t)))
                                                                                                            : ((r =
                                                                                                                e),
                                                                                                              (e =
                                                                                                                t)),
                                                                                                          e ===
                                                                                                            t &&
                                                                                                            ((e =
                                                                                                              r),
                                                                                                            (n =
                                                                                                              nh()),
                                                                                                            n !==
                                                                                                            t
                                                                                                              ? ((l =
                                                                                                                  N()),
                                                                                                                (o =
                                                                                                                  r0()),
                                                                                                                o !==
                                                                                                                t
                                                                                                                  ? (($ =
                                                                                                                      e),
                                                                                                                    (e =
                                                                                                                      pu(
                                                                                                                        o,
                                                                                                                      )))
                                                                                                                  : ((r =
                                                                                                                      e),
                                                                                                                    (e =
                                                                                                                      t)))
                                                                                                              : ((r =
                                                                                                                  e),
                                                                                                                (e =
                                                                                                                  t)),
                                                                                                            e ===
                                                                                                              t &&
                                                                                                              ((e =
                                                                                                                r),
                                                                                                              (n =
                                                                                                                xa()),
                                                                                                              n !==
                                                                                                              t
                                                                                                                ? ((l =
                                                                                                                    N()),
                                                                                                                  (o =
                                                                                                                    ah()),
                                                                                                                  o !==
                                                                                                                  t
                                                                                                                    ? (($ =
                                                                                                                        e),
                                                                                                                      (e =
                                                                                                                        hu(
                                                                                                                          o,
                                                                                                                        )))
                                                                                                                    : ((r =
                                                                                                                        e),
                                                                                                                      (e =
                                                                                                                        t)))
                                                                                                                : ((r =
                                                                                                                    e),
                                                                                                                  (e =
                                                                                                                    t)),
                                                                                                              e ===
                                                                                                                t &&
                                                                                                                ((e =
                                                                                                                  r),
                                                                                                                (n =
                                                                                                                  Na()),
                                                                                                                n !==
                                                                                                                t
                                                                                                                  ? ((l =
                                                                                                                      N()),
                                                                                                                    (o =
                                                                                                                      ja()),
                                                                                                                    o !==
                                                                                                                    t
                                                                                                                      ? (($ =
                                                                                                                          e),
                                                                                                                        (e =
                                                                                                                          gu(
                                                                                                                            o,
                                                                                                                          )))
                                                                                                                      : ((r =
                                                                                                                          e),
                                                                                                                        (e =
                                                                                                                          t)))
                                                                                                                  : ((r =
                                                                                                                      e),
                                                                                                                    (e =
                                                                                                                      t)),
                                                                                                                e ===
                                                                                                                  t &&
                                                                                                                  ((e =
                                                                                                                    r),
                                                                                                                  (n =
                                                                                                                    Ta()),
                                                                                                                  n !==
                                                                                                                  t
                                                                                                                    ? ((l =
                                                                                                                        N()),
                                                                                                                      (o =
                                                                                                                        ja()),
                                                                                                                      o !==
                                                                                                                      t
                                                                                                                        ? (($ =
                                                                                                                            e),
                                                                                                                          (e =
                                                                                                                            du(
                                                                                                                              o,
                                                                                                                            )))
                                                                                                                        : ((r =
                                                                                                                            e),
                                                                                                                          (e =
                                                                                                                            t)))
                                                                                                                    : ((r =
                                                                                                                        e),
                                                                                                                      (e =
                                                                                                                        t)),
                                                                                                                  e ===
                                                                                                                    t &&
                                                                                                                    ((e =
                                                                                                                      r),
                                                                                                                    (n =
                                                                                                                      r),
                                                                                                                    h++,
                                                                                                                    (l =
                                                                                                                      ma()),
                                                                                                                    h--,
                                                                                                                    l !==
                                                                                                                    t
                                                                                                                      ? ((r =
                                                                                                                          n),
                                                                                                                        (n =
                                                                                                                          void 0))
                                                                                                                      : (n =
                                                                                                                          t),
                                                                                                                    n !==
                                                                                                                    t
                                                                                                                      ? ((l =
                                                                                                                          zr()),
                                                                                                                        (o =
                                                                                                                          N()),
                                                                                                                        (v =
                                                                                                                          r0()),
                                                                                                                        v !==
                                                                                                                        t
                                                                                                                          ? (($ =
                                                                                                                              e),
                                                                                                                            (e =
                                                                                                                              mu(
                                                                                                                                l,
                                                                                                                                v,
                                                                                                                              )))
                                                                                                                          : ((r =
                                                                                                                              e),
                                                                                                                            (e =
                                                                                                                              t)))
                                                                                                                      : ((r =
                                                                                                                          e),
                                                                                                                        (e =
                                                                                                                          t)),
                                                                                                                    e ===
                                                                                                                      t &&
                                                                                                                      ((e =
                                                                                                                        r),
                                                                                                                      (n =
                                                                                                                        r),
                                                                                                                      h++,
                                                                                                                      (l =
                                                                                                                        ma()),
                                                                                                                      h--,
                                                                                                                      l ===
                                                                                                                      t
                                                                                                                        ? (n =
                                                                                                                            void 0)
                                                                                                                        : ((r =
                                                                                                                            n),
                                                                                                                          (n =
                                                                                                                            t)),
                                                                                                                      n !==
                                                                                                                      t
                                                                                                                        ? ((l =
                                                                                                                            zr()),
                                                                                                                          (o =
                                                                                                                            N()),
                                                                                                                          (v =
                                                                                                                            r0()),
                                                                                                                          v !==
                                                                                                                          t
                                                                                                                            ? (($ =
                                                                                                                                e),
                                                                                                                              (e =
                                                                                                                                vu(
                                                                                                                                  l,
                                                                                                                                  v,
                                                                                                                                )))
                                                                                                                            : ((r =
                                                                                                                                e),
                                                                                                                              (e =
                                                                                                                                t)))
                                                                                                                        : ((r =
                                                                                                                            e),
                                                                                                                          (e =
                                                                                                                            t)))))))))))))))))))))))))))))))))))))))))))))))))),
                      e
                    );
                  }
                  function ma() {
                    var e;
                    return (
                      (e = va()),
                      e === t &&
                        ((e = $a()),
                        e === t &&
                          ((e = ba()),
                          e === t &&
                            ((e = Ca()),
                            e === t &&
                              ((e = ya()),
                              e === t &&
                                ((e = ka()),
                                e === t &&
                                  ((e = wa()),
                                  e === t &&
                                    ((e = _a()),
                                    e === t &&
                                      ((e = Ea()),
                                      e === t &&
                                        ((e = Aa()),
                                        e === t &&
                                          ((e = Ma()),
                                          e === t &&
                                            ((e = Sa()),
                                            e === t &&
                                              ((e = La()),
                                              e === t &&
                                                ((e = xa()),
                                                e === t &&
                                                  ((e = Na()),
                                                  e === t &&
                                                    (e = Ta()))))))))))))))),
                      e
                    );
                  }
                  function Mp() {
                    var e;
                    return (
                      c.substr(r, 5) === E0
                        ? ((e = E0), (r += 5))
                        : ((e = t), h === 0 && g(Tl)),
                      e === t &&
                        (c.substr(r, 5) === f0
                          ? ((e = f0), (r += 5))
                          : ((e = t), h === 0 && g(Pl))),
                      e
                    );
                  }
                  function Sp() {
                    var e;
                    return (
                      c.substr(r, 4) === t0
                        ? ((e = t0), (r += 4))
                        : ((e = t), h === 0 && g(Ol)),
                      e === t &&
                        (c.substr(r, 4) === e0
                          ? ((e = e0), (r += 4))
                          : ((e = t), h === 0 && g(Rl))),
                      e
                    );
                  }
                  function va() {
                    var e;
                    return (
                      c.substr(r, 4) === l0
                        ? ((e = l0), (r += 4))
                        : ((e = t), h === 0 && g(Bl)),
                      e === t &&
                        (c.substr(r, 4) === R0
                          ? ((e = R0), (r += 4))
                          : ((e = t), h === 0 && g(jl))),
                      e
                    );
                  }
                  function Lp() {
                    var e;
                    return (
                      c.substr(r, 5) === ce
                        ? ((e = ce), (r += 5))
                        : ((e = t), h === 0 && g(Fl)),
                      e === t &&
                        (c.substr(r, 5) === Ft
                          ? ((e = Ft), (r += 5))
                          : ((e = t), h === 0 && g(Kl))),
                      e
                    );
                  }
                  function xp() {
                    var e;
                    return (
                      c.substr(r, 5) === Kt
                        ? ((e = Kt), (r += 5))
                        : ((e = t), h === 0 && g(Il)),
                      e === t &&
                        (c.substr(r, 5) === Qe
                          ? ((e = Qe), (r += 5))
                          : ((e = t), h === 0 && g(Dl))),
                      e
                    );
                  }
                  function Np() {
                    var e;
                    return (
                      c.substr(r, 5) === It
                        ? ((e = It), (r += 5))
                        : ((e = t), h === 0 && g(Ul)),
                      e === t &&
                        (c.substr(r, 5) === Dt
                          ? ((e = Dt), (r += 5))
                          : ((e = t), h === 0 && g(Gl))),
                      e
                    );
                  }
                  function ka() {
                    var e;
                    return (
                      c.substr(r, 6) === Le
                        ? ((e = Le), (r += 6))
                        : ((e = t), h === 0 && g(ql)),
                      e === t &&
                        (c.substr(r, 6) === Ut
                          ? ((e = Ut), (r += 6))
                          : ((e = t), h === 0 && g(Zl))),
                      e
                    );
                  }
                  function Tp() {
                    var e;
                    return (
                      c.substr(r, 10) === Ye
                        ? ((e = Ye), (r += 10))
                        : ((e = t), h === 0 && g(Wl)),
                      e === t &&
                        (c.substr(r, 10) === Gt
                          ? ((e = Gt), (r += 10))
                          : ((e = t), h === 0 && g(Hl)),
                        e === t &&
                          (c.substr(r, 10) === ue
                            ? ((e = ue), (r += 10))
                            : ((e = t), h === 0 && g(Vl)),
                          e === t &&
                            (c.substr(r, 10) === qt
                              ? ((e = qt), (r += 10))
                              : ((e = t), h === 0 && g(zl))))),
                      e
                    );
                  }
                  function Pp() {
                    var e;
                    return (
                      c.substr(r, 10) === Xe
                        ? ((e = Xe), (r += 10))
                        : ((e = t), h === 0 && g(Ql)),
                      e === t &&
                        (c.substr(r, 10) === Zt
                          ? ((e = Zt), (r += 10))
                          : ((e = t), h === 0 && g(Yl)),
                        e === t &&
                          (c.substr(r, 10) === Wt
                            ? ((e = Wt), (r += 10))
                            : ((e = t), h === 0 && g(Xl)),
                          e === t &&
                            (c.substr(r, 10) === Ht
                              ? ((e = Ht), (r += 10))
                              : ((e = t), h === 0 && g(Jl))))),
                      e
                    );
                  }
                  function $a() {
                    var e;
                    return (
                      c.substr(r, 8) === Vt
                        ? ((e = Vt), (r += 8))
                        : ((e = t), h === 0 && g(ef)),
                      e === t &&
                        (c.substr(r, 8) === zt
                          ? ((e = zt), (r += 8))
                          : ((e = t), h === 0 && g(tf)),
                        e === t &&
                          (c.substr(r, 8) === Je
                            ? ((e = Je), (r += 8))
                            : ((e = t), h === 0 && g(rf)),
                          e === t &&
                            (c.substr(r, 8) === Qt
                              ? ((e = Qt), (r += 8))
                              : ((e = t), h === 0 && g(nf)),
                            e === t &&
                              (c.substr(r, 8) === Yt
                                ? ((e = Yt), (r += 8))
                                : ((e = t), h === 0 && g(sf)))))),
                      e
                    );
                  }
                  function ba() {
                    var e;
                    return (
                      c.substr(r, 8) === et
                        ? ((e = et), (r += 8))
                        : ((e = t), h === 0 && g(af)),
                      e === t &&
                        (c.substr(r, 8) === Xt
                          ? ((e = Xt), (r += 8))
                          : ((e = t), h === 0 && g(of)),
                        e === t &&
                          (c.substr(r, 8) === Jt
                            ? ((e = Jt), (r += 8))
                            : ((e = t), h === 0 && g(lf)),
                          e === t &&
                            (c.substr(r, 8) === er
                              ? ((e = er), (r += 8))
                              : ((e = t), h === 0 && g(ff)),
                            e === t &&
                              (c.substr(r, 8) === tr
                                ? ((e = tr), (r += 8))
                                : ((e = t), h === 0 && g(cf)))))),
                      e
                    );
                  }
                  function Ca() {
                    var e;
                    return (
                      c.substr(r, 9) === tt
                        ? ((e = tt), (r += 9))
                        : ((e = t), h === 0 && g(uf)),
                      e === t &&
                        (c.substr(r, 9) === rr
                          ? ((e = rr), (r += 9))
                          : ((e = t), h === 0 && g(pf)),
                        e === t &&
                          (c.substr(r, 9) === nr
                            ? ((e = nr), (r += 9))
                            : ((e = t), h === 0 && g(hf)),
                          e === t &&
                            (c.substr(r, 9) === ir
                              ? ((e = ir), (r += 9))
                              : ((e = t), h === 0 && g(gf)),
                            e === t &&
                              (c.substr(r, 9) === rt
                                ? ((e = rt), (r += 9))
                                : ((e = t), h === 0 && g(df)))))),
                      e
                    );
                  }
                  function ya() {
                    var e;
                    return (
                      c.substr(r, 9) === sr
                        ? ((e = sr), (r += 9))
                        : ((e = t), h === 0 && g(mf)),
                      e === t &&
                        (c.substr(r, 9) === ar
                          ? ((e = ar), (r += 9))
                          : ((e = t), h === 0 && g(vf)),
                        e === t &&
                          (c.substr(r, 9) === or
                            ? ((e = or), (r += 9))
                            : ((e = t), h === 0 && g(kf)),
                          e === t &&
                            (c.substr(r, 9) === lr
                              ? ((e = lr), (r += 9))
                              : ((e = t), h === 0 && g($f)),
                            e === t &&
                              (c.substr(r, 9) === fr
                                ? ((e = fr), (r += 9))
                                : ((e = t), h === 0 && g(bf)))))),
                      e
                    );
                  }
                  function Op() {
                    var e;
                    return (
                      c.substr(r, 7) === cr
                        ? ((e = cr), (r += 7))
                        : ((e = t), h === 0 && g(Cf)),
                      e === t &&
                        (c.substr(r, 7) === ur
                          ? ((e = ur), (r += 7))
                          : ((e = t), h === 0 && g(yf)),
                        e === t &&
                          (c.substr(r, 7) === pr
                            ? ((e = pr), (r += 7))
                            : ((e = t), h === 0 && g(wf)),
                          e === t &&
                            (c.substr(r, 7) === hr
                              ? ((e = hr), (r += 7))
                              : ((e = t), h === 0 && g(_f)),
                            e === t &&
                              (c.substr(r, 7) === nt
                                ? ((e = nt), (r += 7))
                                : ((e = t), h === 0 && g(Ef)),
                              e === t &&
                                (c.substr(r, 7) === gr
                                  ? ((e = gr), (r += 7))
                                  : ((e = t), h === 0 && g(Af))))))),
                      e
                    );
                  }
                  function Rp() {
                    var e;
                    return (
                      c.substr(r, 7) === dr
                        ? ((e = dr), (r += 7))
                        : ((e = t), h === 0 && g(Mf)),
                      e === t &&
                        (c.substr(r, 7) === mr
                          ? ((e = mr), (r += 7))
                          : ((e = t), h === 0 && g(Sf)),
                        e === t &&
                          (c.substr(r, 7) === vr
                            ? ((e = vr), (r += 7))
                            : ((e = t), h === 0 && g(Lf)),
                          e === t &&
                            (c.substr(r, 7) === kr
                              ? ((e = kr), (r += 7))
                              : ((e = t), h === 0 && g(xf)),
                            e === t &&
                              (c.substr(r, 7) === $r
                                ? ((e = $r), (r += 7))
                                : ((e = t), h === 0 && g(Nf)),
                              e === t &&
                                (c.substr(r, 7) === br
                                  ? ((e = br), (r += 7))
                                  : ((e = t), h === 0 && g(Tf))))))),
                      e
                    );
                  }
                  function Bp() {
                    var e;
                    return (
                      c.substr(r, 9) === Cr
                        ? ((e = Cr), (r += 9))
                        : ((e = t), h === 0 && g(Pf)),
                      e === t &&
                        (c.substr(r, 9) === yr
                          ? ((e = yr), (r += 9))
                          : ((e = t), h === 0 && g(Of)),
                        e === t &&
                          (c.substr(r, 9) === wr
                            ? ((e = wr), (r += 9))
                            : ((e = t), h === 0 && g(Rf)),
                          e === t &&
                            (c.substr(r, 9) === _r
                              ? ((e = _r), (r += 9))
                              : ((e = t), h === 0 && g(Bf))))),
                      e
                    );
                  }
                  function jp() {
                    var e;
                    return (
                      c.substr(r, 9) === y
                        ? ((e = y), (r += 9))
                        : ((e = t), h === 0 && g(jf)),
                      e === t &&
                        (c.substr(r, 9) === Z0
                          ? ((e = Z0), (r += 9))
                          : ((e = t), h === 0 && g(Ff)),
                        e === t &&
                          (c.substr(r, 9) === x0
                            ? ((e = x0), (r += 9))
                            : ((e = t), h === 0 && g(Kf)),
                          e === t &&
                            (c.substr(r, 9) === pe
                              ? ((e = pe), (r += 9))
                              : ((e = t), h === 0 && g(If))))),
                      e
                    );
                  }
                  function wa() {
                    var e;
                    return (
                      c.substr(r, 9) === R
                        ? ((e = R), (r += 9))
                        : ((e = t), h === 0 && g(Df)),
                      e === t &&
                        (c.substr(r, 9) === W0
                          ? ((e = W0), (r += 9))
                          : ((e = t), h === 0 && g(Uf)),
                        e === t &&
                          (c.substr(r, 9) === c0
                            ? ((e = c0), (r += 9))
                            : ((e = t), h === 0 && g(Gf)),
                          e === t &&
                            (c.substr(r, 9) === B0
                              ? ((e = B0), (r += 9))
                              : ((e = t), h === 0 && g(qf))))),
                      e
                    );
                  }
                  function Fp() {
                    var e;
                    return (
                      c.substr(r, 12) === Er
                        ? ((e = Er), (r += 12))
                        : ((e = t), h === 0 && g(Zf)),
                      e === t &&
                        (c.substr(r, 12) === M0
                          ? ((e = M0), (r += 12))
                          : ((e = t), h === 0 && g(Wf)),
                        e === t &&
                          (c.substr(r, 12) === it
                            ? ((e = it), (r += 12))
                            : ((e = t), h === 0 && g(Hf)),
                          e === t &&
                            (c.substr(r, 12) === st
                              ? ((e = st), (r += 12))
                              : ((e = t), h === 0 && g(Vf))))),
                      e
                    );
                  }
                  function Kp() {
                    var e;
                    return (
                      c.substr(r, 7) === D
                        ? ((e = D), (r += 7))
                        : ((e = t), h === 0 && g(zf)),
                      e === t &&
                        (c.substr(r, 7) === Ar
                          ? ((e = Ar), (r += 7))
                          : ((e = t), h === 0 && g(Qf))),
                      e
                    );
                  }
                  function Ip() {
                    var e;
                    return (
                      c.substr(r, 5) === at
                        ? ((e = at), (r += 5))
                        : ((e = t), h === 0 && g(Yf)),
                      e === t &&
                        (c.substr(r, 5) === Mr
                          ? ((e = Mr), (r += 5))
                          : ((e = t), h === 0 && g(Xf))),
                      e
                    );
                  }
                  function _a() {
                    var e;
                    return (
                      c.substr(r, 5) === ot
                        ? ((e = ot), (r += 5))
                        : ((e = t), h === 0 && g(Jf)),
                      e === t &&
                        (c.substr(r, 5) === Sr
                          ? ((e = Sr), (r += 5))
                          : ((e = t), h === 0 && g(ec))),
                      e
                    );
                  }
                  function Dp() {
                    var e;
                    return (
                      c.substr(r, 7) === Lr
                        ? ((e = Lr), (r += 7))
                        : ((e = t), h === 0 && g(tc)),
                      e === t &&
                        (c.substr(r, 7) === xr
                          ? ((e = xr), (r += 7))
                          : ((e = t), h === 0 && g(rc))),
                      e
                    );
                  }
                  function Up() {
                    var e;
                    return (
                      c.substr(r, 9) === lt
                        ? ((e = lt), (r += 9))
                        : ((e = t), h === 0 && g(nc)),
                      e === t &&
                        (c.substr(r, 9) === ft
                          ? ((e = ft), (r += 9))
                          : ((e = t), h === 0 && g(ic))),
                      e
                    );
                  }
                  function Gp() {
                    var e;
                    return (
                      c.substr(r, 12) === Nr
                        ? ((e = Nr), (r += 12))
                        : ((e = t), h === 0 && g(sc)),
                      e === t &&
                        (c.substr(r, 12) === Tr
                          ? ((e = Tr), (r += 12))
                          : ((e = t), h === 0 && g(ac)),
                        e === t &&
                          (c.substr(r, 12) === Pr
                            ? ((e = Pr), (r += 12))
                            : ((e = t), h === 0 && g(oc)),
                          e === t &&
                            (c.substr(r, 12) === ct
                              ? ((e = ct), (r += 12))
                              : ((e = t), h === 0 && g(lc))))),
                      e
                    );
                  }
                  function qp() {
                    var e;
                    return (
                      c.substr(r, 3) === xe
                        ? ((e = xe), (r += 3))
                        : ((e = t), h === 0 && g(fc)),
                      e === t &&
                        (c.substr(r, 3) === Or
                          ? ((e = Or), (r += 3))
                          : ((e = t), h === 0 && g(cc)),
                        e === t &&
                          (c.substr(r, 3) === Rr
                            ? ((e = Rr), (r += 3))
                            : ((e = t), h === 0 && g(uc)))),
                      e
                    );
                  }
                  function Zp() {
                    var e;
                    return (
                      c.substr(r, 3) === ut
                        ? ((e = ut), (r += 3))
                        : ((e = t), h === 0 && g(pc)),
                      e === t &&
                        (c.substr(r, 3) === Br
                          ? ((e = Br), (r += 3))
                          : ((e = t), h === 0 && g(hc)),
                        e === t &&
                          (c.substr(r, 3) === v0
                            ? ((e = v0), (r += 3))
                            : ((e = t), h === 0 && g(gc)))),
                      e
                    );
                  }
                  function Ea() {
                    var e;
                    return (
                      c.substr(r, 4) === b
                        ? ((e = b), (r += 4))
                        : ((e = t), h === 0 && g(dc)),
                      e === t &&
                        (c.substr(r, 4) === w
                          ? ((e = w), (r += 4))
                          : ((e = t), h === 0 && g(mc))),
                      e
                    );
                  }
                  function Aa() {
                    var e;
                    return (
                      c.substr(r, 7) === _
                        ? ((e = _), (r += 7))
                        : ((e = t), h === 0 && g(vc)),
                      e === t &&
                        (c.substr(r, 7) === U
                          ? ((e = U), (r += 7))
                          : ((e = t), h === 0 && g(kc)),
                        e === t &&
                          (c.substr(r, 7) === q
                            ? ((e = q), (r += 7))
                            : ((e = t), h === 0 && g($c)),
                          e === t &&
                            (c.substr(r, 7) === n0
                              ? ((e = n0), (r += 7))
                              : ((e = t), h === 0 && g(bc)),
                            e === t &&
                              (c.substr(r, 7) === G0
                                ? ((e = G0), (r += 7))
                                : ((e = t), h === 0 && g(Cc)),
                              e === t &&
                                (c.substr(r, 7) === he
                                  ? ((e = he), (r += 7))
                                  : ((e = t), h === 0 && g(yc))))))),
                      e
                    );
                  }
                  function Ma() {
                    var e;
                    return (
                      c.substr(r, 7) === Ni
                        ? ((e = Ni), (r += 7))
                        : ((e = t), h === 0 && g(wc)),
                      e === t &&
                        (c.substr(r, 7) === Ti
                          ? ((e = Ti), (r += 7))
                          : ((e = t), h === 0 && g(_c)),
                        e === t &&
                          (c.substr(r, 7) === Pi
                            ? ((e = Pi), (r += 7))
                            : ((e = t), h === 0 && g(Ec)),
                          e === t &&
                            (c.substr(r, 7) === Oi
                              ? ((e = Oi), (r += 7))
                              : ((e = t), h === 0 && g(Ac)),
                            e === t &&
                              (c.substr(r, 7) === Ri
                                ? ((e = Ri), (r += 7))
                                : ((e = t), h === 0 && g(Mc)),
                              e === t &&
                                (c.substr(r, 7) === Bi
                                  ? ((e = Bi), (r += 7))
                                  : ((e = t), h === 0 && g(Sc))))))),
                      e
                    );
                  }
                  function Sa() {
                    var e;
                    return (
                      c.substr(r, 11) === ji
                        ? ((e = ji), (r += 11))
                        : ((e = t), h === 0 && g(Lc)),
                      e === t &&
                        (c.substr(r, 11) === Fi
                          ? ((e = Fi), (r += 11))
                          : ((e = t), h === 0 && g(xc)),
                        e === t &&
                          (c.substr(r, 11) === Ki
                            ? ((e = Ki), (r += 11))
                            : ((e = t), h === 0 && g(Nc)),
                          e === t &&
                            (c.substr(r, 11) === Ii
                              ? ((e = Ii), (r += 11))
                              : ((e = t), h === 0 && g(Tc))))),
                      e
                    );
                  }
                  function Wp() {
                    var e;
                    return (
                      c.substr(r, 5) === Di
                        ? ((e = Di), (r += 5))
                        : ((e = t), h === 0 && g(Pc)),
                      e === t &&
                        (c.substr(r, 5) === Ui
                          ? ((e = Ui), (r += 5))
                          : ((e = t), h === 0 && g(Oc)),
                        e === t &&
                          (c.substr(r, 5) === Gi
                            ? ((e = Gi), (r += 5))
                            : ((e = t), h === 0 && g(Rc)),
                          e === t &&
                            (c.substr(r, 5) === qi
                              ? ((e = qi), (r += 5))
                              : ((e = t), h === 0 && g(Bc))))),
                      e
                    );
                  }
                  function Hp() {
                    var e;
                    return (
                      c.substr(r, 3) === Zi
                        ? ((e = Zi), (r += 3))
                        : ((e = t), h === 0 && g(jc)),
                      e === t &&
                        (c.substr(r, 3) === Wi
                          ? ((e = Wi), (r += 3))
                          : ((e = t), h === 0 && g(Fc)),
                        e === t &&
                          (c.substr(r, 3) === Hi
                            ? ((e = Hi), (r += 3))
                            : ((e = t), h === 0 && g(Kc)))),
                      e
                    );
                  }
                  function Vp() {
                    var e;
                    return (
                      c.substr(r, 11) === Vi
                        ? ((e = Vi), (r += 11))
                        : ((e = t), h === 0 && g(Ic)),
                      e === t &&
                        (c.substr(r, 11) === zi
                          ? ((e = zi), (r += 11))
                          : ((e = t), h === 0 && g(Dc))),
                      e
                    );
                  }
                  function zp() {
                    var e;
                    return (
                      c.substr(r, 9) === Qi
                        ? ((e = Qi), (r += 9))
                        : ((e = t), h === 0 && g(Uc)),
                      e === t &&
                        (c.substr(r, 9) === Yi
                          ? ((e = Yi), (r += 9))
                          : ((e = t), h === 0 && g(Gc))),
                      e
                    );
                  }
                  function Qp() {
                    var e;
                    return (
                      c.substr(r, 4) === Xi
                        ? ((e = Xi), (r += 4))
                        : ((e = t), h === 0 && g(qc)),
                      e === t &&
                        (c.substr(r, 4) === Ji
                          ? ((e = Ji), (r += 4))
                          : ((e = t), h === 0 && g(Zc))),
                      e
                    );
                  }
                  function La() {
                    var e;
                    return (
                      c.substr(r, 8) === es
                        ? ((e = es), (r += 8))
                        : ((e = t), h === 0 && g(Wc)),
                      e === t &&
                        (c.substr(r, 8) === ts
                          ? ((e = ts), (r += 8))
                          : ((e = t), h === 0 && g(Hc)),
                        e === t &&
                          (c.substr(r, 8) === rs
                            ? ((e = rs), (r += 8))
                            : ((e = t), h === 0 && g(Vc)),
                          e === t &&
                            (c.substr(r, 8) === ns
                              ? ((e = ns), (r += 8))
                              : ((e = t), h === 0 && g(zc))))),
                      e
                    );
                  }
                  function Yp() {
                    var e;
                    return (
                      c.substr(r, 7) === is
                        ? ((e = is), (r += 7))
                        : ((e = t), h === 0 && g(Qc)),
                      e === t &&
                        (c.substr(r, 7) === ss
                          ? ((e = ss), (r += 7))
                          : ((e = t), h === 0 && g(Yc))),
                      e
                    );
                  }
                  function Xp() {
                    var e;
                    return (
                      c.substr(r, 15) === as
                        ? ((e = as), (r += 15))
                        : ((e = t), h === 0 && g(Xc)),
                      e
                    );
                  }
                  function Jp() {
                    var e;
                    return (
                      c.substr(r, 15) === os
                        ? ((e = os), (r += 15))
                        : ((e = t), h === 0 && g(Jc)),
                      e
                    );
                  }
                  function eh() {
                    var e;
                    return (
                      c.substr(r, 11) === ls
                        ? ((e = ls), (r += 11))
                        : ((e = t), h === 0 && g(e1)),
                      e
                    );
                  }
                  function th() {
                    var e;
                    return (
                      c.substr(r, 11) === fs
                        ? ((e = fs), (r += 11))
                        : ((e = t), h === 0 && g(t1)),
                      e
                    );
                  }
                  function rh() {
                    var e;
                    return (
                      c.substr(r, 9) === cs
                        ? ((e = cs), (r += 9))
                        : ((e = t), h === 0 && g(r1)),
                      e
                    );
                  }
                  function nh() {
                    var e;
                    return (
                      c.substr(r, 9) === us
                        ? ((e = us), (r += 9))
                        : ((e = t), h === 0 && g(n1)),
                      e
                    );
                  }
                  function xa() {
                    var e;
                    return (
                      c.substr(r, 5) === ps
                        ? ((e = ps), (r += 5))
                        : ((e = t), h === 0 && g(i1)),
                      e
                    );
                  }
                  function Na() {
                    var e;
                    return (
                      c.substr(r, 10) === hs
                        ? ((e = hs), (r += 10))
                        : ((e = t), h === 0 && g(s1)),
                      e
                    );
                  }
                  function Ta() {
                    var e;
                    return (
                      c.substr(r, 10) === gs
                        ? ((e = gs), (r += 10))
                        : ((e = t), h === 0 && g(a1)),
                      e
                    );
                  }
                  function N() {
                    var e, n;
                    for (
                      h++,
                        e = [],
                        n = c.charAt(r),
                        Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe));
                      n !== t;
                    )
                      (e.push(n),
                        (n = c.charAt(r)),
                        Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe)));
                    return (h--, (n = t), h === 0 && g(Zs), e);
                  }
                  function Be() {
                    var e, n;
                    if (
                      ((e = []),
                      (n = c.charAt(r)),
                      Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe)),
                      n !== t)
                    )
                      for (; n !== t;)
                        (e.push(n),
                          (n = c.charAt(r)),
                          Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe)));
                    else e = t;
                    return e;
                  }
                  function ih() {
                    var e, n;
                    if (
                      ((e = []),
                      (n = c.charAt(r)),
                      Us.test(n) ? r++ : ((n = t), h === 0 && g(Ws)),
                      n !== t)
                    )
                      for (; n !== t;)
                        (e.push(n),
                          (n = c.charAt(r)),
                          Us.test(n) ? r++ : ((n = t), h === 0 && g(Ws)));
                    else e = t;
                    return e;
                  }
                  function zr() {
                    var e, n, l;
                    for (
                      e = r,
                        n = [],
                        l = c.charAt(r),
                        Gs.test(l) ? r++ : ((l = t), h === 0 && g(Hs));
                      l !== t;
                    )
                      (n.push(l),
                        (l = c.charAt(r)),
                        Gs.test(l) ? r++ : ((l = t), h === 0 && g(Hs)));
                    return (($ = e), (n = ku(n)), (e = n), e);
                  }
                  function k0() {
                    var e;
                    return (
                      c.charCodeAt(r) === 34
                        ? ((e = jr), r++)
                        : ((e = t), h === 0 && g(Ur)),
                      e
                    );
                  }
                  function r0() {
                    var e, n, l, o, v;
                    if (
                      ((e = r),
                      c.charCodeAt(r) === 34
                        ? ((n = jr), r++)
                        : ((n = t), h === 0 && g(Ur)),
                      n !== t)
                    ) {
                      for (Oa(), l = [], o = Pa(); o !== t;)
                        (l.push(o), (o = Pa()));
                      ((o = Oa()),
                        c.charCodeAt(r) === 34
                          ? ((v = jr), r++)
                          : ((v = t), h === 0 && g(Ur)),
                        v !== t ? (($ = e), (e = $u(l))) : ((r = e), (e = t)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Pa() {
                    var e, n, l, o;
                    return (
                      (e = c.charAt(r)),
                      wl.test(e) ? r++ : ((e = t), h === 0 && g(o1)),
                      e === t &&
                        ((e = r),
                        (n = sh()),
                        n !== t
                          ? ((l = r),
                            c.charCodeAt(r) === 92
                              ? ((o = ds), r++)
                              : ((o = t), h === 0 && g(Vs)),
                            o !== t && (($ = l), (o = bu())),
                            (l = o),
                            l === t &&
                              ((l = r),
                              c.charCodeAt(r) === 34
                                ? ((o = jr), r++)
                                : ((o = t), h === 0 && g(Ur)),
                              o !== t && (($ = l), (o = Cu())),
                              (l = o)),
                            l !== t
                              ? (($ = e), (e = yu(l)))
                              : ((r = e), (e = t)))
                          : ((r = e), (e = t))),
                      e
                    );
                  }
                  function Oa() {
                    var e, n;
                    for (
                      h++,
                        e = [],
                        n = c.charAt(r),
                        Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe));
                      n !== t;
                    )
                      (e.push(n),
                        (n = c.charAt(r)),
                        Te.test(n) ? r++ : ((n = t), h === 0 && g(Pe)));
                    return (h--, (n = t), h === 0 && g(Zs), e);
                  }
                  function sh() {
                    var e;
                    return (
                      c.charCodeAt(r) === 92
                        ? ((e = ds), r++)
                        : ((e = t), h === 0 && g(Vs)),
                      e
                    );
                  }
                  function Fn() {
                    var e, n, l, o, v, E, L, j, X;
                    return (
                      (e = r),
                      (n = k0()),
                      n !== t
                        ? ((l = r),
                          (o = c.charAt(r)),
                          H0.test(o) ? r++ : ((o = t), h === 0 && g(V0)),
                          o !== t
                            ? ((v = c.charAt(r)),
                              H0.test(v) ? r++ : ((v = t), h === 0 && g(V0)),
                              v !== t
                                ? ((E = c.charAt(r)),
                                  H0.test(E)
                                    ? r++
                                    : ((E = t), h === 0 && g(V0)),
                                  E !== t
                                    ? ((L = c.charAt(r)),
                                      H0.test(L)
                                        ? r++
                                        : ((L = t), h === 0 && g(V0)),
                                      L !== t
                                        ? ((o = [o, v, E, L]), (l = o))
                                        : ((r = l), (l = t)))
                                    : ((r = l), (l = t)))
                                : ((r = l), (l = t)))
                            : ((r = l), (l = t)),
                          l !== t
                            ? (c.charCodeAt(r) === 46
                                ? ((o = Fr), r++)
                                : ((o = t), h === 0 && g(Gr)),
                              o !== t
                                ? ((v = r),
                                  (E = c.charAt(r)),
                                  H0.test(E)
                                    ? r++
                                    : ((E = t), h === 0 && g(V0)),
                                  E !== t
                                    ? ((L = c.charAt(r)),
                                      H0.test(L)
                                        ? r++
                                        : ((L = t), h === 0 && g(V0)),
                                      L !== t
                                        ? ((E = [E, L]), (v = E))
                                        : ((r = v), (v = t)))
                                    : ((r = v), (v = t)),
                                  v !== t
                                    ? (c.charCodeAt(r) === 46
                                        ? ((E = Fr), r++)
                                        : ((E = t), h === 0 && g(Gr)),
                                      E !== t
                                        ? ((L = r),
                                          (j = c.charAt(r)),
                                          H0.test(j)
                                            ? r++
                                            : ((j = t), h === 0 && g(V0)),
                                          j !== t
                                            ? ((X = c.charAt(r)),
                                              H0.test(X)
                                                ? r++
                                                : ((X = t), h === 0 && g(V0)),
                                              X !== t
                                                ? ((j = [j, X]), (L = j))
                                                : ((r = L), (L = t)))
                                            : ((r = L), (L = t)),
                                          L !== t
                                            ? ((j = k0()),
                                              j !== t
                                                ? (($ = e), (e = wu(l, v, L)))
                                                : ((r = e), (e = t)))
                                            : ((r = e), (e = t)))
                                        : ((r = e), (e = t)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ra() {
                    var e, n, l, o, v, E, L, j, X;
                    if (((e = r), (n = k0()), n !== t)) {
                      if (
                        ((l = []),
                        (o = c.charAt(r)),
                        j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)),
                        o !== t)
                      )
                        for (; o !== t;)
                          (l.push(o),
                            (o = c.charAt(r)),
                            j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)));
                      else l = t;
                      if (l !== t)
                        if (
                          (c.charCodeAt(r) === 58
                            ? ((o = Ne), r++)
                            : ((o = t), h === 0 && g(Oe)),
                          o !== t)
                        ) {
                          if (
                            ((v = []),
                            (E = c.charAt(r)),
                            j0.test(E) ? r++ : ((E = t), h === 0 && g(F0)),
                            E !== t)
                          )
                            for (; E !== t;)
                              (v.push(E),
                                (E = c.charAt(r)),
                                j0.test(E) ? r++ : ((E = t), h === 0 && g(F0)));
                          else v = t;
                          if (v !== t)
                            if (
                              (c.charCodeAt(r) === 58
                                ? ((E = Ne), r++)
                                : ((E = t), h === 0 && g(Oe)),
                              E !== t)
                            ) {
                              if (
                                ((L = []),
                                (j = c.charAt(r)),
                                j0.test(j) ? r++ : ((j = t), h === 0 && g(F0)),
                                j !== t)
                              )
                                for (; j !== t;)
                                  (L.push(j),
                                    (j = c.charAt(r)),
                                    j0.test(j)
                                      ? r++
                                      : ((j = t), h === 0 && g(F0)));
                              else L = t;
                              L !== t
                                ? ((j = Ba()),
                                  j === t && (j = null),
                                  (X = k0()),
                                  X !== t
                                    ? (($ = e), (e = _u(l, v, L, j)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t));
                            } else ((r = e), (e = t));
                          else ((r = e), (e = t));
                        } else ((r = e), (e = t));
                      else ((r = e), (e = t));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Ba() {
                    var e, n, l, o;
                    if (
                      ((e = r),
                      c.charCodeAt(r) === 46
                        ? ((n = Fr), r++)
                        : ((n = t), h === 0 && g(Gr)),
                      n !== t)
                    ) {
                      if (
                        ((l = []),
                        (o = c.charAt(r)),
                        j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)),
                        o !== t)
                      )
                        for (; o !== t;)
                          (l.push(o),
                            (o = c.charAt(r)),
                            j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)));
                      else l = t;
                      l !== t ? (($ = e), (e = Eu(l))) : ((r = e), (e = t));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function ah() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = k0()),
                      n !== t
                        ? ((l = oh()),
                          l !== t
                            ? ((o = k0()),
                              o !== t
                                ? (($ = e), (e = Au(l)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function oh() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = lh()),
                      n !== t
                        ? (c.charCodeAt(r) === 47
                            ? ((l = Ln), r++)
                            : ((l = t), h === 0 && g(Tn)),
                          l !== t
                            ? ((o = Fa()),
                              o !== t
                                ? (($ = e), (e = Mu(n, o)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function lh() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      _l.test(e) ? r++ : ((e = t), h === 0 && g(l1)),
                      e
                    );
                  }
                  function ja() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = k0()),
                      n !== t
                        ? ((l = Fa()),
                          l !== t
                            ? ((o = k0()),
                              o !== t
                                ? (($ = e), (e = Su(l)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Fa() {
                    var e, n;
                    return (
                      (e = r),
                      (n = Wa()),
                      n !== t && (($ = e), (n = Lu(n))),
                      (e = n),
                      e
                    );
                  }
                  function fh() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = k0()),
                      n !== t
                        ? ((l = ch()),
                          (o = k0()),
                          o !== t ? (($ = e), (e = xu(l))) : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function ch() {
                    var e, n, l, o, v, E, L;
                    if (((e = r), (n = r), (l = Kn()), l !== t)) {
                      for (
                        o = [],
                          v = r,
                          c.charCodeAt(r) === 58
                            ? ((E = Ne), r++)
                            : ((E = t), h === 0 && g(Oe)),
                          E !== t
                            ? ((L = Kn()),
                              L !== t
                                ? (($ = v), (v = ia(l, L)))
                                : ((r = v), (v = t)))
                            : ((r = v), (v = t));
                        v !== t;
                      )
                        (o.push(v),
                          (v = r),
                          c.charCodeAt(r) === 58
                            ? ((E = Ne), r++)
                            : ((E = t), h === 0 && g(Oe)),
                          E !== t
                            ? ((L = Kn()),
                              L !== t
                                ? (($ = v), (v = ia(l, L)))
                                : ((r = v), (v = t)))
                            : ((r = v), (v = t)));
                      (($ = n), (n = Nu(l, o)));
                    } else ((r = n), (n = t));
                    return (
                      n === t && (n = null),
                      ($ = e),
                      (n = Tu(n)),
                      (e = n),
                      e
                    );
                  }
                  function Kn() {
                    var e, n, l, o, v, E;
                    return (
                      (e = r),
                      c.charCodeAt(r) === 63
                        ? ((n = ms), r++)
                        : ((n = t), h === 0 && g(zs)),
                      n !== t && (($ = e), (n = Pu())),
                      (e = n),
                      e === t &&
                        ((e = r),
                        c.charCodeAt(r) === 45
                          ? ((n = Kr), r++)
                          : ((n = t), h === 0 && g(qr)),
                        n !== t && (($ = e), (n = Ou())),
                        (e = n),
                        e === t &&
                          ((e = r),
                          (n = D0()),
                          n !== t
                            ? (c.charCodeAt(r) === 47
                                ? ((l = Ln), r++)
                                : ((l = t), h === 0 && g(Tn)),
                              l !== t
                                ? ((o = D0()),
                                  o !== t
                                    ? (c.charCodeAt(r) === 43
                                        ? ((v = xn), r++)
                                        : ((v = t), h === 0 && g(Pn)),
                                      v !== t
                                        ? ((E = D0()),
                                          E !== t
                                            ? (($ = e), (e = Ru(n, o, E)))
                                            : ((r = e), (e = t)))
                                        : ((r = e), (e = t)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)),
                          e === t &&
                            ((e = r),
                            (n = D0()),
                            n !== t
                              ? (c.charCodeAt(r) === 47
                                  ? ((l = Ln), r++)
                                  : ((l = t), h === 0 && g(Tn)),
                                l !== t
                                  ? ((o = D0()),
                                    o !== t
                                      ? (($ = e), (e = Bu(n, o)))
                                      : ((r = e), (e = t)))
                                  : ((r = e), (e = t)))
                              : ((r = e), (e = t)),
                            e === t &&
                              ((e = r),
                              (n = D0()),
                              n !== t
                                ? (c.charCodeAt(r) === 43
                                    ? ((l = xn), r++)
                                    : ((l = t), h === 0 && g(Pn)),
                                  l !== t
                                    ? ((o = D0()),
                                      o !== t
                                        ? (($ = e), (e = ju(n, o)))
                                        : ((r = e), (e = t)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t)),
                              e === t &&
                                ((e = r),
                                (n = D0()),
                                n !== t && (($ = e), (n = Fu(n))),
                                (e = n),
                                e === t &&
                                  ((e = r),
                                  c.charCodeAt(r) === 42
                                    ? ((n = vs), r++)
                                    : ((n = t), h === 0 && g(Qs)),
                                  n !== t
                                    ? ((l = D0()),
                                      l !== t
                                        ? (($ = e), (e = Ku(l)))
                                        : ((r = e), (e = t)))
                                    : ((r = e), (e = t)))))))),
                      e
                    );
                  }
                  function uh() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = k0()),
                      n !== t
                        ? ((l = Ka()),
                          l !== t
                            ? ((o = k0()),
                              o !== t
                                ? (($ = e), (e = Iu(l)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ka() {
                    var e, n;
                    return (
                      (e = r),
                      c.substr(r, 3) === ks
                        ? ((n = ks), (r += 3))
                        : ((n = t), h === 0 && g(f1)),
                      n !== t && (($ = e), (n = Du(n))),
                      (e = n),
                      e === t &&
                        ((e = r),
                        c.substr(r, 3) === $s
                          ? ((n = $s), (r += 3))
                          : ((n = t), h === 0 && g(c1)),
                        n !== t && (($ = e), (n = Uu(n))),
                        (e = n),
                        e === t &&
                          ((e = r),
                          c.substr(r, 7) === bs
                            ? ((n = bs), (r += 7))
                            : ((n = t), h === 0 && g(u1)),
                          n !== t && (($ = e), (n = Gu(n))),
                          (e = n),
                          e === t &&
                            ((e = r),
                            c.substr(r, 3) === Cs
                              ? ((n = Cs), (r += 3))
                              : ((n = t), h === 0 && g(p1)),
                            n !== t && (($ = e), (n = qu())),
                            (e = n),
                            e === t &&
                              ((e = r),
                              c.charCodeAt(r) === 42
                                ? ((n = vs), r++)
                                : ((n = t), h === 0 && g(Qs)),
                              n !== t && (($ = e), (n = Zu(n))),
                              (e = n))))),
                      e
                    );
                  }
                  function Ia() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = ht()),
                      n !== t && (($ = e), (n = Wu(n))),
                      (e = n),
                      e === t &&
                        ((e = r),
                        (n = k0()),
                        n !== t
                          ? (c.charCodeAt(r) === 45
                              ? ((l = Kr), r++)
                              : ((l = t), h === 0 && g(qr)),
                            l !== t
                              ? ((o = k0()),
                                o !== t
                                  ? (($ = e), (e = Hu()))
                                  : ((r = e), (e = t)))
                              : ((r = e), (e = t)))
                          : ((r = e), (e = t)),
                        e === t &&
                          ((e = r),
                          (n = k0()),
                          n !== t
                            ? ((l = k0()),
                              l !== t
                                ? (($ = e), (e = Vu()))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))),
                      e
                    );
                  }
                  function ht() {
                    var e, n, l, o;
                    if (((e = r), (n = k0()), n !== t)) {
                      if (
                        ((l = []),
                        (o = c.charAt(r)),
                        j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)),
                        o !== t)
                      )
                        for (; o !== t;)
                          (l.push(o),
                            (o = c.charAt(r)),
                            j0.test(o) ? r++ : ((o = t), h === 0 && g(F0)));
                      else l = t;
                      l !== t
                        ? ((o = k0()),
                          o !== t ? (($ = e), (e = zu(l))) : ((r = e), (e = t)))
                        : ((r = e), (e = t));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function gt() {
                    var e, n, l, o, v, E, L, j, X, s0;
                    return (
                      (e = r),
                      Hr(),
                      (n = N()),
                      (l = In()),
                      l === t && (l = null),
                      N(),
                      (o = wh()),
                      o === t && (o = null),
                      N(),
                      (v = _h()),
                      v !== t
                        ? (N(),
                          (E = Ya()),
                          E === t && (E = null),
                          (L = ph()),
                          L === t && (L = null),
                          N(),
                          (j = In()),
                          j === t && (j = null),
                          N(),
                          (X = Va()),
                          X === t && (X = null),
                          (s0 = gt()),
                          s0 === t && (s0 = null),
                          ($ = e),
                          (e = Qu(l, o, v, E, L, j, X, s0)))
                        : ((r = e), (e = t)),
                      e === t &&
                        ((e = r),
                        N(),
                        (n = hh()),
                        n !== t
                          ? ((l = N()), ($ = e), (e = Yu(n)))
                          : ((r = e), (e = t))),
                      e
                    );
                  }
                  function ph() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = za()),
                      n !== t
                        ? (c.charCodeAt(r) === 61
                            ? ((l = ys), r++)
                            : ((l = t), h === 0 && g(On)),
                          l !== t
                            ? ((o = Qa()),
                              o !== t
                                ? ((n = [n, l, o]), (e = n))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function hh() {
                    var e, n;
                    return (
                      (e = r),
                      (n = Ka()),
                      n !== t && (($ = e), (n = Xu(n))),
                      (e = n),
                      e
                    );
                  }
                  function In() {
                    var e, n, l, o, v;
                    if (((e = r), (n = Dn()), n !== t)) {
                      for (
                        l = [],
                          o = r,
                          N(),
                          v = Dn(),
                          v !== t
                            ? (($ = o), (o = sa(n, v)))
                            : ((r = o), (o = t));
                        o !== t;
                      )
                        (l.push(o),
                          (o = r),
                          N(),
                          (v = Dn()),
                          v !== t
                            ? (($ = o), (o = sa(n, v)))
                            : ((r = o), (o = t)));
                      (($ = e), (e = Ju(n, l)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Dn() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = qa()),
                      n !== t
                        ? ((l = Za()),
                          l !== t ? (($ = e), (e = e5())) : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e === t &&
                        ((e = r),
                        (n = qa()),
                        n !== t
                          ? ((l = S0()),
                            l !== t
                              ? ((o = Za()),
                                o !== t
                                  ? (($ = e), (e = t5(l)))
                                  : ((r = e), (e = t)))
                              : ((r = e), (e = t)))
                          : ((r = e), (e = t)),
                        e === t &&
                          ((e = r),
                          (n = gh()),
                          n !== t && (($ = e), (n = r5(n))),
                          (e = n))),
                      e
                    );
                  }
                  function S0() {
                    var e, n, l, o, v, E, L, j, X, s0, J, G, p0;
                    if (((e = r), (n = N()), (l = ge()), l !== t))
                      if (
                        (c.substr(r, 4) === ws
                          ? ((o = ws), (r += 4))
                          : ((o = t), h === 0 && g(h1)),
                        o !== t)
                      )
                        if (((v = Be()), v !== t))
                          if (
                            ((E = dh()),
                            E === t && (E = null),
                            (L = N()),
                            (j = z0()),
                            j !== t)
                          ) {
                            for (
                              X = N(),
                                s0 = [],
                                J = r,
                                G = S0(),
                                G !== t && (($ = J), (G = aa(E, G))),
                                J = G;
                              J !== t;
                            )
                              (s0.push(J),
                                (J = r),
                                (G = S0()),
                                G !== t && (($ = J), (G = aa(E, G))),
                                (J = G));
                            (($ = e), (e = n5(E, s0)));
                          } else ((r = e), (e = t));
                        else ((r = e), (e = t));
                      else ((r = e), (e = t));
                    else ((r = e), (e = t));
                    if (e === t) {
                      if (((e = r), (n = N()), (l = ge()), l !== t))
                        if (
                          (c.substr(r, 4) === _s
                            ? ((o = _s), (r += 4))
                            : ((o = t), h === 0 && g(g1)),
                          o !== t)
                        )
                          if (((v = Be()), v !== t))
                            if (
                              ((E = mh()),
                              E === t && (E = null),
                              (L = N()),
                              (j = z0()),
                              j !== t)
                            ) {
                              for (
                                X = N(),
                                  s0 = [],
                                  J = r,
                                  G = S0(),
                                  G !== t && (($ = J), (G = oa(E, G))),
                                  J = G;
                                J !== t;
                              )
                                (s0.push(J),
                                  (J = r),
                                  (G = S0()),
                                  G !== t && (($ = J), (G = oa(E, G))),
                                  (J = G));
                              (($ = e), (e = i5(E, s0)));
                            } else ((r = e), (e = t));
                          else ((r = e), (e = t));
                        else ((r = e), (e = t));
                      else ((r = e), (e = t));
                      if (e === t) {
                        if (((e = r), (n = N()), (l = ge()), l !== t))
                          if (
                            (c.charCodeAt(r) === 37
                              ? ((o = Nn), r++)
                              : ((o = t), h === 0 && g(Rn)),
                            o !== t)
                          )
                            if (((v = kh()), v !== t))
                              if (((E = Be()), E !== t))
                                if (((L = Wa()), L !== t))
                                  if (((j = N()), (X = z0()), X !== t)) {
                                    for (
                                      s0 = N(),
                                        J = [],
                                        G = r,
                                        p0 = S0(),
                                        p0 !== t &&
                                          (($ = G), (p0 = la(v, L, p0))),
                                        G = p0;
                                      G !== t;
                                    )
                                      (J.push(G),
                                        (G = r),
                                        (p0 = S0()),
                                        p0 !== t &&
                                          (($ = G), (p0 = la(v, L, p0))),
                                        (G = p0));
                                    (($ = e), (e = s5(v, L, J)));
                                  } else ((r = e), (e = t));
                                else ((r = e), (e = t));
                              else ((r = e), (e = t));
                            else ((r = e), (e = t));
                          else ((r = e), (e = t));
                        else ((r = e), (e = t));
                        if (e === t) {
                          if (((e = r), (n = N()), (l = ge()), l !== t))
                            if (
                              (c.charCodeAt(r) === 37
                                ? ((o = Nn), r++)
                                : ((o = t), h === 0 && g(Rn)),
                              o !== t)
                            )
                              if (((v = $h()), v !== t))
                                if (((E = Be()), E !== t))
                                  if (((L = bh()), L !== t))
                                    if (((j = N()), (X = z0()), X !== t)) {
                                      for (
                                        s0 = N(),
                                          J = [],
                                          G = r,
                                          p0 = S0(),
                                          p0 !== t &&
                                            (($ = G), (p0 = fa(v, L, p0))),
                                          G = p0;
                                        G !== t;
                                      )
                                        (J.push(G),
                                          (G = r),
                                          (p0 = S0()),
                                          p0 !== t &&
                                            (($ = G), (p0 = fa(v, L, p0))),
                                          (G = p0));
                                      (($ = e), (e = a5(v, L, J)));
                                    } else ((r = e), (e = t));
                                  else ((r = e), (e = t));
                                else ((r = e), (e = t));
                              else ((r = e), (e = t));
                            else ((r = e), (e = t));
                          else ((r = e), (e = t));
                          if (e === t) {
                            if (((e = r), (n = N()), (l = ge()), l !== t))
                              if (
                                (c.substr(r, 5) === Es
                                  ? ((o = Es), (r += 5))
                                  : ((o = t), h === 0 && g(d1)),
                                o !== t)
                              )
                                if (((v = Be()), v !== t))
                                  if (
                                    ((E = zr()), (L = N()), (j = z0()), j !== t)
                                  ) {
                                    for (
                                      X = N(),
                                        s0 = [],
                                        J = r,
                                        G = S0(),
                                        G !== t && (($ = J), (G = ca(E, G))),
                                        J = G;
                                      J !== t;
                                    )
                                      (s0.push(J),
                                        (J = r),
                                        (G = S0()),
                                        G !== t && (($ = J), (G = ca(E, G))),
                                        (J = G));
                                    (($ = e), (e = o5(E, s0)));
                                  } else ((r = e), (e = t));
                                else ((r = e), (e = t));
                              else ((r = e), (e = t));
                            else ((r = e), (e = t));
                            if (e === t) {
                              if (((e = r), (n = N()), (l = ge()), l !== t))
                                if (
                                  (c.charCodeAt(r) === 37
                                    ? ((o = Nn), r++)
                                    : ((o = t), h === 0 && g(Rn)),
                                  o !== t)
                                )
                                  if (((v = zr()), (E = Be()), E !== t)) {
                                    if (((L = []), (j = Ua()), j !== t))
                                      for (; j !== t;) (L.push(j), (j = Ua()));
                                    else L = t;
                                    if (L !== t)
                                      if (((j = z0()), j !== t)) {
                                        for (
                                          X = N(),
                                            s0 = [],
                                            J = r,
                                            G = S0(),
                                            G !== t &&
                                              (($ = J), (G = ua(v, L, G))),
                                            J = G;
                                          J !== t;
                                        )
                                          (s0.push(J),
                                            (J = r),
                                            (G = S0()),
                                            G !== t &&
                                              (($ = J), (G = ua(v, L, G))),
                                            (J = G));
                                        (($ = e), (e = l5(v, L, s0)));
                                      } else ((r = e), (e = t));
                                    else ((r = e), (e = t));
                                  } else ((r = e), (e = t));
                                else ((r = e), (e = t));
                              else ((r = e), (e = t));
                              if (e === t) {
                                if (((e = r), (n = []), (l = Da()), l !== t))
                                  for (; l !== t;) (n.push(l), (l = Da()));
                                else n = t;
                                if (n !== t) {
                                  for (
                                    l = [],
                                      o = r,
                                      v = N(),
                                      E = S0(),
                                      E !== t
                                        ? (($ = o), (o = pa(n, E)))
                                        : ((r = o), (o = t));
                                    o !== t;
                                  )
                                    (l.push(o),
                                      (o = r),
                                      (v = N()),
                                      (E = S0()),
                                      E !== t
                                        ? (($ = o), (o = pa(n, E)))
                                        : ((r = o), (o = t)));
                                  (($ = e), (e = f5(n, l)));
                                } else ((r = e), (e = t));
                              }
                            }
                          }
                        }
                      }
                    }
                    return e;
                  }
                  function Da() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = r),
                      h++,
                      c.substr(r, 2) === As
                        ? ((l = As), (r += 2))
                        : ((l = t), h === 0 && g(m1)),
                      h--,
                      l === t ? (n = void 0) : ((r = n), (n = t)),
                      n !== t
                        ? ((l = r),
                          h++,
                          c.charCodeAt(r) === 125
                            ? ((o = Ms), r++)
                            : ((o = t), h === 0 && g(Ys)),
                          h--,
                          o === t ? (l = void 0) : ((r = l), (l = t)),
                          l !== t
                            ? (c.length > r
                                ? ((o = c.charAt(r)), r++)
                                : ((o = t), h === 0 && g(Xs)),
                              o !== t
                                ? (($ = e), (e = c5(o)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ua() {
                    var e, n, l;
                    return (
                      (e = r),
                      (n = r),
                      h++,
                      (l = z0()),
                      h--,
                      l === t ? (n = void 0) : ((r = n), (n = t)),
                      n !== t
                        ? (c.length > r
                            ? ((l = c.charAt(r)), r++)
                            : ((l = t), h === 0 && g(Xs)),
                          l !== t ? (($ = e), (e = u5(l))) : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function gh() {
                    var e, n, l, o;
                    if (((e = r), (n = vh()), n !== t)) {
                      for (
                        l = [],
                          o = c.charAt(r),
                          qs.test(o) ? r++ : ((o = t), h === 0 && g(Js));
                        o !== t;
                      )
                        (l.push(o),
                          (o = c.charAt(r)),
                          qs.test(o) ? r++ : ((o = t), h === 0 && g(Js)));
                      ((o = ih()),
                        o !== t ? (($ = e), (e = p5(l))) : ((r = e), (e = t)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function dh() {
                    var e, n, l, o, v, E, L;
                    if (((e = r), (n = Un()), n !== t)) {
                      for (
                        N(),
                          l = [],
                          o = r,
                          c.charCodeAt(r) === 44
                            ? ((v = Ir), r++)
                            : ((v = t), h === 0 && g(Zr)),
                          v !== t
                            ? ((E = N()),
                              (L = Un()),
                              L !== t
                                ? ((v = [v, E, L]), (o = v))
                                : ((r = o), (o = t)))
                            : ((r = o), (o = t));
                        o !== t;
                      )
                        (l.push(o),
                          (o = r),
                          c.charCodeAt(r) === 44
                            ? ((v = Ir), r++)
                            : ((v = t), h === 0 && g(Zr)),
                          v !== t
                            ? ((E = N()),
                              (L = Un()),
                              L !== t
                                ? ((v = [v, E, L]), (o = v))
                                : ((r = o), (o = t)))
                            : ((r = o), (o = t)));
                      (($ = e), (e = h5(n, l)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Un() {
                    var e, n, l;
                    return (
                      (e = r),
                      (n = Ga()),
                      n !== t
                        ? ((l = qn()),
                          l !== t
                            ? (($ = e), (e = g5(n, l)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function mh() {
                    var e, n, l, o, v, E, L;
                    if (((e = r), (n = Gn()), n !== t)) {
                      for (
                        N(),
                          l = [],
                          o = r,
                          c.charCodeAt(r) === 44
                            ? ((v = Ir), r++)
                            : ((v = t), h === 0 && g(Zr)),
                          v !== t
                            ? ((E = N()),
                              (L = Gn()),
                              L !== t
                                ? ((v = [v, E, L]), (o = v))
                                : ((r = o), (o = t)))
                            : ((r = o), (o = t));
                        o !== t;
                      )
                        (l.push(o),
                          (o = r),
                          c.charCodeAt(r) === 44
                            ? ((v = Ir), r++)
                            : ((v = t), h === 0 && g(Zr)),
                          v !== t
                            ? ((E = N()),
                              (L = Gn()),
                              L !== t
                                ? ((v = [v, E, L]), (o = v))
                                : ((r = o), (o = t)))
                            : ((r = o), (o = t)));
                      (($ = e), (e = d5(n, l)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Gn() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = Ga()),
                      n !== t
                        ? ((l = qn()),
                          l !== t
                            ? ((o = qn()),
                              o !== t
                                ? (($ = e), (e = m5(n, l, o)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ga() {
                    var e, n;
                    return (
                      (e = r),
                      c.charCodeAt(r) === 89
                        ? ((n = Go), r++)
                        : ((n = t), h === 0 && g(v1)),
                      n !== t && (($ = e), (n = v5())),
                      (e = n),
                      e === t &&
                        ((e = r),
                        c.charCodeAt(r) === 71
                          ? ((n = qo), r++)
                          : ((n = t), h === 0 && g(k1)),
                        n !== t && (($ = e), (n = k5())),
                        (e = n),
                        e === t &&
                          ((e = r),
                          c.charCodeAt(r) === 82
                            ? ((n = Zo), r++)
                            : ((n = t), h === 0 && g($1)),
                          n !== t && (($ = e), (n = $5())),
                          (e = n),
                          e === t &&
                            ((e = r),
                            c.charCodeAt(r) === 66
                              ? ((n = Wo), r++)
                              : ((n = t), h === 0 && g(b1)),
                            n !== t && (($ = e), (n = b5())),
                            (e = n),
                            e === t &&
                              ((e = r),
                              c.charCodeAt(r) === 79
                                ? ((n = Ho), r++)
                                : ((n = t), h === 0 && g(C1)),
                              n !== t && (($ = e), (n = C5())),
                              (e = n),
                              e === t &&
                                ((e = r),
                                c.charCodeAt(r) === 67
                                  ? ((n = Vo), r++)
                                  : ((n = t), h === 0 && g(y1)),
                                n !== t && (($ = e), (n = y5())),
                                (e = n)))))),
                      e
                    );
                  }
                  function qn() {
                    var e, n, l;
                    return (
                      (e = r),
                      (n = de()),
                      n !== t
                        ? ((l = me()),
                          l !== t
                            ? (($ = e), (e = w5(n, l)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function qa() {
                    var e;
                    return (
                      c.charCodeAt(r) === 123
                        ? ((e = zo), r++)
                        : ((e = t), h === 0 && g(w1)),
                      e
                    );
                  }
                  function Za() {
                    var e;
                    return (
                      c.charCodeAt(r) === 125
                        ? ((e = Ms), r++)
                        : ((e = t), h === 0 && g(Ys)),
                      e
                    );
                  }
                  function ge() {
                    var e;
                    return (
                      c.charCodeAt(r) === 91
                        ? ((e = Qo), r++)
                        : ((e = t), h === 0 && g(_1)),
                      e
                    );
                  }
                  function z0() {
                    var e;
                    return (
                      c.charCodeAt(r) === 93
                        ? ((e = Yo), r++)
                        : ((e = t), h === 0 && g(E1)),
                      e
                    );
                  }
                  function vh() {
                    var e;
                    return (
                      c.charCodeAt(r) === 59
                        ? ((e = Xo), r++)
                        : ((e = t), h === 0 && g(A1)),
                      e
                    );
                  }
                  function kh() {
                    var e, n;
                    return (
                      (e = r),
                      c.substr(r, 3) === Ss
                        ? ((n = Ss), (r += 3))
                        : ((n = t), h === 0 && g(M1)),
                      n !== t && (($ = e), (n = _5())),
                      (e = n),
                      e === t &&
                        ((e = r),
                        c.substr(r, 3) === Ls
                          ? ((n = Ls), (r += 3))
                          : ((n = t), h === 0 && g(S1)),
                        n !== t && (($ = e), (n = E5())),
                        (e = n),
                        e === t &&
                          ((e = r),
                          c.substr(r, 3) === xs
                            ? ((n = xs), (r += 3))
                            : ((n = t), h === 0 && g(L1)),
                          n !== t && (($ = e), (n = A5())),
                          (e = n))),
                      e
                    );
                  }
                  function $h() {
                    var e, n;
                    return (
                      (e = r),
                      c.substr(r, 3) === Ns
                        ? ((n = Ns), (r += 3))
                        : ((n = t), h === 0 && g(x1)),
                      n !== t && (($ = e), (n = M5())),
                      (e = n),
                      e
                    );
                  }
                  function Wa() {
                    var e, n, l, o, v;
                    return (
                      (e = r),
                      (n = Ha()),
                      n === t && (n = null),
                      (l = Q0()),
                      l !== t
                        ? ((o = Q0()),
                          o === t && (o = null),
                          (v = Ba()),
                          v === t && (v = null),
                          ($ = e),
                          (e = S5(n, l, o, v)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function bh() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = Ha()),
                      n === t && (n = null),
                      (l = Q0()),
                      l !== t
                        ? ((o = Q0()),
                          o === t && (o = null),
                          ($ = e),
                          (e = L5(n, l, o)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ha() {
                    var e, n, l;
                    return (
                      (e = r),
                      (n = Ch()),
                      n !== t
                        ? ((l = yh()),
                          l === t && (l = null),
                          ($ = e),
                          (e = x5(n, l)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ch() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = Q0()),
                      n !== t
                        ? ((l = Q0()),
                          l === t && (l = null),
                          c.charCodeAt(r) === 58
                            ? ((o = Ne), r++)
                            : ((o = t), h === 0 && g(Oe)),
                          o !== t
                            ? (($ = e), (e = N5(n, l)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function yh() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = Q0()),
                      n !== t
                        ? ((l = Q0()),
                          l === t && (l = null),
                          c.charCodeAt(r) === 58
                            ? ((o = Ne), r++)
                            : ((o = t), h === 0 && g(Oe)),
                          o !== t
                            ? (($ = e), (e = T5(n, l)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Q0() {
                    var e, n;
                    return (
                      (e = r),
                      (n = c.charAt(r)),
                      j0.test(n) ? r++ : ((n = t), h === 0 && g(F0)),
                      n !== t && (($ = e), (n = P5(n))),
                      (e = n),
                      e
                    );
                  }
                  function Va() {
                    var e, n, l, o, v;
                    return (
                      (e = r),
                      (n = za()),
                      n !== t
                        ? ((l = gt()),
                          l !== t
                            ? ((o = Qa()),
                              o !== t
                                ? (N(),
                                  (v = Va()),
                                  v === t && (v = null),
                                  ($ = e),
                                  (e = O5(l, v)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function za() {
                    var e;
                    return (
                      c.charCodeAt(r) === 40
                        ? ((e = Jo), r++)
                        : ((e = t), h === 0 && g(N1)),
                      e
                    );
                  }
                  function Qa() {
                    var e;
                    return (
                      c.charCodeAt(r) === 41
                        ? ((e = el), r++)
                        : ((e = t), h === 0 && g(T1)),
                      e
                    );
                  }
                  function wh() {
                    var e, n, l, o, v, E, L;
                    if (((e = r), (n = D0()), n !== t)) {
                      for (l = [], o = Yr(); o !== t;) (l.push(o), (o = Yr()));
                      for (o = [], v = Qr(); v !== t;) (o.push(v), (v = Qr()));
                      for (v = [], E = Yr(); E !== t;) (v.push(E), (E = Yr()));
                      for (E = [], L = Qr(); L !== t;) (E.push(L), (L = Qr()));
                      (($ = e), (e = R5(n)));
                    } else ((r = e), (e = t));
                    return e;
                  }
                  function Qr() {
                    var e;
                    return (
                      c.charCodeAt(r) === 46
                        ? ((e = Fr), r++)
                        : ((e = t), h === 0 && g(Gr)),
                      e
                    );
                  }
                  function D0() {
                    var e, n, l;
                    if (
                      (h++,
                      (e = r),
                      (n = []),
                      (l = c.charAt(r)),
                      j0.test(l) ? r++ : ((l = t), h === 0 && g(F0)),
                      l !== t)
                    )
                      for (; l !== t;)
                        (n.push(l),
                          (l = c.charAt(r)),
                          j0.test(l) ? r++ : ((l = t), h === 0 && g(F0)));
                    else n = t;
                    return (
                      n !== t && (($ = e), (n = B5(n))),
                      (e = n),
                      h--,
                      e === t && ((n = t), h === 0 && g(P1)),
                      e
                    );
                  }
                  function Yr() {
                    var e, n, l;
                    if (
                      ((e = r),
                      (n = []),
                      c.charCodeAt(r) === 32
                        ? ((l = Ts), r++)
                        : ((l = t), h === 0 && g(ea)),
                      l !== t)
                    )
                      for (; l !== t;)
                        (n.push(l),
                          c.charCodeAt(r) === 32
                            ? ((l = Ts), r++)
                            : ((l = t), h === 0 && g(ea)));
                    else n = t;
                    return (n !== t && (($ = e), (n = j5())), (e = n), e);
                  }
                  function _h() {
                    var e, n, l, o, v, E, L, j, X;
                    return (
                      (e = r),
                      (n = Xr()),
                      n === t && (n = null),
                      (l = r),
                      h++,
                      (o = Ah()),
                      h--,
                      o !== t ? ((r = l), (l = void 0)) : (l = t),
                      l !== t
                        ? ((o = Xa()),
                          o !== t
                            ? ((v = Wn()),
                              v === t && (v = null),
                              (E = de()),
                              E !== t
                                ? ((L = me()),
                                  L !== t
                                    ? ((j = Zn()),
                                      j === t && (j = null),
                                      (X = dt()),
                                      X === t && (X = null),
                                      N(),
                                      c.substr(r, 4) === tl
                                        ? (r += 4)
                                        : h === 0 && g(O1),
                                      ($ = e),
                                      (e = F5(n, o, v, E, L, j, X)))
                                    : ((r = e), (e = t)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e === t &&
                        ((e = r),
                        (n = Xr()),
                        n === t && (n = null),
                        (l = de()),
                        l !== t
                          ? ((o = me()),
                            o !== t
                              ? ((v = Sh()),
                                v === t && (v = null),
                                (E = de()),
                                E !== t
                                  ? ((L = me()),
                                    L !== t
                                      ? ((j = Zn()),
                                        j === t && (j = null),
                                        (X = dt()),
                                        X === t && (X = null),
                                        ($ = e),
                                        (e = K5(n, l, o, v, E, L, j, X)))
                                      : ((r = e), (e = t)))
                                  : ((r = e), (e = t)))
                              : ((r = e), (e = t)))
                          : ((r = e), (e = t)),
                        e === t &&
                          ((e = r),
                          (n = Xr()),
                          n === t && (n = null),
                          (l = Wn()),
                          l === t && (l = null),
                          (o = de()),
                          o !== t
                            ? ((v = me()),
                              v !== t
                                ? ((E = Zn()),
                                  E === t && (E = null),
                                  (L = dt()),
                                  L === t && (L = null),
                                  ($ = e),
                                  (e = I5(n, l, o, v, E, L)))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)),
                          e === t &&
                            ((e = r),
                            c.substr(r, 5) === Ps
                              ? ((n = Ps), (r += 5))
                              : ((n = t), h === 0 && g(R1)),
                            n !== t
                              ? ((l = dt()),
                                l === t && (l = null),
                                ($ = e),
                                (e = D5(l)))
                              : ((r = e), (e = t)),
                            e === t &&
                              ((e = r),
                              c.substr(r, 3) === Os
                                ? ((n = Os), (r += 3))
                                : ((n = t), h === 0 && g(B1)),
                              n !== t
                                ? ((l = dt()),
                                  l === t && (l = null),
                                  ($ = e),
                                  (e = U5(l)))
                                : ((r = e), (e = t)),
                              e === t &&
                                ((e = r),
                                (n = Xr()),
                                n !== t
                                  ? (c.charCodeAt(r) === 64
                                      ? ((l = rl), r++)
                                      : ((l = t), h === 0 && g(j1)),
                                    l !== t
                                      ? ((o = de()),
                                        o !== t
                                          ? ((v = me()),
                                            v !== t
                                              ? (($ = e), (e = G5(n, o, v)))
                                              : ((r = e), (e = t)))
                                          : ((r = e), (e = t)))
                                      : ((r = e), (e = t)))
                                  : ((r = e), (e = t)),
                                e === t &&
                                  ((e = r),
                                  c.substr(r, 2) === Rs
                                    ? ((n = Rs), (r += 2))
                                    : ((n = t), h === 0 && g(F1)),
                                  n === t &&
                                    ((n = r),
                                    c.charCodeAt(r) === 45
                                      ? ((l = Kr), r++)
                                      : ((l = t), h === 0 && g(qr)),
                                    l !== t
                                      ? (c.charCodeAt(r) === 45
                                          ? ((o = Kr), r++)
                                          : ((o = t), h === 0 && g(qr)),
                                        o !== t
                                          ? ((l = [l, o]), (n = l))
                                          : ((r = n), (n = t)))
                                      : ((r = n), (n = t))),
                                  n !== t && (($ = e), (n = q5())),
                                  (e = n))))))),
                      e
                    );
                  }
                  function dt() {
                    var e, n, l, o;
                    return (
                      (e = r),
                      (n = r),
                      (l = r),
                      h++,
                      c.substr(r, 2) === Dr
                        ? ((o = Dr), (r += 2))
                        : ((o = t), h === 0 && g(ta)),
                      h--,
                      o === t ? (l = void 0) : ((r = l), (l = t)),
                      l !== t
                        ? (c.charCodeAt(r) === 43
                            ? ((o = xn), r++)
                            : ((o = t), h === 0 && g(Pn)),
                          o !== t
                            ? ((l = [l, o]), (n = l))
                            : ((r = n), (n = t)))
                        : ((r = n), (n = t)),
                      n !== t && (($ = e), (n = Z5(n))),
                      (e = n),
                      e === t &&
                        ((e = r),
                        (n = r),
                        (l = r),
                        h++,
                        c.substr(r, 3) === Bs
                          ? ((o = Bs), (r += 3))
                          : ((o = t), h === 0 && g(K1)),
                        h--,
                        o === t ? (l = void 0) : ((r = l), (l = t)),
                        l !== t
                          ? (c.charCodeAt(r) === 35
                              ? ((o = nl), r++)
                              : ((o = t), h === 0 && g(I1)),
                            o !== t
                              ? ((l = [l, o]), (n = l))
                              : ((r = n), (n = t)))
                          : ((r = n), (n = t)),
                        n !== t && (($ = e), (n = W5(n))),
                        (e = n)),
                      e
                    );
                  }
                  function Zn() {
                    var e, n;
                    return (
                      (e = r),
                      c.charCodeAt(r) === 61 ? r++ : h === 0 && g(On),
                      (n = Mh()),
                      n !== t ? (($ = e), (e = H5(n))) : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Ya() {
                    var e, n, l;
                    return (
                      (e = r),
                      (n = Eh()),
                      n !== t
                        ? (N(),
                          (l = Ya()),
                          l === t && (l = null),
                          ($ = e),
                          (e = V5(n, l)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Eh() {
                    var e, n, l;
                    return (
                      (e = r),
                      c.charCodeAt(r) === 36
                        ? ((n = il), r++)
                        : ((n = t), h === 0 && g(D1)),
                      n !== t
                        ? ((l = D0()),
                          l !== t ? (($ = e), (e = z5(l))) : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e === t &&
                        ((e = r),
                        c.substr(r, 2) === js
                          ? ((n = js), (r += 2))
                          : ((n = t), h === 0 && g(U1)),
                        n !== t && (($ = e), (n = Q5())),
                        (e = n),
                        e === t &&
                          ((e = r),
                          c.substr(r, 2) === Fs
                            ? ((n = Fs), (r += 2))
                            : ((n = t), h === 0 && g(G1)),
                          n !== t && (($ = e), (n = Y5())),
                          (e = n),
                          e === t &&
                            ((e = r),
                            c.substr(r, 2) === Ks
                              ? ((n = Ks), (r += 2))
                              : ((n = t), h === 0 && g(q1)),
                            n !== t && (($ = e), (n = X5())),
                            (e = n),
                            e === t &&
                              ((e = r),
                              c.substr(r, 2) === Is
                                ? ((n = Is), (r += 2))
                                : ((n = t), h === 0 && g(Z1)),
                              n !== t && (($ = e), (n = J5())),
                              (e = n),
                              e === t &&
                                ((e = r),
                                c.charCodeAt(r) === 33
                                  ? ((n = sl), r++)
                                  : ((n = t), h === 0 && g(W1)),
                                n !== t && (($ = e), (n = ep())),
                                (e = n),
                                e === t &&
                                  ((e = r),
                                  c.charCodeAt(r) === 63
                                    ? ((n = ms), r++)
                                    : ((n = t), h === 0 && g(zs)),
                                  n !== t && (($ = e), (n = tp())),
                                  (e = n),
                                  e === t &&
                                    ((e = r),
                                    c.charCodeAt(r) === 8252
                                      ? ((n = al), r++)
                                      : ((n = t), h === 0 && g(H1)),
                                    n !== t && (($ = e), (n = rp())),
                                    (e = n),
                                    e === t &&
                                      ((e = r),
                                      c.charCodeAt(r) === 8263
                                        ? ((n = ol), r++)
                                        : ((n = t), h === 0 && g(V1)),
                                      n !== t && (($ = e), (n = np())),
                                      (e = n),
                                      e === t &&
                                        ((e = r),
                                        c.charCodeAt(r) === 8265
                                          ? ((n = ll), r++)
                                          : ((n = t), h === 0 && g(z1)),
                                        n !== t && (($ = e), (n = ip())),
                                        (e = n),
                                        e === t &&
                                          ((e = r),
                                          c.charCodeAt(r) === 8264
                                            ? ((n = fl), r++)
                                            : ((n = t), h === 0 && g(Q1)),
                                          n !== t && (($ = e), (n = sp())),
                                          (e = n),
                                          e === t &&
                                            ((e = r),
                                            c.charCodeAt(r) === 9633
                                              ? ((n = cl), r++)
                                              : ((n = t), h === 0 && g(Y1)),
                                            n !== t && (($ = e), (n = ap())),
                                            (e = n),
                                            e === t &&
                                              ((e = r),
                                              c.charCodeAt(r) === 61
                                                ? ((n = ys), r++)
                                                : ((n = t), h === 0 && g(On)),
                                              n !== t && (($ = e), (n = op())),
                                              (e = n),
                                              e === t &&
                                                ((e = r),
                                                c.charCodeAt(r) === 8734
                                                  ? ((n = ul), r++)
                                                  : ((n = t), h === 0 && g(X1)),
                                                n !== t &&
                                                  (($ = e), (n = lp())),
                                                (e = n),
                                                e === t &&
                                                  ((e = r),
                                                  c.charCodeAt(r) === 10866
                                                    ? ((n = pl), r++)
                                                    : ((n = t),
                                                      h === 0 && g(J1)),
                                                  n !== t &&
                                                    (($ = e), (n = fp())),
                                                  (e = n),
                                                  e === t &&
                                                    ((e = r),
                                                    c.charCodeAt(r) === 10865
                                                      ? ((n = hl), r++)
                                                      : ((n = t),
                                                        h === 0 && g(e2)),
                                                    n !== t &&
                                                      (($ = e), (n = cp())),
                                                    (e = n),
                                                    e === t &&
                                                      ((e = r),
                                                      c.charCodeAt(r) === 177
                                                        ? ((n = gl), r++)
                                                        : ((n = t),
                                                          h === 0 && g(t2)),
                                                      n !== t &&
                                                        (($ = e), (n = up())),
                                                      (e = n),
                                                      e === t &&
                                                        ((e = r),
                                                        c.charCodeAt(r) === 8723
                                                          ? ((n = dl), r++)
                                                          : ((n = t),
                                                            h === 0 && g(r2)),
                                                        n !== t &&
                                                          (($ = e), (n = pp())),
                                                        (e = n),
                                                        e === t &&
                                                          ((e = r),
                                                          c.substr(r, 2) === Dr
                                                            ? ((n = Dr),
                                                              (r += 2))
                                                            : ((n = t),
                                                              h === 0 && g(ta)),
                                                          n !== t &&
                                                            (($ = e),
                                                            (n = hp())),
                                                          (e = n),
                                                          e === t &&
                                                            ((e = r),
                                                            c.substr(r, 2) ===
                                                            Ds
                                                              ? ((n = Ds),
                                                                (r += 2))
                                                              : ((n = t),
                                                                h === 0 &&
                                                                  g(n2)),
                                                            n !== t &&
                                                              (($ = e),
                                                              (n = gp())),
                                                            (e = n),
                                                            e === t &&
                                                              ((e = r),
                                                              c.charCodeAt(
                                                                r,
                                                              ) === 10752
                                                                ? ((n = ml),
                                                                  r++)
                                                                : ((n = t),
                                                                  h === 0 &&
                                                                    g(i2)),
                                                              n !== t &&
                                                                (($ = e),
                                                                (n = dp())),
                                                              (e = n),
                                                              e === t &&
                                                                ((e = r),
                                                                c.charCodeAt(
                                                                  r,
                                                                ) === 10227
                                                                  ? ((n = vl),
                                                                    r++)
                                                                  : ((n = t),
                                                                    h === 0 &&
                                                                      g(s2)),
                                                                n !== t &&
                                                                  (($ = e),
                                                                  (n = mp())),
                                                                (e = n),
                                                                e === t &&
                                                                  ((e = r),
                                                                  c.charCodeAt(
                                                                    r,
                                                                  ) === 8594
                                                                    ? ((n = kl),
                                                                      r++)
                                                                    : ((n = t),
                                                                      h === 0 &&
                                                                        g(a2)),
                                                                  n !== t &&
                                                                    (($ = e),
                                                                    (n = vp())),
                                                                  (e = n),
                                                                  e === t &&
                                                                    ((e = r),
                                                                    c.charCodeAt(
                                                                      r,
                                                                    ) === 8593
                                                                      ? ((n =
                                                                          $l),
                                                                        r++)
                                                                      : ((n =
                                                                          t),
                                                                        h ===
                                                                          0 &&
                                                                          g(
                                                                            o2,
                                                                          )),
                                                                    n !== t &&
                                                                      (($ = e),
                                                                      (n =
                                                                        kp())),
                                                                    (e = n),
                                                                    e === t &&
                                                                      ((e = r),
                                                                      c.charCodeAt(
                                                                        r,
                                                                      ) === 8646
                                                                        ? ((n =
                                                                            bl),
                                                                          r++)
                                                                        : ((n =
                                                                            t),
                                                                          h ===
                                                                            0 &&
                                                                            g(
                                                                              l2,
                                                                            )),
                                                                      n !== t &&
                                                                        (($ =
                                                                          e),
                                                                        (n =
                                                                          $p())),
                                                                      (e = n),
                                                                      e === t &&
                                                                        ((e =
                                                                          r),
                                                                        c.charCodeAt(
                                                                          r,
                                                                        ) === 68
                                                                          ? ((n =
                                                                              Cl),
                                                                            r++)
                                                                          : ((n =
                                                                              t),
                                                                            h ===
                                                                              0 &&
                                                                              g(
                                                                                f2,
                                                                              )),
                                                                        n !==
                                                                          t &&
                                                                          (($ =
                                                                            e),
                                                                          (n =
                                                                            bp())),
                                                                        (e =
                                                                          n)))))))))))))))))))))))))),
                      e
                    );
                  }
                  function Xa() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      El.test(e) ? r++ : ((e = t), h === 0 && g(c2)),
                      e
                    );
                  }
                  function Ah() {
                    var e, n, l, o, v;
                    return (
                      (e = r),
                      (n = Xa()),
                      n !== t
                        ? ((l = Wn()),
                          l === t && (l = null),
                          (o = de()),
                          o !== t
                            ? ((v = me()),
                              v !== t
                                ? ((n = [n, l, o, v]), (e = n))
                                : ((r = e), (e = t)))
                            : ((r = e), (e = t)))
                        : ((r = e), (e = t)),
                      e
                    );
                  }
                  function Xr() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      Al.test(e) ? r++ : ((e = t), h === 0 && g(u2)),
                      e
                    );
                  }
                  function Mh() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      Ml.test(e) ? r++ : ((e = t), h === 0 && g(p2)),
                      e
                    );
                  }
                  function de() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      Sl.test(e) ? r++ : ((e = t), h === 0 && g(h2)),
                      e
                    );
                  }
                  function me() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      Ll.test(e) ? r++ : ((e = t), h === 0 && g(g2)),
                      e
                    );
                  }
                  function Wn() {
                    var e;
                    return (
                      c.charCodeAt(r) === 120
                        ? ((e = yl), r++)
                        : ((e = t), h === 0 && g(d2)),
                      e
                    );
                  }
                  function Sh() {
                    var e;
                    return (
                      (e = c.charAt(r)),
                      xl.test(e) ? r++ : ((e = t), h === 0 && g(m2)),
                      e
                    );
                  }
                  var Jr = [];
                  function T0(e) {
                    var n = Object.assign(e, Cp());
                    return (Jr.push(n), n);
                  }
                  function Hn(e) {
                    return parseInt(e.join(""), 10);
                  }
                  function ve(e) {
                    return e.join("").match(/\?/) ? e.join("") : Hn(e);
                  }
                  function Y0(e) {
                    var n = {};
                    return (
                      e.forEach(function (l) {
                        for (var o in l)
                          Array.isArray(l[o])
                            ? (n[o] = n[o] ? n[o].concat(l[o]) : l[o])
                            : (n[o] = n[o] ? eo(n[o]) + " " + Ja(l[o]) : l[o]);
                      }),
                      n
                    );
                  }
                  function Ja(e) {
                    if (typeof e != "string") return e;
                    var n = /^\s+/;
                    return e.replace(n, "");
                  }
                  function eo(e) {
                    if (typeof e != "string") return e;
                    var n = /\s+$/;
                    return e.replace(n, "");
                  }
                  if (((pt = a0()), P.peg$library))
                    return {
                      peg$result: pt,
                      peg$currPos: r,
                      peg$FAILED: t,
                      peg$maxFailExpected: Wr,
                      peg$maxFailPos: I0,
                    };
                  if (pt !== t && r === c.length) return pt;
                  throw (
                    pt !== t && r < c.length && g(wp()),
                    _p(
                      Wr,
                      I0 < c.length ? c.charAt(I0) : null,
                      I0 < c.length ? Bn(I0, I0 + 1) : Bn(I0, I0),
                    )
                  );
                }
                return {
                  StartRules: ["pgn", "tags", "game", "games"],
                  SyntaxError: F,
                  parse: Z,
                };
              });
            })(i)),
          i.exports
        );
      }
      var m = p(),
        k = s(m);
      function C(B, W) {
        return !W || W.startRule === "games" ? M(B, W) : A(B, W);
      }
      function A(B, W = { startRule: "game" }) {
        try {
          B = B.trim();
          let F = k.parse(B, W),
            Q = { moves: [], messages: [] };
          return (
            W.startRule === "pgn"
              ? (Q.moves = F)
              : W.startRule === "tags"
                ? (Q.tags = F)
                : (Q = F),
            O(Q, B, W)
          );
        } catch (F) {
          throw x(B, W, F);
        }
      }
      function x(B, W, F) {
        if (F.location && F.location.start) {
          let Q = F.location.start.line,
            Z = F.location.start.column,
            c = B.split(`
`),
            P = Math.max(0, Q - 3),
            t = Math.min(c.length, Q + 2),
            H = [];
          for (let z = P; z < t; z++) {
            let a0 = z + 1,
              o0 = c[z] || "";
            (a0 === Q &&
              (Z <= o0.length
                ? (o0 = o0.substring(0, Z - 1) + "**" + o0.substring(Z - 1))
                : (o0 += "**")),
              H.push(`${a0}: ${o0}`));
          }
          F.errorHint = `Error at line ${Q}, column ${Z}:
${H.join(`
`)}`;
        } else
          F.errorHint = `Error parsing PGN (no location information available): ${F.message || "Unknown error"}`;
        return F;
      }
      function O(B, W, F) {
        function Q(c) {
          if (F.startRule !== "tags") {
            let P = c.moves[c.moves.length - 1];
            if (typeof P == "string" && (c.moves.pop(), c.tags)) {
              let t = c.tags.Result;
              (t &&
                P !== t &&
                c.messages.push({
                  key: "Result",
                  value: t,
                  message: "Result in tags is different to result in SAN",
                }),
                (c.tags.Result = P));
            }
          }
          return c;
        }
        function Z(c) {
          function P(t) {
            function H(f0) {
              return f0.split(/\s+/)[1];
            }
            function z(f0, t0) {
              function e0(l0) {
                return l0 === "w" ? "b" : "w";
              }
              return (
                (f0.turn = t0),
                f0.variations &&
                  f0.variations.forEach(function (l0) {
                    let R0 = t0;
                    l0.forEach((ce) => (R0 = z(ce, R0)));
                  }),
                e0(t0)
              );
            }
            let o0 =
                F.fen ||
                (t.tags && t.tags.FEN) ||
                "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
              E0 = H(o0);
            return (t.moves.forEach((f0) => (E0 = z(f0, E0))), t);
          }
          return c.moves ? P(c) : c;
        }
        return Z(Q(B));
      }
      function M(B, W = { startRule: "games" }) {
        function F(Z) {
          if (!Array.isArray(Z)) return [];
          if (Z.length === 0) return Z;
          let c = Z.pop();
          return ((c.tags !== void 0 || c.moves.length > 0) && Z.push(c), Z);
        }
        function Q(Z, c, P = { startRule: "games" }) {
          return F(Z);
        }
        try {
          let Z = Object.assign({ startRule: "games" }, W),
            c = k.parse(B, Z);
          return c
            ? (Q(c, B, Z),
              c.forEach((P) => {
                O(P, B, Z);
              }),
              c)
            : [];
        } catch (Z) {
          throw x(B, W, Z);
        }
      }
      let T = (
        B,
        W = `
`,
      ) => B.replace(/\r?\n/g, W);
      function K(B, W = { startRule: "games" }) {
        let F = T(B).split(/\n\n+/),
          Q = [],
          Z = { tags: "", pgn: "", all: "" };
        return (
          F.forEach(function (c) {
            if (c.startsWith("[")) Z.tags = c;
            else if (c) {
              Z.pgn = c;
              let P = Z.tags
                ? Z.tags +
                  `

` +
                  Z.pgn
                : Z.pgn;
              ((Z.all = P), Q.push(Z), (Z = { tags: "", pgn: "", all: "" }));
            }
          }),
          Q
        );
      }
      ((a.parse = C), (a.parseGame = A), (a.parseGames = M), (a.split = K));
    });
  });
  function jh(a) {
    return a !== null ? { comment: a, variations: [] } : { variations: [] };
  }
  function Fh(a, s, i, f, u) {
    let p = { move: a, variations: u };
    return (
      s && (p.suffix = s),
      i && (p.nag = i),
      f !== null && (p.comment = f),
      p
    );
  }
  function Kh(...a) {
    let [s, ...i] = a,
      f = s;
    for (let u of i)
      u !== null &&
        ((f.variations = [u, ...u.variations]), (u.variations = []), (f = u));
    return s;
  }
  function Ih(a, s) {
    if (s.marker && s.marker.comment) {
      let i = s.root;
      for (;;) {
        let f = i.variations[0];
        if (!f) {
          i.comment = s.marker.comment;
          break;
        }
        i = f;
      }
    }
    return {
      headers: a,
      root: s.root,
      result: (s.marker && s.marker.result) ?? void 0,
    };
  }
  function Dh(a, s) {
    function i() {
      this.constructor = a;
    }
    ((i.prototype = s.prototype), (a.prototype = new i()));
  }
  function Fe(a, s, i, f) {
    var u = Error.call(this, a);
    return (
      Object.setPrototypeOf && Object.setPrototypeOf(u, Fe.prototype),
      (u.expected = s),
      (u.found = i),
      (u.location = f),
      (u.name = "SyntaxError"),
      u
    );
  }
  Dh(Fe, Error);
  function Vn(a, s, i) {
    return (
      (i = i || " "),
      a.length > s
        ? a
        : ((s -= a.length), (i += i.repeat(s)), a + i.slice(0, s))
    );
  }
  Fe.prototype.format = function (a) {
    var s = "Error: " + this.message;
    if (this.location) {
      var i = null,
        f;
      for (f = 0; f < a.length; f++)
        if (a[f].source === this.location.source) {
          i = a[f].text.split(/\r\n|\n|\r/g);
          break;
        }
      var u = this.location.start,
        p =
          this.location.source &&
          typeof this.location.source.offset == "function"
            ? this.location.source.offset(u)
            : u,
        m = this.location.source + ":" + p.line + ":" + p.column;
      if (i) {
        var k = this.location.end,
          C = Vn("", p.line.toString().length, " "),
          A = i[u.line - 1],
          x = u.line === k.line ? k.column : A.length + 1,
          O = x - u.column || 1;
        s +=
          `
 --> ` +
          m +
          `
` +
          C +
          ` |
` +
          p.line +
          " | " +
          A +
          `
` +
          C +
          " | " +
          Vn("", u.column - 1, " ") +
          Vn("", O, "^");
      } else
        s +=
          `
 at ` + m;
    }
    return s;
  };
  Fe.buildMessage = function (a, s) {
    var i = {
      literal: function (A) {
        return '"' + u(A.text) + '"';
      },
      class: function (A) {
        var x = A.parts.map(function (O) {
          return Array.isArray(O) ? p(O[0]) + "-" + p(O[1]) : p(O);
        });
        return "[" + (A.inverted ? "^" : "") + x.join("") + "]";
      },
      any: function () {
        return "any character";
      },
      end: function () {
        return "end of input";
      },
      other: function (A) {
        return A.description;
      },
    };
    function f(A) {
      return A.charCodeAt(0).toString(16).toUpperCase();
    }
    function u(A) {
      return A.replace(/\\/g, "\\\\")
        .replace(/"/g, '\\"')
        .replace(/\0/g, "\\0")
        .replace(/\t/g, "\\t")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/[\x00-\x0F]/g, function (x) {
          return "\\x0" + f(x);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (x) {
          return "\\x" + f(x);
        });
    }
    function p(A) {
      return A.replace(/\\/g, "\\\\")
        .replace(/\]/g, "\\]")
        .replace(/\^/g, "\\^")
        .replace(/-/g, "\\-")
        .replace(/\0/g, "\\0")
        .replace(/\t/g, "\\t")
        .replace(/\n/g, "\\n")
        .replace(/\r/g, "\\r")
        .replace(/[\x00-\x0F]/g, function (x) {
          return "\\x0" + f(x);
        })
        .replace(/[\x10-\x1F\x7F-\x9F]/g, function (x) {
          return "\\x" + f(x);
        });
    }
    function m(A) {
      return i[A.type](A);
    }
    function k(A) {
      var x = A.map(m),
        O,
        M;
      if ((x.sort(), x.length > 0)) {
        for (O = 1, M = 1; O < x.length; O++)
          x[O - 1] !== x[O] && ((x[M] = x[O]), M++);
        x.length = M;
      }
      switch (x.length) {
        case 1:
          return x[0];
        case 2:
          return x[0] + " or " + x[1];
        default:
          return x.slice(0, -1).join(", ") + ", or " + x[x.length - 1];
      }
    }
    function C(A) {
      return A ? '"' + u(A) + '"' : "end of input";
    }
    return "Expected " + k(a) + " but " + C(s) + " found.";
  };
  function Uh(a, s) {
    s = s !== void 0 ? s : {};
    var i = {},
      f = s.grammarSource,
      u = { pgn: at },
      p = at,
      m = "[",
      k = '"',
      C = "]",
      A = ".",
      x = "O-O-O",
      O = "O-O",
      M = "0-0-0",
      T = "0-0",
      K = "$",
      B = "{",
      W = "}",
      F = ";",
      Q = "(",
      Z = ")",
      c = "1-0",
      P = "0-1",
      t = "1/2-1/2",
      H = "*",
      z = /^[a-zA-Z]/,
      a0 = /^[^"]/,
      o0 = /^[0-9]/,
      E0 = /^[.]/,
      f0 = /^[a-zA-Z1-8\-=]/,
      t0 = /^[+#]/,
      e0 = /^[!?]/,
      l0 = /^[^}]/,
      R0 = /^[^\r\n]/,
      ce = /^[ \t\r\n]/,
      Ft = M0("tag pair"),
      Kt = c0("[", !1),
      Qe = c0('"', !1),
      It = c0("]", !1),
      Dt = M0("tag name"),
      Le = B0(
        [
          ["a", "z"],
          ["A", "Z"],
        ],
        !1,
        !1,
      ),
      Ut = M0("tag value"),
      Ye = B0(['"'], !0, !1),
      Gt = M0("move number"),
      ue = B0([["0", "9"]], !1, !1),
      qt = c0(".", !1),
      Xe = B0(["."], !1, !1),
      Zt = M0("standard algebraic notation"),
      Wt = c0("O-O-O", !1),
      Ht = c0("O-O", !1),
      Vt = c0("0-0-0", !1),
      zt = c0("0-0", !1),
      Je = B0([["a", "z"], ["A", "Z"], ["1", "8"], "-", "="], !1, !1),
      Qt = B0(["+", "#"], !1, !1),
      Yt = M0("suffix annotation"),
      et = B0(["!", "?"], !1, !1),
      Xt = M0("NAG"),
      Jt = c0("$", !1),
      er = M0("brace comment"),
      tr = c0("{", !1),
      tt = B0(["}"], !0, !1),
      rr = c0("}", !1),
      nr = M0("rest of line comment"),
      ir = c0(";", !1),
      rt = B0(
        [
          "\r",
          `
`,
        ],
        !0,
        !1,
      ),
      sr = M0("variation"),
      ar = c0("(", !1),
      or = c0(")", !1),
      lr = M0("game termination marker"),
      fr = c0("1-0", !1),
      cr = c0("0-1", !1),
      ur = c0("1/2-1/2", !1),
      pr = c0("*", !1),
      hr = M0("whitespace"),
      nt = B0(
        [
          " ",
          "	",
          "\r",
          `
`,
        ],
        !1,
        !1,
      ),
      gr = function (b, w) {
        return Ih(b, w);
      },
      dr = function (b) {
        return Object.fromEntries(b);
      },
      mr = function (b, w) {
        return [b, w];
      },
      vr = function (b, w) {
        return { root: b, marker: w };
      },
      kr = function (b, w) {
        return Kh(jh(b), ...w.flat());
      },
      $r = function (b, w, _, U, q) {
        return Fh(b, w, _, U, q);
      },
      br = function (b) {
        return b;
      },
      Cr = function (b) {
        return b.replace(/[\r\n]+/g, " ");
      },
      yr = function (b) {
        return b.trim();
      },
      wr = function (b) {
        return b;
      },
      _r = function (b, w) {
        return { result: b, comment: w };
      },
      y = s.peg$currPos | 0,
      Z0 = [{ line: 1, column: 1 }],
      x0 = y,
      pe = s.peg$maxFailExpected || [],
      R = s.peg$silentFails | 0,
      W0;
    if (s.startRule) {
      if (!(s.startRule in u))
        throw new Error(`Can't start parsing from rule "` + s.startRule + '".');
      p = u[s.startRule];
    }
    function c0(b, w) {
      return { type: "literal", text: b, ignoreCase: w };
    }
    function B0(b, w, _) {
      return { type: "class", parts: b, inverted: w, ignoreCase: _ };
    }
    function Er() {
      return { type: "end" };
    }
    function M0(b) {
      return { type: "other", description: b };
    }
    function it(b) {
      var w = Z0[b],
        _;
      if (w) return w;
      if (b >= Z0.length) _ = Z0.length - 1;
      else for (_ = b; !Z0[--_];);
      for (w = Z0[_], w = { line: w.line, column: w.column }; _ < b;)
        (a.charCodeAt(_) === 10 ? (w.line++, (w.column = 1)) : w.column++, _++);
      return ((Z0[b] = w), w);
    }
    function st(b, w, _) {
      var U = it(b),
        q = it(w),
        n0 = {
          source: f,
          start: { offset: b, line: U.line, column: U.column },
          end: { offset: w, line: q.line, column: q.column },
        };
      return n0;
    }
    function D(b) {
      y < x0 || (y > x0 && ((x0 = y), (pe = [])), pe.push(b));
    }
    function Ar(b, w, _) {
      return new Fe(Fe.buildMessage(b, w), b, w, _);
    }
    function at() {
      var b, w, _;
      return ((b = y), (w = Mr()), (_ = xr()), (b = gr(w, _)), b);
    }
    function Mr() {
      var b, w, _;
      for (b = y, w = [], _ = ot(); _ !== i;) (w.push(_), (_ = ot()));
      return ((_ = v0()), (b = dr(w)), b);
    }
    function ot() {
      var b, w, _, U, q, n0, G0;
      return (
        R++,
        (b = y),
        v0(),
        a.charCodeAt(y) === 91 ? ((w = m), y++) : ((w = i), R === 0 && D(Kt)),
        w !== i
          ? (v0(),
            (_ = Sr()),
            _ !== i
              ? (v0(),
                a.charCodeAt(y) === 34
                  ? ((U = k), y++)
                  : ((U = i), R === 0 && D(Qe)),
                U !== i
                  ? ((q = Lr()),
                    a.charCodeAt(y) === 34
                      ? ((n0 = k), y++)
                      : ((n0 = i), R === 0 && D(Qe)),
                    n0 !== i
                      ? (v0(),
                        a.charCodeAt(y) === 93
                          ? ((G0 = C), y++)
                          : ((G0 = i), R === 0 && D(It)),
                        G0 !== i ? (b = mr(_, q)) : ((y = b), (b = i)))
                      : ((y = b), (b = i)))
                  : ((y = b), (b = i)))
              : ((y = b), (b = i)))
          : ((y = b), (b = i)),
        R--,
        b === i && R === 0 && D(Ft),
        b
      );
    }
    function Sr() {
      var b, w, _;
      if (
        (R++,
        (b = y),
        (w = []),
        (_ = a.charAt(y)),
        z.test(_) ? y++ : ((_ = i), R === 0 && D(Le)),
        _ !== i)
      )
        for (; _ !== i;)
          (w.push(_),
            (_ = a.charAt(y)),
            z.test(_) ? y++ : ((_ = i), R === 0 && D(Le)));
      else w = i;
      return (
        w !== i ? (b = a.substring(b, y)) : (b = w),
        R--,
        b === i && ((w = i), R === 0 && D(Dt)),
        b
      );
    }
    function Lr() {
      var b, w, _;
      for (
        R++,
          b = y,
          w = [],
          _ = a.charAt(y),
          a0.test(_) ? y++ : ((_ = i), R === 0 && D(Ye));
        _ !== i;
      )
        (w.push(_),
          (_ = a.charAt(y)),
          a0.test(_) ? y++ : ((_ = i), R === 0 && D(Ye)));
      return ((b = a.substring(b, y)), R--, (w = i), R === 0 && D(Ut), b);
    }
    function xr() {
      var b, w, _;
      return (
        (b = y),
        (w = lt()),
        v0(),
        (_ = Br()),
        _ === i && (_ = null),
        v0(),
        (b = vr(w, _)),
        b
      );
    }
    function lt() {
      var b, w, _, U;
      for (b = y, w = xe(), w === i && (w = null), _ = [], U = ft(); U !== i;)
        (_.push(U), (U = ft()));
      return ((b = kr(w, _)), b);
    }
    function ft() {
      var b, w, _, U, q, n0, G0, he;
      if (((b = y), v0(), Nr(), v0(), (w = Tr()), w !== i)) {
        for (_ = Pr(), _ === i && (_ = null), U = [], q = ct(); q !== i;)
          (U.push(q), (q = ct()));
        for (
          q = v0(), n0 = xe(), n0 === i && (n0 = null), G0 = [], he = ut();
          he !== i;
        )
          (G0.push(he), (he = ut()));
        b = $r(w, _, U, n0, G0);
      } else ((y = b), (b = i));
      return b;
    }
    function Nr() {
      var b, w, _, U, q, n0;
      for (
        R++,
          b = y,
          w = [],
          _ = a.charAt(y),
          o0.test(_) ? y++ : ((_ = i), R === 0 && D(ue));
        _ !== i;
      )
        (w.push(_),
          (_ = a.charAt(y)),
          o0.test(_) ? y++ : ((_ = i), R === 0 && D(ue)));
      if (
        (a.charCodeAt(y) === 46 ? ((_ = A), y++) : ((_ = i), R === 0 && D(qt)),
        _ !== i)
      ) {
        for (
          U = v0(),
            q = [],
            n0 = a.charAt(y),
            E0.test(n0) ? y++ : ((n0 = i), R === 0 && D(Xe));
          n0 !== i;
        )
          (q.push(n0),
            (n0 = a.charAt(y)),
            E0.test(n0) ? y++ : ((n0 = i), R === 0 && D(Xe)));
        ((w = [w, _, U, q]), (b = w));
      } else ((y = b), (b = i));
      return (R--, b === i && ((w = i), R === 0 && D(Gt)), b);
    }
    function Tr() {
      var b, w, _, U, q, n0;
      if (
        (R++,
        (b = y),
        (w = y),
        a.substr(y, 5) === x
          ? ((_ = x), (y += 5))
          : ((_ = i), R === 0 && D(Wt)),
        _ === i &&
          (a.substr(y, 3) === O
            ? ((_ = O), (y += 3))
            : ((_ = i), R === 0 && D(Ht)),
          _ === i &&
            (a.substr(y, 5) === M
              ? ((_ = M), (y += 5))
              : ((_ = i), R === 0 && D(Vt)),
            _ === i &&
              (a.substr(y, 3) === T
                ? ((_ = T), (y += 3))
                : ((_ = i), R === 0 && D(zt)),
              _ === i))))
      )
        if (
          ((_ = y),
          (U = a.charAt(y)),
          z.test(U) ? y++ : ((U = i), R === 0 && D(Le)),
          U !== i)
        ) {
          if (
            ((q = []),
            (n0 = a.charAt(y)),
            f0.test(n0) ? y++ : ((n0 = i), R === 0 && D(Je)),
            n0 !== i)
          )
            for (; n0 !== i;)
              (q.push(n0),
                (n0 = a.charAt(y)),
                f0.test(n0) ? y++ : ((n0 = i), R === 0 && D(Je)));
          else q = i;
          q !== i ? ((U = [U, q]), (_ = U)) : ((y = _), (_ = i));
        } else ((y = _), (_ = i));
      return (
        _ !== i
          ? ((U = a.charAt(y)),
            t0.test(U) ? y++ : ((U = i), R === 0 && D(Qt)),
            U === i && (U = null),
            (_ = [_, U]),
            (w = _))
          : ((y = w), (w = i)),
        w !== i ? (b = a.substring(b, y)) : (b = w),
        R--,
        b === i && ((w = i), R === 0 && D(Zt)),
        b
      );
    }
    function Pr() {
      var b, w, _;
      for (
        R++,
          b = y,
          w = [],
          _ = a.charAt(y),
          e0.test(_) ? y++ : ((_ = i), R === 0 && D(et));
        _ !== i;
      )
        (w.push(_),
          w.length >= 2
            ? (_ = i)
            : ((_ = a.charAt(y)),
              e0.test(_) ? y++ : ((_ = i), R === 0 && D(et))));
      return (
        w.length < 1 ? ((y = b), (b = i)) : (b = w),
        R--,
        b === i && ((w = i), R === 0 && D(Yt)),
        b
      );
    }
    function ct() {
      var b, w, _, U, q;
      if (
        (R++,
        (b = y),
        v0(),
        a.charCodeAt(y) === 36 ? ((w = K), y++) : ((w = i), R === 0 && D(Jt)),
        w !== i)
      ) {
        if (
          ((_ = y),
          (U = []),
          (q = a.charAt(y)),
          o0.test(q) ? y++ : ((q = i), R === 0 && D(ue)),
          q !== i)
        )
          for (; q !== i;)
            (U.push(q),
              (q = a.charAt(y)),
              o0.test(q) ? y++ : ((q = i), R === 0 && D(ue)));
        else U = i;
        (U !== i ? (_ = a.substring(_, y)) : (_ = U),
          _ !== i ? (b = br(_)) : ((y = b), (b = i)));
      } else ((y = b), (b = i));
      return (R--, b === i && R === 0 && D(Xt), b);
    }
    function xe() {
      var b;
      return ((b = Or()), b === i && (b = Rr()), b);
    }
    function Or() {
      var b, w, _, U, q;
      if (
        (R++,
        (b = y),
        a.charCodeAt(y) === 123 ? ((w = B), y++) : ((w = i), R === 0 && D(tr)),
        w !== i)
      ) {
        for (
          _ = y,
            U = [],
            q = a.charAt(y),
            l0.test(q) ? y++ : ((q = i), R === 0 && D(tt));
          q !== i;
        )
          (U.push(q),
            (q = a.charAt(y)),
            l0.test(q) ? y++ : ((q = i), R === 0 && D(tt)));
        ((_ = a.substring(_, y)),
          a.charCodeAt(y) === 125
            ? ((U = W), y++)
            : ((U = i), R === 0 && D(rr)),
          U !== i ? (b = Cr(_)) : ((y = b), (b = i)));
      } else ((y = b), (b = i));
      return (R--, b === i && ((w = i), R === 0 && D(er)), b);
    }
    function Rr() {
      var b, w, _, U, q;
      if (
        (R++,
        (b = y),
        a.charCodeAt(y) === 59 ? ((w = F), y++) : ((w = i), R === 0 && D(ir)),
        w !== i)
      ) {
        for (
          _ = y,
            U = [],
            q = a.charAt(y),
            R0.test(q) ? y++ : ((q = i), R === 0 && D(rt));
          q !== i;
        )
          (U.push(q),
            (q = a.charAt(y)),
            R0.test(q) ? y++ : ((q = i), R === 0 && D(rt)));
        ((_ = a.substring(_, y)), (b = yr(_)));
      } else ((y = b), (b = i));
      return (R--, b === i && ((w = i), R === 0 && D(nr)), b);
    }
    function ut() {
      var b, w, _, U;
      return (
        R++,
        (b = y),
        v0(),
        a.charCodeAt(y) === 40 ? ((w = Q), y++) : ((w = i), R === 0 && D(ar)),
        w !== i
          ? ((_ = lt()),
            _ !== i
              ? (v0(),
                a.charCodeAt(y) === 41
                  ? ((U = Z), y++)
                  : ((U = i), R === 0 && D(or)),
                U !== i ? (b = wr(_)) : ((y = b), (b = i)))
              : ((y = b), (b = i)))
          : ((y = b), (b = i)),
        R--,
        b === i && R === 0 && D(sr),
        b
      );
    }
    function Br() {
      var b, w, _;
      return (
        R++,
        (b = y),
        a.substr(y, 3) === c
          ? ((w = c), (y += 3))
          : ((w = i), R === 0 && D(fr)),
        w === i &&
          (a.substr(y, 3) === P
            ? ((w = P), (y += 3))
            : ((w = i), R === 0 && D(cr)),
          w === i &&
            (a.substr(y, 7) === t
              ? ((w = t), (y += 7))
              : ((w = i), R === 0 && D(ur)),
            w === i &&
              (a.charCodeAt(y) === 42
                ? ((w = H), y++)
                : ((w = i), R === 0 && D(pr))))),
        w !== i
          ? (v0(), (_ = xe()), _ === i && (_ = null), (b = _r(w, _)))
          : ((y = b), (b = i)),
        R--,
        b === i && ((w = i), R === 0 && D(lr)),
        b
      );
    }
    function v0() {
      var b, w;
      for (
        R++,
          b = [],
          w = a.charAt(y),
          ce.test(w) ? y++ : ((w = i), R === 0 && D(nt));
        w !== i;
      )
        (b.push(w),
          (w = a.charAt(y)),
          ce.test(w) ? y++ : ((w = i), R === 0 && D(nt)));
      return (R--, (w = i), R === 0 && D(hr), b);
    }
    if (((W0 = p()), s.peg$library))
      return {
        peg$result: W0,
        peg$currPos: y,
        peg$FAILED: i,
        peg$maxFailExpected: pe,
        peg$maxFailPos: x0,
      };
    if (W0 !== i && y === a.length) return W0;
    throw (
      W0 !== i && y < a.length && D(Er()),
      Ar(
        pe,
        x0 < a.length ? a.charAt(x0) : null,
        x0 < a.length ? st(x0, x0 + 1) : st(x0, x0),
      )
    );
  }
  /**
   * @license
   * Copyright (c) 2025, Jeff Hlywa (jhlywa@gmail.com)
   * All rights reserved.
   *
   * Redistribution and use in source and binary forms, with or without
   * modification, are permitted provided that the following conditions are met:
   *
   * 1. Redistributions of source code must retain the above copyright notice,
   *    this list of conditions and the following disclaimer.
   * 2. Redistributions in binary form must reproduce the above copyright notice,
   *    this list of conditions and the following disclaimer in the documentation
   *    and/or other materials provided with the distribution.
   *
   * THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS"
   * AND ANY EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
   * IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE
   * ARE DISCLAIMED. IN NO EVENT SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE
   * LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL, EXEMPLARY, OR
   * CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT OF
   * SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS
   * INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN
   * CONTRACT, STRICT LIABILITY, OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE)
   * ARISING IN ANY WAY OUT OF THE USE OF THIS SOFTWARE, EVEN IF ADVISED OF THE
   * POSSIBILITY OF SUCH DAMAGE.
   */ var tn = 0xffffffffffffffffn;
  function zn(a, s) {
    return ((a << s) | (a >> (64n - s))) & 0xffffffffffffffffn;
  }
  function ro(a, s) {
    return (a * s) & tn;
  }
  function Gh(a) {
    return function () {
      let s = BigInt(a & tn),
        i = BigInt((a >> 64n) & tn),
        f = ro(zn(ro(s, 5n), 7n), 9n);
      return (
        (i ^= s),
        (s = (zn(s, 24n) ^ i ^ (i << 16n)) & tn),
        (i = zn(i, 37n)),
        (a = (i << 64n) | s),
        f
      );
    };
  }
  var nn = Gh(0xa187eb39cdcaed8f31c4b365b102e01en),
    qh = Array.from({ length: 2 }, () =>
      Array.from({ length: 6 }, () => Array.from({ length: 128 }, () => nn())),
    ),
    Zh = Array.from({ length: 8 }, () => nn()),
    Wh = Array.from({ length: 16 }, () => nn()),
    Qn = nn(),
    A0 = "w",
    K0 = "b",
    h0 = "p",
    ti = "n",
    rn = "b",
    vt = "r",
    ee = "q",
    d0 = "k",
    Yn = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    je = class {
      color;
      from;
      to;
      piece;
      captured;
      promotion;
      flags;
      san;
      lan;
      before;
      after;
      constructor(s, i) {
        let {
            color: f,
            piece: u,
            from: p,
            to: m,
            flags: k,
            captured: C,
            promotion: A,
          } = i,
          x = $0(p),
          O = $0(m);
        ((this.color = f),
          (this.piece = u),
          (this.from = x),
          (this.to = O),
          (this.san = s._moveToSan(i, s._moves({ legal: !0 }))),
          (this.lan = x + O),
          (this.before = s.fen()),
          s._makeMove(i),
          (this.after = s.fen()),
          s._undoMove(),
          (this.flags = ""));
        for (let M in Y) Y[M] & k && (this.flags += ke[M]);
        (C && (this.captured = C),
          A && ((this.promotion = A), (this.lan += A)));
      }
      isCapture() {
        return this.flags.indexOf(ke.CAPTURE) > -1;
      }
      isPromotion() {
        return this.flags.indexOf(ke.PROMOTION) > -1;
      }
      isEnPassant() {
        return this.flags.indexOf(ke.EP_CAPTURE) > -1;
      }
      isKingsideCastle() {
        return this.flags.indexOf(ke.KSIDE_CASTLE) > -1;
      }
      isQueensideCastle() {
        return this.flags.indexOf(ke.QSIDE_CASTLE) > -1;
      }
      isBigPawn() {
        return this.flags.indexOf(ke.BIG_PAWN) > -1;
      }
    },
    C0 = -1,
    ke = {
      NORMAL: "n",
      CAPTURE: "c",
      BIG_PAWN: "b",
      EP_CAPTURE: "e",
      PROMOTION: "p",
      KSIDE_CASTLE: "k",
      QSIDE_CASTLE: "q",
      NULL_MOVE: "-",
    };
  var Y = {
      NORMAL: 1,
      CAPTURE: 2,
      BIG_PAWN: 4,
      EP_CAPTURE: 8,
      PROMOTION: 16,
      KSIDE_CASTLE: 32,
      QSIDE_CASTLE: 64,
      NULL_MOVE: 128,
    },
    ri = {
      Event: "?",
      Site: "?",
      Date: "????.??.??",
      Round: "?",
      White: "?",
      Black: "?",
      Result: "*",
    },
    Hh = {
      WhiteTitle: null,
      BlackTitle: null,
      WhiteElo: null,
      BlackElo: null,
      WhiteUSCF: null,
      BlackUSCF: null,
      WhiteNA: null,
      BlackNA: null,
      WhiteType: null,
      BlackType: null,
      EventDate: null,
      EventSponsor: null,
      Section: null,
      Stage: null,
      Board: null,
      Opening: null,
      Variation: null,
      SubVariation: null,
      ECO: null,
      NIC: null,
      Time: null,
      UTCTime: null,
      UTCDate: null,
      TimeControl: null,
      SetUp: null,
      FEN: null,
      Termination: null,
      Annotator: null,
      Mode: null,
      PlyCount: null,
    },
    Vh = { ...ri, ...Hh },
    V = {
      a8: 0,
      b8: 1,
      c8: 2,
      d8: 3,
      e8: 4,
      f8: 5,
      g8: 6,
      h8: 7,
      a7: 16,
      b7: 17,
      c7: 18,
      d7: 19,
      e7: 20,
      f7: 21,
      g7: 22,
      h7: 23,
      a6: 32,
      b6: 33,
      c6: 34,
      d6: 35,
      e6: 36,
      f6: 37,
      g6: 38,
      h6: 39,
      a5: 48,
      b5: 49,
      c5: 50,
      d5: 51,
      e5: 52,
      f5: 53,
      g5: 54,
      h5: 55,
      a4: 64,
      b4: 65,
      c4: 66,
      d4: 67,
      e4: 68,
      f4: 69,
      g4: 70,
      h4: 71,
      a3: 80,
      b3: 81,
      c3: 82,
      d3: 83,
      e3: 84,
      f3: 85,
      g3: 86,
      h3: 87,
      a2: 96,
      b2: 97,
      c2: 98,
      d2: 99,
      e2: 100,
      f2: 101,
      g2: 102,
      h2: 103,
      a1: 112,
      b1: 113,
      c1: 114,
      d1: 115,
      e1: 116,
      f1: 117,
      g1: 118,
      h1: 119,
    },
    Xn = { b: [16, 32, 17, 15], w: [-16, -32, -17, -15] },
    no = {
      n: [-18, -33, -31, -14, 18, 33, 31, 14],
      b: [-17, -15, 17, 15],
      r: [-16, 1, 16, -1],
      q: [-17, -16, -15, 1, 17, 16, 15, -1],
      k: [-17, -16, -15, 1, 17, 16, 15, -1],
    },
    zh = [
      20, 0, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0, 0, 0, 0,
      24, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0, 20, 0,
      0, 0, 0, 0, 0, 20, 0, 0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 20,
      0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 53, 56, 53, 2, 0, 0, 0, 0, 0, 0, 24, 24, 24,
      24, 24, 24, 56, 0, 56, 24, 24, 24, 24, 24, 24, 0, 0, 0, 0, 0, 0, 2, 53,
      56, 53, 2, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 20, 2, 24, 2, 20, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, 20, 0, 0, 24, 0, 0, 20, 0, 0, 0, 0, 0, 0, 0, 0, 20, 0,
      0, 0, 24, 0, 0, 0, 20, 0, 0, 0, 0, 0, 0, 20, 0, 0, 0, 0, 24, 0, 0, 0, 0,
      20, 0, 0, 0, 0, 20, 0, 0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 20, 0, 0, 20, 0, 0,
      0, 0, 0, 0, 24, 0, 0, 0, 0, 0, 0, 20,
    ],
    Qh = [
      17, 0, 0, 0, 0, 0, 0, 16, 0, 0, 0, 0, 0, 0, 15, 0, 0, 17, 0, 0, 0, 0, 0,
      16, 0, 0, 0, 0, 0, 15, 0, 0, 0, 0, 17, 0, 0, 0, 0, 16, 0, 0, 0, 0, 15, 0,
      0, 0, 0, 0, 0, 17, 0, 0, 0, 16, 0, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0, 17,
      0, 0, 16, 0, 0, 15, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 0, 16, 0, 15, 0, 0,
      0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 17, 16, 15, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1,
      1, 1, 1, 0, -1, -1, -1, -1, -1, -1, -1, 0, 0, 0, 0, 0, 0, 0, -15, -16,
      -17, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, -15, 0, -16, 0, -17, 0, 0, 0, 0,
      0, 0, 0, 0, 0, 0, -15, 0, 0, -16, 0, 0, -17, 0, 0, 0, 0, 0, 0, 0, 0, -15,
      0, 0, 0, -16, 0, 0, 0, -17, 0, 0, 0, 0, 0, 0, -15, 0, 0, 0, 0, -16, 0, 0,
      0, 0, -17, 0, 0, 0, 0, -15, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, -17, 0, 0,
      -15, 0, 0, 0, 0, 0, 0, -16, 0, 0, 0, 0, 0, 0, -17,
    ],
    Yh = { p: 1, n: 2, b: 4, r: 8, q: 16, k: 32 },
    Xh = "pnbrqkPNBRQK",
    io = [ti, rn, vt, ee],
    Jh = 7,
    eg = 6,
    tg = 1,
    rg = 0,
    en = { [d0]: Y.KSIDE_CASTLE, [ee]: Y.QSIDE_CASTLE },
    X0 = {
      w: [
        { square: V.a1, flag: Y.QSIDE_CASTLE },
        { square: V.h1, flag: Y.KSIDE_CASTLE },
      ],
      b: [
        { square: V.a8, flag: Y.QSIDE_CASTLE },
        { square: V.h8, flag: Y.KSIDE_CASTLE },
      ],
    },
    ng = { b: tg, w: eg },
    Jn = "--";
  function $e(a) {
    return a >> 4;
  }
  function kt(a) {
    return a & 15;
  }
  function ao(a) {
    return "0123456789".indexOf(a) !== -1;
  }
  function $0(a) {
    let s = kt(a),
      i = $e(a);
    return "abcdefgh".substring(s, s + 1) + "87654321".substring(i, i + 1);
  }
  function mt(a) {
    return a === A0 ? K0 : A0;
  }
  function ig(a) {
    let s = a.split(/\s+/);
    if (s.length !== 6)
      return {
        ok: !1,
        error: "Invalid FEN: must contain six space-delimited fields",
      };
    let i = parseInt(s[5], 10);
    if (isNaN(i) || i <= 0)
      return {
        ok: !1,
        error: "Invalid FEN: move number must be a positive integer",
      };
    let f = parseInt(s[4], 10);
    if (isNaN(f) || f < 0)
      return {
        ok: !1,
        error:
          "Invalid FEN: half move counter number must be a non-negative integer",
      };
    if (!/^(-|[abcdefgh][36])$/.test(s[3]))
      return { ok: !1, error: "Invalid FEN: en-passant square is invalid" };
    if (/[^kKqQ-]/.test(s[2]))
      return { ok: !1, error: "Invalid FEN: castling availability is invalid" };
    if (!/^(w|b)$/.test(s[1]))
      return { ok: !1, error: "Invalid FEN: side-to-move is invalid" };
    let u = s[0].split("/");
    if (u.length !== 8)
      return {
        ok: !1,
        error: "Invalid FEN: piece data does not contain 8 '/'-delimited rows",
      };
    for (let m = 0; m < u.length; m++) {
      let k = 0,
        C = !1;
      for (let A = 0; A < u[m].length; A++)
        if (ao(u[m][A])) {
          if (C)
            return {
              ok: !1,
              error: "Invalid FEN: piece data is invalid (consecutive number)",
            };
          ((k += parseInt(u[m][A], 10)), (C = !0));
        } else {
          if (!/^[prnbqkPRNBQK]$/.test(u[m][A]))
            return {
              ok: !1,
              error: "Invalid FEN: piece data is invalid (invalid piece)",
            };
          ((k += 1), (C = !1));
        }
      if (k !== 8)
        return {
          ok: !1,
          error:
            "Invalid FEN: piece data is invalid (too many squares in rank)",
        };
    }
    if ((s[3][1] == "3" && s[1] == "w") || (s[3][1] == "6" && s[1] == "b"))
      return { ok: !1, error: "Invalid FEN: illegal en-passant square" };
    let p = [
      { color: "white", regex: /K/g },
      { color: "black", regex: /k/g },
    ];
    for (let { color: m, regex: k } of p) {
      if (!k.test(s[0]))
        return { ok: !1, error: `Invalid FEN: missing ${m} king` };
      if ((s[0].match(k) || []).length > 1)
        return { ok: !1, error: `Invalid FEN: too many ${m} kings` };
    }
    return Array.from(u[0] + u[7]).some((m) => m.toUpperCase() === "P")
      ? { ok: !1, error: "Invalid FEN: some pawns are on the edge rows" }
      : { ok: !0 };
  }
  function sg(a, s) {
    let i = a.from,
      f = a.to,
      u = a.piece,
      p = 0,
      m = 0,
      k = 0;
    for (let C = 0, A = s.length; C < A; C++) {
      let x = s[C].from,
        O = s[C].to,
        M = s[C].piece;
      u === M &&
        i !== x &&
        f === O &&
        (p++, $e(i) === $e(x) && m++, kt(i) === kt(x) && k++);
    }
    return p > 0
      ? m > 0 && k > 0
        ? $0(i)
        : k > 0
          ? $0(i).charAt(1)
          : $0(i).charAt(0)
      : "";
  }
  function J0(a, s, i, f, u, p = void 0, m = Y.NORMAL) {
    let k = $e(f);
    if (u === h0 && (k === Jh || k === rg))
      for (let C = 0; C < io.length; C++) {
        let A = io[C];
        a.push({
          color: s,
          from: i,
          to: f,
          piece: u,
          captured: p,
          promotion: A,
          flags: m | Y.PROMOTION,
        });
      }
    else a.push({ color: s, from: i, to: f, piece: u, captured: p, flags: m });
  }
  function so(a) {
    let s = a.charAt(0);
    return s >= "a" && s <= "h"
      ? a.match(/[a-h]\d.*[a-h]\d/)
        ? void 0
        : h0
      : ((s = s.toLowerCase()), s === "o" ? d0 : s);
  }
  function ei(a) {
    return a.replace(/=/, "").replace(/[+#]?[?!]*$/, "");
  }
  var be = class {
    _board = new Array(128);
    _turn = A0;
    _header = {};
    _kings = { w: C0, b: C0 };
    _epSquare = -1;
    _halfMoves = 0;
    _moveNumber = 0;
    _history = [];
    _comments = {};
    _castling = { w: 0, b: 0 };
    _hash = 0n;
    _positionCount = new Map();
    constructor(s = Yn, { skipValidation: i = !1 } = {}) {
      this.load(s, { skipValidation: i });
    }
    clear({ preserveHeaders: s = !1 } = {}) {
      ((this._board = new Array(128)),
        (this._kings = { w: C0, b: C0 }),
        (this._turn = A0),
        (this._castling = { w: 0, b: 0 }),
        (this._epSquare = C0),
        (this._halfMoves = 0),
        (this._moveNumber = 1),
        (this._history = []),
        (this._comments = {}),
        (this._header = s ? this._header : { ...Vh }),
        (this._hash = this._computeHash()),
        (this._positionCount = new Map()),
        (this._header.SetUp = null),
        (this._header.FEN = null));
    }
    load(s, { skipValidation: i = !1, preserveHeaders: f = !1 } = {}) {
      let u = s.split(/\s+/);
      if (u.length >= 2 && u.length < 6) {
        let k = ["-", "-", "0", "1"];
        s = u.concat(k.slice(-(6 - u.length))).join(" ");
      }
      if (((u = s.split(/\s+/)), !i)) {
        let { ok: k, error: C } = ig(s);
        if (!k) throw new Error(C);
      }
      let p = u[0],
        m = 0;
      this.clear({ preserveHeaders: f });
      for (let k = 0; k < p.length; k++) {
        let C = p.charAt(k);
        if (C === "/") m += 8;
        else if (ao(C)) m += parseInt(C, 10);
        else {
          let A = C < "a" ? A0 : K0;
          (this._put({ type: C.toLowerCase(), color: A }, $0(m)), m++);
        }
      }
      ((this._turn = u[1]),
        u[2].indexOf("K") > -1 && (this._castling.w |= Y.KSIDE_CASTLE),
        u[2].indexOf("Q") > -1 && (this._castling.w |= Y.QSIDE_CASTLE),
        u[2].indexOf("k") > -1 && (this._castling.b |= Y.KSIDE_CASTLE),
        u[2].indexOf("q") > -1 && (this._castling.b |= Y.QSIDE_CASTLE),
        (this._epSquare = u[3] === "-" ? C0 : V[u[3]]),
        (this._halfMoves = parseInt(u[4], 10)),
        (this._moveNumber = parseInt(u[5], 10)),
        (this._hash = this._computeHash()),
        this._updateSetup(s),
        this._incPositionCount());
    }
    fen({ forceEnpassantSquare: s = !1 } = {}) {
      let i = 0,
        f = "";
      for (let m = V.a8; m <= V.h1; m++) {
        if (this._board[m]) {
          i > 0 && ((f += i), (i = 0));
          let { color: k, type: C } = this._board[m];
          f += k === A0 ? C.toUpperCase() : C.toLowerCase();
        } else i++;
        (m + 1) & 136 &&
          (i > 0 && (f += i), m !== V.h1 && (f += "/"), (i = 0), (m += 8));
      }
      let u = "";
      (this._castling[A0] & Y.KSIDE_CASTLE && (u += "K"),
        this._castling[A0] & Y.QSIDE_CASTLE && (u += "Q"),
        this._castling[K0] & Y.KSIDE_CASTLE && (u += "k"),
        this._castling[K0] & Y.QSIDE_CASTLE && (u += "q"),
        (u = u || "-"));
      let p = "-";
      if (this._epSquare !== C0)
        if (s) p = $0(this._epSquare);
        else {
          let m = this._epSquare + (this._turn === A0 ? 16 : -16),
            k = [m + 1, m - 1];
          for (let C of k) {
            if (C & 136) continue;
            let A = this._turn;
            if (this._board[C]?.color === A && this._board[C]?.type === h0) {
              this._makeMove({
                color: A,
                from: C,
                to: this._epSquare,
                piece: h0,
                captured: h0,
                flags: Y.EP_CAPTURE,
              });
              let x = !this._isKingAttacked(A);
              if ((this._undoMove(), x)) {
                p = $0(this._epSquare);
                break;
              }
            }
          }
        }
      return [f, this._turn, u, p, this._halfMoves, this._moveNumber].join(" ");
    }
    _pieceKey(s) {
      if (!this._board[s]) return 0n;
      let { color: i, type: f } = this._board[s],
        u = { w: 0, b: 1 }[i],
        p = { p: 0, n: 1, b: 2, r: 3, q: 4, k: 5 }[f];
      return qh[u][p][s];
    }
    _epKey() {
      return this._epSquare === C0 ? 0n : Zh[this._epSquare & 7];
    }
    _castlingKey() {
      let s = (this._castling.w >> 5) | (this._castling.b >> 3);
      return Wh[s];
    }
    _computeHash() {
      let s = 0n;
      for (let i = V.a8; i <= V.h1; i++) {
        if (i & 136) {
          i += 7;
          continue;
        }
        this._board[i] && (s ^= this._pieceKey(i));
      }
      return (
        (s ^= this._epKey()),
        (s ^= this._castlingKey()),
        this._turn === "b" && (s ^= Qn),
        s
      );
    }
    _updateSetup(s) {
      this._history.length > 0 ||
        (s !== Yn
          ? ((this._header.SetUp = "1"), (this._header.FEN = s))
          : ((this._header.SetUp = null), (this._header.FEN = null)));
    }
    reset() {
      this.load(Yn);
    }
    get(s) {
      return this._board[V[s]];
    }
    findPiece(s) {
      let i = [];
      for (let f = V.a8; f <= V.h1; f++) {
        if (f & 136) {
          f += 7;
          continue;
        }
        !this._board[f] ||
          this._board[f]?.color !== s.color ||
          (this._board[f].color === s.color &&
            this._board[f].type === s.type &&
            i.push($0(f)));
      }
      return i;
    }
    put({ type: s, color: i }, f) {
      return this._put({ type: s, color: i }, f)
        ? (this._updateCastlingRights(),
          this._updateEnPassantSquare(),
          this._updateSetup(this.fen()),
          !0)
        : !1;
    }
    _set(s, i) {
      ((this._hash ^= this._pieceKey(s)),
        (this._board[s] = i),
        (this._hash ^= this._pieceKey(s)));
    }
    _put({ type: s, color: i }, f) {
      if (Xh.indexOf(s.toLowerCase()) === -1 || !(f in V)) return !1;
      let u = V[f];
      if (s == d0 && !(this._kings[i] == C0 || this._kings[i] == u)) return !1;
      let p = this._board[u];
      return (
        p && p.type === d0 && (this._kings[p.color] = C0),
        this._set(u, { type: s, color: i }),
        s === d0 && (this._kings[i] = u),
        !0
      );
    }
    _clear(s) {
      ((this._hash ^= this._pieceKey(s)), delete this._board[s]);
    }
    remove(s) {
      let i = this.get(s);
      return (
        this._clear(V[s]),
        i && i.type === d0 && (this._kings[i.color] = C0),
        this._updateCastlingRights(),
        this._updateEnPassantSquare(),
        this._updateSetup(this.fen()),
        i
      );
    }
    _updateCastlingRights() {
      this._hash ^= this._castlingKey();
      let s = this._board[V.e1]?.type === d0 && this._board[V.e1]?.color === A0,
        i = this._board[V.e8]?.type === d0 && this._board[V.e8]?.color === K0;
      ((!s ||
        this._board[V.a1]?.type !== vt ||
        this._board[V.a1]?.color !== A0) &&
        (this._castling.w &= -65),
        (!s ||
          this._board[V.h1]?.type !== vt ||
          this._board[V.h1]?.color !== A0) &&
          (this._castling.w &= -33),
        (!i ||
          this._board[V.a8]?.type !== vt ||
          this._board[V.a8]?.color !== K0) &&
          (this._castling.b &= -65),
        (!i ||
          this._board[V.h8]?.type !== vt ||
          this._board[V.h8]?.color !== K0) &&
          (this._castling.b &= -33),
        (this._hash ^= this._castlingKey()));
    }
    _updateEnPassantSquare() {
      if (this._epSquare === C0) return;
      let s = this._epSquare + (this._turn === A0 ? -16 : 16),
        i = this._epSquare + (this._turn === A0 ? 16 : -16),
        f = [i + 1, i - 1];
      if (
        this._board[s] !== null ||
        this._board[this._epSquare] !== null ||
        this._board[i]?.color !== mt(this._turn) ||
        this._board[i]?.type !== h0
      ) {
        ((this._hash ^= this._epKey()), (this._epSquare = C0));
        return;
      }
      let u = (p) =>
        !(p & 136) &&
        this._board[p]?.color === this._turn &&
        this._board[p]?.type === h0;
      f.some(u) || ((this._hash ^= this._epKey()), (this._epSquare = C0));
    }
    _attacked(s, i, f) {
      let u = [];
      for (let p = V.a8; p <= V.h1; p++) {
        if (p & 136) {
          p += 7;
          continue;
        }
        if (this._board[p] === void 0 || this._board[p].color !== s) continue;
        let m = this._board[p],
          k = p - i;
        if (k === 0) continue;
        let C = k + 119;
        if (zh[C] & Yh[m.type]) {
          if (m.type === h0) {
            if ((k > 0 && m.color === A0) || (k <= 0 && m.color === K0))
              if (f) u.push($0(p));
              else return !0;
            continue;
          }
          if (m.type === "n" || m.type === "k")
            if (f) {
              u.push($0(p));
              continue;
            } else return !0;
          let A = Qh[C],
            x = p + A,
            O = !1;
          for (; x !== i;) {
            if (this._board[x] != null) {
              O = !0;
              break;
            }
            x += A;
          }
          if (!O)
            if (f) {
              u.push($0(p));
              continue;
            } else return !0;
        }
      }
      return f ? u : !1;
    }
    attackers(s, i) {
      return i
        ? this._attacked(i, V[s], !0)
        : this._attacked(this._turn, V[s], !0);
    }
    _isKingAttacked(s) {
      let i = this._kings[s];
      return i === -1 ? !1 : this._attacked(mt(s), i);
    }
    hash() {
      return this._hash.toString(16);
    }
    isAttacked(s, i) {
      return this._attacked(i, V[s]);
    }
    isCheck() {
      return this._isKingAttacked(this._turn);
    }
    inCheck() {
      return this.isCheck();
    }
    isCheckmate() {
      return this.isCheck() && this._moves().length === 0;
    }
    isStalemate() {
      return !this.isCheck() && this._moves().length === 0;
    }
    isInsufficientMaterial() {
      let s = { b: 0, n: 0, r: 0, q: 0, k: 0, p: 0 },
        i = [],
        f = 0,
        u = 0;
      for (let p = V.a8; p <= V.h1; p++) {
        if (((u = (u + 1) % 2), p & 136)) {
          p += 7;
          continue;
        }
        let m = this._board[p];
        m &&
          ((s[m.type] = m.type in s ? s[m.type] + 1 : 1),
          m.type === rn && i.push(u),
          f++);
      }
      if (f === 2) return !0;
      if (f === 3 && (s[rn] === 1 || s[ti] === 1)) return !0;
      if (f === s[rn] + 2) {
        let p = 0,
          m = i.length;
        for (let k = 0; k < m; k++) p += i[k];
        if (p === 0 || p === m) return !0;
      }
      return !1;
    }
    isThreefoldRepetition() {
      return this._getPositionCount(this._hash) >= 3;
    }
    isDrawByFiftyMoves() {
      return this._halfMoves >= 100;
    }
    isDraw() {
      return (
        this.isDrawByFiftyMoves() ||
        this.isStalemate() ||
        this.isInsufficientMaterial() ||
        this.isThreefoldRepetition()
      );
    }
    isGameOver() {
      return this.isCheckmate() || this.isDraw();
    }
    moves({ verbose: s = !1, square: i = void 0, piece: f = void 0 } = {}) {
      let u = this._moves({ square: i, piece: f });
      return s
        ? u.map((p) => new je(this, p))
        : u.map((p) => this._moveToSan(p, u));
    }
    _moves({ legal: s = !0, piece: i = void 0, square: f = void 0 } = {}) {
      let u = f ? f.toLowerCase() : void 0,
        p = i?.toLowerCase(),
        m = [],
        k = this._turn,
        C = mt(k),
        A = V.a8,
        x = V.h1,
        O = !1;
      if (u)
        if (u in V) ((A = x = V[u]), (O = !0));
        else return [];
      for (let T = A; T <= x; T++) {
        if (T & 136) {
          T += 7;
          continue;
        }
        if (!this._board[T] || this._board[T].color === C) continue;
        let { type: K } = this._board[T],
          B;
        if (K === h0) {
          if (p && p !== K) continue;
          ((B = T + Xn[k][0]),
            this._board[B] ||
              (J0(m, k, T, B, h0),
              (B = T + Xn[k][1]),
              ng[k] === $e(T) &&
                !this._board[B] &&
                J0(m, k, T, B, h0, void 0, Y.BIG_PAWN)));
          for (let W = 2; W < 4; W++)
            ((B = T + Xn[k][W]),
              !(B & 136) &&
                (this._board[B]?.color === C
                  ? J0(m, k, T, B, h0, this._board[B].type, Y.CAPTURE)
                  : B === this._epSquare &&
                    J0(m, k, T, B, h0, h0, Y.EP_CAPTURE)));
        } else {
          if (p && p !== K) continue;
          for (let W = 0, F = no[K].length; W < F; W++) {
            let Q = no[K][W];
            for (B = T; (B += Q), !(B & 136);) {
              if (!this._board[B]) J0(m, k, T, B, K);
              else {
                if (this._board[B].color === k) break;
                J0(m, k, T, B, K, this._board[B].type, Y.CAPTURE);
                break;
              }
              if (K === ti || K === d0) break;
            }
          }
        }
      }
      if ((p === void 0 || p === d0) && (!O || x === this._kings[k])) {
        if (this._castling[k] & Y.KSIDE_CASTLE) {
          let T = this._kings[k],
            K = T + 2;
          !this._board[T + 1] &&
            !this._board[K] &&
            !this._attacked(C, this._kings[k]) &&
            !this._attacked(C, T + 1) &&
            !this._attacked(C, K) &&
            J0(m, k, this._kings[k], K, d0, void 0, Y.KSIDE_CASTLE);
        }
        if (this._castling[k] & Y.QSIDE_CASTLE) {
          let T = this._kings[k],
            K = T - 2;
          !this._board[T - 1] &&
            !this._board[T - 2] &&
            !this._board[T - 3] &&
            !this._attacked(C, this._kings[k]) &&
            !this._attacked(C, T - 1) &&
            !this._attacked(C, K) &&
            J0(m, k, this._kings[k], K, d0, void 0, Y.QSIDE_CASTLE);
        }
      }
      if (!s || this._kings[k] === -1) return m;
      let M = [];
      for (let T = 0, K = m.length; T < K; T++)
        (this._makeMove(m[T]),
          this._isKingAttacked(k) || M.push(m[T]),
          this._undoMove());
      return M;
    }
    move(s, { strict: i = !1 } = {}) {
      let f = null;
      if (typeof s == "string") f = this._moveFromSan(s, i);
      else if (s === null) f = this._moveFromSan(Jn, i);
      else if (typeof s == "object") {
        let p = this._moves();
        for (let m = 0, k = p.length; m < k; m++)
          if (
            s.from === $0(p[m].from) &&
            s.to === $0(p[m].to) &&
            (!("promotion" in p[m]) || s.promotion === p[m].promotion)
          ) {
            f = p[m];
            break;
          }
      }
      if (!f)
        throw typeof s == "string"
          ? new Error(`Invalid move: ${s}`)
          : new Error(`Invalid move: ${JSON.stringify(s)}`);
      if (this.isCheck() && f.flags & Y.NULL_MOVE)
        throw new Error("Null move not allowed when in check");
      let u = new je(this, f);
      return (this._makeMove(f), this._incPositionCount(), u);
    }
    _push(s) {
      this._history.push({
        move: s,
        kings: { b: this._kings.b, w: this._kings.w },
        turn: this._turn,
        castling: { b: this._castling.b, w: this._castling.w },
        epSquare: this._epSquare,
        halfMoves: this._halfMoves,
        moveNumber: this._moveNumber,
      });
    }
    _movePiece(s, i) {
      ((this._hash ^= this._pieceKey(s)),
        (this._board[i] = this._board[s]),
        delete this._board[s],
        (this._hash ^= this._pieceKey(i)));
    }
    _makeMove(s) {
      let i = this._turn,
        f = mt(i);
      if ((this._push(s), s.flags & Y.NULL_MOVE)) {
        (i === K0 && this._moveNumber++,
          this._halfMoves++,
          (this._turn = f),
          (this._epSquare = C0));
        return;
      }
      if (
        ((this._hash ^= this._epKey()),
        (this._hash ^= this._castlingKey()),
        s.captured && (this._hash ^= this._pieceKey(s.to)),
        this._movePiece(s.from, s.to),
        s.flags & Y.EP_CAPTURE &&
          (this._turn === K0 ? this._clear(s.to - 16) : this._clear(s.to + 16)),
        s.promotion &&
          (this._clear(s.to), this._set(s.to, { type: s.promotion, color: i })),
        this._board[s.to].type === d0)
      ) {
        if (((this._kings[i] = s.to), s.flags & Y.KSIDE_CASTLE)) {
          let u = s.to - 1,
            p = s.to + 1;
          this._movePiece(p, u);
        } else if (s.flags & Y.QSIDE_CASTLE) {
          let u = s.to + 1,
            p = s.to - 2;
          this._movePiece(p, u);
        }
        this._castling[i] = 0;
      }
      if (this._castling[i]) {
        for (let u = 0, p = X0[i].length; u < p; u++)
          if (s.from === X0[i][u].square && this._castling[i] & X0[i][u].flag) {
            this._castling[i] ^= X0[i][u].flag;
            break;
          }
      }
      if (this._castling[f]) {
        for (let u = 0, p = X0[f].length; u < p; u++)
          if (s.to === X0[f][u].square && this._castling[f] & X0[f][u].flag) {
            this._castling[f] ^= X0[f][u].flag;
            break;
          }
      }
      if (((this._hash ^= this._castlingKey()), s.flags & Y.BIG_PAWN)) {
        let u;
        (i === K0 ? (u = s.to - 16) : (u = s.to + 16),
          (!((s.to - 1) & 136) &&
            this._board[s.to - 1]?.type === h0 &&
            this._board[s.to - 1]?.color === f) ||
          (!((s.to + 1) & 136) &&
            this._board[s.to + 1]?.type === h0 &&
            this._board[s.to + 1]?.color === f)
            ? ((this._epSquare = u), (this._hash ^= this._epKey()))
            : (this._epSquare = C0));
      } else this._epSquare = C0;
      (s.piece === h0
        ? (this._halfMoves = 0)
        : s.flags & (Y.CAPTURE | Y.EP_CAPTURE)
          ? (this._halfMoves = 0)
          : this._halfMoves++,
        i === K0 && this._moveNumber++,
        (this._turn = f),
        (this._hash ^= Qn));
    }
    undo() {
      let s = this._hash,
        i = this._undoMove();
      if (i) {
        let f = new je(this, i);
        return (this._decPositionCount(s), f);
      }
      return null;
    }
    _undoMove() {
      let s = this._history.pop();
      if (s === void 0) return null;
      ((this._hash ^= this._epKey()), (this._hash ^= this._castlingKey()));
      let i = s.move;
      ((this._kings = s.kings),
        (this._turn = s.turn),
        (this._castling = s.castling),
        (this._epSquare = s.epSquare),
        (this._halfMoves = s.halfMoves),
        (this._moveNumber = s.moveNumber),
        (this._hash ^= this._epKey()),
        (this._hash ^= this._castlingKey()),
        (this._hash ^= Qn));
      let f = this._turn,
        u = mt(f);
      if (i.flags & Y.NULL_MOVE) return i;
      if (
        (this._movePiece(i.to, i.from),
        i.piece &&
          (this._clear(i.from), this._set(i.from, { type: i.piece, color: f })),
        i.captured)
      )
        if (i.flags & Y.EP_CAPTURE) {
          let p;
          (f === K0 ? (p = i.to - 16) : (p = i.to + 16),
            this._set(p, { type: h0, color: u }));
        } else this._set(i.to, { type: i.captured, color: u });
      if (i.flags & (Y.KSIDE_CASTLE | Y.QSIDE_CASTLE)) {
        let p, m;
        (i.flags & Y.KSIDE_CASTLE
          ? ((p = i.to + 1), (m = i.to - 1))
          : ((p = i.to - 2), (m = i.to + 1)),
          this._movePiece(m, p));
      }
      return i;
    }
    pgn({
      newline: s = `
`,
      maxWidth: i = 0,
    } = {}) {
      let f = [],
        u = !1;
      for (let M in this._header)
        (this._header[M] && f.push(`[${M} "${this._header[M]}"]` + s),
          (u = !0));
      u && this._history.length && f.push(s);
      let p = (M) => {
          let T = this._comments[this.fen()];
          if (typeof T < "u") {
            let K = M.length > 0 ? " " : "";
            M = `${M}${K}{${T}}`;
          }
          return M;
        },
        m = [];
      for (; this._history.length > 0;) m.push(this._undoMove());
      let k = [],
        C = "";
      for (m.length === 0 && k.push(p("")); m.length > 0;) {
        C = p(C);
        let M = m.pop();
        if (!M) break;
        if (!this._history.length && M.color === "b") {
          let T = `${this._moveNumber}. ...`;
          C = C ? `${C} ${T}` : T;
        } else
          M.color === "w" &&
            (C.length && k.push(C), (C = this._moveNumber + "."));
        ((C = C + " " + this._moveToSan(M, this._moves({ legal: !0 }))),
          this._makeMove(M));
      }
      if (
        (C.length && k.push(p(C)), k.push(this._header.Result || "*"), i === 0)
      )
        return f.join("") + k.join(" ");
      let A = function () {
          return f.length > 0 && f[f.length - 1] === " " ? (f.pop(), !0) : !1;
        },
        x = function (M, T) {
          for (let K of T.split(" "))
            if (K) {
              if (M + K.length > i) {
                for (; A();) M--;
                (f.push(s), (M = 0));
              }
              (f.push(K), (M += K.length), f.push(" "), M++);
            }
          return (A() && M--, M);
        },
        O = 0;
      for (let M = 0; M < k.length; M++) {
        if (O + k[M].length > i && k[M].includes("{")) {
          O = x(O, k[M]);
          continue;
        }
        (O + k[M].length > i && M !== 0
          ? (f[f.length - 1] === " " && f.pop(), f.push(s), (O = 0))
          : M !== 0 && (f.push(" "), O++),
          f.push(k[M]),
          (O += k[M].length));
      }
      return f.join("");
    }
    header(...s) {
      for (let i = 0; i < s.length; i += 2)
        typeof s[i] == "string" &&
          typeof s[i + 1] == "string" &&
          (this._header[s[i]] = s[i + 1]);
      return this._header;
    }
    setHeader(s, i) {
      return ((this._header[s] = i ?? ri[s] ?? null), this.getHeaders());
    }
    removeHeader(s) {
      return s in this._header ? ((this._header[s] = ri[s] || null), !0) : !1;
    }
    getHeaders() {
      let s = {};
      for (let [i, f] of Object.entries(this._header)) f !== null && (s[i] = f);
      return s;
    }
    loadPgn(
      s,
      {
        strict: i = !1,
        newlineChar: f = `\r?
`,
      } = {},
    ) {
      f !==
        `\r?
` &&
        (s = s.replace(
          new RegExp(f, "g"),
          `
`,
        ));
      let u = Uh(s);
      this.reset();
      let p = u.headers,
        m = "";
      for (let A in p)
        (A.toLowerCase() === "fen" && (m = p[A]), this.header(A, p[A]));
      if (!i) m && this.load(m, { preserveHeaders: !0 });
      else if (p.SetUp === "1") {
        if (!("FEN" in p))
          throw new Error(
            "Invalid PGN: FEN tag must be supplied with SetUp tag",
          );
        this.load(p.FEN, { preserveHeaders: !0 });
      }
      let k = u.root;
      for (; k;) {
        if (k.move) {
          let A = this._moveFromSan(k.move, i);
          if (A == null) throw new Error(`Invalid move in PGN: ${k.move}`);
          (this._makeMove(A), this._incPositionCount());
        }
        (k.comment !== void 0 && (this._comments[this.fen()] = k.comment),
          (k = k.variations[0]));
      }
      let C = u.result;
      C &&
        Object.keys(this._header).length &&
        this._header.Result !== C &&
        this.setHeader("Result", C);
    }
    _moveToSan(s, i) {
      let f = "";
      if (s.flags & Y.KSIDE_CASTLE) f = "O-O";
      else if (s.flags & Y.QSIDE_CASTLE) f = "O-O-O";
      else {
        if (s.flags & Y.NULL_MOVE) return Jn;
        if (s.piece !== h0) {
          let u = sg(s, i);
          f += s.piece.toUpperCase() + u;
        }
        (s.flags & (Y.CAPTURE | Y.EP_CAPTURE) &&
          (s.piece === h0 && (f += $0(s.from)[0]), (f += "x")),
          (f += $0(s.to)),
          s.promotion && (f += "=" + s.promotion.toUpperCase()));
      }
      return (
        this._makeMove(s),
        this.isCheck() && (this.isCheckmate() ? (f += "#") : (f += "+")),
        this._undoMove(),
        f
      );
    }
    _moveFromSan(s, i = !1) {
      let f = ei(s);
      if (
        (i || (f === "0-0" ? (f = "O-O") : f === "0-0-0" && (f = "O-O-O")),
        f == Jn)
      )
        return {
          color: this._turn,
          from: 0,
          to: 0,
          piece: "k",
          flags: Y.NULL_MOVE,
        };
      let u = so(f),
        p = this._moves({ legal: !0, piece: u });
      for (let M = 0, T = p.length; M < T; M++)
        if (f === ei(this._moveToSan(p[M], p))) return p[M];
      if (i) return null;
      let m,
        k,
        C,
        A,
        x,
        O = !1;
      if (
        ((k = f.match(
          /([pnbrqkPNBRQK])?([a-h][1-8])x?-?([a-h][1-8])([qrbnQRBN])?/,
        )),
        k
          ? ((m = k[1]),
            (C = k[2]),
            (A = k[3]),
            (x = k[4]),
            C.length == 1 && (O = !0))
          : ((k = f.match(
              /([pnbrqkPNBRQK])?([a-h]?[1-8]?)x?-?([a-h][1-8])([qrbnQRBN])?/,
            )),
            k &&
              ((m = k[1]),
              (C = k[2]),
              (A = k[3]),
              (x = k[4]),
              C.length == 1 && (O = !0))),
        (u = so(f)),
        (p = this._moves({ legal: !0, piece: m || u })),
        !A)
      )
        return null;
      for (let M = 0, T = p.length; M < T; M++)
        if (C) {
          if (
            (!m || m.toLowerCase() == p[M].piece) &&
            V[C] == p[M].from &&
            V[A] == p[M].to &&
            (!x || x.toLowerCase() == p[M].promotion)
          )
            return p[M];
          if (O) {
            let K = $0(p[M].from);
            if (
              (!m || m.toLowerCase() == p[M].piece) &&
              V[A] == p[M].to &&
              (C == K[0] || C == K[1]) &&
              (!x || x.toLowerCase() == p[M].promotion)
            )
              return p[M];
          }
        } else if (f === ei(this._moveToSan(p[M], p)).replace("x", ""))
          return p[M];
      return null;
    }
    ascii() {
      let s = `   +------------------------+
`;
      for (let i = V.a8; i <= V.h1; i++) {
        if (
          (kt(i) === 0 && (s += " " + "87654321"[$e(i)] + " |"), this._board[i])
        ) {
          let f = this._board[i].type,
            p = this._board[i].color === A0 ? f.toUpperCase() : f.toLowerCase();
          s += " " + p + " ";
        } else s += " . ";
        (i + 1) & 136 &&
          ((s += `|
`),
          (i += 8));
      }
      return (
        (s += `   +------------------------+
`),
        (s += "     a  b  c  d  e  f  g  h"),
        s
      );
    }
    perft(s) {
      let i = this._moves({ legal: !1 }),
        f = 0,
        u = this._turn;
      for (let p = 0, m = i.length; p < m; p++)
        (this._makeMove(i[p]),
          this._isKingAttacked(u) ||
            (s - 1 > 0 ? (f += this.perft(s - 1)) : f++),
          this._undoMove());
      return f;
    }
    setTurn(s) {
      return this._turn == s ? !1 : (this.move("--"), !0);
    }
    turn() {
      return this._turn;
    }
    board() {
      let s = [],
        i = [];
      for (let f = V.a8; f <= V.h1; f++)
        (this._board[f] == null
          ? i.push(null)
          : i.push({
              square: $0(f),
              type: this._board[f].type,
              color: this._board[f].color,
            }),
          (f + 1) & 136 && (s.push(i), (i = []), (f += 8)));
      return s;
    }
    squareColor(s) {
      if (s in V) {
        let i = V[s];
        return ($e(i) + kt(i)) % 2 === 0 ? "light" : "dark";
      }
      return null;
    }
    history({ verbose: s = !1 } = {}) {
      let i = [],
        f = [];
      for (; this._history.length > 0;) i.push(this._undoMove());
      for (;;) {
        let u = i.pop();
        if (!u) break;
        (s
          ? f.push(new je(this, u))
          : f.push(this._moveToSan(u, this._moves())),
          this._makeMove(u));
      }
      return f;
    }
    _getPositionCount(s) {
      return this._positionCount.get(s) ?? 0;
    }
    _incPositionCount() {
      this._positionCount.set(
        this._hash,
        (this._positionCount.get(this._hash) ?? 0) + 1,
      );
    }
    _decPositionCount(s) {
      let i = this._positionCount.get(s) ?? 0;
      i === 1
        ? this._positionCount.delete(s)
        : this._positionCount.set(s, i - 1);
    }
    _pruneComments() {
      let s = [],
        i = {},
        f = (u) => {
          u in this._comments && (i[u] = this._comments[u]);
        };
      for (; this._history.length > 0;) s.push(this._undoMove());
      for (f(this.fen()); ;) {
        let u = s.pop();
        if (!u) break;
        (this._makeMove(u), f(this.fen()));
      }
      this._comments = i;
    }
    getComment() {
      return this._comments[this.fen()];
    }
    setComment(s) {
      this._comments[this.fen()] = s.replace("{", "[").replace("}", "]");
    }
    deleteComment() {
      return this.removeComment();
    }
    removeComment() {
      let s = this._comments[this.fen()];
      return (delete this._comments[this.fen()], s);
    }
    getComments() {
      return (
        this._pruneComments(),
        Object.keys(this._comments).map((s) => ({
          fen: s,
          comment: this._comments[s],
        }))
      );
    }
    deleteComments() {
      return this.removeComments();
    }
    removeComments() {
      return (
        this._pruneComments(),
        Object.keys(this._comments).map((s) => {
          let i = this._comments[s];
          return (delete this._comments[s], { fen: s, comment: i });
        })
      );
    }
    setCastlingRights(s, i) {
      for (let u of [d0, ee])
        i[u] !== void 0 &&
          (i[u] ? (this._castling[s] |= en[u]) : (this._castling[s] &= ~en[u]));
      this._updateCastlingRights();
      let f = this.getCastlingRights(s);
      return (
        (i[d0] === void 0 || i[d0] === f[d0]) &&
        (i[ee] === void 0 || i[ee] === f[ee])
      );
    }
    getCastlingRights(s) {
      return {
        [d0]: (this._castling[s] & en[d0]) !== 0,
        [ee]: (this._castling[s] & en[ee]) !== 0,
      };
    }
    moveNumber() {
      return this._moveNumber;
    }
  };
  var ni = "rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1",
    $t = ["1-0", "0-1", "1/2-1/2", "*"],
    ii = ["Event", "Site", "Date", "Round", "White", "Black", "Result"],
    Ce = {
      Event: "?",
      Site: "?",
      Date: "????.??.??",
      Round: "?",
      White: "White",
      Black: "Black",
      Result: "*",
    },
    si = `[Event "Chess Binder example"]
[Site "?"]
[Date "????.??.??"]
[Round "?"]
[White "Player One"]
[Black "Player Two"]
[Result "*"]
[ECO "A45"]
[Opening "London System"]

1. d4 Nf6 2. Bf4 $1 {White develops the bishop outside the pawn chain.} (2. Nf3 d5 (2... g6) 3. Bf4) 2... d5 3. e3 e6 4. Nf3 c5 *`,
    sn = { "!": 1, "?": 2, "!!": 3, "??": 4, "!?": 5, "?!": 6 },
    ai = {
      "\u25A1": 7,
      "=": 10,
      "\u221E": 13,
      "\u2A72": 14,
      "\u2A71": 15,
      "\xB1": 16,
      "\u2213": 17,
      "+\u2212": 18,
      "\u2212+": 19,
      "+-": 18,
      "-+": 19,
      Δ: 140,
      "\u2207": 141,
      "\u2313": 142,
    },
    an = {
      figurine: !0,
      coordinates: !0,
      twoColumns: !1,
      includeHeader: !0,
      spellcheckComments: !0,
    };
  var ag = 0;
  function bt(a, s = null, i = null) {
    return {
      id: ag++,
      fen: a,
      parent: s,
      move: i,
      children: [],
      before: "",
      after: "",
      nags: [],
      marker: null,
    };
  }
  function Ke(a) {
    if (!a.parent) return "";
    let s = a.parent.fen.split(" ");
    return s[5] + (s[1] === "w" ? "." : "...");
  }
  function Ie(a) {
    return a.parent ? Ke(a) + " " + a.move.san : "Starting position";
  }
  function Ct(a) {
    return a.split(" ")[1] === "w" ? "White to move" : "Black to move";
  }
  function De(a, s) {
    let i = [a];
    for (; i.length;) {
      let f = i.pop();
      s(f);
      for (let u = f.children.length - 1; u >= 0; u--) i.push(f.children[u]);
    }
  }
  function on(a) {
    let s = [];
    for (; a.parent;) {
      let i = a.parent.children.filter((f) => f.move.san === a.move.san);
      (s.push(a.move.san + ":" + i.indexOf(a)), (a = a.parent));
    }
    return (
      "root" +
      s
        .reverse()
        .map((i) => "/" + i)
        .join("")
    );
  }
  function ln(a, s) {
    if (typeof a != "string" || !s) return null;
    let i = a.split("/");
    if (i.shift() !== "root") return null;
    let f = s;
    for (let u of i) {
      let p = u.match(/^(.*):(\d+)$/);
      if (
        !p ||
        ((f = f.children.filter((m) => m.move.san === p[1])[Number(p[2])]), !f)
      )
        return null;
    }
    return f;
  }
  function oi(a) {
    let s = [];
    return (
      De(a, (i) => {
        i.marker &&
          s.push({ path: on(i), fen: i.fen, marker: { ...i.marker } });
      }),
      s
    );
  }
  function fn(a) {
    for (; a.parent;) {
      if (a !== a.parent.children[0]) return !1;
      a = a.parent;
    }
    return !0;
  }
  function oo(a) {
    for (; a.children.length;) a = a.children[0];
    return a;
  }
  var uo = Bh(fo(), 1);
  function Ue(a, s) {
    return a
      ? a +
          `
` +
          s
      : s;
  }
  var po = /^\[\s*([A-Za-z][A-Za-z0-9_]*)\s+"((?:\\.|[^"\\\r\n])*)"\s*\]/;
  function co(a) {
    let s = a.trimStart();
    for (; s.startsWith("%");) {
      let i = s.indexOf(`
`);
      s = i < 0 ? "" : s.slice(i + 1).trimStart();
    }
    return s;
  }
  function li(a) {
    let s = co(a.replace(/^\uFEFF/, "")),
      i = Object.create(null);
    for (; s.startsWith("[");) {
      let f = s.match(po);
      if (!f) throw Error("Invalid PGN tag near " + s.slice(0, 80));
      if (Object.hasOwn(i, f[1])) throw Error("Duplicate tag: " + f[1]);
      ((i[f[1]] = f[2].replace(/\\(["\\])/g, "$1")),
        (s = co(s.slice(f[0].length))));
    }
    return { tags: i, movetext: s };
  }
  function og(a) {
    let s = 0,
      i = [];
    for (; s < a.length;) {
      let f = a[s];
      if (/\s/.test(f)) {
        s++;
        continue;
      }
      if (
        f === "%" &&
        (s === 0 ||
          a[s - 1] ===
            `
`)
      ) {
        let C = a.indexOf(
          `
`,
          s,
        );
        s = C < 0 ? a.length : C + 1;
        continue;
      }
      if (f === "{") {
        let C = a.indexOf("}", s + 1);
        if (C < 0) throw Error("Unclosed PGN comment");
        (i.push({ type: "comment", v: a.slice(s + 1, C) }), (s = C + 1));
        continue;
      }
      if (f === ";") {
        let C = a.indexOf(
          `
`,
          s + 1,
        );
        (C < 0 && (C = a.length),
          i.push({ type: "comment", v: a.slice(s + 1, C).replace(/\r$/, "") }),
          (s = C));
        continue;
      }
      if (f === "(" || f === ")") {
        (i.push({ type: f, v: f }), s++);
        continue;
      }
      if (f === "[" || f === "}" || f === "]")
        throw Error("Unexpected PGN character " + f + ".");
      let u = a.slice(s),
        p = u.match(/^(1\/2-1\/2|1-0|0-1|\*)/);
      if (p) {
        (i.push({ type: "result", v: p[0] }), (s += p[0].length));
        continue;
      }
      if (((p = u.match(/^(\d+)\.(?:\.\.)?/)), p)) {
        (i.push({ type: "number", v: p[0] }), (s += p[0].length));
        continue;
      }
      if (((p = u.match(/^\$\d+/)), p)) {
        (i.push({ type: "nag", v: Number(p[0].slice(1)) }), (s += p[0].length));
        continue;
      }
      if (((p = u.match(/^[^\s(){};\[\]$]+/)), !p))
        throw Error("Invalid PGN near " + u.slice(0, 40));
      let m = p[0];
      if (((s += m.length), Object.hasOwn(sn, m) || Object.hasOwn(ai, m))) {
        i.push({ type: "nag", v: sn[m] || ai[m] });
        continue;
      }
      let k = m.match(/^(.*?)(!!|\?\?|!\?|\?!|!|\?)$/);
      if (k && k[1]) {
        (i.push({ type: "move", v: k[1] }),
          i.push({ type: "nag", v: sn[k[2]] }));
        continue;
      }
      i.push({ type: "move", v: m });
    }
    return i;
  }
  function wt(a) {
    if (typeof a != "string" || a.length > 2e6)
      throw Error("Open a text PGN under 2 MB.");
    a = a.replace(
      /\r\n?/g,
      `
`,
    );
    let { tags: s, movetext: i } = li(a),
      f = s.Result;
    if (f && !$t.includes(f)) throw Error("Invalid Result tag.");
    if (s.Variant && !/^(standard|chess|normal)$/i.test(s.Variant))
      throw Error("Only standard chess is supported.");
    let u = s.FEN || ni;
    if (s.SetUp === "1" && !s.FEN) throw Error("SetUp 1 requires a FEN tag.");
    let p = new be(u),
      m = bt(p.fen()),
      k = null,
      C = og(i),
      A = 0;
    function x(T, K = !1, B = 0) {
      if (B > 80) throw Error("Variation nesting exceeds 80 levels.");
      let W = T,
        F = null,
        Q = "",
        Z = !1,
        c = 0;
      for (; A < C.length;) {
        let P = C[A++];
        if (P.type === ")") {
          if (!K) throw Error("Unexpected closing variation.");
          if (!c) throw Error("Empty variation.");
          Q && (F.after = Ue(F.after, Q));
          return;
        }
        if (P.type === "(") {
          if (!F) throw Error("Variation has no preceding move.");
          x(F.parent, !0, B + 1);
          continue;
        }
        if (P.type === "result") {
          if (K)
            throw Error("Game result inside a variation is not supported.");
          if (k) throw Error("Multiple game results.");
          if (((k = P.v), A < C.length))
            for (; A < C.length; A++) {
              if (C[A].type !== "comment")
                throw Error("Text or another game after the result.");
              (F || T).after = Ue((F || T).after, C[A].v);
            }
          break;
        }
        if (P.type === "comment") {
          !F && !K && !Z
            ? (T.after = Ue(T.after, P.v))
            : !F || Z
              ? (Q = Ue(Q, P.v))
              : (F.after = Ue(F.after, P.v));
          continue;
        }
        if (P.type === "number") {
          Z = !0;
          continue;
        }
        if (P.type === "nag") {
          if (!F) throw Error("Annotation without a move.");
          if (!Number.isInteger(P.v) || P.v < 0 || P.v > 255)
            throw Error("NAG must be between $0 and $255.");
          F.nags.push(P.v);
          continue;
        }
        let t = new be(W.fen),
          H;
        try {
          H = t.move(P.v.replace(/^0-0-0/, "O-O-O").replace(/^0-0/, "O-O"), {
            strict: !1,
          });
        } catch (a0) {
          throw Error(
            "Illegal or unrecognized move " +
              P.v +
              " from " +
              W.fen +
              " (" +
              a0.message +
              ").",
          );
        }
        if (!H) throw Error("Illegal move " + P.v);
        let z = bt(t.fen(), W, {
          san: H.san,
          from: H.from,
          to: H.to,
          promotion: H.promotion || null,
        });
        ((z.before = Q),
          (Q = ""),
          (Z = !1),
          W.children.push(z),
          (W = F = z),
          c++);
      }
      if (K) throw Error("Unclosed variation.");
      Q && ((F || T).after = Ue((F || T).after, Q));
    }
    if ((x(m), k && f && k !== f))
      throw Error("Result tag does not match the movetext result.");
    let O = Object.assign(Object.create(null), Ce, s, {
      Result: k || f || "*",
    });
    (u !== ni || s.FEN) && ((O.SetUp = "1"), (O.FEN = m.fen));
    let M = "";
    try {
      (0, uo.parseGames)(a).length !== 1 &&
        (M = "Parser compatibility note: expected one game.");
    } catch {
      M =
        "PGN normalized by ChessAnnotator (original syntax differs from parser grammar).";
    }
    return { root: m, tags: O, note: M };
  }
  function lg(a, s = 5e6) {
    if (typeof a != "string" || a.length > s)
      throw Error("PGN collection exceeds the supported text size.");
    let i = a.replace(/^\uFEFF/, "").replace(
        /\r\n?/g,
        `
`,
      ),
      f = [],
      u = 0,
      p = 0,
      m = 0,
      k = !1,
      C = !1,
      A = !1;
    function x(O) {
      if (A) {
        if (f.length >= 1e3)
          throw Error("Collections are limited to " + 1e3 + " games.");
        f.push(i.slice(u, O).trimStart());
      }
      ((u = O), (m = 0), (k = C = A = !1));
    }
    for (; p < i.length;) {
      let O = i[p];
      if (/\s/.test(O)) {
        p++;
        continue;
      }
      if (
        O === "%" &&
        (p === 0 ||
          i[p - 1] ===
            `
`)
      ) {
        let T = i.indexOf(
          `
`,
          p,
        );
        p = T < 0 ? i.length : T + 1;
        continue;
      }
      if (O === "{") {
        let T = i.indexOf("}", p + 1);
        if (T < 0)
          throw Error("Game " + (f.length + 1) + ": Unclosed PGN comment.");
        ((A = !0), (p = T + 1));
        continue;
      }
      if (O === ";") {
        let T = i.indexOf(
          `
`,
          p,
        );
        ((A = !0), (p = T < 0 ? i.length : T + 1));
        continue;
      }
      if (O === "[") {
        if (m !== 0)
          throw Error(
            "Game " + (f.length + 1) + ": PGN tag inside a variation.",
          );
        (k || C) && x(p);
        let T = i.slice(p).match(po);
        if (!T)
          throw Error(
            "Game " +
              (f.length + 1) +
              ": Invalid PGN tag near " +
              i.slice(p, p + 80),
          );
        ((A = !0), (p += T[0].length));
        continue;
      }
      if ((C && m === 0 && x(p), (A = k = !0), O === "(")) {
        (m++, p++);
        continue;
      }
      if (O === ")") {
        if (m === 0)
          throw Error(
            "Game " + (f.length + 1) + ": Unexpected closing variation.",
          );
        (m--, p++);
        continue;
      }
      if (O === "}" || O === "]")
        throw Error(
          "Game " + (f.length + 1) + ": Unexpected PGN character " + O,
        );
      let M = p + 1;
      for (; M < i.length && !/[\s(){};\[\]]/.test(i[M]);) M++;
      (m === 0 && $t.includes(i.slice(p, M)) && (C = !0), (p = M));
    }
    if (m) throw Error("Game " + (f.length + 1) + ": Unclosed variation.");
    if ((x(i.length), !f.length)) throw Error("No PGN games found.");
    return f;
  }
  function Ge(a, s) {
    return lg(a, s).map((f, u) => {
      try {
        return wt(f);
      } catch (p) {
        throw Error("Game " + (u + 1) + ": " + p.message);
      }
    });
  }
  function fg(a) {
    return String(a)
      .replace(/\\/g, "\\\\")
      .replace(/"/g, '\\"')
      .replace(/[\r\n]/g, " ");
  }
  function q0(a) {
    return [...ii, ...Object.keys(a).filter((i) => !ii.includes(i))]
      .filter((i) => Object.hasOwn(a, i))
      .map((i) => "[" + i + ' "' + fg(a[i]) + '"]').join(`
`);
  }
  function _t(a) {
    return a
      ? a.includes("}")
        ? a
            .split(/\r?\n/)
            .map(
              (s) =>
                ";" +
                s +
                `
`,
            )
            .join("")
        : "{" + a + "}"
      : "";
  }
  function fi(a, s = null) {
    return [
      !(a.parent.fen.split(" ")[1] === "b") ||
      s !== a.parent ||
      !!s?.after ||
      !!a.before ||
      s?.parent?.children.length > 1
        ? Ke(a)
        : "",
      _t(a.before),
      a.move.san,
      ...a.nags.map((u) => "$" + u),
      _t(a.after),
    ]
      .filter(Boolean)
      .join(" ");
  }
  function un(a, s = !0, i = null) {
    let f = [];
    for (; a;) {
      if ((f.push(fi(a, i)), s))
        for (let u of a.parent.children.slice(1)) f.push("(" + un(u, !1) + ")");
      ((i = a), (a = a.children[0]), (s = !0));
    }
    return f.join(" ");
  }
  function ci(a, s) {
    return [
      _t(a.after),
      a.children.length ? un(a.children[0]) : "",
      s.Result || "*",
    ]
      .filter(Boolean)
      .join(" ");
  }
  function Et(a, s) {
    return (
      q0(s) +
      `

` +
      ci(a, s) +
      `
`
    );
  }
  function pn(a, s) {
    let i = [],
      f = a.children[0],
      u = null;
    for (; f;)
      ((f.parent.fen.split(" ")[1] === "w" || !u) && i.push(Ke(f)),
        i.push(f.move.san),
        (u = f),
        (f = f.children[0]));
    return (
      i.push(s.Result || "*"),
      q0(s) +
        `

` +
        i.join(" ") +
        `
`
    );
  }
  var At = parent.binder.SHAPES,
    te = Object.freeze({
      version: "1.1.0",
      diagram: Object.freeze({
        min: 180,
        max: 700,
        defaultSize: 350,
        square: 80,
        offset: 36,
        viewBox: 712,
        coordinateFontSize: 30,
        pieceViewBox: 33.75,
        light: "#f4eedf",
        dark: "#a1ae9e",
        arrow: "#159a82",
        highlight: "#e7c74a",
        circle: "#c0392b",
        coordinates: !0,
        numbered: !0,
        circleRadius: 35,
        circleStroke: 5,
        paper: "#fffdfa",
        border: "#2a3540",
      }),
      notation: Object.freeze({
        boldStrokeScale: 2,
        italicAngle: 12,
        nagStroke: 1.8,
      }),
      page: Object.freeze({
        width: 816,
        outerMargin: 32,
        overflowTolerance: 1,
      }),
      timing: Object.freeze({ renderDelay: 130, downloadCleanup: 3e3 }),
      storage: Object.freeze({
        draft: "chessBinderDraftV1",
        filename: "chessBinderMarkdownFilename",
        showSvg: "chessBinderShowSvg",
        figurine: "chessBinderFigurineNotation",
        numberDiagrams: "chessBinderNumberDiagrams",
      }),
    }),
    Mt = "abcdefgh";
  function b0(a) {
    return String(a).replace(
      /[&<>"']/g,
      (s) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[s],
    );
  }
  function gn(a) {
    return /^[a-h][1-8]$/.test(a) ? [Mt.indexOf(a[0]), 8 - Number(a[1])] : null;
  }
  function cg(a) {
    if (typeof a != "string" || !a.trim())
      throw new Error("Missing fen: directive.");
    let s = a.trim().split(/\s+/);
    if (s.length !== 6)
      throw new Error(
        "FEN must have six fields (placement, turn, castling, en passant, halfmove, fullmove).",
      );
    let [i, f, u, p, m, k] = s;
    if (
      !/^[wb]$/.test(f) ||
      !/^(?:-|K?Q?k?q?)$/.test(u) ||
      !/^(?:-|[a-h][36])$/.test(p) ||
      !/^\d+$/.test(m) ||
      !/^[1-9]\d*$/.test(k)
    )
      throw new Error("Invalid FEN state fields.");
    let C = i.split("/");
    if (C.length !== 8) throw new Error("FEN must contain eight ranks.");
    let A = [];
    for (let x of C) {
      if (/[1-8]{2}/.test(x))
        throw new Error(
          "FEN must combine consecutive empty squares into one number.",
        );
      let O = [];
      for (let M of x)
        if (/[1-8]/.test(M)) for (let T = 0; T < Number(M); T++) O.push("");
        else if (/[KQRBNPkqrbnp]/.test(M)) O.push(M);
        else throw new Error("Invalid piece in FEN: " + M);
      if (O.length !== 8)
        throw new Error("Each FEN rank must contain eight squares.");
      A.push(O);
    }
    if (
      A.flat().filter((x) => x === "K").length !== 1 ||
      A.flat().filter((x) => x === "k").length !== 1
    )
      throw new Error("FEN requires one white king and one black king.");
    return A;
  }
  function dn([a, s], i) {
    let { offset: f, square: u } = te.diagram;
    return [a, s].map((p) => f + (i ? 7 - p : p) * u + u / 2);
  }
  function hn(a, s, i) {
    if (a === void 0) return s;
    let f = a.trim().toLowerCase();
    if (
      /^#(?:[0-9a-f]{3}|[0-9a-f]{4}|[0-9a-f]{6}|[0-9a-f]{8})$/.test(f) ||
      (/^[a-z]+$/.test(f) &&
        ![
          "inherit",
          "initial",
          "unset",
          "revert",
          "currentcolor",
          "transparent",
        ].includes(f) &&
        typeof CSS < "u" &&
        CSS.supports("color", f))
    )
      return f;
    throw new Error(
      "Invalid " + i + " color: " + a + ". Use a named color or hex value.",
    );
  }
  function ho(a, s, i) {
    if (a === void 0) return s;
    let f = a.trim().toLowerCase();
    if (["true", "yes", "on", "1"].includes(f)) return !0;
    if (["false", "no", "off", "0"].includes(f)) return !1;
    throw new Error(i + " must be true or false.");
  }
  function ui(a, s, i, f) {
    return (a || "")
      .split(",")
      .map((u) => u.trim())
      .filter(Boolean)
      .map((u) => {
        let p = u.split(":"),
          m = p[0].trim().toLowerCase();
        if (p.length > 2 || !s.test(m))
          throw new Error("Invalid " + f + ": " + u);
        return { target: m, color: hn(p.length === 2 ? p[1] : void 0, i, f) };
      });
  }
  function ug(a, s, i, f = te.diagram.arrow) {
    let u = gn(a),
      p = gn(s);
    if (!u || !p) return "";
    let [m, k] = dn(u, i),
      [C, A] = dn(p, i),
      x = C - m,
      O = A - k,
      M = Math.hypot(x, O);
    if (M < 2) return "";
    let T = x / M,
      K = O / M,
      B = C - T * 35,
      W = A - K * 35,
      F = -K * 11,
      Q = T * 11;
    return `<g opacity="0.82" fill="${f}" stroke="#fff" stroke-linejoin="round"><path d="M ${m} ${k} L ${B} ${W}" stroke="${f}" stroke-width="11" stroke-linecap="round" fill="none"/><path d="M ${C} ${A} L ${B + F} ${W + Q} L ${B - F} ${W - Q} Z" stroke="#fff" stroke-width="2.5"/></g>`;
  }
  function mn(a, s) {
    let i = te.diagram,
      f = cg(a.fen),
      u = (a.orientation || "white").trim().toLowerCase();
    if (!["white", "black"].includes(u))
      throw new Error("orientation must be white or black.");
    let p = u === "black",
      m = Number(a.size || i.defaultSize);
    if (!Number.isFinite(m) || m < i.min || m > i.max)
      throw new Error("size must be between 180 and 700.");
    let k = ho(a.coordinates, i.coordinates, "coordinates"),
      C = ho(a.number, i.numbered, "number"),
      A = hn(a["arrow-color"], i.arrow, "arrow"),
      x = hn(a["highlight-color"], i.highlight, "highlight"),
      O = hn(a["circle-color"], i.circle, "circle"),
      M = "",
      T = "",
      K = "",
      B = "",
      W = "",
      F = "";
    for (let t = 0; t < 8; t++)
      for (let H = 0; H < 8; H++) {
        let z = p ? 7 - t : t,
          a0 = p ? 7 - H : H,
          o0 = f[z][a0],
          E0 = i.offset + H * i.square,
          f0 = i.offset + t * i.square,
          t0 = (t + H) % 2 === 0;
        ((M += `<rect x="${E0}" y="${f0}" width="${i.square}" height="${i.square}" fill="${t0 ? i.light : i.dark}"/>`),
          o0 &&
            (T += `<g transform="translate(${E0} ${f0}) scale(${i.square / i.pieceViewBox})">${At[o0]}</g>`));
      }
    if (k)
      for (let t = 0; t < 8; t++) {
        let H = p ? Mt[7 - t] : Mt[t],
          z = p ? t + 1 : 8 - t;
        K += `<text x="${i.offset + t * i.square + i.square / 2}" y="${i.viewBox - i.offset / 2}" text-anchor="middle" dominant-baseline="central">${H}</text><text x="${i.offset / 2}" y="${i.offset + t * i.square + i.square / 2}" text-anchor="middle" dominant-baseline="central">${z}</text>`;
      }
    for (let { target: t, color: H } of ui(
      a.highlight,
      /^[a-h][1-8]$/,
      x,
      "highlighted square",
    )) {
      let [z, a0] = dn(gn(t), p);
      B += `<rect class="board-highlight" x="${z - i.square / 2}" y="${a0 - i.square / 2}" width="${i.square}" height="${i.square}" fill="${H}" opacity="0.5"/>`;
    }
    for (let { target: t, color: H } of ui(
      [a.circles, a.circle].filter(Boolean).join(","),
      /^[a-h][1-8]$/,
      O,
      "circle",
    )) {
      let [z, a0] = dn(gn(t), p);
      W += `<circle class="board-circle" cx="${z}" cy="${a0}" r="${i.circleRadius}" fill="none" stroke="${H}" stroke-width="${i.circleStroke}"/>`;
    }
    for (let { target: t, color: H } of ui(
      a.arrows,
      /^[a-h][1-8][a-h][1-8]$/,
      A,
      "arrow",
    ))
      F += ug(t.slice(0, 2), t.slice(2, 4), p, H);
    let Q = k ? 0 : i.offset - 2,
      Z = i.viewBox - 2 * Q,
      c = `<svg xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Chess position, ${b0(u)} at bottom" viewBox="${Q} ${Q} ${Z} ${Z}" width="${Z}" height="${Z}"><rect width="${i.viewBox}" height="${i.viewBox}" fill="${i.paper}"/><rect x="${i.offset - 1}" y="${i.offset - 1}" width="${8 * i.square + 2}" height="${8 * i.square + 2}" fill="none" stroke="${i.border}" stroke-width="2"/><metadata>Chess piece artwork: Cburnett (Wikimedia Commons), via Lichess / TeX Live mpchess MetaPost conversion; vector conversion under GPL-2.0-or-later. https://commons.wikimedia.org/wiki/Category:SVG_chess_pieces/Standard ; source: https://ctan.org/tex-archive/graphics/metapost/contrib/macros/mpchess ; https://www.gnu.org/licenses/old-licenses/gpl-2.0.html</metadata>${M}${B}${T}${F}${W}<g class="board-coordinates" fill="#2a3540" font-family="Arial,Helvetica,sans-serif" font-size="${i.coordinateFontSize}" font-weight="600">${K}</g></svg>`,
      P = a.caption ? `<figcaption>${b0(a.caption)}</figcaption>` : "";
    return `<figure class="diagram" style="width:${m}px" data-index="${s}" data-numbered="${C}">${c}${P}<div class="diagram-toolbar"><button type="button" class="export-svg" aria-label="Save this chess diagram as SVG">Save SVG</button></div></figure>`;
  }
  var ye = parent.binder.NAG_META,
    pg = parent.binder.NAG_PATHS;
  function vn(a) {
    let s = ye[a];
    if (!s || a === 0) return "";
    let i = b0(s.label);
    if (!s.symbol)
      return (
        '<span class="nag nag-description" title="' + i + '">(' + i + ")</span>"
      );
    let f = pg[s.symbol],
      u = f
        ? '<svg class="nag-glyph' +
          (f[0].includes("42")
            ? " nag-extra-wide"
            : f[0].includes("33")
              ? " nag-wide"
              : "") +
          '" xmlns="http://www.w3.org/2000/svg" viewBox="' +
          f[0] +
          '" aria-hidden="true"><path d="' +
          f[1] +
          '" fill="none" stroke="currentColor" stroke-width="' +
          te.notation.nagStroke +
          '" stroke-linecap="round" stroke-linejoin="round"/></svg>'
        : b0(s.symbol);
    return (
      '<span class="nag nag-symbol' +
      (a >= 7 ? " nag-evaluation" : "") +
      '" title="' +
      i +
      '" aria-label="' +
      i +
      '">' +
      u +
      (s.side
        ? '<span class="nag-side" aria-hidden="true">' + s.side + "</span>"
        : "") +
      "</span>"
    );
  }
  var hg = parent.binder.NAG_MENU_SYMBOLS;
  function gg(a) {
    let s = Array.from(a.matchAll(ko), (i) => [i.index, i.index + i[0].length]);
    return Array.from(a.matchAll(/(?<![$\\])(\\)?\$(\d+)(?![\w]|[.,]\d)/g))
      .filter(
        (i) => !s.some(([f, u]) => i.index < u && i.index + i[0].length > f),
      )
      .map((i) => ({
        start: i.index,
        end: i.index + i[0].length,
        raw: i[0],
        code: Number(i[2]),
        escaped: !!i[1],
      }));
  }
  function dg(a, s, i, f) {
    return {
      trim: f <= 6,
      before: f >= 7 && s > 0 && !/[\s(\[]/.test(a[s - 1]),
      after: f >= 7 && i < a.length && !/[\s)\]}$,.;!?]/.test(a[i]),
    };
  }
  function go(a) {
    let s = ye[a],
      i = hg[s.symbol] || s.symbol;
    return i ? i + " | " + s.label : s.label;
  }
  function mg(a) {
    return b0(a).replace(
      /(^|[\s(\[])(\d+\.(?:\.\.)?)(?=\s|[^.\d]|$)/g,
      '$1<span class="chess-move-number">$2</span>',
    );
  }
  function mo(a, s = [], i = null) {
    let f = a
        .replace(
          /\r\n?/g,
          `
`,
        )
        .replace(/\n$/, "").split(`
`),
      u = [],
      p = !1,
      m = () => (p ? "comment" : u.length ? "variation" : "mainline"),
      k = f
        .map((C) => {
          let A = new Map(gg(C).map((c) => [c.start, c])),
            x = "",
            O = "",
            M = "",
            T = m(),
            K = 0,
            B = (c = !1) => {
              let P = c ? M.replace(/[ \t]+$/, "") : M;
              ((O += T === "comment" ? b0(P) : mg(P)), (M = ""));
            },
            W = () => {
              (B(),
                O && (x += '<span class="move-' + T + '">' + O + "</span>"),
                (O = ""));
            },
            F = (c) => {
              T !== c && (W(), (T = c));
            },
            Q = () => {
              let c = A.get(K);
              if (!c) return !1;
              if (c.escaped) M += c.raw.slice(1);
              else if (Object.hasOwn(ye, c.code)) {
                let P = dg(C, c.start, c.end, c.code);
                (B(P.trim),
                  P.before && (O += " "),
                  (O += vn(c.code)),
                  P.after && (O += " "));
              } else M += c.raw;
              return ((K = c.end), !0);
            },
            Z = !1;
          for (; K < C.length;) {
            let c = C[K];
            if (i?.notes && c === "\\" && C.slice(K + 1, K + 3) === "^[") {
              let t = readEndnote(C, K + 1);
              if (t) {
                ((M += C.slice(K + 1, t.end)), (K = t.end));
                continue;
              }
            }
            let P = i?.notes && readEndnote(C, K);
            if (P) {
              (B(), (O += noteReference(P.content, i)), (K = P.end));
              continue;
            }
            if (p || Z) {
              if ((F("comment"), p && c === "}")) {
                (K++, (p = !1), F(m()));
                continue;
              }
              if (c === "\\" && C[K + 1] === "$") {
                ((M += "$"), (K += 2));
                continue;
              }
              if ((c === "$" || c === "\\") && Q()) continue;
              ((M += c), K++);
              continue;
            }
            if (c === "{") {
              ((p = !0), F("comment"), K++);
              continue;
            }
            if (c === ";") {
              ((Z = !0), F("comment"), (M += c), K++);
              continue;
            }
            if (c === "(" || c === "[") {
              (u.push(c === "(" ? ")" : "]"), F("variation"), (M += c), K++);
              continue;
            }
            if (c === ")" || c === "]") {
              (F("variation"),
                (M += c),
                K++,
                u[u.length - 1] === c
                  ? u.pop()
                  : s.push("Unmatched variation delimiter: " + c),
                F(m()));
              continue;
            }
            (F(m()), !((c === "$" || c === "\\") && Q()) && ((M += c), K++));
          }
          return (
            W(),
            '<div class="chess-move-line' +
              (C.trim() ? "" : " chess-move-blank") +
              '">' +
              x +
              `</div>
`
          );
        })
        .join("");
    return (
      p && s.push("Unclosed brace comment in moves block."),
      u.length && s.push("Unclosed variation in moves block."),
      k
    );
  }
  function vg(a) {
    let s = Object.create(null),
      i = /\[\s*([A-Za-z][A-Za-z0-9_]*)\s+"((?:\\.|[^"\\\r\n])*)"\s*\]/g;
    for (let f of a.matchAll(i)) {
      let u = f[2].replace(/\\(["\\])/g, "$1").trim();
      s[f[1].toLowerCase()] = u;
    }
    return s;
  }
  function kg(a) {
    let s = String(a || "").trim();
    return /^(?:[?]+|-|\*|\?{4}\.\?{2}\.\?{2})$/.test(s) ? "" : s;
  }
  function $g(a) {
    let s = a.match(/^(\d{4})[.-](\d{2}|\?{2})[.-](\d{2}|\?{2})$/);
    if (!s) return a;
    let i = Number(s[1]),
      f = Number(s[2]),
      u = Number(s[3]),
      p = [
        "January",
        "February",
        "March",
        "April",
        "May",
        "June",
        "July",
        "August",
        "September",
        "October",
        "November",
        "December",
      ];
    if (s[2] === "??" && s[3] === "??") return s[1];
    if (f < 1 || f > 12 || !Number.isFinite(f)) return a;
    if (s[3] === "??") return p[f - 1] + " " + s[1];
    let m = new Date(Date.UTC(i, f, 0)).getUTCDate();
    return u < 1 || u > m ? a : p[f - 1] + " " + u + ", " + s[1];
  }
  function bg(a) {
    let s = a.match(/^(\d+)(?:\+(\d+))?$/);
    if (!s) return a;
    let i = Number(s[1]),
      f = Number(s[2] || 0);
    return !Number.isSafeInteger(i) || !Number.isSafeInteger(f)
      ? a
      : i % 60 === 0
        ? i / 60 + "+" + f
        : i + " sec + " + f + " sec";
  }
  function Cg(a) {
    return a === "1-0"
      ? "1\u20130"
      : a === "0-1"
        ? "0\u20131"
        : a === "1/2-1/2"
          ? "\xBD\u2013\xBD"
          : a;
  }
  function vo(a) {
    let s = vg(a),
      i = (P) => kg(s[P.toLowerCase()]),
      f = (P) => {
        let t = i(P),
          H = i(P + "Title"),
          z = i(P + "Elo");
        return !t && !H && !z
          ? ""
          : ([H, t].filter(Boolean).join(" ") || P) + (z ? " (" + z + ")" : "");
      },
      u = f("White"),
      p = f("Black"),
      m = u && p ? u + " \u2013 " + p : u || p,
      k = [i("Opening"), i("Variation")]
        .filter((P, t, H) => P && H.indexOf(P) === t)
        .join(": "),
      C = i("ECO"),
      A = k ? k + (C ? " (" + C + ")" : "") : C,
      x = i("Event"),
      O = i("Site"),
      M = i("Date"),
      T = i("Round"),
      K = [x, O, M ? $g(M) : "", T ? "Round " + T : ""]
        .filter((P, t, H) => P && H.indexOf(P) === t)
        .join(" \xB7 "),
      B = i("TimeControl"),
      W = i("Annotator"),
      F = i("Termination"),
      Q = i("Result"),
      Z = [],
      c = (P, t) => {
        t && Z.push('<div class="' + P + '">' + b0(t) + "</div>");
      };
    return (
      c("game-players", m),
      c("game-opening", A),
      c("game-meta", K),
      c(
        "game-meta",
        [B ? "Time control: " + bg(B) : "", W ? "Annotated by " + W : ""]
          .filter(Boolean)
          .join(" \xB7 "),
      ),
      c("game-result", Q ? Cg(Q) : ""),
      c("game-meta", F),
      Z.length
        ? '<header class="game-header" aria-label="Game header">' +
          Z.join("") +
          `</header>
`
        : '<div class="diagram-error">Game header: no supported tag values found. Use PGN tag pairs such as [White "Player One"].</div>'
    );
  }
  var yg = { K: "King", Q: "Queen", R: "Rook", B: "Bishop", N: "Knight" },
    wg =
      /(?<![\p{L}\p{N}_/@\\])(?:[KQRBN][a-h]?[1-8]?x?[a-h][1-8]|[a-h](?:x[a-h])?[18]=[QRBN])(?![\p{L}\p{N}_/@\\])/gu,
    ko =
      /(?:\b(?:[a-z][a-z\d+.-]*:\/\/|www\.)[^\s<>"']+|\b(?:[a-z\d-]+\.)+[a-z]{2,}(?![a-z\d-])(?:\/[^\s<>"']*)?|(?<![\w/])(?:[prnbqkPRNBQK1-8]+\/){7}[prnbqkPRNBQK1-8]+(?:\s+[wb]\s+[-KQkq]+\s+(?:-|[a-h][36])\s+\d+\s+\d+)?)/gi;
  function _g(a) {
    let s = Array.from(a.matchAll(ko), (u) => [u.index, u.index + u[0].length]),
      i = [],
      f = 0;
    for (let u of a.matchAll(wg)) {
      let p = u.index,
        m = p + u[0].length;
      if (s.some(([A, x]) => p < x && m > A)) continue;
      let k = u[0].includes("=") ? u[0].indexOf("=") + 1 : 0,
        C = p + k;
      (C > f && i.push(a.slice(f, C)), i.push({ piece: a[C] }), (f = C + 1));
    }
    return (f < a.length && i.push(a.slice(f)), i);
  }
  function Eg(a) {
    return !a || a.closest(".move-variation,.move-comment")
      ? !1
      : !!a.closest(".move-mainline,strong,b,h1,h2,h3,h4,h5,h6,th");
  }
  function Ag(a) {
    if (!a) return !1;
    let s = a.closest(".move-comment,.move-variation,.move-mainline,em,i");
    return !!(s && s.matches(".move-comment,em,i"));
  }
  var pi = new Map();
  function Mg(a) {
    if (pi.has(a)) return pi.get(a);
    let s = a.replace(
      /stroke-width:\s*(\d*\.?\d+)(?=\s*;)/g,
      (i, f) =>
        "stroke-width: " +
        Number((Number(f) * te.notation.boldStrokeScale).toFixed(6)),
    );
    return (pi.set(a, s), s);
  }
  var hi = new Map();
  function Sg(a, s = !1, i = !1) {
    let f = a + ":" + s + ":" + i;
    if (hi.has(f)) return hi.get(f).cloneNode(!0);
    let u = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    (u.setAttribute(
      "class",
      "fan-piece" + (s ? " fan-bold" : "") + (i ? " fan-italic" : ""),
    ),
      u.setAttribute(
        "viewBox",
        "0 0 " + te.diagram.pieceViewBox + " " + te.diagram.pieceViewBox,
      ),
      u.setAttribute("role", "img"),
      u.setAttribute("aria-label", yg[a]),
      u.setAttribute("data-piece", a),
      u.setAttribute("focusable", "false"));
    let p = s ? Mg(At[a]) : At[a];
    return (
      (u.innerHTML = i
        ? '<g transform="translate(16.875 16.875) skewX(' +
          -te.notation.italicAngle +
          ') translate(-16.875 -16.875)">' +
          p +
          "</g>"
        : p),
      hi.set(f, u),
      u.cloneNode(!0)
    );
  }
  function Lg(a, s = "") {
    let i = document.createTreeWalker(a, NodeFilter.SHOW_TEXT),
      f = [],
      u,
      p =
        "code,pre,svg,script,style,textarea,.diagram-error,.diagram-toolbar" +
        s;
    for (; (u = i.nextNode());) {
      let m = u.parentElement;
      if (m && m.closest(p)) continue;
      let k = m?.closest("a");
      (k && k.textContent.trim() === k.getAttribute("href")) ||
        (u.nodeValue.trim() && f.push(u));
    }
    return f;
  }
  function gi(a) {
    let s = Lg(a, ",.game-players,.game-meta,.game-result,.nag,.literal-nag");
    for (let i of s) {
      let f = _g(i.nodeValue);
      if (!f.some((k) => typeof k != "string")) continue;
      let u = document.createDocumentFragment(),
        p = Eg(i.parentElement),
        m = Ag(i.parentElement);
      for (let k of f)
        u.append(
          typeof k == "string" ? document.createTextNode(k) : Sg(k.piece, p, m),
        );
      i.replaceWith(u);
    }
  }
  function St(a, s = a.marker || {}) {
    let i = {
      fen: a.fen,
      caption: s.caption ?? Ct(a.fen),
      orientation: s.orientation || "white",
      size: String(s.size || 350),
      coordinates: String(s.coordinates !== !1),
    };
    for (let f of ["arrows", "highlight", "circles"]) s[f] && (i[f] = s[f]);
    return i;
  }
  function Lt(a, s) {
    if (!s || typeof s != "object") throw Error("Invalid diagram marker.");
    let i = St(a, s);
    for (let f of Object.values(i))
      if (typeof f != "string" || /[\r\n]/.test(f))
        throw Error("Diagram fields must be single-line text.");
    return (
      mn(i, 0),
      {
        caption: i.caption,
        orientation: i.orientation,
        size: Number(i.size),
        coordinates: i.coordinates === "true",
        arrows: i.arrows || "",
        highlight: i.highlight || "",
        circles: i.circles || "",
      }
    );
  }
  function di(a, s) {
    let i = 0,
      f = new Set();
    for (let u of a || []) {
      if (!u || typeof u.path != "string" || f.has(u.path))
        throw Error("Invalid or duplicate diagram marker.");
      f.add(u.path);
      let p = ln(u.path, s);
      if (!p || p.fen !== u.fen) {
        i++;
        continue;
      }
      p.marker = Lt(p, u.marker);
    }
    return i;
  }
  function re(a, s) {
    let i = Math.max(
        3,
        ...Array.from(s.matchAll(/`+/g), (u) => u[0].length + 1),
      ),
      f = "`".repeat(i);
    return (
      f +
      a +
      `
` +
      s +
      `
` +
      f
    );
  }
  function mi(a, s = a.marker) {
    let i = St(a, s || {});
    return Object.entries(i).map(([f, u]) => f + ": " + u).join(`
`);
  }
  function vi(a, s, i) {
    let f = [];
    i.includeHeader && f.push({ type: "game", text: q0(s) });
    let u = [];
    function p() {
      u.length &&
        (f.push({ type: "moves", text: u.join(" ").replace(/ \n /g, "\n") }),
        (u = []));
    }
    function m(x) {
      (p(), f.push({ type: "chess", text: mi(x), data: St(x) }));
    }
    (a.after && u.push(_t(a.after)), a.marker && m(a));
    let k = a.children[0],
      C = null;
    for (; k;) {
      // Keep each full move together. Only split between complete mainline moves.
      if (C && k.parent.fen.split(" ")[1] === "w") u.push("\n");
      u.push(fi(k, C));
      for (let x of k.parent.children.slice(1)) u.push("(" + un(x, !1) + ")");
      (k.marker ? (m(k), (C = null)) : (C = k), (k = k.children[0]));
    }
    (u.push(s.Result || "*"), p());
    let A = [];
    if (
      (De(a, (x) => {
        x.marker && !fn(x) && A.push(x);
      }),
      A.length)
    ) {
      f.push({ type: "heading", text: "Variation diagrams" });
      for (let x of A) {
        let O = St(x);
        ((O.caption = Ie(x) + " (variation) \u2014 " + O.caption),
          f.push({
            type: "chess",
            data: O,
            text: Object.entries(O).map(([M, T]) => M + ": " + T).join(`
`),
          }));
      }
    }
    return f;
  }
  function $o(a, s, i) {
    return (
      `---
figurine: ` +
      i.figurine +
      `
columns: ` +
      (i.twoColumns ? 2 : 1) +
      `
---

` +
      vi(a, s, i).map((f) =>
        f.type === "heading" ? "## " + f.text : re(f.type, f.text),
      ).join(`

`) +
      `
`
    );
  }
  function xg({
    root: a,
    tags: s,
    selected: i,
    orientation: f,
    options: u,
    filename: p,
  }) {
    return {
      format: "ChessBinderPGN",
      version: 1,
      pgn: Et(a, s),
      markers: oi(a),
      selected: on(i),
      orientation: f,
      options: { ...u },
      filename: p,
    };
  }
  function ki(a, s = !1) {
    let i = s ? pn : Et;
    return (
      a.map((f) => i(f.root, f.tags).trimEnd()).join(`

`) +
      `
`
    );
  }
  function bo({ games: a, activeGame: s, options: i, filename: f }) {
    return a.length === 1
      ? xg({ ...a[0], options: i, filename: f })
      : {
          format: "ChessBinderPGN",
          version: 2,
          pgn: ki(a),
          games: a.map((u) => ({
            markers: oi(u.root),
            selected: on(u.selected),
            orientation: u.orientation,
          })),
          activeGame: s,
          options: { ...i },
          filename: f,
        };
  }
  function Co(a) {
    let { pgn: s, ...i } = a;
    return (
      (i.format = "ChessPGNMarkdown"),
      `# ChessPGNMarkdown

` +
        re("pgn", s.trimEnd()) +
        `

` +
        re("chesspgn", JSON.stringify(i, null, 2)) +
        `
`
    );
  }
  function yo(a) {
    let s = a.replace(/^\uFEFF/, "").replace(
        /\r\n?/g,
        `
`,
      ).split(`
`),
      i = Object.create(null);
    for (let u = 0; u < s.length; u++) {
      let p = s[u].match(/^(`{3,})(pgn|chesspgn)\s*$/);
      if (!p) continue;
      if (Object.hasOwn(i, p[2]))
        throw Error("Duplicate " + p[2] + " block in ChessPGNMarkdown.");
      let m = [],
        k = !1;
      for (; ++u < s.length;) {
        if (s[u].trim() === p[1]) {
          k = !0;
          break;
        }
        m.push(s[u]);
      }
      if (!k) throw Error("Unclosed " + p[2] + " block.");
      i[p[2]] = m.join(`
`);
    }
    if (!Object.hasOwn(i, "pgn") || !Object.hasOwn(i, "chesspgn"))
      throw Error(
        "Expected a ChessPGNMarkdown project with pgn and chesspgn blocks, not a publishing .md document.",
      );
    let f = JSON.parse(i.chesspgn);
    if (!f || f.format !== "ChessPGNMarkdown" || ![1, 2].includes(f.version))
      throw Error("Unsupported ChessPGNMarkdown project version.");
    return { ...f, format: "ChessBinderPGN", pgn: i.pgn };
  }
  function Ng(a) {
    if (
      !a ||
      a.format !== "ChessBinderPGN" ||
      a.version !== 1 ||
      typeof a.pgn != "string" ||
      !Array.isArray(a.markers)
    )
      throw Error("Invalid Chess Binder project format.");
    let s = wt(a.pgn),
      i = di(a.markers, s.root);
    if (i) throw Error(i + " project diagram marker(s) cannot be matched.");
    return s;
  }
  function xt(a, s = {}) {
    return {
      ...a,
      selected: ln(s.selected, a.root) || a.root,
      orientation: s.orientation === "black" ? "black" : "white",
    };
  }
  function wo(a) {
    if (a?.version === 1) return { games: [xt(Ng(a), a)], activeGame: 0 };
    if (
      !a ||
      a.format !== "ChessBinderPGN" ||
      a.version !== 2 ||
      typeof a.pgn != "string" ||
      !Array.isArray(a.games) ||
      !a.games.length ||
      !Number.isInteger(a.activeGame) ||
      a.activeGame < 0 ||
      a.activeGame >= a.games.length
    )
      throw Error("Invalid ChessAnnotator collection format.");
    let s = Ge(a.pgn, 2e7);
    if (s.length !== a.games.length)
      throw Error("Collection PGN and game metadata counts do not match.");
    return {
      games: s.map((f, u) => {
        try {
          let p = a.games[u];
          if (!p || !Array.isArray(p.markers))
            throw Error("Invalid game metadata.");
          let m = di(p.markers, f.root);
          if (m) throw Error(m + " diagram marker(s) cannot be matched.");
          return xt(f, p);
        } catch (p) {
          throw Error("Game " + (u + 1) + ": " + p.message);
        }
      }),
      activeGame: a.activeGame,
    };
  }
  var qe = "chessBinderPGNProjectV0",
    $i = qe + ".recovery.",
    kn = class {
      constructor({
        getStorage: s = () => localStorage,
        onChange: i = () => {},
      } = {}) {
        ((this.getStorage = s),
          (this.onChange = i),
          (this.expected = null),
          (this.mode = "initial"),
          (this.dirty = !1),
          (this.reason = ""),
          (this.recoveryRaw = null),
          (this.backupKey = null),
          (this.blocked = !1),
          (this.accessUnknown = !1),
          (this.savedAt = null));
      }
      state() {
        return {
          mode: this.mode,
          dirty: this.dirty,
          reason: this.reason,
          hasRecovery: this.recoveryRaw !== null,
          backupKey: this.backupKey,
          blocked: this.blocked,
          accessUnknown: this.accessUnknown,
          savedAt: this.savedAt,
        };
      }
      notify(s, i = "") {
        ((this.mode = s), (this.reason = i), this.onChange(this.state()));
      }
      backup(s) {
        if (s === null) return null;
        try {
          let i = this.getStorage();
          for (let m = 0; m < i.length; m++) {
            let k = i.key(m);
            if (k?.startsWith($i) && i.getItem(k) === s) return k;
          }
          let f = new Date().toISOString().replace(/[^0-9]/g, ""),
            u = $i + f,
            p = 0;
          for (; i.getItem(u) !== null;) u = $i + f + "." + ++p;
          return (i.setItem(u, s), u);
        } catch {
          return null;
        }
      }
      protect(s, i) {
        ((this.expected = s),
          (this.blocked = !0),
          (this.accessUnknown = !1),
          (this.recoveryRaw = s),
          (this.backupKey = this.backup(s)),
          (this.dirty = !0),
          this.notify("recovery", i));
      }
      boot(s) {
        let i;
        try {
          i = this.getStorage().getItem(qe);
        } catch {
          return (
            (this.blocked = !0),
            (this.accessUnknown = !0),
            (this.dirty = !0),
            this.notify(
              "failed",
              "Browser storage could not be read. Use Save ChessPGNMarkdown to keep your work. Retry when storage is available.",
            ),
            "unavailable"
          );
        }
        if (((this.expected = i), i === null))
          return (this.notify("unsaved"), "empty");
        try {
          return (
            s(JSON.parse(i)),
            (this.savedAt = Date.now()),
            this.notify("saved"),
            "restored"
          );
        } catch (f) {
          return (
            this.protect(
              i,
              "The saved project could not be restored: " + (f.message || f),
            ),
            "recovery"
          );
        }
      }
      markDirty() {
        ((this.dirty = !0),
          !this.blocked && this.mode !== "failed" && this.notify("unsaved"));
      }
      save(s) {
        if (this.blocked) return !1;
        try {
          let i = this.getStorage(),
            f = i.getItem(qe);
          return f !== this.expected
            ? (this.protect(
                f,
                "Another window or process changed the saved project. Autosave is paused to avoid overwriting it.",
              ),
              !1)
            : (f !== s && i.setItem(qe, s),
              (this.expected = s),
              (this.dirty = !1),
              (this.savedAt = Date.now()),
              this.notify("saved"),
              !0);
        } catch (i) {
          return (
            (this.dirty = !0),
            this.notify(
              "failed",
              "Autosave failed: " +
                (i.message || i) +
                ". Save a ChessPGNMarkdown project manually.",
            ),
            !1
          );
        }
      }
      retry(s) {
        if (!this.accessUnknown) return this.save(s);
        try {
          let i = this.getStorage().getItem(qe);
          return i !== null
            ? (this.protect(
                i,
                "Browser storage is available again. An existing saved project was found; choose whether to replace it.",
              ),
              !1)
            : ((this.expected = null),
              (this.blocked = !1),
              (this.accessUnknown = !1),
              this.save(s));
        } catch (i) {
          return (
            this.notify(
              "failed",
              "Browser storage is still unavailable: " + (i.message || i),
            ),
            !1
          );
        }
      }
      resume(s, { allowUnbacked: i = !1 } = {}) {
        if (!this.blocked || this.accessUnknown) return !1;
        try {
          let f = this.getStorage().getItem(qe);
          return f !== this.expected
            ? (this.protect(
                f,
                "The saved project changed again. Review the latest recovery data before resuming autosave.",
              ),
              !1)
            : (this.backupKey &&
                this.getStorage().getItem(this.backupKey) !== f &&
                (this.backupKey = null),
              (this.backupKey = this.backupKey || this.backup(f)),
              f !== null && !this.backupKey && !i
                ? (this.notify(
                    "recovery",
                    "The separate backup is unavailable. Download recovery data and confirm before replacing the original.",
                  ),
                  !1)
                : ((this.blocked = !1),
                  this.save(s)
                    ? ((this.recoveryRaw = null),
                      (this.backupKey = null),
                      this.notify("saved"),
                      !0)
                    : (this.blocked ||
                        ((this.blocked = !0),
                        this.notify(
                          "recovery",
                          "Autosave could not resume. The previous saved project remains protected.",
                        )),
                      !1)));
        } catch (f) {
          return (
            this.notify(
              "recovery",
              "Autosave could not resume: " + (f.message || f),
            ),
            !1
          );
        }
      }
    };
  function Ze(a) {
    return (
      (a || "game")
        .replace(/[^\p{L}\p{N}._ -]+/gu, "_")
        .replace(/(?:\.chesspgn\.md|\.(pgn|cbpgn|md|txt|json))$/i, "")
        .slice(0, 100) || "game"
    );
  }
  function $n(a, s, i = "text/plain") {
    let f = new Blob([a], { type: i + ";charset=utf-8" }),
      u = URL.createObjectURL(f),
      p = document.createElement("a");
    ((p.href = u),
      (p.download = s),
      p.click(),
      setTimeout(() => URL.revokeObjectURL(u), 3e3));
  }
  async function _o(a) {
    try {
      await navigator.clipboard.writeText(a);
    } catch {
      let s = document.createElement("textarea");
      ((s.value = a),
        (s.style.position = "fixed"),
        (s.style.opacity = 0),
        document.body.append(s),
        s.select());
      let i = !1;
      try {
        i = document.execCommand("copy");
      } finally {
        s.remove();
      }
      if (!i)
        throw Error(
          "Clipboard unavailable. Use Source or Raw PGN and copy the text manually.",
        );
    }
  }
  var bi = null;
  function Eo(a, s = window, i = document) {
    if (bi) {
      s.print();
      return;
    }
    let f = i.title,
      u = () => {
        ((i.title = f), s.removeEventListener("afterprint", u), (bi = null));
      };
    ((bi = { restore: u }),
      (i.title = a),
      s.addEventListener("afterprint", u, { once: !0 }));
    try {
      s.print();
    } catch (p) {
      throw (u(), p);
    }
  }
  var S = (a) => document.getElementById(a),
    i0 = [],
    m0 = 0,
    ie = "current",
    u0,
    I,
    w0,
    Me = "white",
    P0 = null,
    ae = "example",
    _e = [],
    Ee = [],
    U0 = "preview",
    Tt = "after",
    Mo = "",
    Nt = null,
    g0 = { ...an };
  function O0(a, s = !1) {
    ((S("status").textContent = a), S("status").classList.toggle("error", s));
  }
  function Pt(a) {
    O0(a.message || String(a), !0);
  }
  function So(a = I) {
    return new be(a.fen);
  }
  function Ci() {
    return Et(u0, w0);
  }
  function yi() {
    return pn(u0, w0);
  }
  function Tg() {
    return ci(u0, w0);
  }
  function Pg() {
    return vi(u0, w0, g0);
  }
  function wi() {
    return $o(u0, w0, g0);
  }
  function Bt() {
    i0[m0] &&
      Object.assign(i0[m0], {
        root: u0,
        tags: w0,
        selected: I,
        orientation: Me,
        note: Mo,
      });
  }
  function He(a = !1) {
    return (Bt(), ki(i0, a));
  }
  function Lo() {
    return (Bt(), bo({ games: i0, activeGame: m0, options: g0, filename: ae }));
  }
  function Og() {
    return Co(Lo());
  }
  function Ae() {
    return JSON.stringify(Lo());
  }
  var Rg = 180,
    Bg = 550,
    jg = 2e3,
    Ve = null,
    Cn = null,
    yn = null,
    wn = !1,
    oe = !1,
    _n = !1,
    _0 = new kn({ onChange: Fg });
  function Fg(a) {
    let s = S("autosave-status"),
      i = {
        initial: "Starting\u2026",
        saved: "Autosaved",
        unsaved: "Unsaved changes",
        failed: "Autosave failed",
        recovery: "Recovery required",
      };
    ((s.textContent = i[a.mode] || "Unsaved changes"),
      (s.dataset.state = a.mode),
      (s.title =
        a.reason ||
        (a.savedAt
          ? "Saved in browser at " + new Date(a.savedAt).toLocaleTimeString()
          : "Browser autosave")),
      (S("retry-autosave").hidden = a.mode !== "failed"));
    let f = a.mode === "recovery" || a.mode === "failed";
    ((S("recovery-panel").hidden = !f),
      S("recovery-panel").classList.toggle(
        "storage-error",
        a.mode === "failed",
      ),
      (S("recovery-message").textContent =
        a.reason +
        (a.mode === "recovery"
          ? " The existing autosave has not been overwritten. " +
            (a.backupKey
              ? "A separate browser recovery backup was made."
              : "No separate browser backup could be made; download the original recovery data before replacing it.")
          : "")),
      (S("download-recovery").hidden = !a.hasRecovery),
      (S("resume-autosave").hidden = !a.blocked || a.accessUnknown));
  }
  function fe() {
    (_0.markDirty(),
      (oe = !0),
      clearTimeout(Cn),
      (Cn = setTimeout(() => Se(), Bg)),
      yn || (yn = setTimeout(() => Se(), jg)));
  }
  function Mi() {
    (clearTimeout(Cn), clearTimeout(yn), (Cn = yn = null));
  }
  function Se(a = !1) {
    if ((Mi(), !u0 || (!oe && !a))) return !_0.dirty;
    if (((oe = !1), _0.blocked)) return !1;
    try {
      return _0.save(Ae());
    } catch (s) {
      return (
        (_0.dirty = !0),
        _0.notify(
          "failed",
          "Could not serialize the autosave: " +
            (s.message || s) +
            ". Save the project manually if possible.",
        ),
        !1
      );
    }
  }
  function Kg() {
    ((wn = !0), clearTimeout(Ve), (Ve = setTimeout(Si, Rg)));
  }
  function Si() {
    (clearTimeout(Ve), (Ve = null), wn && ((wn = !1), Po(), Bo()));
  }
  function le() {
    (Si(), Se());
  }
  function Ig() {
    if (_0.recoveryRaw === null) {
      O0("No recovery data is currently available.", !0);
      return;
    }
    ($n(
      _0.recoveryRaw,
      "chesspgn-recovery-" + new Date().toISOString().slice(0, 10) + ".json",
      "application/json",
    ),
      O0(
        "Recovery data download started. Keep this file before replacing the saved project.",
      ));
  }
  function Dg() {
    try {
      let a = localStorage,
        s = [];
      for (let f = 0; f < a.length; f++) {
        let u = a.key(f);
        u?.startsWith("chessBinderPGNProjectV0.recovery.") && s.push(u);
      }
      s.sort();
      let i = s.at(-1);
      if (!i) {
        O0("No browser recovery backup was found.");
        return;
      }
      ($n(a.getItem(i), "chesspgn-recovery-backup.json", "application/json"),
        O0("Recovery backup download started."));
    } catch (a) {
      Pt(a);
    }
  }
  function Ug() {
    let a = _0.state(),
      s = a.backupKey
        ? "A separate recovery backup exists. Replace the previous autosave with the current game and resume autosave?"
        : a.hasRecovery
          ? "No separate browser backup is available. Have you downloaded the recovery data? Confirm only if it is safe to replace the original autosave with the current game."
          : "Replace the previous browser autosave with the current game and resume autosave?";
    confirm(s) &&
      (Mi(),
      (oe = !1),
      _0.resume(Ae(), { allowUnbacked: !a.backupKey }),
      _0.mode === "saved" && O0("Autosave resumed."));
  }
  function jt(a) {
    ((m0 = a),
      ({ root: u0, tags: w0, selected: I, orientation: Me, note: Mo } = i0[a]),
      (P0 = null),
      (Nt = null));
  }
  function Ot(a) {
    let s = wo(a);
    ((i0 = s.games),
      jt(s.activeGame),
      i0.length === 1 && (ie = "current"),
      (g0 = { ...an }));
    for (let i of Object.keys(g0))
      typeof a.options?.[i] == "boolean" && (g0[i] = a.options[i]);
    ((ae = typeof a.filename == "string" ? a.filename : "game"), Ai());
  }
  function En(a, s) {
    a.push(s);
    let i = a.reduce((f, u) => f + u.length, 0);
    for (; a.length > 1 && (a.length > 60 || i > 16e6);) i -= a.shift().length;
  }
  function Gg() {
    (En(_e, Ae()), (Ee = []));
  }
  function L0() {
    Gg();
  }
  function y0(a) {
    ((wn = !1), clearTimeout(Ve), (Ve = null), ze(), fe(), O0(a));
  }
  function xo(a, s) {
    ((i0 = a.map((i) => xt(i))), (ie = "current"), (ae = s || "game"), jt(0));
  }
  function Rt(a, s) {
    xo(Ge(a), s);
  }
  function An(a) {
    if (i0.length + a > 1e3)
      throw Error("Collections are limited to " + 1e3 + " games.");
  }
  function _i(a) {
    (An(a.length), Bt());
    let s = i0.length;
    (i0.push(...a.map((i) => xt(i))), jt(s));
  }
  function Ei(a) {
    !Number.isInteger(a) ||
      a < 0 ||
      a >= i0.length ||
      a === m0 ||
      (le(),
      Bt(),
      jt(a),
      ze(),
      (S("output-text").scrollTop = S("preview-scroll").scrollTop = 0),
      fe(),
      O0("Game " + (m0 + 1) + " of " + i0.length + "."));
  }
  function we(a) {
    (Si(), (I = a), (P0 = null), Oo(), fe());
  }
  function qg(a) {
    let s = So(),
      i = s.get(a);
    if (P0 === a) {
      ((P0 = null), Mn());
      return;
    }
    if (P0) {
      let f = s.moves({ square: P0, verbose: !0 }).filter((u) => u.to === a);
      if (f.length) {
        let u =
          f.length > 1
            ? prompt("Promote to Q, R, B or N:", "Q")?.toLowerCase()
            : f[0].promotion;
        if (f.length > 1 && !["q", "r", "b", "n"].includes(u)) {
          O0("Promotion cancelled.");
          return;
        }
        let p = s.move({ from: P0, to: a, ...(u ? { promotion: u } : {}) }),
          m = I.children.find(
            (C) =>
              C.move.from === p.from &&
              C.move.to === p.to &&
              C.move.promotion === (p.promotion || null),
          );
        if (m) {
          we(m);
          return;
        }
        L0();
        let k = bt(s.fen(), I, {
          san: p.san,
          from: p.from,
          to: p.to,
          promotion: p.promotion || null,
        });
        (I.children.push(k), (I = k), (P0 = null), y0("Added " + Ie(k) + "."));
        return;
      }
    }
    ((P0 = i && i.color === s.turn() ? a : null), Mn());
  }
  function Mn() {
    let a = So(),
      s = P0
        ? new Set(a.moves({ square: P0, verbose: !0 }).map((u) => u.to))
        : new Set(),
      i = Me === "black",
      f = "";
    for (let u = 0; u < 8; u++)
      for (let p = 0; p < 8; p++) {
        let m = Mt[i ? 7 - p : p] + (i ? u + 1 : 8 - u),
          k = a.get(m),
          C = k ? (k.color === "w" ? k.type.toUpperCase() : k.type) : "",
          A = ["square", (u + p) % 2 ? "dark" : "light"];
        (I.move && (I.move.from === m || I.move.to === m) && A.push("last"),
          m === P0 && A.push("selected"),
          s.has(m) && A.push("target"),
          (f +=
            '<button type="button" class="' +
            A.join(" ") +
            '" data-square="' +
            m +
            '" aria-label="' +
            m +
            (k
              ? " " + (k.color === "w" ? "White" : "Black") + " " + k.type
              : "") +
            '">' +
            (C
              ? '<svg viewBox="0 0 33.75 33.75" aria-hidden="true">' +
                At[C] +
                "</svg>"
              : "") +
            (g0.coordinates && p === 0
              ? '<span class="coord rank">' + m[1] + "</span>"
              : "") +
            (g0.coordinates && u === 7
              ? '<span class="coord file">' + m[0] + "</span>"
              : "") +
            "</button>"));
      }
    ((S("board").innerHTML = f),
      (S("position").textContent =
        Ct(I.fen) +
        (a.isCheckmate()
          ? " \xB7 Checkmate"
          : a.isCheck()
            ? " \xB7 Check"
            : a.isStalemate()
              ? " \xB7 Stalemate"
              : "")));
  }
  function Zg(a) {
    return ye[a] ? vn(a) : b0("$" + a);
  }
  function No(a) {
    return (
      '<button type="button" class="marker" data-marker-node="' +
      a.id +
      '" title="' +
      b0("Edit diagram (FEN) \u2014 " + a.marker.caption) +
      '" aria-label="' +
      b0("Edit diagram for " + Ie(a)) +
      '">\u25A3 FEN</button>'
    );
  }
  function To(a, s = !0) {
    let i = "";
    for (; a;) {
      if (
        ((i += '<span class="num">' + Ke(a) + "</span> "),
        a.before && (i += '<span class="comment">' + b0(a.before) + " </span>"),
        (i +=
          '<button class="move' +
          (a === I ? " selected" : "") +
          '" data-node="' +
          a.id +
          '">' +
          b0(a.move.san) +
          a.nags.map(Zg).join("") +
          "</button>"),
        a.marker && (i += No(a)),
        a.after && (i += ' <span class="comment">' + b0(a.after) + "</span>"),
        (i += " "),
        s)
      )
        for (let f of a.parent.children.slice(1))
          i += '<div class="variant">' + To(f, !1) + "</div>";
      ((a = a.children[0]), (s = !0));
    }
    return i;
  }
  function Po() {
    let a = S("tree"),
      s = a.scrollTop;
    ((a.innerHTML =
      '<button class="move' +
      (u0 === I ? " selected" : "") +
      '" data-node="' +
      u0.id +
      '">Start</button>' +
      (u0.marker ? No(u0) : "") +
      (u0.after ? ' <span class="comment">' + b0(u0.after) + "</span>" : "") +
      "<div>" +
      (u0.children.length
        ? To(u0.children[0])
        : '<span class="comment">Play a move to begin.</span>') +
      "</div>"),
      g0.figurine && gi(a),
      (a.scrollTop = s));
    let i = a.querySelector(".move.selected");
    if (i) {
      let f = i.getBoundingClientRect(),
        u = a.getBoundingClientRect();
      (f.top < u.top || f.bottom > u.bottom) &&
        (a.scrollTop += f.top - u.top - 12);
    }
  }
  function Li(a) {
    let s = !!I.parent;
    ((Tt = a === "before" && s ? "before" : "after"),
      (S("before-comment-tab").disabled = !s));
    for (let i of ["before", "after"]) {
      let f = Tt === i,
        u = S(i + "-comment-tab");
      (u.setAttribute("aria-selected", String(f)),
        (u.tabIndex = f ? 0 : -1),
        (S(i + "-comment-panel").hidden = !f));
    }
  }
  function Oo() {
    (Mn(),
      Po(),
      (S("selected-label").textContent = Ie(I)),
      (S("before").value = I.before),
      (S("before").disabled = !I.parent),
      (S("after").value = I.after),
      Li(Tt),
      (S("promote").disabled = !I.parent || fn(I)),
      (S("delete-line").disabled = !I.parent),
      (S("diagram-button").hidden = !!I.marker),
      (S("remove-diagram").hidden = !I.marker),
      (S("current-nags").textContent = I.nags.map((a) => "$" + a).join(" ")));
    for (let a of document.querySelectorAll("[data-nag]"))
      (a.classList.toggle("active", I.nags.includes(+a.dataset.nag)),
        (a.disabled = !I.parent));
    ((document.querySelector('[data-action="add-nag"]').disabled = !I.parent),
      (document.querySelector('[data-action="clear-nags"]').disabled =
        !I.nags.length));
  }
  function Ro() {
    if (_n) return;
    let a = Pg(),
      s = 0;
    ((S("preview").innerHTML = a
      .map((i) =>
        i.type === "game"
          ? vo(i.text)
          : i.type === "moves"
            ? mo(i.text)
            : i.type === "heading"
              ? "<h3>" + b0(i.text) + "</h3>"
              : mn(i.data, ++s),
      )
      .join("")),
      g0.figurine && gi(S("preview")),
      (_n = !0));
  }
  function Bo() {
    ((_n = !1), xi());
  }
  function jo() {
    (le(),
      Ro(),
      (S("print-document").innerHTML = S("preview").innerHTML),
      S("print-document").classList.toggle("two-columns", g0.twoColumns));
  }
  function xi() {
    let a = U0 === "preview",
      s = S("output-text");
    ((S("preview-scroll").hidden = !a), (s.hidden = a));
    for (let p of ["preview", "source", "annotated", "raw"]) {
      let m = S(p + "-tab"),
        k = p === U0;
      (m.classList.toggle("active", k),
        m.setAttribute("aria-selected", String(k)),
        (m.tabIndex = k ? 0 : -1));
    }
    if ((s.setAttribute("aria-labelledby", U0 + "-tab"), a)) Ro();
    else {
      let p =
        U0 === "source"
          ? wi()
          : U0 === "annotated"
            ? ie === "all" && i0.length > 1
              ? He()
              : Ci()
            : ie === "all" && i0.length > 1
              ? He(!0)
              : yi();
      s.textContent !== p && (s.textContent = p);
    }
    let i = 0;
    De(u0, (p) => {
      p.marker && i++;
    });
    let f = U0 === "annotated" || U0 === "raw";
    ((S("pgn-scope-bar").hidden = i0.length < 2 || !f),
      (S("pgn-scope").value = ie));
    let u =
      i0.length > 1
        ? (f && ie === "all"
            ? "All " + i0.length + " games"
            : "Game " + (m0 + 1) + " of " + i0.length) + " \xB7 "
        : "";
    S("output-info").textContent =
      u +
      (U0 === "raw"
        ? "Mainline only \xB7 no comments, NAGs or variations"
        : U0 === "annotated"
          ? "Comments, NAGs and variations \xB7 no diagram markers"
          : i +
            " diagram" +
            (i === 1 ? "" : "s") +
            " \xB7 " +
            (a ? "ChessMarkdown preview" : "ChessMarkdown source"));
  }
  function Wg() {
    (jo(), O0("In the print dialog, select Save as PDF."), Eo(Uo(!1)));
  }
  function Fo(a) {
    return (a.tags.White || "White") + " \u2014 " + (a.tags.Black || "Black");
  }
  function Hg() {
    Bt();
    let a = i0.length > 1;
    ((S("collection-bar").hidden = !a),
      (S("game-count").textContent = "Game " + (m0 + 1) + " of " + i0.length));
    let s = S("game-select");
    (s.replaceChildren(
      ...i0.map((i, f) => {
        let u = document.createElement("option");
        return (
          (u.value = String(f)),
          (u.textContent =
            f + 1 + ". " + Fo(i) + " \xB7 " + (i.tags.Result || "*")),
          u
        );
      }),
    ),
      (s.value = String(m0)),
      (S("previous-game").disabled = m0 === 0),
      (S("next-game").disabled = m0 === i0.length - 1));
    for (let i of document.querySelectorAll('[data-action="remove-game"]'))
      i.disabled = !a;
    for (let i of document.querySelectorAll("[data-multi-only]")) i.hidden = !a;
    for (let i of document.querySelectorAll("[data-current-label]"))
      i.textContent =
        i.dataset.currentLabel +
        (a ? " \u2014 current game" : "") +
        (i.dataset.ellipsis ? "\u2026" : "");
    for (let i of document.querySelectorAll("[data-project-label]"))
      i.textContent =
        i.dataset.projectLabel +
        (a ? " \u2014 all games" : "") +
        (i.dataset.ellipsis ? "\u2026" : "");
  }
  function ze() {
    Hg();
    let a = w0.White || "White",
      s = w0.Black || "Black";
    ((S("players").textContent = a + " \u2014 " + s),
      (S("game-meta").textContent =
        [w0.Opening, w0.ECO, w0.Result].filter(Boolean).join(" \xB7 ") ||
        "Standard chess"),
      (S("docname").textContent = ae),
      Oo(),
      Bo(),
      (document.querySelector('[data-action="undo"]').disabled = !_e.length),
      (document.querySelector('[data-action="redo"]').disabled = !Ee.length));
  }
  function Ko() {
    let a = g0.spellcheckComments;
    ((S("spellcheck-comments").checked = a),
      (S("before").spellcheck = a),
      (S("after").spellcheck = a));
  }
  function Ai() {
    (Ko(),
      (S("figurine").checked = g0.figurine),
      (S("coordinates").checked = g0.coordinates),
      (S("two-columns").checked = g0.twoColumns),
      (S("include-header").checked = g0.includeHeader));
  }
  function Io(a) {
    if (!I.parent) throw Error("Select a move first.");
    (L0(),
      I.nags.includes(a)
        ? (I.nags = I.nags.filter((s) => s !== a))
        : (a >= 1 && a <= 6 && (I.nags = I.nags.filter((s) => s < 1 || s > 6)),
          a >= 10 &&
            a <= 21 &&
            (I.nags = I.nags.filter((s) => s < 10 || s > 21)),
          I.nags.push(a)),
      y0("Annotation updated."));
  }
  function Vg() {
    for (let [a, s] of [
      ["quality", parent.binder.quick[0]],
      ["evaluation", parent.binder.quick[1]],
    ])
      S(a).innerHTML = s
        .map(
          (i) =>
            '<button data-nag="' +
            i +
            '" title="' +
            b0(ye[i].label) +
            '">' +
            vn(i) +
            "</button>",
        )
        .join("");
    parent.binder.fill(S("annotations"));
  }
  function Do() {
    Nt = I;
    let a = I.marker || {
      caption: Ct(I.fen),
      orientation: Me,
      size: 350,
      coordinates: g0.coordinates,
    };
    ((S("diagram-fen").value = I.fen),
      (S("diagram-caption").value = a.caption),
      (S("diagram-orientation").value = a.orientation),
      (S("diagram-size").value = a.size),
      (S("diagram-coords").checked = a.coordinates !== !1),
      (S("diagram-arrows").value = a.arrows || ""),
      (S("diagram-highlights").value = a.highlight || ""),
      (S("diagram-circles").value = a.circles || ""),
      S("diagram-dialog").showModal());
  }
  function Uo(a = !1) {
    return (
      Ze(ae) + (i0.length > 1 ? (a ? "-all-games" : "-game-" + (m0 + 1)) : "")
    );
  }
  function We(a, s, i = "text/plain", f = "current") {
    let u = (f === "project" ? Ze(ae) : Uo(f === "all")) + s;
    ($n(a, u, i), O0("Download started: " + u + "."));
  }
  async function ne(a, s) {
    (await _o(a), O0(s + " copied."));
  }
  function bn() {
    return confirm(
      "Replace " +
        (i0.length > 1
          ? "the current collection of " + i0.length + " games"
          : "the current game") +
        "? Save a project first to retain annotations and diagram markers.",
    );
  }
  function Sn(a) {
    switch ((le(), a)) {
      case "retry-autosave": {
        (Mi(), (oe = !1), _0.retry(Ae()));
        break;
      }
      case "download-recovery":
        Ig();
        break;
      case "download-last-recovery":
        Dg();
        break;
      case "resume-autosave":
        Ug();
        break;
      case "new":
        if (!bn()) return;
        (L0(),
          Rt(
            q0(Ce) +
              `

*`,
            "untitled",
          ),
          y0("New game."));
        break;
      case "add-game":
        (An(1),
          L0(),
          _i([
            wt(
              q0(Ce) +
                `

*`,
            ),
          ]),
          y0("Added game " + (m0 + 1) + "."));
        break;
      case "remove-game":
        if (
          i0.length <= 1 ||
          !confirm(
            "Remove game " +
              (m0 + 1) +
              " (" +
              Fo(i0[m0]) +
              ") and its annotations? Undo can restore it.",
          )
        )
          return;
        (L0(),
          i0.splice(m0, 1),
          jt(Math.min(m0, i0.length - 1)),
          i0.length === 1 && (ie = "current"),
          y0("Game removed. " + i0.length + " remaining."));
        break;
      case "previous-game":
        Ei(m0 - 1);
        break;
      case "next-game":
        Ei(m0 + 1);
        break;
      case "append-pgn":
        S("append-file").click();
        break;
      case "demo":
        if (!bn()) return;
        (L0(), Rt(si, "example"));
        let s = u0.children[0].children[0].children[0];
        ((s.marker = Lt(s, {
          caption: "Black to move",
          orientation: "white",
          size: 300,
          coordinates: !0,
        })),
          we(s),
          y0("Example loaded."));
        break;
      case "open":
        S("file").click();
        break;
      case "paste-pgn":
        ((S("paste-text").value = ""),
          (S("append-paste").checked = !1),
          S("paste-dialog").showModal(),
          S("paste-text").focus());
        break;
      case "import-paste": {
        let f = S("paste-text").value;
        if (!f.trim()) throw Error("Paste a PGN game first.");
        let u = Ge(f),
          p = S("append-paste").checked;
        if ((p && An(u.length), !p && !bn())) return;
        (L0(),
          p ? _i(u) : xo(u, "imported-game"),
          S("paste-dialog").close(),
          y0(
            u.length === 1 && !p
              ? "PGN imported."
              : (p ? "Appended " : "Imported ") + u.length + " game(s).",
          ));
        break;
      }
      case "first":
        we(u0);
        break;
      case "prev":
        I.parent && we(I.parent);
        break;
      case "next":
        I.children.length && we(I.children[0]);
        break;
      case "last":
        we(oo(I));
        break;
      case "flip":
        ((Me = Me === "white" ? "black" : "white"), (P0 = null), Mn(), fe());
        break;
      case "headers":
        ((S("headers-text").value = q0(w0)), S("headers-dialog").showModal());
        break;
      case "apply-headers": {
        let f = li(S("headers-text").value);
        if (f.movetext.trim())
          throw Error("Header editor accepts tag pairs only.");
        if (
          (f.tags.FEN || "") !== (w0.FEN || "") ||
          (f.tags.SetUp || "") !== (w0.SetUp || "")
        )
          throw Error("Import a new PGN to change the starting position.");
        if (f.tags.Result && !$t.includes(f.tags.Result))
          throw Error("Invalid result.");
        if (
          f.tags.Variant &&
          !/^(standard|chess|normal)$/i.test(f.tags.Variant)
        )
          throw Error("Only standard chess is supported.");
        (L0(),
          (w0 = Object.assign(Object.create(null), Ce, f.tags)),
          S("headers-dialog").close(),
          y0("Game headers updated."));
        break;
      }
      case "undo": {
        if (!_e.length) return;
        let f = Ae();
        (Ot(JSON.parse(_e.at(-1))), _e.pop(), En(Ee, f), y0("Undo."));
        break;
      }
      case "redo": {
        if (!Ee.length) return;
        let f = Ae();
        (Ot(JSON.parse(Ee.at(-1))), Ee.pop(), En(_e, f), y0("Redo."));
        break;
      }
      case "promote": {
        if (!I.parent) return;
        L0();
        let f = I;
        for (; f.parent;) {
          let u = f.parent.children,
            p = u.indexOf(f);
          (p > 0 && (u.splice(p, 1), u.unshift(f)), (f = f.parent));
        }
        y0("Line promoted to mainline.");
        break;
      }
      case "delete-line":
        if (
          !I.parent ||
          !confirm(
            "Delete this move and all its continuation(s), comments and diagram markers?",
          )
        )
          return;
        L0();
        let i = I.parent;
        ((i.children = i.children.filter((f) => f !== I)),
          (I = i),
          (P0 = null),
          y0("Line deleted."));
        break;
      case "add-nag": {
        const menu = S("annotations"),
          r = document
            .querySelector('[data-action="add-nag"]')
            .getBoundingClientRect();
        menu.showPopover();
        menu.style.left =
          Math.max(0, Math.min(innerWidth - menu.offsetWidth, r.left)) + "px";
        menu.style.top =
          Math.max(0, Math.min(innerHeight - menu.offsetHeight, r.bottom)) +
          "px";
        break;
      }
      case "clear-nags":
        I.nags.length && (L0(), (I.nags = []), y0("Annotations cleared."));
        break;
      case "diagram":
        Do();
        break;
      case "apply-diagram": {
        if (!Nt) throw Error("No position selected.");
        let f = Lt(Nt, {
          caption: S("diagram-caption").value,
          orientation: S("diagram-orientation").value,
          size: Number(S("diagram-size").value),
          coordinates: S("diagram-coords").checked,
          arrows: S("diagram-arrows").value,
          highlight: S("diagram-highlights").value,
          circles: S("diagram-circles").value,
        });
        (L0(),
          (Nt.marker = f),
          S("diagram-dialog").close(),
          y0("Diagram marker saved."));
        break;
      }
      case "remove-diagram":
        I.marker && (L0(), (I.marker = null), y0("Diagram marker removed."));
        break;
      case "save-pgn":
        We(Ci(), ".pgn", "application/x-chess-pgn");
        break;
      case "save-raw-pgn":
        We(yi(), "-raw.pgn", "application/x-chess-pgn");
        break;
      case "save-all-pgn":
        We(He(), ".pgn", "application/x-chess-pgn", "all");
        break;
      case "save-all-raw-pgn":
        We(He(!0), "-raw.pgn", "application/x-chess-pgn", "all");
        break;
      case "save-md":
        We(wi(), ".md", "text/markdown");
        break;
      case "save-project":
        We(Og(), ".chesspgn.md", "text/markdown", "project");
        break;
      case "save-pdf":
        Wg();
        break;
      case "copy-pgn":
        return ne(Ci(), "Annotated PGN");
      case "copy-raw-pgn":
        return ne(yi(), "Raw PGN");
      case "copy-all-pgn":
        return ne(He(), "All annotated games");
      case "copy-all-raw-pgn":
        return ne(He(!0), "All raw games");
      case "copy-game":
        return ne(re("game", q0(w0)), "Game header");
      case "copy-moves":
        return ne(re("moves", Tg()), "Moves block");
      case "send-game":
        return parent.appendStudy(wi());
      case "send-position":
        return parent.appendStudy(re("chess", mi(I)));
      case "copy-position":
        return ne(re("chess", mi(I)), "Chess diagram");
      case "copy-md":
        return ne(wi(), "ChessMarkdown");
      case "preview":
      case "source":
      case "annotated":
      case "raw":
        ((U0 = a),
          xi(),
          (S("output-text").scrollTop = 0),
          (S("preview-scroll").scrollTop = 0));
        break;
      case "help":
        S("help-dialog").showModal();
        break;
      case "licenses":
        S("licenses-dialog").showModal();
        break;
      case "close-dialog":
        document.querySelector("dialog[open]")?.close();
        break;
    }
  }
  function se(a) {
    try {
      let s = a();
      s && typeof s.catch == "function" && s.catch(Pt);
    } catch (s) {
      (Pt(s), document.querySelector("dialog[open]") && alert(s.message));
    }
  }
  document.addEventListener("click", (a) => {
    let s = a.target.closest("button");
    if (!s) return;
    let i = s.dataset.action;
    if (i) {
      (s.closest("details")?.removeAttribute("open"), se(() => Sn(i)));
      return;
    }
    if (
      (s.dataset.square &&
        se(() => {
          (le(), qg(s.dataset.square));
        }),
      s.dataset.nag &&
        se(() => {
          (le(), Io(+s.dataset.nag));
        }),
      s.dataset.markerNode || s.dataset.node)
    ) {
      let f = null,
        u = Number(s.dataset.markerNode || s.dataset.node);
      (De(u0, (p) => {
        p.id === u && (f = p);
      }),
        f && (we(f), s.dataset.markerNode && f.marker && se(Do)));
    }
  });
  document.addEventListener("click", (a) => {
    for (let s of document.querySelectorAll(
      ".topbar details[open],.output-menu[open]",
    ))
      s.contains(a.target) || (s.open = !1);
  });
  document.querySelectorAll(".topbar details,.output-menu").forEach((a) =>
    a.addEventListener("toggle", () => {
      a.open &&
        document
          .querySelectorAll(".topbar details,.output-menu")
          .forEach((s) => {
            s !== a && (s.open = !1);
          });
    }),
  );
  for (let a of ["before", "after"])
    S(a + "-comment-tab").addEventListener("click", () => Li(a));
  document.querySelector(".comment-tabs").addEventListener("keydown", (a) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(a.key)) return;
    (a.preventDefault(), a.stopPropagation());
    let s =
      a.key === "Home"
        ? "before"
        : a.key === "End" || Tt === "before"
          ? "after"
          : "before";
    (Li(s), S(Tt + "-comment-tab").focus());
  });
  for (let a of ["before", "after"]) {
    let s = null;
    S(a).addEventListener("focus", () => {
      s = null;
    });
    let i = () =>
      se(() => {
        let f = S(a).value;
        f !== I[a] &&
          (s !== I && (L0(), (s = I)),
          (I[a] = f),
          (_n = !1),
          Kg(),
          fe(),
          (document.querySelector('[data-action="undo"]').disabled = !1),
          (document.querySelector('[data-action="redo"]').disabled = !0),
          O0("Comment updated."));
      });
    (S(a).addEventListener("input", i), S(a).addEventListener("change", i));
  }
  for (let [a, s] of [
    ["figurine", "figurine"],
    ["coordinates", "coordinates"],
    ["two-columns", "twoColumns"],
    ["include-header", "includeHeader"],
  ])
    S(a).addEventListener("change", () => {
      (le(), (g0[s] = S(a).checked), ze(), fe());
    });
  S("spellcheck-comments").addEventListener("change", () => {
    ((g0.spellcheckComments = S("spellcheck-comments").checked), Ko(), fe());
  });
  S("file").addEventListener("change", async () => {
    let a = S("file").files[0];
    if (((S("file").value = ""), !!a))
      try {
        let s = /\.(?:chesspgn\.md|cbpgn|json)$/i.test(a.name);
        if (a.size > (s ? 2e7 : 5e6))
          throw Error("File exceeds " + (s ? "20" : "5") + " MB.");
        let i = await a.text();
        if ((le(), !bn())) return;
        let f = Ae();
        (a.name.toLowerCase().endsWith(".md") ||
        /^\s*# ChessPGNMarkdown\s*$/m.test(i)
          ? (Ot(yo(i)), (ae = Ze(a.name)))
          : a.name.toLowerCase().endsWith(".cbpgn") ||
              /^\s*\{\s*"format"\s*:/.test(i)
            ? (Ot(JSON.parse(i)), (ae = Ze(a.name)))
            : Rt(i, Ze(a.name)),
          En(_e, f),
          (Ee = []),
          y0("Opened " + a.name + "."));
      } catch (s) {
        Pt(s);
      }
  });
  S("append-file").addEventListener("change", async () => {
    let a = S("append-file").files[0];
    if (((S("append-file").value = ""), !!a))
      try {
        if (a.size > 5e6) throw Error("PGN file exceeds 5 MB.");
        let s = Ge(await a.text());
        (An(s.length),
          le(),
          L0(),
          _i(s),
          y0("Appended " + s.length + " game(s)."));
      } catch (s) {
        Pt(s);
      }
  });
  S("game-select").addEventListener("change", () =>
    se(() => Ei(Number(S("game-select").value))),
  );
  S("pgn-scope").addEventListener("change", () => {
    ((ie = S("pgn-scope").value === "all" ? "all" : "current"),
      xi(),
      (S("output-text").scrollTop = 0));
  });
  document.querySelector(".output-tabs").addEventListener("keydown", (a) => {
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(a.key)) return;
    let s = ["preview", "source", "annotated", "raw"],
      i = s.indexOf(U0);
    ((i =
      a.key === "Home"
        ? 0
        : a.key === "End"
          ? 3
          : (i + (a.key === "ArrowLeft" ? 3 : 1)) % 4),
      a.preventDefault(),
      a.stopPropagation(),
      Sn(s[i]),
      S(s[i] + "-tab").focus());
  });
  document.addEventListener("keydown", (a) => {
    if (document.querySelector("dialog[open]")) return;
    if ((a.ctrlKey || a.metaKey) && a.key.toLowerCase() === "s") {
      (a.preventDefault(), se(() => Sn("save-project")));
      return;
    }
    if (
      /INPUT|TEXTAREA|SELECT/.test(a.target.tagName) ||
      a.target.isContentEditable ||
      a.target.closest?.(".right")
    )
      return;
    let s = {
      ArrowLeft: "prev",
      ArrowRight: "next",
      Home: "first",
      End: "last",
    }[a.key];
    ((a.ctrlKey || a.metaKey) &&
      a.key.toLowerCase() === "z" &&
      (s = a.shiftKey ? "redo" : "undo"),
      s && (a.preventDefault(), se(() => Sn(s))));
  });
  window.addEventListener("beforeprint", jo);
  window.addEventListener("pagehide", () => {
    (_0.dirty || oe) && Se(!0);
  });
  document.addEventListener("visibilitychange", () => {
    document.visibilityState === "hidden" && (_0.dirty || oe) && Se(!0);
  });
  window.addEventListener("beforeunload", (a) => {
    (_0.dirty || oe) && !Se(!0) && (a.preventDefault(), (a.returnValue = ""));
  });
  Vg();
  var Ao = _0.boot((a) => {
    (Ot(a), ze());
  });
  if (Ao !== "restored")
    if (((g0 = { ...an }), (Me = "white"), Ao === "empty")) {
      Rt(si, "example");
      let a = u0.children[0].children[0].children[0];
      ((a.marker = Lt(a, {
        caption: "Black to move",
        orientation: "white",
        size: 300,
        coordinates: !0,
      })),
        (I = a),
        Ai(),
        ze(),
        fe(),
        Se());
    } else
      (Rt(
        q0(Ce) +
          `

*`,
        "recovery-draft",
      ),
        Ai(),
        ze(),
        (_0.dirty = !1),
        O0(
          "Temporary game loaded. Your previous browser data is protected.",
          !0,
        ));
})();
