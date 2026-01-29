import { initApp , getProjects } from "./app.js";
import { makeProjects } from "./dom.js"
import "./styles.css";
initApp();
makeProjects(0);
console.log(getProjects());
console.log("hello bro");