import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };

export const UnderseaCablePilot: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const intro = spring({ frame: frame - 4, fps, config: { damping: 18, stiffness: 75 } });
  const globeIn = spring({ frame: frame - 12, fps, config: { damping: 16, stiffness: 65 } });
  const presenterIn = spring({ frame: frame - 42, fps, config: { damping: 17, stiffness: 85 } });
  const titleY = interpolate(intro, [0, 1], [75, 0]);
  const globeScale = interpolate(globeIn, [0, 1], [0.72, 1]);
  const routeProgress = interpolate(frame, [32, 155], [0, 1], clamp);
  const pulseX = interpolate(frame % 92, [0, 92], [0, 1]);
  const presenterY = interpolate(presenterIn, [0, 1], [100, 0]);
  const fade = interpolate(frame, [0, 15, 270, 299], [0, 1, 1, 0], clamp);

  return (
    <AbsoluteFill style={{ backgroundColor: "#071426", color: "#F5F7FB", fontFamily: "Arial, Helvetica, sans-serif", overflow: "hidden" }}>
      <AbsoluteFill style={{ opacity: 0.24, backgroundImage: "radial-gradient(#5D7898 1.2px, transparent 1.2px)", backgroundSize: "34px 34px" }} />
      <AbsoluteFill style={{ background: "radial-gradient(ellipse at 24% 36%, rgba(24,105,150,.38), transparent 48%), linear-gradient(155deg, transparent 45%, rgba(7,18,36,.8) 100%)" }} />

      <div style={{ position: "absolute", top: 95, left: 76, right: 76, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: fade }}>
        <div style={{ fontSize: 22, fontWeight: 700, letterSpacing: 5, color: "#A9D9E9" }}>FIELD NOTES / 001</div>
        <div style={{ fontSize: 19, letterSpacing: 3, color: "#89A6C3" }}>EXPLAINER SERIES</div>
      </div>

      <div style={{ position: "absolute", top: 220, left: 76, right: 76, transform: `translateY(${titleY}px)`, opacity: intro }}>
        <div style={{ fontSize: 27, color: "#70D5E8", fontWeight: 700, letterSpacing: 7, marginBottom: 22 }}>DI BALIK LAYAR INTERNET</div>
        <div style={{ fontSize: 82, lineHeight: 0.98, fontWeight: 900, letterSpacing: -3 }}>
          INTERNET<br />DUNIA
          <span style={{ color: "#69D7E8" }}>.</span>
        </div>
        <div style={{ marginTop: 24, fontSize: 32, lineHeight: 1.3, color: "#C4D2E2", maxWidth: 770 }}>
          Ternyata terhubung lewat<br />kabel di dasar laut.
        </div>
      </div>

      <div style={{ position: "absolute", left: 52, top: 735, width: 760, height: 760, transform: `scale(${globeScale})`, opacity: globeIn }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "50%", background: "radial-gradient(circle at 32% 28%, #8CE7F0 0%, #287FA9 18%, #10517D 48%, #08213F 74%, #041329 100%)", boxShadow: "0 0 100px rgba(42,190,220,.22), inset -45px -35px 90px rgba(0,0,0,.58), inset 18px 10px 35px rgba(185,248,255,.25)" }} />
        <div style={{ position: "absolute", inset: 35, borderRadius: "50%", border: "2px solid rgba(153,230,244,.22)", transform: "rotate(-18deg) scaleX(.42)" }} />
        <div style={{ position: "absolute", inset: 8, borderRadius: "50%", border: "1px solid rgba(153,230,244,.2)", transform: "rotate(28deg) scaleX(.72)" }} />
        <svg viewBox="0 0 760 760" width="760" height="760" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
          <defs>
            <linearGradient id="cableGlow" x1="0" x2="1">
              <stop offset="0%" stopColor="#62DDF0" stopOpacity="0.12" />
              <stop offset="50%" stopColor="#B5F7FF" stopOpacity="1" />
              <stop offset="100%" stopColor="#62DDF0" stopOpacity="0.22" />
            </linearGradient>
            <filter id="softGlow"><feGaussianBlur stdDeviation="5" result="blur" /><feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge></filter>
          </defs>
          <path d="M95 330 C190 175 280 210 360 305 S535 460 675 325" fill="none" stroke="#51D6E9" strokeOpacity=".18" strokeWidth="5" />
          <path d="M95 330 C190 175 280 210 360 305 S535 460 675 325" fill="none" stroke="url(#cableGlow)" strokeWidth="4" strokeDasharray="14 13" strokeDashoffset={180 - routeProgress * 180} filter="url(#softGlow)" />
          <path d="M160 530 C245 410 345 390 430 455 S565 560 650 485" fill="none" stroke="#79E4F0" strokeOpacity=".72" strokeWidth="3" strokeDasharray="8 12" strokeDashoffset={130 - routeProgress * 130} />
          {[ [95,330], [360,305], [675,325], [160,530], [650,485] ].map(([cx, cy], i) => (
            <g key={i}>
              <circle cx={cx} cy={cy} r="13" fill="#C8FAFF" opacity=".18" />
              <circle cx={cx} cy={cy} r="6" fill="#B9F8FF" />
            </g>
          ))}
          <circle cx={95 + (675 - 95) * pulseX} cy={330 + Math.sin(pulseX * Math.PI) * 70} r="9" fill="#FFFFFF" filter="url(#softGlow)" opacity={routeProgress} />
        </svg>
      </div>

      <div style={{ position: "absolute", top: 1080, left: 76, padding: "18px 24px", border: "1px solid rgba(105,215,232,.55)", borderRadius: 12, background: "rgba(4,22,42,.78)", opacity: routeProgress, transform: `translateY(${interpolate(routeProgress, [0,1], [22,0])}px)` }}>
        <div style={{ fontSize: 20, letterSpacing: 3, color: "#75DDED" }}>JARINGAN TERSEMBUNYI</div>
        <div style={{ fontSize: 29, fontWeight: 800, marginTop: 8 }}>KABEL SERAT OPTIK</div>
      </div>

      <div style={{ position: "absolute", right: 28, bottom: 115, width: 480, height: 760, opacity: presenterIn, transform: `translateY(${presenterY}px)` }}>
        <div style={{ position: "absolute", inset: 0, borderRadius: "240px 240px 34px 34px", background: "linear-gradient(180deg, rgba(34,87,119,.12), rgba(7,19,38,.92))", border: "1px solid rgba(148,221,235,.25)", overflow: "hidden" }}>
          <Img
            src={staticFile("character/male-presenter/model-sheet.png")}
            style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 36%", transform: "scale(1.04)" }}
          />
          <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, transparent 60%, rgba(5,18,35,.72) 100%)" }} />
        </div>
        <div style={{ position: "absolute", left: 22, bottom: 18, padding: "12px 17px", background: "#E7F9FC", color: "#092039", borderRadius: 7, fontSize: 18, fontWeight: 800, letterSpacing: 2 }}>PRESENTER</div>
      </div>

      <div style={{ position: "absolute", left: 76, bottom: 110, fontSize: 20, color: "#88A7C5", letterSpacing: 3, opacity: fade }}>KABEL BAWAH LAUT • 9:16 EXPLAINER</div>
      <AbsoluteFill style={{ backgroundColor: "#061426", opacity: 1 - fade, pointerEvents: "none" }} />
    </AbsoluteFill>
  );
};
