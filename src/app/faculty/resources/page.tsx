import { getSession, isFaculty } from "@/lib/auth";
import { redirect } from "next/navigation";
import FacultyResourcesClient from "./client-page";

export default async function FacultyResourcesPage() {
  const { userId, role } = await getSession();
  if (!userId || !isFaculty(role)) redirect("/login");
  return <FacultyResourcesClient />;
}

