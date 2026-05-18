function signup(){

const username =
document.getElementById(
"username"
)?.value.trim()

const password =
document.getElementById(
"password"
)?.value.trim()

if(!username || !password){

alert(
"Enter details"
)

return

}

localStorage.setItem(
"weatherUser",
username
)

localStorage.setItem(
"weatherPass",
password
)

alert(
"Account Created"
)

}

function login(){

const username =
document.getElementById(
"username"
)?.value.trim()

const password =
document.getElementById(
"password"
)?.value.trim()

const savedUser =
localStorage.getItem(
"weatherUser"
)

const savedPass =
localStorage.getItem(
"weatherPass"
)

if(
username===savedUser
&&
password===savedPass
){

window.location.href =
"weather.html"

}
else{

document.getElementById(
"message"
).textContent =
"Invalid Login"

}

}

function logout(){

window.location.href =
"index.html"

}

async function getWeather(){

const city =
document.getElementById(
"city"
).value.trim()

if(!city){

return

}

const key =
"1172848d8a7043ccbca184837261705"

const url =
`https://api.weatherapi.com/v1/current.json?key=${key}&q=${encodeURIComponent(city)}`

try{

const res =
await fetch(url)

const data =
await res.json()

if(data.error){

document.getElementById(
"result"
).innerHTML =
"City not found"

return

}

document.getElementById(
"result"
).innerHTML = `

<h2>

📍 ${data.location.name},
${data.location.country}

</h2>

<p>

🌡 ${data.current.temp_c}°C

</p>

<p>

☁ ${data.current.condition.text}

</p>

<p>

💧 ${data.current.humidity}%

</p>

`

}

catch{

document.getElementById(
"result"
).innerHTML =
"Error"

}

}