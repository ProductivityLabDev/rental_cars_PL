import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { PortalPage, SimpleTable, StatusPill } from "@/components/shared/PortalPage";
import { cnStatus } from "@/lib/format";
import { toast } from "react-toastify";

export default function Page() {
  const [files, setFiles] = useState<string[]>([]);
  const onDrop = useCallback((accepted: File[]) => {
    setFiles((f) => [...f, ...accepted.map((a) => a.name)]);
    toast.success("Document uploaded (mock)");
  }, []);
  const { getRootProps, getInputProps, isDragActive } = useDropzone({ onDrop });

  return (
    <PortalPage title="Identity Verification" description="Upload license, passport, or national ID.">
      <div {...getRootProps()} className="cursor-pointer rounded-2xl border border-dashed bg-muted/40 p-10 text-center">
        <input {...getInputProps()} />
        <p className="font-medium">{isDragActive ? "Drop files here" : "Drag & drop documents or click to upload"}</p>
        <p className="mt-2 text-sm text-muted-foreground">Selfie verification placeholder included.</p>
      </div>
      {files.length > 0 && (
        <ul className="text-sm text-muted-foreground">{files.map((f) => <li key={f}>{f}</li>)}</ul>
      )}
      <SimpleTable
        headers={["Document", "Status", "Expiry"]}
        rows={[
          ["Driver License", <StatusPill className={cnStatus("approved")}>Approved</StatusPill>, "2028-04-12"],
          ["Passport", <StatusPill className={cnStatus("pending")}>Pending</StatusPill>, "2030-01-01"],
          ["Selfie check", <StatusPill className={cnStatus("approved")}>Approved</StatusPill>, "—"],
        ]}
      />
    </PortalPage>
  );
}
