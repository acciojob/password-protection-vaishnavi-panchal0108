//your JS code here. If required.


function onesDigit(n) {
    n = Number(n);

    if (!Number.isInteger(n) || n <= 0) {
        throw new Error("Input must be a positive integer");
    }

    return n % 10;
}

// Do not change the code below

const n = prompt("Enter Number:");
alert(onesDigit(n));