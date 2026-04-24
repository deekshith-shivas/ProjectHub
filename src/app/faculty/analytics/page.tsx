import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyAnalyticsClient from "./client-page";

export default async function FacultyAnalyticsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyAnalyticsClient />;
}
