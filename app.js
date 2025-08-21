const numbers = [2, 67, 5, 18, 33];
// // console.log(numbers);

// // for (number of numbers){
// //     console.log(number);
// // }

// const newCollection = numbers.map((element) => element)
// console.log(newCollection);

// root.append("This is a test!");

const movies = ["Blacklist", "Scandal", "Nikita", "The 100", "The Ameture"];

const root = document.getElementById("root");
const heading = document.createElement("h1");
heading.textContent = "My Favourite Movies";
root.appendChild(heading);

const list = document.createElement("ul");
for (const movie of movies) {
  const li = document.createElement("li");
  li.textContent = movie;
  list.appendChild(li);
}
root.appendChild(list);

const biggerThanFive = numbers.filter((num) => num > 5);

const result = biggerThanFive.map((num) => num);

console.log(result);

const newCollection = document.getElementById("root");
const header = document.createElement("h1");
header.textContent = "Elements Bigger Than 5";
root.appendChild(header);
result.forEach((item) => {
  const p = document.createElement("p");
  p.textContent = item;
  root.appendChild(p);
});

const trainee = [
  { mpume: 18 },
  { siya: 31 },
  { sabelo: 25 },
  { msizi: 16 },
  { melo: 13 },
  { sine: 42 },
];

const vote = document.getElementById("root");

const head = document.createElement("h1");
head.textContent = "Who can Vote";
root.appendChild(head);

trainee.forEach((person) => {
  const name = Object.keys(person)[0];
  const age = Object.values(person)[0];

  if (age >= 18) {
    const p = document.createElement("p");
    p.textContent = name ;
    root.appendChild(p);
  }
});
