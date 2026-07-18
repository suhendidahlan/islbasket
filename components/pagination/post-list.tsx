import { post } from "./type";

interface PostListProps {
  posts: post[];
}
export default function PostList({ posts }: PostListProps) {
  return (
    <div className="space-y-4">
      {posts.map((post) => (
        <div className="" key={post.id}>
          <div className="">{`${post.title} (post ${post.id})`}</div>
          <div className="">{post.body}</div>
        </div>
      ))}
    </div>
  );
}
