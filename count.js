//javascript for counter functionality
document.addEventListener("DOMContentLoaded",function(){
    let count = 0;
    const counterdisplay=document.getElementById("countdisplay");
    const counterbutton=document.getElementById("countbutton");
    //add event listerner to button
    counterbutton.addEventListener("click", function(){
        count++;
        //update the display
    //counterdisplay.textContent='you clicked \''+count+ '\ time';
    counterdisplay.textContent='you clicked '+count+ ' time';
    });   
    
});