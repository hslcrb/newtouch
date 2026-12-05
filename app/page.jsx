"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {ScrollTrigger} from "gsap/ScrollTrigger";
import {MousePointer2,ArrowUpRight,Terminal,ShieldCheck,Workflow,Copy} from "lucide-react";
import MotionLab from "./motion-lab";
const commands="git clone https://github.com/hslcrb/newtouch.git\ncd newtouch\ngit checkout feat/newtouch-lab\nnpm install\nnpm run setup:browser\nnpm run mcp";
// GSAP adaptation of the visual Spotlight pattern by ibelick on 21st.dev.
function Spotlight({children,className=""}){
 const host=useRef(null),light=useRef(null);
 useEffect(()=>{
  const el=host.current,glow=light.current,mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const x=gsap.quickTo(glow,"x",{duration:.6,ease:"power3.out"}),y=gsap.quickTo(glow,"y",{duration:.6,ease:"power3.out"});
   const move=e=>{const r=el.getBoundingClientRect();x(e.clientX-r.left);y(e.clientY-r.top);};
   el.addEventListener("pointermove",move);return()=>{el.removeEventListener("pointermove",move);gsap.killTweensOf(glow);};
  });return()=>mm.revert();
 },[]);
 return <div ref={host} className={"spotlight "+className}><div ref={light} className="glow" aria-hidden="true"/>{children}</div>;
}
export default function Home(){
 const root=useRef(null);
 const [status,setStatus]=useState("");
 useEffect(()=>{
  gsap.registerPlugin(ScrollTrigger);const mm=gsap.matchMedia();
  mm.add("(prefers-reduced-motion: no-preference)",()=>{
   const ctx=gsap.context(()=>{
    gsap.from(".intro > *",{y:22,autoAlpha:0,stagger:.1,duration:.7});
    gsap.utils.toArray("[data-reveal]").forEach(el=>gsap.from(el,{y:25,autoAlpha:0,duration:.7,scrollTrigger:{trigger:el,start:"top 92%",once:true}}));
    gsap.to(".marquee span",{xPercent:-35,scrollTrigger:{trigger:".marquee",start:"top bottom",end:"bottom top",scrub:1}});
   },root);return()=>ctx.revert();
  });return()=>mm.revert();
 },[]);
 async function copy(){try{await navigator.clipboard.writeText(commands);setStatus("복사했습니다.");}catch{setStatus("복사 실패 · 명령을 직접 선택하세요.");}}
 return <main ref={root}>
 <header><a className="logo" href="#top"><span><MousePointer2 size={20}/></span>newtouch.</a><nav><a href="#experience">Experience</a><a href="#install">Install</a><a href="https://github.com/hslcrb/newtouch">GitHub <ArrowUpRight size={15}/></a></nav></header>
 <section id="top" className="hero"><div className="intro"><div className="eyebrow">● LOCAL FIRST / 001</div><h1>Your browser.<br/><em>Your touch.</em></h1><p>브라우저 인터랙션을, 당신의 컴퓨터에서.<br/>로컬 MCP와 독립 브라우저로 시작하는 실험실.</p><a className="primary" href="#install">Get Newtouch <ArrowUpRight size={19}/></a><p className="small">No cloud control server · Local QA lab</p></div><Spotlight className="visual"><div className="visual-top">INTERACTION STUDY <span>NEWT / 26</span></div><MotionLab/><div className="visual-top">A softer side of automation. <span>01 — ∞</span></div></Spotlight></section>
 <div className="marquee" aria-hidden="true"><span>{Array.from({length:6},(_,i)=><b key={i}>LOCAL BY DESIGN ✳ MOTION WITH INTENT ✳ </b>)}</span></div>
 <section id="experience" className="section"><div className="eyebrow" data-reveal>01 / THE EXPERIENCE</div><h2 data-reveal>새로운 접점.<br/><em>작은 자유의 실험.</em></h2><div className="bento" data-reveal><Spotlight className="feature dark"><Terminal size={28}/><div className="terminal">$ npm run mcp<br/><span>› transport: stdio</span><br/><span>› local process</span></div><h3>On your machine.</h3><p>중앙 서버 없이 사용자 PC에서 실행.</p></Spotlight><Spotlight className="feature mint"><ShieldCheck size={28}/><div className="art"><ShieldCheck size={90} strokeWidth={1}/></div><h3>Isolated by design.</h3><p>독립 프로필의 오프라인 QA 세션.</p></Spotlight><Spotlight className="feature citrus"><Workflow size={28}/><div className="art flow">HOST → MCP → LAB</div><h3>Explicit actions.</h3><p>명확한 테스트 동작과 분리된 실행 범위.</p></Spotlight></div></section>
 <section className="section" id="architecture"><div className="eyebrow">02 / ARCHITECTURE</div><h2 data-reveal>Local tools.<br/><em>Clear boundaries.</em></h2><div className="tools">{[["lab_open","독립 QA 브라우저 실행"],["lab_inspect","카운터와 테마 확인"],["lab_activate","정해진 QA 버튼 동작"],["lab_close","테스트 브라우저 종료"]].map(([name,desc],i)=><div key={name}><span>0{i+1}</span><code>{name}</code><p>{desc}</p></div>)}</div><p className="small">현재 MVP는 합성 테스트 페이지에 한정됩니다. 쇼케이스는 MCP 실행기와 연결되지 않습니다.</p></section>
 <section className="install" id="install"><div><div className="eyebrow">03 / GET STARTED</div><h2>Make it<br/><em>yours.</em></h2><p>Node.js 20.9+ · Git · 로컬 MCP 호스트</p></div><div className="code"><div><span>INSTALL.SH</span><button onClick={copy}><Copy size={16}/> Copy</button></div><pre tabIndex={0}>{commands}</pre><small role="status">{status||"명령을 확인한 후 실행하세요."}</small></div></section>
 <footer><a className="logo" href="#top">newtouch.</a><span>Independent interaction study / 2026</span><a href="https://github.com/hslcrb/newtouch">Source ↗</a></footer>
 </main>;
}
