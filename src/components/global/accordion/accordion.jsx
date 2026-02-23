import MarkdownIt from "markdown-it";
const md = new MarkdownIt({ html: true });

export default function GlobalAccordion(block) {
  const data = [
    {
      angle: "-5deg",
      x: "5%",
      y: "15%",
    },
    {
      angle: "-1deg",
      x: "-10%",
      y: "-20%",
    },
    {
      angle: "-4deg",
      x: "-20%",
      y: "5%",
    },
    {
      angle: "7deg",
      x: "10%",
      y: "-7%",
    },
    // Add more data as needed
  ];
  return (
    <section className="paper h-100">
      <div className="paint-container">
        {block.images.map((image, i) => (
          <a
            href={image.image}
            rel="noopener noreferrer"
            className="paint venobox"
            data-gall="gallery02"
            data-title={image.image_alt}
            style={{
              "--image": `url('${image.image}')`,
              "--angle": data[i]["angle"],
              "--x": data[i]["x"],
              "--y": data[i]["y"],
              "--caption": image.title,
              "--link": image.image,
            }}
            data-content={image.title}
            key={i}
          ></a>
        ))}
      </div>
    </section>
  );
}
