import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyReviewQueueClient from "./client-page";

export default async function ReviewQueuePage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");

  return <FacultyReviewQueueClient facultyId={userId} />;
}

