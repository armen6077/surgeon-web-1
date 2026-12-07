"use client";

import { useId, useState, type ReactNode } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useLocale, useTranslations } from "next-intl";
import { AnimatePresence, motion } from "motion/react";
import { AlertCircle, Check, Loader2 } from "lucide-react";
import {
  consultationErrorKeys,
  consultationSchema,
  contactMethods,
  procedureOptions,
  type ConsultationErrorKey,
  type ConsultationInput,
} from "@/lib/schemas/consultation";
import { easeEditorial } from "@/lib/motion";
import { Button } from "@/components/ui/Button";

type Status =
  | { state: "idle" }
  | { state: "success" }
  | { state: "error"; reason: "generic" | "not_configured" | "rate_limited" };

const defaultValues: ConsultationInput = {
  name: "",
  phone: "",
  email: "",
  procedure: "" as ConsultationInput["procedure"],
  contactMethod: "phone",
  message: "",
  company: "",
};

const fieldBase =
  "w-full border-0 border-b bg-transparent px-0 py-3 text-base text-charcoal placeholder:text-silver transition-colors duration-300 focus:border-charcoal focus:outline-none focus:ring-0";

type FieldProps = {
  id: string;
  label: string;
  requiredLabel: string;
  required?: boolean;
  error?: string;
  hint?: string;
  children: ReactNode;
};

function Field({ id, label, requiredLabel, required, error, hint, children }: FieldProps) {
  return (
    <div>
      <label htmlFor={id} className="eyebrow block text-stone">
        {label}
        {required ? (
          <>
            <span aria-hidden className="text-sand-deep"> *</span>
            <span className="sr-only"> ({requiredLabel})</span>
          </>
        ) : null}
      </label>
      {children}
      {hint && !error ? (
        <p id={`${id}-hint`} className="mt-2 text-[0.8125rem] text-stone">
          {hint}
        </p>
      ) : null}
      {error ? (
        <p id={`${id}-error`} className="mt-2 flex items-center gap-2 text-[0.8125rem] text-[#9b3b2f]">
          <AlertCircle aria-hidden className="size-3.5 shrink-0" strokeWidth={1.5} />
          {error}
        </p>
      ) : null}
    </div>
  );
}

type Props = { defaultProcedure?: ConsultationInput["procedure"] };

export function ConsultationForm({ defaultProcedure }: Props) {
  const t = useTranslations();
  const locale = useLocale();
  const uid = useId();
  const [status, setStatus] = useState<Status>({ state: "idle" });

  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors, isSubmitting },
  } = useForm<ConsultationInput>({
    resolver: zodResolver(consultationSchema),
    defaultValues: { ...defaultValues, procedure: defaultProcedure ?? defaultValues.procedure },
    mode: "onTouched",
  });

  const contactMethod = useWatch({ control, name: "contactMethod" });

  const errorText = (message?: string) => {
    if (!message) return null;
    const key = (consultationErrorKeys as readonly string[]).includes(message)
      ? (message as ConsultationErrorKey)
      : null;
    return key ? t(`form.errors.${key}`) : t("form.errorTitle");
  };

  async function onSubmit(values: ConsultationInput) {
    setStatus({ state: "idle" });
    try {
      const response = await fetch("/api/consultation", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, locale }),
      });
      if (response.ok) {
        setStatus({ state: "success" });
        reset();
        return;
      }
      const reason =
        response.status === 503 ? "not_configured" : response.status === 429 ? "rate_limited" : "generic";
      setStatus({ state: "error", reason });
    } catch {
      setStatus({ state: "error", reason: "generic" });
    }
  }

  const ids = {
    name: `${uid}-name`,
    phone: `${uid}-phone`,
    email: `${uid}-email`,
    procedure: `${uid}-procedure`,
    message: `${uid}-message`,
  };

  const describedBy = (id: string, hasError: boolean, hasHint = false) =>
    hasError ? `${id}-error` : hasHint ? `${id}-hint` : undefined;
  const borderFor = (hasError: boolean) => (hasError ? "border-[#9b3b2f]" : "border-charcoal/25");

  return (
    <div id="booking-form" className="scroll-mt-32">
      <AnimatePresence mode="wait" initial={false}>
        {status.state === "success" ? (
          <motion.div
            key="success"
            role="status"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.6, ease: easeEditorial }}
            className="border border-line bg-mist p-8 md:p-12"
          >
            <span className="flex size-12 items-center justify-center rounded-full bg-charcoal text-white">
              <Check aria-hidden className="size-5" strokeWidth={1.5} />
            </span>
            <h3 className="mt-8 text-title">{t("form.successTitle")}</h3>
            <p className="mt-4 max-w-md text-stone">{t("form.successText")}</p>
            <Button type="button" variant="outline" className="mt-10" onClick={() => setStatus({ state: "idle" })}>
              {t("form.sendAnother")}
            </Button>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="grid gap-10"
            aria-busy={isSubmitting}
          >
            <div className="grid gap-10 md:grid-cols-2">
              <Field requiredLabel={t("form.required")} id={ids.name} label={t("form.name")} required error={errorText(errors.name?.message) ?? undefined}>
                <input
                  id={ids.name}
                  type="text"
                  autoComplete="name"
                  placeholder={t("form.namePlaceholder")}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={describedBy(ids.name, Boolean(errors.name))}
                  className={`${fieldBase} ${borderFor(Boolean(errors.name))}`}
                  {...register("name")}
                />
              </Field>
              <Field requiredLabel={t("form.required")} id={ids.phone} label={t("form.phone")} required error={errorText(errors.phone?.message) ?? undefined}>
                <input
                  id={ids.phone}
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder={t("form.phonePlaceholder")}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={describedBy(ids.phone, Boolean(errors.phone))}
                  className={`${fieldBase} ${borderFor(Boolean(errors.phone))}`}
                  {...register("phone")}
                />
              </Field>
            </div>

            <Field
              requiredLabel={t("form.required")}
              id={ids.procedure}
              label={t("form.procedure")}
              required
              error={errorText(errors.procedure?.message) ?? undefined}
            >
              <select
                id={ids.procedure}
                aria-invalid={Boolean(errors.procedure)}
                aria-describedby={describedBy(ids.procedure, Boolean(errors.procedure))}
                className={`${fieldBase} ${borderFor(Boolean(errors.procedure))} cursor-pointer appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 width=%2214%22 height=%2214%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23222629%22 stroke-width=%221.5%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:14px] bg-[right_0.25rem_center] bg-no-repeat pr-8`}
                {...register("procedure")}
              >
                <option value="" disabled>
                  {t("form.procedurePlaceholder")}
                </option>
                {procedureOptions.map((p) => (
                  <option key={p} value={p}>
                    {p === "other" ? t("form.procedureOther") : t(`procedures.items.${p}.name`)}
                  </option>
                ))}
              </select>
            </Field>

            <fieldset>
              <legend className="eyebrow text-stone">
                {t("form.contactMethod")}
                <span aria-hidden className="text-sand-deep"> *</span>
                <span className="sr-only"> ({t("form.required")})</span>
              </legend>
              <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-4">
                {contactMethods.map((m) => (
                  <label
                    key={m}
                    className="relative flex min-h-12 cursor-pointer items-center justify-center border border-line px-3 text-center text-[0.875rem] text-stone transition-colors duration-300 hover:border-charcoal/40 has-[:checked]:border-charcoal has-[:checked]:bg-charcoal has-[:checked]:text-white has-[:focus-visible]:outline has-[:focus-visible]:outline-1 has-[:focus-visible]:outline-offset-4 has-[:focus-visible]:outline-charcoal"
                  >
                    <input type="radio" value={m} className="sr-only" {...register("contactMethod")} />
                    {t(`form.methods.${m}`)}
                  </label>
                ))}
              </div>
              {errors.contactMethod ? (
                <p className="mt-2 text-[0.8125rem] text-[#9b3b2f]">{errorText(errors.contactMethod.message)}</p>
              ) : null}
            </fieldset>

            <Field
              requiredLabel={t("form.required")}
              id={ids.email}
              label={t("form.email")}
              required={contactMethod === "email"}
              hint={t("form.emailHint")}
              error={errorText(errors.email?.message) ?? undefined}
            >
              <input
                id={ids.email}
                type="email"
                autoComplete="email"
                placeholder={t("form.emailPlaceholder")}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={describedBy(ids.email, Boolean(errors.email), true)}
                className={`${fieldBase} ${borderFor(Boolean(errors.email))}`}
                {...register("email")}
              />
            </Field>

            <Field requiredLabel={t("form.required")} id={ids.message} label={t("form.message")} error={errorText(errors.message?.message) ?? undefined}>
              <textarea
                id={ids.message}
                rows={4}
                placeholder={t("form.messagePlaceholder")}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={describedBy(ids.message, Boolean(errors.message))}
                className={`${fieldBase} ${borderFor(Boolean(errors.message))} resize-y`}
                {...register("message")}
              />
            </Field>

            {/* Honeypot — hidden from people and assistive tech */}
            <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
              <label>
                Company
                <input type="text" tabIndex={-1} autoComplete="off" {...register("company")} />
              </label>
            </div>

            <div aria-live="assertive">
              {status.state === "error" ? (
                <div role="alert" className="flex gap-4 border border-[#9b3b2f]/30 bg-[#9b3b2f]/5 p-5 text-[0.9375rem]">
                  <AlertCircle aria-hidden className="mt-0.5 size-5 shrink-0 text-[#9b3b2f]" strokeWidth={1.25} />
                  <div>
                    <p className="font-medium text-charcoal">{t("form.errorTitle")}</p>
                    <p className="mt-1 text-stone">
                      {status.reason === "not_configured"
                        ? t("form.errorNotConfigured")
                        : status.reason === "rate_limited"
                          ? t("form.errorRateLimited")
                          : t("form.errorText")}
                    </p>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="flex flex-col gap-6 border-t border-line pt-8 md:flex-row md:items-center md:justify-between">
              <p className="max-w-sm text-[0.8125rem] text-stone">{t("form.privacy")}</p>
              <Button type="submit" disabled={isSubmitting} className="md:min-w-56">
                {isSubmitting ? (
                  <>
                    <Loader2 aria-hidden className="size-4 animate-spin" />
                    {t("form.submitting")}
                  </>
                ) : (
                  t("form.submit")
                )}
              </Button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
