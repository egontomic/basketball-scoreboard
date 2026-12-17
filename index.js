// Guest part

let scoreGuestEl = document.getElementById("guest-score-el")

let guestCount = 0

function addOneGuest() {
    guestCount += 1
    scoreGuestEl.textContent = guestCount
}

function addTwoGuest() {
    guestCount += 2
    scoreGuestEl.textContent = guestCount
}

function addThreeGuest() {
    guestCount += 3
    scoreGuestEl.textContent = guestCount
}

// Home part

let scoreHomeEl = document.getElementById("home-score-el")

let homeCount = 0

function addOneHome() {
    homeCount += 1
    scoreHomeEl.textContent = homeCount
}

function addTwoHome() {
    homeCount += 2
    scoreHomeEl.textContent = homeCount
}

function addThreeHome() {
    homeCount += 3
    scoreHomeEl.textContent = homeCount
}