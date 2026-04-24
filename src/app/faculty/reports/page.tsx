import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyReportsClient from "./client-page";

export default async function FacultyReportsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyReportsClient facultyId={userId} />;
}

