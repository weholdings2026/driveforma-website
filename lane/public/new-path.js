"use strict";
document.getElementById("new").onclick=()=>{
 const bytes=crypto.getRandomValues(new Uint8Array(24));
 document.getElementById("candidate").textContent=Array.from(bytes,n=>n.toString(16).padStart(2,"0")).join("");
};