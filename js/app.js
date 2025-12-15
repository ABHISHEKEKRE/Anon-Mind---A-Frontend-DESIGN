var v = document.querySelectorAll("video");
var i=2;
var j=3;
var k=4;

/*v.forEach(function (video) {
    video.style.position = 'absolute';
    video.style.top = '0';
    video.style.left = '0';
    newFunction(video);
});

function newFunction(video) {
    video.style.width = '100%';
    video.style.height = '100%';
    video.style.objectFit = 'cover';
    video.style.borderRadius = '60px';
    video.style.borderStyle = 'solid';
    video.style.borderColor = '#E5FF99';
    
    video.style.transform='scale(0.4,0.43) translateX(20%)';
    video.style.transition= 'transform 1s ease-in-out';
    video.style.boxShadow = 'inset 5px 5px 10px 12px rgba(16, 16, 16, 0.5)';
}*/
var vide =document.getElementById("f1")
var Container=document.getElementsByClassName("video-container")
setTimeout(()=>{
    setTimeout(()=>{
       
        vide.play();
    },1)
     setTimeout(()=>{
        
     document.getElementById("f1").style.transform='translateX(-223px) translateY(-81px) scale(0.7, 0.75)';

    },100)
    
    document.getElementById("ff").style.display="block";
    document.getElementById("of").style.display="block";
    document.getElementById("oof").style.display="block";
},5000)
var leftbutton=document.getElementById("scroll")
var rightbutton=document.getElementById("scrollri")
vide.addEventListener('mouseover',function(){
    leftbutton.style.display='block';
    rightbutton.style.display='block';
});
vide.addEventListener('mouseout',function(){
    leftbutton.style.display='none';
    rightbutton.style.display='none';
});
 