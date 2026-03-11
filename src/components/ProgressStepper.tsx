"use client";

const STEPS = [
  { id: 1, label: "System" },
  { id: 2, label: "Cabinet" },
  { id: 3, label: "Modules" },
  { id: 4, label: "Readers" },
  { id: 5, label: "Summary" },
];

interface ProgressStepperProps {
  currentStep: number;
}

export function ProgressStepper({ currentStep }: ProgressStepperProps) {
  return (
    <nav aria-label="Progress" className="w-full">
      <ol className="flex items-center justify-between gap-2">
        {STEPS.map((step, index) => {
          const isComplete = currentStep > step.id;
          const isCurrent = currentStep === step.id;
          return (
            <li
              key={step.id}
              className={`flex-1 flex items-center ${index < STEPS.length - 1 ? "after:content-[''] after:flex-1 after:h-0.5 after:mx-2" : ""} ${
                isComplete ? "after:bg-sky-500" : "after:bg-slate-200"
              }`}
            >
              <div
                className={`flex flex-col items-center gap-1 min-w-0 ${
                  index < STEPS.length - 1 ? "flex-1" : ""
                }`}
              >
                <span
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-medium transition-colors ${
                    isComplete
                      ? "bg-sky-500 text-white"
                      : isCurrent
                        ? "bg-sky-500 text-white ring-2 ring-sky-200 ring-offset-2"
                        : "bg-slate-200 text-slate-500"
                  }`}
                >
                  {isComplete ? (
                    <svg className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  ) : (
                    step.id
                  )}
                </span>
                <span
                  className={`hidden text-xs font-medium sm:block truncate max-w-full ${
                    isCurrent ? "text-sky-600" : isComplete ? "text-slate-600" : "text-slate-400"
                  }`}
                >
                  {step.label}
                </span>
              </div>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
