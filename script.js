const menuBtn = document.getElementById("menu-btn");
const links = document.getElementById("links");

menuBtn.addEventListener('click', function(){
    links.classList.toggle("showData");
        //console.log(links);
}); 



var acc = document.getElementsByClassName("accordion");
var i;

for (i = 0; i < acc.length; i++) {
  acc[i].addEventListener("click", function() {
    
    this.classList.toggle("active");

    
    var panel = this.nextElementSibling;
    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
}