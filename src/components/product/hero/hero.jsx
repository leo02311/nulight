import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function ProductHero({ block, id }) {
  let content = "";
  if (id == 0) {
    content = (
      <>
        <section className="page-section pb-0">
          <div className="container">
            <div className="text-center">
              <h2 className="section-heading text-uppercase mb-5 mb-lg-6 mb-xl-8 mb-xxl-8">
                {block.title}
              </h2>
              <h3 className="section-subheading text-muted">
                <div
                  dangerouslySetInnerHTML={{
                    __html: md.render(block.description),
                  }}
                />
              </h3>
              <div className="row text-center">
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/stained%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title1}</h4>
                  <div
                    className="text-muted text-start"
                    dangerouslySetInnerHTML={{
                      __html: md.render(block.description1),
                    }}
                  />
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/fused%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title2}</h4>
                  <div
                    className="text-muted text-start"
                    dangerouslySetInnerHTML={{
                      __html: md.render(block.description2),
                    }}
                  />
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a
                    href="/product/colored%20glass%20mosaic#list"
                    className="cate"
                  >
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title3}</h4>
                  <div
                    className="text-muted text-start"
                    dangerouslySetInnerHTML={{
                      __html: md.render(block.description3),
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (id == 1) {
    content = (
      <>
        <section className="page-section pb-0">
          <div className="container">
            <div className="text-center">
              <h2 className="section-heading text-uppercase mb-5 mb-lg-6 mb-xl-8 mb-xxl-8">
                {block.title1}
              </h2>
              <h3 className="section-subheading text-muted text-start">
                <div
                  dangerouslySetInnerHTML={{
                    __html: md.render(block.description1),
                  }}
                />
              </h3>
              <div className="row text-center">
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/stained%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title1}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/fused%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title2}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a
                    href="/product/colored%20glass%20mosaic#list"
                    className="cate"
                  >
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title3}</h4>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (id == 2) {
    content = (
      <>
        <section className="page-section pb-0">
          <div className="container">
            <div className="text-center">
              <h2 className="section-heading text-uppercase mb-5 mb-lg-6 mb-xl-8 mb-xxl-8">
                {block.title2}
              </h2>
              <h3 className="section-subheading text-muted text-start">
                <div
                  dangerouslySetInnerHTML={{
                    __html: md.render(block.description2),
                  }}
                />
              </h3>
              <div className="row text-center">
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/stained%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title1}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/fused%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title2}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a
                    href="/product/colored%20glass%20mosaic#list"
                    className="cate"
                  >
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title3}</h4>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  } else if (id == 3) {
    content = (
      <>
        <section className="page-section pb-0">
          <div className="container">
            <div className="text-center">
              <h2 className="section-heading text-uppercase mb-5 mb-lg-6 mb-xl-8 mb-xxl-8">
                {block.title3}
              </h2>
              <h3 className="section-subheading text-muted text-start">
                <div
                  dangerouslySetInnerHTML={{
                    __html: md.render(block.description3),
                  }}
                />
              </h3>
              <div className="row text-center">
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/stained%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title1}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a href="/product/fused%20glass#list" className="cate">
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title2}</h4>
                </div>
                <div className="col-md-4 mb-5 mb-md-0">
                  <a
                    href="/product/colored%20glass%20mosaic#list"
                    className="cate"
                  >
                    <img src="/images/product/l.svg"></img>
                  </a>
                  <h4 className="my-3">{block.title3}</h4>
                </div>
              </div>
            </div>
          </div>
        </section>
      </>
    );
  }
  return (
    <>
      <section className="hero">
        <div className="hero-image">
          <img
            src={block.image}
            alt={block.image_alt}
            className="hero-img"
          ></img>
        </div>
      </section>
      {content}
    </>
  );
}
