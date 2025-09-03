import { useParams } from "react-router-dom";
import { postData } from "./Posts";

export default function PostDetail() {
  const { postId } = useParams();
  const post = postData.find((p) => p.id === Number(postId));

  if (!post) {
    return (
      <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-zinc-400">
        Post not found.
      </div>
    );
  }

  return (
    <div className="rounded-lg border border-zinc-800 bg-zinc-900 p-6 text-zinc-200">
      <h2 className="text-xl font-semibold mb-3">{post.title}</h2>
      <p className="text-zinc-400">{post.description}</p>
    </div>
  );
}
