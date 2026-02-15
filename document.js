let liItems = document.getElementsByTagName("li")
for (const item of liItems) {
    console.log(item.innerText);
}
console.log(liItems);

let paraGraphs = document.getElementsByTagName("p")

for (const paraGraph of paraGraphs) {
    console.log(paraGraph.innerText);
}
console.log(paraGraphs);

let htmles = document.getElementsByTagName("html")
for (const html of htmles) {
    console.log(html.innerText)
}
console.log(htmles);

let nextCourse = document.getElementById("next")
nextCourse.innerText = "Next Level Web Development"
console.log(next);

let courseNext = document.getElementById("next2");
console.log(courseNext);
courseNext.innerText = "Backend Developer";
console.log(courseNext);

let items = document.getElementsByClassName("liItems");

for (const item of items) {
    console.log(item.innerText)
}

items.innerText = "Next Js"
console.log(items.innerText);

let selectors = document.querySelectorAll("#main span") 
for (const selector of selectors) {
    selector.innerText
    console.log(selector)
}
console.log(selectors);

let selector1 = document.querySelector("#main span")
console.log(selector1)

const elements = document.getElementById("next");
elements.style.backgroundColor = ("coral");
elements.style.color = "white"
elements.style.textAlign = "center"
elements.style.padding = "20px"
elements.style.borderRadius = "10px"

const colors = document.getElementById("next2");
colors.classList.add("big");
colors.classList.toggle("big2")

colors.getAttribute("id")

