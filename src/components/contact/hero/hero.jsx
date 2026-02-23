import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function ContactHero(block) {
  return (
    <section className="hero">
      <div className="hero-image">
        <img src={block.image} alt={block.image_alt} className="hero-img"></img>
      </div>
    </section>
  );
}
