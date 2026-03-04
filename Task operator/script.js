const output = document.getElementById("output");

function section(title) {
  output.innerHTML += `<div class="section"><h2>${title}</h2><div class="result">`;
}

function endSection() {
  output.innerHTML += `</div></div>`;
}

function print(text) {
  output.innerHTML += `${text}<br>`;
}

section("SECTION 1 – Basic Arithmetic");

print(`25 + 4 = ${25 + 4}`);
print(`25 - 4 = ${25 - 4}`);
print(`25 * 4 = ${25 * 4}`);
print(`25 / 4 = ${25 / 4}`);
print(`100 % 30 = ${100 % 30}`);
print(`7 ** 2 = ${7 ** 2}`);
print(`2 ** 5 = ${2 ** 5}`);

let num = 50;
print(`50 / 5 = ${num / 5}`);
print(`45 % 6 = ${45 % 6}`);
print(`0.5 * 8 = ${0.5 * 8}`);
print(`75 - 200 = ${75 - 200}`);
print(`10 + 20 + 30 = ${10 + 20 + 30}`);
print(`9 % 2 = ${9 % 2}`);

endSection();

/* SECTION 2 – Increment / Decrement */
section("SECTION 2 – Increment / Decrement");

let a = 5;
print(`a++ → ${a++}`);
print(`a → ${a}`);

a = 5;
print(`++a → ${++a}`);
print(`a → ${a}`);

a = 10;
let b = a++;
print(`a = ${a}, b = ${b}`);

a = 10;
b = ++a;
print(`a = ${a}, b = ${b}`);

a = 1;
b = a++ + a++;
print(`a = ${a}, b = ${b}`);

a = 1;
b = ++a + ++a;
print(`a = ${a}, b = ${b}`);

a = 3;
a = a++;
print(`a = ${a}`);

a = 3;
a = ++a;
print(`a = ${a}`);

let x = 5;
let y = --x;
print(`x = ${x}, y = ${y}`);

x = 5;
y = x--;
print(`x = ${x}, y = ${y}`);

a = 2;
b = a++ + ++a + a++;
print(`a = ${a}, b = ${b}`);

a = 4;
b = --a + a-- + --a;
print(`a = ${a}, b = ${b}`);

a = 1;
b = ++a + a++ + ++a;
print(`a = ${a}, b = ${b}`);

a = 5;
b = a++ + a++ + a++;
print(`a = ${a}, b = ${b}`);

a = 10;
a += a++;
print(`a = ${a}`);

endSection();

section("SECTION 3 – Assignment Operators");

let c = 10;
c += 5;
print(`10 += 5 → ${c}`);

c = 20;
c -= 8;
print(`20 -= 8 → ${c}`);

c = 7;
c *= 3;
print(`7 *= 3 → ${c}`);

c = 40;
c /= 5;
print(`40 /= 5 → ${c}`);

c = 25;
c %= 4;
print(`25 %= 4 → ${c}`);

c = 5;
c += 3;
c *= 2;
print(`Final a → ${c}`);

c = 10;
c -= 2;
c /= 4;
print(`Final a → ${c}`);

c = 8;
c %= 3;
print(`Final a → ${c}`);

c = 6;
c += c;
print(`Final a → ${c}`);

c = 2;
c *= (c += 3);
print(`Final a → ${c}`);

endSection();

section("SECTION 4 – Comparison");

print(`5 == "5" → ${5 == "5"}`);
print(`5 === "5" → ${5 === "5"}`);
print(`0 == false → ${0 == false}`);
print(`0 === false → ${0 === false}`);
print(`null == undefined → ${null == undefined}`);
print(`null === undefined → ${null === undefined}`);
print(`"10" > 5 → ${"10" > 5}`);
print(`"2" > "10" → ${"2" > "10"}`);
print(`true == 1 → ${true == 1}`);
print(`true === 1 → ${true === 1}`);

endSection();

section("SECTION 5 – Logical Operators");

print(`true && false → ${true && false}`);
print(`true || false → ${true || false}`);
print(`false || false → ${false || false}`);
print(`!true → ${!true}`);
print(`!(5 > 2) → ${!(5 > 2)}`);
print(`5 > 3 && 10 > 5 → ${5 > 3 && 10 > 5}`);
print(`5 > 3 && 10 < 5 → ${5 > 3 && 10 < 5}`);
print(`5 < 3 || 10 < 5 → ${5 < 3 || 10 < 5}`);
print(`5 < 3 || 10 > 5 → ${5 < 3 || 10 > 5}`);
print(`(5 > 2 && 3 > 1) || (10 < 2) → ${(5 > 2 && 3 > 1) || (10 < 2)}`);

endSection();

section("SECTION 6 – Ternary");

let age = 20;
print(age >= 18 ? "Adult" : "Minor");

let marks = 45;
print(marks >= 50 ? "Pass" : "Fail");

let number = 7;
print(number % 2 === 0 ? "Even" : "Odd");

let score = 85;
let grade = score >= 90 ? "A" :
            score >= 75 ? "B" :
            score >= 60 ? "C" : "D";
print(`Grade → ${grade}`);

let n = -5;
print(n >= 0 ? "Positive" : "Negative");

endSection();

section("SECTION 7 – Strings");

print("Hello" + " World");
print("John" + " " + "Doe");
print(`${"John"} ${"Doe"}`);
print("10" + 5);
print(5 + "10");

endSection();

section("SECTION 8 – Implicit Type Conversion");

print(`"5" + 2 → ${"5" + 2}`);
print(`"5" - 2 → ${"5" - 2}`);
print(`"5" * 2 → ${"5" * 2}`);
print(`true + 1 → ${true + 1}`);
print(`false + "1" → ${false + "1"}`);

endSection();

section("SECTION 9 – Explicit Conversion");

print(`Number("123") → ${Number("123")}`);
print(`Number("abc") → ${Number("abc")}`);
print(`Number(true) → ${Number(true)}`);
print(`Boolean("") → ${Boolean("")}`);
print(`Boolean("hello") → ${Boolean("hello")}`);

endSection();

section("FINAL RAPID FIRE – Theory");

print(`== compares values, === compares value + type`);
print(`a++ returns old value, ++a returns new value`);
print(`Falsy values → false, 0, "", null, undefined, NaN`);
print(`"-" converts string to number, "+" prefers string concatenation`);
print(`null == undefined is true because both mean "no value"`);

endSection();