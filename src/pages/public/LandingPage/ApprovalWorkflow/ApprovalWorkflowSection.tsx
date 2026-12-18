import { ApprovalWorkflowInfo } from "./ApprovalWorkflowInfo";

export function ApprovalWorkflowSection() {
  return (
    <section id="approval" className="border-y py-24">
      <div className="mx-auto max-w-4xl items-center">
        <ApprovalWorkflowInfo />
      </div>
    </section>
  );
}
