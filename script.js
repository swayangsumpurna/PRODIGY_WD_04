document.addEventListener('DOMContentLoaded', function(){
    var top = document.querySelector('.top');
    if(!top) return;
    top.addEventListener('mousemove', function(e){
        var x = e.clientX, y = e.clientY;
        top.style.background = `radial-gradient(200px 120px at ${x}px ${y}px, rgba(255, 206, 231, .35), transparent 60%)`;
    });
});

 