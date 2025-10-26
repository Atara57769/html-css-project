const info= document.querySelector('.info')

info.textContent = `Welcome ${localStorage.getItem("currentUser")} your highscore : ${JSON.parse(localStorage.getItem(localStorage.getItem("currentUser"))).wins*80}`;