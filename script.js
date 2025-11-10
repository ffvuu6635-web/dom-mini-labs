// ====================
// DOM Mini Labs - All 40 (corrected)
// ====================

// Part 1 (1-10)
const heading = document.querySelector('h1');
if (heading) heading.style.color = 'blue';

document.body.style.backgroundColor = '#f8f9fa';

const paragraph = document.querySelector('p');
if (paragraph) paragraph.textContent = 'This paragraph text was changed using JavaScript!';

if (paragraph) {
  paragraph.style.border = '2px solid black';
  paragraph.style.padding = '10px';
}

if (heading) heading.style.fontSize = '40px';

if (paragraph) paragraph.classList.add('highlight');

const allParagraphs = document.querySelectorAll('p');
allParagraphs.forEach(p => p.style.color = 'green');

if (paragraph) paragraph.style.display = 'none';
if (paragraph) paragraph.style.display = 'block';

if (heading) heading.textContent = 'Part 1: Selecting and Styling Elements ✅';

// Part 2 (11-20)
// 11
const div = document.createElement('div');
div.textContent = 'This is a new div element';
document.body.appendChild(div);

// 12
const ul = document.createElement('ul');
document.body.appendChild(ul);

// 13
const li = document.createElement('li');
li.textContent = 'First item';
ul.appendChild(li);

// 14
for (let i = 1; i <= 3; i++) {
  const liItem = document.createElement('li');
  liItem.textContent = 'List item ${i}';
  ul.appendChild(liItem);
}

// 15
const img = document.createElement('img');
img.src = 'https://placekitten.com/200/200';
img.alt = 'Cute kitten';
document.body.appendChild(img);

// 16
const btn = document.createElement('button');
btn.textContent = 'Click Me';
document.body.appendChild(btn);

// 17
const link = document.createElement('a');
link.href = 'https://www.google.com';
link.textContent = 'Go to Google';
link.target = '_blank';
document.body.appendChild(link);

// 18
const subHeading = document.createElement('h2');
subHeading.textContent = 'Subheading created by JS';
document.body.appendChild(subHeading);

// 19
const newPara = document.createElement('p');
newPara.textContent = 'New paragraph created dynamically!';
document.body.appendChild(newPara);

// 20
newPara.remove();

// Part 3 (21-30)
// 21 & 22
btn.addEventListener('click', () => {
  alert('Button clicked!');
  document.body.style.backgroundColor = 'lightblue';
});

// 23
if (heading) {
  heading.addEventListener('mouseover', () => {
    heading.textContent = 'Mouse is over me!';
  });
  heading.addEventListener('mouseout', () => {
    heading.textContent = 'Mouse left!';
  });
}

// 24
document.addEventListener('keydown', (e) => {
  console.log('You pressed: ${e.key}');
});

// 25
const input = document.createElement('input');
input.placeholder = 'Type something...';
document.body.appendChild(input);

// 26
input.addEventListener('input', () => {
  console.log(input.value);
});

// 27
const addButton = document.createElement('button');
addButton.textContent = 'Add Paragraph';
document.body.appendChild(addButton);

addButton.addEventListener('click', () => {
  const p = document.createElement('p');
  p.textContent = 'New paragraph added!';
  document.body.appendChild(p);
});

// 28
if (heading) {
  heading.addEventListener('dblclick', () => {
    heading.style.color = 'red';
  });
}

// 29
img.addEventListener('mouseenter', () => {
  img.style.border = '3px solid orange';
});
img.addEventListener('mouseleave', () => {
  img.style.border = 'none';
});

// 30
const delButton = document.createElement('button');
delButton.textContent = 'Delete Last Paragraph';
document.body.appendChild(delButton);

delButton.addEventListener('click', () => {
  const allP = document.querySelectorAll('p');
  if (allP.length > 0) {
    allP[allP.length - 1].remove();
  }
});

// Part 4 (31-40)
// 31
img.src = 'https://placebear.com/200/200';

// 32
const listItems = document.querySelectorAll('li');
listItems.forEach((liElem, i) => {
  liElem.textContent = 'Updated item ${i + 1}';
});

// 33
if (li) console.log(li.parentElement);

// 34
console.log(ul.children);

// 35
console.log(li.nextElementSibling);

// 36
if (listItems[1]) console.log(listItems[1].previousElementSibling);

// 37
const clonedBtn = btn.cloneNode(true);
document.body.appendChild(clonedBtn);

// 38
listItems.forEach(item => item.classList.add('list-group-item'));

// 39
document.querySelectorAll('*').forEach(el => {
  el.style.fontFamily = 'Arial';
});

// 40
const clearBtn = document.createElement('button');
clearBtn.textContent = 'Clear Page';
document.body.appendChild(clearBtn);
clearBtn.addEventListener('click', () => {
  document.body.innerHTML = '<h1>All content cleared!</h1>';
});