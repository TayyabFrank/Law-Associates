import React from "react";
import { Helmet } from "react-helmet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faPhone,
  faEnvelope,
  faLocationDot,
  faClock,
} from "@fortawesome/free-solid-svg-icons";

export const Contact = () => {
  return (
    <div className="contact-page">
      <Helmet>
        <title>Contact GR Law Associates</title>

        <meta
          name="description"
          content="Contact us for any legal problem you are facing. We offer consultancy and representation in various legal fields. Location: Office No. 131, Model Town Courts FPR Lahore , Schedule: Monday - Sunday: 9Am-7PM, E-mail: grlawassociates@gmail.com, Phone: +92 302 4489415."
        />
      </Helmet>
      <section>
        <h6 className="guide-text ms-3 mt-4">CONTACT</h6>
        {/* contact info============ */}
        <div className="container-lg bg-light my-5 shadow">
          <div className="contact-info text-center py-5">
            <div className="row no-gutters">
              <div className="col-lg-3 col-md-6 col-12 border-end border-1">
                <div className="contact-inner">
                  <div className="info-i">
                    <span>
                      <FontAwesomeIcon
                        icon={faLocationDot}
                        size="2x"
                        className="law-icon pb-3"
                      />
                    </span>
                  </div>
                  <h5>Locatie:</h5>
                  <p>Office No. 131, Model Town Courts FPR Lahore</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-12 border-end border-1">
                <div className="contact-inner">
                  <div className="info-i">
                    <span>
                      <FontAwesomeIcon
                        icon={faClock}
                        size="2x"
                        className="law-icon pb-3"
                      />
                    </span>
                  </div>
                  <h5>Program:</h5>
                  <p>
                    Mon – Sun: 9AM – 7PM
                    <br />
                    Model Town Courts FPR Lahore
                  </p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-12 border-end border-1">
                <div className="contact-inner">
                  <div className="info-i">
                    <span>
                      <FontAwesomeIcon
                        icon={faEnvelope}
                        size="2x"
                        className="law-icon pb-3"
                      />
                    </span>
                  </div>
                  <h5>E-mail</h5>
                  <p>grlawassociates@gmail.com</p>
                </div>
              </div>
              <div className="col-lg-3 col-md-6 col-12">
                <div className="contact-inner">
                  <div className="info-i">
                    <span>
                      <FontAwesomeIcon
                        icon={faPhone}
                        size="2x"
                        className="law-icon pb-3"
                      />
                    </span>
                  </div>
                  <h5>Telephone</h5>
                  <p>+92 302 4489415</p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* contact form and text============ */}
        <div className="container-lg">
          <div className="row g-5">
            <div className="col-sm-6 order-sm-first ">
              <div className="contact-text d-flex flex-column ">
                <h5 className="lh-base text-center pb-4">
                  Do not hesitate to contact us!
                </h5>
                <p>
                  We are committed to standing by your side. Our experienced
                  team is dedicated to providing you with the guidance,
                  resources, and expertise necessary to address your legal
                  concerns effectively. You don’t have to face these challenges
                  alone; together, we can work towards finding the best
                  solutions to your legal issues.{" "}
                </p>
                <p>
                  <b>
                    <i>Contact</i>
                  </b>{" "}
                  Feel free to contact out to us anytime! You can easily contact
                  us by clicking the WhatsApp button for instant communication
                  or by sending us an email for detailed inquiries.
                </p>
                <p>
                  <b>
                    <u>
                      We appreciate your request and will get back to you
                      shortly with further details.
                    </u>
                  </b>
                </p>
              </div>
            </div>
            <div className="col-sm-6 "></div>
          </div>
        </div>
      </section>
    </div>
  );
};
export default Contact;
