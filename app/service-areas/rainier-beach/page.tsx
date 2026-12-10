import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { rainier_beachPage } from "../../lib/service-area-pages/rainier-beach";

export const metadata: Metadata = areaMetadata(rainier_beachPage);

export default function Page() {
  return <ServiceAreaTemplate content={rainier_beachPage} />;
}
