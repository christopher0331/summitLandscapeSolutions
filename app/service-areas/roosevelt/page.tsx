import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { rooseveltPage } from "../../lib/service-area-pages/roosevelt";

export const metadata: Metadata = areaMetadata(rooseveltPage);

export default function Page() {
  return <ServiceAreaTemplate content={rooseveltPage} />;
}
