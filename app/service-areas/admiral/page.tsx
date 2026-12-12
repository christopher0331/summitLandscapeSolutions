import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { admiralPage } from "../../lib/service-area-pages/admiral";

export const metadata: Metadata = areaMetadata(admiralPage);

export default function Page() {
  return <ServiceAreaTemplate content={admiralPage} />;
}
