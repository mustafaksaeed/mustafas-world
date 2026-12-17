import { connection } from "next/server"
import { CommentThread } from "@/components/comment-thread"
import { getComments } from "@/lib/comments"

export async function LiveComments({ slug }: { slug: string }) {
  await connection()
  return <CommentThread slug={slug} comments={getComments(slug)} />
}
