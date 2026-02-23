import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalBg(block) {
  return (
    <section className="feature pt-sm-10 pt-5 pb-4">
      <div className="bg">
        <img
          src={block.image}
          alt={block.image}
          loading="lazy"
          className="base"
        ></img>
        <img
          src={block.image1}
          alt={block.image1_alt}
          loading="lazy"
          className="text"
        />
        <a href="/about" className="card-image">
          <img src={block.image2} alt={block.image2_alt} loading="lazy" />
        </a>
      </div>
    </section>
  );
}
