
let homeNumber = document.getElementById("homeNumber")
let guestNumber = document.getElementById("guestNumber")
homeNumberbtn = 0
guestNumberBtn = 0


//home btns functions

function plusOneHome(){
    homeNumberbtn += 1
    homeNumber.textContent = homeNumberbtn
}
function plusTwoHome(){
    homeNumberbtn += 2
    homeNumber.textContent = homeNumberbtn
}
function plusThreeHome(){
    homeNumberbtn += 3
    homeNumber.textContent = homeNumberbtn
}

//guest btns functions

function plusOneGuest(){
    guestNumberBtn += 1
    guestNumber.textContent = guestNumberBtn    
}
function plusTwoGuest(){
    guestNumberBtn += 2
    guestNumber.textContent = guestNumberBtn
}
function plusThreeGuest(){
    guestNumberBtn +=3
    guestNumber.textContent = guestNumberBtn
}