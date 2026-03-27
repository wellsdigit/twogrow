export type NavItem = {
  label: string;
  href: string;
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Dashboard", href: "/(dashboard)" },
  { label: "Sign in", href: "/(auth)/signin" },
];
