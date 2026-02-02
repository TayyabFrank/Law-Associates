/////////////////////      HOME PAGE    /////////////////////

import React from "react";
import { Helmet } from "react-helmet";
import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faCalendarCheck,
  faFileCircleCheck,
  faCommentsDollar,
  faGavel,
} from "@fortawesome/free-solid-svg-icons";
const Acasa = () => {
  return (
    <>
      <div className="home-page">
        <Helmet>
          <title>GR Law Associates</title>
          <meta
            name="description"
            content="Our Law and Insolvency Office, led by Alina Marin, offers consultancy, assistance and      representation for legal or insolvency issues and debt recovery before the courts and public authorities."
          />
        </Helmet>
        {/* HERO=========== */}
        <div className="container-fluid">
          <div className="row">
            <div className="hero-section">
              <div className="hero-overlay"></div>
              <div className="text-container d-flex flex-column justify-content-start align-items-start pt-6 slide">
                <div className="text-1 fs-2 pb-3">GR LAW</div>
                <div className="text-2 fs-4">
                  ASSOCIATES
                  <span className="fw-bold">
                    <br></br>{" "}
                  </span>
                </div>
                <div className="text-3 fst-italic fw-light">
                  A lawyer without history or literature is a mechanic, a mere
                  working mason; if he possesses some knowledge of these, he may
                  venture to call himself an architect.
                  <span>
                    <br />
                    Walter Scott
                  </span>
                </div>
              </div>
              {/* horizontal buttons */}
              <div className="horizontal-btn d-none d-md-flex justify-content-center  align-items-end w-100 h-100">
                <div className=" col flex-grow-1">
                  <Link to="/contact">
                    <button
                      id="horizontal1"
                      className="btn btn-outline-dark btn-lg  type-button p-4 w-100 fw-bold"
                      aria-label="Programare"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faCalendarCheck} size="1x" />
                      </span>
                      Appointment
                    </button>
                  </Link>
                </div>
                <div className="col flex-grow-1">
                  <Link to="/contact">
                    <button
                      className="btn btn-lg btn-outline-dark type-button p-4 w-100 fw-bold"
                      aria-label="Cere o evaluare"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faFileCircleCheck} size="1x" />
                      </span>
                      Contact
                    </button>
                  </Link>
                </div>
                <div className="col flex-grow-1">
                  <Link to="/informatii-utile">
                    <button
                      className="btn btn-lg btn-outline-dark type-button p-4 w-100 fw-bold"
                      aria-label="Onorarii"
                    >
                      <span className="p-3">
                        <FontAwesomeIcon icon={faCommentsDollar} size="1x" />
                      </span>
                      About Us
                    </button>
                  </Link>
                </div>
              </div>
            </div>
            {/* small screens buttons*/}
            <div className="mobile-btn d-md-none d-flex justify-content-between pt-2">
              <Link to="/contact">
                <button
                  id="small"
                  className="btn btn-outline-dark type-button p-2 mb-1 btn-md me-1"
                  aria-label="Programare"
                >
                  <span className="p-3">
                    <FontAwesomeIcon icon={faCalendarCheck} size="1x" />
                  </span>
                  Appointment
                </button>
              </Link>
              <Link to="/contact">
                <button
                  className="btn btn-outline-dark type-button p-2 mb-1 btn-md me-1"
                  aria-label="Cere o evaluare"
                >
                  <span className="p-3">
                    <FontAwesomeIcon icon={faFileCircleCheck} size="1x" />
                  </span>
                  Contact
                </button>
              </Link>
              <Link to="/informatii-utile">
                <button
                  className="btn btn-outline-dark type-button p-2 btn-md"
                  aria-label="Onorarii"
                >
                  <span className="p-3">
                    <FontAwesomeIcon icon={faCommentsDollar} size="1x" />
                  </span>
                  About US
                </button>
              </Link>
            </div>
          </div>
        </div>
        {/*TE CONFRUNTI CU O PROBLEMA========= */}
        <section className="card py-5 px-3 border-0">
          <div className="row">
            <div className="col-lg-7">
              <div className="card-body">
                <h6 className="guide-text mb-4">INTRO</h6>
                <h5 className="lh-base text-center pb-4">
                  Are you facing a legal or insolvency problem?
                </h5>
                <p className="text-separator fw-normal">
                  Our Law Office, led by{" "}
                  <b>
                    <u>Adv. Gohar Hussain</u>
                  </b>
                  , offers consultancy, assistance and representation for legal
                  or insolvency issues and debt recovery before the courts and
                  public authorities.
                  <br />
                  <br />
                  <span className="ms-4"></span> We want to be with you and find
                  the best solutions for your problems while maintaining your
                  impeccable image in the business world.
                  <span></span>
                </p>
              </div>
            </div>
            <div className="col-lg-5 d-flex align-items-center justify-content-center">
              <div>
                <img
                  src="/assets/law-justice.webp"
                  className="intro-img img-fluid d-block rounded-2"
                  alt=" a gavel, scales of justice, and law books"
                  style={{ maxHeight: "300px" }}
                />
              </div>
            </div>
          </div>
        </section>
        {/* SERVICII========= */}
        <div className="">
          <div className="row">
            <div className="col">
              <div className="services-section ">
                <div className="services-overlay "></div>
                <div className="services-content container mt-3">
                  {/* <h6 className=" guide-text">OUR TEAM</h6> */}
                  <center>
                    <h3 className="guide-text">OUR TEAM</h3>
                  </center>
                  <br />
                  <br />
                  {/* Gohar Info */}
                  <div className="row mt-3 gx-3 flex-column flex-md-row ">
                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <img
                          src="/assets/gohar.jpg"
                          className="barou img-fluid mx-auto d-block rounded-2"
                          alt="Adv. Gohar Hussain"
                          width="150"
                          height="150"
                        />
                      </div>
                      <h4>
                        <br />
                        <center>
                          Gohar Husnain <br />
                          <br />
                          (Advocate High Court)
                        </center>
                      </h4>
                      <p className="pt-4 px-2">
                        <center>
                          All kinds of Legal Services like Criminal Cases, Civil
                          Cases Family Cases, High Court Litigations and
                          Taxation (FBR, SECP, IPO, LCC etc.)
                        </center>
                      </p>
                      <div className="py-3 text-center">
                        <Link to="/contact">
                          <button
                            type="button"
                            className="btn btn-outline-dark mb-4"
                            aria-label="Afla mai multe"
                          >
                            Contact...
                          </button>
                        </Link>
                      </div>
                    </div>

                    {/* Rida Info */}

                    <div className="col-md-6">
                      <div className="d-flex align-items-center">
                        <img
                          src="/assets/rida.jpg"
                          className="unpir img-fluid mx-auto d-block rounded-2"
                          alt="Adv. Rida Azhar"
                          width="150"
                          height="150"
                        />
                      </div>
                      <h4>
                        <br />
                        <center>
                          Rida Azhar <br />
                          <br />
                          (Advocate High Court)
                        </center>
                      </h4>
                      <p className="pt-4 px-2">
                        <center>
                          All kinds of Legal Services like Criminal Cases, Civil
                          Cases Family Cases, High Court Litigations and
                          Taxation (FBR, SECP, IPO, LCC etc.)
                        </center>
                      </p>
                      <div className="py-3 text-center">
                        <Link to="/contact">
                          <button
                            type="button"
                            className="btn btn-outline-dark mb-4"
                            aria-label="Afla mai multe"
                          >
                            Contact...
                          </button>
                        </Link>
                      </div>
                    </div>
                    {/* Mujahid Sarfaraz Info */}
                    <div className="row mt-3 gx-3 flex-column flex-md-row ">
                      <div className="col-md-6">
                        <div className="d-flex align-items-center">
                          <img
                            src="/assets/mujahid.jpg"
                            className="barou img-fluid mx-auto d-block rounded-2"
                            alt="Adv. Muahid Sarfaraz"
                            width="150"
                            height="150"
                          />
                        </div>
                        <h4>
                          <br />
                          <center>
                            Mujahid Sarfaraz <br />
                            <br />
                            (Advocate High Court)
                          </center>
                        </h4>
                        <p className="pt-4 px-2">
                          <center>
                            All kinds of Legal Services specializing in{" "}
                            <b>Criminal and Family </b>Cases.
                          </center>
                        </p>
                        <div className="py-3 text-center">
                          <Link to="/contact">
                            <button
                              type="button"
                              className="btn btn-outline-dark mb-4"
                              aria-label="Afla mai multe"
                            >
                              Contact...
                            </button>
                          </Link>
                        </div>
                      </div>
                      <div className="col-md-6">
                        <div className="d-flex align-items-center">
                          <img
                            src="/assets/hamza.jpg"
                            className="unpir img-fluid mx-auto d-block rounded-2"
                            alt="Adv. Hamza Haider"
                            width="150"
                            height="150"
                          />
                        </div>
                        <h4>
                          <br />
                          <center>
                            Hamza Haider
                            <br />
                            <br />
                            (Advocate){" "}
                          </center>
                        </h4>
                        <p className="pt-4 px-2">
                          <center>
                            All kinds of Legal services specializing in Civil
                            Cases & Family Cases.
                          </center>
                        </p>
                        <div className="py-3 text-center">
                          <Link to="/contact">
                            <button
                              type="button"
                              className="btn btn-outline-dark mb-4"
                              aria-label="Afla mai multe"
                            >
                              Contact...
                            </button>
                          </Link>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <section className="card py-4 px-3 border-0">
          <div className="row">
            <div className="col-lg-7">
              <div className="card-body">
                <p className="guide-text mb-4">ABOUT US</p>
                <h5 className="lh-base text-center pb-4">Who are we?</h5>
                <p className="text-separator fw-normal">
                  We will be your partner in the solution in a way professional
                  of all commercial, fiscal, contractual.
                  <br />
                  <br />
                  <span className="ms-4"></span>We are a young team of lawyers,
                  insolvency practitioners and economists, specialist in the
                  financial legal field, with a new vision of approach and
                  problem solving. We recommend the above experience More then 5
                  years, professionalism and seriousness.
                  <br></br> <span className="ms-4"></span>
                </p>
              </div>
            </div>
            <div className="col-lg-5 d-flex align-items-center justify-content-center">
              <div>
                <img
                  src="/assets/about-us.webp"
                  className="intro-img img-fluid d-block rounded-2"
                  alt="two persons at a desk"
                  style={{ maxHeight: "300px" }}
                />
              </div>
            </div>
          </div>
        </section>
        {/*WHAT WE RECOMMEND========= */}
        <section className="recommendation p-3 bg-image m-3 px-0">
          <h6 className="guide-text ">OUR EXPERTISE</h6>
          <div className="container d-flex flex-column justify-content-center align-items-center">
            <h5 className="h-50 lh-base text-center pb-4">
              What do you recommend?
            </h5>
          </div>
          <div className="row mt-4 flex-column flex-md-row mb-3">
            <div className="col col-md-7 order-md-2">
              <ul className="my-list">
                <li>Extensive experience in the field</li>
                <li>High professionalism and customer-oriented approach.</li>
                <li>Direct and transparent communication with customers</li>
                <li>
                  {" "}
                  Providing complete solutions by collaborating with others
                  professionals.
                </li>
              </ul>
            </div>
            <div className=" col col-md-5 order-md-2 mt-5">
              <div className="square container d-flex flex-column justify-content-center align-items-center py-5 w-50 border border-white border-4 fw-bold">
                <div>
                  <FontAwesomeIcon icon={faGavel} size="2x" />
                </div>
                <div>10+</div>
                <div>Years of Experience</div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </>
  );
};

export default Acasa;
