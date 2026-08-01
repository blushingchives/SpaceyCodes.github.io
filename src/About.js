import "./About.css";
import "./App.css";
import TopNavBar from "./Components/TopNavBar";
import { useEffect } from "react";

function About() {
  window.scrollTo(0, 0);
  useEffect(() => {
    document.title = "Wen Kang | About";
  }, []);
  function hoverOverLink(event) {
    const parent = event.target.parentElement;
    const arrow = parent.querySelector(".contentQuickLinkArrow");
    arrow.innerHTML = `<span class="contentQuickLinkArrow">&nbsp;&nbsp;>[&nbsp;</span>`;

    const end = parent.querySelector(".contentQuickLinkEnd");
    end.innerHTML = `<span className="contentQuickLinkEnd">&nbsp;]&nbsp;</span>`;
  }
  function hoverAwayLink(event) {
    const parent = event.target.parentElement;
    const arrow = parent.querySelector(".contentQuickLinkArrow");
    arrow.innerHTML = `<span class="contentQuickLinkArrow">>&nbsp;[&nbsp;&nbsp;</span>`;
    const end = parent.querySelector(".contentQuickLinkEnd");
    end.innerHTML = `<span className="contentQuickLinkEnd">&nbsp;&nbsp;]</span>`;
  }
  return (
    <div>
      <TopNavBar path="about"></TopNavBar>
      <div className="aboutOuterWrapper">
        <div className="contentBlock">
          {/* <div className="lottieImage"></div> */}
          <div className="title">
            <div>A STUDENT FROM SINGAPORE,</div>
            <span>WHO AM I? </span>
            <span className="titleSlash">{"//"}</span>
          </div>
          <div className="content">
            Hi, I'm Lee Wen Kang, a Computer Science undergraduate at the
            National University of Singapore with a passion for tech. Being
            natually curious, I have embarked on many personal projects
            throughout the years and have had the privilege to work with many
            different technologies such as full-stack development,
            infrastructure orchastration, blockchain technologies, and more.
          </div>
          <div className="content"></div>
          <div className="contentQuickLinks">
            <span>Quick Links:</span>
            <span>
              <span className="contentQuickLinkArrow">
                {">"}&nbsp;{"["}&nbsp;&nbsp;
              </span>
              <a
                className="contentQuickLink"
                onMouseOver={hoverOverLink}
                onMouseLeave={hoverAwayLink}
                href="#education"
              >
                Education
              </a>
              <span className="contentQuickLinkEnd">&nbsp;&nbsp;{"]"}</span>
            </span>
            <span>
              {" "}
              <span className="contentQuickLinkArrow">
                {">"}&nbsp;{"["}&nbsp;&nbsp;
              </span>
              <a
                className="contentQuickLink"
                onMouseOver={hoverOverLink}
                onMouseLeave={hoverAwayLink}
                href="#work"
              >
                Work Experience
              </a>
              <span className="contentQuickLinkEnd">&nbsp;&nbsp;{"]"}</span>
            </span>
            <span>
              <span className="contentQuickLinkArrow">
                {">"}&nbsp;{"["}&nbsp;&nbsp;
              </span>
              <a
                className="contentQuickLink"
                onMouseOver={hoverOverLink}
                onMouseLeave={hoverAwayLink}
                href="/projects"
              >
                Projects
              </a>
              <span className="contentQuickLinkEnd">&nbsp;&nbsp;{"]"}</span>
            </span>
          </div>
        </div>
        <div className="contentBlock" id="education">
          <div className="title">
            <div>MY ACADEMIC JOURNEY</div>
            <span>THROUGHOUT THE YEARS </span>
            <span className="titleSlash">{"//"}</span>
          </div>
          <div>
            <span className="educationBlock">
              <img className="educationImage" src="nus.png" alt="" />
              <span>
                <div className="year">2025 - Present</div>
                <div className="educationDesciption">
                  Entered{" "}
                  <em>
                    <b>National University of Singapore (NUS)</b>
                  </em>{" "}
                  Computer Science course.
                </div>
              </span>
            </span>
            <span className="educationBlock">
              <img className="educationImage" src="NP.png" alt="" />
              <span>
                <div className="year">2020 - 2023</div>
                <div className="educationDesciption">
                  Graduated{" "}
                  <em>
                    <b>Ngee Ann Polytechnic (NP)</b>
                  </em>{" "}
                  Information Technology course, obtaining a Grade Point Average
                  (GPA) of 3.98.
                </div>
                <ul className="bullet">
                  <li>
                    IMDA Gold Medal & Prize (For most outstanding performance)
                  </li>
                  <li>
                    CrimsonLogic Prize (For most outstanding academic
                    performance)
                  </li>
                  <li>
                    Centre for Strategic Infocomm Technologies (CSIT)
                    Scholarship
                  </li>
                  <li>Director's List 2020 - 2023</li>
                  <li>NP Merit Award</li>
                </ul>
              </span>
            </span>
            <span className="educationBlock">
              <img className="educationImage" src="CHR.png" alt="" />
              <span>
                <div className="year">2016 - 2019</div>
                <div className="educationDesciption">
                  Graduated{" "}
                  <em>
                    <b>Christ Church Secondary School</b>
                  </em>
                  .
                </div>
              </span>
            </span>
            <span className="educationBlock">
              <img className="educationImage" src="Siling.png" alt="" />
              <span>
                <div className="year">2012 - 2016</div>
                <div className="educationDesciption">
                  Graduated from{" "}
                  <em>
                    <b>Si Ling Primary School</b>
                  </em>
                  .
                </div>
              </span>
            </span>
          </div>
        </div>
        <div className="contentBlock" id="work">
          <div className="title">
            <div>WORK EXPERIENCE</div>
            <span>OVER THE YEARS </span>
            <span className="titleSlash">{"//"}</span>
          </div>
          <div className="workBlock">
            <span className="workDate">May 2026 - Aug 2026</span>
            <span>
              <div className="workName">Central Provident Fund Board</div>
              <div className="workRole">Software Engineer Intern</div>
              <ul className="workContent bullet">
                <li>
                  Designed and implemented a Role-Based Access Control (RBAC)
                  system for an internal app-hosting platform.
                </li>
                <li>
                  Explored implementation of serverless deployments of AI agents
                  via AWS AgentCore and S3, ensuring runtime isolation and
                  persistent memory across ephemeral sessions.
                </li>
                <li>
                  Migrated key search functionalities of a Retrieval-Augmented
                  Generation (RAG) system from a NextJS backend to a dedicated
                  Model Context Protocol (MCP) server.
                </li>
              </ul>
              <div className="workSkills">
                <span>TypeScript (Javascript)</span>
                <span>NextJS</span>
                <span>AWS</span>
                <span>AI Agents</span>
                <span>Model Context Protocol (MCP)</span>
              </div>
            </span>
          </div>
          <div className="workBlock">
            <span className="workDate">Apr 2023 - May 2023</span>
            <span>
              <div className="workName">Ngee Ann Polytechic</div>
              <div className="workRole">Software Engineer (Contract)</div>
              <ul className="workContent bullet">
                <li>Continued development of NPortal (Final Year Project).</li>
                <li>
                  Conducted user acceptance testing to validate system
                  requirements.
                </li>
                <li>
                  Researched the integration of Lightweight Directory Access
                  Protocol (LDAP) for authentication.
                </li>
                <li>
                  Built scripts to automate the export of system data into
                  legacy formats, allowing NPortal to better integrate into
                  existing workflows.
                </li>
                <li>
                  Refactored frontend React components to reduce page loading
                  times.
                </li>
              </ul>
              <div className="workSkills">
                <span>TypeScript (Javascript)</span>
                <span>React</span>
                <span>Linux</span>
                <span>Docker</span>
              </div>
            </span>
          </div>
          <div className="workBlock">
            <span className="workDate">Mar 2022 - Aug 2022</span>
            <span>
              <div className="workName">
                Centre for Strategic Infocomm Technologies (CSIT)
              </div>
              <div className="workRole">IT Engineer Intern</div>
              <ul className="workContent bullet">
                <li>
                  Built a proof-of-concept virtual environment using VMware to
                  demonstrate how Microsoft Endpoint Configuration Manager
                  (MECM) enforces IT asset compliance with corporate security
                  policies.
                </li>
                <li>
                  Implemented an application deployment pipeline in MECM,
                  enabling centralized installation and management of
                  applications.
                </li>
                <li>
                  Developed custom Bash scripts deployed via MECM to IT assets
                  to automate software version checks and remediations.
                </li>
              </ul>
              <div className="workSkills">
                <span>Microsoft Endpoint Configuration Manager (MECM)</span>
                <span>VMware</span>
                <span>Windows</span>
                <span>Bash</span>
                <span>Networking</span>
              </div>
            </span>
          </div>
          <div className="workBlock">
            <span className="workDate">Mar 2022 - Jun 2022</span>
            <span>
              <div className="workName">
                Flipside (formerly Flipside Crypto)
              </div>
              <div className="workRole">
                Freelance Data Analyst (bounty-based)
              </div>
              <ul className="workContent bullet">
                <li>
                  Completed bounty-based blockchain analytics challenges by
                  querying indexed blockchain data using SQL and presenting
                  findings through written report.
                </li>
              </ul>
              <div className="workSkills">
                <span>SQL</span>
                <span>Blockchain</span>
              </div>
            </span>
          </div>
        </div>
        {/* <div className="contentBlock">
          <div className="title">
            <div>NOTABLE ACHIEVEMENTS</div>
            <span>OVER THE YEARS </span>
            <span className="titleSlash">{"//"}</span>
          </div>
          <div>
            <div className="year">2023</div>
            <ul className="bullet">
              <li>
                IMDA Gold Medal & Prize (For most outstanding performance)
              </li>
              <li>
                CrimsonLogic Prize (For most outstanding academic performance)
              </li>
            </ul>
            <div className="year">2021</div>
            <ul className="bullet">
              <li>Director's List, October Semester</li>
              <li>Edusave Certificate of Academic Achievement 2021</li>
              <li>Director's List, April Semester</li>
            </ul>
            <div className="year">2020</div>
            <ul className="bullet">
              <li>Director's List, October Semester</li>
              <li>CSIT Scholarship (2020 - 2023)</li>
              <li>Director's List, April Semester</li>
              <li>NP Merit Award</li>
              <li>Runner up for innovateSECURE 2020</li>
            </ul>
            <div className="year">2019</div>
            <ul className="bullet">
              <li>Outstanding Performance in GCE Ordinary Level 2019</li>
              <li>Edusave Scholarship 2019</li>
              <li>National Youth Achievement Award (Silver)</li>
            </ul>
            <div className="year">Others</div>
            <ul className="bullet">
              <li>Young Engineer Award (Silver)</li>
              <li>Life Saving 1 Award</li>
              <li>National Youth Achievement Award (Silver)</li>
              <li>Education Merit Award 2016</li>
              <li>Certificate of Merit (Australian Math Competition)</li>
            </ul>
          </div>
        </div> */}
        <div>&#10240;</div>
      </div>
    </div>
  );
}
export default About;
