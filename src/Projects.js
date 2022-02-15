import "./Projects.css"

function Projects() {
    return (
        <div className="projectsOuterWrapper">
            <div className="projectTop">
                <div className="projectTitle">
                    <span>Projects </span><span className="titleSlash">//</span>
                </div>
                <div className="projectTitlePlaceHolder">
                    <span>Projects </span>
                </div>
                <div className="projectContent">
                    <span>Project by Wen Kang</span>
                </div>
            </div>
            <div className="projectBottom">
                <div className="projectNav">
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                    <div className="projectNavItem">
                        <img className="projectNavThumbNail" src="OCBC_hackathon.png" />
                        <div className="projectNavTextContent">
                            <span className="projectNavType">Personal</span><span>13/4/2020</span>
                            <div className="projectNavTitle">PFD Project (OCBC)</div>
                        </div>
                    </div>
                </div>
                <div className="projectNavPlaceHolder"></div>
                <div className="projectDescription">
                    <div className="projectDescriptionContent">
                        This is the 1st week of Portfolio Development (PFD). Initially, I wanted to choose “Safe and seamless
                        joint-account creation” which is an OCBC sponsored challenge statement. However, the MS Teams channel was
                        already full 15 minutes before briefing stated, so I ended up choosing “Fail-safe fund transfer experience”.
                    </div>
                    <div className="projectDescriptionContent">
                        During the team building exercise, my solution was one of the top voted. As a result, I was appointed to be
                        a team leader. When it was time to choose teammates, I chose teammate with the adequate skill needed for the
                        solution. In addition, I made sure that our team was well rounded with students who have taken different
                        modules.
                    </div>
                    <div className="projectDescriptionContent">
                        During the 2nd session, my team started to ideate for more ideas for the solution. This session was very
                        successful as we were able to figure out all the features should have. Furthermore, the work was allocated
                        fairly where each teammate has almost the same about of work. For this project, I was allocated the back-end
                        as I was familiar with back-end frameworks such as python and NodeJS.
                    </div>
                    <div className="projectDescriptionContent">
                        During the 1st session, my team met up to further discuss our solution. We came up with a model on how our
                        solution’s infrastructure would look like. By drawing out the solution infrastructure, we were able to
                        better visualize our solution. In addition, the teammates in charge of the front-end managed to mock up an
                        Adobe XD of our app.
                    </div>
                    <div className="projectDescriptionContent">
                        This was also the time where I had to figure out how I should build the back-end. Initially, I wanted to go
                        with NodeJS but I decided of use Python as all my teammates understood the language. To host the code, Flask
                        which is a web framework was used. Flask allows users to connect to a server via HTTP requests such as GET
                        and POST.
                    </div>
                    <div className="projectDescriptionContent">
                        To host this server, I chose to use Azure as the GitHub Student Pack offers free credits that would allow me
                        to host the server for free. During testing, I found out Postman which is a API testing tool cannot connect
                        to servers hosted on local host. To solve this, I used Ngrok which is a software that exposes local server
                        ports to the internet, allowing Postman to connect to my local server via the internet.
                    </div>
                    <div className="projectDescriptionContent">
                        When our group was presenting our solution to the OCBC coach, we received valuable feedback that we used to
                        improve our solution.
                    </div>
                    <div>
                        dwadwaw
                    </div>
                </div>
            </div>
        </div>
    );
}
export default Projects;