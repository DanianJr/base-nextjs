"use client";

import { useState, useEffect } from "react";
import { MOBILE_BREAKPOINT, TABLET_BREAKPOINT } from "@/constants/device";
import { getDeviceInfo, type DeviceInfo } from "./use-device";

export function useDeviceClient() {
  const [device, setDevice] = useState<DeviceInfo>(() => getDeviceInfo());

  useEffect(() => {
    const handleResize = () => {
      setDevice((prev) => {
        const width = window.innerWidth;
        const isMobile = width < MOBILE_BREAKPOINT;
        const isTablet =
          width >= MOBILE_BREAKPOINT && width < TABLET_BREAKPOINT;
        const isPc = width >= TABLET_BREAKPOINT;

        if (
          prev.isMobile === isMobile &&
          prev.isTablet === isTablet &&
          prev.isPc === isPc
        ) {
          return prev;
        }

        return {
          ...prev,
          isMobile,
          isTablet,
          isPc,
        };
      });
    };

    window.addEventListener("resize", handleResize);
    // Initial call to handle hydration mismatch if any, although getDeviceInfo handles it mostly
    handleResize();

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return device;
}
