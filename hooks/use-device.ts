import { useMemo } from "react";

export interface DeviceInfo {
  isMobile: boolean;
  isTablet: boolean;
  isPc: boolean;
  isIOS: boolean;
  isAndroid: boolean;
  isSSR: boolean;
}

export const getDeviceInfo = (ua?: string): DeviceInfo => {
  const userAgent =
    ua || (typeof navigator !== "undefined" ? navigator.userAgent : "");
  const isSSR = typeof window === "undefined";

  const isAndroid = /Android/i.test(userAgent);
  const isIOS = /iPhone|iPad|iPod/i.test(userAgent);
  const isMobile =
    /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
      userAgent
    );
  const isTablet =
    /(ipad|tablet|(android(?!.*mobile))|(windows(?!.*phone)(.*touch))|kindle|playbook|silk|(puffin(?!.*(IP|AP|WP))))/i.test(
      userAgent
    );
  const isPc = !isMobile && !isTablet;

  return {
    isMobile,
    isTablet,
    isPc,
    isIOS,
    isAndroid,
    isSSR,
  };
};

export function useDevice(initialUA?: string) {
  return useMemo(() => getDeviceInfo(initialUA), [initialUA]);
}
