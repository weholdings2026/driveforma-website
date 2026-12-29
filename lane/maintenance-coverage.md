# Lane service coverage

## 29 December 2026 · Ferrari and service interval preview

The planner audit covers **51,450 configurations** across three markets. Of those, **2,017 still need an owner’s manual or VIN-specific schedule** and **6,467 give dashboard guidance without a numeric interval**. General guidance can cover an inspection, an owner check or a dealer recommendation. These counts cannot establish complete factory coverage.

The comparison uses the previous [public vehicle snapshot](https://github.com/weholdings2026/driveforma-website/actions/runs/52500874879) and the rules at [c0939f3](https://github.com/weholdings2026/driveforma-website/commit/c0939f36ae48e3e9084bbc24ef305b7beb821f21). The latest [catalogue and browser checks](https://github.com/weholdings2026/driveforma-website/actions/runs/52562856904) include downloadable CSV files with sources and the remaining manual-only entries. The archived files expire after 30 days. The automated comparison reruns both sets of rules on the expanded catalogue and therefore includes newly listed cars in its change totals.

- The update added 108 Ferrari configurations. It retained every previous vehicle and changed 585 existing profiles.
- Of the previous 2,465 manual-only entries, 247 gained numeric timing and 201 gained instructions for checking a vehicle’s service indicator. No previously timed entry lost its timing.
- Overall, 385 more entries have at least one numeric rule. This includes general recommendations and owner checks. Selecting the precise gearbox also restores details that were hidden for 10 entries in the previous interface.

## Ferrari

All **365 Ferrari entries** have at least one timing reference. There are 184 Canadian, 172 US and nine Mexican entries. The catalogue includes Ferrari for 2005–2027 in Canada and the US and for both Mexican model years, 2025 and 2026. Additional models may exist beyond the published records.

- [Ferrari North America](https://static.nhtsa.gov/odi/tsbs/2016/MC-10195125-9999.pdf) describes the seven-year program. Its visit interval does not establish every maintenance item or any entitlement after year seven.
- [The predictive maintenance bulletin](https://static.nhtsa.gov/odi/tsbs/2020/MC-10171114-0001.pdf) and [usage-based oil limits](https://static.nhtsa.gov/odi/tsbs/2020/MC-10172053-0001.pdf) distinguish inspections from oil and filter changes. Confirm participation where the car was eligible for optional enrollment. Monza and Daytona have separate publications.
- Older cars use relevant handbook references. Combined catalogue labels and older handbook editions require version confirmation. The LaFerrari annual check refers to LaFerrari Power enrollment.
- The US 2011 599 SA Aperta and 2016 F60 America have **dealer guidance only**. An annual check is shown as a general reference. The factory service books for these editions remain unverified.

## Reading the counts

Each configuration belongs to one column. No column certifies that every service in a vehicle handbook has been captured.

- **Multiple** means at least two distinct tasks from a specific schedule. Inspections and replacements can both count. Severe-use variants of the same task do not count twice.
- **Single** means a single service task, such as an oil change or tire rotation.
- **Visit** gives a service visit or break-in point without individual service tasks.
- **Monitor with limits** means the dashboard takes priority and Lane has numerical guidance for one or more items.
- **Monitor only** directs the owner to the vehicle’s service display. There is no fixed numerical interval in Lane.
- **General** includes market-wide advice and routine owner inspections. It may contain no oil change or workshop interval for the selected model.
- **Manual only** requires the owner’s manual or a VIN-specific dealer schedule. Owner resource links are not counted as intervals.

## Results by market and make

|Market and make|Total|Multiple|Single|Visit|Monitor with limits|Monitor only|General|Manual only|
|:--|--:|--:|--:|--:|--:|--:|--:|--:|
|**All markets**|51,450|17,988|4,508|649|7,150|6,467|12,671|2,017|
|**CA**|23,396|7,308|2,281|269|2,950|3,467|6,428|693|
|**MX**|1,207|182|61|116|40|18|477|313|
|**US**|26,847|10,498|2,166|264|4,160|2,982|5,766|1,011|
|CA Acura|234|16|0|0|216|2|0|0|
|CA Alfa Romeo|69|2|0|0|61|0|0|6|
|CA Aston Martin|131|46|9|39|0|0|0|37|
|CA Audi|951|659|29|0|0|0|263|0|
|CA BMW|1694|0|0|0|57|1637|0|0|
|CA Bentley|156|37|0|40|0|63|0|16|
|CA Bugatti|17|0|0|9|0|0|6|2|
|CA Buick|234|15|0|0|0|0|219|0|
|CA Cadillac|532|69|0|0|14|0|447|2|
|CA Chevrolet|1774|179|4|0|276|0|1313|2|
|CA Chrysler|293|83|150|0|54|0|0|6|
|CA Dodge|680|156|447|0|76|0|0|1|
|CA FIAT|90|5|76|0|8|0|0|1|
|CA Ferrari|184|2|56|4|3|0|119|0|
|CA Fisker|8|0|0|0|0|0|0|8|
|CA Ford|1530|252|217|0|1005|0|52|4|
|CA GMC|1048|153|0|0|116|0|779|0|
|CA Genesis|106|1|0|0|0|0|78|27|
|CA Honda|592|27|0|0|562|3|0|0|
|CA Hummer|19|0|0|0|19|0|0|0|
|CA Hyundai|674|81|115|19|0|3|456|0|
|CA Ineos|16|0|0|16|0|0|0|0|
|CA Infiniti|267|182|82|0|0|0|0|3|
|CA Jaecoo|1|0|0|0|0|0|0|1|
|CA Jaguar|344|73|46|22|0|149|0|54|
|CA Jeep|587|231|294|0|61|0|0|1|
|CA Karma|7|0|0|0|0|0|0|7|
|CA Kia|698|359|277|0|0|0|62|0|
|CA Lamborghini|131|14|1|0|0|0|71|45|
|CA Land Rover|305|50|4|1|0|177|73|0|
|CA Lexus|558|8|0|0|0|0|550|0|
|CA Lincoln|220|21|44|0|152|0|0|3|
|CA Lotus|8|0|0|0|0|0|0|8|
|CA Lucid|33|0|0|0|0|0|33|0|
|CA MINI|491|0|0|0|6|485|0|0|
|CA Maserati|160|2|0|32|0|84|0|42|
|CA Mazda|633|599|27|0|0|0|7|0|
|CA Mercedes-Benz|1428|143|27|31|3|362|812|50|
|CA Mitsubishi|320|185|1|0|0|12|122|0|
|CA Nissan|796|579|189|3|0|0|0|25|
|CA Polestar|45|0|0|0|0|0|44|1|
|CA Pontiac|154|30|8|0|109|0|0|7|
|CA Porsche|1269|879|47|10|0|288|0|45|
|CA Ram|169|107|60|0|0|0|0|2|
|CA Rivian|186|184|0|0|0|0|2|0|
|CA Rolls-Royce|153|0|0|0|3|37|0|113|
|CA Saab|115|0|16|0|63|36|0|0|
|CA Saturn|82|0|0|0|82|0|0|0|
|CA Scion|44|22|0|0|0|0|0|22|
|CA Smart Eq|2|0|0|0|0|0|0|2|
|CA Srt|4|0|0|0|0|0|0|4|
|CA Subaru|505|158|7|0|0|0|300|40|
|CA Suzuki|127|78|0|0|4|0|0|45|
|CA Tesla|200|200|0|0|0|0|0|0|
|CA Toyota|1111|528|0|0|0|15|568|0|
|CA Vinfast|21|0|0|0|0|0|0|21|
|CA Volkswagen|645|584|21|11|0|0|26|3|
|CA Volvo|513|309|27|32|0|89|26|30|
|CA smart|32|0|0|0|0|25|0|7|
|MX Acura|22|0|0|0|0|0|9|13|
|MX Alfa Romeo|5|0|0|0|0|0|0|5|
|MX Audi|81|0|0|0|0|0|81|0|
|MX Auteco|4|0|0|0|0|0|0|4|
|MX Avatr|6|0|0|0|0|0|0|6|
|MX Baic|26|0|4|1|0|2|0|19|
|MX Bentley|9|0|0|0|0|0|0|9|
|MX Buick|15|2|0|0|0|0|0|13|
|MX Build Your Dreams|32|0|8|20|0|0|0|4|
|MX Cadillac|25|13|0|0|0|0|0|12|
|MX Changan|56|33|12|0|0|0|0|11|
|MX Chevrolet|150|99|9|0|5|0|0|37|
|MX Deepal|10|0|8|0|0|0|0|2|
|MX Dodge|12|0|0|5|7|0|0|0|
|MX FIAT|13|0|0|10|0|0|0|3|
|MX Ferrari|9|0|0|0|0|0|9|0|
|MX Ford|76|0|0|0|0|0|74|2|
|MX GMC|35|16|0|0|0|0|9|10|
|MX Gac|1|0|0|0|0|0|0|1|
|MX Geely|13|0|0|13|0|0|0|0|
|MX Honda|40|0|19|0|0|0|12|9|
|MX Honqi|12|0|0|0|0|0|0|12|
|MX Hyundai|26|0|1|1|0|0|24|0|
|MX Infiniti|10|0|0|0|0|0|7|3|
|MX Jaguar|19|0|0|0|0|0|0|19|
|MX Jeep|23|0|0|0|21|0|0|2|
|MX Jetour|16|0|0|7|0|0|8|1|
|MX Jmc|5|0|0|0|0|0|0|5|
|MX Land Rover|45|0|0|0|0|16|28|1|
|MX Lexus|14|0|0|0|0|0|0|14|
|MX Lincoln|15|0|0|0|0|0|15|0|
|MX MG|6|0|0|6|0|0|0|0|
|MX Mazda|8|7|0|0|0|0|1|0|
|MX Mitsubishi|37|0|0|0|0|0|35|2|
|MX Nissan|45|0|0|0|0|0|45|0|
|MX Peugeot|6|0|0|0|0|0|6|0|
|MX Porsche|75|0|0|0|0|0|31|44|
|MX Ram|15|0|0|4|7|0|0|4|
|MX Renault|16|0|0|0|0|0|16|0|
|MX Seat|30|12|0|18|0|0|0|0|
|MX Soueast|13|0|0|8|0|0|0|5|
|MX Suzuki|29|0|0|0|0|0|29|0|
|MX Toyota|32|0|0|0|0|0|0|32|
|MX Vizeon|5|0|0|0|0|0|0|5|
|MX Volkswagen Comerciales|10|0|0|7|0|0|0|3|
|MX Volkswagen|38|0|0|0|0|0|38|0|
|MX Volvo|12|0|0|12|0|0|0|0|
|MX Xpeng|4|0|0|4|0|0|0|0|
|MX Yudo|1|0|0|0|0|0|0|1|
|US Acura|276|15|0|0|245|13|0|3|
|US Alfa Romeo|61|2|0|0|58|0|0|1|
|US Aston Martin|149|51|11|40|0|0|0|47|
|US Audi|1008|982|12|14|0|0|0|0|
|US Azure Dynamics|1|0|0|0|0|0|0|1|
|US BMW|2136|0|0|0|744|1391|0|1|
|US BYD|7|0|0|0|0|0|0|7|
|US Bentley|162|38|0|46|0|62|0|16|
|US Bmw Alpina|2|0|0|0|0|0|0|2|
|US Bugatti Rimac|4|0|0|0|0|0|0|4|
|US Bugatti|22|0|0|14|0|0|6|2|
|US Buick|255|17|0|0|10|0|226|2|
|US Cadillac|640|69|0|0|12|0|557|2|
|US Chevrolet|1801|164|0|0|294|0|1323|20|
|US Chrysler|288|114|112|0|55|0|0|7|
|US Coda Automotive|2|0|0|0|0|0|0|2|
|US Dodge|685|231|392|0|56|0|0|6|
|US FIAT|84|40|35|0|9|0|0|0|
|US Ferrari|172|0|47|3|4|0|118|0|
|US Fisker|4|0|0|0|0|0|0|4|
|US Ford|1707|535|27|0|1124|0|0|21|
|US GMC|1067|126|0|0|136|0|793|12|
|US Genesis|167|152|8|0|0|0|0|7|
|US Honda|711|42|0|0|599|68|0|2|
|US Hummer|19|0|0|0|19|0|0|0|
|US Hyundai|883|372|440|33|0|0|0|38|
|US Ineos Automotive|8|0|0|6|0|0|0|2|
|US Infiniti|395|277|118|0|0|0|0|0|
|US Isuzu|31|0|0|0|6|0|0|25|
|US Jaguar|404|109|57|35|0|181|0|22|
|US Jeep|683|345|279|0|59|0|0|0|
|US Kandi|1|0|0|0|0|0|0|1|
|US Karma|5|0|0|0|0|0|0|5|
|US Kia|803|648|84|0|0|0|0|71|
|US Koenigsegg|3|0|0|0|0|0|0|3|
|US Lamborghini|140|12|0|0|0|0|72|56|
|US Land Rover|359|63|4|1|0|242|49|0|
|US Lexus|670|148|0|0|0|0|522|0|
|US Lincoln|325|64|8|0|250|0|0|3|
|US Lordstown|1|0|0|0|0|0|0|1|
|US Lotus|44|12|0|0|0|0|0|32|
|US Lucid|72|0|0|0|0|0|72|0|
|US MINI|555|0|0|0|124|431|0|0|
|US Mahindra|1|0|0|0|0|0|0|1|
|US Maserati|199|2|0|32|0|87|0|78|
|US Maybach|29|0|0|0|0|0|0|29|
|US Mazda|535|482|20|8|4|0|0|21|
|US Mclaren Automotive|48|12|0|0|0|12|0|24|
|US Mercedes-Benz|1537|130|20|2|9|205|1112|59|
|US Mercury|117|95|8|0|12|0|0|2|
|US Mitsubishi|416|363|5|8|2|4|0|34|
|US Mobility Ventures Llc|4|0|0|0|0|0|0|4|
|US Nissan|957|785|140|0|0|0|0|32|
|US Pagani|6|0|0|0|0|0|0|6|
|US Polestar|36|0|0|0|0|0|34|2|
|US Pontiac|154|22|2|0|117|0|0|13|
|US Porsche|1430|907|59|0|0|146|285|33|
|US Ram|172|115|55|0|0|0|0|2|
|US Rivian|187|185|0|0|0|0|2|0|
|US Rolls-Royce|155|0|0|0|46|39|0|70|
|US Roush Performance|62|0|6|0|0|0|56|0|
|US Ruf Automobile|4|0|0|0|0|0|0|4|
|US Saab|149|23|12|0|59|36|0|19|
|US Saleen Performance|4|0|0|0|0|0|0|4|
|US Saturn|102|0|0|0|99|0|0|3|
|US Scion|80|78|0|0|0|0|0|2|
|US Shelby|1|0|0|0|0|0|0|1|
|US Spyker|13|0|0|0|0|0|0|13|
|US Srt|2|0|0|0|0|0|0|2|
|US Sti|1|0|0|0|0|0|0|1|
|US Subaru|540|494|15|0|0|0|0|31|
|US Suzuki|191|132|0|22|4|0|0|33|
|US Tecstar, Lp|6|0|0|0|0|0|0|6|
|US Tesla|197|197|0|0|0|0|0|0|
|US Toyota|1376|769|128|0|4|0|473|2|
|US Vinfast|13|0|0|0|0|0|0|13|
|US Volkswagen|732|707|24|0|0|0|0|1|
|US Volvo|536|372|38|0|0|35|66|25|
|US Vpg|5|0|0|0|0|0|0|5|
|US smart|38|0|0|0|0|30|0|8|

## Verification and follow-up

Use the original sales market. Measurements in US profiles are miles. Canadian and Mexican profiles use kilometres. A two-number rule gives distance and months. A four-number rule gives the initial distance and months followed by the repeat distance and months. A zero means that axis has no stated threshold. Absolute milestones remain tied to the original schedule. Counts of full maintenance visits are kept separate from extra oil changes.

The regional rules link the underlying manuals and guidance. Some factory documents are available through third-party archives. Inspection dates do not authorize parts replacement. For vehicles without an exact match, consult the original maintenance booklet or the manufacturer’s VIN lookup. Dashboard reminders and earlier severe-use limits can take priority.

The key unresolved groups are manual-only configurations, single-service profiles, and vehicles with general guidance only. Prioritize common model years and powertrains. For dashboard-driven vehicles, add documented time limits and service codes only where the relevant market and model year support them. For trim-only records, verify the model before assigning a model-specific schedule.

## Repeating the audit

From the lane directory, use the public vehicles.js supplied by the marketing build. These checks use no driver records or customer messages.

~~~sh
node check.cjs
node check-vehicles.cjs /path/to/vehicles.js
node audit.cjs /path/to/vehicles.js coverage.csv
~~~

The optional browser check uses Playwright 1.56.1 with Chromium and WebKit. Serve the isolated static build on 127.0.0.1 port 8040 with its public Lane, brand and font assets. Create the output directory and run node check-public-planner.cjs. Its checks cover the service journey, the 2025 and 2026 Forester difference, the 2027 CX-70 plug-in, four locales, enlarged checklist text, eight screen sizes, sources, reset and unit changes. They do not establish physical-device testing or an independent review of every factory source.
