"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FormCheckbox, FormField, FormSelect, FormTextarea, Honeypot } from "@/components/ui/FormField";
import {
  SERVICE_OPTIONS,
  bookingFormSchema,
  formatPhone,
  isServiceOption,
  type BookingFormInput,
  type BookingFormValues,
  type BookingResponse,
} from "@/lib/booking";
import { business } from "@/lib/content/business";
import { smsConsent } from "@/lib/content/legal";
import { cx } from "@/lib/cx";
import { BookingSuccess } from "./BookingSuccess";
import styles from "./BookingForm.module.css";

type Sent = { phone: string; reference: string };

const SEND_FAILED = "We couldn't send your request.";

function Form() {
  // One key per mount: a retry after a failed send carries the same key, so GHL can dedupe.
  const [idempotencyKey] = useState(() => crypto.randomUUID());
  const [sent, setSent] = useState<Sent | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const alertRef = useRef<HTMLDivElement>(null);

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
      name: "",
      phone: "",
      email: "",
      vehicle: "",
      service: "",
      preferredDate: "",
      message: "",
      smsConsent: false,
      website: "",
    },
  });

  // `?type=<service slug>` from a link. Read after mount so the static HTML carries the full form and hydration keeps whatever was typed.
  useEffect(() => {
    const type = new URLSearchParams(window.location.search).get("type");
    if (isServiceOption(type)) setValue("service", type);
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
      setSent({ phone: formatPhone(values.phone), reference: data.ref });
    } catch {
      setServerError(SEND_FAILED);
    }
  };

  if (sent) return <BookingSuccess phone={sent.phone} reference={sent.reference} />;

  const { phone } = business;

  return (
    <form className={styles.form} onSubmit={handleSubmit(onSubmit)} noValidate>
      {serverError ? (
        <div ref={alertRef} tabIndex={-1} role="alert" className={styles.alert}>
          <span className={cx("value", styles.alertLabel)}>Not sent</span>
          <p>
            {serverError} Call or text <a href={`tel:${phone.e164}`}>{phone.display}</a> and
            we&rsquo;ll book you in.
          </p>
        </div>
      ) : null}

      <FormField
        label="Name"
        autoComplete="name"
        error={errors.name?.message}
        {...register("name")}
      />

      <div className={styles.row}>
        <FormField
          label="Phone"
          type="tel"
          inputMode="tel"
          autoComplete="tel"
          hint="We confirm the time by text."
          error={errors.phone?.message}
          {...register("phone")}
        />
        <FormField
          label="Email"
          type="email"
          inputMode="email"
          autoComplete="email"
          hint="Optional."
          error={errors.email?.message}
          {...register("email")}
        />
      </div>

      <FormField
        label="Vehicle"
        hint="Year, make and model."
        autoComplete="off"
        error={errors.vehicle?.message}
        {...register("vehicle")}
      />

      <div className={styles.row}>
        <FormSelect
          label="Service"
          options={SERVICE_OPTIONS}
          error={errors.service?.message}
          {...register("service")}
        />
        <FormField
          label="Preferred date"
          type="date"
          hint="Optional."
          error={errors.preferredDate?.message}
          {...register("preferredDate")}
        />
      </div>

      <FormTextarea
        label="What's going on"
        hint="Symptoms, warning lights, when it started. Optional."
        error={errors.message?.message}
        {...register("message")}
      />

      <div className={cx("field", styles.consent)}>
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

      <Honeypot {...register("website")} />

      <button
        type="submit"
        className={cx("btn btn--primary btn--block", styles.submit)}
        disabled={isSubmitting}
      >
        {isSubmitting ? "Sending…" : "Send booking request"}
      </button>
      <p className={cx("meta", styles.alt)}>
        Prefer to talk? Call <a href={`tel:${phone.e164}`}>{phone.display}</a>.
      </p>
    </form>
  );
}

export const BookingForm = Form;
