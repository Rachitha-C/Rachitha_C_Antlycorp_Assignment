$(function(){
	$('#header').load('shared/header.html');
	$('#footer').load('shared/footer.html');	
});
window.onload = function() {
    const slides = document.getElementById('slides');
    const totalSlides = 4; 
    let index = 0;
    function moveNext() {
        index++;
        slides.style.transition = "transform 0.5s ease-in-out";
        slides.style.transform = `translateX(-${index * 100}%)`;
        if (index === totalSlides - 1) {
            setTimeout(() => {
            slides.style.transition = "none";
            slides.style.transform = "translateX(0%)";
            index = 0;
            }, 500); 
        }
    }
    setInterval(moveNext, 4000);
};