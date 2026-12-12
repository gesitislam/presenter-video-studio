import React from "react";
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

export const PresenterIntro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const entrance = spring({ frame: frame - 8, fps, config: { damping: 14, stiffness: 90 } });
  const titleY = interpolate(entrance, [0, 1], [90, 0]);
  const glow = interpolate(frame, [0, 75, 149], [0.45, 0.9, 0.55]);

  return (
    <AbsoluteFill
      style={{
        background: "linear-gradient(155deg, #10152f 0%, #243b68 52%, #e08b67 100%)",
        color: "#fff",
        fontFamily: "Arial, sans-serif",
        overflow: "hidden",
      }}
    >
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 50% 38%, rgba(255,214,160,${glow}) 0%, rgba(255,214,160,0) 43%)`,
        }}
      />
      <div style={{ position: "absolute", top: 110, left: 70, right: 70, display: "flex", justifyContent: "space-between", fontSize: 25, letterSpacing: 5, opacity: 0.8 }}>
        <span>STUDIO PRESENTS</span><span>01 / 01</span>
      </div>
      <div
        style={{
          position: "absolute",
          top: 390,
          left: 120,
          width: 840,
          height: 840,
          borderRadius: "50%",
          border: "3px solid rgba(255,255,255,0.28)",
          boxShadow: "0 0 90px rgba(255,220,170,0.22), inset 0 0 70px rgba(255,255,255,0.08)",
          transform: `scale(${0.88 + entrance * 0.12})`,
        }}
      />
      <div style={{ position: "absolute", top: 505, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: entrance }}>
        <div style={{ width: 330, height: 470, borderRadius: "48% 48% 34% 34%", background: "linear-gradient(145deg, #ffd6b0, #c77c68)", boxShadow: "0 35px 80px rgba(0,0,0,0.25)", position: "relative" }}>
          <div style={{ position: "absolute", width: 230, height: 250, borderRadius: "48%", background: "#f4c39e", top: 48, left: 50 }} />
          <div style={{ position: "absolute", width: 240, height: 105, borderRadius: "50% 50% 20% 20%", background: "#30243a", top: 18, left: 45 }} />
          <div style={{ position: "absolute", width: 24, height: 24, borderRadius: "50%", background: "#342b35", top: 170, left: 105 }} />
          <div style={{ position: "absolute", width: 24, height: 24, borderRadius: "50%", background: "#342b35", top: 170, right: 105 }} />
          <div style={{ position: "absolute", width: 58, height: 25, borderBottom: "5px solid #a84e58", borderRadius: "0 0 50% 50%", top: 220, left: 136 }} />
          <div style={{ position: "absolute", width: 330, height: 185, borderRadius: "45% 45% 20% 20%", background: "#f2b64f", bottom: -5, left: 0 }} />
        </div>
      </div>
      <div style={{ position: "absolute", top: 1260, left: 90, right: 90, textAlign: "center", transform: `translateY(${titleY}px)`, opacity: entrance }}>
        <div style={{ fontSize: 27, letterSpacing: 8, color: "#ffdbad", marginBottom: 28 }}>KENALAN DENGAN</div>
        <div style={{ fontSize: 82, lineHeight: 1.04, fontWeight: 800 }}>Presenter<br />Cilik Kita</div>
        <div style={{ fontSize: 30, marginTop: 35, opacity: 0.85 }}>Cerita seru dimulai di sini.</div>
      </div>
      <div style={{ position: "absolute", bottom: 105, left: 0, right: 0, textAlign: "center", fontSize: 22, letterSpacing: 4, opacity: 0.65 }}>PRESENTER VIDEO STUDIO</div>
    </AbsoluteFill>
  );
};
