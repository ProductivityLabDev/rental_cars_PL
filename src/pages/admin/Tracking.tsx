import { PortalPage } from "@/components/shared/PortalPage";
import { BranchMap } from "@/components/shared/BranchMap";
import { branches } from "@/data/mock";

export default function Page() {
  return (
    <PortalPage title="Vehicle Tracking" description="Enterprise live map across all branches.">
      <BranchMap branches={branches} height={520} />
    </PortalPage>
  );
}
