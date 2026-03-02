function acceptCookies(){
  document.getElementById("consent").style.display = "none";
  localStorage.setItem("accepted", "yes");
}

if(localStorage.getItem("accepted")){
  document.getElementById("consent").style.display = "none";
}