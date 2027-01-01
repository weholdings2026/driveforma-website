# lane. by DriveForma

The marketing build calls publish.py. The public introduction lives at /lane and /lane#services opens the full service library. Previous #sample links still open at the same topic. Drive and Lane share the footer template in public/index.html and styles in public/footer.css. The marketing build swaps the two product positions and keeps each Drive page’s links, notices and legal text. Customer links such as /lane#2E25M9FRK3 open the selected services directly. Incomplete codes trigger an error. The build adds privacy-section.html to the current website policy at /privacy.html#lane after verifying the marketing release. /service forwards the same fragment for compatibility. The lane-static branch handles original legacy customer links. All new links use driveforma.ai/lane. Preserve the codes and their meanings when updating the catalogue.

The build publishes the advisor page and its assets only when LANE_WORKSPACE_SLUG is set in the hosting service. Without that setting only the guide is published. To rotate the unlisted bookmark, generate 24 fresh random bytes using a secure random generator, enter their lowercase hex representation in the hosting environment and rebuild. Share the new bookmark directly with the intended advisor. Never add the value to source control, a sitemap, analytics, logs, or customer messages. Possession of the link grants access. There is no account authentication or server-side customer record.

Run `node check.cjs` from this directory to exercise matching, clipboard formatting, both Chinese options, social destinations and link decoding. No runtime packages are required.

Use only permitted, minimal recommendations and review against the estimate. The optional first name appears only in the SMS draft. Drafts stay in tab memory. Link fragments are editable and cannot represent authorization.

Version 2 fragments use language E/T/S/K, two-digit 2000s year or XX, model code or XX, ordered service codes with optional reason (i, k, t), and decimal count. A guide with 12 V battery replacement (V) may append c and two four-digit, zero-padded CCA readings after the count, rated first and tested second. A below-70% reading or a gap of at least 100 CCA flags an advisor review. Confirm the tester result before recommending replacement. These readings are visible to anyone with the link. Test delivery through the actual messaging channel before sharing with customers.

## Advisor VIN lookup

Paste a 17-character North American VIN and press Tab or click away. The advisor and planner share the check-digit validator and masked NHTSA vPIC lookup in `public/vin.js`. Only positions 1–8, a placeholder, positions 10–11 and the derived year go to vPIC. A valid lookup clears the input. Never keep a VIN in a draft, link or message. When vPIC has no reliable result, confirm the provisional year and enter the remaining fields manually. Check the vehicle against the estimate before sharing.

Version 2 links retain existing Mazda codes. Version 3 uses a language, two-digit year or XX, 12 hexadecimal characters identifying a public make/model pair, and the same service/reason and battery suffix as version 2. The directory is generated from the combined [Canadian NRCan](https://open.canada.ca/data/en/dataset/98f1a129-f628-4ce4-b24d-6f16bf24dd64) and [US EPA](https://www.fueleconomy.gov/feg/download.shtml) model listings from 2000, independently of the 2005+ maintenance planner. A vehicle listing does not establish a maintenance interval. The decoder accepts other makes even if the feed misses them. For a make or model outside the directory, the description stays in the message and the customer gets a general service link. No VIN, typed text, or personal data is used to generate a directory key. Use `node check.cjs` to exercise the advisor and planner with synthetic VINs and simulated vPIC responses.

## Dashboard symbols

The directory at `/lane#lights` loads public/lights.js on demand. The fragment stores only a permanent symbol ID and an optional language suffix. For example, `#lights-cel`, `#lights-tpms-tc` and `#lights-rear-fog-sc` open the selected entry. Keep these IDs stable. Search terms, filter settings and customer information never enter these links. The public site needs no new database, upload endpoint, redirect service or analytics.

The diagram artwork is representative. Do not infer a specific diagnosis, a part to replace or a safe driving distance from one symbol. Keep urgent steps visible before the expandable explanation. Distinguish steady, flashing and combination warnings. Use the vehicle’s own display and market-specific manual first. A blue, green or white indicator often shows an operating state. Keep real symbols still and limit decorative animation to short sequences that honour reduced motion.

## Editorial references

- [Mazda Canada, 2024 and 2025 Mazda3 and Mazda3 Sport service schedule, pp. 5 and 9](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/maintenance/13110_2024_2025_m3_maintbro_digitallayout_e_r03.pdf#page=5) includes front and rear brake disassembly, inspection, cleaning and lubrication at a maximum of 16,000 km or 12 months, whichever comes first. The [Canadian manual table](https://www.mazda.ca/en/digital-owners-manual/2025/mazda3/contents/69031000.html) lists disc brake inspection. Avoid applying that interval to other vehicles.
- [HELLA caliper guide bolts](https://www.hella.com/salesapp/production/12983/2351-Brake-Caliper-2-Pager-EN.pdf#page=2), [Haynes on sticking brakes](https://us.haynes.com/blogs/tips-tutorials/how-to-unseize-brake-caliper) and [FRAM on oil filtration](https://www.fram.com/vehicle-maintenance-center/post/factors-that-affect-oil-filter-lifespan) inform the maintenance stories. Service only the hardware specified for the design. Cleaning cannot restore a damaged caliper.
- [Mazda Canada warning index](https://www.mazda.ca/en/digital-owners-manual/2025/mazda3-sport/theme_07.html) and [Canadian Mazda3 manual](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3/2025-mazda3_manual_en_optimized.pdf) cover brakes and ABS together, charging, oil pressure, airbags, keys, steering, AWD, lights, reminders and driver assistance. See [overheating](https://www.mazda.ca/en/digital-owners-manual/2025/mazda3/contents/68060100.html) and [check engine](https://www.mazda.ca/en/digital-owners-manual/2025/mazda3/contents/68141600.html).
- [Ford, engine misfire and catalyst heat](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2019-Ford-Fiesta-Owner-Manual-version-2_om_EN-US_11_2018.pdf#page=86), [Honda, flashing malfunction lamp](https://techinfo.honda.com/rjanisis/pubs/OM/AH/ATHR2020OM/enu/ATHR2020OMEN.PDF#page=88) and [NHTSA, tire pressures and monitor faults](https://www.nhtsa.gov/vehicle-safety/tires) explain how the light pattern affects the response.
- [Hyundai warning lights](https://ownersmanual.hyundai.com/full_webhelp/ne1a/2026/en_us/warning_indicator_lights.html) and [collision avoidance](https://ownersmanual.hyundai.com/full_webhelp/SX2EV/2026/en_CA/id2328cce6796.html) cover stability, assistance systems, EV power limits and vehicle states. [Transport Canada](https://tc.canada.ca/en/road-transportation/safety-standards-vehicles-tires-child-car-seats/using-your-vehicle-lights-see-be-seen) covers visibility and daytime running lights.
- [Volkswagen warning symbols](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light.html) include [oil level](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/engine-oil-level.html), [cooling system](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/engine-cooling-system.html), [glow plugs](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/diesel-engine-management-lamp.html) and [AdBlue](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/adblue-yellow.html). [Mazda diesel filter](https://owners-manual.mazda.com/gen/en/cx-5/cx-5_8dw2eo14k/contents/05020429.html) distinguishes soot accumulation from a fault.

Before release, exercise the public gallery and a single shared light on a phone and desktop, including slow downloads, all four languages, an unavailable clipboard, and reduced motion. Confirm the advisor bookmark and service-only customer links still open as before.

## Canada maintenance planner

Open /lane#maintenance, /lane#maintenance-tc or /lane#maintenance-sc. The dashboard gallery and service guides work without the maintenance data. The planner fetches one same-origin static script on first use. The odometer, first month in service, selected conditions and per-item records stay in memory. No service records are sent with an advisor link.

The Mazda catalogue covers model years 2005 onward. Some Sport and RF body styles and trim packages share entries. Some North American manuals are on the US host but the intervals here are for Canadian vehicles. Rows with an announcement and no verified Canadian chart have no usable profile. Gaps should remain visible. The first source is the schedule or the announcement. Supplemental links identify equipment or a Canadian service brochure. This is a summary of recurring tasks, not a substitute for all exceptions or technical instructions in the manual.

### Editing the catalogue

- In public/mazda.js each vehicle tuple stores model year, model, engine, transmission, drive, grouped trim label, zero-based profile index, source text indices, supplemental note index, water exposure rule and visit rule index. Negative indices represent missing metadata. Set the profile to -1 for new vehicles until the year and equipment match a Canadian schedule.
- In a profile, use [km, months] or [firstKm, firstMonths, repeatKm, repeatMonths]. A zero disables that axis. Never copy a replacement interval from a level inspection. The visits table carries scheduled service counts in addition to the maximum limits. Conditional rules cover driving severity, heavy loads, brake booster, coolant type and submersion. The manual remains the authority on condition definitions, especially B-Series truck use.
- Reuse a named plug interval across profiles that have the same documented rule. Keep the four-year Canadian menu review separate from the owner’s manual mileage interval. Link a verified menu via its text index in fourYearMenus. Generic changes belong in the shared planner or catalogue so that they reach every applicable vehicle.
- First on road covers the selected model year and its two adjacent years up to the current month. Later service dates can extend beyond that window. Routine inspections appear in the scheduled visit, grouped by their own verified frequency. A belt inspection has separate history because its age can be important even on a low-mileage car.
- New intervals need an action and translation in planner.js. Translate row notes in the same file. Add the service code to the last column of the action dictionary to show the interval on matching guide pages. Keep commercial product literature out of the research links. Keep condition-based work outside the scheduled list unless the manufacturer supplies a trigger for that exact configuration.
- The independent mileage and age marks in the absence of receipts are reference grids. The calculator uses the last actual odometer and month for an item whenever supplied. A visit cap or warning can take precedence. The six-month or 8,000 km preview is a display filter.
- Run node check.cjs from lane to test old and new link codes, all profiles, language routes, EV omissions, example recurrences, warnings and privacy constraints. Confirm both the planner and service guide after a deploy. A future market needs its own country-specific sources, units and market selection before adding its data.

### Dashboard detail checks

Keep each immediate action visible without expanding the explanation. The expanded text explains the component, a common cause and what can happen if the driver ignores it. The SRS indicator and passenger airbag switch have separate entries. Use the owner’s display and local manual first.

- [Mazda3 Type B cluster diagrams, pp. 46–47](https://www.mazdausa.com/siteassets/pdf/owners-optimized/2018/mazda3-4door/2018-mazda3-smart-start-guide.pdf#page=48) show the arrow below the cars, separate OFF markings and the blind spot symbol. Compare [Mazda Canada’s amber warning guidance](https://www.mazda.ca/en/digital-owners-manual/2018/mazda3/contents/08070303.html) with [SCBS switched off](https://www.mazda.ca/en/digital-owners-manual/2018/mazda3/contents/05282703.html). The [Canadian manual](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3/2018_mazda3_manual_en_optimized.pdf#page=148) explains the fuel door arrow (4-16), BSM and rear cross traffic (4-89), brake support (4-126 to 4-130) and camera visibility (4-134). Keep the white fuel door marker separate from the yellow low fuel lamp.
- [Airbags and seat belts](https://www.nhtsa.gov/vehicle-safety/air-bags), [Honda SRS and passenger indicators](https://techinfo.honda.com/rjanisis/pubs/om/ah/a30a2525iom/enu/details/131244047-2979.html), [tire pressure](https://www.nhtsa.gov/vehicle-safety/tires), [driver assistance](https://www.nhtsa.gov/vehicle-safety/driver-assistance-technologies).
- [Mazda warning overview](https://www.mazdausa.com/resource-center/dashboard-lights), [Transport Canada vehicle lights](https://tc.canada.ca/en/road-transportation/safety-standards-vehicles-tires-child-car-seats/using-your-vehicle-lights-see-be-seen), [cold weather](https://tc.canada.ca/en/road-transportation/stay-safe-when-driving/winter-driving/driving-safely-winter).
- [VW diesel preheat](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/diesel-engine-management-lamp.html), [VW DEF](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/adblue-yellow.html), [Nissan EV warnings](https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/leaf/2024/2024-nissan-leaf-owner-manual.pdf#page=197), [Hyundai EV warnings](https://ownersmanual.hyundai.com/full_webhelp/ME/2026/en_CA/warning_indicator_lights.html).

### Matching dashboard symbols across makes

Use one representative design per guide, with priority given to [Transport Canada’s instrument symbol tables](https://tc.canada.ca/sites/default/files/2026-01/tsd-101-rev1.pdf#page=13) and designs common to multiple owner manuals. [Toyota’s US and Canadian cluster comparison](https://assets.sipb.toyota.com/publications/en/om-s/OM0E037U/pdf/OM0E037U.pdf#page=85) shows the text and pictogram differences for BRAKE, ABS and CHECK. Where the response is the same, list alternative markings in the existing guide. These examples do not measure market share. Keep normal operation, a disabled feature and a fault distinct when the driver needs different advice.

- [Toyota indicator table](https://assets.sipb.toyota.com/publications/en/om-s/OM35B73U/pdf/OM35B73U.pdf#page=84) and [Mazda BSM OFF](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3/2018_mazda3_manual_en_optimized.pdf#page=221) distinguish disabled monitoring from the mirror alert. [Toyota maintenance indicator](https://assets.sipb.toyota.com/publications/en/om-s/OM13J5QRG/pdf/OM13J5QRG.pdf#page=6) illustrates MAINT REQD.
- [Honda brake indicators](https://techinfo.honda.com/rjanisis/pubs/OM/AH/BTY21717OM/enu/BTY21717OM.PDF#page=72), [GM ABS ACTIVE](https://contentdelivery.ext.gm.com/content/dam/cope/en_us/public/pdf_assets/active/owners_manuals_browse/2005/2k05xlr.pdf#page=176) and [Toyota ABS operation](https://assets.sia.toyota.com/publications/en/om-s/OM33473U/pdf/OM33473U_edited.pdf#page=152) distinguish brake warnings from active ABS braking.
- [NHTSA tire safety](https://www.nhtsa.gov/vehicle-safety/tires) and [Nissan run-flat warnings](https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/gtr/2018/2018-Nissan-GTR-owner-manual.pdf#page=130) cover air loss and safe stopping. [BMW DTC](https://faq.bmwusa.com/s/article/FAQ-Dynamic-Traction-Control-Activation-OS-7885-BMW-USA-dwpBH) describes limited stability control in traction mode.
- [Nissan key faults](https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/kicks/2023/2023-nissan-kicks-owner-manual.pdf#page=109) and [low fob battery](https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/armada/2026/2026-nissan-armada-owner-manual.pdf#page=134) require different responses.
- [Ford speed limiter](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2KF012720AD_202306_enGBR.pdf#page=160), [Ford lane line colours](https://www.fordservicecontent.com/Ford_Content/vdirsnet/OwnerManual/Home/Content?ProcUid=G2364407&Uid=G2364406&buildType=web&countryCode=USA&div=f&languageCode=EN&userMarket=BHS&vCode=&vFilteringEnabled=False&variantid=9506), [Honda ACC OFF](https://techinfo.honda.com/rjanisis/pubs/OM/AH/ATLA1717OM/enu/ATLA1717OM.pdf#page=112) and [Mazda lane assistance OFF](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/cx-5/2018_cx-5_manual_en_optimized.pdf#page=302) describe feature states.
- [Hyundai EPB](https://ownersmanual.hyundai.com/full_webhelp/ME/2026/en_CA/idb47e1bdf24c.html) describes a brake that won’t release. [Honda rear belt status](https://techinfo.honda.com/rjanisis/pubs/OM/AH/A30A2525OM/enu/A30A2525OMEN.PDF#page=45) illustrates buckle status by seat. [Mazda KEY indicator](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3-sport/2010_mazda3_manual_en_optimized.pdf#page=204) distinguishes a steady green key before starting from a weak battery flash after shutdown.
- [Volkswagen’s brake pedal prompt](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/press-brake-pedal.html) and [Mazda shift lock](https://www.mazda.ca/en/digital-owners-manual/2023/cx-5/contents/05300200.html) cover leaving Park. Compare [Toyota brake override](https://techinfo.toyota.com/t3Portal/document/om-s/OM04041U/pdf/OM04041U.pdf?locale=en&siid=1762169302491&sisuffix=ff#page=571) and [Mazda Auto Hold pedal demand](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/cx-5/2024_cx-5_manual_en_optimized.pdf#page=570).
- [Mazda fuel cap](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3-sport/2018_mazda3_manual_en_optimized.pdf#page=109), [Jeep fuel level sensor](https://vehicleinfo.mopar.com/assets/publications/en-us-ca/2026/Jeep/Grand_Wagoneer/106411_26_WS_OM_EN_USC_DIGITAL_E3.pdf#page=125) and [Fiat fuel cut-off failure](https://www.fiat.com.au/content/dam/fiat2023/au/pdf/fiat/500/manual/fiat-500-series-11-my23-quick-guide.pdf#page=11) show why the vehicle message matters. See [Ford on suspected leaks](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/Ford_Territory_Hammerhead_OM.pdf#page=217).
- [Mazda MX-5 power roof](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mx-5/2014_mx-5_manual_en_optimized.pdf#page=117) covers incomplete travel and latching. [Kia sunroof reminder](https://ownersmanual.kia.com/full_webhelp/CL4/2026/en_CA/topics/t00097.html) covers an open glass panel at shutdown.
- [Toyota PCS OFF](https://techinfo.toyota.com/t3Portal/document/om-s/OM06134U/pdf/OM06134U.pdf?locale=en&sisuffix=ff#page=190), [Hyundai forward safety](https://ownersmanual.hyundai.com/full_pdf/NX4OB/2025/en_US#page=94), [Hyundai blind spot limitations](https://ownersmanual.hyundai.com/full_webhelp/AXEV/2026/en_UK/topic_djr_c3m_rwb.html), [Acura ACC warning](https://techinfo.honda.com/rjanisis/pubs/OM/AH/BTX61717OM/enu/BTX61717OM.PDF#page=77) and [Mazda driver assistance status](https://www.mazda.ca/en/digital-owners-manual/2024/cx-50/contents/05280106.html) distinguish switched-off features, sensor obstruction, hazards and faults.
- [Mazda exterior lights](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3-sport/2021_mazda3_manual_en_optimized.pdf#page=199), [adaptive lighting](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/mazda3/2016_mazda3_manual_en_optimized.pdf#page=204), [Honda high beam warning](https://techinfo.honda.com/rjanisis/pubs/OM/AH/AT2A1717OM/enu/AT2A1717OM.pdf#page=84) and [Hyundai Auto Hold](https://ownersmanual.hyundai.com/full_webhelp/ME/2026/en_CA/warning_indicator_lights.html) explain operating states and warning colours.
- [Hyundai NEXO fuel, leak and sensor indicators](https://ownersmanual.hyundai.com/full_pdf/FE/2021/en_US#page=198), [low fuel and shutdown messages](https://ownersmanual.hyundai.com/full_pdf/FE/2022/en_US#page=27) and [Honda Clarity fuel cell precautions](https://techinfo.honda.com/rjanisis/pubs/OM/AH/ATRT1717OM/enu/ATRT1717OM.pdf#page=18) support separate guidance for low hydrogen and leak warnings.
- [Subaru AT OIL TEMP](https://techinfo.subaru.com/stis/doc/ownerManual/MSA5M2500A_STIS-opt.pdf#page=180) distinguishes hot fluid from a flashing transmission control warning. [Ford powertrain warning](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2023_Edge_Owners_Manual_version_2_om_EN-US.pdf#page=168) covers the wrench and a simultaneous engine warning.
- [Nissan Frontier A/T P](https://www.nissanusa.com/content/dam/Nissan/us/manuals-and-guides/frontier/2026/2026-nissan-frontier-owner-manual.pdf#page=97) explains why Park may fail to hold during a transfer case shift. Compare [Ford 4L](https://www.fordservicecontent.com/ford_content/catalog/owner_guides/13f12om3e.pdf#page=222), [Ford axle lock](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2014-F150-QRG-Version-3_QG_EN-US-10_2014.pdf#page=9) and [Hyundai AWD LOCK](https://ownersmanual.hyundai.com/full_pdf/SX2/2024/en_US#page=135).
- [Ford Tow/Haul](https://www.fordservicecontent.com/Ford_Content/Catalog/owner_information/2024_Ford_F-150_Owners_Manual_version_1_om_EN-US.pdf#page=381) covers downhill shifting. [Hyundai Eco, Sport and Snow](https://ownersmanual.hyundai.com/docview/webhelp/Hyundai/5375bf28-c9d4-4116-920b-b92a819711e6/id719de8d8a4b.html) and [Custom](https://ownersmanual.hyundai.com/ivi/STD_GEN5W/AVNT/USA/English/010_Settings_car2.html) describe drive settings. Toyota distinguishes [Eco and Power modes](https://assets.sia.toyota.com/publications/en/om-s/OM47674U/pdf/OM47674U.pdf#page=185), [Eco driving feedback](https://assets.sia.toyota.com/publications/en/om-s/OM0E055U/pdf/OM0E055U.pdf#page=89) and [hybrid EV mode](https://assets.sia.toyota.com/publications/en/om-s/OM41453U/pdf/OM41453U.pdf#page=190).

### European dashboard symbols

One tile represents each decision. Keep saved IDs such as `dpf` for equivalent symbols. The same shape can signal a different problem when it flashes, changes colour or appears with a message. The vehicle’s display and manual take priority.

- [Volkswagen indicator index](https://www.vw.com/en/owners-and-services/about-my-vehicle/warning-and-indicator-lights.html) covers EPC, RPM limits and oil pressure, diesel contamination, the wiper and rain sensor, steering lock and the external EV sound. See also [SEAT engine control](https://www.seat.com/datamanual-manual/altea_xl/my08_w22/en-uk/MI%20ALTEA_XL%2002%2007_EN.pdf#page=83) and [Fiat water in diesel after refuelling](https://aftersales.fiat.com/eLumData/EN/00/300_QUBO/00_300_QUBO_603.81.473_EN_01_09.08_L_LG/00_300_QUBO_603.81.473_EN_01_09.08_L_LG.pdf#page=116).
- [VW steering lock](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/electric-steering-fault.html), [steering malfunction](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/electric-fault-in-steering.html), [adaptive dampers](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/adaptive-suspension-dampers.html), [SEAT rain and light sensor](https://www.seat.com/datamanual-manual/mii/my18_w45/en-uk/MII_11_17_EN.pdf#page=112) and [VW e-Sound](https://www.volkswagen.co.uk/en/electric-and-hybrid/electric-cars/id4.html/__layer/layers/content_slider/id_4/tech/e-sound/master.layer) explain individual messages.
- [Renault STOP](https://www.user-manual.renault.com/en/content/xjk/getting-know-your-vehicle/warning-lights) and [Volvo suspension and ride height](https://www.volvocars.com/en-ca/support/car/xc60/2019/article/9b4e3b318e4b7c77c0a80151231f0b40/) explain when to stop and seek assistance.
- [SEAT particulate filters](https://www.seat.com/datamanual-manual/ateca/my22_w25/en-uk/ATECA_06_21_EN.pdf#page=307) and [Volkswagen hybrid filter warning](https://www.volkswagen.co.uk/en/owners-and-services/my-car/warning-light/hybrid-particulate-filter.html) show why cleaning instructions vary by engine.
- [Mercedes-Benz ATTENTION ASSIST](https://www.mercedes-benz.co.uk/passengercars/services/manuals.html/s-class-saloon-2025-03-w223-mbux/attention-assist/function-of-attention-assist), [Mercedes-Benz emergency call messages](https://www.mercedes-benz.co.uk/passengercars/services/manuals.html/glb-suv-2026-04-x248-mbux/expert-knowledge/display-messages-in-the-emergency-call-system), [Volvo driver alerts](https://www.volvocars.com/static/support-content/pdfs/ca_en-US_ex30_2026_UM_36d2bca9811ac1a1415ae9e43033618e.pdf#page=47) and [Volvo SOS](https://www.volvocars.com/static/support-content/pdfs/ca_en-US_s60_2024_UM_7d5a24f610af7f151d489fc37fe69e2a.pdf#page=51) distinguish a reminder from an unavailable system.
- [Volvo connected road alerts](https://www.volvocars.com/static/support-content/pdfs/ca_en-US_xc60_2023_UM_f2e90114993b54f9c0d527253799237b.pdf#page=264), [Volvo information symbol](https://www.volvocars.com/en-ca/support/car/v60/19w46/article/8d5ce21f8c14b3a6c0a8cc7221c68fd0/bc49add2c7e5837ec0a81f6f381398ff/ff0c194a8881d4c1c0a8015138d505a6/), [MINI sign recognition](https://www.miniusa.com/content/dam/mini/PDF/archiveownermanuals/2025/MY25_MINI_U25.pdf#page=215) and [BMW downhill control](https://faq.bmwusa.com/s/article/FAQ-EnableDisableSet-Hill-Descent-Control-OS7-newer-BMW-USA-9rRc7) cover road conditions, information and driver assistance.

## Vehicle listings and interval coverage

The planner loads vehicle data on demand. The marketing build collects public NRCan, FuelEconomy.gov and CONUEE listings, with a pinned November 2026 EPA data snapshot if the U.S. download is unavailable. These are market-specific vehicle records. They do not establish that a vehicle needs a service. Available years depend on the feed. The initial Mexican listing covers model years 2025 and 2026.

The Canadian Mazda schedule dataset takes priority for matching models. Other manufacturers use market.js, which distinguishes selected factory intervals, dashboard-based limits, general visit guidance and manual entry. Never extend a rule to a different engine or market without checking the source. Use miles for U.S. vehicles and kilometres for Canada and Mexico. User-entered intervals stay separate from published rules. The visitor’s vehicle and service records remain in the current tab.

## Brake repairs

Brake service covers all four wheels. Previous axle-specific links retain their original meanings. On each axle the advisor can choose new pads with either rotor machining or rotor replacement. These choices can accompany routine service. Ambiguous pasted repairs need advisor review. Brake inspection references include the [B.C. vehicle inspection manual](https://www.bclaws.gov.bc.ca/civix/document/id/mo/mo/m0214_2025#page=94).

## When to split a service

Give customers a separate guide when the part, repair, safety advice or decision changes. Keep one guide when only the corner, axle or quantity changes. Record those details on the estimate. For example, front and rear lower control arms share a guide. An upper arm has its own diagram. The axle boot, joint and complete CV axle each explain a different repair. Inner and outer tie rods share one diagram that identifies both ends.

The advisor checklist, pasted recommendations and public directory share the repair names in `componentRepairs`. Only complete repair names and explicit aliases select a repair on import. Use keywords to help customers search broader terms. Leave an unspecified control arm, axle or boot for review. Inspection findings determine these repairs. The planner links them under Beyond the calendar.

Preserve the order and code of each existing entry when adding repairs. Upper and lower arms use `zU` and `zL`. Ball joints, stabilizer links and tie rods use `zJ`, `zN` and `zY`. CV axles, boots, joints and wheel bearings use `zX`, `zF`, `zQ` and `zG`.

## A/C and cooling services

The public directory and advisor checklist use the same ten groups in `serviceSections`. Keep the encoded service order stable when reorganizing the directory. Coolant service and radiator replacement belong to Cooling system. Cabin filters, evaporator cleaning (`Q`, `#services-ac`) and refrigerant recharge (`I`, `#services-acr`) belong to A/C & cabin air.

Recharge depends on findings or a repair that opened the system. Never generate a mileage or age reminder for it. Only import an explicit recharge recommendation. Keep symptoms, inspections and leak tests for advisor review. See [EPA refrigerant recovery, charging and leaks](https://www.epa.gov/mvac/options-recharging-your-air-conditioner), [HELLA A/C checks](https://www.hella.com/techworld/en/technical/car-air-conditioning/car-air-conditioning/) and [Mazda windshield defogging](https://www.mazda.ca/en/digital-owners-manual/2021/mazda3/contents/06010403.html).

## Tire bulge and sidewall damage

The Tires & wheels group offers two independent guides in all four languages. They are inspection findings with no time or distance triggers.

- **Tire bulge** uses #services-bulge and yB. Show the stop-driving warning before the illustration and lead a shared guide with this item. A confirmed outward sidewall bulge requires replacement even if the tire holds air.
- **Tire sidewall damage** uses #services-sidewall and yS. Compare a scuff with a cut exposing cords. Explain when an inspection is needed and when replacement is necessary. Cross-link both pages in the public library.

Only an explicit finding selects either item on import. A mount and balance heading can precede the finding. Ignore position and tire specification in the shared link. Keep puncture repair, balancing and general replacement as distinct jobs. Do not infer any of those from a bulge.

- [Michelin Canada on tire bulges](https://www.michelin.ca/en/auto/learn/tire-damage/sidewall-problems/symptom-bulge-or-bubble)
- [Michelin Canada on indentations, impact and cracks](https://www.michelin.ca/en/auto/learn/tire-damage/sidewall-problems/symptom-indentation)
- [Continental on tire repair limits](https://www.continental-tires.com/tire-knowledge/tire-repair/)

## Power steering fluid

The Suspension & steering entry uses #services-psf and yP. The y prefix extends the existing link codes without renumbering any service. PSF, P/S fluid and power steering fluid exchange refer to the same guide. An inspection, low level, warning, leak or pump repair needs advisor review before selecting an exchange.

The powerLevel rule is a level inspection only. Link it to the explanation under What’s included. Hydraulic and electrohydraulic systems use fluid. Fully electric steering has no reservoir. Never infer a change interval from a level check or from the engine type.

### Canadian Mazda sources

Each vehicle’s first source in public/mazda.js links to its manual or Canadian schedule. These are the one-based PDF pages for the Schedule 2 fluid inspection, every 8,000 km or four months, whichever comes first. The owner checks also apply at oil changes, including the shorter oil cycle for the 2005 Mazdaspeed MX-5.

| Model | Years | Inspection pages in year order |
| --- | --- | --- |
| CX-7 | 2007–2012 | 303, 299, 343, 389, 400, 400 |
| CX-9 | 2007–2015 | 379, 5, 421, 467, 486, 486, 475, 483, 484 |
| MX-5 | 2005–2015 | 223, 275, 295, 289, 333, 335, 340, 344, 336, 339, 334 |
| Mazda3 | 2005–2013 | 235, 254, 281, 275, 293, 368, 380, 390, 473 |
| Mazda5 | 2006–2010, 2012–2015 | 252, 254, 269, 268, 274, 325, 338, 339, 340 |
| Mazda6 | 2005–2013 | 255, 273, 271, 5, 349, 403, 407, 406, 405 |
| Mazdaspeed3 | 2007–2013 | 281, 275, 293, 5, 380, 390, 473 |
| Mazdaspeed6 | 2006–2007 | 259, 261 |

The 2005–2010 B-Series owner checks call for at least two checks per year. The planner spaces them six months apart. See PDF pages 200, 210, 214, 219, 234 and [245](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/b-series/2010_b-series_manual_en_optimized.pdf#page=245) respectively.

For 2008–2011 Tribute models, the steering chapter specifies electric assist with no fluid reservoir. This overrides the generic checklist. See PDF pages [172](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/tribute/2008_tribute_manual_en_optimized.pdf#page=172), 192, 202 and [201](https://www.mazda.ca/globalassets/mazda-canada/en/pdf/manuals/vehicles/tribute/2011_tribute_manual_en_optimized.pdf#page=201) respectively. Preserve the hydraulic checks for 2005 and 2006.

## Engine radiator

Radiator replacement uses `zP` and `#services-rad`. Show it after inspection only. A radiator flush belongs to coolant service. Hoses, fans, caps and unconfirmed leaks need review. Keep this guide out of recurring intervals and electric drive coolant schedules.

- [HELLA radiator faults](https://www.hella.com/forvia-us/assets/documents/BI_Thermal_Management_Radiator_2026.pdf#page=2)
- [HELLA pressure checks and bleeding](https://www.hella.com/techworld/sg/technical/car-cooling-system/rinsing-and-ventilating-cooling-system/)
- [Mazda overheating precautions](https://www.mazdausa.com/siteassets/global-resources/vehicle-resources/owner-manuals/2025/m3s/2025-mazda3-hatchback-sedan-owners-manual.pdf#page=459)

## Control arm bushings

The upper and lower control arm guides show where the rubber can tear and why the estimate may include the whole arm. A bushing search can help the advisor find either guide. Only select the matching arm when the estimate specifies that repair. A bushing finding alone stays unmatched on import. The previous `zD` code and `#services-bu` links remain available as an explanation of bushings for existing recipients. Keep them out of new recommendations and the planner.

## Suspension and tire repairs

Use one Shock absorber replacement item for front, rear or combined work. The estimate identifies the position and quantity. Select valve stems, bead resealing and wheel alignment independently based on inspection findings. Generic tire repair keeps the original puncture guide. A leak at the rim, a leaking valve and a tread puncture have different repair paths. Wheel alignment includes toe adjustment where measurements justify it. None of these four additions assigns a mileage deadline.

The service codes are `zH` for shock absorber replacement, `zI` for valve stems and `zE` for bead resealing. Wheel alignment retains `zW`. Existing shared links keep their order and meaning.

## Engine Oil Flush

Search and pasted recommendations accept HOF, Hot Oil Flush and Engine Oil Flush as a single item. The existing `O` guide at `#services-of` compares suspended particles with deposits on oil passage walls. Its two views illustrate a possible outcome using a warm cleaner. Both retain some deposits. The drawing is schematic and does not predict cleaning effectiveness. The switch only changes the illustration. Regular oil and filter service retains its own `zO` code. No flush interval is assigned.

- [King Engine Bearings · Oil supply to main bearings](https://www.kingbearings.com/wp-content/uploads/2014/10/Oil-hole-of-new-design-for-high-performance-bearings.pdf#page=2)
- [Wynn’s · Example of a warm detergent flush](https://www.wynns.eu/products/TDS/W51265_TDS_EN.pdf) describes the product’s intended use. Check vehicle-specific guidance before considering it.
- [Mazda USA · Maintenance guidance for the listed models](https://static.nhtsa.gov/odi/tsbs/2026/MC-11032103-0001.pdf#page=2) discourages preventive flushing. Use the applicable market’s manual.

## Reading behind the service guides

The reason and risk sections describe possible findings. Vehicle-specific limits and repair eligibility come from the applicable service procedure and inspection. A selected guide by itself does not establish the condition of the vehicle.

- [B.C. Vehicle Inspection Manual · Disc brakes](https://www.bclaws.gov.bc.ca/civix/document/id/mo/mo/m0214_2025#page=94)
- [Vermont DMV · Surface rust and pitting](https://legislature.vermont.gov/Documents/2026/Workgroups/House%20Transportation/Department%20of%20Motor%20Vehicles/W~Nick%20Hendry~Vermont%20Periodic%20Inspection%20Manual%20%28VPIM%29%202025%20Inspection%20Station%20Rusted%20Rotor%20Amendment~4-10-2025.pdf#page=1)
- [Automotive Brake Systems · Rotor thickness](https://jameshalderman.com/wp-content/uploads/2020/09/brakes7_short_answer_ch_15.pdf#page=2)
- [Transport Canada · Riding on Air](https://tc.canada.ca/sites/default/files/migrated/tp2823e_2011.pdf#page=6)
- [Monroe · Distinguishing shock leakage from normal weepage](https://aftermarket.monroe.com/technical-resources/servicegrams/weepage-vs-leakage-shocks-struts.html)
- [Monroe · Paired shock replacement](https://www.monroe.com/technical-resources/shocks-101/should-shocks-and-struts-be-replaced-in-pairs.html)
- [KYB · Alignment and suspension design](https://www.kyb.com/resource/faqs/do-i-need-to-align-my-wheels-after-replacing-my-struts/)
- [Schrader · Pressure sensor and valve hardware](https://www.schradertpms.com/sites/default/files/2017-08/TPMS%20Best%20Practices_CA10004-02.pdf#page=1)
- [Michelin Canada · Bead, wheel and tire inspection](https://www.michelin.ca/en/auto/learn/tire-maintenance/visual-inspection)
- [GM · Example of a manufacturer-approved bead reseal on eligible wheels](https://static.nhtsa.gov/odi/tsbs/2025/MC-11017016-0001.pdf#page=2)
- [USTMA · Tire repair basics](https://www.ustires.org/tire-care-safety/tire-repair-basics)
- [NHTSA · Belts, batteries and lights](https://www.nhtsa.gov/summer-driving-tips)
- [Federal Trade Commission · Auto repair basics](https://consumer.ftc.gov/articles/0211-auto-repair-basics)
- [University of Minnesota · Battery maintenance](https://rvs.umn.edu/Uploads/EducationalMaterials/ea22a9c0-b25c-424f-999e-065bf38a54f9.pdf#page=2)
- [MIT · Cold cranking amps](https://efi.mit.edu/_static/spring24/schedule/power_lecture_01.pdf#page=54)
- [National Interagency Fire Center · Drive belt inspection](https://www.nifc.gov/sites/default/files/blm/training/Vehicle_Inspections_Job_Aid.pdf#page=11)
- [SAE · Accessory belt tensioners](https://saemobilus.sae.org/papers/influence-tensioner-friction-accessory-drive-dynamics-971962)
- [Materials · Gear oil contamination and wear](https://www.mdpi.com/1996-1944/14/22/7086)
- [SAE · Water in automotive lubricants](https://saemobilus.sae.org/papers/monitoring-water-automotive-lubricants-fourier-transform-infrared-spectroscopy-2004-01-3050)
- [SAE · Water in brake fluid](https://saemobilus.sae.org/papers/analysis-water-content-brake-fluid-part-i-method-comparison-karl-fisher-titration-versus-refractive-index-973023)
- [SAE · Engine coolant protection](https://saemobilus.sae.org/standards/j814_201307-coolants-internal-combustion-engines)
- [SAE · Spark plug wear and misfires](https://saemobilus.sae.org/papers/high-fidelity-numerical-modeling-spark-plug-erosion-2019-01-0215)
- [California Air Resources Board · Flashing check engine light](https://ww2.arb.ca.gov/resources/fact-sheets/board-diagnostic-ii-obd-ii-systems-fact-sheet/printable/print)
- [Journal of Aerosol Science · Cabin filter loading](https://doi.org/10.1016/j.jaerosci.2022.105972)
- [Cabin filters and mould · PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC10611836/)
- [A/C evaporator biofilms · PubMed](https://pubmed.ncbi.nlm.nih.gov/10441727/)
- [A/C odours · PubMed](https://pubmed.ncbi.nlm.nih.gov/23179618/)
- [Oak Ridge National Laboratory · Engine airflow](https://tedb.ornl.gov/fotw/568/)
- [Engine filters and abrasive wear · PubMed Central](https://pmc.ncbi.nlm.nih.gov/articles/PMC11242612/)
- [Energy · Airflow sensor contamination](https://doi.org/10.1016/j.energy.2026.141419)
- [International Journal of Engine Research · Throttle deposits](https://journals.sagepub.com/doi/10.1177/1468087414561273)
- [GDI intake valve deposits · Engine testing](https://doi.org/10.1007/978-3-642-33750-5_45)
- [Handbook of Air Pollution from Internal Combustion Engines · Valve deposits](https://www.sciencedirect.com/topics/engineering/intake-valve-deposit)
- [SAE · Short trips and engine oil](https://saemobilus.sae.org/papers/observations-a-transparent-oil-pan-cold-start-short-trip-service-912387)
- [University of Texas · Lubrication and sludge](https://library.ctr.utexas.edu/digitized/texasarchive/phase1/1355-1_techmrt.pdf#page=115)
- [SAE · Sludge and oil screen blockage](https://saemobilus.sae.org/papers/a-low-temperature-sludging-test-530019)
