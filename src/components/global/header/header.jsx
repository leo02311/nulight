import MarkdownIt from "markdown-it";
import React from "react";
const md = new MarkdownIt({ html: true });
const today = new Date().getDay();
function formatDate(date) {
  let c = "";
  if (1 <= date <= 5) {
    c = " 今日開放時間為 09:00-17:00";
  } else {
    c = " 本日休館";
  }
  return c;
}

export default function GlobalHeader(block) {
  return (
    <>
      <section className="feature pt-0 pb-3">
        <div className="color">
          <div className="row align-item-center">
            <div className="col-md-6 col-10 mx-auto">
              <div
                className={`section-header z @@disply mx-auto ${
                  block.remove_top_padding ? "no-top-pad" : ""
                }`}
              >
                <h3 className="text-start">
                  <span className="material-symbols-outlined">schedule</span>
                  {formatDate(today)}
                </h3>
                <div
                  dangerouslySetInnerHTML={{
                    __html: md.render(block.description),
                  }}
                  className="text-start"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="row align-item-center">
          <div
            className={`text-dark d-flex align-items-center ${
              block.remove_top_padding ? "no-top-pad" : ""
            }`}
          >
            <div className="table">
              <div className="monitor-wrapper mx-auto">
                <div className="monitor mx-auto">
                  <p>{block.tag}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
