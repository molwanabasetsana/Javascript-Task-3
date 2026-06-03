const resendBtn = document.getElementById("resendBtn");

let seconds = 10;

const countdown = setInterval(() => {

    resendBtn.textContent =
    `Resend Verification (${seconds})`;

    seconds--;

    if(seconds < 0){

        clearInterval(countdown);

        resendBtn.disabled = false;

        resendBtn.textContent =
        "Resend Verification";

    }

}, 1000);

const studentDatabase = [

{
    id:1,
    firstName:"Sibahle",
    lastName:"Makinta",
    email:"sibaM@gmail.com",
    course:"JavaScript",
    age:26
},

{
    id:2,
    firstName:"Bongiwe",
    lastName:"Zulu",
    email:"bongszulu@gmail.com",
    course:"AWS",
    age:25
},

{
    id:3,
    firstName:"Mike",
    lastName:"Mkhize",
    email:"mike@gmail.com",
    course:"HTML",
    age:20
},

{
    id:4,
    firstName:"Grace",
    lastName:"Wilson",
    email:"graceywill23@gmail.com",
    course:"CSS",
    age:23
},

{
    id:5,
    firstName:"David",
    lastName:"Taylor",
    email:"david@gmail.com",
    course:"React",
    age:25
}

];

function synchronousDemo(){

    console.log("Step-1 - The function is starting");

    console.log("Step-2 - The Process is in action");

    console.log("Step-3 - The function reached the final stage");

}

synchronousDemo();


function displayStudents(){

    studentDatabase.forEach(student => {

        console.log(student);

    });

}

setTimeout(() => {

    console.log("Student Records:");

    displayStudents();

}, 3000);