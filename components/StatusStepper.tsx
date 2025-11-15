import { cn } from "@/lib/utils";

export type StepStatus = "pending" | "active" | "complete";

export interface Step {
  label: string;
  status: StepStatus;
}

interface StatusStepperProps {
  steps: Step[];
}

export const StatusStepper = ({ steps }: StatusStepperProps) => (
  <div className="w-full">
    <div className="flex items-center justify-between relative">
      {steps.map((step, index) => (
        <div key={index} className="flex-1 relative">
          <div className="flex flex-col items-center">
            <p
              className={cn(
                "text-sm font-medium uppercase bg-gray-200 text-center py-2 px-3 w-full tracking-wide",
                step.status === "active" && "text-white bg-green-600 font-bold",
                step.status === "complete" && "text-green-700 font-medium",
                step.status === "pending" && "text-gray-500 font-medium"
              )}
            >
              {step.label}
            </p>
          </div>
        </div>
      ))}
    </div>
  </div>
);
