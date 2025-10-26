
let pair = [null, null]
let place = 0
const score = document.querySelector(".score")
let SCORE = 0
score.textContent = `SCORE : ${SCORE}`
const highscore = document.querySelector(".highscore")
let HIGHSCORE = 0
const currentUser = localStorage.getItem("currentUser");
if (currentUser) {
    const userData = JSON.parse(localStorage.getItem(currentUser));
    if (userData) {
        highscore.textContent = `HIGHSCORE : ${userData.wins * 80}`
    }
}
else{
highscore.textContent = `HIGHSCORE : ${0}`
}


const startGame = () => {
    //טיימר
    let timeleft = 90
    const timediv = document.querySelector(".time")
    const timeInterval = setInterval(() => {
        timeleft--
        timediv.textContent = `TIMER : ${timeleft}`
        timediv.style
        if (timeleft <= 0) {
            setTimeout(() => { window.location.href = "gameover.html" }, 1000)
            clearInterval(timeInterval)
        }
    }, 1000)


    let pArr = ["../gif/1.gif", "../gif/2.gif", "../gif/3.gif", "../gif/4.gif", "../gif/5.gif", "../gif/6.gif", "../gif/7.gif", "../gif/8.gif"]
    let picArr = [...pArr, ...pArr]
    let cardArr = []
    picArr.forEach((gif, id) => (cardArr.push({ gif: gif, id: id })))
    shuffle(cardArr)
    Board(cardArr)

}


//חזרה לעמוד הראשי
const menu = document.querySelector(".menu")
menu.addEventListener("click", () => {
    window.location.href = "allGames.html"
})
//התחלת משחק מחדש
const restart = document.querySelector(".restart")
restart.addEventListener("click", () => {
    window.location.href = "gameone.html"
})

//עירבוב מערך
function shuffle(cardArr) {
    for (let i = 0; i < cardArr.length; i++) {
        let randInd = Math.floor(Math.random() * cardArr.length)
        let tmp = cardArr[i]
        cardArr[i] = cardArr[randInd]
        cardArr[randInd] = tmp
    }
}

//התחלה ללוח המשחק
function Board(cardArr) {
    for (let i = 0; i < cardArr.length; i++) {
        const cardiv = document.createElement('img')
        cardiv.className = "row"
        cardiv.id = cardArr[i].id
        cardiv.src = "../pic/card.png"
        document.getElementsByClassName("line")[Math.floor(i / 4)].appendChild(cardiv)

        cardiv.addEventListener("click", () => {
            if (place === 2)
                return

            cardiv.src = cardArr[i].gif
            pair[place] = cardiv
            place += 1


            if (place === 2) {

                setTimeout(() => {

                    if (pair[0].id === pair[1].id) {
                        place -= 1
                        return
                    }
                    else if (pair[0].src === pair[1].src) {
                        pair[0].style.visibility = "hidden"
                        pair[1].style.visibility = "hidden"
                        SCORE += 10
                        score.textContent = `SCORE : ${SCORE}`
                        place = 0
                        if (SCORE === 80) {
                            const currentUser = localStorage.getItem("currentUser");
                            if (currentUser) {
                                const userData = JSON.parse(localStorage.getItem(currentUser));
                                if (userData) {
                                    userData.wins += 1;
                                    highscore.textContent = `HIGHSCORE : ${userData.wins * 80}`
                                    localStorage.setItem(currentUser, JSON.stringify(userData));
                                }
                            }
                            setTimeout(() => { window.location.href = "winner.html" }, 1000)
                            clearInterval(timeInterval)
                        }

                    }
                    else {
                        pair[0].src = "../pic/card.png"
                        pair[1].src = "../pic/card.png"
                        place = 0
                    }
                }, 1000)
            }

        })
    }
}



window.onload = startGame