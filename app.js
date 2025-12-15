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
console.log(typeof(vide))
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
});/*
let swiperCards = new Swiper('.card__content', {
    // Optional parameters
    slidesPerView:10,
    loop: true,
   spaceBetween:14,
    // If we need pagination
    pagination: {
      el: '.swiper-pagination',
      clickable: true,
      dynamicBullets:true,
    },
  
    // Navigation arrows
    navigation: {
      nextEl: '.swiper-button-next',
      prevEl: '.swiper-button-prev',
    },
  
    // And if we need scrollbar
    breakpoints:{
        600:{
            slidesPerView:6,
        },
        968:{
            slidesPerView:7,
        } 
    },
 });*/e
/*
  const req=new XMLHttpRequest();

  req.onerror=function(){
    console.log("error")
    console.log(this);
  };
  req.onload=function(){
    if(req.status=200){
       const img =new Image();
       img.src=URL.createObjectURL(this.response);
    }
  };
  req.open('GET','https://icanhazdadjoke.com/j/<joke_id>.png');
  req.send();*/
  /*fetch('https://catfact.ninja/fact')
   .then(res => {
   console.log("response waiting to parse ..", res)
   return res.json()
})
 .then(data => {
   let text= (JSON.stringify(data))
 console.log(text[2])
 })
  .catch(e => {
   console.log("error",e)
 })*//*
 const fetchbitcoinprice= async ()=>{
    try{
    const res=await fetch('https://catfact.ninja/fact')
    const data= await res.json();
    console.log(data)
 } catch(e){
    console.log(e)
 }
}*/
var today=new Date();
var day=today.getDay();
console.log(day);
