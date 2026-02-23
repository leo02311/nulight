import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalMission(block) {
  return (
    <section className="feature pt-sm-10 pt-5 pb-4">
      <div className="container">
        <div className="row align-items-center">
          <div className="feature-item-banner mb-sm-8 mb-md-3 mb-xl-4 mb-2">
            <div className="pic-image col-lg-6 pe-4">
              <img src={block.image} alt={block.image_alt} />
            </div>
            <div
              dangerouslySetInnerHTML={{
                __html: md.render(block.description),
              }}
            />
            <div
              dangerouslySetInnerHTML={{
                __html: md.render(block.second),
              }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
