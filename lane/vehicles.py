"""Build a static vehicle index, independent of maintenance schedule evidence.

Only official public vehicle tables are fetched at build time. Never submit a VIN,
customer details, or a planner selection. Keep trim/drive unknown when omitted.
"""
import csv
import hashlib
import io
import json
import re
import unicodedata
import zipfile
from concurrent.futures import ThreadPoolExecutor
from urllib.request import Request, urlopen
from datetime import date

CA = [
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/026e45b4-eb63-451f-b34f-d9308ea3a3d9/download/my2012-2027-battery-electric-vehicles.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/8812228b-a6aa-4303-b3d0-66489225120d/download/my2012-2027-plug-in-hybrid-electric-vehicles.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/3742215a-704c-4ee5-918a-ab2ca5748d61/download/my2027-fuel-consumption-ratings.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/9df1b18d-d036-4783-a61c-99f1f75b3ac5/download/my2026-fuel-consumption-ratings.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/d589f2bc-9a85-4f65-be2f-20f17debfcb1/download/my2025-fuel-consumption-ratings.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/c98b9dc8-b23f-4cd8-8b19-e892da1e4688/download/my2015-2024-fuel-consumption-ratings.csv",
    "https://open.canada.ca/data/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64/resource/42495676-28b7-40f3-b0e0-3d7fe005ca56/download/my1995-2014-fuel-consumption-ratings-5-cycle.csv"
]
US = "https://www.fueleconomy.gov/feg/epadata/vehicles.csv.zip"
MX = {2025:"80c8d078-c200-421b-8bcd-9e8c146670df", 2026:"ca469e6a-bd2e-4d6e-ac03-be39d71743e9"}
LIMIT = 32 * 1024 * 1024
MAX_YEAR = max(date.today().year + 1, 2027)

def read(url):
    with urlopen(Request(url, headers={"User-Agent":"DriveForma-Lane/1.0 (public vehicle index)"}), timeout=15) as resp:
        raw = resp.read(LIMIT + 1)
    if len(raw)>LIMIT or len(raw)<50:
        raise ValueError("size")
    return raw

def reader(raw):
    try:
        content = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        content = raw.decode("cp1252", "replace")
    first = content.splitlines()[0]
    return csv.reader(io.StringIO(content), delimiter=max((",", ";", "\t"), key=first.count))

def norm(s):
    return re.sub("[^a-z0-9]", "", unicodedata.normalize("NFKD", s.lower()).encode("ascii","ignore").decode())

def clean(s):
    return " ".join(str(s or "").replace("|"," ").split())[:140]

def make_name(s):
    special = {"bmw":"BMW","ram":"Ram","gmc":"GMC","mercedesbenz":"Mercedes-Benz","mini":"MINI","landrover":"Land Rover","vw":"Volkswagen","fiat":"FIAT","byd":"BYD","smart":"smart","polestar":"Polestar","mg":"MG","jaguar":"Jaguar","alfaromeo":"Alfa Romeo","astonmartin":"Aston Martin","mclaren":"McLaren","rollsroyce":"Rolls-Royce","mazda":"Mazda","genesis":"Genesis","tesla":"Tesla"}
    return special.get(norm(s),clean(s).title())

def drive(s):
    if re.search(r"all.wheel|4matic|quattro|(?:^| )AWD\b|xDrive|4motion",s,re.I):return "AWD"
    if re.search(r"four.wheel|4.wheel|4WD|4x4",s,re.I):return "4WD"
    if re.search(r"front.wheel|FWD",s,re.I):return "FWD"
    if re.search(r"rear.wheel|RWD",s,re.I):return "RWD"
    return ""

def fuel_type(model, fuel):
    f = (model+" "+fuel).lower()
    if "hydrogen" in f or "fuel cell" in f:return "FCEV"
    if re.search("plug.in|phev|prime\\b|enchufable",f):return "PHEV"
    if "electricity" in f or "eléctrico" in f or fuel=="BEV" or fuel.strip().lower()=="ev":return "BEV"
    if re.search("hybrid|híbrido|hev\\b",f):return "HEV"
    if "diesel" in f or "diésel" in f:return "Diesel"
    return ""

def engine(litres, cylinders, kind, boost=""):
    size = clean(litres)
    size = size+" L" if re.fullmatch(r"\d+(?:\.\d+)?",size) and float(size)>0 else ""
    cyl = clean(cylinders)
    return " · ".join(v for v in [size,cyl+" cyl" if cyl.isdigit() and int(cyl)>0 else "",boost,kind] if v)

def us_table():
    for url in (US, US.replace("www.",""), US[:-4], US[:-4].replace("www.","")):
        try:
            raw=read(url)
            if raw[:2]==b"PK":
                with zipfile.ZipFile(io.BytesIO(raw)) as archive:
                    item = archive.getinfo("vehicles.csv")
                    if item.file_size>96*1024**2:raise ValueError("zip size")
                    raw=archive.read(item)
            table=reader(raw)
            keys=next(table)
            if {"make","model","year","trany","fuelType1"}.issubset(keys):
                return keys,table
        except (OSError, ValueError, KeyError, zipfile.BadZipFile, StopIteration):
            continue
    # Pinned public-domain EPA column subset (2026-11-20) if live downloads fail.
    raw=read("https://raw.githubusercontent.com/AIKitLLC/nhtsa-edge-api/825a9ecc68ea0e1c2373c0dd4ac198e3f5c3a4d7/data/epa/vehicles.tsv")
    table=iter(line.split("\t") for line in raw.decode("utf-8-sig").splitlines())
    keys=next(table)
    if {"make","model","year","trany","fuelType1"}.issubset(keys) and raw.count(b"\n")>=50744:
        print("Lane catalogue using EPA snapshot 2026-11-20")
        return keys,table
    raise ValueError("No complete EPA table")

def rows_us():
    keys,table=us_table()
    for entry in table:
        r = dict(zip(keys,entry))
        m = r.get("model","")
        fuel = r.get("atvType","")+" "+r.get("fuelType1","")
        k = fuel_type(m,fuel)
        boost = "Turbo" if r.get("tCharger","").upper()=="T" else "Supercharged" if r.get("sCharger","").upper()=="S" else ""
        spec = engine(r.get("displ"),r.get("cylinders"),k,boost)
        if k=="BEV" and r.get("evMotor"):spec+=" · "+r["evMotor"]
        gear=r.get("trany","")
        # Bugatti's Veyron production gearbox was a seven-speed dual clutch.
        # https://newsroom.bugatti.com/en/press-releases/the-engineering-genius-behind-the-bugatti-veyron
        if (r.get("make")=="Bugatti" and m=="Veyron" and r.get("year") in ("2006","2008")
                and gear=="Automatic (S6)" and spec=="8.0 L · 16 cyl · Turbo"):
            gear="Automatic (AM-S7)"
        yield r.get("year",""),r.get("make",""),m,spec,gear,drive(r.get("drive","")),k

def rows_ca(url):
    raw=read(url)
    bev="battery-electric" in url
    phev="plug-in" in url
    for c in reader(raw):
        if len(c)<7 or not c[0].strip().isdigit():continue
        y,make,m,_,size,cyl,trans=c[:7]
        k="BEV" if bev else "PHEV" if phev else fuel_type(m, "Diesel" if c[7:8]==["D"] else "")
        if bev:
            spec="BEV"+(" · "+size+" kW" if size.strip().isdigit() else "")
            trans=next((x for x in c[5:8] if re.fullmatch("[A-Z]{1,3}[0-9]{1,2}",x.strip())),"")
        elif phev:
            # In NRCan's plug-in table column 5 is motor power. Engine size,
            # cylinders and transmission follow it, unlike the gasoline table.
            if len(c)<8:raise ValueError("incomplete NRCan plug-in row")
            motor,size,cyl,trans=c[4:8]
            if trans.strip().isdigit():raise ValueError("unexpected NRCan plug-in transmission")
            spec=engine(size,cyl,k,"Turbo" if "turbo" in m.lower() else "")
            if motor.strip().isdigit():spec+=" · "+motor.strip()+" kW"
        else:spec=engine(size,cyl,k,"Turbo" if "turbo" in m.lower() else "")
        # MY05 North American CL operator's manual, Engine table. CL 65 AMG
        # is 5,980 cc. The 5,513 cc figure belongs to the adjacent CL 600.
        # https://cdn.dealereprocess.org/cdn/servicemanuals/mercedesbenz/2005-clclass.pdf
        if (clean(y)=="2005" and make_name(make)=="Mercedes-Benz"
                and clean(m).upper()=="CL 65 AMG" and spec=="5.5 L · 12 cyl" and clean(trans)=="A5"):
            spec="6.0 L · 12 cyl"
        yield y,make,m,spec,trans,drive(m),k

def rows_mx(year):
    rid=MX[year]
    try:
        result=json.loads(read("https://www.datos.gob.mx/api/3/action/datastore_search?limit=10000&resource_id="+rid))["result"]
        records = result["records"]
    except Exception:
        records=csv.DictReader(io.StringIO(read("https://www.datos.gob.mx/datastore/dump/"+rid+"?format=csv").decode("utf-8-sig","replace")))
    for entry in records:
        r={norm(key):clean(x) for key,x in entry.items() if key}
        m=r.get("modelo","")
        # Honda México uses PRIME as a City trim. Only the fuel field
        # identifies propulsion on the trim-only PRIME and PRIME CVT listings.
        trim_only=r.get("marca","").upper()=="HONDA" and m.upper() in ("PRIME","PRIME CVT")
        k=fuel_type("" if trim_only else m,r.get("tipocombustible",""))
        # JLR's Mexican MHEV trims have combustion engines and electric assist.
        # Some CONUEE fuel labels also contain "eléctrico".
        if year==2025 and r.get("marca","").upper() in ("JAGUAR","LAND ROVER") and k=="BEV" and re.search(r"\bMHEV\b",m.upper()):
            k="HEV"
        cc=r.get("desplazamientocm3","").replace(",","")
        # CONUEE also encodes displacement as "1498.0" and cylinders as "4L".
        size=cyl=""
        if k not in ("BEV","FCEV"):
            if re.fullmatch(r"\d{3,5}(?:\.0+)?",cc) and 300<=float(cc)<=10000:
                size=f"{float(cc)/1000:.1f}"
            count=re.fullmatch(r"[LVWHI]?\s*(\d{1,2})(?:\.0+)?\s*[LVWHI]?",r.get("numerocilindros","").upper())
            if count and 1<=int(count[1])<=16:cyl=count[1]
        yield year,r.get("marca",""),m,engine(size,cyl,k),r.get("tipotransmision",""),drive(m),k

def collect(task):
    market,src=task
    try:
        source=rows_us() if market=="US" else rows_ca(src) if market=="CA" else rows_mx(src)
        found=set()
        first=2000 if market in ("CA","US") else 2005
        for y,make,m,spec,gear,d,k in source:
            if not str(y).strip().isdigit() or not first<=int(y)<=MAX_YEAR:continue
            if not clean(make) or not clean(m):continue
            found.add((market,int(y),make_name(make),clean(m),clean(spec),clean(gear),d,k))
        # CONUEE 2026 repeats eight Buick trims under BAIC. Only coalesce
        # an exact same-year duplicate of a matching model, engine and gearbox.
        # https://www.buick.com.mx/suvs
        if market=="MX" and src==2026:
            for item in tuple(found):
                if item[2]=="Baic" and item[3] in ("ENCLAVE B","ENCLAVE P","ENCORE GX F","ENCORE GX G","ENVISION F","ENVISION G","ENVISTA D","ENVISTA U") and (*item[:2],"Buick",*item[3:]) in found:
                    found.remove(item)
        if not any(row[1]>=2005 for row in found):raise ValueError("no matching rows")
        return found
    except Exception as err:
        print("Lane catalogue input unavailable",market,str(src).split("/")[-1],type(err).__name__,getattr(err,"code",""))
        return set()

def canadian_slice(src, year, kind):
    # Three feeds can contain the same year and make. A complete list
    # of years alone does not tell us whether electric cars are present.
    if "battery-electric" in src:return kind=="BEV"
    if "plug-in" in src:return kind=="PHEV"
    span=re.search(r"/my(\d{4})(?:-(\d{4}))?-fuel-",src)
    return (kind not in ("BEV","PHEV") and span is not None and
            int(span[1])<=year<=int(span[2] or span[1]))

def collect_with_retry(task):
    batch=collect(task)
    if not batch and task[0]=="CA":
        for _ in range(2):
            batch=collect(task)
            if batch:break
    return batch

def add_ferrari(fleet):
    """Fill documented listing gaps without changing saved vehicle identities."""
    # These are vehicle specifications, never maintenance or recall advice.
    # Leave absent years absent if the main build lost an entire source year.
    def add(market, first, last, model, spec, gear, driven="RWD", kind=""):
        for year in range(first, last+1):
            makes = fleet.get(market, {}).get(str(year))
            if makes is None:
                continue
            rows = makes.setdefault("Ferrari", [])
            # Prefer the feed if it starts including this model. Some variants
            # have both a gated manual and an automated six-speed transmission.
            if any(norm(name) == norm(model) and (box == "M6") == (gear == "M6")
                   for name, _, box, _, _ in rows):
                continue
            rows.append([model, spec, gear, driven, kind])

    v8_turbo = engine("3.9", 8, "", "Turbo")
    v12 = engine("6.3", 12, "")
    v12_65 = engine("6.5", 12, "")
    hybrid = engine("6.3", 12, "HEV")
    plug6 = engine("2.9", 6, "PHEV", "Turbo")
    plug8 = engine("3.9", 8, "PHEV", "Turbo")

    # Canadian model years from the affected-products tables at
    # https://recalls-rappels.canada.ca/en/alert-recall/transport-canada-recall-2022534-ferrari
    # Other record suffixes at the same URL: 2021667 (458 & 488), 2019289
    # (tdf & California T), 2020471 (812), 2023178-ferrari (SF90),
    # 2023287-ferrari (296) and 2024661-ferrari (F8 Spider & Roma).
    # Canadian trims and specifications by model/year, including 599, F8,
    # Portofino M and Purosangue: https://www.guideautoweb.com/en/makes/ferrari/
    # e.g. /599/2011/, /488/2020/specifications/pista-spider/, /812/2023/.
    add("CA", 2010, 2015, "458 Italia", engine("4.5", 8, ""), "AM7")
    add("CA", 2014, 2015, "458 Speciale", engine("4.5", 8, ""), "AM7")
    add("CA", 2012, 2015, "458 Spider", engine("4.5", 8, ""), "AM7")
    add("CA", 2016, 2019, "488 GTB", v8_turbo, "AM7")
    add("CA", 2019, 2020, "488 Pista", v8_turbo, "AM7")
    add("CA", 2020, 2020, "488 Pista Spider", v8_turbo, "AM7")
    add("CA", 2016, 2019, "488 Spider", v8_turbo, "AM7")
    for gear in ("AS6", "M6"):
        add("CA", 2011, 2011, "599 GTB Fiorano", engine("6.0", 12, ""), gear)
        add("CA", 2011, 2011, "612 Scaglietti", engine("5.7", 12, ""), gear)
    add("CA", 2011, 2011, "599 GTO", engine("6.0", 12, ""), "AS6")
    add("CA", 2018, 2021, "812 Superfast", v12_65, "AM7")
    add("CA", 2021, 2023, "812 GTS", v12_65, "AM7")
    add("CA", 2022, 2023, "812 Competizione", v12_65, "AM7")
    add("CA", 2023, 2023, "812 Competizione A", v12_65, "AM7")
    add("CA", 2009, 2014, "California", engine("4.3", 8, ""), "AS7")
    add("CA", 2015, 2018, "California T", v8_turbo, "AM7")
    add("CA", 2013, 2017, "F12 Berlinetta", v12, "AM7")
    add("CA", 2016, 2017, "F12 tdf", v12, "AM7")
    add("CA", 2021, 2023, "F8 Spider", v8_turbo, "AM7")
    add("CA", 2020, 2022, "F8 Tributo", v8_turbo, "AM7")
    add("CA", 2012, 2016, "FF", v12, "AM7", "AWD")
    add("CA", 2017, 2020, "GTC4Lusso", v12, "AM7", "AWD")
    add("CA", 2018, 2020, "GTC4Lusso T", v8_turbo, "AM7")
    add("CA", 2013, 2015, "LaFerrari", hybrid, "AM7", "RWD", "HEV")
    add("CA", 2017, 2017, "LaFerrari Aperta", hybrid, "AM7", "RWD", "HEV")
    add("CA", 2019, 2021, "Portofino", v8_turbo, "AM7")
    add("CA", 2021, 2023, "Portofino M", v8_turbo, "AM8")
    add("CA", 2023, 2023, "Purosangue", v12_65, "AM8", "AWD")
    add("CA", 2021, 2023, "Roma", v8_turbo, "AM8")
    add("CA", 2021, 2023, "SF90 Spider", plug8, "AM8", "AWD", "PHEV")
    add("CA", 2021, 2023, "SF90 Stradale", plug8, "AM8", "AWD", "PHEV")
    add("CA", 2022, 2023, "296 GTB", plug6, "AM8", "RWD", "PHEV")
    add("CA", 2023, 2023, "296 GTS", plug6, "AM8", "RWD", "PHEV")

    # https://verificacionvehicular.sedema.cdmx.gob.mx/Listado/ lists the
    # first and last model year, cylinders and displacement for these five.
    # The separate Mexican hybrid exemption list does not specify model years.
    add("MX", 2025, 2026, "12Cilindri", v12_65, "DCT8")
    add("MX", 2025, 2026, "12Cilindri Spider", v12_65, "DCT8")
    add("MX", 2026, 2026, "Amalfi", v8_turbo, "DCT8")
    add("MX", 2025, 2026, "Purosangue", v12_65, "DCT8", "AWD")
    add("MX", 2025, 2026, "Roma Spider", v8_turbo, "DCT8")

    # US nomenclature and model years, preserving the original EPA rows.
    # https://static.nhtsa.gov/odi/rcl/2023/RCMN-23V329-3277.pdf#page=3
    # https://www.carfax.com/Research/Ferrari/296-GTB/2024
    # https://www.carfax.com/Research/Ferrari/296-GTS/2024
    add("US", 2023, 2024, "296 GTB", plug6, "Automatic (AM-S8)", "RWD", "PHEV")
    add("US", 2023, 2024, "296 GTS", plug6, "Automatic (AM-S8)", "RWD", "PHEV")

# Only peel off explicit body-door counts and drive labels. Never trim a
# model by prefix, trim name or engine (e.g. Corolla Cross vs Corolla).
ADVISOR_SUFFIX = re.compile(r" (?:AWD|FWD|RWD|[24]WD|4x[24]|[245][ -]?(?:door|dr))$", re.I)

def advisor_index(early, fleet):
    """Collect labels and exact market years independently of schedule rules."""
    years={}
    def include(year, make, name):
        if not 2000<=int(year)<=MAX_YEAR or not make:return
        make={"mclarenautomotive":"McLaren","vinfast":"VinFast","bmwalpina":"BMW Alpina",
              "srt":"SRT","ineosautomotive":"Ineos","rufautomobile":"RUF"}.get(norm(make),make)
        while name:
            years.setdefault((make,name),set()).add(int(year))
            # Retain the published label as well as its simpler alternatives.
            suffix=ADVISOR_SUFFIX.search(name)
            if not suffix:break
            name=name[:suffix.start()].rstrip()

    for market,year,make,name in early:
        if market in ("CA","US"):include(year,make,name)
    for market in ("CA","US"):
        for year, makes in fleet.get(market,{}).items():
            for make, rows in makes.items():
                for name,*_ in rows:include(year,make,name)
    # Identity depends on the printed names, never a changing list position.
    labels={}
    for (make,name),available in sorted(years.items()):
        key=hashlib.sha256((make+"\0"+name).encode("utf-8")).hexdigest()[:12].upper()
        if key in labels:
            raise RuntimeError("Ambiguous advisor vehicle key")
        labels[key]=[make,name,"".join(f"{year-2000:02d}" for year in sorted(available))]
    return labels

def write_advisor_vehicles(directory, early, fleet):
    # Report a partial early feed even when the other market has overlapping years.
    for region in ("CA","US"):
        available={year for source,year,_,_ in early if source==region}
        if not set(range(2000,2005))<=available:
            print("Lane advisor incomplete early data",region,sorted(available))
    labels=advisor_index(early,fleet)
    brands={make for make,_,_ in labels.values()}
    years={2000+int(yy) for _,_,codes in labels.values() for yy in re.findall("..",codes)}
    if any(year not in years for year in range(2000,2005)):
        raise RuntimeError("Missing 2000-04 advisor vehicle data")
    count=sum(len(codes)//2 for _,_,codes in labels.values())
    print(f"Lane advisor CA/US {min(years)}-{max(years)} {len(years)} years {len(brands)} makes {len(labels)} labels {count} label-year pairs")
    payload=json.dumps(labels,ensure_ascii=True,separators=(",",":")).replace("<",r"\u003c")
    (directory/"advisor-vehicles.js").write_text("window.LaneAdvisorVehicles="+payload+";\n",encoding="utf-8")

def build(directory):
    tasks=[("US",US)]+[("CA",url) for url in CA]+[("MX",year) for year in MX]
    records=set()
    missing_ca=set()
    with ThreadPoolExecutor(max_workers=5) as pool:
        for (market,src),batch in zip(tasks,pool.map(collect_with_retry,tasks)):
            if market=="CA" and not batch:missing_ca.add(src)
            records.update(batch)
    # Keep advisor-only years out of the planner and its coverage checks.
    early=[]
    fleet={}
    for region,y,brand,name,*spec in sorted(records):
        if y<2005:
            early.append((region,y,brand,name))
            continue
        fleet.setdefault(region,{}).setdefault(str(y),{}).setdefault(brand,[]).append([name,*spec])
    # Keep the last public data for a missing market/year if a source is temporarily down.
    # Re-serialize data only. No code is imported or evaluated from the website.
    if missing_ca or any(region not in fleet or len(fleet[region])<minimum for region,minimum in (("CA",23),("US",23),("MX",2))):
        try:
            old=read("https://driveforma.ai/lane/vehicles.js").decode("utf-8")
            prefix="window.LaneVehicles="
            if old.startswith(prefix):
                previous=json.loads(old[len(prefix):].rstrip(";\n "))
                for market,years in previous.items():
                    if market not in ("CA","US","MX"):continue
                    for year,makes in years.items():
                        if not year.isdigit() or not 2005<=int(year)<=MAX_YEAR:continue
                        if year in fleet.get(market,{}) and not (market=="CA" and missing_ca):continue
                        if isinstance(makes,dict) and all(re.fullmatch(r"[\w .&'-]{1,80}",make) and not make.startswith("_") and
                              isinstance(values,list) and all(isinstance(v,list) and len(v)==5 and all(isinstance(p,str) and len(p)<=140 for p in v) for v in values)
                              for make,values in makes.items()):
                            if market=="CA" and missing_ca:
                                for make,values in makes.items():
                                    for row in values:
                                        if any(canadian_slice(src,int(year),row[-1]) for src in missing_ca):
                                            models=fleet.setdefault("CA",{}).setdefault(year,{}).setdefault(make,[])
                                            if row not in models:models.append(row)
                                continue
                            fleet.setdefault(market,{})[year]=makes
                            print("Lane catalogue retained year", market,year)
        except Exception as err:
            print("Previous vehicle directory unavailable",type(err).__name__)
    for src in sorted(missing_ca):
        restored=sum(1 for year,makes in fleet.get("CA",{}).items()
                     for values in makes.values() for row in values
                     if canadian_slice(src,int(year),row[-1]))
        if not restored:
            raise RuntimeError("Missing Canadian vehicle data: "+src.split("/")[-1])
        print("Lane catalogue retained Canadian rows", src.split("/")[-1], restored)
    add_ferrari(fleet)
    write_advisor_vehicles(directory,early,fleet)
    for region,years in fleet.items():
        brands={make for makes in years.values() for make in makes}
        count=sum(len(models) for makes in years.values() for models in makes.values())
        print(f"Lane catalogue {region} {min(years)}-{max(years)} {len(years)} years {len(brands)} makes {count} configurations")
    payload=json.dumps(fleet,separators=(",",":"),ensure_ascii=True).replace("<",r"\u003c")
    (directory/"vehicles.js").write_text("window.LaneVehicles="+payload+";\n",encoding="utf-8")
