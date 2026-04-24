import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyStudentsClient from "./client-page";

export default async function FacultyStudentsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyStudentsClient facultyId={userId} />;
}

