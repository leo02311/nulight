import PostSummary from "../../components/posts/summary";
import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function BlogList({ page, posts }) {
  return (
    <>
      <section className="feature pt-15 pb-10" id="list">
        <div className="container">
          <div className="col-lg-8 col-sm-12 col-md-8 col-8 mx-auto">
            <div className="row">
              {posts.map((post, i) => (
                <div className="col-lg-4 col-sm-6 mb-4" key={i}>
                  <PostSummary post={post} index={i + 1} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
