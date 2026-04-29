import { create } from "zustand"

export type OnboardingStep = "name" | "email" | "company" | "project_type" | "budget" | "notes" | "success"

interface OnboardingState {
  step: OnboardingStep
  data: {
    name: string
    email: string
    company: string
    url: string
    project_type: string
    budget_range: string
    notes: string
  }
  setStep: (step: OnboardingStep) => void
  updateData: (data: Partial<OnboardingState["data"]>) => void
  reset: () => void
}

const initialData = {
  name: "",
  email: "",
  company: "",
  url: "",
  project_type: "",
  budget_range: "",
  notes: "",
}

export const useOnboardingStore = create<OnboardingState>((set) => ({
  step: "name",
  data: initialData,
  setStep: (step) => set({ step }),
  updateData: (data) => set((state) => ({ data: { ...state.data, ...data } })),
  reset: () => set({ step: "name", data: initialData }),
}))
