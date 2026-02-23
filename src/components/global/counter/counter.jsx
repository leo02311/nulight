import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalCounter(block) {
  const playAudio = `document.getElementById("play").addEventListener("click", play);
  function play() {
  document.getElementById("audio").play();
}`;
  return (
    <section
      className={`counter-up ${
        block.alternate_style ? "counter-up-two py-xxl-14 py-lg-13" : ""
      }`}
    >
      <div className="container">
        <div className="row">
          <div className="col-lg-12">
            <div className="section-header">
              <figure className="text-center">
                <blockquote className="blockquote mx-md-15">
                  <h3>
                    <div className="d-lg-block d-inline">{block.title}</div>
                    <div className="d-lg-block d-inline">{block.title1}</div>
                  </h3>
                </blockquote>
                <div className="d-flex justify-content-end">
                  <figcaption
                    className="p-2 text-nowrap d-flex"
                    dangerouslySetInnerHTML={{
                      __html: md.render(block.description),
                    }}
                  />
                  <audio src="/audio/panaway.mp3" id="audio">
                    Your browser does not support the audio element.
                  </audio>
                  <button id="play" className="btn-transparent">
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="16"
                      height="16"
                      fill="currentColor"
                      className="bi bi-volume-up-fill"
                      viewBox="0 0 16 16"
                    >
                      <path d="M11.536 14.01A8.473 8.473 0 0 0 14.026 8a8.473 8.473 0 0 0-2.49-6.01l-.708.707A7.476 7.476 0 0 1 13.025 8c0 2.071-.84 3.946-2.197 5.303l.708.707z" />
                      <path d="M10.121 12.596A6.48 6.48 0 0 0 12.025 8a6.48 6.48 0 0 0-1.904-4.596l-.707.707A5.483 5.483 0 0 1 11.025 8a5.483 5.483 0 0 1-1.61 3.89z" />
                      <path d="M8.707 11.182A4.486 4.486 0 0 0 10.025 8a4.486 4.486 0 0 0-1.318-3.182L8 5.525A3.489 3.489 0 0 1 9.025 8 3.49 3.49 0 0 1 8 10.475zM6.717 3.55A.5.5 0 0 1 7 4v8a.5.5 0 0 1-.812.39L3.825 10.5H1.5A.5.5 0 0 1 1 10V6a.5.5 0 0 1 .5-.5h2.325l2.363-1.89a.5.5 0 0 1 .529-.06z" />
                    </svg>
                  </button>
                  <script
                    dangerouslySetInnerHTML={{
                      __html: playAudio,
                    }}
                  ></script>
                </div>
              </figure>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
