"use client";

import { useState } from "react";
import { useConfiguratorStore } from "@/lib/store";
import { ProgressStepper } from "@/components/ProgressStepper";
import { Step1ChooseSystem } from "@/components/steps/Step1ChooseSystem";
import { Step2ChooseCabinet } from "@/components/steps/Step2ChooseCabinet";
import { Step3ConfigureModules } from "@/components/steps/Step3ConfigureModules";
import { Step4AccessReaders } from "@/components/steps/Step4AccessReaders";
import { Step5Summary } from "@/components/steps/Step5Summary";

const STEPS = [
  { id: 1, title: "Choose Your System", component: Step1ChooseSystem },
  { id: 2, title: "Choose Your Cabinet", component: Step2ChooseCabinet },
  { id: 3, title: "Configure Modules", component: Step3ConfigureModules },
  { id: 4, title: "Access Readers", component: Step4AccessReaders },
  { id: 5, title: "Summary & Export", component: Step5Summary },
];

export function ConfiguratorWizard() {
  const [step, setStep] = useState(1);
  const reset = useConfiguratorStore((s) => s.reset);
  const applyPreset = useConfiguratorStore((s) => s.applyPreset);

  const current = STEPS[step - 1];
  const StepComponent = current.component;

  const canProceed = () => {
    if (step === 1) return true;
    if (step === 2) return useConfiguratorStore.getState().cabinet != null;
    return true;
  };

  return (
    <div className="min-h-screen bg-grid-pattern">
      <header className="border-b border-slate-200 bg-white/80 backdrop-blur">
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-xl font-bold text-slate-900">KeyWatcher® Configurator</h1>
            <p className="text-sm text-slate-500">Design your key control system</p>
          </div>
          <div className="flex gap-2">
            {step > 1 && (
              <button
                type="button"
                onClick={() => setStep((s) => s - 1)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
              >
                Back
              </button>
            )}
            <button
              type="button"
              onClick={() => {
                reset();
                setStep(1);
              }}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
              Start Over
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        <div className="mb-8">
          <ProgressStepper currentStep={step} />
        </div>

        <div className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900">{current.title}</h2>
        </div>

        {/* Presets - show on step 1 or 2 */}
        {(step === 1 || step === 2) && (
          <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-200">
            <p className="text-sm font-medium text-slate-700 mb-2">Quick start:</p>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => {
                  applyPreset("popular");
                  setStep(3);
                }}
                className="px-3 py-1.5 rounded-lg bg-sky-100 text-sky-700 text-sm font-medium hover:bg-sky-200 transition-colors"
              >
                Popular setup (2 modules)
              </button>
              <button
                type="button"
                onClick={() => {
                  applyPreset("minimal");
                  setStep(3);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-300 transition-colors"
              >
                Minimal (1 module)
              </button>
              <button
                type="button"
                onClick={() => {
                  applyPreset("maximal");
                  setStep(3);
                }}
                className="px-3 py-1.5 rounded-lg bg-slate-200 text-slate-700 text-sm font-medium hover:bg-slate-300 transition-colors"
              >
                Maximal (9 modules)
              </button>
            </div>
          </div>
        )}

        <div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8 shadow-sm">
          <StepComponent />
        </div>

        {step < 5 && (
          <div className="mt-8 flex justify-end">
            <button
              type="button"
              onClick={() => setStep((s) => s + 1)}
              disabled={!canProceed()}
              className="px-6 py-3 rounded-lg bg-sky-500 text-white font-semibold hover:bg-sky-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              Continue
            </button>
          </div>
        )}
      </main>

      <footer className="mt-16 py-6 border-t border-slate-200 text-center text-sm text-slate-500">
        Morse Watchmans Incorporated · Key Management Systems
      </footer>
    </div>
  );
}
