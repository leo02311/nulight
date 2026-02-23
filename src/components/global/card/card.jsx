import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalCard({ f, c, index }) {
  let content = "";
  if (f === undefined && c === undefined && index === undefined) {
    content = (
      <div>
        <div className="card">
          <div className="card-img">
            <img
              src="https://dl.dropboxusercontent.com/scl/fi/44d29581zpomhyapjk2va/Ap5yZcsu.png?rlkey=kt6q6lxsbfvzuse1s87illrp9&dl=0&raw=1"
              alt="blank"
              className="img-fluid"
              loading="lazy"
            />
          </div>
          <div className="card-body">
            <h4 className="card-title">敬請期待更新消息</h4>
          </div>
        </div>
      </div>
    );
  } else {
    content = (
      <>
        <a
          type="button"
          data-bs-toggle="modal"
          data-bs-target={`#Modal${index}`}
        >
          <div className="card">
            <div className="card-img">
              <img
                src={f.image}
                alt={f.image_alt}
                className="img-fluid mx-auto d-block"
                loading="lazy"
              />
            </div>
            <div className="card-body">
              <h4 className="card-title">{f.title}</h4>
            </div>
            <div className="card-content">{f.date}</div>
          </div>
        </a>
        <div
          className="modal fade"
          id={`Modal${index}`}
          tabIndex="-1"
          aria-labelledby={`ModalLabel${index}`}
          aria-hidden="true"
        >
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h1 className="modal-title fs-5" id={`ModalLabel${index}`}>
                  {f.title}
                </h1>
                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                  aria-label="Close"
                ></button>
              </div>
              <div className="modal-body">
                <div className="card-paragraph">
                  <p
                    dangerouslySetInnerHTML={{
                      __html: md.render(c),
                    }}
                  />
                </div>
              </div>
              <div className="modal-footer">
                <button
                  type="button"
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  關閉
                </button>
              </div>
            </div>
          </div>
        </div>
      </>
    );
  }
  return content;
}
