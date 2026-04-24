import { db } from "@/lib/db";
import AnnounceClient from "./client-page";

export default async function Announce() {
  const anns = await db.announcement.findMany({ orderBy: { createdAt: 'desc' } });
  return <AnnounceClient announcements={anns} />;
}
