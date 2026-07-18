function checkGrade(){

    let percentage = document.getElementById("percentage").value;
    let result = document.getElementById("result");

    if(percentage > 100 || percentage < 1 || percentage == ""){
        result.innerHTML = "Invalid Percentage";
        result.style.color = "red";
        return;
    }

    let grade = "";

    if(percentage >= 90){
        grade = "A+";
    }
    else if(percentage >= 80){
        grade = "A";
    }
    else if(percentage >= 70){
        grade = "B";
    }
    else if(percentage >= 60){
        grade = "C";
    }
    else if(percentage >= 50){
        grade = "D";
    }
    else if(percentage >= 40){
        grade = "E";
    }
    else if(percentage >= 33){
        grade = "F";
    }
    else{
        grade = "Fail";
    }

    result.innerHTML = "Grade: " + grade;
    result.style.color = "green";
}