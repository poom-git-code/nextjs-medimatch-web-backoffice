import * as gtag from "@libs/gtag";

export const useAnalytics = () => {
  return {
    event: gtag.event,
    pageView: gtag.pageView,
    isReady: gtag.isGAEnabled,
  };
};