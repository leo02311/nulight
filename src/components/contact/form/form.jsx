export default function ContactForm(block) {
  return (
    <section className="contact">
      <div className="container">
        <div className="row">
          <div className="col-lg-3 d-none d-lg-block mx-auto my-auto">
            <div className="hero-two-p">
              <img
                className="img-fluid"
                src={block.image1}
                alt={block.image1_alt}
              ></img>
            </div>
          </div>
          <div className="col-lg-6 mx-auto">
            <div className="contact-form">
              {block.form && (
                <>
                  <form method="post" id="myForm">
                    <h3>{block.form.heading}</h3>
                    <div className="col-12 mx-auto mb-3">
                      <img
                        className="img-fluid"
                        src={block.image4}
                        alt={block.image4_alt}
                      ></img>
                    </div>
                    {block.form.company && (
                      <>
                        <div className="col-md-12 form-floating">
                          <input
                            type="text"
                            className="form-control"
                            id="company"
                            name="company"
                            placeholder={block.form.company.placeholder}
                            required=""
                            autoComplete="off"
                          />
                          <label htmlFor="Company" className="label">
                            {block.form.company.heading}
                          </label>
                        </div>
                      </>
                    )}
                    {block.form.fullname && (
                      <>
                        <div className="col-md-12 form-floating">
                          <input
                            type="text"
                            className="form-control"
                            id="name"
                            name="name"
                            placeholder={block.form.fullname.placeholder}
                            required=""
                            autoComplete="off"
                          />
                          <label htmlFor="Name" className="label">
                            {block.form.fullname.heading}
                          </label>
                        </div>
                      </>
                    )}
                    <div className="col-md-12 d-inline-flex mb-3">
                      <div className="form-check me-2">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="gender"
                          id="man"
                          value="man"
                          defaultChecked
                        />
                        <label className="form-check-label" htmlFor="man">
                          男
                        </label>
                      </div>
                      <div className="form-check">
                        <input
                          className="form-check-input"
                          type="radio"
                          name="gender"
                          id="woman"
                          value="woman"
                        />
                        <label className="form-check-label" htmlFor="woman">
                          女
                        </label>
                      </div>
                    </div>
                    {block.form.phone_number && (
                      <>
                        <div className="col-md-12 form-floating">
                          <input
                            type="tel"
                            className="form-control"
                            id="phoneNumber"
                            name="phoneNumber"
                            placeholder={block.form.phone_number.placeholder}
                            required=""
                            autoComplete="off"
                          />
                          <label htmlFor="phoneNumber" className="label">
                            {block.form.phone_number.heading}
                          </label>
                        </div>
                      </>
                    )}
                    {block.form.fax_number && (
                      <>
                        <div className="col-md-12 form-floating">
                          <input
                            type="tel"
                            className="form-control"
                            id="faxNumber"
                            name="faxNumber"
                            placeholder={block.form.fax_number.placeholder}
                            required=""
                            autoComplete="off"
                          />
                          <label htmlFor="faxNumber" className="label">
                            {block.form.fax_number.heading}
                          </label>
                        </div>
                      </>
                    )}
                    {block.form.email && (
                      <>
                        <div className="col-md-12 form-floating">
                          <input
                            type="email"
                            className="form-control mb-6"
                            id="email"
                            name="email"
                            placeholder={block.form.email.placeholder}
                            required=""
                            autoComplete="off"
                          />
                          <label htmlFor="email" className="label">
                            {block.form.email.heading}
                          </label>
                        </div>
                      </>
                    )}
                    {block.form.message && (
                      <>
                        <div className="col-md-12 form-floating">
                          <textarea
                            className="form-control mb-4"
                            id="message"
                            name="message"
                            placeholder={block.form.message.placeholder}
                            rows="8"
                            spellCheck="false"
                            style={{ height: "100px" }}
                            autoComplete="off"
                          />
                          <label htmlFor="message" className="label">
                            {block.form.message.heading}
                          </label>
                        </div>
                      </>
                    )}
                    <script src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"></script>
                    <div id="widget"></div>
                    {block.form.submit_button && (
                      <div className="col-12">
                        <button
                          type="submit"
                          className="btn btn-outline-secondary btn-lg mt-7 d-flex align-items-center"
                          id="b"
                        >
                          <div
                            className="spinner-border text-secondary d-none"
                            id="spinner"
                            role="status"
                          >
                            <span className="visually-hidden">Loading...</span>
                          </div>
                          <span className="position-relative mx-2" id="t">
                            {block.form.submit_button.text}
                          </span>
                        </button>
                      </div>
                    )}
                  </form>
                </>
              )}
            </div>
          </div>
          <div className="col-lg-3 d-none d-lg-block my-auto mx-auto">
            <div className="hero-two-p">
              <img
                className="img-fluid"
                src={block.image2}
                alt={block.image2_alt}
              ></img>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
