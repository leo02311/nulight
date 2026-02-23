import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function AboutHero(block) {
  return (
    <section className="hero">
      <div className="hero-image">
        <img src={block.image} alt={block.image_alt} className="hero-img"></img>
        <div className="hero-text">
          <div className="d-lg-flex flex-row">
            <h1 className="text-nowrap">{block.title}</h1>
            <h1 className="text-nowrap">{block.title1}</h1>
          </div>
          <h1 className="text-nowrap">{block.title2}</h1>
        </div>
      </div>
    </section>
  );
}
