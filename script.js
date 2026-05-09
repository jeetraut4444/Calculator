let input = document.querySelector(".input");
let buttons = document.querySelectorAll(".button");

buttons.forEach(function(btn) {

    btn.onclick = function() {

        let value = btn.textContent;

        if (value == "AC") {
            input.value = "";
        }

        else if (value == "DEL") {
            input.value = input.value.slice(0, -1);
        }

        else if (value == "=") {
            input.value = eval(input.value);
        }

        else {
            input.value = input.value + value;
        }

    }

});