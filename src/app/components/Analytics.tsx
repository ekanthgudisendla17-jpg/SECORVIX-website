"use client";

import Script from "next/script";
import { useSyncExternalStore } from "react";
import { gaMeasurementId, siteUrl } from "../lib/site";

const noSubscribe = () => () => {};

// Google Analytics 4. Loads only on the live domain, so GoDaddy Preview and
// local visits are not counted, and only once gaMeasurementId is filled in.
export default function Analytics() {
  const isLive = useSyncExternalStore(
    noSubscribe,
    () => window.location.hostname.replace(/^www\./, "") === new URL(siteUrl).hostname,
    () => false,
  );

  if (!gaMeasurementId || !isLive) return null;

  return (
    <>
      <Script id="ga-init">
        {`window.dataLayer = window.dataLayer || [];
window.gtag = function gtag(){dataLayer.push(arguments);};
gtag('js', new Date());
gtag('config', '${gaMeasurementId}');`}
      </Script>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${gaMeasurementId}`} />
    </>
  );
}
