import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { hillman_cityPage } from "../../lib/service-area-pages/hillman-city";

export const metadata: Metadata = areaMetadata(hillman_cityPage);

export default function Page() {
  return <ServiceAreaTemplate content={hillman_cityPage} />;
}
