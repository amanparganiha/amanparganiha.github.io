import { useParams } from "react-router-dom";
import Article from "@/components/Article";
import PostList from "@/components/PostList";
import Seo from "@/components/Seo";
import { formatDate, getAllPosts, getPostBySlug } from "@/lib/posts";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getPostBySlug(slug) : undefined;
  if (!post) return <NotFound />;

  const others = getAllPosts()
    .filter((p) => p.slug !== post.slug)
    .slice(0, 2);

  return (
    <>
      <Seo
        title={post.title}
        description={post.excerpt}
        path={`/blogs/${post.slug}`}
        type="article"
        jsonLd={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          headline: post.title,
          description: post.excerpt,
          datePublished: post.date,
          url: `https://amanparganiha.github.io/blogs/${post.slug}`,
          author: { "@type": "Person", name: "Aman Parganiha", url: "https://amanparganiha.github.io/" },
        }}
      />
      <header className="wrap pt-12 lg:pt-20">
        <h1 className="t-page max-w-[20ch]">{post.title}</h1>
        <p className="t-lede mt-7 max-w-[56ch] text-ink">{post.excerpt}</p>
        <p className="mt-6 text-ink-2">
          <time dateTime={post.date}>
            {formatDate(post.date, { year: "numeric", month: "long", day: "numeric" })}
          </time>{" "}
          · {post.readTime} read · {post.tags.join(", ")}
        </p>
      </header>
      <div className="py-14 lg:py-20">
        <Article body={post.body} />
      </div>
      {others.length > 0 && (
        <section className="no-print border-t py-16 lg:py-20">
          <div className="wrap">
            <h2 className="t-section mb-8">Read next</h2>
            <PostList posts={others} />
          </div>
        </section>
      )}
    </>
  );
};

export default BlogPost;
