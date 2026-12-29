import {PageHead,Section,Cards,Cta} from "@/components/ui";
export const metadata={title:"Contact Us"};
import InquiryForm from "@/components/forms";import {contact} from "@/lib/data";
export default async function P({searchParams}:{searchParams:Promise<{service?:string}>}){const{service}=await searchParams;
const rows=[["WhatsApp",contact.whatsapp,`https://wa.me/${contact.whatsapp}`],["Business email",contact.email,`mailto:${contact.email}`],["LinkedIn",contact.linkedin,contact.linkedin],["Instagram",contact.instagram,contact.instagram]];
return <><PageHead title="Have an Idea? Let's Build Something Amazing." text="Tell us what you want to achieve."/><div className="wrap grid gap-8 py-10 lg:grid-cols-[2fr_1fr]"><InquiryForm key={service} kind="business" service={service}/><aside id="direct" className="space-y-4">{rows.map(([l,v,h])=><div key={l} className="card"><b>{l}</b><br/>{v?<a className="break-all underline" href={h}>{v}</a>:<span className="muted">To be added</span>}</div>)}<div className="card"><b>Location</b><br/>India</div></aside></div></>}
