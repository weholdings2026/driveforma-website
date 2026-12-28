"use strict";
// Resolve only a matching region, model, year and equipment group.
(window.LaneSchedules ||= []).push(function(r,{c,y,b,model,engine,kind,us,ca,s,ev,guide,found,general,minder,basic,manual,hondas}){
  if(b==="Volkswagen"||b==="Audi"){
   const vw=b==="Volkswagen";
   const mi=(miles,km,months=0)=>[us?miles:km,months];
   const publisher="https://ownersliterature.vw.com/owners-literature-service/v1/document/";
   const normal="These are normal-use intervals. Check the linked booklet for the exact engine and gearbox, extra work in severe conditions and any earlier reminder.|以下為一般行駛周期。請參閱手冊核對引擎和變速箱、嚴苛行車環境下的額外保養，並留意較早出現的保養提示。|以下为常规驾驶周期。请查阅手册核对发动机和变速箱、严苛工况下的额外保养，并留意提前出现的保养提示。";
   if(c==="MX"&&(y===2025||y===2026)&&!ev){
    return general({visit:[15000,12]},vw?"https://www.vw.com.mx/es/experiencia/tips/mantenimiento-preventivo-autos.html":"https://www.audi.com.mx/es/servicios-al-cliente/Audi_plus/servicios_mantenimiento/");
   }
   if((us||ca)&&vw&&kind!=="FCEV"){
    const docs={"2006":"12fc5fd7-9a91-4f05-adaa-bf311ecb9267","2007":"875e5377-46c8-4d46-8f16-0d1365769220","2008":"50a00bd3-879d-46a4-a440-3d66a3906ae7","2009":"ea009979-8dd7-47d4-819d-667563faa101","2010":"de8b259f-8d11-4511-8754-d2a1cda75fc1","2011":"ce283b19-b48b-41b2-baab-a1f04c81af4f","2012":"903e84e8-1ae4-4437-9640-90a1a8a31586","2013":"8db4252c-5991-4f79-a654-5c725d09bdf8","2014":"033ff2d5-58e3-4663-97cf-1bbdb864258d","2015":"e6d745d2-dc65-41eb-89b8-843fdeacb5ab","2016":"5789467f-1689-492a-9c45-152bcb849b79","2017":"79833ead-258d-4acf-ba6a-5be91876f4d2","2018":"ceacbe76-21f0-44a9-977e-74ce3a9ff0b3","2019":"dc4d245a-d485-4782-9408-e67bb42236e2","2020":"3d28a878-048b-4a7c-8afe-faa81cea6919","2021":"b84f4eef-af10-494e-9115-309968da22d7","2022":"7902c126-ce9f-44ea-842e-754effc6d27c","2023":"7f3ce02f-ee20-4e97-8747-fb18f14b9b66","2024":"2721b3eb-0228-4be4-94d6-0b8e24dbf74c","2025":"760f5f9a-0290-4dfe-adf0-30d03981a9ad","2026":"d063309f-f793-4d23-8799-a4ff5ffb3850","2027":"4c46edcd-bc91-4fa5-83e5-0f4775b80a39"};
    const url=publisher+docs[y];
    if(docs[y]&&!/^ROUTAN\b/.test(s)&&!(ca&&(y===2016||y===2027))){
     const golfR=/^GOLF R(?:\b|4M)/.test(s);
     if(y<=2008&&!ev){
      const spec={cabin:y===2006?mi(20000,32000,24):[0,24]};
      if(y<=2007||/NEW BEETLE|CITY/.test(s))spec.brakeFluid=[0,24];
      if(y===2006&&/^1\.8 L\b/.test(engine)&&/Turbo/i.test(engine))spec.oil=mi(5000,8000);
      return found(spec,url,"specific","Selected items only. Your engine's mileage table may call for a cabin filter sooner. Follow the booklet for the first oil service and later changes.|只列部分項目。引擎保養里數表可能要求提早更換冷氣濾芯。請按手冊安排首次及其後的機油保養。|仅列部分项目。发动机保养里程表可能要求提早更换空调滤芯。请按手册安排首次及以后的机油保养。");
     }
     if(y===2009&&!ev){
      const spec={oil:mi(10000,15000,12),cabin:[0,24]};
      if(/NEW BEETLE/.test(s))spec.brakeFluid=[0,24];
      else if(/^(TOUAREG|EOS|PASSAT|JETTA|GTI|RABBIT|GOLF|TIGUAN)\b/.test(s))spec.brakeFluid=[0,36,0,24];
      return found(spec,url,"specific",normal);
     }
     if(y>=2010){
      const brakeFluid=ca?[0,24]:[0,36,0,24],cabin=mi(40000,60000,24);
      if(kind==="BEV"&&y>=2015&&y!==2016&&y<=2026){
       const spec={visit:mi(10000,15000,12)};
       if(us||y>=2019)spec.brakeFluid=brakeFluid;
       if(us&&y===2015)spec.cabin=[20000,24];
       if(y===2017&&us||y>=2018)spec.cabin=y>=2023||y===2021?[0,24]:cabin;
       return found(spec,url,"specific",normal);
      }
      if(!ev){
       const spec={oil:mi(10000,15000,12),brakeFluid,cabin};
       spec.air=golfR&&y<2015?mi(40000,60000,48):mi(60000,90000,72);
       if(kind==="Diesel"&&y<=2015){
        if(/^TOUAREG\b/.test(s)||y===2012&&/^PASSAT\b/.test(s))spec.fuelFilter=mi(40000,60000);
        else if(/^(?:NEW )?(BEETLE|JETTA|GOLF)\b/.test(s)||y>=2013&&/^PASSAT\b/.test(s))spec.fuelFilter=mi(60000,90000);
       }else if(!kind){
        if(y!==2016&&(golfR||y>=2019&&y<=2024&&/^ARTEON\b/.test(s)||y>=2020&&y<=2022&&/^PASSAT\b/.test(s)||y>=2018&&y<=2021&&/^GOLF\b/.test(s)&&/^1\.8 L\b/.test(engine))){
         spec.plug=mi(40000,60000,y>=2026?72:48);
        }else if(y>=2018&&/^(ATLAS|GTI|GOLF GTI|TAOS)\b/.test(s)||y>=2019&&/^(JETTA|GLI|TIGUAN)\b/.test(s)&&!(y>=2025&&/^JETTA\b/.test(s)&&!/\bGLI\b/.test(s))&&!/\bLIMITED\b/.test(s)||y>=2018&&y<=2021&&/^GOLF\b/.test(s)&&/^1\.4 L\b/.test(engine)){
         spec.plug=mi(80000,120000,72);
        }else if(y<=2017&&y!==2016&&/^(TIGUAN|TOUAREG|EOS)\b/.test(s)){
         spec.plug=mi(60000,90000,72);
        }
       }
       return found(spec,url,"specific",normal);
      }
     }
    }
    if(/^ROUTAN\b/.test(s)&&y>=2010&&y<=2014&&!ev){
     const oil=y===2010?mi(6000,9600):y<=2012?mi(8000,13000):mi(10000,16000,12);
     return found({oil,rotate:oil},url,"specific",normal);
    }
   }
   if((us||ca)&&!vw&&kind!=="FCEV"){
    const docs={"2009":"91bff00e-1c29-48ec-a2b7-05415f74568b","2010":"ef0564b3-d00b-4772-8e2c-da5af1286f1d","2011":"555b51f2-9ae3-4d7f-8515-846bf752a68f","2012":"d3189446-f50e-41b5-ac73-9320c7c2a5a6","2013":"82351e10-fbc4-4808-9f2b-1733d38780a6","2014":"1528447a-ebed-44a0-8753-f1a9d185f7c9","2017":"b869b84b-4b5c-41cd-a248-552e187511f7","2018":"87926a0a-6b66-4e0a-ae49-917b53b29e12","2019":"15eeee43-1570-44af-8be7-add9f2eee99d","2020":"7d9f2a5f-b059-4e60-a495-346faa3e6f2e","2021":"39380391-c9a5-4eb6-9a87-d210a24fb8ab","2022":"e2efa6cd-1160-4c01-b60d-72d45b1cc61d","2023":"d6fb3a36-4c6e-45c1-9cf9-ce828b9a44d8","2024":"5f8087f1-8581-4d69-82f1-694e072daf15","2025":"1ac1b327-7f16-4943-b2f9-fea42fcc5a50","2026":"48f34af1-bcd3-497e-9722-2f07ce2a1ee6","2027":"5d5f4fa1-3065-48a3-b89a-7ab49a9ee08e"};
    const electricDocs={"2019":"735a39af-1388-49b0-96eb-10088ed5d5e7","2020":"cf97f63b-bf88-4814-8261-982f3911f4ef","2021":"39380391-c9a5-4eb6-9a87-d210a24fb8ab","2022":"20fe6e07-0447-43f4-9a85-a98f254e154c","2023":"dd194685-d547-4d44-9a52-1ba677586cbf","2025":"1ac1b327-7f16-4943-b2f9-fea42fcc5a50","2026":"48f34af1-bcd3-497e-9722-2f07ce2a1ee6","2027":"3917287e-6f5f-4521-82b2-e2e38fc9aea9"};
    const shared=[2017,2018,2021,2025,2026].includes(y);
    const short=s.replace(/^(RS|SQ|TT)\s+(?=[Q0-9]|RS)/,"$1").replace(/^RSQ /,"RSQ");
    if(ev&&electricDocs[y]&&(us||shared)){
     return found({visit:mi(10000,15000,12),brakeFluid:[0,24],cabin:mi(20000,30000,24)},publisher+electricDocs[y],"specific",normal);
    }
    if(!ev&&y===2009){
     const spec=us?{oil:[5000,0,10000,0]}:{};
     if(kind!=="Diesel"&&!/^A4\b|^A8\b/.test(s)){
      if(/^TTS\b/.test(s)||/^(A3|TT)\b/.test(s)&&/^3\.2 L\b/.test(engine))spec.plug=us?[35000,36,40000,36]:[55000,36,60000,36];
      else spec.plug=us?[55000,72,60000,72]:[85000,72,90000,72];
     }
     if(Object.keys(spec).length)return found(spec,publisher+docs[y],"specific","Check the service table for all other time limits and earlier visits.|其他時限及較早到期的項目請參閱保養表。|其他时限和更早到期的项目请查阅保养表。");
    }
    if(!ev&&ca&&y>=2013&&y<=2016){
     const canada="https://www.audi.ca/content/dam/nemo/ca/NoMo/care-and-maintenance/Service-schedule-pdfs/EN/Model-Year-"+y+"-English.pdf";
     return found({oil:[8000,12,15000,12],brakeFluid:[0,24],cabin:[25000,24,30000,24]},canada,"specific","The first visit is at 8,000 km or one year. Audi’s text gives a 15,000 km or one-year interval after that. Its mileage chart marks the next major service at 25,000 km.|首次保養為 8,000 公里或一年。Audi 的文字說明為之後每 15,000 公里或一年，里數表則列明下一次大保養為 25,000 公里。|首次保养为 8,000 公里或一年。奥迪的文字说明为之后每 15,000 公里或一年，里程表则列明下次大保养为 25,000 公里。");
    }
    if(!ev&&us&&y>=2010&&y<=2014){
     const spec={oil:[5000,12,10000,12],brakeFluid:[0,24],cabin:[15000,24,20000,24]};
     if(y===2010&&kind!=="Diesel")spec.plug=/^A[45]\b/.test(s)&&/^2\.0 L\b/.test(engine)?[35000,36,40000,36]:[55000,72,60000,72];
     return found(spec,publisher+docs[y],"specific",normal);
    }
    if(!ev&&docs[y]&&y>=2017&&(us||shared)){
     const spec={oil:mi(10000,15000,12),brakeFluid:[0,24],cabin:mi(20000,30000,24)};
     if(y===2018&&!/^A8\b/.test(short))spec.air=/^RS7\b/.test(short)?mi(40000,60000):mi(60000,90000);
     if(y>=2019&&!(y===2025&&/^SQ5\b/.test(short)||y===2026&&/^S?Q5\b/.test(short))){
      spec.air=y>=2021&&/^RS[67]\b/.test(short)?mi(20000,30000):y===2027&&/^SQ5\b/.test(short)?mi(40000,60000):mi(60000,90000);
     }
     if(kind!=="Diesel"){
      const fast=mi(30000,45000,36),std=mi(40000,60000,72),long=mi(60000,90000,72),extended=mi(80000,120000,72);
      if(y===2017){
       if(/^RS3\b/.test(short))spec.plug=fast;
       else if(/^Q3\b|^SQ5\b|^R8\b/.test(short))spec.plug=long;
       else if(/^A3\b/.test(short)&&kind==="PHEV")spec.plug=std;
      }else if(y===2018){
       if(/^(RS3|RS5|TTRS)\b/.test(short))spec.plug=fast;
       else if(/^(Q3|R8)\b/.test(short)||/^(A6|A7|Q7)\b/.test(short)&&/^3\.0 L\b/.test(engine))spec.plug=long;
       else if(/^(A3|S3|A4|S4|A5|S5|Q5|SQ5|TT|TTS)\b/.test(short)||/^(A6|Q7)\b/.test(short)&&/^2\.0 L\b/.test(engine))spec.plug=std;
      }else{
       if(y===2019&&/^(RS3|RS5|TTRS)\b/.test(short)||y===2020&&/^(RS3|S6|S7|S8|SQ7|SQ8|RSQ8|TTRS)\b/.test(short)||y>=2021&&y<=2025&&/^(RS3|RS5|S6|RS6|S7|RS7|S8|SQ7|SQ8|RSQ8|TTRS)\b/.test(short)||y>=2026&&/^(RS3|RS6|RS7|S8|SQ7|SQ8|RSQ8|SQ9)\b/.test(short)){
        spec.plug=fast;
       }else if(/^(A3|Q3|TT)\b/.test(short)&&y<=2025||y>=2026&&/^A3\b/.test(short)){
        spec.plug=extended;
       }else if(y>=2020&&y<=2023&&/^R8\b/.test(short)||y===2019&&/^Q7\b/.test(short)&&/^3\.0 L\b/.test(engine)){
        spec.plug=long;
       }else if(/^(S3|A4|S4|A5|S5|A6|A7|Q5|SQ5|Q7|Q8|TTS)\b/.test(short)||y>=2026&&/^(A8|Q9)\b/.test(short)||y===2027&&/^Q3\b/.test(short)){
        spec.plug=std;
       }
      }
     }
     return found(spec,publisher+docs[y],"specific",normal);
    }
    if(ca&&y>=2017&&y<=2026)return general({visit:[15000,12]},"https://www.audi.ca/en/customer-area/maintenance-service/audi-care/layer/drawer-audi-care/");
   }
  }

  // BMW Group. Count actual engine oil services, never multiply a CBS estimate by an assumed mileage.
  if((us||ca)&&(b==="BMW"||b==="MINI")){
   const docs={
 "0": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2026/BMW_MY26_All_Models_Maintenance_with_BEVs_2025-09-25_ADA.pdf",
 "1": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2025/BMW_MY25_Maintenance_with_BEVs.pdf",
 "2": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2022/BMW_2022_All_Models_Maintenance_ADA.pdf",
 "3": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2024_mini_maintenance.pdf",
 "4": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2018/2018-BMW-Maintenance.pdf",
 "5": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2020/5A0BC07_20MY_BMW_Maintenance_FINAL_Print_withCover_042220.pdf",
 "6": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2018_MINI_Maintenance.pdf",
 "7": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2007/2007-BMW-3Series-Service-Warranty-Information.pdf",
 "12": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2017/2017-BMW-Maintenance.pdf",
 "14": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2021/5A1BC92_21MY_BMW_Maintenance_FINAL_Print_withCover_111220.pdf",
 "16": "https://www.bmwusa.com/content/dam/bmw/common/warranty-books/2023/BMW-MY-2023-All-Models-Maintenance-%28On-line%29.pdf",
 "18": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2017_MINI_Maintenance.pdf",
 "19": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2019_MINI_Maintenance.pdf",
 "21": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2020_MINI_Maintenance.pdf",
 "22": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2021_MINI_Maintenance.pdf",
 "23": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2022_MINI_Maintenance.pdf",
 "25": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2023_MINI_Maintenance.pdf",
 "29": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2008/2008-BMW-3Series-Service-Warranty-Information.pdf",
 "32": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-1Series-3Series-5Series-6Series-Service-Warranty-Information.pdf",
 "33": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-335d-Service-Warranty-Information.pdf",
 "34": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2012/2012-BMW-1Series-3Series-5Series-6Series-Z4-Service-Warranty-Information.pdf",
 "35": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-X1-X3-X5-X6-Service-Warranty-Information.pdf",
 "36": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "37": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-M3-Service-Warranty-Information.pdf",
 "38": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "39": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-3Series-5Series-7Series-Service-Warranty-Information.pdf",
 "41": "https://www.bmw.ca/en/service-portal/service-inclusive.html",
 "50": "https://mini.ca/en/owners/mini-service",
 "56": "https://www.miniusa.com/content/dam/mini/PDF/warranties/MINI_MY2025_All_Models_Maintenance_2025-03-07_1K.pdf",
 "68": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2016_MINI_Clubman_Convertible_and_Hardtop_Service_Warranty_Information.pdf",
 "69": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2016_MINI_Countryman_and_Paceman_Service_Warranty_Information.pdf",
 "71": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2014_MINI_Service_Warranty_Information.pdf",
 "72": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2014_MINI_Cooper_Service_Warranty_Information.pdf",
 "74": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2011_MINI_Service_Warranty_Information.pdf",
 "75": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2009/2009-BMW-1Series-3Series-5Series-6Series-Service-Warranty-Information.pdf",
 "76": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-M3-M5-M6-Service-Warranty-Information.pdf",
 "77": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-X5-X6-Service-Warranty-Information.pdf",
 "78": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2008/2008-BMW-1Series-Service-Warranty-Information.pdf",
 "79": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-X5-X6-Service-Warranty-Information.pdf",
 "80": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2012/2012-BMW-X3-X5-X6-Service-Warranty-Information.pdf",
 "81": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-X3-X5-X6-Service-Warranty-Information.pdf",
 "82": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-X3-X4-X5-X6-Service-Warranty-Information.pdf",
 "83": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-X1-X3-X4-X5-X6-Service-Warranty-Information.pdf",
 "85": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-7Series-Service-Warranty-Information.pdf",
 "86": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2011/2011-BMW-X5M-X6M-Service-Warranty-Information.pdf",
 "87": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2014/2014-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "88": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-7Series-Service-Warranty-Information.pdf",
 "89": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "90": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2016/2016-BMW-2Series-4Series-6Series-Z4-Service-Warranty-Information.pdf",
 "91": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2013/2013-BMW-X5M-X6M-Service-Warranty-Information.pdf",
 "92": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2010/2010-BMW-Z4-Service-Warranty-Information.pdf",
 "93": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2010_MINI_Service_Warranty_Information.pdf",
 "96": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2012_All_Models.pdf",
 "97": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2013_All_Models.pdf",
 "98": "https://www.miniusa.com/content/dam/mini/PDF/warranties/2015_MINI_Service_Warranty_Information.pdf",
 "99": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2015/2015-BMW-M3-M4-M5-M6-Service-Warranty-Information.pdf",
 "113": "https://www.bmwusa.com/content/dam/bmw/marketUS/common/warranty-books/2019/2019-BMW-Maintenance.pdf"
};
   const mini=b==="MINI",diesel=kind==="Diesel",mcar=/^(?:M[234568]\b|X[3456]\s*M\b|XM\b)/.test(s);
   const advice=(...parts)=>[0,1,2].map(i=>parts.filter(Boolean).map(t=>t.split("|")[i]).join(i?"":" ")).join("|");
   const cbs="Check the service display for the next date or remaining distance. Follow an earlier reminder.|請在車內保養畫面查看下次保養日期或剩餘里數。如有較早提示，請按提示保養。|请在车内保养界面查看下次保养日期或剩余里程。如有更早提醒，请按提醒保养。";
   const oil="Count scheduled engine oil services in your records. Some jobs may have no separate dashboard reminder.|請按紀錄計算定期換機油的次數。部分項目未必另有儀錶提示。|请按记录计算定期更换机油的次数。有些项目可能没有单独的仪表提醒。";
   const production="The brake fluid clock starts at production. Check the car’s date if it entered service later.|煞車油週期從出廠日期起計。若較遲才首次上路，請核對車內顯示的日期。|制动液周期从出厂日期算起。如果首次上路较晚，请核对车内显示的日期。";
   const cabin="Replace the cabin filter every second oil service.|每換兩次機油，更換冷氣濾芯。|每换两次机油，更换空调滤芯。";
   const freq=["","","second","third","fourth","fifth","sixth"];
   const air=n=>n?"Replace the engine air filter every "+freq[n]+" oil service, sooner in dust.|每換 "+n+" 次機油，更換引擎空氣濾芯，多塵路況需提早處理。|每换 "+n+" 次机油，更换发动机空气滤芯，多尘路况需提前处理。":"";
   const plug=n=>n&&!diesel?"Replace spark plugs every "+freq[n]+" oil service.|每換 "+n+" 次機油，更換火嘴。|每换 "+n+" 次机油，更换火花塞。":"";
   const fuel="Replace the diesel fuel filter every fourth oil service.|每換四次機油，更換柴油濾芯。|每换四次机油，更换柴油滤芯。";
   const forBook=(id,rules,...notes)=>found(rules,docs[id],"monitor",advice(cbs,...notes));
   if(ca&&y>=(mini?2023:2022)&&y<=2027){
    return forBook(mini?50:41,{},ev?
     "On an electric car, use the on-board service list. Check your manual for the brake fluid, cabin filter and vehicle inspection requirements.|電動車請依照車內保養清單，並在手冊核對煞車油、冷氣濾芯及車輛檢查要求。|电动车请依照车内保养清单，并在手册核对制动液、空调滤芯和车辆检查要求。":
     "The car calculates when service is due. Check the oil service and brake fluid entries separately in your vehicle’s service menu.|車輛會計算保養時間。請在車內保養選單分別查看機油保養和煞車油的提示。|车辆会计算保养时间。请在车内保养菜单中分别查看机油保养和制动液提醒。");
   }
   if(us&&mini&&y>=2010&&y<=2025&&!diesel){
    const jcw=/JOHN COOPER WORKS|JCW/.test(s),large=/COUNTRYMAN|PACEMAN/.test(s);
    const id={2010:93,2011:74,2012:96,2013:97,2014:/HARDTOP/.test(s)?72:71,2015:98,2016:large?69:68,2017:18,2018:6,2019:19,2020:21,2021:22,2022:23,2023:25,2024:3,2025:56}[y];
    if(ev&&y>=2020)return forBook(id,{},"Check vehicle inspections and brake fluid in the service menu. Confirm the cabin filter timing in the booklet for the electric model.|請在車內保養選單查看車輛檢查及煞車油提示，並按電動版手冊核對冷氣濾芯的週期。|请在车内保养菜单查看车辆检查及制动液提醒，并按电动版手册核对空调滤芯周期。");
    if(!ev&&y<=2013){
     const rules={brakeFluid:[0,24],cabin:[0,24]};
     if(y<=2011)rules.oil=[0,12];
     if(y<=2012)rules.plug=[jcw?30000:60000,0];
     return forBook(id,rules,production,y===2013&&oil,y===2013&&plug(jcw?3:6));
    }
    if(!ev)return forBook(id,{},oil,cabin,air(y<2016||id===69?5:4),plug(jcw&&(y===2015||id===69)?3:6));
   }
   if(us&&!mini){
    const book={2017:12,2018:4,2019:113,2020:5,2021:14,2022:2,2023:16,2025:1,2026:0}[y];
    if(ev&&((y===2025&&/^I(?:4|5|7|X)\b/.test(s))||(y===2026&&/^I(?:5|X)\b/.test(s)))){
     const rules={visit:[0,24]};
     if(!/^I4\b/.test(s)){rules.steering=[0,y===2026?48:24];rules.kit=[0,y===2026?48:24]}
     return forBook(book,rules,"Check the vehicle inspection and brake fluid dates. Extra steering and tire kit checks depend on the model and equipment.|請查看車輛檢查及煞車油的到期日。額外轉向系統及補胎套裝檢查視乎車型及配備。|请查看车辆检查和制动液的到期日。额外转向系统和补胎套装检查视车型和配置而定。");
    }
    if(!ev&&book!==undefined&&/^(?:M?[2345678]\d|M[234568]\b|X[1234567M]|Z4)/.test(s)){
     let a=0,p=0;
     if(y>=2025){a=mcar||/^M?[357]\d/.test(s)?3:4;p=mcar?3:6}
     else if(y>=2020){
      a=mcar||/^M760/.test(s)&&y<=2022?3:4;
      if(y===2020)a=mcar||/^(?:M550|750|M760)/.test(s)?3:/^(?:230|M240|430|440|530E|640|740|745)/.test(s)?4:0;
      if(y===2023)a=/^XM/.test(s)?4:mcar?3:s.startsWith("X")?4:0;
      p=mcar&&!(y===2023&&/^XM/.test(s))?3:6;
     }
     return forBook(book,{},oil,cabin,air(a),plug(p));
    }
    if(!ev&&y>=2007&&y<=2016){
     const suv=/^X(\d)/.exec(s)?.[1],series=/^(?:ACTIVEHYBRID\s*|M)?([1-7])/.exec(s)?.[1],z=/^Z4/.test(s);
     const set=x=>series&&x.includes(series),xset=x=>suv&&x.includes(suv);
     if(y>=2014){
      const id=mcar?y===2015&&/^M[3456]\b/.test(s)&&99:
       set("357")?[36,38,39][y-2014]:z||set("246")?[87,89,90][y-2014]:xset(["356","3456","13456"][y-2014])?[81,82,83][y-2014]:0;
      if(id){
       let a=5,p=6;
       if(mcar){a=3;p=0}
       if(z&&/35I/.test(s))p=4;
       if(id===81&&suv==="6")p=0;
       if(id===39&&set("7"))a=0;
       if(id===83&&suv==="4"&&/M40I/.test(s)){a=3;p=3}
       if(id===83&&suv==="1")a=4;
       if(y===2016&&diesel)a=3;
       if(id===39&&/^750I XDRIVE/.test(s))a=3;
       else if(id===39&&/^(?:340I|740I|750I)/.test(s))a=4;
       return forBook(id,{},oil,cabin,air(a),plug(p),diesel&&fuel);
      }
     }else{
      let id=0,n=0,p=0;
      if(mcar){
       if(y===2010&&/^M[356]\b/.test(s)){id=76;n=37000}
       if(y===2011&&xset("56")){id=86;n=30000;p=2}
       if(y===2013&&xset("56")){id=91;n=30000;p=2}
       if(y===2013&&/^M[356]\b/.test(s)){id=37;p=/^M3/.test(s)?3:4}
      }else if((y===2007&&set("3"))||(y===2008&&set("13"))){
       id=y===2007?7:set("1")?78:29;
       if(y===2008)n=/^[13]28/.test(s)?100000:/^[13]35/.test(s)?45000:0;
      }else if((y===2009||y===2010)&&set("1356")){
       if(diesel){if(y===2010&&/^335D/.test(s))id=33}
       else{
        id=y===2009?75:32;
        if(/^(?:135|335|535)/.test(s)){n=45000;p=3}
        if(/^(?:128|328|528|550|6)/.test(s)){n=y===2009?100000:60000;p=y===2009?6:4}
       }
      }else if(y===2010&&z){id=92;n=/30I/.test(s)?60000:/35I/.test(s)?45000:0}
      else if(y===2011&&set("7")){id=85;n=/^740/.test(s)?45000:60000;p=n/15000}
      else if(y===2012&&(set("1356")||z)){
       id=34;
       if(/^(?:128|135|328|335|535|550|650|528)|^Z4.*(?:35|28)I/.test(s)){
        n=/^335IS|^Z4.*35I/.test(s)?45000:/^528|^Z4.*28I/.test(s)?30000:60000;p=n/15000;
       }
      }else if(y===2013&&set("7")){id=88;p=4}
      else if(y>=2010&&xset(["56","56","356","1356"][y-2010])){
       id=[79,77,80,35][y-2010];
       p=y===2010&&suv==="6"&&/35I/.test(s)?3:4;
       if(y<=2012)n=p*15000;
      }
      if(id){
       const rules={brakeFluid:[0,24]};
       if(y<=2011&&id!==86)rules.oil=[0,12];
       if(n&&!diesel)rules.plug=[n,0];
       return forBook(id,rules,production,p&&!diesel&&plug(p));
      }
     }
    }
   }
  }

  if((us||ca)&&b==="Volvo"&&y>=2018&&y<=2027){
   const older={2018:kind==="PHEV"||/T8|HYBRID/.test(s)?"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt80f26c7e3156af2d/684189e6ead0f6a3f33536e1/2018_US_Hybrid_Wty_Manual_CC_02-09-17.pdf?branch=prod_alias":"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt3adb02be8afa18ca/684189e68fb0320c24550dac/VCUSAwk_1717non-hybrid_warranty_CC_02-09-17.pdf?branch=prod_alias",2019:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt2ad4609db7f7435c/684189f1ead0f60f003536e7/2019_Volvo_Warranty_Manual_01-23-18.pdf?branch=prod_alias",2020:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltc23eea22432e621d/684189fcbbad491c7df90f7e/Volvo_Wty_Manual_2020_CC_05-14-19.pdf?branch=prod_alias",2021:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt90b030f1159d2e0a/68418a060635ffb21a0a2172/Volvo_Wty_Manual_2021_CC_05-29-2020.pdf?branch=prod_alias"};
   if(ev){
    const src=(us?{2022:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt8b0d82150602fe7b/6a29cb65ffc12327f53c5333/2022_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2023:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt275d891a9bbef110/6a29cb60b9a3ec73b21288c0/2023_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2024:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltc53f99933d6c0543/6a29cb56dcb18db094ce6647/2024_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2025:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt5f5eeaa792dafc9f/6a29cb51e3ad016c620efb4b/2025_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2026:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt22bd517b635ffca9/6a29cb4cdae7b4bc40b05b92/2026_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf",2027:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt35f61a57efd3876e/6a29cb38dcb18de509ce6643/2027_FSM_Maintenance_Sheets_Fully_Electric_6.8.26.pdf"}:{2024:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt4f19a914b40839f4/68418a38c0bac2e8c68bb704/WTY572.04.23_Volvo_MY2024_Recharge_PE_Wty_Manual_CC_02-07-23.pdf?branch=prod_alias",2025:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt25bc3c9dacdc12e9/68418a43ead0f6d3093536f7/Volvo_MY2025_Fully_Elec_Wty_Manual.pdf?branch=prod_alias"})[y];
    if(src){
     const dist=ca?32000:y===2027&&/^EX60\b/.test(s)?25000:20000;
     const q={visit:[dist,24],cabin:[dist,ca?12:24]};
     if(us&&y<=2025)q.brakeFluid=[40000,24];
     if(ca&&y===2024)q.brakeFluid=[0,24];
     return found(q,src,"specific","Replace the cabin filter sooner in heavy traffic or dust. Check the chart for additional work on your electric drive unit.|經常在繁忙或多塵路段行車，可提早更換冷氣隔塵網。請查閱保養表，確認電驅動系統的額外保養項目。|经常在拥堵或多尘路段行驶，可提前更换空调滤芯。请查阅保养表，确认电驱动系统的额外保养项目。");
    }
   }else if(kind!=="Diesel"){
    const src=older[y]||(us?{2022:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltb47d7a5aea734683/6a29cb631bba922d61aadaa4/2022_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26.pdf",2023:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt81f15f82d8a8280f/6a29cb5edcb18dc4dbce664b/2023_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26_%281%29.pdf",2024:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blte903c4602d5671e9/6a29cb536b589f3053b06110/2024_FSM_Maintenance_Sheets_ICE_PHEV_MHEV_6.8.26.pdf",2025:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/blt1f1676a16c88494e/6a29cb4fc1351a105b5ed89d/2025_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf",2026:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltba75f77fb5bd8706/6a29cb47b9a3ec74c61288bc/2026_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf",2027:"https://azure-eu-assets.contentstack.com/v3/assets/bltccbab8edae0354cd/bltc8bc9110f1a915ec/6a29ca706b589f6324b0610c/2027_FSM_Maintenance_Sheets_PHEV_MHEV_6.8.26.pdf"}:{2023:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt9457ec6b00ce52fa/68418a2bf08427878c2c38ac/Volvo_MY2023_Wty_Manual_WTY570_WEB_06-02-22.pdf?branch=prod_alias",2024:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltc4b32369182e59fc/68418a38bbad493e1af90f8d/WTY570.04.23_Volvo_Warranty_Manual_2024_CC_02-16-23.pdf?branch=prod_alias",2025:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/bltb96fb3caac38ca35/68418a43c0bac265288bb708/Volvo_Wty_Manual_2025.pdf?branch=prod_alias",2026:"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt64f63922801365b3/68befcff77695bc622621aea/MY2026_WTY570.02.25_Hybrid_Wty_Manual_WEB_03-04-25.pdf?branch=prod_alias"})[y];
    if(src){
     const q={oil:[us?10000:16000,12],cabin:[us?20000:32000,12],air:[us?40000:64000,0],plug:[us?60000:96000,0]};
     if(y<=2021)q.brakeFluid=[us?40000:64000,36];
     else if(y<=(us?2025:2024))q.brakeFluid=[0,36];
     if(us&&y>=2022)q.timingBelt=[150000,120];
     const note=q.brakeFluid?"Volvo recommends yearly brake fluid changes in humid climates or mountainous areas. Heavy traffic or dust may call for earlier filter service.|在潮濕氣候或山區行車，Volvo 建議每年更換煞車油。經常塞車或多塵時可提早更換濾芯。|在潮湿气候或山区行驶，沃尔沃建议每年更换制动液。经常堵车或多尘时可提前更换滤芯。":"Check brake fluid condition at service. Heavy traffic or dust can shorten cabin filter life.|保養時檢查煞車油狀況。經常塞車或多塵會縮短冷氣隔塵網的壽命。|保养时检查制动液状况。经常堵车或多尘会缩短空调滤芯的寿命。";
     return found(q,src,"specific",note);
    }
    if(ca)return general({visit:[16000,0]},"https://www.volvocars.com/en-ca/l/scheduled-maintenance/","Volvo Canada shows an example of the first six service visits. Check your model’s booklet for the time limit and exact work.|Volvo 加拿大以首六次保養作例子。請查閱所屬車款的手冊，核對時間上限及項目。|沃尔沃加拿大以前六次保养为例。请查阅相应车型的手册，核对时间上限和项目。");
   }
  }
  if((us||ca)&&b==="Polestar"&&ev){
   const n=s.match(/^(?:POLESTAR\s*)?([234])\b/)?.[1];
   if(n)return general({visit:[us?20000:30000,24]},"https://www.polestar.com/"+(us?"us":"en-ca")+"/polestar-"+(n==="4"?"4-models/polestar-4-coupe":n)+"/specifications"+(n==="3"?"":"/"),"Polestar gives this as a general service limit for the model. Follow an earlier in-car alert or the schedule in your vehicle’s booklet.|這是 Polestar 公布的車款一般保養上限。請按車內較早的提示或隨車手冊安排保養。|这是极星公布的车型一般保养上限。请按车内较早的提示或随车手册安排保养。");
  }
  if((us||ca)&&b==="Porsche"){
   if(ca&&y===2026&&!kind&&/^MACAN(?: T| S| GTS)?(?: AWD)?$/.test(s)){
    const trim=s.replace(/ AWD$/,"").toLowerCase().replace(" ","-");
    if((trim==="macan"||trim==="macan-t")?/^2(?:\.0)? L\b/.test(engine):/^2\.9 L\b/.test(engine))
     return found({visit:[15000,12]},"https://www.porsche.com/canada/en/models/macan/macan-models/"+trim+"/","specific","Porsche Canada lists this main service interval under Service and Warranty. Check the service display and maintenance booklet for the work due at each visit.|保時捷加拿大在保養及保用資料列明此主要保養週期。每次應做的項目以車內提示和保養手冊為準。|保时捷加拿大在保养及保修资料中列明此主要保养周期。每次应做的项目以车内提示和保养手册为准。");
   }
   const mac=/^MACAN\b/.test(s),cay=/^CAYENNE\b/.test(s),diesel=kind==="Diesel"||/DIESEL/.test(s);
   if(!ev&&y>=2015&&y<=2018&&(mac&&!diesel||cay&&(!diesel||us))){
    const q={oil:[diesel?5000:us?10000:15000,12],brakeFluid:[0,24],air:diesel?[60000,72]:[us?80000:120000,48],rearDiff:[us?160000:240000,192]};
    if(mac){
     q.plug=[us?30000:45000,48];q.at=[us?40000:60000,48];
    }else{
     q.frontDiff=q.at=[us?160000:240000,192];
     const hy=kind==="PHEV"||/HYBRID/.test(s),sport=/^CAYENNE S\b/.test(s);
     if(diesel||hy||sport)q.transfer=q.at.slice();
     if(!diesel&&!/GTS/.test(s))q.plug=hy||!sport&&!/TURBO/.test(s)?[us?40000:60000,48]:[us?30000:45000,48];
    }
    return found(q,mac?"https://files.porsche.com/filestore/download/usa/none/porscheservice-macan-maintenance-2015/default/bd91c5c2-263a-11e9-80c4-005056bbdc38/Macan-2015-on-Maintenance.pdf":"https://files.porsche.com/filestore/download/usa/none/porscheservice-cayenne-intermediatemaintenance-2015-2018/default/3f9e0ff1-263d-11e9-80c4-005056bbdc38/Cayenne-S-GTS-S-E-Hybrid-Turbo-Diesel-2015-2018-Intermediate-Maintenance.pdf","specific","Use the checklist for your engine and transmission. Dusty driving can shorten air filter life. The brake fluid change is time based.|按引擎及波箱型號核對保養清單。多塵路面會縮短風隔壽命，煞車油則按時間更換。|按发动机和变速箱型号核对保养清单。多尘路面会缩短空气滤芯寿命，制动液按时间更换。");
   }
   if(us&&y>=2018&&y<=2026&&!diesel&&!/GT[234]|SPYDER|DAKAR|S\/T|SPEEDSTER/.test(s)&&(!ev||y===2026))return general({visit:ev?[20000,24]:[10000,12]},y===2026?"https://files.porsche.com/f/332100/324e94c3a8/2026-porsche-scheduled-maintenance-plan-options.pdf":"https://files.porsche.com/filestore/download/usa/none/porscheservice-psmp-customerbrochure-my2018andlater/default/aaa8ebf6-a864-11e9-80c4-005056bbdc38/Model-Year-2018-and-Later.pdf","This is Porsche USA’s general visit pattern. Model and equipment can change it. Check your vehicle’s booklet and service display.|這是保時捷美國的一般保養安排，車款和配備可能影響週期。請核對隨車手冊及車內提示。|这是保时捷美国的一般保养安排，车型和配置可能影响周期。请核对随车手册和车内提示。");
  }
  if((us||ca)&&b==="Jaguar"){
   const diesel=kind==="Diesel"||/DIESEL/.test(s),m=s.replace(/[- ]/g,"");
   if(us&&y===2019&&/^IPACE/.test(m))return found({visit:[21000,24]},"https://topix.jaguar.jlrext.com/topix/service/document/922377?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D922377");
   if(!ev&&us&&[2015,2016].includes(y)&&/^(FTYPE|XF|XJ|XK)/.test(m)){
    const small=/^XF/.test(m)&&/4 cyl/.test(engine);
    if(y===2015&&m.startsWith("XK"))return found({visit:[15000,12]},"https://topix.landrover.jlrext.com/topix/service/document/486227?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D486227");
    const q={oil:[small?10000:16000,12],oilSevere:[small?10000:16000,6],brakeFluid:[0,36]};
    if(y===2015||/^FTYPE/.test(m))q.plug=small?[90000,108]:[96000,72];
    if(/^FTYPE/.test(m)||small)q.cool=[160000,120];
    return found(q,y===2015?"https://topix.landrover.jlrext.com/topix/service/document/486227?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D486227":"https://topix.landrover.jlrext.com/topix/service/document/605373?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D605373","specific","Frequent short trips or severe use call for maintenance at least every six months.|經常短途行車或在嚴苛環境使用，最少每半年保養一次。|经常短途行驶或在严苛环境使用，至少每半年保养一次。");
   }
   if(!ev&&(us&&y===2018||ca&&y===2019)&&/^(XE|XF|XJ|FTYPE|FPACE|EPACE)/.test(m)){
    const d=diesel?(us?10000:16000):(us?16000:26000);
    return found({oil:[d,12],oilSevere:[d,6]},us?"https://topix.landrover.jlrext.com/topix/service/document/853113":"https://topix.landrover.jlrext.com/topix/service/document/922574","specific","Frequent short trips or severe use call for maintenance at least every six months. See the matching engine chart for filters and fluids.|經常短途行車或在嚴苛環境使用，最少每半年保養一次。請按引擎型號核對濾芯及油液項目。|经常短途行驶或在严苛环境使用，至少每半年保养一次。请按发动机型号核对滤芯及油液项目。");
   }
  }
  if((us||ca)&&b==="Land Rover"&&!ev){
   if(y===2016&&/^(LR4|RANGE ROVER|DISCOVERY SPORT)/.test(s)){
    const small=/EVOQUE|DISCOVERY SPORT/.test(s),d=small?(us?10000:16000):(us?16000:26000);
    return found({oil:[d,12],oilSevere:[d/2,6],brakeFluid:[0,36],cool:[0,120]},us?"https://topix.jaguar.jlrext.com/topix/service/document/598222":"https://topix.jaguar.jlrext.com/topix/service/document/598224?baseUrl=%2Fcontent%2Fdocument%2Fview%3Fid%3D598224","specific","For frequent short trips or severe conditions Land Rover recommends halving maintenance intervals. Check the severe-use requirements for each item.|如經常短途行車或在嚴苛環境使用，Land Rover 建議將保養週期減半。請逐項查閱手冊。|如经常短途行驶或在严苛环境使用，路虎建议将保养周期减半。请逐项查阅手册。");
   }
   if(us&&y===2022&&kind!=="Diesel"&&/^(RANGE ROVER|DEFENDER|DISCOVERY)/.test(s)&&/[468] cyl/.test(engine)){
    const v8=/8 cyl/.test(engine);
    if(!v8||!/(VELAR|EVOQUE|DISCOVERY)/.test(s))return general({visit:v8?[16000,12]:[21000,24]},"https://www.landroverusa.com/content/dam/lrdx/pdfs/us/22_01_387_LR_Maint_Plan_Bro_v8.pdf","This US service plan groups petrol engines by cylinder count. Follow an earlier service reminder. The interval can change with use.|美國保養計劃按汽油引擎的汽缸數目分組。使用情況會影響週期，請按較早的車內提示保養。|美国保养计划按汽油发动机的气缸数量分组。使用情况会影响周期，请按较早的车内提示保养。");
   }
  }
  if((us||ca)&&b==="Mercedes-Benz"&&y>=2005&&y<=2027){
    const books={"0":"https://www.mbusa.com/en/owners/service-maintenance","1":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY10-Maintenance-Booklet.pdf","2":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY17_C_Coupe_GLC_SLC_E_SL_GLS_MM.pdf","3":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY12-Maintenance-Booklet.pdf","4":"https://www.mercedes-benz.ca/en/owners/service-maintenance","12":"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2005_sl500_sl600_sl5565amg.pdf","13":"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY13_Maintenance_Booklet.pdf","39":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICECCLCLSEGLKSSLK-LZP-3101-2012-ALL-B12-11EdC.pdf","40":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/C-CL-CLA-CLS-E-GLK-S-SL-SLKP-31-14-PC-ALL-B1Ed.D.pdf","41":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICEGLMLR-LZP-3101-2012-LT-B12-11EdB.pdf","45":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2015/service-booklets/2015SBPCEdE__3115PCALLB1_Bilingual.pdf","49":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MB_Prepaid_Maintenance_brochure_2024_EN.pdf","50":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/MBCAN_MY14_Service-Booklet_GL_ML_EN.pdf","51":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/G-ClassP-31-14-G-BEdAEN.pdf","52":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_C_CLS_E_GLE_GLS_S_ENG_6515866213_EDB12016.pdf","53":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_B_C_CAL_CLS_E_GLA_GLE_GLS_S_ENG_6515868813_ED.C.pdf","56":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf","57":"https://www.mbusa.com/content/dam/mb-nafta/us/mbfs/brochures/24_MBFS%20PPM%200306.pdf","78":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_Passender-Cars_Service.pdf","83":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_B-Class_Service.pdf","86":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2016/service-booklets/MY16_SERVICE_BOOK_GLC_253_ENG_6515867513_EdA1.pdf","95":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_PPM_LIGHT_Brochure_EN.pdf","111":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_ELECTRIC_PPM_Brochure_EN.pdf"};
    const id=s.replace(/^MERCEDES[- ]BENZ\s+/,"").match(/^(EQS|EQE|EQB|CLA|CLE|CLS|SLC|SLK|GL[ABCEKS]?|ML|SL|CL|[ABCESGR])[- ]?(\d{3})(?=$|[ +\-]|4MATIC|D\b)/);
    const type=id&&id[1],badge=id&&Number(id[2]);
    const electric=ca&&kind==="BEV"&&y>=2022&&/^(EQB|EQE|EQS)(?:\s|[-0-9])/.test(s);
    if(electric&&!/AMG|MAYBACH/.test(s)){
      const eqb=s.startsWith("EQB");
      const rules={visit:eqb?[20000,12]:[30000,24],brakeFluid:[0,24]};
      const note=eqb?"EQB visits alternate between A and B. Brake fluid follows a separate two-year schedule. Check the service display for your next visit.|EQB 交替進行 A 和 B 保養，煞車油則每兩年更換一次。請查看儀錶板的保養提示。|EQB 交替进行 A 和 B 保养，制动液则每两年更换一次。请查看仪表盘的保养提示。":"EQE and EQS sedans and SUVs alternate between A and B. The charcoal filter has a two-year interval and the fine particle filter has a four-year interval. Follow the service display if earlier.|EQE 和 EQS 房車及 SUV 交替進行 A 和 B 保養。活性碳濾芯每兩年更換，微粒濾芯每四年更換。如車上提示較早，請提早保養。|EQE 和 EQS 轿车及 SUV 交替进行 A 和 B 保养。活性炭滤芯每两年更换，微粒滤芯每四年更换。如车上提示较早，请提前保养。";
      return found(rules,books[111],"brand",note);
    }
    const normal=id&&!ev&&!/AMG|MAYBACH|SLR|SLS|V12|BLACK SERIES|ELECTRIC|HYBRID|SPRINTER|METRIS/.test(s)&&!/12 cyl|V12/i.test(engine)&&!/^EQ/.test(type)&&badge<600;
    const note="Service A and B alternate. Follow the earlier time or distance and any earlier ASSYST reminder. Confirm the interval in your service booklet, especially if you have a performance model.|A 和 B 保養交替進行，以時間或里數先到者為準。如 ASSYST 提早提示，請提早保養。請按保養手冊核對週期，尤其是高性能車款。|A 和 B 保养交替进行，以时间或里程先到者为准。如 ASSYST 提前提示，请提前保养。请按保养手册核对周期，尤其是高性能车型。";
    if(us&&y===2005&&type==="SL"&&badge===500&&!kind)return found({brakeFluid:[0,24]},books[12],"specific","Follow the dashboard reminder for the rest of the service.|其他保養項目請按儀錶板的提示安排。|其他保养项目请按仪表盘的提示安排。");
    if(normal&&us&&!kind&&y>=2009){
      const specific=({2010:1,2012:3,2013:13})[y];
      const family=/^(C|CL|CLS|E|G|GL|GLK|ML|R|S|SL|SLK)$/.test(type)&&!(y===2012&&type==="SL")&&!(y===2013&&type==="R");
      const ref=family&&specific?books[specific]:(y===2017&&/^(GLC|SLC|E|SL|GLS)$/.test(type)?books[2]:null);
      const rules={oil:[10000,12],cabin:[20000,24],brakeFluid:[20000,24]};
      if(specific&&family)rules.air=[40000,48];
      return found(rules,ref||books[0],ref?"specific":"brand",note,{sources:[ref,books[0],books[y<2015?56:57],guide].filter(Boolean)});
    }
    if(normal&&ca){
      const car=({2012:39,2013:78,2014:40,2015:45})[y];
      const matches=car&&({2012:/^(C|CL|CLS|E|GLK|S|SLK)$/,2013:/^(C|CL|CLS|E|GLK|S|SL|SLK)$/,2014:/^(C|CL|CLA|CLS|E|GLK|S|SL|SLK)$/,2015:/^(C|CLA|CLS|E|GLA|GLK|S|SL|SLK)$/})[y].test(type);
      const truck=(y===2012&&/^(GL|ML|R)$/.test(type))?41:(y===2014&&/^(GL|ML)$/.test(type))?50:null;
      const early=matches?car:truck;
      if(early&&(!kind||kind==="Diesel")){
        const diesel=kind==="Diesel";
        const rules={oil:[diesel?15000:20000,12],brakeFluid:[0,24],air:[diesel&&early!==50?60000:80000,48]};
        if(diesel)rules.fuelFilter=[45000,36];
        else rules.plug=[100000,y<=2013?48:60];
        if(y<=2014)rules.cool=[240000,180];
        if(early===41)rules.cabin=[diesel?30000:40000,24];
        return found(rules,books[early],"specific",note);
      }
      if(!kind&&type==="B"&&y===2013&&badge===250)return found({oil:[20000,12],air:[80000,48],plug:[100000,60],cool:[200000,120],brakeFluid:[0,24]},books[83],"specific",note);
      if(!kind&&type==="G"&&y===2014&&badge===550)return found({oil:[20000,12],air:[80000,48],plug:[100000,60],cool:[250000,180],brakeFluid:[0,24]},books[51],"specific",note);
      if(!kind&&y>=2014&&/^(A|B|C|CLA|CLE|CLS|E|GLA|GLB|GLC|GLE|GLS|S|SL|SLC)$/.test(type)){
        const rules={oil:[20000,12],cabin:[40000,24],brakeFluid:[0,24]};
        const glc=y===2016&&type==="GLC"&&badge===300;
        const ref=glc?books[86]:y===2016&&/^(B|C|CLA|E|GLA|GLE|GLS|CLS|SL|S)$/.test(type)?books[53]:null;
        if(ref)rules.plug=[100000,60];
        if(glc)Object.assign(rules,{cool:[200000,120],air:[80000,48]});
        return found(rules,books[4],"brand",note,{sources:[ref,books[4],books[95],books[49],guide].filter(Boolean)});
      }
    }
  }
  if(us&&b==="Rolls-Royce"&&!ev&&!kind&&/GHOST|CULLINAN|PHANTOM/.test(s)){
   const book={"2023":"https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2023%20MaintenanceAndWarranty_Final.pdf#page=14","2024":"https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2024_MaintenanceAndWarranty_Final.pdf#page=17","2025":"https://www.rolls-roycemotorcars.com/content/dam/rrmc/marketUK/rollsroycemotorcars_com/5-5-ownership-services/your-motor-car/components/RR_MY2025_MaintenanceAndWarranty_2024-10-31_final.pdf#page=18"}[y];
   if(book)return found({oil:[10000,12],air:[50000,0],plug:[60000,0]},book,"monitor","These are approximate markers. Follow the car’s Condition Based Service display. Rolls-Royce counts time from production, so use the production month for the starting date here.|以上為約數。請依照車內的保養提示。原廠從生產日期開始計算時間，請在起始日期欄輸入生產月份。|以上是近似值。请遵循车内保养提示。厂家从生产日期起计时，请在起始日期栏输入生产月份。");
  }
  if((us||ca)&&b==="Ferrari"&&y>=2020&&y<=2026&&/ROMA|F8|296|SF90|12CILINDRI|PUROSANGUE|812|PORTOFINO/.test(s)){
   return general({visit:[us?12427:20000,12]},"https://cdn.ferrari.com/cms/network/media/pdf/CS_Ferrari_12Cilindri_Spider_def_gbr.pdf#page=10","Ferrari’s seven-year maintenance programme describes a visit every year or 20,000 km (about 12,427 mi). Confirm the actual work and coverage for your car in its service booklet.|法拉利七年保養計劃列明每年或每 20,000 公里（約 12,427 英里）保養一次。請核對該車手冊的保養項目及保障範圍。|法拉利七年保养计划列出每年或每 20,000 公里（约 12,427 英里）保养一次。请核对该车手册中的保养项目和保障范围。");
  }

  if((us||ca)&&y>=2005&&y<=2027&&(b==="BMW"||b==="MINI")){
    const mini=b==="MINI", tech="https://bmwtechinfo.bmwgroup.com/tech_training_manual/ST1451%20Maintenance%20Technician.pdf";
    if(mini&&(y<=2006||y<=2008&&/CONVERTIBLE|CABRIO/.test(s))&&!kind){
      const book=({2005:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2005_Owners_Manual_All_Models.pdf",2006:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2006_Owners_Manual_All_Models.pdf",2007:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2007_Owners_Manual_Convertible.pdf",2008:"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY08/01410014845_r505253_0907_ue_0907__2008.pdf"})[y];
      return found(y===2005?{brakeFluid:[0,24]}:{},book,"monitor","Check the service interval display for your next oil service or inspection. If you drive much less than 6,000 mi (10,000 km) a year, MINI says to change the oil at least every two years. Follow an earlier reminder.|請查看儀錶板的保養提示，了解下次換機油或檢查的時間。如每年行駛遠少於 10,000 公里（6,000 英里），MINI 建議最少每兩年換一次機油。如提示較早，請提早保養。|请查看仪表盘的保养提示，了解下次换机油或检查的时间。如果每年行驶远少于 10,000 公里（6,000 英里），MINI 建议至少每两年换一次机油。如有更早的提醒，请提前保养。");
    }
    if(mini&&y>=2007&&kind!=="Diesel"){
      const book=ca&&y>=2014?"https://mini.ca/Public/pdf/2014_MINI_SIEW_Brochure_EN_Low.pdf":y===2007?"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY02-07/2007_Owners_Manual_Hardtop.pdf":y===2008?"https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/MY08/01410014701_basis_r5556_1207_ue_1107__2008.pdf":y===2009?(/CLUBMAN/.test(s)?"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY09/01412602066_navi_r55_0309_ue_0209__2009.pdf":"https://minipub-prod.bmwgroup.com/content/dam/mini/PDF/archiveownermanuals/MY09/01412602030_basis_r5657_0309_ue_0209__2009.pdf"):tech;
      return found({},book,"monitor","Open the service requirements display in your MINI. Condition Based Service shows the date or distance for each item. Check the brake fluid and vehicle inspection entries separately, even if you drive very little.|請打開 MINI 的保養需求畫面。車況保養系統會按項目列出日期或剩餘里數。即使平時少開車，也要分別查看煞車油及車輛檢查的到期日。|请打开 MINI 的保养需求界面。车况保养系统会分别列出各个项目的日期或剩余里程。即使平时很少开车，也要分别查看制动液和车辆检查的到期日。");
    }
    if(!mini&&!ev){
      return found({},tech,"monitor","Check the service display at startup. Older BMW indicators use fuel consumption to estimate the next oil service. With Condition Based Service, open the service requirements list and check oil, brake fluid and vehicle checks separately.|啟動車輛時請查看保養提示。較早期的 BMW 會按耗油量估算換機油時間。配備車況保養系統的車款可打開保養需求清單，分別查看機油、煞車油及車輛檢查的剩餘里數和日期。|启动车辆时请查看保养提示。较早期的宝马会按耗油量估算换机油时间。配备车况保养系统的车型可打开保养需求清单，分别查看机油、制动液和车辆检查的剩余里程及日期。");
    }
    if(!mini&&ev&&kind==="BEV"&&/^I[347X]/.test(s)){
      return found({},ca?"https://www.bmw.ca/en/shop/ls/dp/Service_Inclusive_ca":tech,"monitor","Open the service requirements list and check the brake fluid and vehicle inspection dates. These can come due even with very low mileage. Check the electric model’s booklet for filter service.|請打開保養需求清單，查看煞車油及車輛檢查的到期日。即使行車里數很少，也可能已到期。濾芯保養請參閱電動版車主手冊。|请打开保养需求清单，查看制动液和车辆检查的到期日。即使行驶里程很少，也可能已经到期。滤芯保养请参阅电动版车主手册。");
    }
  }


  if((ca||us)&&b==="Mercedes-Benz"){
    const mb=s.replace(/^MERCEDES[- ](?:BENZ|AMG)\s+/,"").replace(/^(?:AMG|MAYBACH)[ -]+/,"");
    if(kind==="BEV"){
      const eq=/^EQ[ES](?:\b|\d)/.test(mb);
      if(us&&((eq&&y>=2022&&y<=2025)||(/^B[ -]?(?:CLASS ELECTRIC|ELECTRIC|250E)/.test(mb)&&y>=2014&&y<=2017))){
        const src=eq?"https://www.mbusa.com/content/dam/mb-nafta/us/owners/prepaid-maintenance/25_Star%20PPM%200513.pdf":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf";
        return general({brakeFluid:[20000,24],cabin:[20000,24]},src,"The Mercedes-Benz US electric service chart lists brake fluid and the cabin filter at every second 10,000-mile or annual service step. Check the car’s display for other work or earlier reminders.|美國平治電動車保養表以每年或每 10,000 英里為一個週期，每兩個週期更換煞車油和冷氣濾芯。其他項目或較早的保養提示請查看儀錶板。|美国奔驰电动车保养表以每年或每 10,000 英里为一个周期，每两个周期更换制动液和空调滤芯。其他项目或更早的保养提醒请查看仪表盘。");
      }
      if(ca&&eq&&y>=2022&&y<=2026)return general({visit:[30000,24],brakeFluid:[0,24],cabin:[30000,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_ELECTRIC_PPM_Brochure_EN.pdf","The dust filter is due at each visit. Replace the charcoal filter and brake fluid every two years. Follow earlier reminders on the instrument panel.|每次保養更換隔塵濾芯，每兩年更換活性碳濾芯及煞車油。如儀錶板較早提示，請提前保養。|每次保养更换防尘滤芯，每两年更换活性炭滤芯和制动液。如仪表盘提前提醒，请提早保养。");
    }
    if(!kind&&/^G[ -]?(?:550|55|63)\b/.test(mb)){
      const glog="Follow the alternating A and B service reminders. Check the G-Class booklet for axle and transfer case service, especially after off-road driving.|請按提示交替進行 A 和 B 保養。車橋及分動箱的保養請參照 G-Class 手冊，尤其是越野行駛後。|请按提示交替进行 A 和 B 保养。车桥及分动箱的保养请参阅 G 级手册，尤其是越野驾驶后。";
      if(us&&[2010,2012,2013].includes(y))return found({oil:[10000,12]},({2010:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY10-Maintenance-Booklet.pdf",2012:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY12-Maintenance-Booklet.pdf",2013:"https://www.mbusa.com/mercedesme/vcm/MB/DigitalAssets/pdfmb/maintenancebooklets/MY13_Maintenance_Booklet.pdf"}[y]),"specific",glog);
      const g63=/^G[ -]?63\b/.test(mb);
      if(ca&&y>=2012&&y<=2015&&(g63?y>=2013:/^G[ -]?550\b/.test(mb))){
        const spec={oil:[g63?15000:20000,12],cabin:[g63?30000:40000,24]};
        if(y===2015)Object.assign(spec,{air:[g63?60000:80000,48],plug:[100000,60],brakeFluid:[0,12],frontDiff:[80000,48],rearDiff:[80000,48],transfer:[120000,48]});
        if(y===2013)spec.brakeFluid=[0,24];
        return found(spec,["https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICEGSL-LPQ-31-12-SLG-B08-11EdA.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_G-Class_Service.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2014/service-booklets/G-ClassP-31-14-G-BEdAEN.pdf","https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2015/service-booklets/FINAL_ENGLISH_MY2015SERVICEG-P-31-15-G-B08-14EdA-.pdf"][y-2012],"specific",glog);
      }
    }
  }
  if((us||ca)&&b==="Mercedes-Benz"&&y>=2005&&y<=2027&&!ev&&!/SPRINTER|METRIS|VITO|SLR|BLACK SERIES|BLACK-SERIES|ELECTRIC|F-CELL|HYDROGEN/.test(s)){
    const name=s.replace(/^MERCEDES[- ](?:BENZ|AMG)\s+/,"").replace(/^(?:AMG|MAYBACH)[ -]+/,"");
    const family=(name.match(/^(CLK|CLA|CLE|CLS|SLC|SLK|SLS|GL[ABCEKS]?|ML|SL|CL|GT|[ABCESGR])(?=[- \d]|$)/)||[])[1];
    const note="Services A and B alternate. Check the service display for an earlier visit and your booklet for model-specific work, including any running-in service.|A、B 保養交替進行。請留意車上是否提示提早保養，並查閱手冊，核對個別車型的項目，包括磨合期保養。|A、B 保养交替进行。请留意车辆是否提示提前保养，并查阅手册，核对具体车型的项目，包括磨合期保养。";
    const fluid="Check the next service on the dashboard and the brake fluid date in your service records. Brake fluid can come due even if you drive very little.|請查看儀錶板上的保養提示及保養紀錄中的煞車油更換日期。即使平日少開車，煞車油也可能已到期。|请查看仪表盘上的保养提示和保养记录中的制动液更换日期。即使平时很少开车，制动液也可能已到期。";
    if(us&&y===2005&&family==="SL"&&/^SL[ -]?(500|600|55|65)\b/.test(name))return found({brakeFluid:[0,24]},"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2005_sl500_sl600_sl5565amg.pdf","specific",fluid);
    if(ca&&y===2012&&family==="SLS")return found({brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2012/service-booklets/MY2012SERVICESLS-LZP-3101-2012-197-B05-11EdA-GUTS-ENG.pdf","specific",fluid);
    if(ca&&y===2013&&family==="G")return found({brakeFluid:[0,24]},"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/operators-manual/2013/service-booklets/2013_G-Class_Service.pdf","specific",fluid);
    if(family&&family!=="SLS"){
      if(us&&y>=2009&&family!=="G"){
        return general({oil:[10000,12],cabin:[20000,24],brakeFluid:[20000,24]},y>=2021?"https://www.mbusa.com/content/dam/mb-nafta/us/mbfs/brochures/24_MBFS%20PPM%200306.pdf":"https://www.mbusa.com/content/dam/mb-nafta/us/shop/warranty-maintenance/20_MBFS.STAR.PPM.11.30_FINAL.pdf",note);
      }
      if(ca&&y>=2012){
        const older="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/maintenance-landing/Prepaid_Maintenance_Select_2019_EN.pdf",recent="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN-PPM-Brochure-EN.pdf",light="https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/prepaid-maintenance/MBCAN_PPM_LIGHT_Brochure_EN.pdf";
        const diesel=kind==="Diesel"||/BLUETEC|CDI/.test(s);
        const badge=(name.match(/^[A-Z]+[- ]?(\d{2,3})/)||[])[1];
        if(diesel&&family!=="G"&&/[46] cyl/.test(engine))return general({oil:[15000,12],brakeFluid:[0,24],cabin:[30000,24],fuelFilter:[45000,36],air:[60000,48]},older,note);
        if(!diesel&&family==="G"&&y>=2019)return general({oil:[15000,12],brakeFluid:[0,24]},y>=2025?recent:light,note);
        if(!diesel&&family!=="G"&&badge){
          if(badge==="43")return general({brakeFluid:[0,24]},y>=2025?recent:light,fluid);
          const perf=/^(45|55|63|65|600|650)$/.test(badge)||/12 cyl/i.test(engine);
          const std=/^(35|53)$/.test(badge)||badge.length===3&&!/AMG/.test(s);
          if(perf||std)return general({oil:[perf?15000:20000,12],brakeFluid:[0,24]},y>=2025?recent:y>=2018?light:older,note);
        }
      }
      if(y<=2011&&(/^(B|C|CLK|E|CLS|SL|SLK)$/.test(family)||y>=2006&&/^(ML|R)$/.test(family)||y>=2007&&/^(GL|S|CL)$/.test(family)||y>=2010&&family==="GLK")){
        return found({},us&&y===2008&&family==="CLK"?"https://www.mbusa.com/vcm/MB/DigitalAssets/pdfmb/ownersmanual/2008_clk350_clk550_clk63amg.pdf":"https://www.mercedes-benz.ca/content/dam/mb-nafta/ca/owners/technical-information/Reset_Service_Indicator_08_2012.pdf","monitor","Check the maintenance indicator in the instrument cluster while parked. Read the next service message in the service menu or ASSYST PLUS, where fitted. Match it to your car’s maintenance booklet. Leave the indicator unchanged until the work is complete.|停車後查看儀錶板的保養提示，從保養選單或 ASSYST PLUS（如配備）讀取下次保養訊息，再對照隨車保養手冊。完成保養前請勿重設提示。|停车后查看仪表盘的保养提示，从保养菜单或 ASSYST PLUS（如配备）读取下次保养信息，再对照随车保养手册。完成保养前请勿重置提示。");
      }
    }
  }

  if((us||ca)&&b==="Porsche"&&y>=2017&&y<=2027){
    if(us&&!kind&&y>=2018&&y<=2019&&/^911\s+GT(?:3|2 RS)\b/.test(s))return found({oil:[12000,12]},"https://files.porsche.com/filestore/download/usa/none/porscheservice-911-gt3oilmaintenance/default/62b67e72-263c-11e9-80c4-005056bbdc38/GT3-Oil-Maintenance.pdf","specific","This is the oil and filter limit for the listed GT models. Follow an earlier service indication. Track use can require additional work.|這是指定 GT 型號更換機油和油隔的上限。如車上較早提示，請提早保養。賽道行駛可能需要額外檢查。|这是指定 GT 车型更换机油和机滤的上限。如有更早的保养提醒，请提前保养。赛道驾驶可能需要额外检查。");
    if(ca&&!ev&&kind!=="Diesel"&&/^CAYENNE(?: S| TURBO| S E-HYBRID| E-HYBRID)?(?: AWD)?$/.test(s)&&y>=2019&&y<=2023)
      return found({oil:[15000,12]},"https://files.porsche.com/filestore/download/canada/fr/porscheservice-cayenne-oilmaintenance2018-bmarkets/default/1c03de3e-af46-11e8-8f14-0019999cd470/Vidange-d%E2%80%99huile-Cayenne-S-Turbo-S-E-Hybrid-%C3%A0-partir-des-mod%C3%A8les-2018.pdf","specific","Porsche Canada’s oil service sheet gives the maximum time and distance for these Cayenne models. Follow the oil reminder sooner if it appears.|保時捷加拿大的保養表列出這些 Cayenne 車型換機油的最長時間及里數。如提示較早，請提早更換。|保时捷加拿大的保养表列出这些 Cayenne 车型换机油的最长时间和里程。如有更早的提醒，请提前更换。");
    const gen991=y<=2019&&/^911 (?:CARRERA|TURBO)(?: S)?(?: CABRIOLET| COUPE)?$/.test(s),gen982=y<=2025&&/^718 (?:BOXSTER|CAYMAN)(?: S)?$/.test(s);
    if(ca&&!kind&&(gen991||gen982)){
      const inspection="https://files.porsche.com/filestore/download/canada/fr/revision911carrera-s-911turbo-s-apartirdesmodeles2017/default/fc147126-20ea-11e6-9225-0019999cd470/R%C3%A9vision-911-Carrera-S-911-Turbo-S-%28%C3%A0-partir-des-mod%C3%A8les-2017%29.pdf",oil="https://files.porsche.com/filestore/download/middle-east/none/porscheservice-oilmaintenance-bmarkets-911-991-718boxster-cayman-982-2017/default/f2a3e2c6-fc35-11e7-bbc5-0019999cd470/Oil-maintenance-%28B-markets-%29-911-%28991%29-718-Boxster-Cayman-%28982%29-as-of-2017-model.pdf";
      return found({oil:[15000,12],visit:[30000,24],brakeFluid:[0,24]},inspection,"specific","The inspection and brake fluid change have a separate schedule from the oil and filter change. Check your service reminder for any earlier work.|車輛檢查和更換煞車油的週期與機油及油隔不同。請留意車內是否有較早的保養提示。|车辆检查和制动液更换的周期与机油和机滤不同。请留意车内是否有更早的保养提醒。",{sources:[inspection,oil,guide].filter(Boolean)});
    }
    if(y>=2022&&/^(911|PANAMERA|CAYENNE)\b/.test(s)&&!ev||ev&&(y>=2021&&/^TAYCAN\b/.test(s)||y>=2024&&/^MACAN\b/.test(s)||y>=2026&&/^CAYENNE\b/.test(s)))
      return found({},us?"https://ask.porsche.com/us/en-US/smart-service/":"https://ask.porsche.com/ca/en-CA/smart-service/","monitor","If Porsche Connect includes Smart Service and it is active, select Smart Service on the car’s home screen or in My Porsche under Vehicle details. It shows selected components. Check your booklet for the full schedule, especially if the feature is inactive.|如 Porsche Connect 已啟用 Smart Service，可在車內主畫面或 My Porsche 的車輛詳情選取 Smart Service，查看部分零件的保養提示。完整週期請查閱隨車手冊，尤其在功能未啟用時。|如果 Porsche Connect 已启用 Smart Service，可在车内主屏幕或 My Porsche 的车辆详情中选择 Smart Service，查看部分零件的保养提醒。完整周期请查阅随车手册，尤其在功能未启用时。");
  }


  if((ca||us)&&b==="Volvo"&&y>=2005&&y<2018&&!ev&&kind!=="Diesel"){
   const family=(s.match(/^(XC\d\d|S\d\d|V\d\d|C\d\d)/)||[])[1];
   const book="Check the service reminder and your vehicle’s booklet. Driving time can bring service forward even when the odometer changes very little.|請核對車內提示和保養手冊。即使里數增加不多，引擎運行時間長也可能要提早保養。|请核对车内提醒和保养手册。即使里程增加不多，发动机运行时间长也可能需要提前保养。";
   if(us&&[2012,2013].includes(y)){
    const src=({C30:"https://www.volvocars.com/us/media/press-releases/0975833FB595B90F/",C70:"https://www.volvocars.com/us/media/press-releases/4448D256548FF3A9/",XC60:"https://www.volvocars.com/us/media/press-releases/B7BC3563C50363A7/",XC90:"https://www.volvocars.com/us/media/press-releases/00C399D8C86BE607/"})[family];
    if(src||y===2013){
     const time=src&&family!=="XC90"&&y===2013?12:0;
     return general({visit:[y===2012?7500:10000,time]},src||"https://www.volvocars.com/us/media/press-releases/00C399D8C86BE607/","Volvo USA changed the service distance with the switch to full synthetic oil for the 2013 model year. Check your service booklet for time limits and individual items.|Volvo 美國由 2013 年款起改用全合成機油，保養里數也隨之調整。請核對手冊中的時間上限及各項目週期。|沃尔沃美国自 2013 年款起改用全合成机油，保养里程也随之调整。请核对手册中的时间上限和各项目周期。");
    }
   }
   if(us&&(y===2014||y===2015))return found({},y===2014?"https://www.volvocars.com/us/media/press-releases/E5C219DE8FCB78DE/":"https://www.volvocars.com/us/media/press-releases/0D44F4B00A86F5A1/","monitor","Volvo USA lists the first three visits at 10,000, 20,000 and 30,000 miles. Check your service booklet for time limits, later visits and the work at each one.|Volvo 美國列出的首三次保養為 10,000、20,000 及 30,000 英里。請查閱手冊，核對時間上限、其後的保養週期及每次項目。|沃尔沃美国列出的前三次保养为 10,000、20,000 和 30,000 英里。请查阅手册，核对时间上限、后续保养周期和每次项目。");
   if(us&&y>=2016){
    const q={oil:[10000,0],air:[40000,0],fuelLines:[40000,0]};
    if(/4 cyl/.test(engine))q.plug=[60000,0];
    return general(q,"https://www.volvocars.com/files/cs/v3/assets/blt84e01a6904dbd2e8/blt11e9bebbd0d8ad49/66e02fafd6b0fb793be6d61f/volvo-prepaid-maintenance-digital-brochure.pdf?branch=prod_alias","Volvo’s U.S. chart covers the first 100,000 miles. Check the service reminder and your booklet for time limits and any earlier work for your engine.|Volvo 美國的保養表列出首 100,000 英里的項目。請按車內提示及手冊，核對時間上限及所用引擎是否須提早保養。|沃尔沃美国的保养表列出前 100,000 英里的项目。请按车内提醒和手册核对时间上限以及所用发动机是否需要提前保养。");
   }
   if(y===2009&&family==="S80")return found({},"https://www.volvocars.com/images/cs/v3/assets/bltccbab8edae0354cd/blt8e3c1c175362a784/68596631c4877563e5612dfb/S80_OM_US_MY09-web.pdf?branch=prod_alias","monitor",book);
   if(ca&&y>=2014){
    const src=({S60:y===2014?"https://www.volvocars.com/en-ca/support/car/s60/13w46/article/75435787c4f53741c0a801e801f1dd6f/":/CROSS COUNTRY/.test(s)?"https://www.volvocars.com/en-ca/support/car/s60-cross-country/15w17/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/s60/2015/article/e127ae4dbfecd06fc0a801e800edb88e/",V60:/CROSS COUNTRY/.test(s)?"https://www.volvocars.com/en-ca/support/car/v60-cross-country/14w46/article/e127ae4dbfecd06fc0a801e800edb88e/":y===2015?"https://www.volvocars.com/en-ca/support/car/v60/2015/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/v60/2016/article/e127ae4dbfecd06fc0a801e800edb88e/",S80:y===2015?"https://www.volvocars.com/en-ca/support/car/s80/2015/article/e127ae4dbfecd06fc0a801e800edb88e/":"https://www.volvocars.com/en-ca/support/car/s80/15w46/article/9444ed03aa3a7737c0a801e80007847b/161672e5aa3c940cc0a801e800eb79cd/e127ae4dbfecd06fc0a801e800edb88e/",XC60:"https://www.volvocars.com/en-ca/support/car/xc60/2016/article/e127ae4dbfecd06fc0a801e800edb88e/",XC70:"https://www.volvocars.com/en-ca/support/car/xc70/15w17/article/e127ae4dbfecd06fc0a801e800edb88e/"})[family];
    if(src&&(y>=2015||family==="S60"))return found({},src,"monitor",book);
   }
  }

  if((us||ca||c==="MX")&&b==="Land Rover"&&!ev&&y>=2012&&y<=2027&&/^(RANGE ROVER|DEFENDER|DISCOVERY|LR[24])/.test(s)){
    const current=y>=2023&&!/VELAR.*SV|SVR|V8|PHEV|DIESEL/.test(s)&&!kind&&/[46] cyl/.test(engine);
    const url=us?"https://www.landroverusa.com/ownership/contact-us/faq.html":ca?"https://www.landrover.ca/en/ownership/contact-us/faq.html":"https://www.landrover.com.mx/ownership/contact-us/faq.html";
    if(current)return found({visit:[21000,24]},url,"brand","This is Land Rover’s general estimate for your market. The vehicle and InControl app can show an earlier date based on use. Follow your engine’s booklet and service indicator first. Some engines need shorter intervals.|這是 Land Rover 在當地提供的一般估算。按使用情況，車內及 InControl 應用程式可能會提早提示。請優先遵從所用引擎的保養手冊及車內提示，部分引擎的週期較短。|这是路虎在当地提供的一般估算。根据使用情况，车内和 InControl 应用可能会提前提醒。请优先遵循所用发动机的保养手册和车内提醒，部分发动机的周期较短。");
    const flexible=us?"https://www.landroverusa.com/ownership/servicing/index.html":ca?"https://www.landrover.ca/en/ownership/servicing/index.html":"https://www.landrover.com.mx/ownership/servicing/index.html";
    return found({},flexible,"monitor","Check the service indicator when you start your vehicle. Where fitted, Flexible Service adjusts the reminder to your driving conditions. Use the schedule in your service booklet for the individual tasks and any shorter severe-use intervals.|啟動車輛時查看保養提示。配備彈性保養系統的車款會按行車情況調整提示。請查閱保養手冊，核對各項保養及嚴苛行車環境下較短的週期。|启动车辆时查看保养提醒。配备灵活保养系统的车型会根据驾驶情况调整提醒。请查阅保养手册，核对各项保养和严苛工况下较短的周期。");
  }
  if((us||ca)&&b==="Jaguar"&&!ev){
    const group=s.replace(/[- ]/g,"");
    if(us&&y===2017&&/^(XE|XF|XJ|FTYPE|FPACE)/.test(group)){
      const small=/^2(?:\.0)? L\b/.test(engine),big=/^[35](?:\.0)? L\b/.test(engine);
      if(small||big&&!kind)return found({visit:[small?10000:16000,12]},"https://topix.jaguar.jlrext.com/topix/service/procedure/656867/PDF/dc96d409-9bf1-438e-bfff-3b0b71490180/en_GB?page=1&uid=dc96d409-9bf1-438e-bfff-3b0b71490180","specific","Jaguar limits the time between services to six months for frequent short trips or severe conditions. Check the engine chart for individual tasks.|經常短途行車或在嚴苛環境下使用時，Jaguar 要求保養相隔不超過六個月。請按引擎型號查閱保養項目。|经常短途行驶或在严苛环境下使用时，捷豹要求保养间隔不超过六个月。请按发动机型号查阅保养项目。");
    }
    if(y>=2011&&y<=2015&&/^(XJ|XF|XK)/.test(group)){
      return found({},y<2013?"https://topix.jaguar.jlrext.com/topix/service/procedure/495471/PDF/ca4cd1db-3c4d-4e5a-9feb-e71cec870f66/en_GB?page=1&uid=ca4cd1db-3c4d-4e5a-9feb-e71cec870f66":"https://topix.jaguar.jlrext.com/topix/service/procedure/216796/PDF/d46b34e6-7586-43ed-920e-e8619438c5db/en_GB?page=1&uid=d46b34e6-7586-43ed-920e-e8619438c5db","monitor","On cars with the service indicator, look for SERVICE REQUIRED at startup. Heavy use may require earlier work than the display shows. Use your local Passport to Service for the timing. The regional charts in this international guide do not apply to your market.|如車款配備保養提示，啟動時留意 SERVICE REQUIRED。嚴苛使用可能需要提早保養。國際指引的地區週期表未涵蓋北美，請以當地 Passport to Service 手冊為準。|如车辆配有保养提醒，启动时留意 SERVICE REQUIRED。严苛使用可能需要提前保养。国际指南的地区周期表未涵盖北美，请以当地 Passport to Service 手册为准。");
    }
  }

  if((us||ca||c==="MX")&&b==="Ferrari"&&y>=2015&&y<=2027&&/^(458|488|812|296|F12|F8|SF90|FF|GTC4|CALIFORNIA|PORTOFINO|ROMA|PUROSANGUE|12CILINDRI|AMALFI|849)/.test(s)){
    return general({visit:[us?12427:20000,12]},"https://www.ferrari.com/content/dam/ferrari-fcom/old/pdf/CS_296_GTB_final_gbr.pdf","Ferrari’s worldwide maintenance programme follows this interval for the first seven years. Check your service booklet for the work due at each visit and for subsequent years.|法拉利全球保養計劃首七年採用此週期。各次保養項目及其後的週期請查閱隨車保養手冊。|法拉利全球保养计划前七年采用此周期。各次保养项目和后续周期请查阅随车保养手册。");
  }
  if((us||ca||c==="MX")&&b==="Aston Martin"){
   if(y===2019&&/^DB11/.test(s))return found({visit:[us?10000:16000,12],cool:[0,60]},"https://www.astonmartin.com/guides/KY53-19A321-HA.pdf","specific","Check the service tables in the owner’s guide for additional work by gearbox and equipment.|請查閱車主手冊的保養表，按波箱及配備核對其他保養項目。|请查阅车主手册的保养表，按变速箱和配置核对其他保养项目。");
   if(y===2021&&/VANTAGE/.test(s)&&/8 cyl/.test(engine))return found({oil:[us?10000:16000,12],brakeFluid:[0,24],cool:[0,72],air:[us?30000:48000,0]},"https://www.astonmartin.com/guides/MY63-19A321-AA.pdf","specific","Check the service tables in the owner’s guide for additional work by gearbox and equipment.|請查閱車主手冊的保養表，按波箱及配備核對其他保養項目。|请查阅车主手册的保养表，按变速箱和配置核对其他保养项目。");
   if(y===2024&&/^DB12/.test(s))return found({oil:[us?9300:16000,0],air:[us?30000:48000,0],brakeFluid:[0,24],plug:[us?40000:64000,0],rearDiff:[us?40000:64000,0],cool:[0,72]},"https://www.astonmartin.com/guides/RY53-19A321-HB-EnUS-B6.pdf","specific","The oil limit follows the country table in the DB12 handbook. Check the service display and booklet for any earlier time limit.|機油里數按 DB12 手冊的國家列表顯示。如有較早的時間上限，請依照保養提示和手冊安排。|机油里程按 DB12 手册的国家列表显示。如有更早的时间上限，请遵循保养提醒和手册。");
  }
  if((us||ca||c==="MX")&&b==="Lamborghini"&&y>=2024&&y<=2027&&/REVUELTO|TEMERARIO|URUS SE\b/.test(s)){
    return general({visit:[us?9321:15000,12]},"https://www.lamborghini.com/original/DAM/lamborghini/0_facelift_2025/after_sales/defeat_time/brochure/2026/11_04/2026_Brochure_After_Sales_WCAG_ENG.pdf","Lamborghini’s worldwide hybrid service plan shows 15,000 km per year for the first five years. Follow an earlier reminder or booklet limit for your car.|林寶堅尼全球混能車保養計劃首五年列出每年 15,000 公里。如車內提示或手冊列明較早的期限，請提早保養。|兰博基尼全球混动车保养计划前五年列出每年 15,000 公里。如车内提醒或手册列明更早的期限，请提前保养。");
  }



  if(c==="MX"&&b==="Seat"&&y===2025&&!kind)
   return found({visit:[10000,12],oil:[10000,12],cabin:[20000,24],air:[30000,24],brakeFluid:[0,36,0,24]},"https://www.seat.mx/content/dam/countries/mx/seat-website/descargas/Mantenimiento/Programa_Mantenimiento_SEAT_modelo_2025-service-guide-brochure-all-NA-08-2025.pdf#page=8","specific","The 2025 Mexican service book includes additional work by engine and transmission. The first expanded inspection is at 30,000 km or two years, then every 20,000 km or two years.|2025 年墨西哥保養手冊另按引擎和波箱列明保養項目。首次詳細檢查為 30,000 公里或兩年，其後每 20,000 公里或兩年。|2025 年墨西哥保养手册另按发动机和变速箱列明保养项目。首次详细检查为 30,000 公里或两年，其后每 20,000 公里或两年。");
  if((ca||us)&&b==="Maserati"&&y>=2018&&y<=2026&&!ev&&/^(GHIBLI|LEVANTE|GRECALE|QUATTROPORTE)\b/.test(s))
   return found({},us?"https://www.maserati.com/us/en/ownership/service-assistance/maintenance/maserati-pre-paid-maintenance-programs":"https://www.maserati.com/ca/en/ownership/service-assistance/maintenance/maserati-pre-paid-maintenance","monitor","Look for the next service reminder on your instrument panel. Check the Scheduled Service Plan in your owner’s manual for the work due by time or distance, whichever comes first.|留意儀錶板的下次保養提示。請按車主手冊中的定期保養表，以時間或里數先到者為準。|留意仪表盘的下次保养提醒。请按车主手册中的定期保养表，以时间或里程先到者为准。");


  // Original Porsche Cars North America checklists, archived PDF copies.
  if((ca||us)&&b==="Porsche"&&y>=2005&&y<=2016&&!ev&&kind!=="Diesel"&&!/DIESEL|GT2|GT4|SPEEDSTER|SPYDER|GTS EXCLUSIVE/.test(s)){
    const car=s.replace(/\s+(AWD|RWD)$/,""),turbo=/TURBO/.test(car);
    const pdf={"2":"a46fd4420a0e09a7404529c250dcf63c.pdf","34":"a4fe21ba0a0e09a7404529c236bb8451.pdf","37":"a4fd617e0a0e09a7404529c2f6b47d52.pdf","40":"a47138ac0a0e09a7404529c29bb3e917.pdf","42":"a4fc3cfb0a0e09a7404529c2f598b3e9.pdf","44":"a492b2460a0e09a7404529c257ec758d.pdf","47":"a4d553c00a0e09a7404529c2fbd5e4f1.pdf","48":"a4d644e80a0e09a7404529c2f63ce112.pdf","50":"a545cdc60a0e09a7404529c2f4a423e0.pdf","51":"a54d915d0a0e09a7404529c23d0dfe7c.pdf","53":"a54c248e0a0e09a7404529c2e503b81a.pdf","54":"a544b61b0a0e09a7404529c26eb68b06.pdf","56":"a53cba4d0a0e09a7404529c2fd74a6c1.pdf","57":"a53de24a0a0e09a7404529c20b984644.pdf","58":"a4de116a0a0e09a7404529c2d51584d4.pdf","59":"a4f96c8e0a0e09a7404529c2e23c75d5.pdf","63":"a4dc2d5d0a0e09a7404529c219cc15f8.pdf"};
    const sheet=(id,plugs,oil=true)=>{
      const rules={brakeFluid:[0,24]};
      if(oil)rules.oil=[us?10000:15000,12];
      if(plugs)rules.plug=[(us?plugs[0]:plugs[1])*1000,48];
      return found(rules,"https://pictures.dealer.com/porscheofarlington/"+pdf[id],"specific","These milestones come from an archived Porsche Cars North America checklist. Check your car’s maintenance booklet for the exact variant and any additional work. Track use may require earlier service.|這些保養週期來自北美保時捷的歷年保養表。請查閱隨車保養手冊，核對車型和其他項目。賽道駕駛可能需要提早保養。|这些保养周期来自北美保时捷的历年保养表。请查阅随车保养手册，核对车型和其他项目。赛道驾驶可能需要提早保养。");
    };
    const regular=[40,60],short=[30,45],gt=[24,40],mk08=[36,60];
    if(!kind){
      const box=/^(BOXSTER|CAYMAN)(?: S)?(?: (?:COUPE|CONVERTIBLE))?$/.test(car);
      const carrera=/^911 CARRERA(?: ?4S?| S)?(?: (?:CABRIOLET|COUPE))?$/.test(car),boost=/^911 TURBO(?: S)?(?: (?:CABRIOLET|COUPE))?$/.test(car);
      if(y<=2007&&(box||carrera&&!(y===2005&&/4/.test(car))||y===2007&&boost))return sheet(2,boost?regular:[60,90],false);
      if(y===2008&&(box||carrera||boost))return sheet(40,boost?gt:mk08,false);
      if(/^911 GT3$/.test(car)&&[2007,2008,2010].includes(y))return sheet(y===2010?57:56,gt,false);
      if(y===2009&&carrera)return sheet(42,regular);
      if(y>=2010&&y<=2012&&box||y>=2010&&y<=2011&&carrera)return sheet(37,regular);
      if(y>=2012&&y<=2013&&carrera)return sheet(34,regular);
      if(y>=2013&&box)return sheet(44,regular);
      if(y>=2014&&(carrera||boost))return sheet(59,boost?short:regular);
      if(y===2008&&/^CAYENNE(?: V6)?$/.test(car)&&/6 cyl/i.test(engine))return sheet(54,mk08,false);
    }
    if(/^CAYENNE(?: V6| S| GTS| TURBO(?: S)?| S HYBRID)?$/.test(car)&&y>=2009&&y<=2011&&(y<2011?!kind&&!/HYBRID/.test(car):!/GTS|TURBO S/.test(car)))return sheet(y===2009?53:y===2010?50:51,turbo?short:regular);
    if(/^PANAMERA(?: 4?S?| TURBO(?: S)?| GTS| S (?:E-)?HYBRID)?$/.test(car)&&y>=2010&&y<=2014){
      if(!(y===2010&&!/^PANAMERA (?:S|4S|TURBO)$/.test(car)||y<2012&&/HYBRID|GTS/.test(car)||y===2014&&/GTS/.test(car))){
      const plug=turbo||y===2014&&/ 4?S$/.test(car)?short:regular;
      return sheet(y===2010?47:y===2011?48:y===2014?58:63,plug);
      }
    }
  }

});
