import React from "react";
import { Link } from "react-router-dom";
import { Helmet } from "react-helmet";

const Insolventa = () => {
  return (
    <>
      <div className="insolventa-page">
        <Helmet>
          <title>Insolventa GR Law Associates</title>

          <meta
            name="description"
            content="We offer consultancy and representation services in insolvency proceedings, including judicial liquidation, drafting applications for opening insolvency proceedings, analysis of debtor companies, establishment of companies, debt recovery, legal consultancy and assistance in the application and execution of legal regulations."
          />
        </Helmet>
        <div>
          <h6 className="guide-text ms-3 mt-4">INSOLVENCY SERVICES</h6>
          <div className="container py-5">
            <h5 className="fw-bold text-center pb-1">
              Insolvency consulting and representation services
            </h5>
            <h6 className="fw-bold subtitle lh-lg text-center px-5 pb-5">
              We offer specialist assistance in insolvency proceedings, from the
              assessment of available options to the completion of the process
            </h6>

            <div className="card">
              <div className="insolvency card-img-top2"></div>
              <div className="card-body">
                <div className="card-text text-white py-5">
                  <ul className="my-list pt-3">
                    <li>Judicial liquidation / bankruptcy procedure;</li>
                    <br></br>
                    <li>
                      Drafting actions with the object of requests to open
                      insolvency proceedings and representing the client before
                      the courts, for debtors communicated/approved by the UAT;
                    </li>
                    <br></br>
                    <li>
                      Preparation of an analysis situation of the debtor
                      companies by checking the recommendation and the
                      insolvency procedures bulletin (there is a BPI
                      subscription), the purpose of the verification being to
                      identify the companies that entered the insolvency
                      procedure.
                    </li>
                    <br></br>
                    <li>
                      Establishment of companies, subsidiaries, workplaces.
                    </li>
                    <br></br>
                    <li>
                      Modification of the social capital, conversion of
                      receivables in actions, analysis of the legal requirements
                      regarding the merger, dissolution, division, dissolution
                      of companies;
                    </li>
                    <br></br>
                    <li>
                      Commercial contracts and solving all problems CONTRACT
                    </li>
                    <br></br>
                    <li>
                      Debt recovery:
                      <br></br>Notifications, Summons for payment, Request with
                      value LOW
                      <br></br>Debt statements
                      <br></br>Representation of clients both before the courts
                      by common law judgment, as well as before the courts
                      specialized
                    </li>
                    <br></br>
                    <li>Preparation of monthly activity reports developed</li>
                    <br></br>
                    <li>
                      Analyzing, preparing and approving answers to petitioners.
                    </li>
                    <br></br>
                    <li>
                      Analysis, drafting and approval of notifications/addresses
                      to natural persons/legal persons.
                    </li>
                    <br></br>
                    <li>
                      Analysis and approval of other legal documents with
                      connotation legal.
                    </li>
                    <br></br>
                    <li>
                      Drafting of requests as well as any other documents
                      specific to the lawyer's activity.
                    </li>
                    <br></br>
                    <li>
                      Consulting and legal assistance regarding the way of
                      application and execution of legal regulations.
                    </li>
                  </ul>
                </div>
                <Link to="/contact" className="link">
                  <button
                    className="btn btn-outline-dark my-4"
                    type="button"
                    aria-label="Cere o evaluare"
                  >
                    CONTACT ME
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Insolventa;
