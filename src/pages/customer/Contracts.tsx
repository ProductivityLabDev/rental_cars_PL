import { PortalPage, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { Button } from "@/components/ui/button";
import { toast } from "react-toastify";
import { cnStatus } from "@/lib/format";

export default function Page() {
  return (
    <PortalPage title="Digital Contracts" description="Agreements, signatures, and downloads."
      actions={<Button className="rounded-xl" onClick={() => toast.info("Signature pad UI (mock)")}>Sign contract</Button>}
    >
      <SimpleTable
        headers={["Contract", "Booking", "Status", "Actions"]}
        rows={[
          ["RA-10021", "bk1", <StatusPill className={cnStatus("approved")}>Signed</StatusPill>, "Download"],
          ["RA-10045", "bk2", <StatusPill className={cnStatus("pending")}>Awaiting</StatusPill>, "Review"],
        ]}
      />
    </PortalPage>
  );
}
