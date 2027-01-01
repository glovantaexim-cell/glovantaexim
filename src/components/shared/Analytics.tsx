'use client';

import Script from 'next/script';

export function Analytics() {
  return (
    <>
      {/* Google Analytics - Lazy loaded after page interactive */}
      <Script
        src="https://www.googletagmanager.com/gtag/js?id=G-WG7MYLJK9C"
        strategy="lazyOnload"
      />
      <Script id="google-analytics" strategy="lazyOnload">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', 'G-WG7MYLJK9C', {
            page_path: window.location.pathname,
          });
        `}
      </Script>
    </>
  );
}
