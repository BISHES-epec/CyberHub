// LOGIN SYSTEM

function register(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

localStorage.setItem(user,pass)

alert("User registered!")

}

function login(){

let user=document.getElementById("user").value
let pass=document.getElementById("pass").value

if(localStorage.getItem(user)==pass){

alert("Login successful")

window.location.href="index.html"

}

else{

alert("Invalid login")

}

}


// FORUM DATABASE

function postMessage(){

let msg=document.getElementById("msg").value

let posts=JSON.parse(localStorage.getItem("posts") || "[]")

posts.push(msg)

localStorage.setItem("posts",JSON.stringify(posts))

displayPosts()

}


function displayPosts(){

let posts=JSON.parse(localStorage.getItem("posts") || "[]")

let area=document.getElementById("posts")

area.innerHTML=""

posts.forEach(p => {

area.innerHTML += "<p>> "+p+"</p>"

})

}

window.onload=displayPosts
