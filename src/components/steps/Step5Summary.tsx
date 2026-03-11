"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { useConfiguratorStore } from "@/lib/store";
import { ACCESS_READERS } from "@/lib/types";
import { CabinetVisual } from "@/components/CabinetVisual";

const leadSchema = z.object({
  name: z.string().min(2, "Name is required"),
  email: z.string().email("Valid email required"),
  company: z.string().optional(),
  phone: z.string().optional(),
  comments: z.string().optional(),
});

type LeadFormData = z.infer<typeof leadSchema>;

export function Step5Summary() {
  const state = useConfiguratorStore();
  const [submitStatus, setSubmitStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LeadFormData>({
    resolver: zodResolver(leadSchema),
  });

  const configForPdf = {
    system: state.system,
    cabinet: state.cabinet,
    slots: state.slots,
    accessReader: state.accessReader,
  };

  const handlePrintPDF = async () => {
    const res = await fetch("/api/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(configForPdf),
    });
    if (!res.ok) throw new Error("PDF generation failed");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "keywatcher-configuration.pdf";
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleEmailPDF = async () => {
    const res = await fetch("/api/pdf", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(configForPdf),
    });
    if (!res.ok) throw new Error("PDF generation failed");
    const blob = await res.blob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "keywatcher-configuration.pdf";
    a.click();
    URL.revokeObjectURL(url);
    window.location.href = `mailto:?subject=KeyWatcher%20Configuration&body=Please%20find%20your%20configuration%20attached.`;
  };

  const onSubmit = async (data: LeadFormData) => {
    setSubmitStatus("loading");
    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          configuration: {
            system: state.system,
            cabinet: state.cabinet,
            modules: state.slots,
            accessReader: state.accessReader,
          },
        }),
      });
      const json = await res.json();
      if (json.success) setSubmitStatus("success");
      else setSubmitStatus("error");
    } catch {
      setSubmitStatus("error");
    }
  };

  const readerLabel = ACCESS_READERS.find((r) => r.type === state.accessReader)?.label ?? state.accessReader;
  const moduleCount = state.slots.filter(Boolean).length;

  return (
    <div className="space-y-8">
      <p className="text-slate-600 text-sm bg-sky-50 p-4 rounded-lg border border-sky-100">
        Your system is ready. Add your details below to receive a copy or have our team contact you.
      </p>

      <div className="grid lg:grid-cols-2 gap-8">
        <div>
          <div className="flex justify-center mb-6">
            <CabinetVisual />
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-6 space-y-2">
            <p className="font-semibold text-slate-900">
              {state.cabinet?.label ?? "—"} · {moduleCount} module{moduleCount !== 1 ? "s" : ""}
            </p>
            {state.cabinet && (
              <p className="text-sm text-slate-600">
                Dimensions: {state.cabinet.width}" × {state.cabinet.height}" [{Math.round(state.cabinet.width * 2.54)}cm × {Math.round(state.cabinet.height * 2.54)}cm]
              </p>
            )}
            <p className="text-sm text-slate-600">Access: {readerLabel}</p>
          </div>

          <div className="flex flex-wrap gap-3 mt-6">
            <button
              type="button"
              onClick={handlePrintPDF}
              className="px-5 py-2.5 rounded-lg bg-sky-500 text-white font-medium hover:bg-sky-600 transition-colors"
            >
              Print / Download PDF
            </button>
            <button
              type="button"
              onClick={handleEmailPDF}
              className="px-5 py-2.5 rounded-lg border-2 border-slate-300 text-slate-700 font-medium hover:bg-slate-50 transition-colors"
            >
              Email me my system
            </button>
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h3 className="font-semibold text-slate-900 mb-4">Contact us</h3>
          {submitStatus === "success" ? (
            <div className="text-green-600 font-medium">
              Thank you! We will follow up shortly.
            </div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Name *</label>
                <input
                  {...register("name")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="Your name"
                />
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Email *</label>
                <input
                  {...register("email")}
                  type="email"
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="you@company.com"
                />
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>}
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Company</label>
                <input
                  {...register("company")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="Company name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Phone</label>
                <input
                  {...register("phone")}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="Phone number"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Comments</label>
                <textarea
                  {...register("comments")}
                  rows={3}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-slate-900 focus:ring-2 focus:ring-sky-500 focus:border-sky-500"
                  placeholder="Questions or special requirements..."
                />
              </div>
              {submitStatus === "error" && (
                <p className="text-red-500 text-sm">Something went wrong. Please try again.</p>
              )}
              <button
                type="submit"
                disabled={submitStatus === "loading"}
                className="w-full px-5 py-3 rounded-lg bg-slate-900 text-white font-medium hover:bg-slate-800 disabled:opacity-50 transition-colors"
              >
                {submitStatus === "loading" ? "Sending..." : "Send to Morse Watchmans"}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
