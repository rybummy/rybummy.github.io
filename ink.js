/* Hand-inked frames, speech bubbles, hatching and focus lines for rybummy.github.io.
   Draws pen strokes as SVG on load, on resize and on tab change. Each element's strokes are
   seeded from what it is (not its size), so the drawing is the same on every visit and tab.
   Includes perfect-freehand 1.2.3 by Steve Ruiz (MIT License, https://github.com/steveruizok/perfect-freehand):
   Copyright (c) 2021 Stephen Ruiz Ltd. Permission is hereby granted, free of charge, to any person obtaining a copy
   of this software and associated documentation files, to deal in the Software without restriction, provided the
   above copyright notice and this permission notice are included in all copies or substantial portions. */

(function () {
  var getStroke = (function () { const{PI:e}=Math,t=e+1e-4,n=.5,r=[1,1];function i(e,t,n,r=e=>e){return e*r(.5-t*(.5-n))}const{min:a}=Math;function o(e,t,n){let r=a(1,t/n);return a(1,e+(a(1,1-r)-e)*(r*.275))}function s(e){return[-e[0],-e[1]]}function c(e,t){return[e[0]+t[0],e[1]+t[1]]}function l(e,t,n){return e[0]=t[0]+n[0],e[1]=t[1]+n[1],e}function u(e,t){return[e[0]-t[0],e[1]-t[1]]}function d(e,t,n){return e[0]=t[0]-n[0],e[1]=t[1]-n[1],e}function f(e,t){return[e[0]*t,e[1]*t]}function p(e,t,n){return e[0]=t[0]*n,e[1]=t[1]*n,e}function m(e,t){return[e[0]/t,e[1]/t]}function h(e){return[e[1],-e[0]]}function g(e,t){let n=t[0];return e[0]=t[1],e[1]=-n,e}function ee(e,t){return e[0]*t[0]+e[1]*t[1]}function _(e,t){return e[0]===t[0]&&e[1]===t[1]}function v(e){return Math.hypot(e[0],e[1])}function y(e,t){let n=e[0]-t[0],r=e[1]-t[1];return n*n+r*r}function b(e){return m(e,v(e))}function x(e,t){return Math.hypot(e[1]-t[1],e[0]-t[0])}function S(e,t,n){let r=Math.sin(n),i=Math.cos(n),a=e[0]-t[0],o=e[1]-t[1],s=a*i-o*r,c=a*r+o*i;return[s+t[0],c+t[1]]}function C(e,t,n,r){let i=Math.sin(r),a=Math.cos(r),o=t[0]-n[0],s=t[1]-n[1],c=o*a-s*i,l=o*i+s*a;return e[0]=c+n[0],e[1]=l+n[1],e}function w(e,t,n){return c(e,f(u(t,e),n))}function te(e,t,n,r){let i=n[0]-t[0],a=n[1]-t[1];return e[0]=t[0]+i*r,e[1]=t[1]+a*r,e}function T(e,t,n){return c(e,f(t,n))}const E=[0,0],D=[0,0],O=[0,0];function k(e,n){let r=T(e,b(h(u(e,c(e,[1,1])))),-n),i=[],a=1/13;for(let n=a;n<=1;n+=a)i.push(S(r,e,t*2*n));return i}function A(e,n,r){let i=[],a=1/r;for(let r=a;r<=1;r+=a)i.push(S(n,e,t*r));return i}function j(e,t,n){let r=u(t,n),i=f(r,.5),a=f(r,.51);return[u(e,i),u(e,a),c(e,a),c(e,i)]}function M(e,n,r,i){let a=[],o=T(e,n,r),s=1/i;for(let n=s;n<1;n+=s)a.push(S(o,e,t*3*n));return a}function ne(e,t,n){return[c(e,f(t,n)),c(e,f(t,n*.99)),u(e,f(t,n*.99)),u(e,f(t,n))]}function N(e,t,n){return e===!1||e===void 0?0:e===!0?Math.max(t,n):e}function re(e,t,n){return e.slice(0,10).reduce((e,r)=>{let i=r.pressure;return t&&(i=o(e,r.distance,n)),(e+i)/2},e[0].pressure)}function P(e,n={}){let{size:r=16,smoothing:a=.5,thinning:f=.5,simulatePressure:m=!0,easing:_=e=>e,start:v={},end:b={},last:x=!1}=n,{cap:S=!0,easing:w=e=>e*(2-e)}=v,{cap:T=!0,easing:P=e=>--e*e*e+1}=b;if(e.length===0||r<=0)return[];let F=e[e.length-1].runningLength,I=N(v.taper,r,F),L=N(b.taper,r,F),R=(r*a)**2,z=[],B=[],V=re(e,m,r),H=i(r,f,e[e.length-1].pressure,_),U,W=e[0].vector,G=e[0].point,K=G,q=G,J=K,Y=!1;for(let n=0;n<e.length;n++){let{pressure:a}=e[n],{point:s,vector:h,distance:v,runningLength:b}=e[n],x=n===e.length-1;if(!x&&F-b<3)continue;f?(m&&(a=o(V,v,r)),H=i(r,f,a,_)):H=r/2,U===void 0&&(U=H);let S=b<I?w(b/I):1,T=F-b<L?P((F-b)/L):1;H=Math.max(.01,H*Math.min(S,T));let k=(x?e[n]:e[n+1]).vector,A=x?1:ee(h,k),j=ee(h,W)<0&&!Y,M=A!==null&&A<0;if(j||M){g(E,W),p(E,E,H);for(let e=0;e<=1;e+=.07692307692307693)d(D,s,E),C(D,D,s,t*e),q=[D[0],D[1]],z.push(q),l(O,s,E),C(O,O,s,t*-e),J=[O[0],O[1]],B.push(J);G=q,K=J,M&&(Y=!0);continue}if(Y=!1,x){g(E,h),p(E,E,H),z.push(u(s,E)),B.push(c(s,E));continue}te(E,k,h,A),g(E,E),p(E,E,H),d(D,s,E),q=[D[0],D[1]],(n<=1||y(G,q)>R)&&(z.push(q),G=q),l(O,s,E),J=[O[0],O[1]],(n<=1||y(K,J)>R)&&(B.push(J),K=J),V=a,W=h}let X=[e[0].point[0],e[0].point[1]],Z=e.length>1?[e[e.length-1].point[0],e[e.length-1].point[1]]:c(e[0].point,[1,1]),Q=[],$=[];if(e.length===1){if(!(I||L)||x)return k(X,U||H)}else{I||L&&e.length===1||(S?Q.push(...A(X,B[0],13)):Q.push(...j(X,z[0],B[0])));let t=h(s(e[e.length-1].vector));L||I&&e.length===1?$.push(Z):T?$.push(...M(Z,t,H,29)):$.push(...ne(Z,t,H))}return z.concat($,B.reverse(),Q)}const F=[0,0];function I(e){return e!=null&&e>=0}function L(e,t={}){let{streamline:i=.5,size:a=16,last:o=!1}=t;if(e.length===0)return[];let s=.15+(1-i)*.85,l=Array.isArray(e[0])?e:e.map(({x:e,y:t,pressure:r=n})=>[e,t,r]);if(l.length===2){let e=l[1];l=l.slice(0,-1);for(let t=1;t<5;t++)l.push(w(l[0],e,t/4))}l.length===1&&(l=[...l,[...c(l[0],r),...l[0].slice(2)]]);let u=[{point:[l[0][0],l[0][1]],pressure:I(l[0][2])?l[0][2]:.25,vector:[...r],distance:0,runningLength:0}],f=!1,p=0,m=u[0],h=l.length-1;for(let e=1;e<l.length;e++){let t=o&&e===h?[l[e][0],l[e][1]]:w(m.point,l[e],s);if(_(m.point,t))continue;let r=x(t,m.point);if(p+=r,e<h&&!f){if(p<a)continue;f=!0}d(F,m.point,t),m={point:t,pressure:I(l[e][2])?l[e][2]:n,vector:b(F),distance:r,runningLength:p},u.push(m)}return u[0].vector=u[1]?.vector||[0,0],u}function R(e,t={}){return P(L(e,t),t)}; return R; })();
  /* Hand-inked frames, bubbles and hatching, drawn as pen strokes.
   Strokes come from perfect-freehand (MIT, Steve Ruiz): each line is a
   pressure-varying outline, so it thickens and tapers like a dip pen. */
function inkPage(root, O, getStroke) {
  const NS = 'http://www.w3.org/2000/svg';
  const mk = (s) => { let a = s >>> 0; return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; };
  const toD = (pts) => pts.length ? 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L') + 'Z' : '';
  const W = O.w;

  function pen(pts, size, o) {
    o = o || {};
    return toD(getStroke(pts, { size: size, thinning: o.thin != null ? o.thin : O.thin, smoothing: .62, streamline: .3,
      simulatePressure: false, last: true, start: { taper: o.t0 || 0, cap: true }, end: { taper: o.t1 || 0, cap: true } }));
  }
  // A ruled/freehand line from A to B: bowed, wobbling, with pen pressure
  function line(A, B, size, r, o) {
    o = o || {};
    const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, nx = -dy / L, ny = dx / L;
    const n = Math.max(5, Math.ceil(L / 9)), wob = o.wob != null ? o.wob : O.wob, bow = (r() * 2 - 1) * (o.bow != null ? o.bow : O.bow);
    const f1 = 1 + r() * 2.5, f2 = 3 + r() * 5, p1 = r() * 6.3, p2 = r() * 6.3, pr = o.pr || [.35, .3];
    const pts = [];
    for (let i = 0; i <= n; i++) {
      const t = i / n;
      const off = bow * Math.sin(Math.PI * t) + wob * (.65 * Math.sin(6.283 * f1 * t + p1) + .35 * Math.sin(6.283 * f2 * t + p2));
      let p = .62 + .3 * Math.sin(Math.PI * t) + (r() - .5) * .12;
      if (t < .08) p = pr[0] + (p - pr[0]) * t / .08;
      if (t > .92) p = pr[1] + (p - pr[1]) * (1 - t) / .08;
      pts.push([A[0] + dx * t + nx * off, A[1] + dy * t + ny * off, p]);
    }
    return pts;
  }
  function addPath(g, d, cls, fill) {
    if (!d) return;
    const p = document.createElementNS(NS, 'path');
    p.setAttribute('d', d); p.style.fill = fill || 'currentColor';
    if (cls) p.setAttribute('class', cls);
    g.appendChild(p);
  }
  // Dry-brush breaks: split a point run into pieces
  function strokesOf(pts, size, r, o) {
    const out = [];
    if (!O.dry || pts.length < 8) { out.push(pen(pts, size, o)); return out; }
    let seg = [];
    pts.forEach((p, i) => {
      if (i > 2 && i < pts.length - 3 && r() < O.dry * .18 && seg.length > 3) { out.push(pen(seg, size, o)); seg = []; }
      else seg.push(p);
    });
    if (seg.length > 1) out.push(pen(seg, size, o));
    return out;
  }
  function frame(g, w, h, size, r) {
    // Four ink bands, each extended half a stroke past the corner (square caps), so corners
    // stay solid and full weight: no overshoot, no tapering, no thin joins.
    const hw = size / 2, p = hw + .4, c = [[p, p], [w - p, p], [w - p, h - p], [p, h - p]];
    const ph = r() * 6.3;
    for (let s = 0; s < 4; s++) {
      const A = c[s], B = c[(s + 1) % 4], dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, nx = -uy, ny = ux;
      const n = Math.max(2, Math.ceil(L / 16)), bow = (r() - .5) * 2 * O.bow, top = [], bot = [];
      for (let i = 0; i <= n; i++) {
        const t = i / n, ext = i === 0 ? -hw : i === n ? hw : 0;
        const off = bow * Math.sin(Math.PI * t) + O.wob * Math.sin(t * L / 41 + ph + s * 1.3) * Math.sin(Math.PI * t);
        const wd = hw * (1 + .14 * Math.sin(t * L / 63 + ph * 2 + s));
        const x = A[0] + dx * t + ux * ext + nx * off, y = A[1] + dy * t + uy * ext + ny * off;
        top.push([x + nx * wd, y + ny * wd]); bot.push([x - nx * wd, y - ny * wd]);
      }
      addPath(g, 'M' + top.concat(bot.reverse()).map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z');
    }
  }
  function bubble(g, w, h, size, r, tail) {
    const cx = w / 2, cy = h / 2, rx = w / 2 * (tail && tail.grow || 1), ry = h / 2 * (tail && tail.grow ? tail.grow + .02 : 1);
    if (tail && tail.bg) { const e = document.createElementNS(NS, 'ellipse'); e.setAttribute('cx', cx); e.setAttribute('cy', cy); e.setAttribute('rx', rx); e.setAttribute('ry', ry); e.style.fill = 'var(--white)'; tail.bg.appendChild(e); }
    const a0 = -Math.PI * .5 + (r() - .5) * .8, span = Math.PI * 2 + .22 + r() * .12;
    let gapA = null, gapB = null;
    if (tail && tail.tip) { const a = Math.atan2((tail.tip[1] - cy) / ry, (tail.tip[0] - cx) / rx); gapA = a - tail.width / 2; gapB = a + tail.width / 2; }
    else if (tail) { gapA = Math.PI * .5 + tail.at - .1; gapB = gapA + tail.width; }
    const runs = [[]], n = Math.ceil((rx + ry) * 0.6);
    const ph = r() * 6.3, f = 2 + Math.floor(r() * 2);
    for (let i = 0; i <= n; i++) {
      const t = i / n, a = a0 + span * t, an = ((a % 6.2832) + 6.2832) % 6.2832;
      const inGap = tail && (((an - gapA) % 6.2832 + 6.2832) % 6.2832) < (gapB - gapA);
      if (inGap) { if (runs[runs.length - 1].length) runs.push([]); continue; }
      const wob = 1 + (O.wob * .9 / Math.min(rx, ry)) * Math.sin(f * a + ph);
      runs[runs.length - 1].push([cx + Math.cos(a) * rx * wob, cy + Math.sin(a) * ry * wob, .55 + .35 * Math.sin(Math.PI * t)]);
    }
    runs.forEach((run) => { if (run.length > 2) addPath(g, pen(run, size, { t0: 6, t1: 10 })); });
    if (tail) {
      const P = (a) => [cx + Math.cos(a) * rx, cy + Math.sin(a) * ry];
      const p1 = P(gapA), p2 = P(gapB), tip = tail.tip || [cx + Math.cos(gapA + tail.width / 2) * rx + tail.dx, cy + Math.sin(gapA + tail.width / 2) * ry + tail.len];
      const bend = (A, B, k) => { const pts = []; for (let i = 0; i <= 8; i++) { const t = i / 8; pts.push([A[0] + (B[0] - A[0]) * t + k * Math.sin(Math.PI * t), A[1] + (B[1] - A[1]) * t, .8 - .6 * t]); } return pts; };
      // Both edges bow the same way (a gentle swoosh), so they never cross
      const mid = [(p1[0] + p2[0]) / 2, (p1[1] + p2[1]) / 2], cdx = tip[0] - mid[0], cdy = tip[1] - mid[1], cL = Math.hypot(cdx, cdy) || 1;
      const cnx = -cdy / cL, cny = cdx / cL, kb = tail.tip ? Math.min(14, cL * .06) : 2;
      const edge = (A) => { const pts = []; for (let i = 0; i <= 12; i++) { const t = i / 12, b = kb * Math.sin(Math.PI * t); pts.push([A[0] + (tip[0] - A[0]) * t + cnx * b, A[1] + (tip[1] - A[1]) * t + cny * b, .85 - .6 * t]); } return pts; };
      const e1 = edge(p1), e2 = edge(p2);
      addPath(g, 'M' + e1.concat(e2.slice().reverse()).map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z', '', 'var(--white)');
      addPath(g, pen(e1, size, { t1: 8 }));
      addPath(g, pen(e2, size, { t1: 8 }));
    }
  }
  // Parallel hatching: evenly spaced hand-drawn lines in one direction. Each line runs in from
  // an edge and stops where the shadow fades, so the tone grades smoothly (no random patches).
  function hatch(g, w, h, ang, gap, reach, r, o) {
    o = o || {};
    const ux = Math.cos(ang), uy = Math.sin(ang), nx = -uy, ny = ux, D = Math.hypot(w, h);
    const size = O.hw * (o.size || 1), base = r() * 1e6;
    for (let k = -Math.ceil(D / gap) * gap; k < D; k += gap) {
      const ox = nx * k, oy = ny * k; r = mk(base + Math.round(k / gap) * 7919);
      // walk along the line, find the stretch inside the box where reach() says to ink
      let first = null, last = null;
      for (let t = -2 * D; t <= 2 * D; t += 3) {
        const x = ox + ux * t, y = oy + uy * t;
        if (x < -2 || y < -2 || x > w + 2 || y > h + 2) continue;
        if (reach(x / w, y / h) > .5 + (o.jit != null ? o.jit : .12) * Math.sin(k * 1.7 + t * .01 + (r() - .5))) { if (first === null) first = t; last = t; }
      }
      if (first === null || last - first < 6) continue;
      const t0 = first - (o.from ? 4 : 0), t1 = last + (r() - .5) * 10, pts = [], bend = (r() - .5) * 1.4, n = 6;
      for (let i = 0; i <= n; i++) {
        const t = t0 + (t1 - t0) * i / n, q = i / n;
        pts.push([ox + ux * t + nx * bend * Math.sin(Math.PI * q), oy + uy * t + ny * bend * Math.sin(Math.PI * q), .9 - .55 * q]);
      }
      addPath(g, pen(pts, size * (.85 + r() * .3), { t0: 0, t1: Math.min(28, (t1 - t0) * .5), thin: .6 }), o.cls);
    }
  }
  function focus(g, w, h, r, cls) {
    const cx = w / 2, cy = h / 2 - 6, R = Math.hypot(w, h) / 2 + 4, n = Math.round((w + h) / 4.5);
    for (let i = 0; i < n; i++) {
      const a = (i / n) * 6.283 + (r() - .5) * .05, r1 = R * (.52 + r() * .28), pts = [];
      for (let k = 0; k <= 5; k++) { const t = k / 5, rr = R - (R - r1) * t; pts.push([cx + Math.cos(a) * rr * (w / (2 * R)) * 1.5, cy + Math.sin(a) * rr * (h / (2 * R)) * 1.5, .9 - .8 * t]); }
      addPath(g, pen(pts, O.hw * (1.2 + r() * 1.8), { t1: 30, thin: .8 }), cls);
    }
  }

  function svgIn(el, z, extra) {
    const s = document.createElementNS(NS, 'svg'), back = / back/.test(' ' + (extra || ''));
    s.setAttribute('class', 'pen ' + (extra || ''));
    s.setAttribute('aria-hidden', 'true');
    s.setAttribute('width', el.offsetWidth); s.setAttribute('height', el.offsetHeight);
    s.style.cssText = 'position:absolute;left:0;top:0;pointer-events:none;color:var(--ink);overflow:' + (back ? 'hidden' : 'visible') + ';z-index:' + z;
    if (back) el.insertBefore(s, el.firstChild); else el.appendChild(s);
    return s;
  }

  root.querySelectorAll('svg.pen').forEach((n) => n.remove());
  let idx = 0;
  const hash = (str) => { let x = 2166136261; for (let i = 0; i < str.length; i++) x = Math.imul(x ^ str.charCodeAt(i), 16777619); return x >>> 0; };
  const each = (sel, fn) => root.querySelectorAll(sel).forEach((el, i) => {
    const w = el.offsetWidth, h = el.offsetHeight; if (!w || !h) return;
    const sec = el.closest('section'), key = sel + '|' + (sec ? sec.id : '') + '|' + i + '|' + (el.className.baseVal != null ? '' : el.className);
    fn(el, w, h, mk(O.seed * 997 + hash(key)));
  });

  each('.intro, .card, .tile, .job, .project, .hobby, .links a, .btn, .preview', (el, w, h, r) => {
    const isTile = el.classList.contains('tile');
    if (el.matches('.intro')) {
      const back = svgIn(el, 0, 'back');
      hatch(back, w, h * .46, Math.PI * .5 + .32, 5.6, (x, y) => 1.25 - y * .75 - (1 - x) * .55, r);
    }
    if (el.matches('.card')) { const H = Math.min(h, 360), W2 = Math.min(w, 420); const b = svgIn(el, 0, 'back'); hatch(b, w, H, Math.PI * .75, 5.2, (x, y) => 1.05 - Math.hypot((1 - x) * w / W2, y * H / 360) * 1.25, r); }
    if (isTile) { const b = svgIn(el, 0, 'back act'); focus(b, w, h, r); }
    if (el.matches('.hobby:nth-child(1)')) hatch(svgIn(el, 0, 'back'), w, h, Math.PI * .5 + .45, 5, (x, y) => 1.3 - y * .9, r, { jit: .05 });
    if (el.matches('.hobby')) { const b = svgIn(el, 0, 'back hov'); focus(b, w, h, r); }
    if (el.matches('.project:not(.wip)')) hatch(svgIn(el, 0, 'back hov'), w, h, Math.PI * .75, 5, (x, y) => 1 - Math.hypot((1 - x) * w / 120, y * h / 80) * .9, r);
    const f = svgIn(el, 3, 'frame');
    const wpx = el.matches('.btn, .links a, .preview') ? W * .85 : isTile ? W * .95 : W;
    frame(f, w, h, wpx, r);
  });
  each('.chip, .when .date, .project .kicker, .tagline, .hobby span, .project.wip p', (el, w, h, r) => frame(svgIn(el, 3, 'frame'), w, h, W * .62, r));
  each('#about .lead', (el, w, h, r) => {
    const bg = svgIn(el, -1, 'bgf'), front = svgIn(el, 4, 'frame'), snap = root.querySelector('.snap'), me = el.getBoundingClientRect();
    let tail = { at: .55, width: .22, len: 34, dx: -22, grow: w < 500 ? 1.02 : 1.1, bg: bg };
    if (snap) {
      const p = snap.getBoundingClientRect();
      if (p.right < me.left) {            // side by side: the bubble's tail runs to Ryan's head in the photo
        const k = w / me.width;          // screen px to element px (the canvas may be zoomed)
        const head = [(p.left + p.width * .5 - me.left) * k, (p.top + p.height * .3 - me.top) * k];
        const tip = [head[0] + p.width * k * .2, head[1] + 12];
        tail = { tip: tip, width: .2, grow: 1.1, bg: bg };
      }
    }
    bubble(front, w, h, W * 1.05, r, tail);
  });
  each('.hello', (el, w, h, r) => {
    const g = svgIn(el, 3, 'frame');
    bubble(g, w, h, W * .8, r, null);
    const circ = (cx, cy, rr) => { const pts = []; for (let i = 0; i <= 22; i++) { const a = i / 20 * 6.2832; pts.push([cx + Math.cos(a) * rr, cy + Math.sin(a) * rr, .7]); } addPath(g, 'M' + pts.map((q) => q[0].toFixed(1) + ' ' + q[1].toFixed(1)).join('L') + 'Z', '', 'var(--white)'); addPath(g, pen(pts, W * .7, {})); };
    circ(w + 9, h * .2, 5); circ(w + 22, -6, 3.2);
  });
  // Optional marker swipe behind each heading line (O.hl), in var(--hl)
  if (O.hl) each('.panel h2', (el, w, h, r) => {
    const rg = document.createRange(); rg.selectNodeContents(el);
    const box = el.getBoundingClientRect(), k = w / box.width, rects = Array.from(rg.getClientRects()).filter((q) => q.width > 2);
    const g = svgIn(el, -1, 'hl'); g.style.color = 'var(--hl)';
    rects.forEach((q) => {
      const x0 = (q.left - box.left) * k - 6, x1 = (q.right - box.left) * k + 8, th = q.height * k;
      const y = (q.top - box.top) * k + th * (O.hl.y || .62), sz = th * (O.hl.size || .42);
      const pts = line([x0, y + (r() - .5) * 4], [x1, y + (r() - .5) * 6], 1, r, { wob: .8, bow: 2.5, pr: [.85, .05] });
      addPath(g, pen(pts, sz, { thin: .15, t0: 0, t1: 0 }));
    });
  });
  each('.panel h2', (el, w, h, r) => { const g = svgIn(el, 1, 'rule'); const pts = line([0, h - 3], [Math.min(w, el.parentNode.offsetWidth) - r() * 20, h - 3 + (r() - .5) * 2], 3, r, { wob: .6, bow: 1.4, pr: [.9, .1] }); strokesOf(pts, W * 1.45, r, { t0: 2, t1: 60 }).forEach((d) => addPath(g, d)); });
}

  var O = {"w": 2.3, "wob": 0.35, "bow": 0.5, "os": [-1, 6], "thin": 0.5, "hw": 0.75, "hd": 0.8, "double": 0, "dry": 0, "seed": 3};
  function draw() { inkPage(document.querySelector('.page'), O, getStroke); }
  var t; function later() { clearTimeout(t); t = setTimeout(draw, 60); }
  window.addEventListener('resize', later); window.addEventListener('hashchange', later); document.addEventListener('click', later);
  if (document.fonts) document.fonts.ready.then(draw); draw();
})();
