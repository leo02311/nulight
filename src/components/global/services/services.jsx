import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalServices(block) {
  return (
    <section className="feature mt-5 mt-lg-7 pb-0">
      <div className="container">
        <div className="row">
          <div className="col-12 mx-auto text-center">
            <h2 className="mb-5 mb-lg-7">{block.title}</h2>
            <div className="d-md-flex d-block justify-content-aroundcarousel-item mb-5">
              <div className="col-md-4 col-10 mx-auto">
                <div className="box" style={{ "--bg-color": "darkgray" }}>
                  <img
                    src={block.image1}
                    alt={block.image_alt1}
                    className="card-img-top"
                    loading="lazy"
                  />
                  <h2 className="title">
                    <a href="/product/stained%20glass#list" aria-label="">
                      {block.title1}
                    </a>
                  </h2>
                  <p className="tagline">{block.description1}</p>
                  <div className="tag">{block.tag1}</div>
                </div>
              </div>
              <div className="col-md-4 col-10 mx-auto">
                <div className="box" style={{ "--bg-color": "silver" }}>
                  <img
                    src={block.image2}
                    alt={block.image_alt2}
                    className="card-img-top"
                    loading="lazy"
                  />
                  <h2 className="title">
                    <a href="/product/fused%20glass#list" aria-label="">
                      {block.title2}
                    </a>
                  </h2>
                  <p className="tagline">{block.description2}</p>
                  <div className="tag">{block.tag2}</div>
                </div>
              </div>
              <div className="col-md-4 col-10 mx-auto">
                <div className="box" style={{ "--bg-color": "darkgray" }}>
                  <img
                    src={block.image3}
                    alt={block.image_alt3}
                    className="card-img-top"
                    loading="lazy"
                  />
                  <h2 className="title">
                    <a
                      href="/product/colored%20glass%20mosaic#list"
                      aria-label=""
                    >
                      {block.title3}
                    </a>
                  </h2>
                  <p className="tagline">{block.description3}</p>
                  <div className="tag">{block.tag3}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
