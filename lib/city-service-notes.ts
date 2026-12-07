/**
 * Per-city, per-service local context.
 *
 * Purpose: the /services/[slug]/[city] pages previously rendered the same
 * service copy for all 12 cities, differing only by the city name and a
 * neighbourhood list. That is a near-duplicate pattern and it is why those
 * pages sat in "Discovered — currently not indexed" in Search Console.
 *
 * Each entry below is written about that specific city AND that specific
 * service. Keep it that way. If you add a service, add notes for the cities
 * that matter rather than copying an existing paragraph.
 *
 * Combos with no entry fall back to the city's commonIssues + localNotes,
 * which the template now also renders.
 */

export type CityServiceNotes = Record<string, Record<string, string>>;

export const CITY_SERVICE_NOTES: CityServiceNotes = {
  "st-catharines": {
    "leak-detection":
      "St. Catharines has a lot of pre-1970 housing with galvanized supply lines, and those fail from the inside at threaded joints — which means the leak is almost never where the damp patch is. Through the older core around Downtown, Facer and Western Hill we locate acoustically before anything gets opened, because plaster and original trim in these homes is worth protecting. If your water bill jumped with no change in habits, that is worth a locate rather than a guess.",
    "sewer-camera-inspection":
      "If you are buying an older home in St. Catharines, scope the sewer before you close. The clay laterals under Merritton, Facer and Grantham have been fighting boulevard maples for decades, and a general home inspection does not look at them. You get the footage either way — whether it shows a line worth negotiating over or one that is perfectly sound.",
    "emergency-plumber":
      "Most of our after-hours calls in St. Catharines come from two places: the older core around Downtown, Facer and Western Hill, where aging cast-iron stacks and clay laterals give way under heavy flow, and the lakeside streets in Port Dalhousie where storm surge pushes the water table up fast. If you are on a street that has flooded before, know where your main shut-off is before you need it — in century homes here it is often behind a basement panel rather than beside the meter.",
    "sump-pumps":
      "St. Catharines sits on heavy clay that drains slowly, and the land falls toward 12 Mile Creek and the lake. That combination means the pit fills faster than most homeowners expect during a spring melt. We size pumps here for sustained running rather than occasional cycling, and on the lower streets through Western Hill and Port Dalhousie we treat a battery backup as part of the install, not an upsell — the storms that fill your pit are the same ones that take the power out.",
    "water-heaters":
      "St. Catharines has some of the harder municipal water in the region, and it shows up as scale on elements and sediment in the bottom of the tank. We routinely pull tanks here at eight or nine years that should have lasted twelve. If you are replacing one, it is worth asking about tank material and whether softening makes sense for your home — replacing the same tank every eight years is the expensive option, even though it looks cheaper on the day.",
    "drain-cleaning":
      "The clay sewer laterals under the mature streets through Merritton, Facer and Grantham are our most common drain call in St. Catharines. Those lines were laid in short sections with loose collars, and the boulevard maples found the gaps decades ago. We camera the line before we cut, because a recurring backup on these streets usually means the pipe has a problem a cable will not fix — and you deserve to see that on screen rather than take our word for it.",
    "heating-systems":
      "The housing mix in St. Catharines means we work on two very different heating worlds: cast-iron radiator systems in the century homes around Glenridge and downtown, and high-efficiency forced air in the newer subdivisions out toward the QEW. Lake-effect cold here arrives fast rather than gradually, which is hard on ignition components. A fall tune-up catches the parts that fail on the first properly cold night.",
    "backwater-valve":
      "St. Catharines has extensive older sewer infrastructure that was not built for the rainfall volumes the region now gets, and the lower-lying streets near the creek and the lakeshore carry real sewer-backup risk. A mainline backwater valve is the only thing that stops municipal sewage at your property line. Check with the City before you book anything — the rebate programs here generally require approval before work starts, and hiring a plumber first can disqualify you.",
  },

  "niagara-falls": {
    "leak-detection":
      "Leak work in Niagara Falls splits between older residential through Stamford and Drummondville, where aging supply lines fail behind plaster, and the commercial corridor where a leak in a multi-tenant building often surfaces nowhere near its source. For hotels and restaurants along Lundy's Lane we investigate across units rather than assuming the reporting tenant is the one with the problem.",
    "sewer-camera-inspection":
      "Commercial lines in the tourist district are worth scoping on a schedule rather than in an emergency — grease builds predictably and a camera tells you how close the line is to a problem before a Friday service. On the residential side, the older Stamford and Drummondville laterals have the same clay-and-roots profile as the rest of Niagara's pre-1970 stock.",
    "emergency-plumber":
      "Niagara Falls splits into two kinds of emergency call for us. Residential, mostly in Stamford, Drummondville and Mount Carmel, where older cast-iron drainage and original supply lines fail without warning. And commercial along Lundy's Lane and the Clifton Hill corridor, where a blocked kitchen drain on a Friday night is a revenue problem, not an inconvenience. We run after-hours rotations with the hospitality trade in mind.",
    "sump-pumps":
      "Chippawa is the part of Niagara Falls where we do the most sump work — the river is close, the lots are low, and the water table responds quickly to rain. Elsewhere in the city it is more variable, so we would rather look at your basement and your grading than quote a pump sight-unseen. A pump that is right for a Chippawa basement is oversized for a Mount Carmel one, and the wrong size costs you either way.",
    "water-heaters":
      "Hard water is the main thing that kills water heaters in Niagara Falls, and the hospitality properties we service go through them faster still because the demand never really drops. For a home, that means an annual flush is worth the trouble. For a motel or a restaurant along Lundy's Lane, it means sizing for peak simultaneous demand rather than occupancy on paper — undersized commercial hot water is the complaint we get called to fix most.",
    "drain-cleaning":
      "Commercial drain work is a bigger share of what we do in Niagara Falls than anywhere else in the region. Grease is the recurring culprit through the tourist district, and the fix is a proper jetting schedule rather than a cable every time the sink slows. On the residential side, the older Stamford and Drummondville streets have the same aging clay laterals and root intrusion we see across Niagara's pre-1970 housing.",
    "heating-systems":
      "A no-heat call in Niagara Falls can be a 1960s Stamford bungalow with a baseboard system or a commercial rooftop unit over a Clifton Hill storefront, and the two need different parts on the truck. We carry common residential ignition and blower components for same-visit repairs, and for commercial clients we would rather set up a maintenance schedule than meet you during a cold snap.",
    "backwater-valve":
      "The older sections of Niagara Falls — Stamford, Drummondville, parts of Chippawa — are where we see sewer backup risk concentrated, and Chippawa's low elevation compounds it. The City of Niagara Falls runs the Weeping Tile Removal Assistance Program, which covers eligible backwater valve installation and weeping tile disconnection with a sump pump, subject to its own eligibility rules and approval before work begins. We can walk you through what the City requires.",
  },

  welland: {
    "leak-detection":
      "Welland's older Crowland and downtown homes still have galvanized and in some cases lead supply lines in service, and both fail without warning behind finished walls. Being based here at 187 King St means we can usually get a locate booked quickly. For the newer Cooks Mills and Dain City builds the more common find is a slab or radiant-loop leak, which is exactly what thermal imaging is good at.",
    "sewer-camera-inspection":
      "The clay laterals under Crowland and downtown Welland are the most-scoped lines in our book. If your basement floor drain backs up the same way every spring, cabling it again is money spent on a symptom — the footage will show you whether you have roots at a joint, a belly holding water, or a section that has given up. You should see that before deciding what to spend.",
    "emergency-plumber":
      "Welland is home base — our shop is at 187 King St, which means Welland gets the fastest emergency dispatch in our network, usually well inside an hour. Most of our overnight calls here come out of Crowland and the older downtown streets, where galvanized and in some cases lead supply lines are still in service, and from the canal-side lots where sump failure during a storm turns into a flooded basement quickly.",
    "sump-pumps":
      "Welland is the city where we talk about sump pumps most, and the reason is the canal. The low-lying lots through Dain City and the canal corridor have a water table that responds within hours of heavy rain, and weeping tile systems here move real volume. A battery backup is close to mandatory on these streets — the summer downpours that overwhelm a pit are reliably the same storms that drop the power.",
    "water-heaters":
      "A lot of Welland's housing stock went up in the 1990s and early 2000s, which means a wave of original water heaters is now well past expected life. Combine that with aggressive municipal hard water and we are replacing tanks here that failed early. If your tank is rumbling or you are getting rusty water on the first draw of the morning, call before it lets go — a planned swap is a fraction of the cost of a flooded utility room.",
    "drain-cleaning":
      "The mature streets through Crowland and downtown Welland have the clay sewer laterals and the old boulevard trees that go with them, and root intrusion is our most frequent drain call in the city. We camera first. If your basement floor drain backs up every spring in the same way, the pipe has a defect that cabling will keep reopening rather than fixing, and you should see the footage before deciding what to do about it.",
    "heating-systems":
      "Welland's uninsulated additions and crawlspaces are hard on heating systems and on the plumbing that runs through them — we see both in the same visit regularly. The older brick homes through Crowland often have heating that has been added to piecemeal over decades, and zoning that was never balanced. Being ten minutes away means we can usually get to a no-heat call here the same evening.",
    "backwater-valve":
      "If you own a canal-side or low-lying property in Welland, sewer backup is a live risk and not a theoretical one. A mainline backwater valve stops municipal sewage at your property boundary, and pairs naturally with the sump pump work most of these homes already need. Welland runs its own flood-protection rebate program with its own rules and amounts — ask us and we will help you find the current details before you commit to anything.",
  },

  thorold: {
    "leak-detection":
      "Thorold's student rental housing around Brock is where we do the most leak investigation, usually because a landlord has a water bill that stopped making sense. Six people in a house built for four finds every weak joint. We locate rather than open walls speculatively, which matters more in a rental where downtime costs rent.",
    "sewer-camera-inspection":
      "For Thorold landlords a camera scope between tenants is the cheapest diagnostic you can buy — it tells you whether you are facing a recurring annoyance or a pipe replacement, and you get to plan for it rather than discover it mid-tenancy. The older cast-iron stacks downtown and near the locks are what we most often find at the end of the camera.",
    "emergency-plumber":
      "A large share of our Thorold emergency calls come from student rental properties around Brock, and the pattern is predictable: drains that have been slow for weeks finally back up, usually on a weekend. We work with Thorold landlords and property managers on fast-turnaround calls, and we would rather camera a problem line between tenants than meet you at 2am during term.",
    "sump-pumps":
      "The low-lying properties on Thorold's south side are where sump pumps matter most here, along with the rural lots out toward Port Robinson and Allanburg where grading does more of the work. The locks area has its own quirks. We would rather look at where your water is actually coming from than sell you a bigger pump — sometimes the real fix is a discharge line that was pitched wrong on install.",
    "water-heaters":
      "Two distinct water heater jobs in Thorold: swap-outs in the rental stock around Brock, where the priority is reliability and a fast turnaround between leases, and tankless installs in the newer subdivisions on the south side where the gas and venting already support it. We will tell you honestly which one your property is — a rental does not usually pencil out for tankless.",
    "drain-cleaning":
      "Drain backups in Thorold's student rental housing are our most common call in the city, and most of them are not really clogs — they are undersized or aging lines that cannot handle six people living in a house built for four. The older cast-iron stacks downtown and near the locks are the other recurring issue. A camera inspection tells a landlord whether they are facing a recurring annoyance or a pipe replacement.",
    "heating-systems":
      "Furnace tune-ups before each heating season are the service we push hardest in Thorold, particularly for landlords — a no-heat call in a rental in January is a tenant problem, a cost problem and sometimes a legal one all at once. For the newer subdivisions on the south side we also do a fair amount of high-efficiency replacement and smart thermostat work.",
    "backwater-valve":
      "Thorold's older downtown and locks-area housing is on sewer infrastructure of a similar vintage to the rest of Niagara's pre-1970 stock, and the south side's low-lying lots add groundwater pressure on top. For landlords in particular a backwater valve is worth pricing against the cost of a single sewage cleanup in an occupied rental. Thorold has its own rebate program — check the current terms with the City before booking.",
  },

  lincoln: {
    "emergency-plumber":
      "Emergency work in Lincoln means covering a lot of ground, from the lakeshore through Beamsville and Vineland up to the escarpment, and a fair number of the properties are on wells rather than municipal water. A no-water call here is as likely to be a failed well pump or pressure tank as a burst line, so we come equipped for both rather than making a second trip for parts.",
    "sump-pumps":
      "Lincoln's older farmhouses and vineyard properties often have drainage that predates any notion of a modern sump system, and a basement that has been damp for decades gets treated as normal. It is not. On rural lots the fix is sometimes a pump and sometimes grading and weeping tile, and we would rather tell you which than install hardware that treats a symptom.",
    "water-heaters":
      "Hard water with iron is the Lincoln signature, and it is brutal on water heaters — scale on the element plus staining in the tank. Winery and agritourism operations here also need far more hot water capacity than a comparable home, and we size for that properly. For rural properties on wells, filtration ahead of the tank usually does more for tank life than anything else you can spend money on.",
    "drain-cleaning":
      "Rural Lincoln properties frequently run on septic rather than municipal sewer, which changes the diagnosis entirely — a slow drain can mean a line problem or a full tank, and the two have very different fixes. In Beamsville and the serviced areas we see the same root intrusion in older laterals as the rest of the region. We work out which before recommending anything.",
    "heating-systems":
      "Lincoln has a lot of heritage housing with cast-iron radiator systems, and those boilers reward proper servicing and punish neglect. Out on the rural lots propane heating is common, which is its own skill set. The older farmhouses also tend to have exterior plumbing runs that freeze, so a heating call here often turns into a conversation about insulation as well.",
  },

  grimsby: {
    "emergency-plumber":
      "Grimsby has grown fast, which means our emergency calls split between newer subdivisions out toward Casablanca and Winona Park, where failures tend to be components rather than pipes, and the established centre of town where the housing is older and the problems are structural. The beach-area properties along the lake bring storm-related calls that cluster rather than arrive one at a time.",
    "sump-pumps":
      "The lakeshore and beach-area properties in Grimsby are where storm drainage and sump capacity matter most, and the escarpment means water moves downhill toward them quickly. In the newer subdivisions the systems are usually adequate but untested — most homeowners have never actually confirmed their pump runs. That is a five-minute check and worth doing before spring rather than during it.",
    "water-heaters":
      "Grimsby's newer builds are good candidates for tankless and high-efficiency water heaters because the gas supply and venting usually already support the conversion without a major retrofit. That is not true everywhere in Niagara, so it is worth knowing. In the older centre-of-town homes we are more often doing straight tank replacement, and hard water is still the thing shortening their life.",
    "drain-cleaning":
      "Drain work in Grimsby depends heavily on which part of town you are in. The established centre has the older laterals and the mature trees that come with them. The newer subdivisions toward Casablanca are usually dealing with grease, wipes or a fixture-level problem rather than a pipe defect. A camera scope sorts the two in twenty minutes instead of guessing.",
    "heating-systems":
      "In Grimsby we do a lot of high-efficiency replacement and smart-zoning work in the newer subdivisions, where the infrastructure supports it cleanly, alongside furnace and boiler service for the older stock through the centre of town. If you are in a newer build and still running the builder-grade system, there is usually efficiency on the table worth looking at.",
  },

  pelham: {
    "emergency-plumber":
      "Pelham covers Fonthill, Fenwick, Ridgeville and a lot of rural ground in between, and many properties are on wells and septic. That changes what an emergency looks like: no water is often a pump or pressure tank, and a sewage backup can be a septic issue rather than a line blockage. The larger lots also mean we plan travel and bring the camera on the first visit rather than scheduling a second.",
    "sump-pumps":
      "Pelham's rural and large-lot properties vary enormously in drainage, from the Fonthill plateau to the low ground out toward Fenwick, so there is no standard answer here. Where we do install, grading and discharge routing matter as much as the pump itself on a big lot — a discharge line that dumps thirty feet from the foundation on clay soil is just recycling the same water.",
    "water-heaters":
      "Well water in rural Pelham is frequently hard and sometimes iron-rich, and both go to work on a water heater immediately. Filtration ahead of the tank does more for its lifespan than almost anything else. In the custom builds around Fonthill we also do higher-end and tankless installs where the demand and the infrastructure justify it.",
    "drain-cleaning":
      "The mature trees along the established Fonthill streets are the reason drain cleaning is one of our more common Pelham calls — the clay laterals under those streets have been fighting roots for decades. We bring the camera on the first visit here as a matter of course, because on these lines a cable without a diagnosis means you will be calling again next spring.",
    "heating-systems":
      "Fonthill sits higher and more exposed than much of Niagara, and no-heat calls here are a priority for us in deep winter. We also see a fair amount of boiler and radiant in-floor work in the custom builds, and propane systems on the rural lots. A fall tune-up is the cheapest heating money you will spend in Pelham.",
  },

  "fort-erie": {
    "leak-detection":
      "Seasonal Fort Erie properties are where hidden leaks do the most damage, because nobody is there to notice. A line that lets go in a Crystal Beach cottage in February is found in May. For year-round homes through Ridgeway and Bridgeburg, aging supply lines behind finished walls are the usual story, and acoustic locating saves opening several of them.",
    "sewer-camera-inspection":
      "Bridgeburg's older drainage is often at the point where repeated cleaning stops being the honest answer, and footage is how you tell. For Crystal Beach and the seasonal stock, a scope at spring re-opening after months of standing dry is worth doing before the place fills up for the season.",
    "emergency-plumber":
      "Fort Erie's seasonal housing drives a distinct emergency pattern: Crystal Beach cottages that sat unheated through a cold snap, found burst when the owner arrives. If you own a seasonal property here, a proper winterization in the fall prevents nearly all of it. For year-round homes in Ridgeway and Bridgeburg the calls look like the rest of the region, and we run 24/7 for both.",
    "sump-pumps":
      "Lakeside and low-lying properties through Fort Erie need real sump capacity, and the seasonal homes have a specific vulnerability — a pump that fails in April does not get noticed until there is standing water. A high-water alarm with a remote sensor is worth more on a property you are not living in than almost any pump upgrade.",
    "water-heaters":
      "For seasonal Fort Erie properties the water heater question is really a winterization question — a tank left full and unheated through a Niagara winter is a liability. We drain and winterize as part of closing a cottage, and recommission in spring. For year-round homes through Ridgeway and Stevensville it is standard replacement work, with hard water the usual reason for an early failure.",
    "drain-cleaning":
      "Bridgeburg's older housing has the aging cast-iron drainage we see across Niagara's pre-war stock, and replacement rather than repeated cleaning is often the honest answer there. Seasonal properties around Crystal Beach come with their own issue: lines that have sat dry for months behave differently, and a spring re-opening is a good moment to camera the lateral before a problem finds you.",
    "heating-systems":
      "Furnace repair is one of our highest-demand Fort Erie services through the winter, and the seasonal housing stock makes it urgent — an unheated building is a burst-pipe risk, not just a comfort problem. We carry common parts for same-visit repairs. On the rural Stevensville properties propane heating and well systems often need looking at together.",
  },

  "port-colborne": {
    "leak-detection":
      "Port Colborne's hard water pits copper over time, and seasonal properties add a particular risk: a small leak in an unoccupied cottage runs for months. For year-round homes through Humberstone and the canal streets, an unexplained bill increase is worth locating properly. For Sherkston and Cedar Bay cottages, a spring recommission is the right moment to pressure-test before anyone moves back in.",
    "sewer-camera-inspection":
      "We recommend sewer scoping more often in Port Colborne than almost anywhere in the region, because the older housing along the canal and through the town centre sits on lines old enough that condition should be established before you spend money on anything else. For the seasonal properties, a scope after months of disuse catches trouble cheaply.",
    "emergency-plumber":
      "Port Colborne wraps around Lake Erie and the south end of the canal, and that geography shapes our emergency calls: storm-driven sump failures on the lakefront, frozen lines after the fast lake-effect cold snaps, and seasonal cottages through Sherkston and Cedar Bay found burst in spring. We run 24/7 across all of it, and we would rather winterize your cottage in October than drain it in April.",
    "sump-pumps":
      "If you are on the Port Colborne lakeshore, a properly specified sump pump with battery backup is the single best thing you can do for your basement — the water table here is high year-round and storms bring surge and outages together. We size for sustained running rather than occasional cycling, because on these properties the pump is not an emergency device, it is a working one.",
    "water-heaters":
      "Hard water scaling is the usual reason Port Colborne water heaters fail earlier than they should, and the seasonal properties add the winterization question on top. For a cottage, a tank left full through winter is a real risk. For year-round homes through Humberstone and the canal streets it is standard replacement work, and worth asking whether filtration makes sense first.",
    "drain-cleaning":
      "Sewer lateral inspections are something we recommend more often in Port Colborne than in most of the region, because the older housing along the canal and through the town centre is on lines old enough that condition matters before you spend money on anything else. For the Sherkston and Cedar Bay cottages, a spring scope after months of disuse catches problems cheaply.",
    "heating-systems":
      "Port Colborne furnace repair is a winter priority service for us — lake-effect cold arrives fast here and an unheated building risks frozen pipes within hours, not days. We carry common parts for first-visit repairs. For the seasonal properties, the heating system and the winterization plan need to be thought about together rather than separately.",
    "backwater-valve":
      "Port Colborne's lakefront and low-lying properties carry both groundwater and sewer-backup exposure, which means a sump pump and a backwater valve are solving two different problems and you may well need both. The valve stops municipal sewage at your line; the pump handles groundwater. Ask us which your property actually needs before paying for either.",
  },

  "niagara-on-the-lake": {
    "emergency-plumber":
      "Emergency work in Niagara-on-the-Lake needs a careful hand. Old Town's heritage homes have original plaster, refinished floors and historical fixtures, and a rushed repair can do more damage than the leak did. We protect the space before we open anything. For the B&Bs and restaurants here an after-hours failure is a guest-facing problem, and we schedule accordingly.",
    "sump-pumps":
      "Niagara-on-the-Lake sits flat and close to Lake Ontario, which means groundwater has nowhere to go quickly during heavy rain. In Old Town the installation itself is the difficulty — getting a pit and a discharge route into a heritage basement without damaging what makes the house worth owning. That is a planning job as much as a plumbing one.",
    "water-heaters":
      "Hot water capacity is the recurring question for Niagara-on-the-Lake's B&Bs and short-term rentals — a system sized for a family does not survive four guest rooms showering in the same hour. We size for actual simultaneous demand. In Old Town's heritage homes, the constraint is often where a tank can physically go and how it can be vented without altering the building.",
    "drain-cleaning":
      "Old Town's heritage properties are on some of the oldest drainage in the region, and our approach there is diagnosis before intervention — these lines do not tolerate aggressive cabling, and the finishes above them do not tolerate a mess. For the wineries and restaurants through Virgil and St. Davids, grease management on a schedule beats emergency clearing.",
    "heating-systems":
      "Cast-iron radiator systems are common in Niagara-on-the-Lake's heritage homes, and they are genuinely good systems when properly serviced — quiet, even, long-lived. They also punish neglect, and a boiler that has not been looked at in five years is a no-heat call waiting for the coldest night. We service them with the building in mind as much as the equipment.",
  },

  "west-lincoln": {
    "emergency-plumber":
      "West Lincoln is rural Niagara — Smithville, Caistor Centre, Wellandport and the hamlets between — and most properties run on wells and septic. That changes emergency work fundamentally: no water is usually a well pump, a jet pump or a pressure tank rather than a municipal issue, and we come equipped for that rather than diagnosing it and leaving for parts.",
    "sump-pumps":
      "Rural West Lincoln properties often have indoor sewage ejector pits as well as groundwater sumps, and the two get confused regularly. They do different jobs and they fail differently. On larger rural lots, discharge routing and grading usually matter more than pump horsepower, and we would rather solve it properly than oversize the hardware.",
    "water-heaters":
      "Well water in West Lincoln frequently carries iron, sulphur and hardness, and all three shorten water heater life considerably. Filtration ahead of the tank is not optional here if you want the equipment to last. We look at the water before recommending the heater, because the right tank on untreated well water still fails early.",
    "drain-cleaning":
      "Most West Lincoln properties are on septic rather than municipal sewer, which means a slow drain needs a different diagnosis entirely — line blockage, tank level and field condition are three different problems with three different costs. We work out which one you have before recommending anything, and we will tell you plainly if what you need is a pump-out rather than a plumber.",
    "heating-systems":
      "Propane heating is common across rural West Lincoln, alongside conventional furnaces and boilers, and the service intervals matter more when the nearest help is further away. Long water-line runs on big rural lots also freeze, so a winter call here often involves both the heating system and the plumbing it is supposed to be protecting.",
  },

  wainfleet: {
    "emergency-plumber":
      "Wainfleet is quiet and mostly rural, with Long Beach cottages along Lake Erie and scattered properties across the township. Emergency calls here are usually one of two things: a seasonal property found burst after a freeze, or a well system failure leaving a year-round home without water. Both need the right equipment on the first trip, which is how we come.",
    "sump-pumps":
      "Lakeshore and low-lying lots across Wainfleet need genuine sump capacity, and the Long Beach properties carry the added problem of being unoccupied for months — a failure goes unnoticed until there is real damage. A high-water alarm on a seasonal property is worth more than almost any pump upgrade you could buy.",
    "water-heaters":
      "For Long Beach cottages the water heater is part of the winterization conversation: a tank left full through a Lake Erie winter is asking for trouble. For year-round Wainfleet homes, most run on wells, and water quality drives tank life more than brand does. We look at the water first.",
    "drain-cleaning":
      "Wainfleet properties are largely on septic, so a slow drain needs the full picture — line, tank and field — before anyone recommends a fix. For the Long Beach cottages, a scope at spring re-opening after months of disuse is cheap insurance against finding a problem in July when the place is full.",
    "heating-systems":
      "Older heating systems are the norm across Wainfleet's year-round housing, and on the seasonal properties the heating system and the winterization plan are really one decision. Book cottage winterization in early fall — we get to everyone, but earlier appointments mean better timing ahead of the first hard freeze.",
  },
};

export function getCityServiceNote(citySlug: string, serviceSlug: string): string | undefined {
  return CITY_SERVICE_NOTES[citySlug]?.[serviceSlug];
}
