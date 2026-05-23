const express = require('express');

const app = express();

const PORT = 5000;

const electionData = {

"West Bengal":{
leadingParty:"BJP",
turnout:"81%",
constituencies:"294"
},

"Bihar":{
leadingParty:"BJP",
turnout:"74%",
constituencies:"243"
},

"Uttar Pradesh":{
leadingParty:"BJP",
turnout:"72%",
constituencies:"403"
},

"Maharashtra":{
leadingParty:"INC",
turnout:"71%",
constituencies:"288"
},

"Karnataka":{
leadingParty:"INC",
turnout:"73%",
constituencies:"224"
},

"Tamil Nadu":{
leadingParty:"DMK",
turnout:"76%",
constituencies:"234"
},

"Punjab":{
leadingParty:"AAP",
turnout:"75%",
constituencies:"117"
},

"Delhi":{
leadingParty:"AAP",
turnout:"69%",
constituencies:"70"
},

"Gujarat":{
leadingParty:"BJP",
turnout:"67%",
constituencies:"182"
},

"Rajasthan":{
leadingParty:"INC",
turnout:"74%",
constituencies:"200"
},

"Kerala":{
leadingParty:"LDF",
turnout:"77%",
constituencies:"140"
},

"Odisha":{
leadingParty:"BJD",
turnout:"75%",
constituencies:"147"
},

"Jharkhand":{
leadingParty:"JMM",
turnout:"71%",
constituencies:"81"
},

"Assam":{
leadingParty:"BJP",
turnout:"78%",
constituencies:"126"
},

"Haryana":{
leadingParty:"BJP",
turnout:"69%",
constituencies:"90"
},

"Madhya Pradesh":{
leadingParty:"BJP",
turnout:"73%",
constituencies:"230"
},

"Chhattisgarh":{
leadingParty:"INC",
turnout:"76%",
constituencies:"90"
},

"Goa":{
leadingParty:"BJP",
turnout:"79%",
constituencies:"40"
},

"Tripura":{
leadingParty:"BJP",
turnout:"82%",
constituencies:"60"
},

"Manipur":{
leadingParty:"BJP",
turnout:"80%",
constituencies:"60"
},

"Nagaland":{
leadingParty:"NDPP",
turnout:"84%",
constituencies:"60"
},

"Mizoram":{
leadingParty:"MNF",
turnout:"83%",
constituencies:"40"
},

"Sikkim":{
leadingParty:"SKM",
turnout:"79%",
constituencies:"32"
},

"Arunachal Pradesh":{
leadingParty:"BJP",
turnout:"81%",
constituencies:"60"
},

"Meghalaya":{
leadingParty:"NPP",
turnout:"78%",
constituencies:"60"
},

"Telangana":{
leadingParty:"INC",
turnout:"71%",
constituencies:"119"
},

"Andhra Pradesh":{
leadingParty:"TDP",
turnout:"80%",
constituencies:"175"
},

"Jammu and Kashmir":{
leadingParty:"NC",
turnout:"68%",
constituencies:"90"
}

};

app.get('/api/state/:state',(req,res)=>{

const state = req.params.state;

if(electionData[state]){

res.json(
electionData[state]
);

}
else{

res.status(404).json({
error:'State not found'
});

}

});

app.listen(PORT,()=>{

console.log(
`API running on http://localhost:${PORT}`
);

});