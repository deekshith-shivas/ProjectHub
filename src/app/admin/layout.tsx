import type { ReactNode } from "react";

export const metadata = {
  title: "ProjectHub — Admin Portal",
  description: "Central control system for Academic Project Management",
};

export default function AdminLayout({ children }: { children: ReactNode }) {
  return children;
}
