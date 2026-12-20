import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { old_ballardPage } from "../../lib/service-area-pages/old-ballard";

export const metadata: Metadata = areaMetadata(old_ballardPage);

export default function Page() {
  return <ServiceAreaTemplate content={old_ballardPage} />;
}
