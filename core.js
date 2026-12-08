const words = {
    '안녕': ['annyeong', 'Hello'],
    '안녕히': ['annyeonghi', 'Goodbye'],
    '물': ['mul', 'Water'],
    '고양이': ['goyangi', 'Cat'],
    '고기': ['gogi', 'Meat'],
    '감사합니다': ['gamsahamnida', 'Thank you'],
    '네': ['ne', 'Yes'],
    '아니요': ['aniyo', 'No'],
    '실례합니다': ['sillehamnida', 'Excuse me']
};

// Convert dictionary keys to a list so we can step through them one by one
let word_list = Object.keys(words);
let current_index = 0;
let wrong = 0;

function shuffle(){
    for (let i = word_list.length - 1; i>0; i--){
        const j = Math.floor(Math.random() * (i+1));
        [word_list[i],word_list[j]] = [word_list[j],word_list[i]];
    }
}


function show_word() {
    const han = word_list[current_index];
    wrong = 0;
    
    document.querySelector("#prompt").innerText = `Type the romanization of :`;
    document.querySelector("#word-display").innerText = han;
    document.querySelector("#roma-input").value = "";
    document.querySelector("#feedback").innerText = "";
    
    document.querySelector("#submit-btn").style.display = "inline-block";
    document.querySelector("#next-btn").style.display = "none";
}

function check_answer(event) {
    if (event) event.preventDefault();
    
    const han = word_list[current_index];
    const roma = document.querySelector("#roma-input").value.trim().toLowerCase();
    const feedback_el = document.querySelector("#feedback");
    
    if (roma !== words[han][0]) {
        wrong++;
        
        if (wrong>=3) {
            const correctRoma = words[han][0];
            const definition = words[han][1];
            feedback_el.innerText = `Practice this one! The answer is: "${correctRoma}".\nDefinition: ${definition}`;
            feedback_el.style.color = "yellow";

            document.querySelector("#submit-btn").style.display="none";
            document.querySelector("#next-btn").style.display="inline-block";
        } else {
            feedback_el.innerText = "Incorrect. Try again!";
            feedback_el.style.color = "red";
        }
    } else {
        const definition = words[han][1];
        feedback_el.innerText = `Correct!\nDefinition: ${definition}`;
        feedback_el.style.color = "green";
        
        // Hide Submit and show Next Word so they can read the definition
        document.querySelector("#submit-btn").style.display = "none";
        document.querySelector("#next-btn").style.display = "inline-block";
    }
}

function next_word(event) {
    current_index++;

    if (current_index < word_list.length) {
        show_word();
    } else {
        document.querySelector("#prompt").innerText = "Quiz Complete! Great job!";
        document.querySelector("#word-display").innerText = "";
        document.querySelector("#roma-input").style.display = "none";
        document.querySelector("#next-btn").style.display = "none";
        document.querySelector("#feedback").innerText = "";
        document.querySelector("#restart-btn").style.display = "inline-block";
    }
}

function restart_quiz(event) {
    current_index = 0;
    wrong = 0;
    shuffle();
    document.querySelector("#roma-input").style.display = "inline-block";
    document.querySelector("#restart-btn").style.display = "none";
    show_word();
}

// Start the quiz
shuffle();
show_word();
