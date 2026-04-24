import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyAnnouncementsClient from "./client-page";

export default async function FacultyAnnouncementsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyAnnouncementsClient />;
}

