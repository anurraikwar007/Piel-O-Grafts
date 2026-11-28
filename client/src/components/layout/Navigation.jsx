import React,{useState} from 'react';
import {Link,useLocation} from 'react-router-dom';
import {Menu,X,ChevronDown,ArrowUpRight} from 'lucide-react';
const nav=[{label:'Treatments',links:[['Hair Transplant','/hair-transplant'],['Hair Treatments','/hair-treatments'],['Skin Treatments','/skin-treatments'],['All Treatments','/treatments']]},{label:'The Clinic',links:[['Our Approach','/about'],['Doctors','/doctors'],['Patient Stories','/results']]},{label:'Resources',links:[['Contact','/contact'],['Patient Portal','/patient']]}];
export default function Navigation(){
 const [open,setOpen]=useState(false),[dropdown,setDropdown]=useState('');const location=useLocation();
 const close=()=>{setOpen(false);setDropdown('')};
 return <header className={`nav-shell ${open?'nav-open':''}`}>
  <div className="nav-inner container"><Link to="/" className="brand" onClick={close} aria-label="Piel O' Grafts home"><span className="brand-mark">P<span>·</span>G</span><span className="brand-name">PIEL O' GRAFTS<small>HAIR · SKIN · RESTORATION</small></span></Link>
   <nav className="desktop-nav" aria-label="Main navigation">{nav.map(item=><div className={`nav-item ${dropdown===item.label?'dropdown-open':''}`} key={item.label} onMouseEnter={()=>setDropdown(item.label)} onMouseLeave={()=>setDropdown('')}><button aria-expanded={dropdown===item.label} onClick={()=>setDropdown(dropdown===item.label?'':item.label)}>{item.label}<ChevronDown size={13}/></button>{dropdown===item.label&&<div className="nav-drop">{item.links.map(([label,path])=><Link key={path} to={path} onClick={()=>setDropdown('')} className={location.pathname===path?'active':''}>{label}<ArrowUpRight size={13}/></Link>)}</div>}</div>)}<Link className={location.pathname==='/results'?'active':''} to="/results">Results</Link></nav>
   <Link to="/book" className="nav-cta">Book consultation <ArrowUpRight size={15}/></Link><button className="menu-toggle" onClick={()=>setOpen(!open)} aria-label={open?'Close navigation':'Open navigation'} aria-expanded={open}>{open?<X/>:<Menu/>}</button>
  </div>
  <div className={`mobile-menu ${open?'mobile-menu-visible':''}`} aria-hidden={!open}>{nav.map(item=><div className="mobile-nav-group" key={item.label}><button onClick={()=>setDropdown(dropdown===item.label?'':item.label)}>{item.label}<ChevronDown size={15}/></button>{dropdown===item.label&&item.links.map(([label,path])=><Link onClick={close} to={path} key={path}>{label}</Link>)}</div>)}<Link to="/results" onClick={close}>Patient stories</Link><Link to="/book" className="mobile-book" onClick={close}>Book consultation <ArrowUpRight size={16}/></Link></div>
 </header>;
}
