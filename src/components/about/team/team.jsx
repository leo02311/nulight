export default function AboutTeam(block) {
  return (
    <section className="page-section">
      <div className="container">
        <div className="text-center">
          <h2 className="section-heading text-uppercase text-start enlight">
            <span className="interactive-title-text">{block.title}</span>
            <span className="interactive-title-underline"></span>
          </h2>
          <h3 className="section-subheading text-muted">{block.description}</h3>
        </div>
        <div className="row">
          <div className="cols">
            {block.images.map((image, i) => (
              <div className="team" key={i}>
                <div className="team-member">
                  <div
                    className="front"
                    style={{ backgroundImage: `url('${image.image}')` }}
                  >
                    <div className="inner">
                      <p>{image.name}</p>
                      <span>{image.job}</span>
                    </div>
                  </div>
                  <div className="back">
                    <div className="inner">
                      <p>{image.main}</p>
                      <p>{image.school}</p>
                      <p>{image.group}</p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
