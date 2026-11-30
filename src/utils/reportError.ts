import * as Sentry from "@sentry/node";

export function reportError(error: unknown, feature: string) {
  Sentry.setTag("feature", feature);
  Sentry.captureException(error);
}