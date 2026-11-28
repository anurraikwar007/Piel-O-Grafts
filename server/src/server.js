import 'dotenv/config';
import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import {store} from './store.js';
const app=express();
const port=Number(process.env.PORT||4000);
const configured=(process.env.FRONTEND_ORIGIN||'').split(',').map(x=>x.trim()).filter(Boolean);
const allowOrigin=(origin)=>{
 if(!origin)return true;
 if(configured.includes(origin))return true;
 // Development-friendly Vite port range on loopback only; production origins must be explicitly configured.
 if(process.env.NODE_ENV!=='production'&&/^https?:\/\/(localhost|127\.0\.0\.1):(5173|5174|5175|5176|5177|5178|5179|5180|5181|5182|5183|5184|5185)$/.test(origin))return true;
 return false;
};
app.use(helmet({crossOriginResourcePolicy:{policy:'cross-origin'}}));
app.use(cors({origin(origin,cb){if(allowOrigin(origin))return cb(null,true);return cb(new Error(`CORS blocked origin: ${origin}`));},methods:['GET','POST','PATCH','OPTIONS'],allowedHeaders:['Content-Type','Authorization']}));
app.use(express.json({limit:'30kb'}));
app.get('/api/health',(_req,res)=>res.json({ok:true,service:"Piel O' Grafts API",time:new Date().toISOString()}));
app.get('/api/diagnostics',(_req,res)=>{const db=store.all();res.json({ok:true,service:"Piel O' Grafts API",storage:'json-file (development)',counts:{leads:db.leads.length,appointments:db.appointments.length},routes:{health:'GET /api/health',diagnostics:'GET /api/diagnostics',leads:'GET /api/leads',createLead:'POST /api/leads',updateLead:'PATCH /api/leads/:id',appointments:'GET /api/appointments',createAppointment:'POST /api/appointments',updateAppointment:'PATCH /api/appointments/:id'}})});
app.get('/api/leads',(_req,res)=>res.json(store.all().leads));
app.post('/api/leads',(req,res)=>{const {name,phone,interest}=req.body||{};if(!name||!phone||!interest)return res.status(400).json({error:'Name, phone and interest are required.'});if(String(name).trim().length<2||String(phone).replace(/\D/g,'').length<8)return res.status(400).json({error:'Please provide a valid name and phone number.'});const lead=store.createLead({name:String(name).trim(),phone:String(phone).trim(),email:String(req.body.email||'').trim(),interest:String(interest).trim(),source:String(req.body.source||'Website').slice(0,80),notes:String(req.body.notes||'').slice(0,1000)});res.status(201).json(lead);});
app.patch('/api/leads/:id',(req,res)=>{const allowed=['status','owner','notes'];const patch={};for(const k of allowed)if(req.body?.[k]!==undefined)patch[k]=req.body[k];if(patch.status&&!['New','Contacted','Consultation Scheduled','Consultation Completed','Follow-up Due','Converted','Lost'].includes(patch.status))return res.status(400).json({error:'Invalid lead status.'});if(!Object.keys(patch).length)return res.status(400).json({error:'No valid fields provided'});const item=store.updateLead(req.params.id,patch);if(!item)return res.status(404).json({error:'Lead not found'});res.json(item);});
app.get('/api/appointments',(_req,res)=>res.json(store.all().appointments));
app.post('/api/appointments',(req,res)=>{
 const {name,phone,treatment,preferredDate,preferredTime}=req.body||{};
 if(!name||!phone||!treatment||!preferredDate||!preferredTime)return res.status(400).json({error:'Name, phone, treatment, preferred date and preferred time are required.'});
 if(String(name).trim().length<2||String(phone).replace(/\D/g,'').length<8)return res.status(400).json({error:'Please provide a valid name and phone number.'});
 const date=new Date(`${preferredDate}T00:00:00`);if(Number.isNaN(date.valueOf()))return res.status(400).json({error:'Invalid preferred date.'});
 const {appointment,lead}=store.createAppointment({name:String(name).trim(),phone:String(phone).trim(),email:String(req.body.email||'').trim(),treatment:String(treatment).trim(),preferredMode:String(req.body.preferredMode||'Clinic visit'),preferredDate,preferredTime,notes:String(req.body.notes||'').slice(0,1000),source:String(req.body.source||'Website').slice(0,80)});
 res.status(201).json({message:'Consultation request saved. Clinic confirmation is pending.',appointment,lead});
});
app.patch('/api/appointments/:id',(req,res)=>{const allowed=['status','preferredDate','preferredTime','preferredMode','notes'];const patch={};for(const k of allowed)if(req.body?.[k]!==undefined)patch[k]=req.body[k];if(patch.status&&!['New','Confirmed','Checked-in','Completed','Cancelled','No-show','Rescheduled'].includes(patch.status))return res.status(400).json({error:'Invalid appointment status.'});if(!Object.keys(patch).length)return res.status(400).json({error:'No valid fields provided'});const item=store.updateAppointment(req.params.id,patch);if(!item)return res.status(404).json({error:'Appointment not found'});res.json(item);});
app.use((err,_req,res,_next)=>{console.error('[API error]',err.message);if(err.message.startsWith('CORS blocked'))return res.status(403).json({error:err.message});res.status(500).json({error:'Internal server error'});});
app.listen(port,'0.0.0.0',()=>console.log(`Piel O' Grafts API ready at http://127.0.0.1:${port} (health: /api/health)`));
