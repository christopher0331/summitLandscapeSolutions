import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { loyal_heightsPage } from "../../lib/service-area-pages/loyal-heights";

export const metadata: Metadata = areaMetadata(loyal_heightsPage);

export default function Page() {
  return <ServiceAreaTemplate content={loyal_heightsPage} />;
}
