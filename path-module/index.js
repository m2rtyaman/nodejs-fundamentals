const path = require("path");
console.log("directory name:", path.dirname(__filename))
console.log("file name", path.basename(__filename));
console.log("file extension:",path.extname(__filename));
const joinPath = path.join("/user","documents","node","projects")
console.log("Joined path",joinPath);
const resolvePath = path.resolve("user","documents","node","project");
console.log("Resolve Path: ",resolvePath)
const normalizePath = path.normalize("/user/.documents/../node/projects")
console.log(normalizePath)