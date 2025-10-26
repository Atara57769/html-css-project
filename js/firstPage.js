const n1=document.querySelector('.n1');
const n2=document.querySelector('.n2');
const log =document.querySelector('.logIn');
const signUp = document.querySelector('.signUp');
const name1 = document.querySelector('.name1');
const pass1 = document.querySelector('.pass1');
const name2 = document.querySelector('.name2');
const pass2 = document.querySelector('.pass2');
const sub1 = document.querySelector('.sub1');
const sub2 = document.querySelector('.sub2');


log.addEventListener('click', (event) => {
    n2.classList.replace("none", "blockIn");
    n1.classList.replace("blockIn", "none");
})
signUp.addEventListener('click', (event) => {
    n1.classList.replace("none", "blockIn");
    n2.classList.replace("blockIn", "none");
})
sub1.addEventListener('click', (event) => {
    event.preventDefault(); 
    if(name1.value === "" || pass1.value === ""){
        return;
    }
    if(localStorage.getItem(name1.value)!==null){
        alert("שם משתמש קיים, אנא בחר שם אחר");
    }
    else{
        localStorage.setItem(name1.value, JSON.stringify({ password: pass1.value, wins: 0 }));
        localStorage.setItem("currentUser", name1.value);
         window.location.href = "allGames.html"
    }
})
let counterMistake = 0;
sub2.addEventListener('click', (event) => {
    event.preventDefault(); 
    if(name2.value === "" || pass2.value === ""){
        return;
    }
    if(localStorage.getItem(name2.value)===null){
        alert(name2.value+" לא קיים, אנא נסה שוב");
    }
    else {
        const realPass = JSON.parse(localStorage.getItem(name2.value)).password;
        if (realPass === pass2.value) {
            localStorage.setItem("currentUser", name2.value);
            window.location.href = "allGames.html"
            counterMistake = 0;  
        } else {
            counterMistake++;
            if (counterMistake >= 3) {
                const body = document.querySelector('body');
                body.innerHTML = '<h1>you are blocked!!!</h1> ';
                body.classList.add('attemp');
            } else {
                alert("סיסמה שגויה, נסה שוב");
            }
        }
    }
})
