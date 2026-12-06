import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { delridgePage } from "../../lib/service-area-pages/delridge";

export const metadata: Metadata = areaMetadata(delridgePage);

export default function Page() {
  return <ServiceAreaTemplate content={delridgePage} />;
}
