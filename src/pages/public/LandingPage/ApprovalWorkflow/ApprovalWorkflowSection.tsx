import { ApprovalWorkflowInfo } from "./ApprovalWorkflowInfo";
import { CostReviewQueueCard } from "./CostReviewQueueCard";
import { type CostReview } from "./CostReviewItem";

const costs: CostReview[] = [
  {
    name: "Concrete foundation",
    meta: "Building material · Step 2",
    value: "$18,400",
    status: "Pending",
  },
  {
    name: "Structure crew",
    meta: "Labor · Step 3",
    value: "$9,250",
    status: "Approved",
  },
  {
    name: "Property tax 2026",
    meta: "Tax · Property",
    value: "$2,100",
    status: "Rejected",
  },
];

export function ApprovalWorkflowSection() {
  return (
    <section id="approval" className="border-y py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-2">
        <ApprovalWorkflowInfo />
        <CostReviewQueueCard projectName="Horizon Towers" costs={costs} />
      </div>
    </section>
  );
}
