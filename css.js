let sections = document.getElementsByTagName('section');
for (const section of sections) {
    console.log(section)
}
// console.log(sections);
let innerText = document.getElementById("3");
console.log(innerText.childNodes[5].childNodes[7].parentNode.parentNode.parentNode.parentElement)
// innerText.innerHTML = "Completed The Course"
// console.log(innerText.innerHTML);

let child = document.createElement("li");
child.innerText = "Raphinha"
// console.log(child);

let parent = document.getElementById("players");
// parent.appendChild(child);
;
let mainSection = document.getElementById("main-container");

let sectionElement = document.createElement("section");
let heading = document.createElement("h1");
heading.innerText = "Real Madrid Legends";
sectionElement.appendChild(heading);
let ulList = document.createElement("ul");
let liList = document.createElement("li");
let liList2 = document.createElement("li");
liList.innerText = "Cristiano Ronaldo"
liList2.innerText = "Gareth Bale"
ulList.appendChild(liList)
ulList.appendChild(liList2)
sectionElement.appendChild(ulList);

mainSection.appendChild(sectionElement);

const nextSection = document.createElement("section");
nextSection.innerHTML =`
<h1>New Generation Players</h1>
<ul>
   <li>Mbappe</li>
   <li>Vinicius</li>
   <li>Raphinha</li>
   <li>Wirtz</li>
   <li>Haaland</li>
   <li>Yamal</li>
</ul>
`
mainSection.appendChild(nextSection)