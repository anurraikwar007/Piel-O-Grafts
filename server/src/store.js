import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {randomUUID} from 'node:crypto';
const dirname=path.dirname(fileURLToPath(import.meta.url));
const file=path.resolve(dirname,'../data/store.json');
const empty={leads:[],appointments:[]};
function read(){try{const parsed=JSON.parse(fs.readFileSync(file,'utf8'));return {leads:Array.isArray(parsed.leads)?parsed.leads:[],appointments:Array.isArray(parsed.appointments)?parsed.appointments:[]};}catch{return {...empty};}}
function write(data){fs.mkdirSync(path.dirname(file),{recursive:true});const temp=`${file}.${process.pid}.tmp`;fs.writeFileSync(temp,JSON.stringify(data,null,2),'utf8');fs.renameSync(temp,file);}
function makeId(prefix){return `${prefix}-${randomUUID().slice(0,8).toUpperCase()}`;}
export const store={
 file,
 all:()=>read(),
 createLead(data){const db=read();const now=new Date().toISOString();const lead={id:makeId('LEAD'),createdAt:now,date:now,owner:'Unassigned',status:'New',...data};db.leads.unshift(lead);write(db);return lead;},
 createAppointment(data){const db=read();const now=new Date().toISOString();const appointment={id:makeId('APT'),status:'New',createdAt:now,...data};const lead={id:makeId('LEAD'),name:data.name,phone:data.phone,email:data.email||'',interest:data.treatment,source:data.source||'Website booking',date:now,owner:'Unassigned',status:'New',appointmentId:appointment.id,createdAt:now};db.appointments.unshift(appointment);db.leads.unshift(lead);write(db);return {appointment,lead};},
 updateAppointment(id,patch){const db=read();const i=db.appointments.findIndex(x=>x.id===id);if(i<0)return null;db.appointments[i]={...db.appointments[i],...patch,updatedAt:new Date().toISOString()};write(db);return db.appointments[i];},
 updateLead(id,patch){const db=read();const i=db.leads.findIndex(x=>x.id===id);if(i<0)return null;db.leads[i]={...db.leads[i],...patch,updatedAt:new Date().toISOString()};write(db);return db.leads[i];}
};
