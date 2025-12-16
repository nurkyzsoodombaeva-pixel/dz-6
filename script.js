var myString = "Hello";
var myNumber = 42;
var notDefined; 

console.log("undefined:", notDefined);

console.log("false:", myNumber < 10);

console.log("true:", myNumber > 10);

console.log("NaN:", myString * myNumber);

console.log("number:", myNumber);

console.log("string:", myString);




var a = prompt("Введите сумму покупки ($):");

var b = parseFloat(a);

if (isNaN(b) || b < 0) {
    console.error("Ошибка: Введено некорректное значение. Пожалуйста, введите положительное число.");
} else {
    var c = 0;

    if (b >= 1000) {
        c = 0.15;
    } else if (b >= 500) {
        c = 0.10;
    } else if (b >= 100) {
        c = 0.05;
    }

    var d = b * c;
    var e = b - d;

    console.log("Сумма покупки: $" + b.toFixed(2));

    if (c > 0) {
        console.log("Скидка: " + (c * 100) + "% ($" + d.toFixed(2) + ")");
        console.log("Итоговая сумма со скидкой: $" + e.toFixed(2));
    } else {
        console.log("Скидка не предоставляется.");
        console.log("Итоговая сумма: $" + e.toFixed(2));
    }
}
