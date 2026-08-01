import { Component } from "react";
import "./Projects.css";
import Post from "./Post";
import Posts from "./Posts/Posts";
import TopNavBar from "./Components/TopNavBar";

function hasDuplicateIds(items) {
  const seen = new Set();
  for (const item of items) {
    if (seen.has(item.id)) {
      return true; // Duplicate found
    }
    seen.add(item.id);
  }
  return false; // No duplicates
}

function parseDate(date) {
  // Treat "----" as very large (latest)
  if (date.includes("-")) return Infinity;

  const [monthStr, yearStr] = date.split("/");
  const month = parseInt(monthStr, 10) - 1; // JS months are 0-based
  const year = parseInt(yearStr, 10);

  if (isNaN(month) || isNaN(year)) return 0;
  return new Date(year, month).getTime();
}

function sortPosts(posts) {
  return posts.sort((a, b) => {
    // 1. Pinned first
    if (a.pin !== b.pin) {
      return a.pin ? -1 : 1;
    }

    // 2. Handle "----" as latest
    const isAPlaceholder = a.date.includes("-");
    const isBPlaceholder = b.date.includes("-");
    if (isAPlaceholder && !isBPlaceholder) return -1;
    if (!isAPlaceholder && isBPlaceholder) return 1;

    // 3. Otherwise parse real dates (newest first)
    return parseDate(b.date) - parseDate(a.date);
  });
}

class Projects extends Component {
  state = {
    idKey: Posts.Posts[0].id,
  };

  componentDidMount() {
    if (hasDuplicateIds(Posts.Posts)) {
      window.alert("Duplicate post ID. Please fix.");
    }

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
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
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

    Posts.Posts = sortPosts(Posts.Posts);
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
    document.title = "Wen Kang | Projects";
    return (
      <div>
        <TopNavBar path="projects"></TopNavBar>
        <div className="projectsOuterWrapper">
          <div className="projectTop">
            <div className="projectTitle">
              <span>Projects </span>
              <span className="titleSlash">{"//"}</span>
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
                var classN;
                var classB;
                if (item.id === this.state.idKey) {
                  classN = "projectNavItem selectedProjectNavItem";
                  classB = "projectNavTitle selectedProjectNavTitle";
                } else {
                  classN = "projectNavItem";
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
                      alt={item.title}
                    />
                    <div className="projectNavTextContent">
                      <span className="projectNavType">{item.type}</span>
                      <span>{item.date}</span>
                      <div className={classB}>{item.title}</div>
                    </div>
                    {item.pin ? (
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        width="16"
                        height="16"
                        fill="currentColor"
                        class="bi bi-pin-angle-fill"
                        viewBox="0 0 16 16"
                        className="postPin"
                      >
                        <path d="M9.828.722a.5.5 0 0 1 .354.146l4.95 4.95a.5.5 0 0 1 0 .707c-.48.48-1.072.588-1.503.588-.177 0-.335-.018-.46-.039l-3.134 3.134a6 6 0 0 1 .16 1.013c.046.702-.032 1.687-.72 2.375a.5.5 0 0 1-.707 0l-2.829-2.828-3.182 3.182c-.195.195-1.219.902-1.414.707s.512-1.22.707-1.414l3.182-3.182-2.828-2.829a.5.5 0 0 1 0-.707c.688-.688 1.673-.767 2.375-.72a6 6 0 0 1 1.013.16l3.134-3.133a3 3 0 0 1-.04-.461c0-.43.108-1.022.589-1.503a.5.5 0 0 1 .353-.146" />
                      </svg>
                    ) : (
                      ""
                    )}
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
