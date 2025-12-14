let historyMessages;

class ChatHistory {
    constructor() {
        this.messages = []; 
    }
    addMessage(message, type) {
        this.messages.push({ message: message, sender: type });
    }
    getHistory() {
        return this.messages;
    }
}

let robotBrain = [];



document.addEventListener("DOMContentLoaded", () => {
    historyMessages = new ChatHistory(); 
    loadMessages(); 

    window.addEventListener('beforeunload', saveMessages); 

    fetch('../json/intents.json')
        .then(response => {
            if (!response.ok) throw new Error("Fichier JSON introuvable");
            return response.json();
        })
        .then(data => {
            robotBrain = data.intents;
            console.log("Cerveau du robot chargé ! 🤖");
        })
        .catch(error => console.error('Erreur chargement JSON:', error));


    const inputField = document.getElementById("user-input");
    if (inputField) {
        inputField.addEventListener("keypress", function(event) {
            if (event.key === "Enter") {
                sendMessage(); 
            }
        });
    }
});


function sendMessage() {
    var inputField = document.getElementById("user-input");
    var messageUser = inputField.value;


    if (messageUser.trim() === "") return;
    if (robotBrain.length === 0) {
        console.error("Le cerveau n'est pas encore chargé ou le chemin JSON est faux.");
        return;
    }


    showMessage(messageUser, 'user');


    var responseBot = processMessage(messageUser);


    setTimeout(function() {
        showMessage(responseBot, 'bot');
    }, 500);

    inputField.value = ""; 
}


function processMessage(messageUser) {
    let response = "Je suis désolé, je ne suis pas sûr de comprendre.";
    

    const cleanInput = messageUser.toLowerCase()
        .normalize("NFD") 
        .replace(/[\u0300-\u036f]/g, '') 
        .replace(/[?.!,']/g, ''); 


    if (typeof robotBrain === 'undefined' || robotBrain.length === 0) {
        return response; 
    }

    robotBrain.forEach(intent => { 
        intent.patterns.forEach(pattern => { 
            

            const cleanPattern = pattern.toLowerCase()
                .normalize("NFD")
                .replace(/[\u0300-\u036f]/g, '')
                .replace(/[?.!,']/g, '');

            if (cleanInput.includes(cleanPattern)) {

                response = intent.responses[Math.floor(Math.random() * intent.responses.length)];
            }
        });
    });
    return response;
}

function saveMessages() {
    console.log('Saving chat history...');

    sessionStorage.setItem('chatHistory', JSON.stringify(historyMessages.getHistory()));
}


function loadMessages() {

    const historyData = JSON.parse(sessionStorage.getItem('chatHistory'));
    
    if (historyData) {
        historyData.forEach(msg => {

            showMessage(msg.message, msg.sender); 

            historyMessages.addMessage(msg.message, msg.sender); 
        });
    }
}

function showMessage(message, type) {
    var chatBox = document.getElementById("chat-box");
    var messageElement = document.createElement("div");
    messageElement.textContent = message;
    
    messageElement.classList.add("message");
    if (type === 'user') {
        messageElement.classList.add("user-message");
    } else {
        messageElement.classList.add("bot-message");
    }

    chatBox.appendChild(messageElement);
    chatBox.scrollTop = chatBox.scrollHeight;
}