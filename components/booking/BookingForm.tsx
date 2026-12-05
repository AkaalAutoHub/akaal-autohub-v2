"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { AlertCircle, ArrowRight } from "lucide-react";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { useForm } from "react-hook-form";
import { FormCheckbox, FormField, FormSelect, FormTextarea, Honeypot } from "@/components/ui/FormField";
import { trackBooking } from "@/lib/analytics";
import {
  SERVICE_OPTIONS,
  TIME_WINDOWS,
  bookingFormSchema,
  isServiceOption,
  shopToday,
  type BookingFormInput,
  type BookingFormValues,
  type BookingResponse,
} from "@/lib/booking";
import { business } from "@/lib/content/business";
import { smsConsent } from "@/lib/content/legal";
import { cx } from "@/lib/cx";
import { BookingSuccess } from "./BookingSuccess";
import styles from "./BookingForm.module.css";

const SEND_FAILED = "We couldn't send your request.";

// The page is prerendered, so "today" only exists in the browser.
const noSubscription = () => () => {};
const noDate = () => undefined;

/**
 * Maple's booking form, section for section: vehicle, service & timing, contact,
 * anything else. The SMS consent box is the one addition, because Akaal confirms
 * by text through GoHighLevel and needs express consent first.
 */
export function BookingForm() {
  // One key per mount: a retry after a failed send carries the same key, so GHL can dedupe.
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [reference, setReference] = useState<string | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);
  const today = useSyncExternalStore(noSubscription, shopToday, noDate);

  useEffect(() => {
    if (serverError) alertRef.current?.focus();
  }, [serverError]);

  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm<BookingFormInput, unknown, BookingFormValues>({
    resolver: zodResolver(bookingFormSchema),
    defaultValues: {
      vehicleMake: "",
      vehicleModel: "",
      vehicleNotes: "",
      service: SERVICE_OPTIONS[0].value,
      preferredDate: "",
      preferredTimeWindow: "flexible",
      name: "",
      phone: "",
      email: "",
      notes: "",
      smsConsent: false,
      website: "",
    },
  });

  // `?service=<slug>` preselects a service. Read after mount so the static HTML carries the full form.
  useEffect(() => {
    const service = new URLSearchParams(window.location.search).get("service");
    if (isServiceOption(service)) setValue("service", service);
  }, [setValue]);

  const onSubmit = async (values: BookingFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/book", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...values, idempotencyKey }),
      });
      const data = (await res.json().catch(() => null)) as BookingResponse | null;
      if (!res.ok || !data || !data.ok) {
        setServerError(data && !data.ok && data.error ? data.error : SEND_FAILED);
        return;
      }
      trackBooking(values.service, data.ref);
      setReference(data.ref);
    } catch {
      setServerError(SEND_FAILED);
    }
  };

  if (reference) return <BookingSuccess reference={reference} />;

  const { phone } = business;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      <fieldset className={styles.group}>
        <legend className={cx("eyebrow eyebrow--bare", styles.legend)}>01 · Vehicle</legend>
        <div className={styles.three}>
          <FormField
            label="Year"
            type="number"
            inputMode="numeric"
            placeholder="2020"
            error={errors.vehicleYear?.message}
            {...register("vehicleYear", { valueAsNumber: true })}
          />
          <FormField
            label="Make"
            placeholder="Toyota"
            error={errors.vehicleMake?.message}
            {...register("vehicleMake")}
          />
          <FormField
            label="Model"
            placeholder="Tacoma"
            error={errors.vehicleModel?.message}
            {...register("vehicleModel")}
          />
        </div>
        <FormField
          label="Trim or notes"
          optional
          placeholder="TRD Pro · 3.5L V6 · lifted"
          error={errors.vehicleNotes?.message}
          {...register("vehicleNotes")}
        />
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={cx("eyebrow eyebrow--bare", styles.legend)}>02 · Service &amp; timing</legend>
        <FormSelect
          label="Service"
          options={SERVICE_OPTIONS}
          error={errors.service?.message}
          {...register("service")}
        />
        <div className={styles.two}>
          <FormField
            label="Preferred date"
            type="date"
            min={today}
            error={errors.preferredDate?.message}
            {...register("preferredDate")}
          />
          <FormSelect
            label="Time window"
            options={TIME_WINDOWS}
            error={errors.preferredTimeWindow?.message}
            {...register("preferredTimeWindow")}
          />
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={cx("eyebrow eyebrow--bare", styles.legend)}>03 · Contact</legend>
        <FormField
          label="Name"
          autoComplete="name"
          placeholder="First and last"
          error={errors.name?.message}
          {...register("name")}
        />
        <div className={styles.two}>
          <FormField
            label="Phone"
            type="tel"
            autoComplete="tel"
            placeholder="306 555 0199"
            error={errors.phone?.message}
            {...register("phone")}
          />
          <FormField
            label="Email"
            type="email"
            autoComplete="email"
            placeholder="you@email.com"
            error={errors.email?.message}
            {...register("email")}
          />
        </div>
      </fieldset>

      <fieldset className={styles.group}>
        <legend className={cx("eyebrow eyebrow--bare", styles.legend)}>04 · Anything else</legend>
        <FormTextarea
          label="Notes"
          optional
          rows={5}
          placeholder="Symptoms, warning lights, when it started, drop-off time, etc."
          error={errors.notes?.message}
          {...register("notes")}
        />
        <div className={styles.consent}>
          <FormCheckbox
            label={smsConsent}
            error={errors.smsConsent?.message}
            {...register("smsConsent")}
          />
          <p className={cx("caption", styles.consentNote)}>
            Message frequency varies. Message and data rates may apply. Reply STOP to opt out or HELP
            for assistance. <Link href="/privacy">Privacy Policy</Link>.
          </p>
        </div>
      </fieldset>

      <Honeypot {...register("website")} />

      {serverError ? (
        <div ref={alertRef} tabIndex={-1} role="alert" className={styles.alert}>
          <AlertCircle size={18} strokeWidth={1.5} aria-hidden="true" />
          <p>
            {serverError} Call or text <a href={`tel:${phone.e164}`}>{phone.display}</a> and
            we&rsquo;ll book you in.
          </p>
        </div>
      ) : null}

      <div className={styles.foot}>
        <span className={cx("meta", styles.footNote)}>
          No payment now · We confirm by phone, text or email
        </span>
        <button
          type="submit"
          className={cx("btn btn--primary btn--lg", styles.submit)}
          disabled={isSubmitting}
        >
          {isSubmitting ? "Sending…" : "Submit request"}
          {isSubmitting ? null : <ArrowRight size={16} strokeWidth={1.5} aria-hidden="true" />}
        </button>
      </div>
    </form>
  );
}
