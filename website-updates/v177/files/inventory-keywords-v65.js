(function(root,factory){
  'use strict';
  if(typeof module==='object'&&module.exports)module.exports=factory();
  else if(root)root.DriveInventorySearchV65=factory();
})(typeof window!=='undefined'?window:typeof globalThis!=='undefined'?globalThis:this,function(){
  'use strict';
  const ignored=new Set(['and','with','a','an','the','car','cars','vehicle','vehicles','which','what','are','has','have','show','find','me','please']);
  const numberWords=['zero','one','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
  const kmUnits=new Set(['km','kms','kilometer','kilometers','kilometre','kilometres']);
  const metricWords=new Map([
    ['price','price'],['cost','price'],['budget','price'],
    ['mileage','km'],['odometer','km'],...Array.from(kmUnits,word=>[word,'km'])
  ]);
  const currencyWords=new Set(['$','cad','dollar','dollars']);
  const semantic=new Map();
  function text(value){
    return String(value==null?'':value).normalize('NFKD').replace(/\p{M}/gu,'').toLowerCase();
  }
  function words(value){
    return(text(value).match(/[\p{L}\p{N}]+/gu)||[]).map(word=>word==='grey'?'gray':word);
  }
  function queryTokens(query){
    const input=text(query).trim();
    if(!input)return[];
    const tokens=(input.replace(/(\d),(?=\d)/g,'$1').replace(/≤/g,'<=').replace(/≥/g,'>=').match(/<=|>=|[<>=$]|[\p{L}\p{N}]+(?:\.[0-9]+[a-z]*)?/gu)||[])
      .flatMap(token=>{
        const combined=token.match(/^(under|below|over|above)(\d+(?:\.\d+)?(?:k|m|km|kms)?)$/);
        return combined?[combined[1],combined[2]]:[token==='grey'?'gray':token];
      });
    return tokens.length?tokens:null;
  }
  function phrase(value){
    const pieces=words(value);
    const key=pieces.join('');
    const boundaries=new Set();
    let offset=0;
    pieces.forEach((piece,index)=>{
      if(index)boundaries.add(offset);
      const runs=piece.match(/\p{L}+|\p{N}+/gu)||[];
      let runOffset=offset;
      runs.forEach((run,runIndex)=>{
        if(runIndex)boundaries.add(runOffset);
        runOffset+=run.length;
      });
      offset+=piece.length;
    });
    return{key,boundaries};
  }
  function add(dictionary,value,test){
    const entry=phrase(value);
    if(!entry.key)return;
    const current=dictionary.get(entry.key);
    if(current){entry.boundaries.forEach(boundary=>current.boundaries.add(boundary));return;}
    dictionary.set(entry.key,{boundaries:entry.boundaries,test});
  }
  function aliases(values,test){values.forEach(value=>add(semantic,value,test));}
  function category(vehicle,field){return words(vehicle[field]).join('');}
  const isFuel=(vehicle,...values)=>values.includes(category(vehicle,'fuel'));
  aliases(['no accident','no accidents','no reported accident','no reported accidents','no accident or damage','no reported accident or damage','accident free'],vehicle=>vehicle.history?.noReportedAccidents===true);
  aliases(['awd','4matic','4wd','4x4','4wd4x4','all wheel drive','four wheel drive','4 wheel drive'],vehicle=>category(vehicle,'drive')==='awd');
  aliases(['rwd','2wd','rear wheel drive','two wheel drive','2 wheel drive','non awd','not awd','no awd','without awd'],vehicle=>category(vehicle,'drive')==='rwd');
  aliases(['ev','bev','electric','fully electric','all electric','battery electric'],vehicle=>isFuel(vehicle,'electric'));
  aliases(['no electric','not electric','non electric','without electric','no ev','no evs','exclude electric'],vehicle=>!isFuel(vehicle,'electric'));
  const isHybrid=vehicle=>isFuel(vehicle,'hybrid','mildhybrid','pluginhybrid');
  aliases(['hybrid'],isHybrid);
  aliases(['no hybrid','no hybrids','not hybrid','non hybrid','without hybrid'],vehicle=>!isHybrid(vehicle));
  aliases(['hev','full hybrid','self charging hybrid'],vehicle=>isFuel(vehicle,'hybrid'));
  aliases(['phev','plug in hybrid','plug in','plugin'],vehicle=>isFuel(vehicle,'pluginhybrid'));
  aliases(['mhev','mild hybrid'],vehicle=>isFuel(vehicle,'mildhybrid'));
  aliases(['gas','gasoline','petrol'],vehicle=>isFuel(vehicle,'gasoline'));
  aliases(['suv','suvs','sport utility vehicle','sports utility vehicle'],vehicle=>category(vehicle,'body')==='suv');
  aliases(['wagon','wagons','estate'],vehicle=>category(vehicle,'body')==='wagon');
  aliases(['sedan','sedans','saloon'],vehicle=>category(vehicle,'body')==='sedan');
  aliases(['coupe','coupes','coupé'],vehicle=>category(vehicle,'body')==='coupe');
  aliases(['convertible','roadster','cabriolet','cabrio','drop top'],vehicle=>category(vehicle,'body')==='roadster');
  aliases(['automatic','auto','at'],vehicle=>category(vehicle,'transmission')==='automatic');
  for(let count=1;count<=12;count++){
    [String(count),numberWords[count]].forEach(number=>{
      ['seat','seats','seater','seaters'].forEach(unit=>add(semantic,number+' '+unit,vehicle=>Number(vehicle.seats)===count));
      ['door','doors'].forEach(unit=>add(semantic,number+' '+unit,vehicle=>{
        const counts=Array.isArray(vehicle.doorCounts)&&vehicle.doorCounts.length?vehicle.doorCounts:[vehicle.doors];
        return counts.some(value=>Number(value)===count);
      }));
    });
  }
  function vehicleTerms(vehicle,completion=false){
    const dictionary=new Map();
    function field(value,parts){
      add(dictionary,value);
      if(!parts)return;
      const pieces=words(value);
      // Only real word boundaries and letter/number boundaries may be removed.
      // Arbitrary splits such as "cl ass" never become a match for "class".
      for(let start=0;start<pieces.length;start++){
        for(let end=start+1;end<=pieces.length;end++)add(dictionary,pieces.slice(start,end).join(' '));
      }
      pieces.forEach(piece=>{
        const runs=piece.match(/\p{L}+|\p{N}+/gu)||[];
        runs.forEach(run=>add(dictionary,run));
      });
    }
    if(!completion)field(vehicle.id,false);
    field(vehicle.make,true);
    field(vehicle.model,true);
    (Array.isArray(vehicle.aliases)?vehicle.aliases:[]).forEach(alias=>field(alias,true));
    field(vehicle.colour,true);
    field(vehicle.transmission,true);
    if(!completion)(Array.isArray(vehicle.features)?vehicle.features:[]).forEach(feature=>field(feature,true));
    if(['mercedesbenz','mercedesamg'].includes(category(vehicle,'make')))add(dictionary,'mb');
    return dictionary;
  }
  function matchingPhrase(dictionary,tokens,start){
    let key='';
    const splits=[];
    let found=null;
    for(let index=start;index<tokens.length&&index<start+10;index++){
      if(index>start)splits.push(key.length);
      key+=tokens[index];
      const entry=dictionary.get(key);
      if(entry&&splits.every(split=>entry.boundaries.has(split)))found={count:index-start+1,test:entry.test};
    }
    return found;
  }
  function matchingCompletion(dictionaries,tokens,start){
    let key='';
    const splits=[];
    let found=null;
    for(let index=start;index<tokens.length&&index<start+10;index++){
      if(index>start)splits.push(key.length);
      key+=tokens[index];
      if(key.length<2||!/[\p{L}]/u.test(key))continue;
      const candidates=[];
      dictionaries.forEach(dictionary=>dictionary.forEach((entry,candidate)=>{
        // Keep prefixes at genuine word/model boundaries. Grey and gray share a colour.
        if((candidate.startsWith(key)||candidate.replace(/gray/g,'grey').startsWith(key))&&splits.every(split=>entry.boundaries.has(split)))candidates.push(entry);
      }));
      if(candidates.length)found={count:index-start+1,test:vehicle=>candidates.some(entry=>!entry.test||entry.test(vehicle))};
    }
    return found;
  }
  const comparisons=[
    {terms:['not','more','than'],op:'<='},{terms:['no','more','than'],op:'<='},{terms:['not','less','than'],op:'>='},
    {terms:['less','than'],op:'<'},{terms:['fewer','than'],op:'<'},{terms:['cheaper','than'],op:'<'},
    {terms:['more','than'],op:'>'},{terms:['at','most'],op:'<='},{terms:['up','to'],op:'<='},{terms:['at','least'],op:'>='},
    {terms:['under'],op:'<'},{terms:['below'],op:'<'},{terms:['over'],op:'>'},{terms:['above'],op:'>'},
    {terms:['upto'],op:'<='},{terms:['within'],op:'<='},{terms:['max'],op:'<='},{terms:['maximum'],op:'<='},{terms:['min'],op:'>='},{terms:['minimum'],op:'>='},
    ...['<','<=','>','>=','='].map(op=>({terms:[op],op}))
  ];
  function amount(token){
    const found=token?.match(/^(\d+(?:\.\d+)?)(k|m|km|kms)?$/);
    if(!found)return null;
    const suffix=found[2]||'';
    return{value:Number(found[1])*(suffix==='k'?1000:suffix==='m'?1000000:1),metric:kmUnits.has(suffix)?'km':null};
  }
  function numericConstraint(tokens,start){
    let cursor=start;
    const prefix=metricWords.get(tokens[cursor]);
    if(prefix)cursor++;
    const comparison=comparisons.find(item=>item.terms.every((term,index)=>tokens[cursor+index]===term));
    cursor+=comparison?.terms.length??0;
    let currency=false;
    if(tokens[cursor]==='c'&&tokens[cursor+1]==='$'){currency=true;cursor+=2;}
    while(currencyWords.has(tokens[cursor])){currency=true;cursor++;}
    const number=amount(tokens[cursor]);
    if(!number)return null;
    cursor++;
    let trailing=number.metric;
    if(kmUnits.has(tokens[cursor])){trailing='km';cursor++;}
    while(currencyWords.has(tokens[cursor])){currency=true;cursor++;}
    if(!comparison&&!currency&&!prefix&&!trailing)return null;
    const conflict=(prefix&&trailing&&prefix!==trailing)||(currency&&(prefix==='km'||trailing==='km'));
    const metric=prefix||trailing||'price';
    return{count:cursor-start,test:vehicle=>{
      if(conflict||vehicle[metric]===undefined||vehicle[metric]===null||vehicle[metric]==='')return false;
      const actual=Number(vehicle[metric]);
      if(!Number.isFinite(actual))return false;
      switch(comparison?.op??'<='){
        case'<':return actual<number.value;
        case'<=':return actual<=number.value;
        case'>':return actual>number.value;
        case'>=':return actual>=number.value;
        default:return actual===number.value;
      }
    }};
  }
  function evaluate(vehicle,tokens){
    if(!vehicle||typeof vehicle!=='object'||tokens===null)return false;
    if(!tokens.length)return true;
    const dictionary=vehicleTerms(vehicle);
    const completions=vehicleTerms(vehicle,true);
    let meaningful=0;
    for(let cursor=0;cursor<tokens.length;){
      const comparison=numericConstraint(tokens,cursor);
      if(comparison){if(!comparison.test(vehicle))return false;meaningful++;cursor+=comparison.count;continue;}
      const known=matchingPhrase(semantic,tokens,cursor);
      if(known){if(!known.test(vehicle))return false;meaningful++;cursor+=known.count;continue;}
      const token=tokens[cursor];
      if(/^\d{4}$/.test(token)&&Number(token)>=1900&&Number(token)<=2100){
        if(Number(vehicle.year)!==Number(token))return false;
        meaningful++;cursor++;continue;
      }
      const explicit=matchingPhrase(dictionary,tokens,cursor);
      if(ignored.has(token)&&!explicit){cursor++;continue;}
      const completion=matchingCompletion([semantic,completions],tokens,cursor);
      if(explicit&&(!completion||explicit.count>=completion.count)){meaningful++;cursor+=explicit.count;continue;}
      if(completion){if(!completion.test(vehicle))return false;meaningful++;cursor+=completion.count;continue;}
      return false;
    }
    return meaningful>0;
  }
  function matches(vehicle,query){return evaluate(vehicle,queryTokens(query));}
  function filter(vehicles,query){
    if(!Array.isArray(vehicles))return[];
    const tokens=queryTokens(query);
    return vehicles.filter(vehicle=>evaluate(vehicle,tokens));
  }
  return Object.freeze({matches,filter});
});
