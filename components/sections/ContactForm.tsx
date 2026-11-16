"use client";

import { useId, type ReactNode } from "react";
import type { ContactFormData, FormField } from "@/types/templates.types";
import { useDummySubmit } from "@/components/ui/useDummySubmit";
import { Icon } from "@/components/ui/Icon";
import { FormSuccess, Spinner } from "@/components/ui/FormSuccess";
import { arrowClass, buttonStyles } from "@/components/ui/buttonStyles";

/** Soft form fields */
const base =
  "w-full appearance-none rounded-xl border border-[var(--color-border)] bg-[var(--color-bg-field)] px-4 text-sm text-[var(--color-heading)] outline-none transition-[border-color,box-shadow,background-color] placeholder:text-[var(--color-text-subtle)] focus:border-[var(--color-primary)] focus:bg-[var(--color-bg-main)] focus:shadow-[0_0_0_0.25rem_var(--color-primary-8)]";
const control = `${base} h-12`;

/** A field with its label above it (required ones get a star) */
const Field = ({ field, className = "", children }: { field: FormField; className?: string; children: (id: string) => ReactNode }) => {
  const id = useId();
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label htmlFor={id} className="font-heading text-sm font-semibold text-[var(--color-heading)]">
        {field.label}
        {field.required && <span className="text-[var(--color-primary)]"> *</span>}
      </label>
      {children(id)}
    </div>
  );
};

/** The website's Contact Us form (first and last name, phone, email, message) with a dummy submit */
export const ContactForm = ({ data }: { data?: ContactFormData }) => {
  const submit = useDummySubmit();
  if (!data) return null;
  const { fields } = data;

  /** a plain text input for one of the single-line fields */
  const input = (name: keyof ContactFormData["fields"], type: string, autoComplete?: string) => (
    <Field field={fields[name]}>
      {(id) => <input id={id} name={name === "firstName" ? "name" : name} type={type} required={fields[name].required} placeholder={fields[name].placeholder} autoComplete={autoComplete} className={control} />}
    </Field>
  );

  return (
    // the thank-you card floats over the foot of the form, so showing it never makes the contact card taller
    <div className="relative mt-7 flex flex-col lg:flex-1">
      {/* remounting the form (via key) after each send clears every field */}
      <form
        key={submit.round}
        onSubmit={submit.onSubmit}
        onInput={submit.onInput}
        aria-busy={submit.sending}
        // on desktop the form fills its card and the message box takes any spare height
        className="grid gap-4 sm:grid-cols-2 lg:flex-1 lg:grid-rows-[auto_auto_1fr_auto]"
      >
        {input("firstName", "text", "given-name")}
        {input("lastName", "text", "family-name")}
        {input("phone", "tel", "tel")}
        {input("email", "email", "email")}
        <Field field={fields.message} className="sm:col-span-2">
          {(id) => (
            <textarea
              id={id}
              name="message"
              required={fields.message.required}
              rows={4}
              placeholder={fields.message.placeholder}
              className={`${base} min-h-[7rem] flex-1 resize-y py-3`}
            />
          )}
        </Field>
        <div className="grid gap-3 sm:col-span-2 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-5">
          <button type="submit" disabled={submit.sending} className={`${buttonStyles.primary} hover:translate-y-0 disabled:cursor-wait disabled:opacity-80`}>
            {submit.sending ? (
              <>
                <Spinner className="size-5" />
                {data.sending}
              </>
            ) : (
              <>
                {data.button}
                <Icon name="LuArrowRight" className={arrowClass} strokeWidth={2.4} />
              </>
            )}
          </button>
          <p className="flex items-start gap-2 text-xs leading-relaxed text-[var(--color-text-subtle)]">
            <Icon name="LuLock" className="mt-0.5 size-3.5 shrink-0 text-[var(--color-primary)]" strokeWidth={2.2} />
            {data.note}
          </p>
        </div>
      </form>
      {submit.showMessage && (
        <FormSuccess
          name={submit.name}
          title={data.successTitle}
          message={data.success}
          leaving={submit.status === "leaving"}
          visibleFor={submit.visibleFor}
          onClose={submit.dismiss}
          closeLabel={data.closeLabel}
          className="!absolute inset-x-0 bottom-0 z-10 shadow-[0_1.25rem_2.5rem_-1rem_var(--color-shadow-card)]"
        />
      )}
    </div>
  );
};
