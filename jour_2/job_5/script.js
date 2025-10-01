window.addEventListener('scroll',function name() {
const target = document.getElementById("colorRed");
if (window.scroLLY >= 1000){
target.style.backgroundColor = "red";
target.style.display ="block";
}else{
    target.style.display = "block";

}else{
    target.style.display = "transparent";

}
});
