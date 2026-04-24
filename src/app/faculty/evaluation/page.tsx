import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import EvaluationClient from "./client-page";

export default async function EvaluationPage({ searchParams }: { searchParams: Promise<{ id?: string }> }) {
  const { userId } = await getSession();
  const params = await searchParams;
  
  const pendingProjects = await db.project.findMany({
    where: { 
      facultyId: userId,
      status: { in: ["Pending", "pending", "Assigned", "assigned", "Assigned to Faculty", "Changes", "changes", "Submitted", "submitted"] } 
    },
    include: { student: true }
  });

  // Specifically select the project queried via ?id= if available
  let selectedId = params?.id || null;
  if (!selectedId && pendingProjects.length > 0) {
    selectedId = pendingProjects[0].id;
  }

  return <EvaluationClient pendingProjects={pendingProjects} initialId={selectedId} />;
}
