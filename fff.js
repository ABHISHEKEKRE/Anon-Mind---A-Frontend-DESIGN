var today=new Date();
var day=today.getDay();
console.log(day);
var daylist=["sun","mon","tue","wed","thu","fri","sat"];
console.log(today.getMonth()+"/"+today.getDate()+"/"+today.getFullYear());
console.log(today.getDate())
console.log(today.getFullYear())
var cc="w3resource";
function an(id){
    var el=document.getElementById(id);
    var textno=el.childNodes[0]
    console.log(typeof(textno));
    var text=textno.data;
    console.log(typeof(text));
}
for(let i=9;i>=0;i--){
    console.log(cc[i]);
}
var num=Math.ceil(Math.random()*10);
console.log(num);
var gnum=prompt('Guess the number between 1 and 10 inclusive');
if(gnum===num){
    console.log('Matched');
}
else{
    console.log(gnum);
}