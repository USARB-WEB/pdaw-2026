const mark1John = 10;
const mark2John = 9;
const mark3John = 7;
const mark4John = 8;
const mark5John = 6;

console.log(mark1John, mark2John, mark3John, mark4John, mark5John);
const averageJohn = (mark1John + mark2John + mark3John + mark4John + mark5John) / 5;
console.log(averageJohn);


const marksAnn = [7, 10, 9, 6];
console.log(marksAnn);
// const averageAnn = marksAnn.reduce((acc, mark) => acc + mark, 0) / marksAnn.length;
let sum = 0;
for (let i = 0; i < marksAnn.length; i++) {
    sum += marksAnn[i];
}
let averageAnn = sum / marksAnn.length;   
console.log(averageAnn.toFixed(2));
const marksElement = document.getElementById('marks');

function showMarks(marks) {
    marks.sort((a, b) => b - a).forEach((mark, index) => {
        const markElement = document.createElement('div');
        markElement.textContent = `Mark ${index + 1}: ${mark}`;
        marksElement.appendChild(markElement);
    });
    
    const averageElement = document.createElement('div');
    averageElement.textContent = `Average: ${averageAnn.toFixed(2)}`;
    marksElement.appendChild(averageElement);
}

const addMarkButton = document.getElementById('addMark');
addMarkButton.addEventListener('click', () => {
    const markInput = document.getElementById('mark');
    const newMark = parseFloat(markInput.value);
    if (!isNaN(newMark)) {
        marksAnn.push(newMark);
    
        markInput.value = '';
        marksElement.innerHTML = ''; // Clear previous marks
        averageAnn = sum / (marksAnn.length - 1);
        showMarks(marksAnn);
    }
});

showMarks(marksAnn);


