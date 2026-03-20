let card1=document.querySelector("#card1");
let card2=document.querySelector("#card2");
let card3=document.querySelector("#card3");
let card4=document.querySelector("#card4");
let card5=document.querySelector("#card5");
let call=document.querySelector("#call");
let bar=document.querySelector("#bar");
let msg=document.querySelector(".msg");
let turns=document.querySelector("#turns");
let turn=document.querySelector("#turn");
let winner=document.querySelector("#winner");
let win=document.querySelector("#win");
let replay=document.querySelector("#replay");
let allCards=document.querySelector(".cards-set");
let nxt=document.querySelector("#next");
let pick=document.querySelector("#pick");
let pistol=document.querySelector("#pistol");
let liar=document.querySelector("#liar");

msg.innerText="welcome to liar's bar";


let again1=0;
let again2=0;
let again3=0;
let again4=0;
let again5=0;
let again6=0;
let again7=0;
let againc=0;
let isSelected=true;
let selected1=false;
let selected2=false;
let selected3=false;
let selected4=false;
let selected5=false;

let cardplaced="0";

const cardPicker=()=>{
    const cards = [
        "♠️KING♠️", "♦️QUEEN♦️", "♥️QUEEN♥️", "♣️KING♣️",
        "♣️QUEEN♣️", "♠️QUEEN♠️", "♣️KING♣️", "♠️ACE♠️",
        "♥️KING♥️", "♦️QUEEN♦️", "♣️ACE♣️", "♥️ACE♥️",
        "♥️KING♥️", "♠️QUEEN♠️", "♠️ACE♠️", "♦️ACE♦️",
        "♣️QUEEN♣️", "♣️ACE♣️", "🤡 JOKER 🤡", "♥️QUEEN♥️",
        "♠️KING♠️", "♦️KING♦️", "♥️ACE♥️", "♦️ACE♦️"
      ];
      
    const pickedcard=Math.floor(Math.random()*24);
    return cards[pickedcard];
}
let playercard=[cardPicker(),cardPicker(),cardPicker(),cardPicker(),cardPicker()];
console.log(playercard);
let compcard=[cardPicker(),cardPicker(),cardPicker(),cardPicker(),cardPicker(),cardPicker()];
console.log(compcard);


 const tablePicker=()=>{
const table=["KING'S TABLE","QUEEN'S TABLE","ACE'S TABLE"];
const pickedTeble=Math.floor(Math.random()*3);
return table[pickedTeble];
 }
 let table=tablePicker();
 console.log(table);
 bar.innerText =table;

card1.innerText=playercard[0];
card2.innerText=playercard[1];
card3.innerText=playercard[2];
card4.innerText=playercard[3];
card5.innerText=playercard[4];




card1.onclick=()=>{
    if(selected1==false&&isSelected==true){
        pick.play();
        you();
       
        card1.style.border="4px solid red";
        selected1=true;
        card1.style.transform="scale(0.95)";
        card1.style.opacity="0.55";
        cardplaced=playercard[0];
        console.log(cardplaced);
        msg.innerText="Welcome Again:No updates Yet";
        comp();
        call.style.opacity="1";
}
}
card2.onclick=()=>{
    if(selected2==false&&isSelected==true){
        pick.play();
        you();
        
        card2.style.border="4px solid red";
        selected2=true;
        card2.style.transform="scale(0.95)";
        card2.style.opacity="0.55";
        cardplaced=playercard[1];
        console.log(cardplaced);
        msg.innerText="Welcome Again:No updates Yet";
        comp();
        call.style.opacity="1";
}
}
card3.onclick=()=>{
    if(selected3==false&&isSelected==true){
        pick.play();
       you();
       
        card3.style.border="4px solid red";
        selected3=true;
        card3.style.transform="scale(0.95)";
        card3.style.opacity="0.55";
        cardplaced=playercard[2];
        console.log(cardplaced);
        msg.innerText="Welcome Again:No updates Yet";
        comp();
        call.style.opacity="1";
}
}
card4.onclick=()=>{
    if(selected4==false&&isSelected==true){
        pick.play();
       you();
       
        card4.style.border="4px solid red";
        selected4=true;
        card4.style.transform="scale(0.95)";
        card4.style.opacity="0.55";
        cardplaced=playercard[3];
        console.log(cardplaced);
        msg.innerText="Welcome Again:No updates Yet";
        comp();
        call.style.opacity="1";
}
}
card5.onclick=()=>{
    if(selected5==false&&isSelected==true){
        pick.play();
       you();
       
        card5.style.border="4px solid red";
        selected5=true;
        card5.style.transform="scale(0.95)";
        card5.style.opacity="0.55";
        cardplaced=playercard[4];
        console.log(cardplaced);
        msg.innerText="Welcome Again:No updates Yet";
        comp();
        call.style.opacity="1";
}
}


call.style.opacity="0.55";
    call.innerText="NO LIES"
call.onclick=()=>{

    call.innerText="CALL OUT LIAR";
    

if(cardplaced==="1"){

    
   console.log("working");
}else if(cardplaced==="0"){

}
else if(table==="KING'S TABLE"&&cardplaced !=="1"){
    liar.play();
    turns.innerText="YOU : LIAR!!";
        if(cardplaced==="♠️KING♠️"||cardplaced==="♣️KING♣️"||cardplaced==="♦️KING♦️"||cardplaced==="♥️KING♥️"||cardplaced==="🤡 JOKER 🤡")
        {
            playerGun[k];
            console.log(playerGun[k]);
            Pc();
            cardplaced="1";
            call.style.opacity="0.55";
            pdeath();
        }
           
        else{
            compGun[i];
            console.log(compGun[i]);
            pC();
            cdeath();
            cardplaced="1";
            call.style.opacity="0.55";
        }
        
    }else if (table==="QUEEN'S TABLE"&&cardplaced !=="1"){
        turns.innerText="YOU : LIAR!!";
        liar.play();
        if(cardplaced==="♠️QUEEN♠️"||cardplaced==="♣️QUEEN♣️"||cardplaced==="♦️QUEEN♦️"||cardplaced==="♥️QUEEN♥️"||cardplaced==="🤡 JOKER 🤡")
            {
              
                playerGun[k];
                console.log(playerGun[k]);
                Pc();
                pdeath();
                cardplaced="1";
                call.style.opacity="0.55";
            }else{
                
                compGun[i];
            console.log(compGun[i]);
            pC();
            cdeath();
            cardplaced="1";
            call.style.opacity="0.55";
            
            }
        
    }else if(table==="ACE'S TABLE"&&cardplaced !=="1"){
        turns.innerText="YOU : LIAR!!";
        liar.play();
        if(cardplaced==="♠️ACE♠️"||cardplaced==="♣️ACE♣️"||cardplaced==="♦️ACE♦️"||cardplaced==="♥️ACE♥️"||cardplaced==="🤡 JOKER 🤡")
            {
              
                playerGun[k];
                console.log(playerGun[k]);
                Pc();
                pdeath();
                cardplaced="1";
                call.style.opacity="0.55";
            }else{
                
                compGun[i];
            console.log(compGun[i]);
            pC();
            cdeath();
            cardplaced="1";
            call.style.opacity="0.55";
            
            }
        
    }
}


const shot=()=>{

   const death=Math.floor(Math.random()*2);
    return death;
}
let playerGun=["psafe","psafe"];
playerGun[shot()]="pdeath";
let compGun=["csafe","csafe"];
compGun[shot()]="cdeath";
console.log(playerGun,compGun);

const compcall=()=>{
const call=["no","no","yes",];
calling=Math.floor(Math.random()*3);
return call[calling];
}
let called=compcall();
console.log(called);
let j=0;
let i=0;
let k=0;
let comp=()=>{
    
    call.innerText="CALL OUT LIAR";
    if(called==="yes"){
        liar.play();
        turn.innerText="COMPUTER : LIAR!!";
        if(table==="KING'S TABLE"){
            if(cardplaced==="♠️KING♠️"||cardplaced==="♣️KING♣️"||cardplaced==="♦️KING♦️"||cardplaced==="♥️KING♥️"||cardplaced==="🤡 JOKER 🤡")
            {
                
                compGun[i];
                console.log(compGun[i]);
                Cp();
                cdeath();
            }else{
                
                playerGun[k];
                console.log(playerGun[k]);
                cP();
                pdeath();
                
            }
            
        }else if (table==="QUEEN'S TABLE"){
            if(cardplaced==="♠️QUEEN♠️"||cardplaced==="♣️QUEEN♣️"||cardplaced==="♦️QUEEN♦️"||cardplaced==="♥️QUEEN♥️"||cardplaced==="🤡 JOKER 🤡")
                {
                  
                    compGun[i];
                    console.log(compGun[i]);
                    Cp();
                    cdeath();
                }else{
                    
                    playerGun[k];
                    console.log(playerGun[k]);
                    cP();
                    
                    pdeath();
                }
            
        }else if(table==="ACE'S TABLE"){
            if(cardplaced==="♠️ACE♠️"||cardplaced==="♣️ACE♣️"||cardplaced==="♦️ACE♦️"||cardplaced==="♥️ACE♥️"||cardplaced==="🤡 JOKER 🤡")
                {
                  
                    compGun[i];
                    console.log(compGun[i]);
                    Cp();
                    cdeath();
                }else{
                    
                    playerGun[k];
                    console.log(playerGun[k]);
                    cP();
                    pdeath();
                }
            
        }
    }else{
        cardplaced=compcard[j];
        emeny();
        console.log(cardplaced);
        j++;
        console.log(j);
        
    }
    
    called=compcall();
    console.log(called);
}

const cdeath=()=>{
if(compGun[i]==="cdeath"){
    pistol.play();
    console.log("cbye");
    msg.innerText  +="\n\n AND COMPUTER WAS THE CHOSEN ONE";
    
    allCards.style.display="none";
    call.style.display="none";
    turn.style.display="none";
    turns.style.display="none";
   
    win.innerText="YOU WON";
 
    winner.style.display="flex";
}else{
    i++;
    console.log("cno bye");
    console.log(i);
     msg.innerText +="\n\n BUT, COMPUTER GOT LUCKY THIS TIME";
    allCards.style.display="none";
    call.style.display="none";
    turn.style.display="none";
    turns.style.display="none";
    nxt.style.display="block";
     
}

}
const pdeath=()=>{
    if(playerGun[k]==="pdeath"){
        pistol.play();
        console.log("pbye");
     
         msg.innerText +="\n\n AND YOU WERE THE CHOSEN ONE";
         allCards.style.display="none";
         call.style.display="none";
         turn.style.display="none";
         turns.style.display="none";
         
         win.innerText="COMPUTER WON";
    
         winner.style.display="flex";
    }else{
        k++;
        console.log("pno bye");
        console.log(k);
         msg.innerText +="\n\n BUT, YOU GOT LUCKY THIS TIME";
             allCards.style.display="none";
    call.style.display="none";
    turn.style.display="none";
    turns.style.display="none";
    nxt.style.display="block";
    }
    
    }

    const pC=()=>{
        msg.innerText ="YOU CAUGHT COMPUTER LYING";
    }
    const cP=()=>{
        msg.innerText ="COMPUTER CAUGHT YOU LYING";
    }

    const Pc=()=>{
        msg.innerText ="YOU DIDN'T CAUGHT COMPUTER LYING";
    }
    const Cp=()=>{
        msg.innerText ="COMPUTER DIDN'T CAUGHT YOU LYING";
    }

    
const you=()=>{ 
    if(table==="KING'S TABLE"){
       
        turns.innerText="YOU : ONE KING";
    }else if (table==="QUEEN'S TABLE"){
         turns.innerText="YOU : ONE QUEEN";
        
    }else if(table==="ACE'S TABLE"){
       
         turns.innerText="YOU : ONE ACE";
    }
}
const emeny=()=>{
    if(table==="KING'S TABLE"){
        turn.innerText="COMPUTER : ONE KING";
    }else if (table==="QUEEN'S TABLE"){
         turn.innerText="COMPUTER : ONE QUEEN";
        
    }else if(table==="ACE'S TABLE"){
       
         turn.innerText="COMPUTER : ONE ACE";
    }
}



replay.onclick=()=>{
    location.href="index.html";
    replay.style.transform="scale(0.8)";
}
replay.onmouseover=()=>{

    replay.style.border="2px solid red";
}
replay.onmouseleave=()=>{

    replay.style.border="2px solid black";
}
nxt.onclick=()=>{
    location.href="index.html";
       

    
}
