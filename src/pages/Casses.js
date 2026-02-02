import React from "react";
import { Helmet } from "react-helmet";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGavel,
  faScaleBalanced,
  faTruck,
  faPeopleLine,
  faBriefcase,
  faScroll,
} from "@fortawesome/free-solid-svg-icons";
const Avocatura = () => {
  return (
    <>
      <div className="avocatura">
        <Helmet>
          <title>
          Cases GR Law Associates
          </title>
          <meta
            name="description"
            content="We offer specialist legal advice and assistance in a range of practice areas, including civil, criminal, enforcement, family law, employment law, commercial and corporate law."
          />
        </Helmet>
        <div>
          <h6 className="guide-text ms-3 mt-4">LAWYER SERVICES</h6>
          <div className=" pt-4 text-center">
            <h5 className="fw-bold text-center pb-1">
            Complete legal services
            </h5>
            <h6 className="fw-bold subtitle lh-lg text-center px-5 pb-4">
            We offer legal advice and specialist assistance in a range of practice areas
            </h6>
          </div>
          <div className="row g-5 px-5 pt-4 ">
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100 ">
                <div class="civil card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faScaleBalanced}
                    size="2x"
                    className="law-icon pb-3"
                  />
                  <h6 className="card-title pb-2">CIVIL LAW</h6>
                  <p className="card-text mx-1">
                  Legal consultancy services, assistance and representation before the courts, drafting of subpoenas. We help you resolve your legal issue quickly.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100">
                <div class="criminal card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faGavel}
                    size="2x"
                    className="law-icon pb-3"
                  />
                  <h6 className="card-title pb-2">CRIMINAL LAW</h6>
                  <p className="card-text mx-1">
                  Assistance and legal representation before the bodies of
                  prosecution and before the courts, drafting requests and complaints against measures and acts of criminal prosecution, drafting a request for rehabilitation.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100">
                <div class="executare card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faTruck}
                    size="2x"
                    className="law-icon pb-3"
                  />
                  <h6 className="card-title pb-2">LAND REGISTRY</h6>
                  <p className="card-text mx-1">
                  We provide legal consultancy for land registry matters, including documentation, property verification, and title transfer. Our team ensures smooth registration and resolves disputes efficiently for hassle-free service.
                  </p>
                </div>
              </div>
            </div>

            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100">
                <div class="family card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faPeopleLine}
                    size="2x"
                    className="pb-3 law-icon"
                  />
                  <h6 className="card-title pb-2">
                  FAMILY LAW - DIVORCE AND PARTITION
                  </h6>
                  <p className="card-text mx-1">
                  Legal assistance and representation services in divorce proceedings, partition, exercise of parental authority, alimony, minor visitation program.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100">
                <div class="labor card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faBriefcase}
                    size="2x"
                    className="law-icon pb-3"
                  />
                  <h6 className="card-title pb-2">LABOR LAW</h6>
                  <p className="card-text mx-1">
                    We offer professional legal services, realized through
                    drafting the appeal against the dismissal decision,
                    against the disciplinary sanctioning decision, the obligation
                    the employer for the payment of salary rights,
                    drafting legal opinions in labor law.
                  </p>
                </div>
              </div>
            </div>
            <div className="col-lg-4 col-md-6 col-sm-12">
              <div className="card h-100">
                <div class="business card-img-top">
                  <div class="overlay"></div>
                </div>
                <div className="card-body text-center text-white py-4">
                  <FontAwesomeIcon
                    icon={faScroll}
                    size="2x"
                    className="law-icon pb-3"
                  />
                  <h6 className="card-title pb-2">
                  COMMERCIAL AND COMPANY LAW
                  </h6>
                  <p className="card-text mx-1">
                    Establishments of commercial companies at the Trade Register,
                    change of registered office, establishment/deletion of workplace,
                    drafting constitutive acts, decisions of the general assembly
                    of associations.
                  </p>
                </div>
              </div>
            </div>
          </div>
          <div className="container py-4 ">
            <p className="more-services py-4">
            Other fields of activity in which we offer you consultancy, assistance and representation before the courts or other state institutions: DEBT RECOVERY, PENSIONS AND OTHER SOCIAL INSURANCE RIGHTS, OWNER ASSOCIATIONS, COMPLAINTS FOR CONTROVERSIAL FINES, CAR ACCIDENT COMPENSATION, drafting of requests as well as any other documents specific to the activity.
            </p>
          </div>
        </div>
      </div>
    </>
  );
};
export default Avocatura;
