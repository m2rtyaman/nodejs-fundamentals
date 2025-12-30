const fs = require("fs");
fs.readFile("input.txt", "utf-8", (err, data) => {
  if (err) {
    console.log("Error:", Error);
    return;
  }
  const modifyFileData = data.toUpperCase();
  fs.writeFile("output.txt", modifyFileData, (err) => {
    if (err) {
      console.log(err);
      return;
    }
  });
  console.log("data written to the new file");
});

async function GetData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error occurred while fetching data", error);
  }
}
