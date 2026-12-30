import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { phinney_ridgePage } from "../../lib/service-area-pages/phinney-ridge";

export const metadata: Metadata = areaMetadata(phinney_ridgePage);

export default function Page() {
  return <ServiceAreaTemplate content={phinney_ridgePage} />;
}
