import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { whittier_heightsPage } from "../../lib/service-area-pages/whittier-heights";

export const metadata: Metadata = areaMetadata(whittier_heightsPage);

export default function Page() {
  return <ServiceAreaTemplate content={whittier_heightsPage} />;
}
