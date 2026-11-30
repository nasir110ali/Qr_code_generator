import React, { useEffect, useRef } from 'react';

declare global {
  interface Window {
    adsbygoogle?: unknown[];
  }
}

interface AdSenseUnitProps {
  adClient: string;
  adSlot: string;
  adFormat?: string;
  fullWidthResponsive?: boolean;
  className?: string;
}

export const AdSenseUnit: React.FC<AdSenseUnitProps> = ({
  adClient,
  adSlot,
  adFormat = 'auto',
  fullWidthResponsive = true,
  className = '',
}) => {
  const insRef = useRef<HTMLModElement | null>(null);

  useEffect(() => {
    const insEl = insRef.current;
    if (!insEl) return;

    // Prevent duplicate push calls on the same <ins> element (e.g. React StrictMode)
    if (insEl.getAttribute('data-adsbygoogle-status') || insEl.dataset.adInitialized === 'true') {
      return;
    }

    insEl.dataset.adInitialized = 'true';

    try {
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch {
      // Ignore AdSense initialization errors (e.g. adblockers)
    }
  }, [adClient, adSlot]);

  return (
    <div className={`w-full max-w-4xl mx-auto my-6 text-center overflow-hidden ${className}`}>
      {/* horizontal-top-ad */}
      <ins
        ref={insRef}
        className="adsbygoogle"
        style={{ display: 'block' }}
        data-ad-client={adClient}
        data-ad-slot={adSlot}
        data-ad-format={adFormat}
        data-full-width-responsive={fullWidthResponsive ? 'true' : 'false'}
      />
    </div>
  );
};
