let activities = JSON.parse(localStorage.getItem("fitness")) || [];

function addActivity(){

let steps = document.getElementById("steps").value;
let exercise = document.getElementById("exercise").value;
let time = document.getElementById("time").value;
let calories = document.getElementById("calories").value;

let activity = {
steps: Number(steps),
exercise: exercise,
time: Number(time),
calories: Number(calories)
};

activities.push(activity);

localStorage.setItem("fitness", JSON.stringify(activities));

displayActivities();
updateDashboard();
}

function displayActivities(){

let list = document.getElementById("activityList");
list.innerHTML = "";

activities.forEach(a => {

let li = document.createElement("li");

li.textContent =
`${a.exercise} - ${a.time} min | Steps: ${a.steps} | Calories: ${a.calories}`;

list.appendChild(li);

});
}

function updateDashboard(){

let totalSteps = 0;
let totalCalories = 0;

activities.forEach(a=>{
totalSteps += a.steps;
totalCalories += a.calories;
});

let stepGoal = 10000;
let calorieGoal = 500;

document.getElementById("stepsBar").style.width =
(totalSteps/stepGoal*100) + "%";

document.getElementById("caloriesBar").style.width =
(totalCalories/calorieGoal*100) + "%";

}

displayActivities();
updateDashboard();