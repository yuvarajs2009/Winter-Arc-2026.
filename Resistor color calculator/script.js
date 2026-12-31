const colors = {
    black: 0,
    brown: 1,
    red: 2,
    orange: 3,
    yellow: 4,
    green: 5,
    blue: 6,
    violet: 7,
    grey: 8,
    white: 9
};

const multipliers = {
    black: 1,
    brown: 10,
    red: 100,
    orange: 1000,
    yellow: 10000,
    green: 100000,
    blue: 1000000,
    gold: 0.1,
    silver: 0.01
};

function calculateResistance() {
    const band1 = document.getElementById("band1").value;
    const band2 = document.getElementById("band2").value;
    const multiplier = document.getElementById("multiplier").value;
    const tolerance = document.getElementById("tolerance").value;

    const value = (colors[band1] * 10 + colors[band2]) *
                  multipliers[multiplier];

    document.getElementById("result").innerHTML =
        "Resistance: " + value + " Ω<br>" +
        "Tolerance: ±" + tolerance + "%";
}
