"use client";

import { useId, useState } from "react";
import type { Dictionary } from "@/i18n/dictionaries/bn";
import { leadSchema } from "@/lib/leads/schema";

export type LeadType = "farmer" | "service" | "investor" | "partner" | "contact";

interface LeadFormProps {
  labels: Dictionary["forms"];
  common: Dictionary["common"];
  defaultType?: LeadType;
  /** When set, the request type is fixed (dedicated pages: investor, register…). */
  lockType?: LeadType;
  /** Verified public phone for the failure fallback; null hides the call hint. */
  phoneDisplay?: string | null;
  /** Localised centre options for the preferred-centre select. */
  centreOptions: Array<{ id: "mollapara" | "taherpur"; label: string }>;
}

type ErrorKey =
  | "name"
  | "phone"
  | "email"
  | "organisation"
  | "message"
  | "consent"
  | "village"
  | "upazila";

const ERROR_FIELD_MAP: Record<string, ErrorKey> = {
  name: "name",
  phone: "phone",
  email: "email",
  organisation: "organisation",
  message: "message",
  consent: "consent",
  village: "village",
  upazila: "upazila",
};

function newIdempotencyKey(): string {
  const c = (globalThis as { crypto?: Crypto }).crypto;
  if (c?.randomUUID) return c.randomUUID();
  if (c?.getRandomValues) {
    const bytes = new Uint8Array(16);
    c.getRandomValues(bytes);
    return [...bytes].map((b) => b.toString(16).padStart(2, "0")).join("");
  }
  return `idem-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
}

const inputClass =
  "mt-1.5 w-full rounded-lg border border-charcoal/20 bg-white px-3.5 py-3 text-base text-charcoal placeholder:text-charcoal/40 focus:border-forest";
const labelClass = "block text-sm font-semibold text-charcoal";

function requiredMark() {
  return (
    <span aria-hidden="true" className="text-forest">
      {" "}
      *
    </span>
  );
}

export function LeadForm({
  labels,
  common,
  defaultType = "contact",
  lockType,
  phoneDisplay = null,
  centreOptions,
}: LeadFormProps) {
  const uid = useId().replace(/[:]/g, "");
  const [type, setType] = useState<LeadType>(lockType ?? defaultType);
  const [values, setValues] = useState<Record<string, string>>({});
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState(newIdempotencyKey);
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<ErrorKey, string>>>({});
  const [formError, setFormError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "sending" | "success" | "failed">(
    "idle",
  );
  const [referenceId, setReferenceId] = useState<string | null>(null);

  const setValue = (field: string, value: string) => {
    if (status === "failed") {
      // Editing after a failed attempt starts a new logical submission so
      // the idempotency key cannot collide with the previous payload (409).
      setIdempotencyKey(newIdempotencyKey());
      setStatus("idle");
      setFormError(null);
    }
    setValues((prev) => ({ ...prev, [field]: value }));
  };

  const showFarmerExtras = type === "farmer";
  const showServiceExtras = type === "service";
  const needsOrganisation = type === "partner";
  const showsOrganisation = type === "partner" || type === "investor";
  const needsEmail = type === "investor";
  const needsMessage = type === "service" || type === "contact";
  const phoneRequired = type === "farmer" || type === "service" || type === "partner";

  function buildPayload(): Record<string, unknown> {
    const payload: Record<string, unknown> = {
      type,
      name: values.name?.trim() ?? "",
      consent,
      website,
      locale:
        typeof document !== "undefined" &&
        document.documentElement.lang.toLowerCase().startsWith("en")
          ? "en"
          : "bn",
      sourcePath:
        typeof window !== "undefined" ? window.location.pathname : undefined,
    };
    const put = (key: string) => {
      const v = values[key]?.trim();
      if (v) payload[key] = v;
    };
    if (phoneRequired || values.phone?.trim()) put("phone");
    if (needsEmail || values.email?.trim()) {
      payload.email = values.email?.trim() ?? "";
    }
    if (showsOrganisation && values.organisation?.trim()) {
      payload.organisation = values.organisation.trim();
    }
    if (needsOrganisation) {
      payload.organisation = values.organisation?.trim() ?? "";
    }
    if (showFarmerExtras) {
      ["village", "union", "upazila", "mainCrop", "farmSize", "preferredCentre"].forEach(
        put,
      );
      if (values.message?.trim()) payload.message = values.message.trim();
    }
    if (showServiceExtras) {
      ["village", "upazila", "preferredCentre"].forEach(put);
      payload.message = values.message?.trim() ?? "";
    }
    if (needsMessage && type === "contact") {
      payload.message = values.message?.trim() ?? "";
    }
    if (type === "investor" || type === "partner") {
      if (values.message?.trim()) payload.message = values.message.trim();
    }
    return payload;
  }

  function mapErrors(issues: Array<{ path: ReadonlyArray<PropertyKey> }>) {
    const next: Partial<Record<ErrorKey, string>> = {};
    for (const issue of issues) {
      const field = String(issue.path[0] ?? "");
      const key = ERROR_FIELD_MAP[field];
      if (key) next[key] = labels.errors[key];
    }
    return next;
  }

  function focusFirstError(errs: Partial<Record<ErrorKey, string>>) {
    const order: ErrorKey[] = [
      "name",
      "phone",
      "email",
      "organisation",
      "village",
      "upazila",
      "message",
      "consent",
    ];
    for (const key of order) {
      if (errs[key]) {
        document.getElementById(`${uid}-${key}`)?.focus();
        break;
      }
    }
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setFormError(null);
    const payload = buildPayload();
    const clientResult = leadSchema.safeParse(payload);
    if (!clientResult.success) {
      const errs = mapErrors(clientResult.error.issues);
      setFieldErrors(errs);
      focusFirstError(errs);
      setFormError(labels.errors.generic);
      return;
    }
    setFieldErrors({});
    setStatus("sending");
    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "content-type": "application/json",
          "Idempotency-Key": idempotencyKey,
        },
        body: JSON.stringify(clientResult.data),
      });
      const data = (await response.json()) as {
        success?: boolean;
        data?: { referenceCode?: string };
        error?: {
          code?: string;
          fieldErrors?: Record<string, string>;
        };
      };
      if (response.status === 201 && data.success && data.data?.referenceCode) {
        setReferenceId(data.data.referenceCode);
        setStatus("success");
        return;
      }
      if (response.status === 422 && data.error?.fieldErrors) {
        const next: Partial<Record<ErrorKey, string>> = {};
        for (const field of Object.keys(data.error.fieldErrors)) {
          const key = ERROR_FIELD_MAP[field];
          if (key) next[key] = labels.errors[key];
        }
        setFieldErrors(next);
        focusFirstError(next);
        setFormError(labels.errors.generic);
      } else if (response.status === 409) {
        setFormError(labels.errors.conflict);
        setIdempotencyKey(newIdempotencyKey());
      } else if (response.status === 503) {
        setFormError(
          phoneDisplay
            ? `${labels.errors.deliveryFailed} ${labels.errors.callFallback} ${phoneDisplay}`
            : `${labels.errors.deliveryFailed} ${labels.errors.centreFallback}`,
        );
      } else {
        setFormError(labels.errors.generic);
      }
      setStatus("failed");
    } catch {
      setFormError(
        phoneDisplay
          ? `${labels.errors.deliveryFailed} ${labels.errors.callFallback} ${phoneDisplay}`
          : `${labels.errors.deliveryFailed} ${labels.errors.centreFallback}`,
      );
      setStatus("failed");
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="rounded-2xl border border-forest/30 bg-soft p-6 sm:p-8"
      >
        <h3 className="text-xl font-bold text-charcoal">{labels.successTitle}</h3>
        <p className="mt-2 text-charcoal/80">{labels.successText}</p>
        {referenceId ? (
          <p className="mt-4 text-sm font-semibold text-forest">
            {labels.referenceLabel}:{" "}
            <span className="font-mono tracking-wide">{referenceId}</span>
          </p>
        ) : null}
      </div>
    );
  }

  const fieldId = (name: string) => `${uid}-${name}`;

  const textField = ({
    name,
    label,
    required = false,
    type: inputType = "text",
    placeholder,
    autoComplete,
  }: {
    name: string;
    label: string;
    required?: boolean;
    type?: string;
    placeholder?: string;
    autoComplete?: string;
  }) => {
    const errorKey = ERROR_FIELD_MAP[name];
    const error = errorKey ? fieldErrors[errorKey] : undefined;
    return (
      <div>
        <label htmlFor={fieldId(name)} className={labelClass}>
          {label}
          {required ? requiredMark() : null}
        </label>
        <input
          id={fieldId(name)}
          name={name}
          type={inputType}
          required={required}
          value={values[name] ?? ""}
          placeholder={placeholder}
          autoComplete={autoComplete ?? "off"}
          spellCheck={inputType === "email" ? false : undefined}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? `${fieldId(name)}-error` : undefined}
          onChange={(e) => setValue(name, e.target.value)}
          className={inputClass}
        />
        {error ? (
          <p id={`${fieldId(name)}-error`} className="mt-1.5 text-sm text-red-700">
            {error}
          </p>
        ) : null}
      </div>
    );
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-5">
      {lockType ? (
        <div>
          <span id={`${fieldId("type")}-label`} className={labelClass}>
            {labels.typeLabel}
          </span>
          <p
            aria-labelledby={`${fieldId("type")}-label`}
            className="mt-1.5 inline-flex rounded-full border border-forest/25 bg-brand-100 px-4 py-2 text-sm font-semibold text-forest-dark"
          >
            {labels.types[lockType]}
          </p>
        </div>
      ) : (
        <div>
          <label htmlFor={fieldId("type")} className={labelClass}>
            {labels.typeLabel}
            {requiredMark()}
          </label>
          <select
            id={fieldId("type")}
            name="type"
            value={type}
            onChange={(e) => {
              setType(e.target.value as LeadType);
              setIdempotencyKey(newIdempotencyKey());
              setFieldErrors({});
              setFormError(null);
            }}
            className={inputClass}
          >
            {(Object.keys(labels.types) as LeadType[]).map((key) => (
              <option key={key} value={key}>
                {labels.types[key]}
              </option>
            ))}
          </select>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        {textField({
          name: "name",
          label: labels.fields.name,
          required: true,
          autoComplete: "name",
        })}
        {textField({
          name: "phone",
          label: labels.fields.phone,
          required: phoneRequired,
          type: "tel",
          placeholder: labels.placeholders.phone,
          autoComplete: "tel",
        })}
        {textField({
          name: "email",
          label: labels.fields.email,
          required: needsEmail,
          type: "email",
          autoComplete: "email",
        })}
        {showsOrganisation
          ? textField({
              name: "organisation",
              label: labels.fields.organisation,
              required: needsOrganisation,
              autoComplete: "organization",
            })
          : null}
      </div>

      {showFarmerExtras ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {textField({
            name: "village",
            label: labels.fields.village,
            required: true,
          })}
          {textField({ name: "union", label: labels.fields.union })}
          {textField({
            name: "upazila",
            label: labels.fields.upazila,
            required: true,
          })}
          {textField({ name: "mainCrop", label: labels.fields.mainCrop })}
          {textField({
            name: "farmSize",
            label: labels.fields.farmSize,
            placeholder: labels.placeholders.farmSize,
          })}
          <div>
            <label htmlFor={fieldId("preferredCentre")} className={labelClass}>
              {labels.fields.preferredCentre}
            </label>
            <select
              id={fieldId("preferredCentre")}
              name="preferredCentre"
              value={values.preferredCentre ?? ""}
              onChange={(e) => setValue("preferredCentre", e.target.value)}
              className={inputClass}
            >
              <option value="">—</option>
              {centreOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      {showServiceExtras ? (
        <div className="grid gap-5 sm:grid-cols-2">
          {textField({ name: "village", label: labels.fields.village })}
          {textField({ name: "upazila", label: labels.fields.upazila })}
          <div>
            <label htmlFor={fieldId("preferredCentre")} className={labelClass}>
              {labels.fields.preferredCentre}
            </label>
            <select
              id={fieldId("preferredCentre")}
              name="preferredCentre"
              value={values.preferredCentre ?? ""}
              onChange={(e) => setValue("preferredCentre", e.target.value)}
              className={inputClass}
            >
              <option value="">—</option>
              {centreOptions.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
        </div>
      ) : null}

      <div>
        <label htmlFor={fieldId("message")} className={labelClass}>
          {labels.fields.message}
          {needsMessage ? requiredMark() : null}
        </label>
        <textarea
          id={fieldId("message")}
          name="message"
          rows={5}
          required={needsMessage}
          value={values.message ?? ""}
          placeholder={labels.placeholders.message}
          aria-invalid={fieldErrors.message ? true : undefined}
          aria-describedby={
            fieldErrors.message ? `${fieldId("message")}-error` : undefined
          }
          onChange={(e) => setValue("message", e.target.value)}
          className={inputClass}
        />
        {fieldErrors.message ? (
          <p id={`${fieldId("message")}-error`} className="mt-1.5 text-sm text-red-700">
            {fieldErrors.message}
          </p>
        ) : null}
      </div>

      <div>
        <label
          htmlFor={fieldId("consent")}
          className="flex items-start gap-3 text-sm text-charcoal/90"
        >
          <input
            id={fieldId("consent")}
            type="checkbox"
            checked={consent}
            onChange={(e) => {
              if (status === "failed") {
                setIdempotencyKey(newIdempotencyKey());
                setStatus("idle");
                setFormError(null);
              }
              setConsent(e.target.checked);
            }}
            aria-invalid={fieldErrors.consent ? true : undefined}
            aria-describedby={
              fieldErrors.consent ? `${fieldId("consent")}-error` : undefined
            }
            className="mt-0.5 h-5 w-5 shrink-0 accent-forest"
          />
          <span>
            {labels.fields.consent}
            {requiredMark()}
          </span>
        </label>
        {fieldErrors.consent ? (
          <p
            id={`${fieldId("consent")}-error`}
            className="mt-1.5 text-sm text-red-700"
          >
            {fieldErrors.consent}
          </p>
        ) : null}
      </div>

      <div aria-hidden="true" className="absolute -left-[9999px] top-auto h-px w-px overflow-hidden">
        <label>
          {labels.honeypotLabel}
          <input
            type="text"
            name="website"
            tabIndex={-1}
            autoComplete="off"
            value={website}
            onChange={(e) => setWebsite(e.target.value)}
          />
        </label>
      </div>

      {formError ? (
        <p role="alert" className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-800">
          {formError}
        </p>
      ) : null}

      <button
        type="submit"
        disabled={status === "sending"}
        className="min-h-12 w-full rounded-full bg-forest px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-forest-dark disabled:opacity-60 sm:w-auto"
      >
        {status === "sending" ? common.sending : common.sendRequest}
      </button>
    </form>
  );
}
