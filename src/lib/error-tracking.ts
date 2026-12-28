// Optional error tracking with Sentry (browser errors only).
//
// Off until VITE_SENTRY_DSN is set in Vercel, and always off in development.
// Privacy: no cookies, no IP-based user info, no form or request contents, no
// session replay and no visit counting. Everything after "?" or "#" is removed
// from page addresses, because it can hold preview, unsubscribe or
// password-reset tokens.
const DSN = import.meta.env.VITE_SENTRY_DSN as string | undefined;

const enabled = import.meta.env.PROD && !!DSN && typeof window !== "undefined";

/** Removes the query string and hash from every web address in a text. */
export function stripUrlSecrets(text: string): string {
  return text.replace(/((?:https?:\/\/|\/)[^\s"'?#]*)[?#][^\s"']*/g, "$1");
}

function clean<T>(value: T): T {
  if (typeof value === "string") return stripUrlSecrets(value) as T;
  if (Array.isArray(value)) return value.map(clean) as T;
  if (value && typeof value === "object" && Object.getPrototypeOf(value) === Object.prototype) {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, clean(v)])) as T;
  }
  return value;
}

let loading: Promise<typeof import("@sentry/react")> | undefined;

function load() {
  loading ??= import("@sentry/react").then((Sentry) => {
    Sentry.init({
      dsn: DSN,
      environment: "production",
      dataCollection: {
        userInfo: false,
        cookies: false,
        httpHeaders: false,
        httpBodies: [],
        urlQueryParams: false,
      },
      // Harmless: the browser skips the page fade when the tab is in the background.
      ignoreErrors: [/Transition was (aborted|skipped)/],
      integrations: (defaults) => defaults.filter((i) => i.name !== "BrowserSession"),
      beforeBreadcrumb: (crumb) => (crumb.category === "console" ? null : clean(crumb)),
      beforeSend: (event) => ({
        ...event,
        message: clean(event.message),
        request: event.request?.url ? { url: clean(event.request.url) } : undefined,
        exception: clean(event.exception),
        breadcrumbs: clean(event.breadcrumbs),
      }),
    });
    return Sentry;
  });
  return loading;
}

/** Starts error tracking. Does nothing if no DSN is set. */
export function startErrorTracking() {
  if (enabled) load().catch(() => {});
}

/** Reports an error that a React error page has already caught. */
export function reportError(error: unknown) {
  if (enabled)
    load()
      .then((Sentry) => Sentry.captureException(error))
      .catch(() => {});
}
