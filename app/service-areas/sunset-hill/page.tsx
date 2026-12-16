import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { sunset_hillPage } from "../../lib/service-area-pages/sunset-hill";

export const metadata: Metadata = areaMetadata(sunset_hillPage);

export default function Page() {
  return <ServiceAreaTemplate content={sunset_hillPage} />;
}
