import { PortalPage } from "@/components/shared/PortalPage";
import { BranchMap } from "@/components/shared/BranchMap";
import { branches } from "@/data/mock";

export default function Page() {
  return (
    <PortalPage title="Fleet Live Map" description="Vehicle live map UI across branches.">
      <BranchMap branches={branches} height={520} />
    </PortalPage>
  );
}
