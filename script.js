import { countryList } from "./codes.js";
const base_url =
  "https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_WgGrSem8aSywfk7rOq8NFJlcouus4auf9KhDBUEk";

const dropdowns = document.querySelectorAll(".dropdown select");

const fromCurr = document.querySelector(".from select");

const toCurr = document.querySelector(".to select");

const btn = document.querySelector(".btn");

const msg = document.querySelector(".msg");

for (let select of dropdowns) {
  for (let CurrCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerHTML = CurrCode;
    newOption.value = CurrCode;
    if (select.name === "from" && CurrCode === "USD") {
      newOption.selected = "selected";
    } else if (select.name === "to" && CurrCode === "INR") {
      newOption.selected = "selected";
    }
    select.append(newOption);
  }
  select.addEventListener("change", (evt) => {
    changeFlag(evt.target);
  });
}
 const changeFlag = (element)=>{
    let CurrCode = element.value;
    let CountryCode = countryList[CurrCode];
 
    // let flag = document.getElementsByTagName("img")[0]
    // flag.src = `https://flagsapi.com/${CountryCode}/flat/64.png`;
    
    let newSrc = `https://flagsapi.com/${CountryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
 }

 btn.addEventListener("click", async (evt)=>{
    evt.preventDefault();
    let amount =document.querySelector(".amount input");
    let finalAmount = amount.value;
    if(finalAmount === "" || finalAmount < 1){
        finalAmount = 1;
        finalAmount.value = "1";
    }
    // console.log(fromCurr.value,toCurr.value)
    
    let CurrData = await fetch("https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_WgGrSem8aSywfk7rOq8NFJlcouus4auf9KhDBUEk");
    console.log(CurrData)
    let x =  await CurrData.json();
    let rate = x.data[toCurr.value]
    
   let FinalExchangeValue = (amount.value) * (rate);

   msg.innerText = `${amount.value} USD = ${FinalExchangeValue} ${toCurr.value}`;
   
 })


// async function apiCheck() {
//     let CurrData = await fetch("https://api.freecurrencyapi.com/v1/latest?apikey=fca_live_WgGrSem8aSywfk7rOq8NFJlcouus4auf9KhDBUEk");
//     let x =  await CurrData.json();
//     console.log(x.data[fromCurr]);
// } 

// apiCheck();