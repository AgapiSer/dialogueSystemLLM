// Απλά δεδομένα για ερωτήσεις/απαντήσεις
let questions = [
    {
        question: "Ποια είναι η ηλικία του μαθητή;",
        options: ["6 ετών", "Άλλη ηλικία"],
        responses: ["Το παιδί μπορεί να εγγραφεί.", "Το παιδί δεν μπορεί να εγγραφεί."]
    },
    {
        question: "Ο μαθητής ανήκει στη σχολική περιφέρεια;",
        options: ["Ναι", "Όχι"],
        responses: ["Μπορεί να εγγραφεί στο σχολείο.", "Δεν μπορεί να εγγραφεί σε αυτό το σχολείο."]
    },
    {
        question: "Έχετε όλα τα απαραίτητα δικαιολογητικά;",
        options: ["Ναι", "Όχι"],
        responses: ["Η αίτηση μπορεί να ολοκληρωθεί.", "Πρέπει να συγκεντρώσετε τα δικαιολογητικά."]
    }
];

let currentQuestion = 0;

function showMessage(message, sender) {
    const chatbox = document.getElementById("chatbox");
    const msgDiv = document.createElement("div");
    msgDiv.className = sender;
    msgDiv.innerText = message;
    chatbox.appendChild(msgDiv);
    chatbox.scrollTop = chatbox.scrollHeight;
}

function sendMessage() {
    const input = document.getElementById("userText");
    const userMsg = input.value.trim();
    if(userMsg === "") return;

    showMessage(userMsg, "user");
    input.value = "";

    setTimeout(() => askNextQuestion(userMsg), 500);
}

function askNextQuestion(answer) {
    if(currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        showMessage(q.question + "\nΕπιλογές: " + q.options.join(", "), "bot");
        currentQuestion++;
    } else {
        showMessage("Η διαδικασία ολοκληρώθηκε!", "bot");
    }
}

// Ξεκινάμε με την πρώτη ερώτηση
window.onload = function() {
    askNextQuestion();
};

