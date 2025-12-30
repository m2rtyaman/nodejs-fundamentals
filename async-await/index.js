function delayFn(time) {
  return new Promise((resolve) => setTimeout(resolve, time));
}
async function delayedGret(name) {
  await delayFn(2000);
  console.log(name);
}
delayedGret("Mert");

async function GetData() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");
    const data = await response.json();
    console.log(data);
  } catch (error) {
    console.log("Error occurred while fetching data", error);
  }
}
GetData();
