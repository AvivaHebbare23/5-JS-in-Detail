var x = 70;
var y = 90;
document.getElementById("number_result").innerHTML = x + y;
document.getElementById("string_result").innerHTML = String(x) + String(y)+"<hr>";

try {
    addalert("Welcome guest!");
}
catch(err)
{
    document.getElementById("error_message").innerHTML = err.message+"<hr>";
}

const add = (a, b, c) => a + b + c;
document.getElementById("res").innerHTML= add(4, 6, 3);