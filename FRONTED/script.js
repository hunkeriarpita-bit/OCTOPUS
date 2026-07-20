// ===================== SEARCH ELEMENTS =====================

const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const cardsContainer = document.getElementById("cards");

// ===================== INTERNSHIP DATA =====================

const internships = [

{
    title:"Java Developer Intern",
    company:"Infosys",
    location:"Pune",
    type:"Nearby"
},

{
    title:"Frontend Developer",
    company:"Google",
    location:"Bangalore",
    type:"Remote"
},

{
    title:"Python Developer",
    company:"TCS",
    location:"Remote",
    type:"Remote"
},

{
    title:"Web Developer",
    company:"Wipro",
    location:"Mumbai",
    type:"Nearby"
},

{
    title:"Hackathon 2026",
    company:"IIT Bombay",
    location:"Mumbai",
    type:"Hackathons"
},

{
    title:"Java Full Stack",
    company:"Capgemini",
    location:"Hyderabad",
    type:"Java"
},

{
    title:"Python AI Intern",
    company:"Microsoft",
    location:"Remote",
    type:"Python"
},

{
    title:"Web Development Intern",
    company:"Zoho",
    location:"Chennai",
    type:"Web Dev"
}

];

// ===================== SHOW CARDS =====================

function showCards(data){

cardsContainer.innerHTML="";

if(data.length===0){

cardsContainer.innerHTML="<h2>No Internship Found</h2>";
return;

}

data.forEach(function(item){

cardsContainer.innerHTML+=`

<div class="card">

<h2>${item.title}</h2>

<p><strong>Company:</strong> ${item.company}</p>

<p><strong>Location:</strong> ${item.location}</p>

<p><strong>Category:</strong> ${item.type}</p>

<button>Apply Now</button>

</div>

`;

});

}

showCards(internships);

// ===================== SEARCH =====================

searchBtn.addEventListener("click",function(){

const value=searchInput.value.toLowerCase();

const result=internships.filter(function(item){

return item.title.toLowerCase().includes(value) ||

item.company.toLowerCase().includes(value);

});

showCards(result);

});

// ===================== ENTER KEY =====================

searchInput.addEventListener("keyup",function(e){

if(e.key==="Enter"){

searchBtn.click();

}

});

// ===================== FILTER BUTTONS =====================

const filters=document.querySelectorAll(".filter-btn");

filters.forEach(function(btn){

btn.addEventListener("click",function(){

const filter=btn.innerText;

if(filter==="All"){

showCards(internships);
return;

}

const result=internships.filter(function(item){

return item.type===filter;

});

showCards(result);

});

});

// ===================== APPLY BUTTON =====================

cardsContainer.addEventListener("click",function(e){

if(e.target.tagName==="BUTTON"){

alert("Application feature will be added in Backend.");

}

});