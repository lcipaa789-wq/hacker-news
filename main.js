const main = document.querySelector(".main");

const parent = document.createElement("div");
parent.className = "parent";

const child = document.createElement("div");
child.className = "child";
const ol = document.createElement("ol");
ol.className = "ol";
main.appendChild(parent);
parent.appendChild(child);
child.appendChild(ol);
main.style.backgroundColor = "#f6f6ef";

// main page
const topStoriesURL =
  "https://hacker-news.firebaseio.com/v0/topstories.json?print=pretty";
const hackerNewsButton = document.querySelector(".hacker-news");
const postNew = async () => {
  const response = await fetch(topStoriesURL);
  const topStories = await response.json();
  // console.log(topStories);
  for (let i = 0; i < 100; i++) {
    const storyRes = await fetch(
      `https://hacker-news.firebaseio.com/v0/item/${topStories[i]}.json?print=pretty`,
    );
    const storyData = await storyRes.json();
    const domain = new URL(storyData.url).hostname;

    const li = document.createElement("li");
    li.innerHTML = `
    <a href="${storyData.url}">${storyData.title} (${domain})</a>
    <p class="p-li"> ${storyData.score} points by ${storyData.by}|  ${timeAgo(storyData.time)}  | ${storyData.descendants} comments<p> `;
    const p = li.querySelector(".p-li");
    p.style.color = "#828282";
    p.style.fontSize = "12px";
    // li.style.max-width = "689px";

    ol.appendChild(li);

    // console.log(timeAgo(1175714200));
  }
};
// new page
const newButton = document.querySelector(".new");
const topNewTopStoriesURL =
  "https://hacker-news.firebaseio.com/v0/newstories.json?print=pretty";

newButton.addEventListener("click", () => {
  ol.innerHTML = "";
  const postNewTopStories = async () => {
    const response = await fetch(topNewTopStoriesURL);
    const newStories = await response.json();
    // console.log(newStories);
    for (let i = 0; i < 100; i++) {
      const newStoryRes = await fetch(
        `https://hacker-news.firebaseio.com/v0/item/${newStories[i]}.json?print=pretty`,
      );
      const newStoryData = await newStoryRes.json();

      const li = document.createElement("li");
      li.innerHTML = `
        <a href="${newStoryData.url}">${newStoryData.title}</a>
          <p class="p-li">By ${newStoryData.by}  ${timeAgo(newStoryData.time)} ago. | ${newStoryData.score} comments<p> `;
      const p = li.querySelector(".p-li");
      p.style.color = "#828282";
      p.style.fontSize = "12px";
      ol.appendChild(li);
    }
  };
  postNewTopStories();
});
postNew();

//function to  set time
const timeAgo = (unix) => {
  const date = new Date(unix * 1000);
  const now = new Date();
  const seconds = Math.floor((now - date) / 1000);

  let interval = seconds / 31536000; // seconds in a year
  if (interval > 1) {
    return Math.floor(interval) + " years ago";
  }
  interval = seconds / 2592000; // seconds in a month
  if (interval > 1) {
    return Math.floor(interval) + " months ago";
  }
  interval = seconds / 86400; // seconds in a day
  if (interval > 1) {
    return Math.floor(interval) + " days ago";
  }
  interval = seconds / 3600; // seconds in an hour
  if (interval > 1) {
    return Math.floor(interval) + " hours ago";
  }
  interval = seconds / 60; // seconds in a minute
  if (interval > 1) {
    return Math.floor(interval) + " minutes ago";
  }
  return Math.floor(seconds) + " seconds ago";
};
