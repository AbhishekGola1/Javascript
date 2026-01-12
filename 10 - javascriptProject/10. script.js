const form = document.querySelector('form');
const answers = {
    q1: "sachine tendulkar",
    q2: "west indies",
    q3: "sachin tendulkar",
    q4: "264",
    q5: "muttiah muralitharan"
}

form.addEventListener('submit', (e) => {
    e.preventDefault();

    const data = new FormData(form);

    let finalscore = 0;

    for (let [name, value] of data.entries()) {
        if (answers[name] == value) 
            finalscore++;
    }

    document.getElementById('out').textContent = `Your Score is ${finalscore} out of 5`;

    form.reset();
}); 