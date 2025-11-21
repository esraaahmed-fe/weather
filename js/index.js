let navItem=document.getElementById("navItem")
let navbarToggler=document.getElementById("navbarToggler")
let navlink=document.querySelectorAll(".nav-link")
navItem.classList.add("text-center")



// navbar

navbarToggler.addEventListener("click",()=>{
navlink.forEach(link=>{
     link.classList.add("no-hover"); });
})

navlink.forEach(link => {
    link.addEventListener("click", () => {
        navlink.forEach(l => {
            if(l !== link) {        
                l.classList.remove("add-border"); 
            }
        });

        link.classList.add("add-border");
    });
});
// search
var findBtn = document.getElementById("findBtn");
var search = document.getElementById("search");

function getDayName(dateString){
const days=[
  "saturday",
  "sunday",
  "monday",
  "tuesday",
  "wednesday",
  "thursday",
  "friday"
]
let date =new Date(dateString);
return days[date.getDay()]
}


async function getWeather(city) {
  var res = await fetch(`https://api.weatherapi.com/v1/forecast.json?key=eeb2f4b099234769a32221102251811&q=${city}&days=3`);

  var data = await res.json();

  displayData(data);
}


getWeather("cairo");





function displayData(data) {
  let today = data.forecast.forecastday[0];
  let tomorrow = data.forecast.forecastday[1];
  let dayAfter = data.forecast.forecastday[2];

  var cartona = "";

  cartona +=  ` <div class="col-md-12 col-lg-4 ">
                <div class="boxes ">
                    <div class="header d-flex justify-content-between">
    <div>${getDayName(today.date)}</div>
    <div>${ (today.date)}</div>
                    </div> 
                    <div class="box ">
                        <div class="country"> ${data.location.name}</div>
                        <div class="degree d-flex ">
                            <div class="num">
                                <span>${today.day.avgtemp_c}</span>
                                <sup>o</sup>
                                <span>c</span>
                            </div>
                <div class="moon-image">
<img src="https:${today.day.condition.icon} " alt="">
                </div>
                            </div>
                        <div class="clear ">${today.day.condition.text}</div>
                        <div class="images ">
<img src="./images-daniels/images-daniels1 (2).png"  alt=""><span class="me-3 ms-1">20%</span>
<img src="./images-daniels/images-daniels1 (4).png"  alt=""><span class="me-3 ms-1">18km/h</span>
<img src="./images-daniels/images-daniels1 (5).png"  alt=""><span class="me-3 ms-1">East</span>
                         

                        </div>
                    </div>
                </div>
            </div>


            <div class="col-md-12 col-lg-4 ">
                <div class="boxess text-center  ">
                    <div class="headerr  ">
    <div class="Friday">${getDayName(tomorrow.date)}</div>
   
                    </div> 
                    
                       <div class="boxx">
                      <div class="sun-icon m-3">
                     
<img src="https:${tomorrow.day.condition.icon} " alt="">

                      </div>
                      <div class=" d m-3">${tomorrow.day.maxtemp_c}<sup>o</sup><span>c</span></div>
                      <div class="f m-3">${tomorrow.day.mintemp_c}<sup>o</sup></div>
                        <div class="clear m-3">${tomorrow.day.condition.text}</div>
           
                    </div>
                     

                         

                       
                   
                </div>
            </div>
            <div class="col-md-12 col-lg-4 ">
                <div class="boxes3 text-center ">
                    <div class="header ">
    <div>${getDayName(dayAfter.date)}</div>
  
                    </div> 
                    <div class="boxx">
                      <div class="sun-icon m-3">
                       <img src="https:${dayAfter.day.condition.icon} " alt="">
                      </div>
                      <div class="d m-3">${dayAfter.day.maxtemp_c}<sup>o</sup><span>c</span></div>
                      <div class=" f m-3">${dayAfter.day.mintemp_c}<sup>o</sup></div>
                        <div class="clear m-3">${dayAfter.day.condition.text}</div>
           
                    </div>
                </div>
            </div>`;
  document.getElementById("rowData").innerHTML = cartona;
}

search.addEventListener("keydown", function () {
  getWeather(search.value);

} );

