import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyDepartmentClient from "./client-page";

export default async function FacultyDepartmentPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyDepartmentClient facultyId={userId} />;
}

