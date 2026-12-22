import ICAL from 'ical.js';
const feed = 'https://calendar.google.com/calendar/ical/44087a24d4979d2604e6b5f2468556a0c8f014bc0ed1326e7d7cac6cad84f103%40group.calendar.google.com/public/basic.ics';
const zone='America/Los_Angeles';
const dateFmt=new Intl.DateTimeFormat('en-CA',{timeZone:zone,year:'numeric',month:'2-digit',day:'2-digit'});
const timeFmt=new Intl.DateTimeFormat('en-US',{timeZone:zone,hour:'numeric',minute:'2-digit'});
function localDay(t){if(t.isDate||t.zone===ICAL.Timezone.localTimezone)return t.toString().slice(0,10);const p=Object.fromEntries(dateFmt.formatToParts(t.toJSDate()).map(v=>[v.type,v.value]));return p.year+'-'+p.month+'-'+p.day;}
function localTime(t){if(t.isDate)return '';if(t.zone===ICAL.Timezone.localTimezone){return new Intl.DateTimeFormat('en-US',{timeZone:'UTC',hour:'numeric',minute:'2-digit'}).format(new Date(Date.UTC(t.year,t.month-1,t.day,t.hour,t.minute)));}return timeFmt.format(t.toJSDate());}
function parseEvents(raw){
 const cal=new ICAL.Component(ICAL.parse(raw)); for(const v of cal.getAllSubcomponents('vtimezone')){ICAL.TimezoneService.register(new ICAL.Timezone(v));}
 const parts=cal.getAllSubcomponents('vevent'), exceptions=new Map(), events=[], seen=new Set();
 for(const p of parts){if(p.hasProperty('recurrence-id')){const uid=p.getFirstPropertyValue('uid');if(!exceptions.has(uid))exceptions.set(uid,[]);exceptions.get(uid).push(p);}}
 function add(item,start,end){
  const c=item.component;if(c.getFirstPropertyValue('status')==='CANCELLED'||c.getFirstPropertyValue('class')==='PRIVATE'||c.getFirstPropertyValue('class')==='CONFIDENTIAL')return;
  const title=String(item.summary||'').trim();if(!title||!start||!end)return;
  const s=localDay(start);let e=localDay(end);
  if(start.isDate&&end.isDate&&e>s){const dt=new Date(e+'T00:00:00Z');dt.setUTCDate(dt.getUTCDate()-1);e=dt.toISOString().slice(0,10);}
  if(s>'2027-12-31'||e<'2027-01-01')return;
  const startTime=localTime(start),endTime=localTime(end),key=[item.uid,s,e,startTime,title].join('|');if(seen.has(key))return;seen.add(key);
  events.push({title,start:s,end:e,allDay:start.isDate,startTime,endTime});
 }
 for(const p of parts){if(p.hasProperty('recurrence-id'))continue;const ev=new ICAL.Event(p); if(!ev.startDate)continue;
  if(!ev.isRecurring()){add(ev,ev.startDate,ev.endDate);continue;}
  for(const ex of exceptions.get(ev.uid)||[])ev.relateException(new ICAL.Event(ex));
  const it=ev.iterator();let d,count=0;while((d=it.next())&&count++<20000){if(localDay(d)>'2028-01-02')break;const details=ev.getOccurrenceDetails(d);add(details.item,details.startDate,details.endDate);}
  for(const ex of exceptions.get(ev.uid)||[]){const instance=new ICAL.Event(ex);if(instance.startDate)add(instance,instance.startDate,instance.endDate);}
 }
 return events.sort((a,b)=>a.start.localeCompare(b.start)||Number(b.allDay)-Number(a.allDay)||a.title.localeCompare(b.title));
}
export async function GET(){try{
 const result=await fetch(feed,{signal:AbortSignal.timeout(12000),headers:{accept:'text/calendar'}});
 if(!result.ok)throw new Error('Public calendar response '+result.status);
 const raw=await result.text();if(!raw.startsWith('BEGIN:VCALENDAR'))throw new Error('Invalid calendar response');
 const events=parseEvents(raw);
 return Response.json({events,updatedAt:new Date().toISOString()},{headers:{'Cache-Control':'public, max-age=60, s-maxage=300, stale-while-revalidate=600'}});
 }catch(e){console.error('Calendar feed unavailable:',e.message);return Response.json({error:'Calendar events are temporarily unavailable.'},{status:503,headers:{'Cache-Control':'no-store'}});}
}
