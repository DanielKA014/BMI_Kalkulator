function showAmerika() {
    document.getElementById("amerika").style.display = "block";
    document.getElementById("global").style.display = "none";
    document.getElementById("weight_amerika").value = "none";
    document.getElementById("height_amerika").value = "none";
    document.getElementById("message_amerika").innerHTML = "";
    document.getElementById("heading_amerika").innerHTML = ""
    document.getElementById("result_amerika").innerHTML = "";

}
function showGlobal() {
    document.getElementById("global").style.display = "block";
    document.getElementById("amerika").style.display = "none";
    document.getElementById("weight_global").value = "none";
    document.getElementById("height_global").value = "none";
    document.getElementById("message_global").innerHTML = "";
    document.getElementById("heading_global").innerHTML = ""
    document.getElementById("result_global").innerHTML = "";
}



function menghitungBmiAmerika() {
    let weight_amerika = document.getElementById("weight_amerika").value;
    let height_amerika = document.getElementById("height_amerika").value;

    let bmi_amerika = weight_amerika / (height_amerika * height_amerika) * 703;

    document.getElementById("heading_amerika").innerHTML = "BMI kamu adalah : "
    document.getElementById("result_amerika").innerHTML = bmi_amerika.toFixed(2);

    if (bmi_amerika <= 18.4) {
        document.getElementById("message_amerika").innerHTML = "kamu underweight"
    } else if (bmi_amerika >= 18.5 && bmi_amerika <= 29.9) {
        document.getElementById("message_amerika").innerHTML = "kamu Stabil"
    } else {
        document.getElementById("message_amerika").innerHTML = "kamu Overweight"
    }
}
function menghitungBmiGlobal() {
    let weight_global = document.getElementById("weight_global").value;
    let height_global = document.getElementById("height_global").value;

    let bmi_global = weight_global / (height_global * height_global);

    document.getElementById("heading_global").innerHTML = "BMI kamu adalah : "
    document.getElementById("result_global").innerHTML = bmi_global.toFixed(2);

    if (bmi_global <= 18.4) {
        document.getElementById("message_global").innerHTML = "BMI kamu underweight"
    } else if (bmi_global >= 18.5 && bmi_global <= 29.9) {
        document.getElementById("message_global").innerHTML = "BMI kamu Bagus"
    } else {
        document.getElementById("message_global").innerHTML = "BMI kamu Overweight"
    }
}

function reset_amerika() {
    document.getElementById("message_amerika").innerHTML = "";
    document.getElementById("heading_amerika").innerHTML = ""
    document.getElementById("result_amerika").innerHTML = "";
    document.getElementById("weight_amerika").value = "";
    document.getElementById("height_amerika").value = "";
}

function reset_global() {
    document.getElementById("message_global").innerHTML = "";
    document.getElementById("heading_global").innerHTML = ""
    document.getElementById("result_global").innerHTML = "";
    document.getElementById("weight_global").value = "";
    document.getElementById("height_global").value = "";
}