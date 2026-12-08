import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { fauntleroyPage } from "../../lib/service-area-pages/fauntleroy";

export const metadata: Metadata = areaMetadata(fauntleroyPage);

export default function Page() {
  return <ServiceAreaTemplate content={fauntleroyPage} />;
}
