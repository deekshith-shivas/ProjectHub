import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyFeedbackHistoryClient from "./client-page";

export default async function FacultyFeedbackHistoryPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyFeedbackHistoryClient />;
}

