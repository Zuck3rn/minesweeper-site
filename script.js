console.log("Test");

if (localStorage.getItem("darkMode").match("true")) {
    document.getElementById("darkModeToggle").src = "DarkMode.png"
    document.body.classList.add('notransition');
    document.body.classList.toggle("darkMode");
    document.body.offsetHeight;
    document.body.classList.remove('notransition');
}


function patternFlag(String) {
    console.log(String + " Image clicked");
    document.body.offsetHeight;
    switch (String) {
        case "1corner":
            if (document.getElementById(String).src.includes("1corner.png")) {
                document.getElementById(String).src = "1cornerflag.png";
            } else {
                document.getElementById(String).src = "1corner.png";
            }
            break
        case "1pair":
            if (document.getElementById(String).src.includes("1pair.png")) {
                document.getElementById(String).src = "1pairclear.png"
            } else {
                document.getElementById(String).src = "1pair.png"
            }
            break
        case "232":
            if (document.getElementById(String).src.includes("232.png")) {
                document.getElementById(String).src = "232flag.png"
            } else {
                document.getElementById(String).src = "232.png"
            }
            break
        case "12":
            if(document.getElementById(String).src.includes("12.png")) {
                document.getElementById(String).src = "12flag.png"
            } else {
                document.getElementById(String).src = "12.png"
            }
            break
        case "121":
            if (document.getElementById(String).src.includes("121.png")) {
                document.getElementById(String).src = "121flag.png"
            } else {
                document.getElementById(String).src = "121.png"
            }
            break
        case "131":
            if(document.getElementById(String).src.includes("131.png")) {
                document.getElementById(String).src = "131flag.png"
            } else {
                document.getElementById(String).src = "131.png"
            }
            break
    }
}

const images = [
        "Step0.png",
        "Step1.png",
        "Step2.png",
        "Step3.png",
        "Step4.png"
    ];
let index = 0;

function steps() {
    if (index<4) {
        index++;
    } else {
        index = 0;
    }
    document.getElementById("step").src = images[index];
}

function darkMode() {
    document.body.classList.toggle("darkMode")
    if (document.getElementById("darkModeToggle").src.includes("LightMode.png")) {
        document.getElementById("darkModeToggle").src = "DarkMode.png"
        localStorage.setItem("darkMode", "true")
    } else {
        document.getElementById("darkModeToggle").src = "LightMode.png"
        localStorage.setItem("darkMode", "false")
    }
}

function count() {
    if (document.getElementById("count").src.includes("Count.png")) {
        document.getElementById("count").src = "CountFlag.png"
    } else {
        document.getElementById("count").src = "Count.png"
    }
}

function chord() {
    if (document.getElementById("chord").src.includes("Chord.png")) {
        document.getElementById("chord").src = "ChordClear.png"
    } else {
        document.getElementById("chord").src = "Chord.png"
    }
}