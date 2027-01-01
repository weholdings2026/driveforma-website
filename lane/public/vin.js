"use strict";
// Shared by the advisor and planner. The only network function accepts
// a masked eleven-position pattern, never a serial number or full VIN.
window.LaneVin=(()=>{
 function vehiclePattern(raw){
  const vin=raw.trim().toUpperCase().replace(/[\s-]/g,"");
  if(!/^[A-HJ-NPR-Z0-9]{8}[0-9X][A-HJ-NPR-Z0-9]{8}$/.test(vin))return "";
  // 49 CFR 565.15, tables III and IV. Catch transcription errors locally.
  const weights=[8,7,6,5,4,3,2,10,0,9,8,7,6,5,4,3,2];
  const value=c=>/\d/.test(c)?c:"12345678123457923456789"["ABCDEFGHJKLMNPRSTUVWXYZ".indexOf(c)];
  const remainder=[...vin].reduce((sum,c,i)=>sum+Number(value(c))*weights[i],0)%11;
  return vin[8]===String(remainder===10?"X":remainder)?vin.slice(0,8)+"*"+vin.slice(9,11):"";
 }
 function patternYear(pattern){
  const index="ABCDEFGHJKLMNPRSTVWXY123456789".indexOf(pattern[9]);
  return index<0?"":String((/\d/.test(pattern[6])?1980:2010)+index);
 }
 async function decodePattern(pattern,signal){
  if(!/^[A-HJ-NPR-Z0-9]{8}\*[A-HJ-NPR-Z0-9]{2}$/.test(pattern))return null;
  const yearCode=patternYear(pattern);
  if(!yearCode)return null;
  const response=await window.fetch("https://vpic.nhtsa.dot.gov/api/vehicles/decodevinvalues/"+pattern+"?format=json&modelyear="+yearCode,{
   credentials:"omit",referrerPolicy:"no-referrer",cache:"no-store",redirect:"error",
   signal:signal||window.AbortSignal?.timeout?.(12000)
  });
  if(!response.ok)throw new Error("lookup");
  const v=(await response.json()).Results?.[0];
  const read=k=>{
   const text=String(v?.[k]??"").trim().slice(0,90);
   return /^(?:unknown|not applicable|not available|n\/a|null|-+)$/i.test(text)?"":text;
  };
  // Errors 6 and 14 indicate missing information. A conflicting year,
  // invalid position or proposed correction must not silently change a car.
  const year=read("ModelYear")||yearCode,make=read("Make"),model=read("Model");
  if(year!==yearCode||!v||read("SuggestedVIN").replace(/[ *-]/g,"")||!read("ErrorCode").split(/,\s*/).every(c=>["0","6","14"].includes(c)))return null;
  const drive=read("DriveType").match(/\b(AWD|4WD|FWD|RWD)\b/i)?.[1].toUpperCase();
  const electrification=read("ElectrificationLevel");
  const kind=/PHEV|plug.in hybrid/i.test(electrification)?"PHEV":/BEV|battery electric/i.test(electrification)?"BEV":/HEV|hybrid/i.test(electrification)?"HEV":"";
  return {year,make,model,trim:read("Trim"),drive,kind,speeds:Number(read("TransmissionSpeeds")),litres:Number(read("DisplacementL")),
   transmission:read("TransmissionStyle"),body:read("BodyClass")};
 }
 return Object.freeze({vehiclePattern,patternYear,decodePattern});
})();
