import React from "react";
import { Helmet } from "react-helmet";

const Info = () => {
  return (
    <div className="info">
      <Helmet>
        <title>About GR Law Associates</title>
        
        <meta
          name="description"
          content="Useful information about the law and insolvency office of Alina Marin."
        />
      </Helmet>
      <div>
        <h6 className="guide-text ms-3 mt-4">ABOUT US USEFUL INFORMATION</h6>
        <div className="container py-5">
          <div id="accordion" className="accordion">
            {/* onorariul========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingOne">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseOne"
                  aria-expanded="false"
                  aria-controls="collapseOne"
                >
                 FEES
                </button>
              </h2>
              <div
                id="collapseOne"
                className="accordion-collapse collapse"
                aria-labelledby="headingOne"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h5>
                  General Principles:</h5>
                  <h5>
                  Fees for legal entities:</h5>
                  <p>
                    In establishing fees for legal entities we have in
                    view, in addition to the principles presented below,
                    the possibility to develop payment methods a
                    fees under different aspects such as:
                  </p>
                  <ul>
                    <li>
                    The Fixed Fee
                    </li>
                    <li>
                    The Hourly Fee
                    </li>
                    <li>The Fixed Result Fee</li>
                    <li>
                    The Percentage Fee of the Result
                    </li>
                    <li>
                    Monthly Subscription
                    </li>
                  </ul>
                  <h5>
                   Fees for individuals:
                  </h5>
                  <p>
                    In establishing the fees for natural persons, the cabinet
                    of law promotes, in order to establish the fee,
                    the principle of direct negotiation, which is the basis
                    the following criteria:

                  </p>
                  <ul>
                    <li>
                    The complexity of the case and the level of professional training of the lawyer who performs the activity;
                    </li>
                    <li>
                    The urgency of the activity;
                    </li>
                    <li>
                      The cause and possibilities of the clients;
                      </li>
                    <li> 
                    The History of collaboration with the client.
                    </li>
                  </ul>
                </div>
              </div>
            </div>
            {/* 2.insolventa========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingTwo">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseTwo"
                  aria-expanded="false"
                  aria-controls="collapseTwo"
                >
                  Insolvency
                </button>
              </h2>
              <div
                id="collapseTwo"
                className="accordion-collapse collapse"
                aria-labelledby="headingTwo"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  Insolvency is the situation in which the company finds itself
                    the impossibility of paying his debts to various people
                    creditors - suppliers or banks.
                  </p>
                  <p>
                    Law 85/2014 describes it as "a state of patrimony
                    the debtor who is characterized by insufficiency
                    funds available to pay debts
                    certain, liquid and enforceable".{" "}
                  </p>
                  <p>
                    {" "}
                    Insolvency does not automatically mean bankruptcy, it can be opened also in order to reorganize the company based on a plan that can lead to business recovery and exit from insolvency. Only when the reorganization fails,
                    ankruptcy can be triggered.
                  </p>
                </div>
              </div>
            </div>
            {/* 3.reorganizarea========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingThree">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseThree"
                  aria-expanded="false"
                  aria-controls="collapseThree"
                >
                   Reorganization
                </button>
              </h2>
              <div
                id="collapseThree"
                className="accordion-collapse collapse"
                aria-labelledby="headingThree"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  Reorganization of the company means its recovery under the umbrella of the Insolvency Law.
                  </p>

                  <p>
                    The purpose of insolvency is not to reach bankruptcy and to
                    closes society, but to help it recover after a
                    established plan. Basically, a procedure will be opened
                    general insolvency with the intention of reorganizing the company
                    according to a reorganization plan. According to the provisions of art. 5
                    point 54. of Law no. 85/2014, the reorganization is
                    "the procedure applied to the debtor in insolvency, person
                    legal, in order to pay his debts, according to
                    the debt payment program.
                  </p>

                  <p>
                  The reorganization plan involves the preparation, approval,
                    confirming, implementing and following a plan, which
                    may provide:
                  </p>
                  <ul>
                    <li>
                    Operational and/or financial restructuring a the debtor;
                    </li>
                    <li>
                    Corporate restructuring by changing the structure of
                    social capital;
                    </li>
                    <li>
                    The restriction of the activity by partial liquidation or
                    total asset from the debtor's estate;
                    </li>
                  </ul>
                  <p>
                    Pentru aceasta procedura, importanta deosebita prezinta,
                    Pentru participanți, programul de plata a creanțelor.
                  </p>
                  <p>
                    Creditorii trebuie sa cunoasca ce sume vor primi din
                    creantele pe care le detin impotriva averii debitorului și
                    cand li se vor plati pentru a‑si face propria analiza
                    economica.
                  </p>
                  <p>
                    By point 53. of art. 5 the payment schedule is defined
                    receivables as "their payment schedule
                    mentioned in the reorganization plan. Just in case
                    this plan to reorganize and save society fails,
                    will proceed to the bankruptcy procedure.

                  </p>
                </div>
              </div>
            </div>
            {/* 4.falimentul========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFour">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFour"
                  aria-expanded="false"
                  aria-controls="collapseFour"
                >
                  Cases
                </button>
              </h2>
              <div
                id="collapseFour"
                className="accordion-collapse collapse"
                aria-labelledby="headingFour"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <h3>
                    <pre>
                      
                    1.      CIVIL LAW<br/><br/>
                    2.      CRIMINAL LAW<br/><br/>
                    3.      FAMILY LAW - DIVORCE AND PARTITION<br/><br/>
                    4.      LAND REGISTRY<br/><br/>
                    5.      LABOR LAW<br/><br/>
                    6.      COMMERCIAL AND COMPANY LAW<br/><br/>
                    7.      HIGH COURT LITIGATION<br/><br/>
                    8.      TAXTATION & COMPANIES LAW<br/><br/>

                    </pre>

                  </h3>
                </div>
              </div>
            </div>
            {/* 5.dizolvarea========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingFive">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseFive"
                  aria-expanded="false"
                  aria-controls="collapseFive"
                >
                  CRIMINAL
                </button>
              </h2>
              <div
                id="collapseFive"
                className="accordion-collapse collapse"
                aria-labelledby="headingFive"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  <b>Criminal law</b> is a body of law that defines criminal offenses, regulates the apprehension, charging, and trial of suspected persons, and prescribes penalties and modes of treatment for convicted offenders.
                  </p>
                  <h5>Felonies:</h5>
                  <p>
                  Serious offenses such as murder, rape, robbery, and arson, typically punishable by imprisonment for more than a year or even death.
                  </p>
                  <h5>
                  Misdemeanors: 
                  </h5>
                  <p>Less severe offenses, like petty theft or public intoxication, usually resulting in shorter sentences or fines.
                  </p>
                  <h5>
                  Infractions:
                  </h5>
                  <p>
                  Minor violations, such as traffic offenses, usually punishable by a fine.
                  </p>
                </div>
              </div>
            </div>
            {/* 6.lichidarea========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSix">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSix"
                  aria-expanded="false"
                  aria-controls="collapseSix"
                >
                  CIVIL
                </button>
              </h2>
              <div
                id="collapseSix"
                className="accordion-collapse collapse"
                aria-labelledby="headingSix"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  <b>Civil law</b> is a branch of law that deals with disputes between individuals, organizations, or between the two, in which compensation may be awarded to the victim. It is primarily concerned with resolving non-criminal disputes and providing remedies for those affected.
                  </p>
                  <h5>
                  Contract Law:
                  </h5>
                  <p>
                  Disputes over breaches of contracts, agreements, or promises.
                  </p>
                  <h5>
                  Tort Law:
                  </h5>
                  <p>
                  Cases involving harm caused by one party to another, such as negligence, defamation, or personal injury.
                  </p>
                  <h5>
                  Property Law:
                  </h5>
                  <p>
                  Disputes related to the ownership, use, and transfer of property.
                  </p>
                  <h5>
                  Standard of Proof:
                  </h5>
                  <p>
                  <b>In civil law,</b> the standard of proof is based on the "balance of probabilities", meaning the court decides in favor of the party whose claim is more likely to be true.
                  </p>
                </div>
              </div>
            </div>
            {/* 7.radierea========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingSeven">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseSeven"
                  aria-expanded="false"
                  aria-controls="collapseSeven"
                >
                  FAMILY
                </button>
              </h2>
              <div
                id="collapseSeven"
                className="accordion-collapse collapse"
                aria-labelledby="headingSeven"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  <b>Family law</b> is a branch of law that deals with matters related to family relationships, including marriage, divorce, child custody, adoption, and other domestic issues. It aims to address familial disputes and ensure the welfare and rights of all family members involved.
                  </p>
                  <h5>
                  Marriage and Civil Unions:
                  </h5>
                  <p>
                  Family law covers the legal aspects of marriage, civil unions, and domestic partnerships, including the rights and obligations of partners. This includes prenuptial agreements, legal recognition of unions, and disputes arising within these relationships.
                  </p>
                  <h5>
                  Property Division:
                  </h5>
                  <p>
                  In divorce cases, family law governs the equitable division of marital property, including assets, debts, and pensions. Depending on the jurisdiction, this may follow community property or equitable distribution principles.
                  </p>
                  <h5>
                  Parental Responsibility:
                  </h5>
                  <p>
                  Family law defines parental responsibility, which includes the duty to care for, protect, and financially support a child. It ensures both parents share responsibilities, even if they are separated or divorced.
                  </p>
                  <h5>Child Welfare and Protection:</h5>
                  <p>
                  Family law plays a critical role in protecting children from abuse, neglect, or exploitation. It involves government intervention when necessary to remove children from harmful environments and place them in safer care.
                  </p>
                </div>
              </div>
            </div>
            {/* 8.fuziunea========== */}
            <div className="accordion-item">
              <h2 className="accordion-header" id="headingEight">
                <button
                  id="accordion-btn"
                  className="accordion-button collapsed"
                  type="button"
                  data-bs-toggle="collapse"
                  data-bs-target="#collapseEight"
                  aria-expanded="false"
                  aria-controls="collapseEight"
                >
                  FBR
                </button>
              </h2>
              <div
                id="collapseEight"
                className="accordion-collapse collapse"
                aria-labelledby="headingEight"
                data-bs-parent="#accordion"
              >
                <div className="accordion-body">
                  <p>
                  The <b>Federal Board of Revenue </b>(FBR) is the federal agency responsible for administering taxation laws in Pakistan. It oversees tax collection, enforces fiscal policies, and ensures compliance with tax regulations.
                  </p>
                  <h5>
                  Income Tax: 
                  </h5>
                  <p>
                  Levied on individuals, companies, and businesses based on their income and profits.
                  </p>
                  <h5>
                  Sales Tax:
                  </h5>
                  <p>
                  Imposed on the sale and purchase of goods and services, typically a percentage of the sale price.
                  </p>
                  <h5>
                  Customs Duty:
                  </h5>
                  <p>
                  Charged on goods imported into or exported from Pakistan.
                  </p>
                  <h5>
                  Federal Excise Duty (FED):
                  </h5>
                  <p>
                  Applied on specific goods produced or sold in Pakistan, such as tobacco and petroleum products.
                  </p>
                  <h5>
                  Tax Notices and Audits:
                  </h5>
                  <p>
                  FBR has the authority to issue tax notices for non-filing, underreporting, or discrepancies in declared income. Tax audits are conducted to verify the accuracy of returns and tax payments.
                  </p>
                  <h5>
                  Online Tax Portal (IRIS):
                  </h5>
                  <p>
                  FBR’s IRIS Portal facilitates online registration, tax filing, and compliance processes for taxpayers, making it easier to manage tax obligations.
                  </p>
                  <h5>
                  Double Taxation Treaties:
                  </h5>
                  <p>
                  FBR has agreements with several countries to prevent double taxation, ensuring taxpayers are not taxed on the same income by multiple jurisdictions.
                  </p>
                  <h5>
                  Sales Tax Invoicing System:
                  </h5>
                  <p>
                  Businesses must issue proper sales tax invoices for every transaction and report them in their monthly sales tax returns.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Info;
