import {PageHead,Section,Cards,Cta} from "@/components/ui";
export const metadata={title:"Our Work"};
import Gallery from "@/components/gallery";
export default function P(){return <><PageHead title="Ideas, made visible." text="These are concept projects created for demonstration. They are not client work and claim no results."/><div className="wrap py-10"><Gallery/></div><Cta/></>}
