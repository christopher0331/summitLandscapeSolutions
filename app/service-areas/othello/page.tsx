import type { Metadata } from "next";
import { ServiceAreaTemplate } from "../../components/service-areas/service-area-template";
import { areaMetadata } from "../../lib/service-area-pages";
import { othelloPage } from "../../lib/service-area-pages/othello";

export const metadata: Metadata = areaMetadata(othelloPage);

export default function Page() {
  return <ServiceAreaTemplate content={othelloPage} />;
}
