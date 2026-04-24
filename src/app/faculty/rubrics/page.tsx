import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyRubricsClient from "./client-page";

export default async function FacultyRubricsPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyRubricsClient facultyId={userId} />;
}

