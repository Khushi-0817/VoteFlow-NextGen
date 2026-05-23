function registerUser(){

const user={

name:
document.getElementById('regName').value,

email:
document.getElementById('regEmail').value,

password:
document.getElementById('regPassword').value,

state:
document.getElementById('regState').value,

voterId:
document.getElementById('regVoterId').value

};

localStorage.setItem(
'user',
JSON.stringify(user)
);

alert(
'Account Created Successfully'
);

window.location.href='login.html';

}

function userLogin(){

const savedUser=
JSON.parse(
localStorage.getItem('user')
);

const email=
document.getElementById('userEmail').value;

const password=
document.getElementById('userPassword').value;

if(
savedUser &&
email===savedUser.email &&
password===savedUser.password
){

localStorage.setItem(
'loggedInUser',
JSON.stringify(savedUser)
);

window.location.href=
'dashboard.html';

}
else{

alert(
'Voter not recognized'
);

}

}

function adminLogin(){

const username=
document.getElementById('adminUser').value;

const password=
document.getElementById('adminPass').value;

if(
username==='admin'
&&
password==='admin123'
){

window.location.href=
'admin-dashboard.html';

}
else{

alert(
'Invalid admin credentials'
);

}

}

function verifyVoter(){

const enteredName=
document.getElementById('name').value;

const enteredVoterId=
document.getElementById('voterId').value;

const savedUser=
JSON.parse(
localStorage.getItem('loggedInUser')
);

const result=
document.getElementById('result');

if(

savedUser &&

enteredName.toLowerCase()
===
savedUser.name.toLowerCase()

&&

enteredVoterId
===
savedUser.voterId

){

result.innerHTML=`

<div class="feed-item">

✅ Verified Voter

<br><br>

Name: ${savedUser.name}

<br><br>

State: ${savedUser.state}

<br><br>

Voter ID: ${savedUser.voterId}

<br><br>

Status: Eligible

</div>

`;

}
else{

result.innerHTML=`

<div class="feed-item"
style="
background:#FEE2E2;
color:#DC2626;
">

❌ Voter Not Recognized

</div>

`;

}

}

async function changeState(){

const state=
document.getElementById('stateSelector').value;

const response=
await fetch(
`http://localhost:5000/api/state/${state}`
);

const data=
await response.json();

document.getElementById('party')
.innerText=
data.leadingParty;

document.getElementById('turnout')
.innerText=
data.turnout;

document.getElementById('constituencies')
.innerText=
data.constituencies;

}

async function selectState(state){

document.getElementById(
'stateSelector'
).value=state;

changeState();

}

function updateClock(){

const clock=
document.getElementById('clock');

if(clock){

clock.innerText=
new Date()
.toLocaleTimeString();

}

}

setInterval(
updateClock,
1000
);

const tickerMessages=[

'✔ Bihar vote synchronization completed',

'✔ Maharashtra analytics refreshed',

'✔ Karnataka turnout updated',

'✔ API monitoring healthy'

];

let tickerIndex=0;

function updateTicker(){

const ticker=
document.getElementById('ticker');

if(ticker){

ticker.innerText=
tickerMessages[tickerIndex];

tickerIndex=
(tickerIndex+1)
%
tickerMessages.length;

}

}

setInterval(
updateTicker,
3000
);