import { Link } from "react-router-dom";
import { formatDate, type PostMeta } from "@/lib/posts";

const PostList = ({ posts, level = 3 }: { posts: PostMeta[]; level?: 2 | 3 }) => {
  const Heading = level === 2 ? "h2" : "h3";
  return (
    <ul className="rows">
      {posts.map((post) => (
        <li key={post.slug}>
          <Link
            to={`/blogs/${post.slug}`}
            className="grid gap-x-12 gap-y-3 py-8 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]"
          >
            <Heading className="t-item row-title max-w-[24ch]">{post.title}</Heading>
            <div>
              <p className="max-w-[60ch]">{post.excerpt}</p>
              <p className="t-small mt-2.5 text-ink-2">
                <time dateTime={post.date}>{formatDate(post.date)}</time>, {post.readTime} read
              </p>
            </div>
          </Link>
        </li>
      ))}
    </ul>
  );
};

export default PostList;
