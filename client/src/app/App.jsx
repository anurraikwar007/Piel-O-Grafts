import React,{useEffect} from 'react';
import {Routes,Route,useLocation} from 'react-router-dom';
import gsap from 'gsap';
import {ScrollTrigger} from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import PublicLayout from '../components/layout/PublicLayout';
import Home from '../pages/public/Home';
import {HairTransplant,HairTreatments,SkinTreatments,AllTreatments,TreatmentDetail} from '../pages/public/Treatments';
import {About,Doctors,Results,Contact,Legal} from '../pages/public/InfoPages';
import Booking from '../pages/public/Booking';
import PatientPortal from '../pages/patient/PatientPortal';
import ClinicDashboard from '../pages/clinic/ClinicDashboard';
import GrowthDashboard from '../pages/growth/GrowthDashboard';
gsap.registerPlugin(ScrollTrigger);
function MotionSetup(){
 const location=useLocation();
 useEffect(()=>{
  if(window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const lenis=new Lenis({duration:1.15,smoothWheel:true,orientation:'vertical',gestureOrientation:'vertical',smoothTouch:false});
  const raf=(time)=>lenis.raf(time*1000); gsap.ticker.add(raf); gsap.ticker.lagSmoothing(0);
  lenis.on('scroll',ScrollTrigger.update);
  return()=>{lenis.destroy();gsap.ticker.remove(raf)};
 },[]);
 useEffect(()=>{
  window.scrollTo({top:0,behavior:'instant'});
  const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(reduced)return;
  const ctx=gsap.context(()=>{
   gsap.fromTo('.page-enter',{autoAlpha:0,y:18},{autoAlpha:1,y:0,duration:.55,ease:'power2.out'});
   gsap.to('.scroll-progress',{scaleX:1,ease:'none',scrollTrigger:{trigger:document.body,start:'top top',end:'bottom bottom',scrub:true}});
   const revealTargets=gsap.utils.toArray('[data-reveal]');
   revealTargets.forEach((el)=>gsap.fromTo(el,{autoAlpha:0,y:28},{autoAlpha:1,y:0,duration:.75,ease:'power3.out',scrollTrigger:{trigger:el,start:'top 88%',once:true}}));
   gsap.utils.toArray('[data-stagger]').forEach((group)=>{
    const items=group.querySelectorAll('[data-stagger-item]');
    if(items.length)gsap.fromTo(items,{autoAlpha:0,y:22},{autoAlpha:1,y:0,duration:.65,stagger:.09,ease:'power3.out',scrollTrigger:{trigger:group,start:'top 85%',once:true}});
   });
   gsap.utils.toArray('.image-reveal img').forEach((img)=>gsap.fromTo(img,{scale:1.08},{scale:1,duration:1.1,ease:'power2.out',scrollTrigger:{trigger:img,start:'top 90%',once:true}}));
   const hero=document.querySelector('.hero');
   if(hero){gsap.fromTo(hero.querySelectorAll('.hero-kicker,.hero-copy h1,.hero-desc,.hero-actions'),{autoAlpha:0,y:24},{autoAlpha:1,y:0,duration:.8,stagger:.12,ease:'power3.out',delay:.15});gsap.fromTo(hero.querySelector('.hero-visual'),{clipPath:'inset(12% 0 12% 0)',scale:.98},{clipPath:'inset(0% 0 0% 0)',scale:1,duration:1.15,ease:'power3.out',delay:.25});}
  });
  return()=>ctx.revert();
 },[location.pathname]);
 return null;
}
export default function App(){return <><div className="scroll-progress" aria-hidden="true"/><MotionSetup/><Routes><Route path="/" element={<PublicLayout><div className="page-enter"><Home/></div></PublicLayout>}/><Route path="/about" element={<PublicLayout><div className="page-enter"><About/></div></PublicLayout>}/><Route path="/doctors" element={<PublicLayout><div className="page-enter"><Doctors/></div></PublicLayout>}/><Route path="/results" element={<PublicLayout><div className="page-enter"><Results/></div></PublicLayout>}/><Route path="/contact" element={<PublicLayout><div className="page-enter"><Contact/></div></PublicLayout>}/><Route path="/book" element={<PublicLayout><div className="page-enter"><Booking/></div></PublicLayout>}/><Route path="/treatments" element={<PublicLayout><div className="page-enter"><AllTreatments/></div></PublicLayout>}/><Route path="/hair-transplant" element={<PublicLayout><div className="page-enter"><HairTransplant/></div></PublicLayout>}/><Route path="/hair-treatments" element={<PublicLayout><div className="page-enter"><HairTreatments/></div></PublicLayout>}/><Route path="/skin-treatments" element={<PublicLayout><div className="page-enter"><SkinTreatments/></div></PublicLayout>}/><Route path="/treatments/:slug" element={<PublicLayout><div className="page-enter"><TreatmentDetail/></div></PublicLayout>}/><Route path="/patient" element={<PatientPortal/>}/><Route path="/clinic" element={<ClinicDashboard/>}/><Route path="/growth" element={<GrowthDashboard/>}/><Route path="/privacy" element={<PublicLayout><div className="page-enter"><Legal kind="Privacy Policy"/></div></PublicLayout>}/><Route path="/terms" element={<PublicLayout><div className="page-enter"><Legal kind="Terms & Conditions"/></div></PublicLayout>}/><Route path="*" element={<PublicLayout><section className="section container"><h1 className="display">Page not found.</h1><a href="/">Return home ↗</a></section></PublicLayout>}/></Routes></>}
