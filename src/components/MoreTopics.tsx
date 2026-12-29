import Link from "next/link";
import { TOPIC_GROUPS } from "@/lib/topics";
import { TopicCards } from "./TopicCards";

// Three nearby topics, then one clear way to see the rest.
export function MoreTopics({ slug }: { slug: string }) {
  const at = Math.max(0, TOPIC_GROUPS.findIndex((g) => g.topics.some((t) => t.slug === slug)));
  const order = [...TOPIC_GROUPS.slice(at), ...TOPIC_GROUPS.slice(0, at)].flatMap((g) => g.topics).filter((t) => t.slug !== slug);
  return (
    <section className="pt-16">
      <h2 className="display-m mb-6">You may also like</h2>
      <TopicCards topics={order.slice(0, 3)} />
      <Link href="/picks/" className="btn btn-primary mt-6">See all topics →</Link>
    </section>
  );
}
