import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultySettingsClient from "./client-page";

export default async function FacultySettingsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultySettingsClient />;
}
