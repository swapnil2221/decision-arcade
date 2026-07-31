export interface FormConfig {
  betaForm: string | null;
  feedbackForm: string | null;
  educatorForm: string | null;
  teamForm: string | null;
  caseInterestForm: string | null;
}

export function getForms(): FormConfig {
  return {
    betaForm: process.env.NEXT_PUBLIC_BETA_FORM_URL ?? null,
    feedbackForm: process.env.NEXT_PUBLIC_FEEDBACK_FORM_URL ?? null,
    educatorForm: process.env.NEXT_PUBLIC_EDUCATOR_FORM_URL ?? null,
    teamForm: process.env.NEXT_PUBLIC_TEAM_FORM_URL ?? null,
    caseInterestForm: process.env.NEXT_PUBLIC_CASE_INTEREST_FORM_URL ?? null,
  };
}

export function openForm(url: string | null): void {
  if (url) {
    window.open(url, "_blank", "noopener,noreferrer");
  } else {
    alert("This form is being prepared. Please check back shortly.");
  }
}
