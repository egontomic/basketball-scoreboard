// Away part

let scoreAwayEl = document.getElementById("away-score-el")

let awayCount = 0

function addOneAway() {
    awayCount += 1
    scoreAwayEl.textContent = awayCount
}

function addTwoAway() {
    awayCount += 2
    scoreAwayEl.textContent = awayCount
}

function addThreeAway() {
    awayCount += 3
    scoreAwayEl.textContent = awayCount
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