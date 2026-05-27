'use client';

import { useEffect, useRef } from 'react';
import styles from './SkyLoader.module.css';

interface SkyLoaderProps {
  loading: boolean;
}

const NS = 'http://www.w3.org/2000/svg';

const SKY_KEYFRAMES = [
  { h: 0,  t: '#010612', b: '#020a22' },
  { h: 4,  t: '#010612', b: '#030819' },
  { h: 5,  t: '#1e0830', b: '#4c1a0e' },
  { h: 6,  t: '#c04010', b: '#e07018' },
  { h: 7,  t: '#3878b0', b: '#d09040' },
  { h: 9,  t: '#1060b8', b: '#58b0d8' },
  { h: 12, t: '#0850b0', b: '#36a0d8' },
  { h: 15, t: '#1262be', b: '#58b5e5' },
  { h: 17, t: '#285e90', b: '#c07838' },
  { h: 18, t: '#c04010', b: '#e06018' },
  { h: 19, t: '#3c1042', b: '#701820' },
  { h: 20, t: '#080320', b: '#0e0520' },
  { h: 24, t: '#010612', b: '#020a22' },
];

function lerpColor(c1: string, c2: string, t: number): string {
  const parse = (s: string) => [
    parseInt(s.slice(1, 3), 16),
    parseInt(s.slice(3, 5), 16),
    parseInt(s.slice(5, 7), 16),
  ];
  const [r1, g1, b1] = parse(c1);
  const [r2, g2, b2] = parse(c2);
  const lerp = (a: number, b: number) => a + (b - a) * t;
  const hex = (x: number) => Math.round(Math.max(0, Math.min(255, x))).toString(16).padStart(2, '0');
  return '#' + hex(lerp(r1, r2)) + hex(lerp(g1, g2)) + hex(lerp(b1, b2));
}

function getSkyColors(hr: number) {
  for (let i = 0; i < SKY_KEYFRAMES.length - 1; i++) {
    const a = SKY_KEYFRAMES[i], b = SKY_KEYFRAMES[i + 1];
    if (hr >= a.h && hr <= b.h) {
      const t = (hr - a.h) / (b.h - a.h);
      return { top: lerpColor(a.t, b.t, t), bot: lerpColor(a.b, b.b, t) };
    }
  }
  return { top: SKY_KEYFRAMES[0].t, bot: SKY_KEYFRAMES[0].b };
}

function sunPos(hr: number, CX: number, CY: number, R: number) {
  if (hr < 6 || hr > 18) return null;
  const t = (hr - 6) / 12;
  const a = t * Math.PI;
  return { x: CX - R * Math.cos(a), y: CY - R * Math.sin(a), t };
}

function moonPos(hr: number, CX: number, CY: number, R: number) {
  const mh = hr >= 18 ? hr - 18 : hr <= 6 ? hr + 6 : null;
  if (mh === null) return null;
  const t = mh / 12;
  const a = t * Math.PI;
  return { x: CX - R * Math.cos(a), y: CY - R * Math.sin(a), t };
}

function starOpacity(hr: number) {
  if (hr <= 4) return 1;
  if (hr < 7) return 1 - (hr - 4) / 3;
  if (hr < 18) return 0;
  if (hr < 20) return (hr - 18) / 2;
  return 1;
}

function fmtTime(hr: number) {
  const h = Math.floor(hr % 24);
  const m = Math.floor((hr % 1) * 60);
  return String(h).padStart(2, '0') + ':' + String(m).padStart(2, '0');
}

export default function SkyLoader({ loading }: SkyLoaderProps) {
  const svgRef = useRef<SVGSVGElement>(null);
  const rafRef = useRef<number>(0);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const el = (id: string) => svg.getElementById(id);

    // generate stars
    const stG = el('stG');
    if (stG && stG.childElementCount === 0) {
      for (let i = 0; i < 100; i++) {
        const c = document.createElementNS(NS, 'circle');
        c.setAttribute('cx', (Math.random() * 672 + 4).toFixed(1));
        c.setAttribute('cy', (Math.random() * 242 + 6).toFixed(1));
        c.setAttribute('r',  (Math.random() * 1.25 + 0.25).toFixed(1));
        c.setAttribute('fill', 'white');
        stG.appendChild(c);
      }
    }

    const lampIds = ['l1G', 'l2G', 'l3G', 'l4G', 'l5G'];

    function update(hr: number) {
      const CX = 340, CY = 290, R = 260;
      const sky = getSkyColors(hr);
      (el('st') as SVGStopElement | null)?.setAttribute('stop-color', sky.top);
      (el('sb2') as SVGStopElement | null)?.setAttribute('stop-color', sky.bot);

      const so = Math.max(0, Math.min(1, starOpacity(hr)));
      const day = 1 - so;

      const setOp = (id: string, v: number) => {
        const e = el(id) as SVGElement | null;
        if (e) e.style.opacity = v.toFixed(2);
      };

      if (stG) (stG as SVGElement).style.opacity = so.toFixed(2);
      setOp('wl',   so * 0.9);
      setOp('fld',  so * 0.7);
      setOp('ssG',  so);
      setOp('cldG', Math.max(0, day * 1.15 - 0.08));
      setOp('bG',   day * 0.65);
      setOp('plG2', Math.min(1, so * 1.5));
      lampIds.forEach(id => setOp(id, so));

      // sun
      const sp = sunPos(hr, CX, CY, R);
      const sun  = el('sun')  as SVGCircleElement | null;
      const sgl  = el('sgl')  as SVGCircleElement | null;
      if (sp && sp.y < CY + 10 && sun && sgl) {
        const elev = Math.sin(sp.t * Math.PI);
        const col  = lerpColor('#ff8c1a', '#fff8b0', elev * 0.65);
        sun.setAttribute('cx', sp.x.toFixed(1));
        sun.setAttribute('cy', sp.y.toFixed(1));
        sgl.setAttribute('cx', sp.x.toFixed(1));
        sgl.setAttribute('cy', sp.y.toFixed(1));
        sun.setAttribute('fill', col);
        const op = sp.y < CY ? 1 : Math.max(0, 1 - (sp.y - CY) / 14);
        sun.setAttribute('opacity', op.toFixed(2));
        sgl.setAttribute('opacity', (op * 0.5).toFixed(2));
      } else {
        sun?.setAttribute('opacity', '0');
        sgl?.setAttribute('opacity', '0');
      }

      // horizon glow
      let hgo = 0;
      if (hr > 5 && hr < 7.5)  hgo = Math.max(0, 1 - Math.abs(hr - 6) * 1.4);
      else if (hr > 17 && hr < 19) hgo = Math.max(0, 1 - Math.abs(hr - 18) * 1.4);
      (el('hgEl') as SVGElement | null)?.setAttribute('opacity', (hgo * 0.65).toFixed(2));

      // moon
      const mp   = moonPos(hr, CX, CY, R);
      const moon = el('mn')  as SVGElement | null;
      const msh  = el('msh') as SVGElement | null;
      if (mp && mp.y < CY + 10 && moon) {
        const ef = mp.y < CY ? 1 : Math.max(0, 1 - (mp.y - CY) / 14);
        moon.setAttribute('opacity', (so * ef).toFixed(2));
        moon.setAttribute('transform', `translate(${mp.x.toFixed(1)},${mp.y.toFixed(1)})`);
        msh?.setAttribute('fill', sky.top);
      } else {
        moon?.setAttribute('opacity', '0');
      }

      // clock
      const tf = fmtTime(hr);
      const td = el('td');
      if (td) td.textContent = tf;
    }

    function tick() {
      const now = new Date();
      update(now.getHours() + now.getMinutes() / 60 + now.getSeconds() / 3600);
      rafRef.current = requestAnimationFrame(tick);
    }
    tick();

    return () => cancelAnimationFrame(rafRef.current);
  }, []);

  return (
    <div className={`${styles.overlay}${loading ? '' : ` ${styles.hidden}`}`}>
      <svg
        ref={svgRef}
        className={styles.svg}
        viewBox="0 0 680 400"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient id="skyG" x1="0" y1="0" x2="0" y2="1">
            <stop id="st"  offset="0%"   stopColor="#010612"/>
            <stop id="sb2" offset="100%" stopColor="#020a20"/>
          </linearGradient>
          <radialGradient id="sgG" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#fff4a0" stopOpacity=".85"/>
            <stop offset="55%"  stopColor="#ffcc00" stopOpacity=".25"/>
            <stop offset="100%" stopColor="#ff8800" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="hgG" cx="50%" cy="30%" r="60%">
            <stop offset="0%"   stopColor="#ff6010" stopOpacity=".7"/>
            <stop offset="100%" stopColor="#ff6010" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="lrG" cx="50%" cy="50%" r="50%">
            <stop offset="0%"   stopColor="#ffe090" stopOpacity=".75"/>
            <stop offset="100%" stopColor="#ffe090" stopOpacity="0"/>
          </radialGradient>
          <radialGradient id="fdG" cx="50%" cy="10%" r="80%">
            <stop offset="0%"   stopColor="#ffaa40" stopOpacity=".55"/>
            <stop offset="100%" stopColor="#ffaa40" stopOpacity="0"/>
          </radialGradient>
        </defs>

        {/* sky */}
        <rect x="0" y="0" width="680" height="400" fill="url(#skyG)"/>

        {/* stars */}
        <g id="stG"/>

        {/* shooting stars */}
        <g id="ssG">
          <line id="ss1" x1="578" y1="38" x2="440" y2="108" stroke="white" strokeWidth="1.6" strokeLinecap="round"/>
          <line id="ss2" x1="442" y1="58" x2="328" y2="118" stroke="white" strokeWidth="1.3" strokeLinecap="round"/>
          <line id="ss3" x1="308" y1="32" x2="178" y2="96"  stroke="white" strokeWidth="1.4" strokeLinecap="round"/>
        </g>

        {/* clouds */}
        <g id="cldG">
          <g id="cA">
            <ellipse cx="58" cy="90" rx="52" ry="19" fill="white" opacity=".13"/>
            <ellipse cx="88" cy="78" rx="36" ry="16" fill="white" opacity=".13"/>
            <ellipse cx="34" cy="86" rx="28" ry="13" fill="white" opacity=".11"/>
          </g>
          <g id="cB">
            <ellipse cx="40" cy="108" rx="40" ry="15" fill="white" opacity=".12"/>
            <ellipse cx="68" cy="97"  rx="28" ry="13" fill="white" opacity=".12"/>
          </g>
          <g id="cC">
            <ellipse cx="30" cy="66" rx="26" ry="11" fill="white" opacity=".1"/>
            <ellipse cx="50" cy="59" rx="20" ry="10" fill="white" opacity=".1"/>
          </g>
        </g>

        {/* sun arc guide */}
        <path d="M80,290 A260,260 0 0,1 600,290" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="1" strokeDasharray="3 10"/>

        {/* horizon glow */}
        <ellipse id="hgEl" cx="340" cy="295" rx="270" ry="55" fill="url(#hgG)" opacity="0"/>

        {/* sun */}
        <circle id="sgl" cx="340" cy="80" r="68" fill="url(#sgG)" opacity="0"/>
        <circle id="sun" cx="340" cy="80" r="22" fill="#ffe070"   opacity="0"/>

        {/* moon */}
        <g id="mn" opacity="0">
          <circle cx="0" cy="0" r="17" fill="#ccd9ff"/>
          <circle id="msh" cx="7" cy="-5" r="15" fill="#010612"/>
        </g>

        {/* airplane */}
        <g id="plG2">
          <ellipse cx="0" cy="0" rx="9" ry="2.5" fill="#8090a0" opacity=".55"/>
          <ellipse cx="0" cy="0" rx="2" ry="6"   fill="#6878a0" opacity=".4"/>
          <circle id="plR"  cx="-10" cy="0" r="1.8" fill="#ff2020"/>
          <circle id="plGn" cx="10"  cy="0" r="1.8" fill="#20ee60"/>
          <circle id="plSt" cx="0"   cy="-3" r="1.6" fill="white"/>
        </g>

        {/* birds */}
        <g id="bG" fill="none" stroke="rgba(10,20,45,0.5)" strokeWidth="1.6" strokeLinecap="round">
          <path d="M0,0 Q4,-6 8,0"/>
          <path d="M13,-5 Q17,-11 21,-5"/>
          <path d="M25,2 Q29,-4 33,2"/>
          <path d="M-11,6 Q-7,0 -3,6"/>
          <path d="M37,-3 Q41,-9 45,-3"/>
          <path d="M-20,1 Q-16,-5 -12,1"/>
        </g>

        {/* city base */}
        <g fill="#030910">
          <rect x="0"   y="318" width="680" height="82"/>
          <rect x="12"  y="278" width="42"  height="40"/>
          <rect x="64"  y="254" width="30"  height="64"/>
          <rect x="104" y="270" width="50"  height="48"/>
          <rect x="164" y="246" width="24"  height="72"/>
          <rect x="196" y="260" width="38"  height="58"/>
          <rect x="244" y="238" width="34"  height="80"/>
          <rect x="288" y="256" width="18"  height="62"/>
          <rect x="314" y="266" width="44"  height="52"/>
          <rect x="368" y="244" width="26"  height="74"/>
          <rect x="566" y="254" width="40"  height="64"/>
          <rect x="618" y="270" width="62"  height="48"/>
        </g>

        {/* building under construction */}
        <rect x="408" y="284" width="54" height="34" fill="#030910"/>

        {/* scaffolding */}
        <g fill="none" stroke="#1a2e4a" strokeWidth="1.5" strokeLinecap="round">
          <line x1="406" y1="244" x2="406" y2="318"/>
          <line x1="420" y1="244" x2="420" y2="318"/>
          <line x1="434" y1="244" x2="434" y2="318"/>
          <line x1="448" y1="244" x2="448" y2="318"/>
          <line x1="462" y1="244" x2="462" y2="318"/>
          <line x1="404" y1="254" x2="464" y2="254"/>
          <line x1="404" y1="268" x2="464" y2="268"/>
          <line x1="404" y1="282" x2="464" y2="282"/>
          <line x1="404" y1="296" x2="464" y2="296"/>
          <line x1="404" y1="310" x2="464" y2="310"/>
          <line x1="406" y1="254" x2="420" y2="268"/>
          <line x1="420" y1="254" x2="406" y2="268"/>
          <line x1="434" y1="254" x2="448" y2="268"/>
          <line x1="448" y1="254" x2="434" y2="268"/>
          <line x1="406" y1="268" x2="420" y2="282"/>
          <line x1="420" y1="268" x2="406" y2="282"/>
          <line x1="448" y1="268" x2="462" y2="282"/>
          <line x1="462" y1="268" x2="448" y2="282"/>
        </g>

        {/* safety barrier */}
        <rect x="400" y="312" width="68" height="6" fill="#1a2e4a" rx="1"/>
        <rect x="402" y="308" width="5" height="12" fill="#1a2e4a" rx="1"/>
        <rect x="416" y="308" width="5" height="12" fill="#1a2e4a" rx="1"/>
        <rect x="430" y="308" width="5" height="12" fill="#1a2e4a" rx="1"/>
        <rect x="444" y="308" width="5" height="12" fill="#1a2e4a" rx="1"/>
        <rect x="458" y="308" width="5" height="12" fill="#1a2e4a" rx="1"/>

        {/* workers */}
        <g fill="#1a2e4a">
          <g className="w1">
            <circle cx="426" cy="249" r="3.5"/>
            <rect x="423" y="253" width="6" height="8" rx="1"/>
          </g>
          <g className="w2">
            <circle cx="447" cy="263" r="3.5"/>
            <rect x="444" y="267" width="6" height="8" rx="1"/>
          </g>
        </g>

        {/* welding sparks */}
        <circle className="sa" cx="435" cy="283" r="2.2" fill="#ff8010"/>
        <circle className="sb" cx="440" cy="281" r="1.6" fill="#ffc030"/>
        <circle className="sc" cx="430" cy="284" r="2"   fill="#ff6000"/>
        <circle className="sa" cx="444" cy="283" r="1.4" fill="#ffaa20"/>

        {/* excavator */}
        <g transform="translate(352,310)">
          <rect x="0"  y="8"   width="48" height="9"  fill="#030910" rx="3"/>
          <rect x="6"  y="0"   width="38" height="12" fill="#030910" rx="2"/>
          <rect x="20" y="-10" width="20" height="12" fill="#030910" rx="2"/>
          <g transform="translate(40,4)">
            <g>
              <line x1="0" y1="0" x2="22" y2="-14" stroke="#030910" strokeWidth="5" strokeLinecap="round"/>
              <g transform="translate(22,-14)">
                <line x1="0" y1="0" x2="14" y2="9" stroke="#030910" strokeWidth="3.5" strokeLinecap="round"/>
                <path d="M14,9 L23,8 L22,18 L12,18 Z" fill="#030910"/>
              </g>
              <animateTransform attributeName="transform" type="rotate" values="-18;18;-18" dur="4.5s" repeatCount="indefinite" calcMode="spline" keySplines="0.5 0 0.5 1;0.5 0 0.5 1"/>
            </g>
          </g>
        </g>

        {/* small vehicle */}
        <g transform="translate(28,312)" fill="#030910">
          <rect x="0" y="4" width="36" height="6" rx="2"/>
          <rect x="4" y="0" width="28" height="8" rx="2"/>
          <rect x="8" y="-7" width="16" height="9" rx="1"/>
          <circle cx="8"  cy="12" r="4"/>
          <circle cx="28" cy="12" r="4"/>
        </g>

        {/* flood light */}
        <ellipse id="fld" cx="500" cy="296" rx="62" ry="34" fill="url(#fdG)" opacity="0"/>

        {/* tower crane */}
        <rect x="466" y="122" width="8"   height="196" fill="#1a2e4a"/>
        <rect x="396" y="120" width="172" height="6"   fill="#1a2e4a"/>
        <rect x="467" y="100" width="6"   height="26"  fill="#1a2e4a"/>
        <line x1="470" y1="102" x2="396" y2="124" stroke="#1a2e4a" strokeWidth="2.5"/>
        <line x1="470" y1="102" x2="568" y2="124" stroke="#1a2e4a" strokeWidth="2.5"/>
        <rect x="394" y="126" width="20" height="12" fill="#1a2e4a" rx="1"/>
        <rect x="536" y="126" width="14" height="9"  fill="#1a2e4a" rx="1"/>
        <g transform="translate(543,135)">
          <g id="pG">
            <line x1="0" y1="0" x2="0" y2="72" stroke="#1a2e4a" strokeWidth="1.5"/>
            <rect x="-9" y="72" width="18" height="13" fill="#1a2e4a" rx="1"/>
            <line x1="-5" y1="72" x2="-5" y2="85" stroke="#253a58" strokeWidth="1"/>
            <line x1="5"  y1="72" x2="5"  y2="85" stroke="#253a58" strokeWidth="1"/>
          </g>
        </g>
        <circle id="bcn" cx="470" cy="100" r="5" fill="#ff2820"/>

        {/* street lamps */}
        <g id="lampG">
          <g id="l1G">
            <rect x="49" y="285" width="2" height="33" fill="#1a2e4a"/>
            <path d="M50 285 Q50 276 59 276" fill="none" stroke="#1a2e4a" strokeWidth="2" strokeLinecap="round"/>
            <circle className="lg" cx="59" cy="276" r="14" fill="url(#lrG)"/>
            <circle cx="59" cy="276" r="3.5" fill="#fff0b0"/>
          </g>
          <g id="l2G">
            <rect x="153" y="282" width="2" height="36" fill="#1a2e4a"/>
            <path d="M154 282 Q154 273 163 273" fill="none" stroke="#1a2e4a" strokeWidth="2" strokeLinecap="round"/>
            <circle className="lg" cx="163" cy="273" r="14" fill="url(#lrG)"/>
            <circle cx="163" cy="273" r="3.5" fill="#fff0b0"/>
          </g>
          <g id="l3G">
            <rect x="260" y="283" width="2" height="35" fill="#1a2e4a"/>
            <path d="M261 283 Q261 274 270 274" fill="none" stroke="#1a2e4a" strokeWidth="2" strokeLinecap="round"/>
            <circle className="lg" cx="270" cy="274" r="14" fill="url(#lrG)"/>
            <circle cx="270" cy="274" r="3.5" fill="#fff0b0"/>
          </g>
          <g id="l4G">
            <rect x="350" y="284" width="2" height="34" fill="#1a2e4a"/>
            <path d="M351 284 Q351 275 360 275" fill="none" stroke="#1a2e4a" strokeWidth="2" strokeLinecap="round"/>
            <circle className="lg" cx="360" cy="275" r="14" fill="url(#lrG)"/>
            <circle cx="360" cy="275" r="3.5" fill="#fff0b0"/>
          </g>
          <g id="l5G">
            <rect x="601" y="286" width="2" height="32" fill="#1a2e4a"/>
            <path d="M602 286 Q602 277 611 277" fill="none" stroke="#1a2e4a" strokeWidth="2" strokeLinecap="round"/>
            <circle className="lg" cx="611" cy="277" r="14" fill="url(#lrG)"/>
            <circle cx="611" cy="277" r="3.5" fill="#fff0b0"/>
          </g>
        </g>

        {/* window lights */}
        <g id="wl" opacity="0">
          <rect className="wa" x="20"  y="284" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wc" x="32"  y="296" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wb" x="70"  y="263" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wa" x="70"  y="276" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wc" x="114" y="278" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wb" x="128" y="272" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wa" x="170" y="258" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wc" x="170" y="270" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wb" x="170" y="282" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wa" x="250" y="248" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wc" x="250" y="262" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wb" x="264" y="270" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wa" x="320" y="272" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wc" x="334" y="280" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wb" x="572" y="262" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wa" x="586" y="274" width="5" height="4" fill="#ffd070" rx="1"/>
          <rect className="wc" x="626" y="278" width="5" height="4" fill="#ffe890" rx="1"/>
          <rect className="wb" x="640" y="286" width="5" height="4" fill="#ffd070" rx="1"/>
        </g>

        {/* progress bar */}
        <rect x="0" y="395" width="680" height="5" fill="rgba(255,255,255,0.06)"/>
        <rect id="pb" x="0" y="395" height="5" fill="rgba(80,180,255,0.55)" width="0"/>

        {/* text */}
        <text id="ldt" x="340" y="346" textAnchor="middle" fontSize="10" fill="white" fontFamily="var(--font-sans)" letterSpacing="4">UNDER CONSTRUCTION</text>
        <text id="td"  x="340" y="362" textAnchor="middle" fontSize="10" fill="rgba(255,255,255,0.28)" fontFamily="var(--font-mono,monospace)" letterSpacing="1">12:00</text>
      </svg>
    </div>
  );
}
