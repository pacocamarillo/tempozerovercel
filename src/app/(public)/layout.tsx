import { organizationFromRequestHost } from "@/lib/tenant";
import { PublicChrome } from "./chrome";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const organization = await organizationFromRequestHost();
  return <PublicChrome organizationName={organization?.name ?? "TempoZero"}>{children}</PublicChrome>;
}
