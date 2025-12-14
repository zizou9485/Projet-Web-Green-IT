console.log("Je suis la console!")

var numEssai = 1;

function quizAlert(){
    alert("Vous etes sur le point de commencer le quiz !")
    quizConfirm()
}

function quizConfirm() {

    var nom = document.getElementById("nom").value;
    var prenom = document.getElementById("prenom").value;
    var date = document.getElementById("naissance").value;
    var email = document.getElementById("email").value;
    var statut = document.getElementById("statut").value;

    if(nom == "" || prenom == "" || date == "" || email =="" || statut ==""){
        alert("Veuillez remplir tout les champ ! ");
        return;
    }

    var res = confirm("Etes-vous sûr de vouloir continuer ?"); 
    
    if (res == true) {
        alert("Le quiz va commencer dans 5 secondes !");
        

        var timer = 5;
        

        var confirmation = document.createElement("p");
        confirmation.textContent = timer + " secondes";

        confirmation.style.color = "red";
        confirmation.style.fontSize = "1.5em";
        confirmation.style.fontWeight = "bold";
        confirmation.style.textAlign = "center";
        

        var start = document.getElementById("informations");
        start.appendChild(confirmation);
        

        var interval = setInterval(function () {
            timer--; 
            console.log(timer); 
            

            confirmation.textContent = timer + " secondes";
            

            if (timer == 0) {
                clearInterval(interval); 
                confirmation.textContent = "C'est parti ! Bonne chance !";
                
                var elementsQuiz = document.getElementsByClassName("Quiz");
                for(var i=0; i < elementsQuiz.length; i++) {
                    elementsQuiz[i].style.display = "block";
                }
                document.getElementById("informations").disabled = true;
                document.getElementById("btnStart").style.display ="none";
            }
        }, 1000); 
        
    } else {
        alert("Vous allez être redirigé vers la page d'accueil !");
        window.location.href = "accueil.html";
    }
}

function submitQuiz(){
    var score = 0;
    
    if(document.getElementById('q1a').checked){
        score +=4;
    }

    if(document.getElementById('q2a').checked){
        score +=3;
    }
    if(document.getElementById('q2b').checked){
        score +=3;
    }
    if(document.getElementById('q2c').checked){
        score -=3;
    }

    var rep3 = document.getElementById('q3').value.toLowerCase();
    if (rep3.includes("réduire") || rep3.includes("reduire") || rep3.includes("alléger") || rep3.includes("alleger") || rep3.includes("faciliter") || 
        rep3.includes("optimiser") || rep3.includes("exploiter")) {
    score +=10;
    }
    if(rep3.includes("ryan la merde")){
    score += 100;
    }

    var tbody = document.querySelector('#resultat tbody');
    var tr = document.createElement('tr');
    var tdEssai =document.createElement('td');
    tdEssai.textContent = numEssai;
    var tdScore = document.createElement('td');
    tdScore.textContent = score;
    tr.appendChild(tdEssai);
    tr.appendChild(tdScore);
    tbody.appendChild(tr);
    
    if(numEssai >=3){
        alert("Vous avez atteint le nombre maximum de tentatives (3)");

        document.querySelector('button[type="button"]').disabled = true;
        document.querySelector('button[type="button"]').textContent= "Terminé";
        return;
    }
    document.getElementById('q1a').checked = false;
    document.getElementById('q1b').checked = false;
    document.getElementById('q1c').checked = false;
    
    document.getElementById('q2a').checked = false;
    document.getElementById('q2b').checked = false;
    document.getElementById('q2c').checked = false;
    
    document.getElementById('q3').value = "";
    numEssai++;

}