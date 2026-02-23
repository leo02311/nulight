import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function AboutHistory(block) {
  return (
    <section className="page-section mx-auto">
      <div className="container">
        <div className="text-start">
          <h2 className="section-heading pb-3">{block.start}</h2>
          <h3
            className="section-subheading text-muted mx-5 d-lg-flex flex-row"
            dangerouslySetInnerHTML={{
              __html: md.render(block.caption),
            }}
          />
        </div>
        <div
          role="alert"
          aria-live="assertive"
          aria-atomic="true"
          className="toast show mx-auto"
          data-bs-autohide="false"
        >
          <div className="toast-header">
            <strong className="me-auto">了解更多資訊</strong>
            <button
              type="button"
              className="btn-close"
              data-bs-dismiss="toast"
              aria-label="Close"
            ></button>
          </div>
          <div className="toast-body">點擊圖片查看更多</div>
        </div>
        <ul className="timeline mt-5 mx-5">
          {block.ages.map((age, i) => (
            <li key={i} className={i % 2 === 1 ? "timeline-inverted" : ""}>
              <div className="timeline-image pulse">
                <a
                  className="venobox"
                  data-gall="gallery00"
                  data-fitview="true"
                  href={age.image1}
                  data-title={age.image_alt}
                >
                  <img
                    className="img-fluid"
                    src={age.image}
                    alt={age.image_alt}
                  />
                </a>
              </div>
              <div className="timeline-panel">
                <div className="timeline-heading">
                  <h4>{age.age}</h4>
                  <h4 className="subheading">{age.title}</h4>
                </div>
              </div>
            </li>
          ))}
          <li className="timeline-inverted">
            <div className="timeline-image">
              <h4>now</h4>
            </div>
          </li>
        </ul>
      </div>
    </section>
  );
}
