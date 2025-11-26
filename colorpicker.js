const colorPicker = document.getElementById("color");
const colorOutput = document.getElementById("color-output");

addEventListener("input", (event) => {
    colorOutput.innerText = colorPicker.value;
    navigator.clipboard.writeText(colorPicker.value);
})

colorPicker.oninput = () => {
    document.body.style.backgroundColor = colorPicker.value;
    document.getElementById("color-output").style.fontSize = "25px";
    document.getElementById("color-output").style.color = "white";
}
