import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import {store} from '../src/store.js';
const reset=()=>fs.writeFileSync(store.file,JSON.stringify({leads:[],appointments:[]},null,2));
test('appointment creation persists an appointment and corresponding lead',()=>{
 reset();const created=store.createAppointment({name:'QA Patient',phone:'9876543210',treatment:'Consultation',preferredDate:'2026-12-01',preferredTime:'Morning',source:'Automated test'});
 const all=store.all();assert.equal(all.appointments.length,1);assert.equal(all.leads.length,1);assert.equal(all.leads[0].appointmentId,created.appointment.id);assert.equal(all.leads[0].name,'QA Patient');reset();
});
test('lead status can be updated and persisted',()=>{
 reset();const lead=store.createLead({name:'QA Lead',phone:'9876543210',interest:'Hair consultation'});const saved=store.updateLead(lead.id,{status:'Contacted'});assert.equal(saved.status,'Contacted');assert.equal(store.all().leads[0].status,'Contacted');reset();
});
