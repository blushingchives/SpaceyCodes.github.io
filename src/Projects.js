import React, { Component } from "react";
import "./Projects.css";
import Post from "./Post";
import Posts from "./Posts/Posts";
import TopNavBar from "./Components/TopNavBar";

class Projects extends Component {
  state = {
    idKey: Posts.Posts[0].id,
  };

  componentDidMount() {
    const queryString = window.location.search;
    const urlParams = new URLSearchParams(queryString);
    const projectId = urlParams.get("id"); // Replace 'parameterName' with the actual parameter key
    if (projectId !== null) {
      const element = document.getElementById(projectId);
      if (element !== null) {
        element.click();
      }
    }
  }
  navItemClick = (event) => {
    window.scrollTo(0, 0);
    const boxes = document.querySelectorAll(".selectedProjectNavItem");
    boxes.forEach((box) => {
      box.classList.remove("selectedProjectNavItem");
    });
    const boxes2 = document.querySelectorAll(".selectedProjectNavTitle");
    boxes2.forEach((box) => {
      box.classList.remove("selectedProjectNavTitle");
    });
    event.target.classList.add("selectedProjectNavItem");
    event.target
      .getElementsByClassName("projectNavTitle")[0]
      .classList.add("selectedProjectNavTitle");
    const newState = {
      idKey: event.target.id,
    };
    console.log("event", event.target.id);
    this.setState(newState);
  };
  render() {
    let postBy;
    Posts.Posts.forEach((post) => {
      if (post.id === this.state.idKey) {
        postBy = post.by;
      }
    });

    window.scrollTo(0, 0);
    document.title = "Wen Kang | Projects";
    return (
      <div>
        <TopNavBar path="projects"></TopNavBar>
        <div className="projectsOuterWrapper">
          <div className="projectTop">
            <div className="projectTitle">
              <span>Projects </span>
              <span className="titleSlash">//</span>
            </div>
            <div className="projectTitlePlaceHolder">
              <span>Projects </span>
            </div>
            <div className="projectContent">
              <span>Project by {postBy}</span>
            </div>
          </div>
          <div className="projectBottom">
            <div className="projectNav" onScroll={this.scrollFunction}>
              {Posts.Posts.map((item, index) => {
                if (item.id == this.state.idKey) {
                  var classN = "projectNavItem selectedProjectNavItem";
                  var classB = "projectNavTitle selectedProjectNavTitle";
                } else {
                  var classN = "projectNavItem";
                  classB = "projectNavTitle";
                }
                return (
                  <div
                    key={item.id}
                    id={item.id}
                    className={classN}
                    onClick={this.navItemClick}
                  >
                    <img
                      className="projectNavThumbNail"
                      src={"ProjectThumbNail/" + item.img}
                    />
                    <div className="projectNavTextContent">
                      <span className="projectNavType">{item.type}</span>
                      <span>{item.date}</span>
                      <div className={classB}>{item.title}</div>
                    </div>
                  </div>
                );
              })}
            </div>
            <div className="projectNavPlaceHolder"></div>
            <div className="projectDescription">
              <Post idKey={this.state.idKey}></Post>
            </div>
          </div>
        </div>
      </div>
    );
  }
}
export default Projects;
