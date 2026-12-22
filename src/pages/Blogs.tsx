import { useState } from "react";
import FilterButtons from "@/components/FilterButtons";
import PostList from "@/components/PostList";
import Seo from "@/components/Seo";
import { getAllPosts, getAllTags } from "@/lib/posts";

const Blogs = () => {
  const posts = getAllPosts();
  const [tag, setTag] = useState("All");
  const shown = tag === "All" ? posts : posts.filter((p) => p.tags.includes(tag));

  return (
    <>
      <Seo
        title="Blog"
        description="Aman Parganiha on evaluation, computer vision and LLM systems, written from his own projects."
        path="/blogs"
      />
      <div className="wrap pb-24 pt-12 lg:pt-20">
        <h1 className="t-page">Blog</h1>
        <p className="t-lede mt-6 max-w-[48ch]">
          What I learned building and evaluating AI systems, including the results I had to take back.
        </p>
        <FilterButtons
          name="Filter posts by tag"
          options={["All", ...getAllTags()].map((label) => ({ label }))}
          value={tag}
          onChange={setTag}
        />
        <div className="mt-8">
          <PostList posts={shown} level={2} />
        </div>
        <p className="mt-8">
          <a href="/rss.xml" className="link font-semibold">
            Follow by RSS
          </a>
        </p>
      </div>
    </>
  );
};

export default Blogs;
