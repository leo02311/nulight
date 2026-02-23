import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalInfo(block) {
  return (
    <section className="feature pt-sm-10 pt-5 pb-4">
      <div className="container">
        <div className="row d-flex justify-content-start">
          <div className="col-lg-4">
            <div className="feature-item-banner mb-sm-8 mb-lg-10 mb-xxl-15 mb-7 mx-3 mx-lg-5">
              <h2 className="mb-5">{block.title1}</h2>
              <div className="ratio b">
                <iframe
                  src={block.map}
                  width={200}
                  height={200}
                  href={block.link1}
                  style={{ border: 0 }}
                  loading="lazy"
                  title="map"
                ></iframe>
                <a href={block.link1} target="_blank"></a>
              </div>
            </div>
          </div>
          <div className="col-lg-8">
            <div className="feature-item-banner mb-sm-8 mb-lg-10 mb-xxl-15 mb-7 mx-3 mx-lg-5">
              <div className="d-flex flex-row">
                <h2 className="mb-5 d-inline-flex">{block.title2}</h2>
                <a
                  className="mb-5 d-inline-flex ms-auto mt-auto text-danger"
                  href={block.link}
                >
                  <p className="m-0">{block.text}</p>
                </a>
              </div>
              <div className="ratio b169">
                <iframe
                  width="560"
                  height="315"
                  src={block.link2}
                  title="yt player"
                  frameBorder="0"
                  loading="lazy"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
