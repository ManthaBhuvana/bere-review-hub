import type { SupabaseClient } from "@supabase/supabase-js";
import { supabase } from "@/integrations/supabase/client";

// These database functions come from supabase/newsletter-consent.sql and are not
// in the generated types yet, so they are called through an untyped client.
const db = supabase as unknown as SupabaseClient;

/**
 * The exact wording shown next to every newsletter form. It is saved with each
 * subscription as the record of what the person agreed to (DPDP Act s.6,
 * GDPR Art. 7). If you change it, the new wording is saved for new sign-ups.
 */
export const NEWSLETTER_CONSENT_TEXT =
  "I agree to receive The Venugopal Bere Educational Review by email: new issues, Monday articles, Friday Reflections and resources. I am 18 or older. I can unsubscribe at any time.";

/** Adds (or re-adds) an email with a record of the consent. Throws on failure. */
export async function subscribeToNewsletter(email: string, source: string): Promise<void> {
  const { error } = await db.rpc("subscribe", {
    p_email: email,
    p_source: source,
    p_consent_text: NEWSLETTER_CONSENT_TEXT,
  });
  if (!error) return;

  // Until supabase/newsletter-consent.sql has been run, the function does not
  // exist yet (PGRST202): fall back to the original sign-up.
  if (error.code === "PGRST202") {
    const res = await supabase.from("subscribers").insert({ email });
    // 23505 = already subscribed
    if (res.error && res.error.code !== "23505") throw res.error;
    return;
  }
  throw error;
}

/** What to tell the visitor when subscribing fails. */
export function subscribeErrorText(e: unknown): string {
  const { message = "", code = "" } = (e ?? {}) as { message?: string; code?: string };
  if (/valid email/i.test(message) || code === "23514" || code === "42501")
    return "Please check the email address, for example name@school.edu.";
  if (/too many/i.test(message))
    return "Too many sign-ups from this connection just now. Please try again in an hour.";
  return "Something went wrong. Please try again.";
}

/** One-click unsubscribe from an email link. Resolves to false if the link is not valid. */
export async function unsubscribeByToken(token: string): Promise<boolean> {
  const { data, error } = await db.rpc("unsubscribe", { p_token: token });
  if (error) throw error;
  return data === true;
}

/** Unsubscribe by typing an address. Never reveals whether the address was on the list. */
export async function unsubscribeByEmail(email: string): Promise<void> {
  const { error } = await db.rpc("unsubscribe_email", { p_email: email });
  if (error) throw error;
}
