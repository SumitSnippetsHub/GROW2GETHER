import type { Metadata } from "next";
import { ServiceScreen, serviceMetadata } from "@/lib/renderServicePage";

export const metadata: Metadata = serviceMetadata("mobile-app-development");

export default function Page() {
  return <ServiceScreen slug="mobile-app-development" />;
}
