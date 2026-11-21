'use client';
import { useRef, useState } from 'react';
import Link from 'next/link';
import VideoModal from './VideoModal';
import { PROJ } from '@/lib/data';

// The hero's play button. Until you have your own showreel on YouTube, it plays your
// strongest in-house ad. To use a showreel instead, set SHOWREEL to
// { y: '<YouTube id>', t: 'Editing showreel', c: 'lf' } and change the button label.
const SHOWREEL = PROJ.find(project => project.y === '_-4noehZq8I');
const SHOWREEL_LABEL = 'Watch a sample ad';
const CARDS=[
  {id:'PzYT1kpQOms',label:'THE HOOK',c:'a',poster:'https://img.youtube.com/vi/PzYT1kpQOms/hqdefault.jpg'},
  {id:'CqfDNE7-k-U',label:'THE DETAIL',c:'b',poster:'https://img.youtube.com/vi/CqfDNE7-k-U/hqdefault.jpg'},
  {id:'fSxG9_S59F0',label:'THE STORY',c:'c',poster:'https://img.youtube.com/vi/fSxG9_S59F0/hqdefault.jpg'},
  {id:'FlMux8C-Rls',label:'THE FEELING',c:'d',poster:'https://img.youtube.com/vi/FlMux8C-Rls/hqdefault.jpg'},
  {id:'X6TkWMEiLxM',label:'THE CUT',c:'e',poster:'https://img.youtube.com/vi/X6TkWMEiLxM/hqdefault.jpg'},
  {id:'2dxQdMYQ0Xo',label:'THE DROP',c:'f',poster:'https://img.youtube.com/vi/2dxQdMYQ0Xo/hqdefault.jpg'}
];
export default function Hero(){
 const root=useRef(null); const [playing,setPlaying]=useState(false);
 const move=e=>{if(e.pointerType==='touch'||window.matchMedia('(prefers-reduced-motion: reduce)').matches||document.documentElement.dataset.motion==='paused')return;const r=e.currentTarget.getBoundingClientRect();root.current?.style.setProperty('--mx',`${(e.clientX-r.left-r.width/2)/26}px`);root.current?.style.setProperty('--my',`${(e.clientY-r.top-r.height/2)/26}px`);};
 const reset=()=>{root.current?.style.setProperty('--mx','0px');root.current?.style.setProperty('--my','0px');};
 return <section ref={root} className="playground-hero" id="home" onPointerMove={move} onPointerLeave={reset}><div className="hero-topnote"><span>NIRAJ KUMAR SHARMA<br/><b>VIDEO EDITOR AT BEASTLIFE</b></span><span>BASED IN INDIA.<br/>CREATING FOR EVERYWHERE.</span></div>
 <div className="hero-center"><h1><span className="hero-mini-label"><span className="mini-burst brand-monogram" aria-hidden="true">N</span> Video editor for D2C brands · Meta ads · UGC</span><span className="hero-headline-line"><span>Serious edits.</span></span><span className="hero-headline-line"><span>Playful <em>mind.</em></span></span></h1><p>I turn raw footage into scroll-stopping Meta ads, UGC and product videos for D2C brands and agencies. In-house editor at BeastLife, taking freelance projects worldwide.</p><div className="hero-main-actions"><Link href="/contact" className="pill-button coral-button" data-cta="hero_quote">Get a quote <span aria-hidden="true">→</span></Link><button className="hero-reel-link" type="button" onClick={()=>setPlaying(true)}><span className="small-play" aria-hidden="true"/>{SHOWREEL_LABEL}</button><Link href="/work" className="underlined-link">See all work</Link></div><p className="hero-trust">Editing for <b>BeastLife</b>, <b>Mercor</b>, <b>Anakage</b> &amp; <b>Homversity</b></p></div>
 <div className="hero-orbit" aria-hidden="true">{CARDS.map((p,i)=><div key={p.id} className={`orbit-card orbit-${p.c}`} data-orbit={i}><div className="orbit-photo" style={{backgroundImage:`url("${p.poster}")`}}/><span>{p.label}<b>0{i+1}</b></span></div>)}</div>
 
 {playing&&SHOWREEL&&<VideoModal video={SHOWREEL} onClose={()=>setPlaying(false)}/>}</section>;
}
