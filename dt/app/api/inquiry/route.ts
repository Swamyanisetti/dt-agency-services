const reply=(message:string,status=200)=>Response.json({message},{status});
export async function POST(req:Request){
const d=await req.formData().catch(()=>null);if(!d)return reply("Invalid request.",400);
if(d.get("website"))return reply("Invalid request.",400);
const career=d.get("kind")==="career";const keys=career?["name","email","phone","position","skills","experience","url"]:["name","email","service","budget","description"];
const get=(k:string)=>String(d.get(k)??"").trim().slice(0,3000);
if(keys.some(k=>!get(k))||!/^\S+@\S+\.\S+$/.test(get("email")))return reply("Fill in every required field with a valid email.",400);
const file=d.get("resume");let attachments;
if(career){if(!(file instanceof File)||!/\.(pdf|docx?)$/i.test(file.name)||!file.size||file.size>3*1024*1024)return reply("Attach a PDF or Word resume up to 3 MB.",400);
attachments=[{filename:file.name,content:Buffer.from(await file.arrayBuffer()).toString("base64")}]}
const{RESEND_API_KEY:key,INQUIRY_TO:to,INQUIRY_FROM:from}=process.env;
if(!key||!to||!from)return reply("Not sent: online submission is not set up yet. Please use another contact option.",503);
const res=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${key}`,"Content-Type":"application/json"},body:JSON.stringify({from,to,reply_to:get("email"),subject:career?"New job application":"New business inquiry",text:[...keys,"company"].map(k=>`${k}: ${get(k)}`).join("\n"),attachments})});
return res.ok?reply("Sent. Thank you, we have your details."):reply("Not sent. Please try again later.",502)}
