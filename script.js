const buttons = document.querySelectorAll('.buttonclass');
const textbox = document.getElementById('textbox');
const copyBtn = document.getElementById('copyBtn');
const subjectInput = document.querySelector('.subject');

let absentees = [];

buttons.forEach(button => {
    button.addEventListener('click', () => {
        const rollNo = button.innerText;

       
        if (absentees.includes(rollNo)) {
            absentees = absentees.filter(num => num !== rollNo);
            button.classList.remove('active');
        } else {
            absentees.push(rollNo);
            button.classList.add('active');
        }

       const subjectname = subjectInput.value.trim() || "No Suject entered";
       textbox.value=`Subject: ${subjectname}\nAbsentees : ${absentees.join(',')}`; 
    });
});

copyBtn.addEventListener('click', () => {
    if (textbox.value.trim() !== "") {
        navigator.clipboard.writeText(textbox.value);
        alert("Absentees copied to clipboard!");
    } else {
        alert("That's Nice no Absentees today class!");
    }
});
