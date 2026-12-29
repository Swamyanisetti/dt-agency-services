import {PageHead,Section,Cards,Cta} from "@/components/ui";
export const metadata={title:"Careers"};
import InquiryForm from "@/components/forms";import {jobs} from "@/lib/data";
export default function P(){return <><PageHead title="Grow your career while we grow." text="We welcome applications for paid internships and employment."/>
<Section title="Why join DT Agency Services?"><Cards items={[["Real responsibility","Contribute early at a growing startup."],["Cross-discipline learning","Work alongside development, design and marketing."],["Paid internships","Stipend and duration are confirmed in writing."]]}/></Section>
<Section title="Open positions and requirements"><Cards items={jobs.map(([r,type,req])=>[r,`${type}. ${req}.`])}/></Section><Section title="Apply now"><InquiryForm kind="career"/></Section></>}
