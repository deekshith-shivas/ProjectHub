import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyNotificationsClient from "./client-page";

export default async function FacultyNotificationsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyNotificationsClient />;
}

