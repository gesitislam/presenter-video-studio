import React from "react";
import {
  AbsoluteFill, Audio, Img, interpolate, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";

type Props = { audioFile?: string };
const W = 1080;
const H = 1920;
const clamp = { extrapolateLeft: "clamp" as const, extrapolateRight: "clamp" as const };
const ease = (f: number, a: number, b: number) => interpolate(f, [a, b], [0, 1], clamp);
const fade = (f: number, a: number, b: number, c: number, d: number) =>
  interpolate(f, [a, b, c, d], [0, 1, 1, 0], clamp);

const colors = {
  bg: "#071426", panel: "#10243b", cyan: "#70d8e8", aqua: "#b8f5fb",
  white: "#f5f8fc", muted: "#9bb2c9", orange: "#ffb36b", red: "#ff6f70",
};

const Label: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = colors.cyan }) => (
  <div style={{ fontSize: 23, fontWeight: 800, letterSpacing: 5, color, textTransform: "uppercase" }}>{children}</div>
);
const Headline: React.FC<{ children: React.ReactNode; size?: number; color?: string }> = ({ children, size = 76, color = colors.white }) => (
  <div style={{ fontSize: size, lineHeight: 1.02, fontWeight: 900, letterSpacing: -2, color }}>{children}</div>
);
const Pill: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div style={{ display: "inline-flex", padding: "13px 19px", borderRadius: 9, background: "rgba(112,216,232,.13)", border: "1px solid rgba(112,216,232,.4)", color: colors.aqua, fontSize: 21, fontWeight: 800, letterSpacing: 2 }}>{children}</div>
);
const Base: React.FC<{ children: React.ReactNode; frame: number; section: string }> = ({ children, frame, section }) => (
  <AbsoluteFill style={{ background: "radial-gradient(ellipse at 50% 35%, #163957 0%, #091b30 45%, #050e1c 100%)", color: colors.white, fontFamily: "Arial, Helvetica, sans-serif", overflow: "hidden" }}>
    <AbsoluteFill style={{ opacity: .16, backgroundImage: "linear-gradient(rgba(122,166,200,.17) 1px, transparent 1px), linear-gradient(90deg, rgba(122,166,200,.17) 1px, transparent 1px)", backgroundSize: "54px 54px", transform: `translateY(${(frame % 54) * .35}px)` }} />
    <div style={{ position: "absolute", top: 70, left: 70, right: 70, display: "flex", justifyContent: "space-between", alignItems: "center", zIndex: 20 }}>
      <div style={{ fontSize: 19, fontWeight: 800, letterSpacing: 4, color: colors.muted }}>FIELD NOTES / INTERNET INFRASTRUCTURE</div>
      <div style={{ fontSize: 18, letterSpacing: 3, color: colors.muted }}>{section}</div>
    </div>
    {children}
    <div style={{ position: "absolute", bottom: 58, left: 70, right: 70, display: "flex", justifyContent: "space-between", zIndex: 20, color: "#718ba6", fontSize: 17, letterSpacing: 3 }}>
      <span>BEHIND THE INTERNET</span><span>UNDERSEA CABLES • 9:16</span>
    </div>
  </AbsoluteFill>
);

const Presenter: React.FC<{ x?: number; y?: number; width?: number; height?: number; side?: "left" | "right"; opacity?: number }> = ({ x, y = 1070, width = 410, height = 690, side = "right", opacity = 1 }) => (
  <div style={{ position: "absolute", left: x ?? (side === "right" ? 610 : 45), top: y, width, height, opacity, overflow: "hidden", borderRadius: "210px 210px 28px 28px", border: "2px solid rgba(154,224,239,.28)", background: "linear-gradient(180deg,#244e68,#07192d)", boxShadow: "0 24px 90px rgba(0,0,0,.35)" }}>
    <Img src={staticFile("character/male-presenter/model-sheet.png")} style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "50% 35%" }} />
    <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg,transparent 58%,rgba(4,16,31,.86) 100%)" }} />
    <div style={{ position: "absolute", bottom: 20, left: 20, padding: "11px 15px", background: "#e9fbff", color: "#0a2339", borderRadius: 6, fontSize: 17, fontWeight: 900, letterSpacing: 2 }}>PRESENTER</div>
  </div>
);

const Globe: React.FC<{ frame: number; size?: number }> = ({ frame, size = 690 }) => {
  const spin = (frame * .22) % 360;
  const route = ease(frame, 15, 95);
  return (
    <div style={{ position: "absolute", width: size, height: size, borderRadius: "50%", background: "radial-gradient(circle at 32% 27%,#9beaf0 0%,#3c9bb8 16%,#155b82 43%,#0a2b4b 72%,#031326 100%)", boxShadow: "0 0 120px rgba(70,210,232,.25),inset -50px -45px 100px rgba(0,0,0,.6)", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 35, border: "2px solid rgba(183,244,250,.28)", borderRadius: "50%", transform: `rotate(${spin}deg) scaleX(.43)` }} />
      <div style={{ position: "absolute", inset: 5, border: "1px solid rgba(183,244,250,.22)", borderRadius: "50%", transform: `rotate(${-spin * .55}deg) scaleX(.75)` }} />
      <svg viewBox="0 0 690 690" width="100%" height="100%" style={{ position: "absolute", inset: 0 }}>
        <path d="M80 280 C160 145 245 180 325 270 S480 410 610 280 M115 465 C210 355 300 355 390 425 S525 510 600 445 M270 90 C320 190 350 280 330 370 S350 540 430 605" fill="none" stroke="#8cecf4" strokeWidth="4" strokeDasharray="10 13" strokeDashoffset={180 - route * 180} opacity=".9" />
        {[[80,280],[325,270],[610,280],[115,465],[600,445],[270,90],[430,605]].map(([cx,cy],i)=><g key={i}><circle cx={cx} cy={cy} r="13" fill="#d9fcff" opacity=".2"/><circle cx={cx} cy={cy} r="6" fill="#d9fcff"/></g>)}
      </svg>
    </div>
  );
};

const Hook: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f, 0, 18);
  return <Base frame={f} section="01 / THE QUESTION">
    <div style={{ position: "absolute", left: 72, top: 250, width: 650, opacity: a, transform: `translateY(${(1-a)*45}px)` }}>
      <Label>PERTANYAAN BESAR</Label>
      <Headline size={82}>INTERNET<br/>DUNIA ADA<br/>DI DASAR LAUT?</Headline>
      <div style={{ marginTop: 28, fontSize: 31, lineHeight: 1.35, color: "#c4d5e5", maxWidth: 610 }}>Pesan lintas negara ternyata menempuh perjalanan yang tak pernah kita lihat.</div>
    </div>
    <div style={{ position: "absolute", left: 420, top: 810, transform: `scale(${.78+a*.22})`, opacity: a }}>
      <Globe frame={f} size={610}/>
    </div>
    <Presenter x={650} y={1110} width={370} height={620} opacity={ease(f,18,35)}/>
    <div style={{ position: "absolute", left: 75, bottom: 270, opacity: ease(f,28,42) }}><Pill>IKUTI PERJALANAN SEBUAH PESAN</Pill></div>
  </Base>;
};

const Network: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f,0,20);
  return <Base frame={f} section="02 / HIDDEN NETWORK">
    <div style={{ position: "absolute", top: 220, left: 75, right: 75 }}>
      <Label>JARINGAN TERSEMBUNYI</Label>
      <Headline size={75}>JALUR DATA<br/><span style={{color:colors.cyan}}>DI BAWAH SAMUDRA</span></Headline>
      <div style={{ marginTop: 20, fontSize: 28, color: colors.muted }}>Kabel serat optik menghubungkan benua.</div>
    </div>
    <div style={{ position: "absolute", top: 760, left: 195, opacity:a, transform:`scale(${.82+a*.18})` }}><Globe frame={f} size={700}/></div>
    <div style={{ position: "absolute", left: 85, right: 85, bottom: 260, display: "flex", justifyContent: "space-between", opacity:a }}>
      {["ASIA","EROPA","AFRIKA","AMERIKA","AUSTRALIA"].map((v,i)=><div key={v} style={{padding:"13px 15px",background:"rgba(8,31,52,.9)",border:"1px solid rgba(112,216,232,.35)",borderRadius:8,fontSize:17,fontWeight:900,letterSpacing:1,color:colors.aqua}}>{v}</div>)}
    </div>
    <div style={{position:"absolute",top:640,right:72,opacity:a}}><Pill>± 99% LALU LINTAS INTERNET INTERNASIONAL*</Pill></div>
    <div style={{position:"absolute",bottom:160,left:78,fontSize:17,color:colors.muted}}> *Angka yang sering dikutip dalam materi ITU; merujuk pada lalu lintas internasional, bukan seluruh koneksi internet.</div>
  </Base>;
};

const Fiber: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f,0,18);
  return <Base frame={f} section="03 / HOW IT WORKS">
    <div style={{position:"absolute",top:220,left:75,right:75}}>
      <Label>BUKAN KABEL BIASA</Label><Headline size={78}>DATA BERUBAH<br/>MENJADI CAHAYA</Headline>
      <div style={{fontSize:28,color:colors.muted,marginTop:20}}>Serat kaca sangat tipis membawa pulsa cahaya melintasi samudra.</div>
    </div>
    <div style={{position:"absolute",left:65,top:700,width:950,height:610,opacity:a,transform:`translateY(${(1-a)*35}px)`}}>
      <div style={{position:"absolute",left:0,right:0,top:200,height:205,borderRadius:110,background:"linear-gradient(180deg,#6b7e91,#182e45 42%,#07182a 100%)",border:"3px solid #91b2c8",boxShadow:"0 25px 60px rgba(0,0,0,.4)"}}/>
      {Array.from({length:7}).map((_,i)=><div key={i} style={{position:"absolute",left:75+i*118,top:244,width:80,height:118,borderRadius:60,background:"linear-gradient(90deg,#122d46,#7b9bad,#16324b)",border:"2px solid #a9c8d7"}}/>)}
      <div style={{position:"absolute",left:115,top:280,width:730,height:45,borderRadius:30,background:"linear-gradient(90deg,#153d5c,#a9f8ff,#1a5b7c)",boxShadow:"0 0 28px #70d8e8"}}/>
      <div style={{position:"absolute",left:110,top:480,fontSize:24,color:colors.aqua,fontWeight:800,letterSpacing:3}}>SERAT KACA / PULSA CAHAYA</div>
      <svg viewBox="0 0 900 170" width="900" height="170" style={{position:"absolute",top:500,left:20}}>
        <path d="M0 85 H900" stroke="#3e718e" strokeWidth="20" strokeLinecap="round"/>
        <path d="M0 85 H900" stroke="#c4fbff" strokeWidth="5" strokeDasharray="18 20" strokeDashoffset={-f*5}/>
        <circle cx={((f*13)%900)} cy="85" r="16" fill="#fff" style={{filter:"drop-shadow(0 0 15px #8df5ff)"}}/>
      </svg>
    </div>
    <div style={{position:"absolute",left:80,bottom:235,width:560}}>
      <div style={{fontSize:23,color:colors.orange,fontWeight:900,letterSpacing:3}}>ALURNYA</div>
      <div style={{fontSize:32,fontWeight:800,marginTop:10}}>PESAN → DATA DIGITAL → PULSA CAHAYA → NEGARA TUJUAN</div>
    </div>
    <Presenter x={720} y={1130} width={290} height={520} opacity={ease(f,36,50)}/>
  </Base>;
};

const Threat: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f,0,16);
  return <Base frame={f} section="04 / CABLE RISKS">
    <div style={{position:"absolute",top:230,left:75,right:75}}>
      <Label color={colors.orange}>ANCAMAN DI DASAR LAUT</Label>
      <Headline size={78}>KABEL INI<br/><span style={{color:colors.orange}}>BISA RUSAK</span></Headline>
      <div style={{fontSize:29,color:colors.muted,marginTop:20}}>Sebagian gangguan justru berkaitan dengan aktivitas manusia.</div>
    </div>
    <svg viewBox="0 0 1080 820" width="1080" height="820" style={{position:"absolute",left:0,top:790,opacity:a}}>
      <path d="M0 570 Q220 520 430 575 T1080 550 V820 H0Z" fill="#0c3552"/>
      <path d="M0 620 Q240 570 470 625 T1080 600" fill="none" stroke="#2e6e8e" strokeWidth="5"/>
      <path d="M0 690 Q240 650 470 695 T1080 675" fill="none" stroke="#1e526f" strokeWidth="3"/>
      <path d="M80 600 C270 580 380 625 540 615 S830 570 1010 610" fill="none" stroke="#b2f4fa" strokeWidth="13" strokeLinecap="round"/>
      <g transform="translate(330 100)">
        <path d="M0 70 H360 L310 160 H80Z" fill="#f1a35d" stroke="#ffe0bd" strokeWidth="5"/>
        <rect x="115" y="0" width="125" height="75" rx="8" fill="#dcecf2"/>
        <path d="M185 160 L220 390 L250 390 L235 160" fill="#9caeb9" stroke="#dcecf2" strokeWidth="5"/>
        <path d="M230 380 L260 425 L220 450 L195 405Z" fill="#ffb36b"/>
      </g>
      <g transform="translate(760 300)">
        <path d="M0 0 L70 0 L85 200 L55 245 L30 200Z" fill="#7c8995" stroke="#d1dce4" strokeWidth="5"/>
        <path d="M70 0 L105 25 L90 70 L70 50" fill="none" stroke="#d1dce4" strokeWidth="6"/>
      </g>
      <path d="M530 710 l30 -25 l25 25 l-25 25Z" fill="#ff7775"/>
      <path d="M575 710 l25 -20" stroke="#ff7775" strokeWidth="10"/>
    </svg>
    <div style={{position:"absolute",left:75,bottom:240,display:"flex",gap:18}}>
      <Pill>JANGKAR KAPAL</Pill><Pill>ALAT TANGKAP IKAN</Pill>
    </div>
    <div style={{position:"absolute",right:78,bottom:155,fontSize:18,color:colors.muted}}>ICPC: sekitar 70–80% gangguan terkait aktivitas manusia tak disengaja.</div>
  </Base>;
};

const Repair: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f,0,18);
  const cableLift = ease(f,55,95);
  return <Base frame={f} section="05 / REPAIR OPERATION">
    <div style={{position:"absolute",top:220,left:75,right:75}}>
      <Label>OPERASI PERBAIKAN</Label><Headline size={78}>KABEL PUTUS?<br/><span style={{color:colors.cyan}}>ADA KAPAL KHUSUS</span></Headline>
      <div style={{fontSize:28,color:colors.muted,marginTop:20}}>Prosesnya seperti operasi teknis di tengah laut.</div>
    </div>
    <svg viewBox="0 0 1080 900" width="1080" height="900" style={{position:"absolute",top:720,left:0,opacity:a}}>
      <path d="M0 430 Q250 390 520 435 T1080 420 V900 H0Z" fill="#0a3a5a"/>
      <path d="M0 475 Q250 430 520 475 T1080 460" fill="none" stroke="#2d7796" strokeWidth="7"/>
      <path d="M0 700 Q260 660 540 700 T1080 680" fill="none" stroke="#164e70" strokeWidth="5"/>
      <g transform="translate(265 170)">
        <path d="M0 130 H570 L500 255 H110Z" fill="#e9f1f3" stroke="#8fdce8" strokeWidth="6"/>
        <rect x="170" y="20" width="210" height="115" rx="10" fill="#d9e8ed" stroke="#8fdce8" strokeWidth="5"/>
        <rect x="210" y="48" width="45" height="38" fill="#1b526c"/><rect x="280" y="48" width="45" height="38" fill="#1b526c"/>
        <path d="M410 20 V-80 H435 V20" fill="#ffb36b"/>
        <path d="M420 -80 L510 -5" stroke="#ffb36b" strokeWidth="8"/>
        <path d="M500 -5 L500 240" stroke="#d9faff" strokeWidth="5" strokeDasharray="10 9"/>
      </g>
      <path d={`M0 735 Q300 710 520 ${690-cableLift*190} T1080 720`} fill="none" stroke="#b5f5fb" strokeWidth="14" strokeLinecap="round"/>
      <circle cx="520" cy={690-cableLift*190} r="24" fill="#ffb36b" opacity={cableLift}/>
    </svg>
    <div style={{position:"absolute",left:75,bottom:245,right:75,display:"flex",gap:14,justifyContent:"space-between"}}>
      {["DETEKSI","ANGKAT","SAMBUNG","UJI & TURUNKAN"].map((v,i)=><div key={v} style={{flex:1,padding:"17px 10px",background:"rgba(9,29,49,.92)",border:"1px solid rgba(112,216,232,.4)",borderRadius:9,textAlign:"center",fontSize:19,fontWeight:900,color:i===1?colors.orange:colors.aqua}}>{i+1}. {v}</div>)}
    </div>
  </Base>;
};

const Outro: React.FC<{ f: number }> = ({ f }) => {
  const a = ease(f,0,20);
  return <Base frame={f} section="06 / THE BIG PICTURE">
    <div style={{position:"absolute",top:300,left:75,right:75,textAlign:"center",opacity:a,transform:`translateY(${(1-a)*35}px)`}}>
      <Label>DI BALIK LAYAR INTERNET</Label>
      <Headline size={76}>DUNIA DIGITAL<br/>PUNYA FONDASI<br/><span style={{color:colors.cyan}}>FISIK.</span></Headline>
      <div style={{fontSize:31,lineHeight:1.4,color:"#c5d6e6",marginTop:34}}>Jaringan raksasa yang tersembunyi di dasar samudra menghubungkan kehidupan modern.</div>
    </div>
    <div style={{position:"absolute",left:75,right:75,top:980,height:440,opacity:a}}>
      <Globe frame={f} size={430}/>
    </div>
    <Presenter x={350} y={1120} width={390} height={650} opacity={a}/>
    <div style={{position:"absolute",left:0,right:0,bottom:205,textAlign:"center",fontSize:25,fontWeight:900,letterSpacing:4,color:colors.aqua,opacity:a}}>YANG TAK TERLIHAT, BISA MENJADI YANG PALING PENTING.</div>
  </Base>;
};

export const UnderseaCableDocumentary: React.FC<Props> = ({ audioFile = "" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  // 149 seconds at 30 fps = 4,470 frames. Scene boundaries are provisional
  // until the supplied TTS audio is available for exact word-level sync.
  const sec = frame / fps;
  let visual: React.ReactNode;
  if (sec < 18) visual = <Hook f={frame}/>;
  else if (sec < 42) visual = <Network f={frame-18*fps}/>;
  else if (sec < 76) visual = <Fiber f={frame-42*fps}/>;
  else if (sec < 101) visual = <Threat f={frame-76*fps}/>;
  else if (sec < 132) visual = <Repair f={frame-101*fps}/>;
  else visual = <Outro f={frame-132*fps}/>;
  return <AbsoluteFill>
    {visual}
    {audioFile ? <Audio src={staticFile(audioFile)} /> : null}
  </AbsoluteFill>;
};
