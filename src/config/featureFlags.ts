type FlagName = "enableAnalytics" | "enableDarkMode" | "enableNewDashboard";

type FeatureFlags = Record<FlagName, boolean>;

export const featureFlags: FeatureFlags = {
  enableAnalytics: false,
  enableDarkMode: true,
  enableNewDashboard: false,
};

export function isEnabled(flag: FlagName) {
  return featureFlags[flag];
}
