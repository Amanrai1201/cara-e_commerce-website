let  navbar = document.querySelector("#navbar");


let menubar = document.querySelector(".menu-bar")
.addEventListener("click",function(){
    navbar.style.right = "0px"
}
)

let  closebtn = document.querySelector(".close")
.addEventListener("click",function(){
    navbar.style.right = "-300px"
})
