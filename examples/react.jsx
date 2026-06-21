// React example — a reusable <RentCharterWidget /> component.
//
//   npm install rentcharter-embed
//
// Then:
//   <RentCharterWidget widgetKey="YOUR_KEY" />
//
// Get your key (and customise the look) at https://rentcharter.org/for-unions

import { useEffect, useRef } from "react";
import { mount } from "rentcharter-embed";

export function RentCharterWidget({ widgetKey, baseUrl, height = 560 }) {
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const iframe = mount(el, { key: widgetKey, baseUrl, height });

    // Clean up on unmount (removes the message listener + iframe).
    return () => {
      iframe?.dispatchEvent(new Event("rentcharter:destroy"));
    };
  }, [widgetKey, baseUrl, height]);

  return <div ref={containerRef} />;
}
