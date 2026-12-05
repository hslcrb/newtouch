"use client";
import {useEffect,useRef,useState} from "react";
import gsap from "gsap";
import {Play} from "lucide-react";
const initial="M70 200 C130 30 270 290 360 145 S510 30 570 115";
function randomArt(){const n=(a,b)=>Math.round(a+Math.random()*(b-a));return "M70 200 C"+n(90,180)+" "+n(20,100)+" "+n(220,310)+" "+n(175,275)+" "+n(330,390)+" "+n(100,180)+" S"+n(450,530)+" "+n(30,240)+" 570 115";}
export default function MotionLab(){
 const line=useRef(null),cursor=useRef(null);
 const [art,setArt]=useState({d:initial,n:1});
 useEffect(()=>{
  const path=line.current,mark=cursor.current,total=path.getTotalLength(),state={p:0},mm=gsap.matchMedia();
  const draw=()=>{const p=path.getPointAtLength(total*state.p);mark.setAttribute("transform","translate("+p.x+" "+p.y+")");};
  mm.add("(prefers-reduced-motion: no-preference)",()=>{const tween=gsap.fromTo(state,{p:0},{p:1,duration:2.4,ease:"power2.inOut",onUpdate:draw});return()=>tween.kill();});
  mm.add("(prefers-reduced-motion: reduce)",()=>{state.p=1;draw();});
  return()=>mm.revert();
 },[art]);
 return <div className="lab"><div className="bar"><span className="lights">● ● ●</span><span>newtouch / motion study</span><span>DEMO</span></div>
 <svg viewBox="0 0 640 285" role="img" aria-label="곡선 궤적을 따라 움직이는 장식용 포인터">
 <defs><pattern id="grid" width="24" height="24" patternUnits="userSpaceOnUse"><circle cx="1" cy="1" r="1" fill="#9af0c9" opacity=".25"/></pattern></defs><rect width="640" height="285" fill="url(#grid)"/>
 <circle cx="320" cy="143" r="90" fill="none" stroke="#477963" strokeDasharray="3 8"/><circle cx="320" cy="143" r="56" fill="#21493b" stroke="#8ddcb6"/>
 <path d="M300 143 L314 158 L343 128" stroke="#dfff75" fill="none" strokeWidth="5" strokeLinecap="round"/>
 <path ref={line} d={art.d} fill="none" stroke="#b8f49a" strokeWidth="2.5" strokeDasharray="5 6"/>
 <circle cx="70" cy="200" r="6" fill="#9af0c9"/><circle cx="570" cy="115" r="8" fill="#dcff72"/><circle cx="570" cy="115" r="20" fill="none" stroke="#dcff72" opacity=".5"/>
 <g ref={cursor} transform="translate(70 200)" aria-hidden="true"><circle r="22" fill="#dfff75" opacity=".18"/><path d="M0 0 L8 27 L14 15 L27 10 Z" fill="#eaff86" stroke="#12382c" strokeWidth="2"/></g>
 <text x="20" y="26" fill="#a2c4b5" fontSize="11" fontFamily="monospace">VISUAL PATH / {art.n}</text><text x="20" y="265" fill="#a2c4b5" fontSize="10" fontFamily="monospace">ILLUSTRATION ONLY</text>
 </svg><div className="labfoot"><div><b>Motion playground</b><small>그래픽 시연 · 실제 OS 포인터와 분리</small></div><button aria-label="새로운 곡선 재생" onClick={()=>{const d=randomArt();setArt(prev=>({d,n:prev.n+1}));}}><Play size={18}/></button></div></div>;
}
