export default function PostSummary({ post, index }) {
  const {
    data: { thumb_image, tags, title, featured_image },
  } = post;
  return (
    <>
      <div className="portfolio-item">
        <a
          className="portfolio-link venobox"
          data-gall="gallery00"
          data-fitview="true"
          href={featured_image.image}
          data-title={featured_image.image_alt}
        >
          <div className="blog-post-thumb text-center">
            <img
              src={thumb_image.image}
              alt={thumb_image.image_alt}
              loading="lazy"
            />
          </div>
        </a>
        <div className="portfolio-caption">
          <div className="blog-post-content">
            <div className="portfolio-caption-subheading text-muted">
              <div className="blog-post-tag">
                {tags.slice(0, 2).map((tag, i) => (
                  <a
                    href={`/product/${tag.toLowerCase()}#list`}
                    key={i}
                    className="btn-danger btn text-black"
                  >
                    {tag
                      .split(" ")
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(" ")}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
