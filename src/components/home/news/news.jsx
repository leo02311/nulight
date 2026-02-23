import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });
import GlobalCard from "../../global/card/card";

export default function HomeNews({ fs, cs }) {
  return (
    <>
      <section className="feature mt-md-8 pb-0 mb-md-8 mt-3 mb-3">
        <div className="container">
          <h2 className="text-center mb-3">最新消息</h2>
          <div className="cards">
            {fs.map((f, i) => (
              <div className="col-lg-3 col-md-4 col-6" key={i}>
                <GlobalCard f={f} c={cs[i]} index={i + 1} />
              </div>
            ))}
            {fs.length <= 0 && (
              <div className="col-lg-3 col-md-4 col-6">
                <GlobalCard f={undefined} c={undefined} index={undefined} />
              </div>
            )}
            {fs.length <= 1 && (
              <div className="col-lg-3 col-md-4 col-6">
                <GlobalCard f={undefined} c={undefined} index={undefined} />
              </div>
            )}
            {fs.length <= 2 && (
              <div className="col-lg-3 col-md-4 col-6 d-none d-md-block">
                <GlobalCard f={undefined} c={undefined} index={undefined} />
              </div>
            )}
            {fs.length <= 3 && (
              <div className="col-lg-3 col-md-4 col-6 d-none d-lg-block">
                <GlobalCard f={undefined} c={undefined} index={undefined} />
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
