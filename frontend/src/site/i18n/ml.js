// Malayalam text of the public website. One line each: English|Malayalam.
// The English must be exactly what the page shows. A line that is missing simply stays in English.
const LINES = `
Home|ഹോം
About|ഞങ്ങളെക്കുറിച്ച്
Services|സേവനങ്ങൾ
All Services|എല്ലാ സേവനങ്ങളും
Every crane in detail|ഓരോ ക്രെയിനും വിശദമായി
Crane Types & Specs|ക്രെയിൻ തരങ്ങളും വിവരങ്ങളും
Capacity, reach and terrain|ശേഷി, എത്തുന്ന ദൂരം, ഭൂപ്രകൃതി
How It Works|ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു
Request to receipt in 4 steps|അഭ്യർത്ഥന മുതൽ രസീത് വരെ 4 ഘട്ടങ്ങൾ
Pricing|വില
Hourly, daily and monthly|മണിക്കൂർ, ദിവസം, മാസം അടിസ്ഥാനത്തിൽ
Benefits for Everyone|എല്ലാവർക്കും പ്രയോജനം
Customers, owners, operators|ഉപഭോക്താക്കൾ, ഉടമകൾ, ഓപ്പറേറ്റർമാർ
Mobile Crane|മൊബൈൽ ക്രെയിൻ
Tower Crane|ടവർ ക്രെയിൻ
Crawler Crane|ക്രോളർ ക്രെയിൻ
Truck Crane|ട്രക്ക് ക്രെയിൻ
Pick & Carry Crane|പിക്ക് & ക്യാരി ക്രെയിൻ
Rough Terrain Crane|റഫ് ടെറൈൻ ക്രെയിൻ
All Terrain Crane|ഓൾ ടെറൈൻ ക്രെയിൻ
Contact|ബന്ധപ്പെടുക
Join the Crew|ഞങ്ങളോടൊപ്പം ചേരൂ
Download App|ആപ്പ് ഡൗൺലോഡ്
Download the App|ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ
Coming soon on|ഉടൻ വരുന്നു
Fast. Reliable. Verified Operators.|വേഗം. വിശ്വാസം. പരിശോധിച്ച ഓപ്പറേറ്റർമാർ.
Register as Owner|ഉടമയായി രജിസ്റ്റർ ചെയ്യുക
Register as Operator|ഓപ്പറേറ്ററായി രജിസ്റ്റർ ചെയ്യുക
Location|സ്ഥലം
Crane Type|ക്രെയിൻ തരം
Date|തീയതി
Pick a date|തീയതി തിരഞ്ഞെടുക്കുക
Find a Crane|ക്രെയിൻ കണ്ടെത്തുക
Crane Categories|ക്രെയിൻ വിഭാഗങ്ങൾ
Verified Operators|പരിശോധിച്ച ഓപ്പറേറ്റർമാർ
6 App Languages|ആപ്പിൽ 6 ഭാഷകൾ
Live GPS|തത്സമയ GPS
Real-Time Tracking|തത്സമയ ട്രാക്കിംഗ്
Our Services|ഞങ്ങളുടെ സേവനങ്ങൾ
A crane for every kind of job|ഓരോ ജോലിക്കും ഒരു ക്രെയിൻ
Seven crane types, from a quick yard lift to the heaviest bridge girder.|ഏഴ് തരം ക്രെയിനുകൾ, ചെറിയ യാർഡ് ജോലി മുതൽ ഭാരമേറിയ പാലം ഗർഡർ വരെ.
Road-ready · Quick setup|റോഡിന് സജ്ജം · വേഗത്തിൽ സെറ്റപ്പ്
Mounted on a multi-axle carrier for rapid highway arrival. The all-round choice for urban buildings and industrial lifts.|പല ആക്സിലുള്ള വാഹനത്തിൽ ഘടിപ്പിച്ചതിനാൽ ഹൈവേയിലൂടെ വേഗം എത്തും. നഗര കെട്ടിടങ്ങൾക്കും വ്യവസായ ജോലികൾക്കും അനുയോജ്യം.
Capacity|ശേഷി
Max reach|പരമാവധി എത്തൽ
Reach|എത്തുന്ന ദൂരം
Terrain|ഭൂപ്രകൃതി
Setup time|സെറ്റപ്പ് സമയം
Paved & Site Roads|ടാർ, സൈറ്റ് റോഡുകൾ
Steel erection|സ്റ്റീൽ ഘടന ഉയർത്തൽ
Precast slabs|പ്രീകാസ്റ്റ് സ്ലാബുകൾ
HVAC & DG sets|AC, ജനറേറ്റർ
Book this crane|ഈ ക്രെയിൻ ബുക്ക് ചെയ്യുക
From request to finished job in four clear steps|അഭ്യർത്ഥന മുതൽ ജോലി തീരും വരെ നാല് ലളിത ഘട്ടങ്ങൾ
Submit Your Request|അഭ്യർത്ഥന അയയ്ക്കൂ
Choose crane type, tonnage, site pin and time.|ക്രെയിൻ തരം, ടൺ, സ്ഥലം, സമയം തിരഞ്ഞെടുക്കുക.
Get Confirmation|സ്ഥിരീകരണം നേടൂ
Nearby verified owners respond fast with clear rates.|അടുത്തുള്ള പരിശോധിച്ച ഉടമകൾ വ്യക്തമായ നിരക്കുമായി വേഗം മറുപടി നൽകും.
Track Progress|പുരോഗതി കാണൂ
Follow your crane live on the map to your site.|സൈറ്റിലേക്ക് വരുന്ന ക്രെയിൻ മാപ്പിൽ തത്സമയം കാണൂ.
Job Completed|ജോലി പൂർത്തിയായി
Close safely with OTP & get your digital receipt.|OTP വഴി സുരക്ഷിതമായി അവസാനിപ്പിച്ച് ഡിജിറ്റൽ രസീത് നേടൂ.
Step|ഘട്ടം
Helpful capacity notes guide you before you send.|അയയ്ക്കുംമുമ്പ് ശേഷി സംബന്ധിച്ച കുറിപ്പുകൾ സഹായിക്കും.
See full upfront breakdown and pay a small advance online.|മുഴുവൻ കണക്കും ആദ്യം കണ്ട് ചെറിയ അഡ്വാൻസ് ഓൺലൈനായി അടയ്ക്കൂ.
Real-time GPS ETA keeps your site team ready.|GPS എത്തുന്ന സമയം ടീമിനെ സജ്ജരാക്കും.
Pay the balance online and download your invoice.|ബാക്കി ഓൺലൈനായി അടച്ച് ഇൻവോയ്സ് ഡൗൺലോഡ് ചെയ്യൂ.
Transparent & Fair Pricing|സുതാര്യവും ന്യായവുമായ വില
No hidden charges. Owners set clear rates upfront and you see the full breakdown before booking.|മറഞ്ഞിരിക്കുന്ന ചാർജില്ല. ഉടമകൾ നിരക്ക് ആദ്യമേ പറയും, ബുക്കിംഗിന് മുമ്പ് മുഴുവൻ കണക്കും കാണാം.
Hourly Booking|മണിക്കൂർ ബുക്കിംഗ്
Owner Rate|ഉടമയുടെ നിരക്ക്
/ hour|/ മണിക്കൂർ
Best for quick urban lifts, unloading, and short utility jobs.|നഗരത്തിലെ ചെറിയ ലിഫ്റ്റ്, ഇറക്കൽ, ഹ്രസ്വ ജോലികൾക്ക് മികച്ചത്.
Verified operator included|പരിശോധിച്ച ഓപ്പറേറ്റർ ഉൾപ്പെടെ
Upfront mobilization & distance fee|യാത്ര, ദൂര ചാർജ് ആദ്യമേ അറിയാം
Minimum hours set clearly by owner|കുറഞ്ഞ മണിക്കൂർ ഉടമ വ്യക്തമായി നിശ്ചയിക്കും
Digital receipt & OTP job closure|ഡിജിറ്റൽ രസീതും OTP വഴി ജോലി അവസാനിപ്പിക്കലും
Check Hourly Cranes|മണിക്കൂർ ക്രെയിനുകൾ കാണുക
Most Popular|ഏറ്റവും ജനപ്രിയം
Daily Booking|ദിവസ ബുക്കിംഗ്
Clear Estimate|വ്യക്തമായ എസ്റ്റിമേറ്റ്
/ day|/ ദിവസം
Ideal for full-shift construction, steel erection, and slab work.|മുഴുവൻ ഷിഫ്റ്റ് നിർമ്മാണം, സ്റ്റീൽ, സ്ലാബ് ജോലികൾക്ക് അനുയോജ്യം.
Verified crane & HMV operator|പരിശോധിച്ച ക്രെയിനും HMV ഓപ്പറേറ്ററും
All taxes & extras shown upfront|എല്ലാ നികുതിയും അധിക ചാർജും ആദ്യമേ കാണാം
Live GPS tracking to your site|സൈറ്റ് വരെ തത്സമയ GPS ട്രാക്കിംഗ്
Pay small advance via UPI or card|UPI അല്ലെങ്കിൽ കാർഡ് വഴി ചെറിയ അഡ്വാൻസ്
Book Daily Shift|ദിവസ ഷിഫ്റ്റ് ബുക്ക് ചെയ്യുക
Long Term|ദീർഘകാലം
Fleet Quote|ഫ്ലീറ്റ് ക്വട്ടേഷൻ
/ month|/ മാസം
Built for infrastructure, factories, and multi-month high-rise sites.|അടിസ്ഥാന സൗകര്യം, ഫാക്ടറി, മാസങ്ങൾ നീളുന്ന ബഹുനില സൈറ്റുകൾ എന്നിവയ്ക്ക്.
Dedicated verified operator|നിങ്ങൾക്ക് മാത്രമായി ഒരു ഓപ്പറേറ്റർ
Owner-managed maintenance support|അറ്റകുറ്റപ്പണി ഉടമയുടെ ചുമതല
Flexible weekly or monthly terms|ആഴ്ച അല്ലെങ്കിൽ മാസ അടിസ്ഥാനത്തിൽ സൗകര്യപ്രദമായ വ്യവസ്ഥ
Complete billing & ledger history|മുഴുവൻ ബില്ലും കണക്ക് ചരിത്രവും
Request Fleet Quote|ക്വട്ടേഷൻ ആവശ്യപ്പെടുക
4 Hours|4 മണിക്കൂർ
8 Hours (Full Day)|8 മണിക്കൂർ (മുഴുവൻ ദിവസം)
Weekly / Monthly|ആഴ്ച / മാസം
Who It's For|ഇത് ആർക്കുവേണ്ടി
One app, built around the three people behind every lift.|ഒറ്റ ആപ്പ്, ഓരോ ലിഫ്റ്റിനും പിന്നിലെ മൂന്നുപേർക്കായി.
Customers|ഉപഭോക്താക്കൾ
For Customers|ഉപഭോക്താക്കൾക്ക്
Book verified cranes easily and get your lift done on time.|പരിശോധിച്ച ക്രെയിനുകൾ എളുപ്പം ബുക്ക് ചെയ്ത് ജോലി സമയത്ത് തീർക്കൂ.
Quick booking across 7 specialized crane categories|7 തരം ക്രെയിനുകളിൽ വേഗത്തിൽ ബുക്കിംഗ്
Live GPS tracking from owner yard to your site|ഉടമയുടെ യാർഡ് മുതൽ സൈറ്റ് വരെ തത്സമയ GPS
Upfront estimate & safe online payment via UPI or card|മുൻകൂർ എസ്റ്റിമേറ്റും UPI / കാർഡ് വഴി സുരക്ഷിത പേയ്‌മെന്റും
OTP job completion & instant digital receipts|OTP വഴി ജോലി പൂർത്തീകരണവും ഉടൻ ഡിജിറ്റൽ രസീതും
Crane Owners|ക്രെയിൻ ഉടമകൾ
For Crane Owners|ക്രെയിൻ ഉടമകൾക്ക്
First month free—receive nearby job requests and manage your fleet.|ആദ്യ മാസം സൗജന്യം — അടുത്തുള്ള ജോലികൾ നേടി ക്രെയിനുകൾ നിയന്ത്രിക്കൂ.
Instant job alerts from verified sites near your yard|യാർഡിനടുത്തുള്ള സൈറ്റുകളിൽ നിന്ന് ഉടൻ ജോലി അറിയിപ്പ്
Set your own hourly, daily, or monthly rates|മണിക്കൂർ, ദിവസം, മാസ നിരക്ക് സ്വയം നിശ്ചയിക്കൂ
Assign verified operators & track live job status|ഓപ്പറേറ്ററെ ഏൽപ്പിച്ച് ജോലി നില തത്സമയം കാണൂ
Clear earnings, advances & settlement ledger|വരുമാനം, അഡ്വാൻസ്, സെറ്റിൽമെന്റ് കണക്ക് വ്യക്തം
Register Your Fleet|ക്രെയിനുകൾ രജിസ്റ്റർ ചെയ്യൂ
Operators|ഓപ്പറേറ്റർമാർ
For Operators|ഓപ്പറേറ്റർമാർക്ക്
Receive dispatched jobs, navigate to sites, and track every payout.|ജോലികൾ നേടൂ, സൈറ്റിലേക്ക് വഴി കണ്ടെത്തൂ, ഓരോ വേതനവും അറിയൂ.
Get direct job assignments from your fleet owner|ഉടമയിൽ നിന്ന് നേരിട്ട് ജോലി നേടൂ
Turn-by-turn site navigation & step-by-step check-in|സൈറ്റ് നാവിഗേഷനും ഘട്ടം ഘട്ടമായ ചെക്ക്-ഇന്നും
Keep HMV licence, safety checklists & ID verified|HMV ലൈസൻസ്, സുരക്ഷാ ലിസ്റ്റ്, ID എന്നിവ പരിശോധിച്ചു വയ്ക്കൂ
App in 6 languages, including Hindi & Telugu|ഹിന്ദി, തെലുങ്ക് ഉൾപ്പെടെ 6 ഭാഷകളിൽ ആപ്പ്
Apply as Operator|ഓപ്പറേറ്ററായി അപേക്ഷിക്കുക
On the Go|യാത്രയിലും
Book Anytime,|എപ്പോൾ വേണമെങ്കിലും,
Anywhere|എവിടെ നിന്നും ബുക്ക് ചെയ്യൂ
Our mobile app makes crane booking faster and clearer—from live GPS tracking to digital receipts in your own language.|ഞങ്ങളുടെ ആപ്പ് ക്രെയിൻ ബുക്കിംഗ് വേഗവും വ്യക്തവുമാക്കുന്നു — തത്സമയ GPS മുതൽ ഡിജിറ്റൽ രസീത് വരെ, നിങ്ങളുടെ ഭാഷയിൽ.
Partner Registration|പങ്കാളി രജിസ്ട്രേഷൻ
Instant Booking|ഉടൻ ബുക്കിംഗ്
Request nearby verified cranes in seconds|നിമിഷങ്ങൾക്കകം അടുത്തുള്ള പരിശോധിച്ച ക്രെയിൻ ആവശ്യപ്പെടൂ
Live Tracking|തത്സമയ ട്രാക്കിംഗ്
Follow your crane street-by-street on the map|മാപ്പിൽ ക്രെയിൻ ഓരോ വഴിയിലൂടെയും വരുന്നത് കാണൂ
OTP Job Closure|OTP വഴി ജോലി അവസാനിപ്പിക്കൽ
Confirm completion safely with a 4-digit code|4 അക്ക കോഡ് വഴി സുരക്ഷിതമായി ഉറപ്പിക്കൂ
Easy Payments|എളുപ്പ പേയ്‌മെന്റ്
Pay via UPI, card or net banking with receipts|UPI, കാർഡ്, നെറ്റ് ബാങ്കിംഗ് — രസീത് സഹിതം
Available in 6 languages|6 ഭാഷകളിൽ ലഭ്യം
FAQ|ചോദ്യോത്തരം
Frequently Asked Questions|പതിവ് ചോദ്യങ്ങൾ
Frequently asked questions|പതിവ് ചോദ്യങ്ങൾ
How quickly can I get a crane?|ക്രെയിൻ എത്ര വേഗം ലഭിക്കും?
Your request goes to every suitable owner near your site at the same time, and the first owner who accepts gets the job. How soon the crane arrives depends on how close it is, and you can follow it live on the map.|നിങ്ങളുടെ അഭ്യർത്ഥന സൈറ്റിനടുത്തുള്ള അനുയോജ്യരായ എല്ലാ ഉടമകൾക്കും ഒരേസമയം എത്തും, ആദ്യം സ്വീകരിക്കുന്നയാൾക്ക് ജോലി. ക്രെയിൻ എത്താനുള്ള സമയം ദൂരം അനുസരിച്ചാണ്, മാപ്പിൽ തത്സമയം കാണാം.
How is the price decided?|വില എങ്ങനെയാണ് നിശ്ചയിക്കുന്നത്?
The price is the crane hire for your hours or days, a distance charge when the site is far, any extra charges the owner has set, and taxes where they apply. You see the estimate before you send the request.|നിങ്ങളുടെ മണിക്കൂർ / ദിവസ വാടക, സൈറ്റ് ദൂരെയെങ്കിൽ ദൂര ചാർജ്, ഉടമയുടെ അധിക ചാർജുകൾ, ബാധകമായ നികുതി എന്നിവ ചേർന്നതാണ് വില. അഭ്യർത്ഥന അയയ്ക്കുംമുമ്പ് എസ്റ്റിമേറ്റ് കാണാം.
Do I have to pay in advance?|അഡ്വാൻസ് അടയ്ക്കണോ?
Once an owner accepts, you pay a small advance online to confirm the booking. You pay the rest after the job is done.|ഉടമ സ്വീകരിച്ചാൽ ബുക്കിംഗ് ഉറപ്പിക്കാൻ ചെറിയ അഡ്വാൻസ് ഓൺലൈനായി അടയ്ക്കണം. ബാക്കി ജോലി കഴിഞ്ഞ്.
Are the operators trained and checked?|ഓപ്പറേറ്റർമാർ പരിശീലനവും പരിശോധനയും കഴിഞ്ഞവരാണോ?
Yes. Operators upload their licence and ID, and our team verifies them before they can take any job.|അതെ. ഓപ്പറേറ്റർമാർ ലൈസൻസും ID-യും അപ്‌ലോഡ് ചെയ്യും, ജോലി എടുക്കുംമുമ്പ് ഞങ്ങളുടെ ടീം പരിശോധിക്കും.
Can I book a crane for a later date?|പിന്നീടുള്ള തീയതിക്ക് ക്രെയിൻ ബുക്ക് ചെയ്യാമോ?
Yes. Choose "Now" for an urgent job, or pick a date and time for later.|അതെ. അടിയന്തര ജോലിക്ക് "ഇപ്പോൾ" തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ പിന്നീടുള്ള തീയതിയും സമയവും.
Which languages does the app support?|ആപ്പ് ഏതൊക്കെ ഭാഷകളിലുണ്ട്?
English, Hindi, Telugu, Tamil, Kannada and Malayalam. You can change the language any time in the app.|ഇംഗ്ലീഷ്, ഹിന്ദി, തെലുങ്ക്, തമിഴ്, കന്നഡ, മലയാളം. ആപ്പിൽ എപ്പോൾ വേണമെങ്കിലും ഭാഷ മാറ്റാം.
Need help with a booking?|ബുക്കിംഗിൽ സഹായം വേണോ?
Call +91|വിളിക്കുക +91
Contact us|ഞങ്ങളെ ബന്ധപ്പെടൂ
Contact Us|ഞങ്ങളെ ബന്ധപ്പെടൂ
Ready to|തയ്യാറാണോ
Lift Your Next Project?|നിങ്ങളുടെ അടുത്ത പ്രോജക്ടിന്?
Book a verified crane today and track it live to your site.|ഇന്നുതന്നെ പരിശോധിച്ച ക്രെയിൻ ബുക്ക് ചെയ്ത് സൈറ്റ് വരെ തത്സമയം കാണൂ.
Get Started|തുടങ്ങൂ
LIFTING A BETTER TOMORROW|മികച്ച നാളെയിലേക്ക്
Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.|വേഗം, സുരക്ഷ, സുതാര്യ വില എന്നിവയ്ക്കായി രൂപകൽപ്പന ചെയ്ത പുതുതലമുറ ക്രെയിൻ ബുക്കിംഗ്.
Navigation|പേജുകൾ
Home Base|പ്രധാന പേജ്
Pricing & Trust|വിലയും വിശ്വാസവും
Operational FAQ|ചോദ്യോത്തരം
Solutions|പരിഹാരങ്ങൾ
For Customers & Contractors|ഉപഭോക്താക്കൾക്കും കരാറുകാർക്കും
For Fleet Owners|ക്രെയിൻ ഉടമകൾക്ക്
For Certified Operators|സർട്ടിഫൈഡ് ഓപ്പറേറ്റർമാർക്ക്
Owner Portal|ഉടമ പോർട്ടൽ
About Cranezo|Cranezo-യെക്കുറിച്ച്
Control Hub|ബന്ധപ്പെടൽ കേന്ദ്രം
Connected Fleet|ഞങ്ങളുമായി ബന്ധം തുടരൂ
Book, track, and stay connected with verified crane owners across India.|ഇന്ത്യയിലുടനീളമുള്ള പരിശോധിച്ച ക്രെയിൻ ഉടമകളുമായി ബുക്ക് ചെയ്യൂ, ട്രാക്ക് ചെയ്യൂ, ബന്ധം തുടരൂ.
Terms of Service|സേവന നിബന്ധനകൾ
Privacy Policy|സ്വകാര്യതാ നയം
Select Location|സ്ഥലം തിരഞ്ഞെടുക്കുക
Your site area|നിങ്ങളുടെ സൈറ്റ് പ്രദേശം
See nearby owners and live estimates in the Cranezo app.|അടുത്തുള്ള ഉടമകളെയും തത്സമയ എസ്റ്റിമേറ്റും Cranezo ആപ്പിൽ കാണൂ.
Fixed Base|സ്ഥിര അടിത്തറ
Soft & Rough Soil|മൃദുവും പരുക്കനുമായ മണ്ണ്
Highways & Urban|ഹൈവേയും നഗരവും
Factories & Yards|ഫാക്ടറിയും യാർഡും
Mud & Unpaved|ചെളിയും മൺവഴിയും
All Terrains|എല്ലാ ഭൂപ്രകൃതിയും
Project Rig|പ്രോജക്ട് സെറ്റപ്പ്
Heavy Rig|ഹെവി സെറ്റപ്പ്
Fixed mast · High-rise|സ്ഥിര തൂൺ · ബഹുനില
Tall fixed cranes that lift to great heights, built for multi-storey residential and commercial high-rise construction.|വലിയ ഉയരത്തിൽ ഉയർത്തുന്ന സ്ഥിര ക്രെയിനുകൾ, ബഹുനില പാർപ്പിട, വാണിജ്യ നിർമ്മാണത്തിന്.
High-rise towers|ബഹുനില ടവറുകൾ
Commercial IT parks|വാണിജ്യ IT പാർക്കുകൾ
Long-span slabs|നീളമുള്ള സ്ലാബുകൾ
Tracked · Ultra-heavy|ട്രാക്ക് · അതിഭാരം
Runs on heavy steel tracks that spread massive ground loads. Engineered for bridges, viaducts, and soft terrain.|ഭാരം നിലത്ത് പരത്തുന്ന ഉരുക്ക് ട്രാക്കുകളിൽ ഓടുന്നു. പാലം, മേൽപ്പാലം, മൃദുവായ നിലം എന്നിവയ്ക്ക്.
Bridge girders|പാലം ഗർഡറുകൾ
Power plants|പവർ പ്ലാന്റുകൾ
Heavy piling|ഹെവി പൈലിംഗ്
Highway speed · Multi-stop|ഹൈവേ വേഗം · പല സ്ഥലം
Drives on highways at normal road speed and deploys outriggers in minutes—built for short, multi-stop site jobs.|ഹൈവേയിൽ സാധാരണ വേഗത്തിൽ ഓടി മിനിറ്റുകൾക്കകം സജ്ജമാകും — പല സ്ഥലങ്ങളിലെ ചെറിയ ജോലികൾക്ക്.
Telecom towers|ടെലികോം ടവറുകൾ
Transformer swaps|ട്രാൻസ്ഫോർമർ മാറ്റൽ
Multi-site shifts|പല സൈറ്റ് ജോലികൾ
Compact · Moves with load|ചെറുത് · ഭാരവുമായി നീങ്ങും
Compact and able to drive while carrying the load, ideal for factories, fabrication sheds, and tight yards.|ചെറുതും ഭാരം വഹിച്ചുകൊണ്ട് ഓടാവുന്നതും, ഫാക്ടറി, ഷെഡ്, ഇടുങ്ങിയ യാർഡ് എന്നിവയ്ക്ക് അനുയോജ്യം.
Factory machinery|ഫാക്ടറി യന്ത്രങ്ങൾ
Warehouse loading|ഗോഡൗൺ ലോഡിംഗ്
Tight lanes|ഇടുങ്ങിയ വഴികൾ
4WD · Mud & slopes|4WD · ചെളിയും ചരിവും
Four-wheel drive with oversized tyres for uneven, muddy, or unfinished sites where standard road cranes cannot go.|വലിയ ടയറുകളും ഫോർ വീൽ ഡ്രൈവും, സാധാരണ ക്രെയിൻ എത്താത്ത ചെളിയും നിരപ്പില്ലാത്തതുമായ സൈറ്റുകൾക്ക്.
Unpaved infra sites|ടാർ ചെയ്യാത്ത നിർമ്മാണ സൈറ്റുകൾ
Pipeline laying|പൈപ്പ്‌ലൈൻ സ്ഥാപിക്കൽ
Monsoon earthwork|മഴക്കാല മണ്ണുപണി
Road speed + off-road|റോഡ് വേഗം + ഓഫ്-റോഡ്
Highway speed combined with multi-axle all-wheel steering for heavy industrial and mega-infrastructure projects.|ഹൈവേ വേഗവും എല്ലാ വീലിലും സ്റ്റിയറിംഗും, ഭാരിച്ച വ്യവസായ, വൻകിട പദ്ധതികൾക്ക്.
Wind turbines|കാറ്റാടി യന്ത്രങ്ങൾ
Refineries|റിഫൈനറികൾ
Metro viaducts|മെട്രോ പാലങ്ങൾ
Pick this when your site has road access and you need fast arrival with medium-to-heavy lifting.|സൈറ്റിലേക്ക് റോഡുണ്ട്, വേഗം എത്തി ഇടത്തരം മുതൽ ഭാരമേറിയത് വരെ ഉയർത്തണമെങ്കിൽ ഇത് തിരഞ്ഞെടുക്കൂ.
Required for continuous concrete, rebar, and formwork hoisting across tall building footprints.|ബഹുനില കെട്ടിടങ്ങളിൽ തുടർച്ചയായി കോൺക്രീറ്റ്, കമ്പി, ഷട്ടറിംഗ് ഉയർത്താൻ അത്യാവശ്യം.
Ideal for multi-day or monthly heavy engineering lifts where stability on soft ground matters.|മൃദുവായ നിലത്ത് സ്ഥിരത വേണ്ട, ദിവസങ്ങളോ മാസങ്ങളോ നീളുന്ന ഭാരിച്ച ജോലികൾക്ക് അനുയോജ്യം.
Choose this when your work spans multiple locations or highway corridors in the same day.|ഒരു ദിവസം പല സ്ഥലങ്ങളിലോ ഹൈവേയിലോ ജോലിയുണ്ടെങ്കിൽ ഇത് തിരഞ്ഞെടുക്കൂ.
Best value for 10T–20T lifts where the crane needs to carry materials across a yard or shed.|യാർഡിലോ ഷെഡിലോ സാധനം കൊണ്ടുപോകേണ്ട 10T–20T ജോലികൾക്ക് ഏറ്റവും ലാഭകരം.
Essential when approach roads are unpaved, sloped, or wet and standard tyres would slip.|വഴി ടാർ ചെയ്യാത്തതോ ചരിഞ്ഞതോ നനഞ്ഞതോ ആയി സാധാരണ ടയർ തെന്നുമ്പോൾ അത്യാവശ്യം.
Combines highway travel speed with multi-axle off-road strength for mega infrastructure lifts.|വൻകിട പദ്ധതികൾക്ക് ഹൈവേ വേഗവും ഓഫ്-റോഡ് കരുത്തും ഒരുമിച്ച്.
Making it simple to book a verified crane you can trust|വിശ്വസിക്കാവുന്ന ക്രെയിൻ എളുപ്പം ബുക്ക് ചെയ്യാൻ
Cranezo connects site teams and builders with verified crane owners and operators—with clear upfront prices, live GPS tracking, and digital receipts.|Cranezo സൈറ്റ് ടീമുകളെയും ബിൽഡർമാരെയും പരിശോധിച്ച ക്രെയിൻ ഉടമകളുമായും ഓപ്പറേറ്റർമാരുമായും ബന്ധിപ്പിക്കുന്നു — വ്യക്തമായ വില, തത്സമയ GPS, ഡിജിറ്റൽ രസീത് എന്നിവയോടെ.
100% Checked Fleet|100% പരിശോധിച്ച ക്രെയിനുകൾ
RC, Insurance & HMV Licence Verified|RC, ഇൻഷുറൻസ്, HMV ലൈസൻസ് പരിശോധിച്ചത്
Why We Exist|ഞങ്ങൾ എന്തിന്
Replacing endless broker calls with direct, transparent dispatch|ബ്രോക്കർമാരെ വിളിച്ചു മടുക്കാതെ നേരിട്ടുള്ള, സുതാര്യ ബുക്കിംഗ്
Traditionally, hiring a crane means a chain of uncertain phone calls—who has one available, how far away is it, what will it actually cost, and when will it arrive?|സാധാരണ ക്രെയിൻ വാടകയ്ക്കെടുക്കാൻ പലരെയും വിളിക്കണം — ആരുടെ കൈയിലുണ്ട്, എത്ര ദൂരെ, ശരിക്കും എത്ര ചെലവ്, എപ്പോൾ എത്തും?
Cranezo puts the entire workflow in one place. You select the crane type, pin your site, and send one request that reaches verified owners nearby simultaneously. Pricing, live map tracking, OTP completion, and GST receipts stay clear from start to finish.|Cranezo-യിൽ എല്ലാം ഒരിടത്ത്. ക്രെയിൻ തരം തിരഞ്ഞെടുത്ത്, സ്ഥലം അടയാളപ്പെടുത്തി, ഒരു അഭ്യർത്ഥന അയച്ചാൽ അടുത്തുള്ള പരിശോധിച്ച ഉടമകൾക്കെല്ലാം ഒരേസമയം എത്തും. വില, തത്സമയ മാപ്പ്, OTP, GST രസീത് എല്ലാം തുടക്കം മുതൽ അവസാനം വരെ വ്യക്തം.
7 Types|7 തരം
10T to 1000T+ fleet range|10T മുതൽ 1000T+ വരെ ക്രെയിനുകൾ
6 Languages|6 ഭാഷകൾ
Yard-to-site tracking|യാർഡ് മുതൽ സൈറ്റ് വരെ ട്രാക്കിംഗ്
Ecosystem|ഞങ്ങളുടെ ശൃംഖല
One connected platform for every role on site|സൈറ്റിലെ എല്ലാവർക്കും ഒരൊറ്റ പ്ലാറ്റ്ഫോം
Customers & Contractors|ഉപഭോക്താക്കളും കരാറുകാരും
Builders, factories, and site engineers book by the hour, day, or month with clear upfront pricing and live map tracking.|ബിൽഡർമാരും ഫാക്ടറികളും സൈറ്റ് എൻജിനീയർമാരും മണിക്കൂർ, ദിവസം, മാസം അടിസ്ഥാനത്തിൽ വ്യക്തമായ വിലയും തത്സമയ മാപ്പുമായി ബുക്ക് ചെയ്യുന്നു.
Get the app|ആപ്പ് നേടൂ
Get the App|ആപ്പ് നേടൂ
Fleet owners receive nearby customer requests directly, set their own rates, assign operators, and track earnings cleanly.|ക്രെയിൻ ഉടമകൾക്ക് അടുത്തുള്ള അഭ്യർത്ഥനകൾ നേരിട്ട് ലഭിക്കും, സ്വന്തം നിരക്ക് നിശ്ചയിക്കാം, ഓപ്പറേറ്ററെ ഏൽപ്പിക്കാം, വരുമാനം അറിയാം.
Register your fleet|ക്രെയിനുകൾ രജിസ്റ്റർ ചെയ്യൂ
Certified Operators|സർട്ടിഫൈഡ് ഓപ്പറേറ്റർമാർ
Operators receive job alerts, navigate directly to site pins, follow multilingual safety checks, and view transparent payouts.|ഓപ്പറേറ്റർമാർക്ക് ജോലി അറിയിപ്പ് ലഭിക്കും, നേരെ സൈറ്റിലെത്താം, സ്വന്തം ഭാഷയിൽ സുരക്ഷാ പരിശോധന നടത്താം, വേതനം വ്യക്തമായി കാണാം.
Apply as operator|ഓപ്പറേറ്ററായി അപേക്ഷിക്കുക
Our Standards|ഞങ്ങളുടെ നിലവാരം
Four promises built into every booking|ഓരോ ബുക്കിംഗിലും നാല് ഉറപ്പുകൾ
Verified Trust|പരിശോധിച്ച വിശ്വാസം
Every crane’s RC, insurance, and operator HMV licence is reviewed before taking jobs.|ജോലി എടുക്കുംമുമ്പ് ഓരോ ക്രെയിനിന്റെയും RC, ഇൻഷുറൻസ്, ഓപ്പറേറ്ററുടെ HMV ലൈസൻസ് എന്നിവ പരിശോധിക്കും.
Upfront Clarity|മുൻകൂർ വ്യക്തത
Hire rate, mobilization distance, and taxes are shown clearly before you confirm.|ഉറപ്പിക്കുംമുമ്പ് വാടക, ദൂരം, നികുതി എന്നിവ വ്യക്തമായി കാണാം.
Fast Matching|വേഗത്തിലുള്ള മാച്ചിംഗ്
Requests broadcast to suitable nearby owners at once—the first to accept gets the job.|അഭ്യർത്ഥന അടുത്തുള്ള ഉടമകൾക്ക് ഒരേസമയം എത്തും — ആദ്യം സ്വീകരിക്കുന്നയാൾക്ക് ജോലി.
OTP Closure|OTP വഴി അവസാനിപ്പിക്കൽ
Jobs only close when your site team shares the 4-digit completion code with the operator.|നിങ്ങളുടെ ടീം 4 അക്ക കോഡ് ഓപ്പറേറ്റർക്ക് നൽകിയാലേ ജോലി അവസാനിക്കൂ.
Safety First|സുരക്ഷ ആദ്യം
How we verify owners, cranes & operators|ഉടമ, ക്രെയിൻ, ഓപ്പറേറ്റർ എന്നിവ ഞങ്ങൾ പരിശോധിക്കുന്ന രീതി
Fleet Papers Reviewed:|ക്രെയിൻ രേഖകളുടെ പരിശോധന:
Registration Certificate (RC), fitness, and crane insurance checked before listing.|ലിസ്റ്റ് ചെയ്യുംമുമ്പ് രജിസ്ട്രേഷൻ (RC), ഫിറ്റ്നസ്, ഇൻഷുറൻസ് എന്നിവ പരിശോധിക്കും.
Operator Credentials:|ഓപ്പറേറ്റർ രേഖകൾ:
Valid Heavy Motor Vehicle (HMV) driving licence and government ID verified by our team.|സാധുവായ ഹെവി വെഹിക്കിൾ (HMV) ലൈസൻസും സർക്കാർ ID-യും ഞങ്ങളുടെ ടീം പരിശോധിക്കും.
Multilingual Safety Checklists:|ബഹുഭാഷാ സുരക്ഷാ ലിസ്റ്റ്:
Operators read safety & operating procedures in their own language.|ഓപ്പറേറ്റർമാർ സുരക്ഷാ നടപടികൾ സ്വന്തം ഭാഷയിൽ വായിക്കുന്നു.
Digital Audit Trail:|ഡിജിറ്റൽ രേഖ:
Every arrival, setup, completion OTP, and payment receipt is logged securely.|ഓരോ വരവും സെറ്റപ്പും OTP-യും പേയ്‌മെന്റ് രസീതും സുരക്ഷിതമായി രേഖപ്പെടുത്തും.
Download the Cranezo app or write to our team for fleet onboarding.|Cranezo ആപ്പ് ഡൗൺലോഡ് ചെയ്യൂ, അല്ലെങ്കിൽ ക്രെയിനുകൾ ചേർക്കാൻ ഞങ്ങൾക്ക് എഴുതൂ.
Everything is in the Cranezo app|എല്ലാം Cranezo ആപ്പിലുണ്ട്
Download Cranezo to book cranes, receive jobs and track your work.|ക്രെയിൻ ബുക്ക് ചെയ്യാനും ജോലി നേടാനും ട്രാക്ക് ചെയ്യാനും Cranezo ഡൗൺലോഡ് ചെയ്യൂ.
Contact Support|സപ്പോർട്ടിനെ ബന്ധപ്പെടുക
We are here to help your site move|നിങ്ങളുടെ സൈറ്റ് ജോലി മുടങ്ങാതിരിക്കാൻ ഞങ്ങളുണ്ട്
Questions about an active booking, fleet onboarding, or operator verification? Reach us directly by phone, WhatsApp, or email.|നിലവിലെ ബുക്കിംഗ്, ക്രെയിൻ ചേർക്കൽ, ഓപ്പറേറ്റർ പരിശോധന എന്നിവയിൽ സംശയമുണ്ടോ? ഫോൺ, WhatsApp, ഇമെയിൽ വഴി നേരിട്ട് ബന്ധപ്പെടൂ.
Phone & Dispatch Desk|ഫോൺ സഹായ ഡെസ്ക്
Call now|ഇപ്പോൾ വിളിക്കുക
Email Support|ഇമെയിൽ സപ്പോർട്ട്
Open email|ഇമെയിൽ തുറക്കുക
Copy email|ഇമെയിൽ കോപ്പി ചെയ്യുക
Copied!|കോപ്പി ചെയ്തു!
Already booked in the app?|ആപ്പിൽ ഇതിനകം ബുക്ക് ചെയ്തോ?
Open|തുറക്കൂ
Help & Support|സഹായവും സപ്പോർട്ടും
inside the Cranezo mobile app to link your booking ID—it reaches our dispatch team fastest.|Cranezo ആപ്പിനുള്ളിൽ, ബുക്കിംഗ് ID ചേരും — ഇത് ഞങ്ങളുടെ ടീമിൽ ഏറ്റവും വേഗം എത്തും.
Register Fleet / Operator|ക്രെയിൻ / ഓപ്പറേറ്റർ രജിസ്ട്രേഷൻ
Send us a message|ഞങ്ങൾക്ക് സന്ദേശം അയയ്ക്കൂ
Choose a topic and fill out the details below.|വിഷയം തിരഞ്ഞെടുത്ത് താഴെ വിവരങ്ങൾ നൽകൂ.
Booking Help|ബുക്കിംഗ് സഹായം
Crane Owner Onboarding|ക്രെയിൻ ഉടമ രജിസ്ട്രേഷൻ
Operator Registration|ഓപ്പറേറ്റർ രജിസ്ട്രേഷൻ
Payments & Receipts|പേയ്‌മെന്റും രസീതും
General Enquiry|പൊതു അന്വേഷണം
Your name|നിങ്ങളുടെ പേര്
Phone number (optional)|ഫോൺ നമ്പർ (ഓപ്ഷണൽ)
Email address|ഇമെയിൽ വിലാസം
How can we help?|എങ്ങനെ സഹായിക്കാം?
Open in Email App|ഇമെയിൽ ആപ്പിൽ തുറക്കുക
This prepares your message with your selected topic in your default email client.|തിരഞ്ഞെടുത്ത വിഷയവുമായി സന്ദേശം നിങ്ങളുടെ ഇമെയിൽ ആപ്പിൽ തയ്യാറാകും.
Full name|മുഴുവൻ പേര്
10-digit mobile|10 അക്ക മൊബൈൽ
10-digit mobile number|10 അക്ക മൊബൈൽ നമ്പർ
Share your crane requirement, city, or question...|ക്രെയിൻ ആവശ്യം, നഗരം അല്ലെങ്കിൽ ചോദ്യം എഴുതൂ...
Crane hire for every kind of lift|എല്ലാത്തരം ജോലിക്കും ക്രെയിൻ വാടകയ്ക്ക്
Seven crane types from verified owners, with an operator, clear prices and live tracking.|പരിശോധിച്ച ഉടമകളിൽ നിന്ന് ഏഴ് തരം ക്രെയിനുകൾ — ഓപ്പറേറ്റർ, വ്യക്തമായ വില, തത്സമയ ട്രാക്കിംഗ് സഹിതം.
All cranes|എല്ലാ ക്രെയിനുകളും
Search by crane or job|ക്രെയിൻ അല്ലെങ്കിൽ ജോലി തിരയുക
No crane matches your search.|തിരച്ചിലിന് ചേരുന്ന ക്രെയിൻ ഇല്ല.
View Details|വിശദാംശങ്ങൾ കാണുക
Enquire Now|ഇപ്പോൾ അന്വേഷിക്കുക
Compare cranes|ക്രെയിനുകൾ താരതമ്യം ചെയ്യുക
Crane|ക്രെയിൻ
Not sure which crane you need?|ഏത് ക്രെയിൻ വേണമെന്ന് ഉറപ്പില്ലേ?
Tell us your load, height and site. We will help you choose.|ഭാരം, ഉയരം, സ്ഥലം എന്നിവ പറയൂ. തിരഞ്ഞെടുക്കാൻ സഹായിക്കാം.
Talk to an Expert|വിദഗ്ധനോട് സംസാരിക്കൂ
How crane hire is priced|ക്രെയിൻ വാടക കണക്കാക്കുന്ന വിധം
Each owner sets an hourly rate and a minimum number of hours for their crane. Many owners give a discount when you book more hours, and you see the price for each choice before you book.|ഓരോ ഉടമയും ക്രെയിനിന് മണിക്കൂർ നിരക്കും കുറഞ്ഞ മണിക്കൂറും നിശ്ചയിക്കുന്നു. കൂടുതൽ സമയം ബുക്ക് ചെയ്താൽ പലരും കിഴിവ് നൽകും, ബുക്ക് ചെയ്യുംമുമ്പ് ഓരോന്നിന്റെയും വില കാണാം.
Crane hire for the hours or days you choose|നിങ്ങൾ തിരഞ്ഞെടുക്കുന്ന മണിക്കൂറിനോ ദിവസത്തിനോ ഉള്ള വാടക
A lower price for longer bookings, where the owner offers it|ഉടമ നൽകുന്നെങ്കിൽ നീണ്ട ബുക്കിംഗിന് കുറഞ്ഞ വില
A distance charge only when the site is far from the crane|സൈറ്റ് ദൂരെയാണെങ്കിൽ മാത്രം ദൂര ചാർജ്
Owner charges and GST, where they apply, shown before you pay|ബാധകമായ ഉടമ ചാർജും GST-യും അടയ്ക്കുംമുമ്പ് കാണാം
Specifications|സാങ്കേതിക വിവരങ്ങൾ
About this crane|ഈ ക്രെയിനിനെക്കുറിച്ച്
Where it is used|ഇത് എവിടെ ഉപയോഗിക്കുന്നു
Benefits|പ്രയോജനങ്ങൾ
Before you book|ബുക്ക് ചെയ്യുംമുമ്പ്
Other cranes|മറ്റ് ക്രെയിനുകൾ
Book and manage your|നിങ്ങളുടെ
site job|സൈറ്റ് ജോലി
online|ഓൺലൈനായി ബുക്ക് ചെയ്യൂ
Fast, reliable and affordable.|വേഗം, വിശ്വാസ്യത, താങ്ങാവുന്ന വില.
I own cranes|എനിക്ക് ക്രെയിനുണ്ട്
Register my fleet|എന്റെ ക്രെയിനുകൾ രജിസ്റ്റർ ചെയ്യുക
I am an operator|ഞാൻ ഓപ്പറേറ്ററാണ്
Find crane work|ക്രെയിൻ ജോലി കണ്ടെത്തുക
Or fill the short form|അല്ലെങ്കിൽ ചെറിയ ഫോം പൂരിപ്പിക്കുക
Why Cranezo|എന്തുകൊണ്ട് Cranezo
Everything for steady crane work, in one app|സ്ഥിരം ക്രെയിൻ ജോലിക്ക് വേണ്ടതെല്ലാം ഒറ്റ ആപ്പിൽ
Jobs come to you|ജോലി നിങ്ങളെ തേടി വരും
Nearby customers send a request and your phone rings. Accept, and the job is yours.|അടുത്തുള്ള ഉപഭോക്താവ് അഭ്യർത്ഥിക്കുമ്പോൾ ഫോൺ മുഴങ്ങും. സ്വീകരിച്ചാൽ ജോലി നിങ്ങളുടേത്.
Clear payments|വ്യക്തമായ പേയ്‌മെന്റ്
Every job shows what the customer paid, the platform fee and your share. Owners and operators can see the full history.|ഓരോ ജോലിയിലും ഉപഭോക്താവ് അടച്ചത്, പ്ലാറ്റ്ഫോം ഫീസ്, നിങ്ങളുടെ വിഹിതം എന്നിവ കാണാം. ഉടമകൾക്കും ഓപ്പറേറ്റർമാർക്കും മുഴുവൻ ചരിത്രവും കാണാം.
Daily, monthly or per job|ദിവസം, മാസം അല്ലെങ്കിൽ ഓരോ ജോലിക്കും
Operators can be paid per job or a fixed monthly salary. Customers book by the hour, day or month.|ഓപ്പറേറ്റർക്ക് ഓരോ ജോലിക്കോ മാസ ശമ്പളമായോ നൽകാം. ഉപഭോക്താക്കൾ മണിക്കൂർ, ദിവസം, മാസം അടിസ്ഥാനത്തിൽ ബുക്ക് ചെയ്യുന്നു.
Live tracking|തത്സമയ ട്രാക്കിംഗ്
The customer watches the crane arrive on the map, so there are fewer calls and no confusion.|ക്രെയിൻ വരുന്നത് ഉപഭോക്താവ് മാപ്പിൽ കാണുന്നതിനാൽ വിളികൾ കുറയും, ആശയക്കുഴപ്പമില്ല.
Verified and safe|പരിശോധിച്ചതും സുരക്ഷിതവും
Cranes and operators are checked before they work, and every operator reads the safety rules in their own language.|ജോലിക്ക് മുമ്പ് ക്രെയിനും ഓപ്പറേറ്ററും പരിശോധിക്കും, ഓരോ ഓപ്പറേറ്ററും സുരക്ഷാ നിയമങ്ങൾ സ്വന്തം ഭാഷയിൽ വായിക്കും.
In your language|നിങ്ങളുടെ ഭാഷയിൽ
The Cranezo app works in English, Hindi, Telugu, Tamil, Kannada and Malayalam.|Cranezo ആപ്പ് ഇംഗ്ലീഷ്, ഹിന്ദി, തെലുങ്ക്, തമിഴ്, കന്നഡ, മലയാളം ഭാഷകളിൽ പ്രവർത്തിക്കുന്നു.
How it works|ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു
Three simple steps|മൂന്ന് ലളിത ഘട്ടങ്ങൾ
Fill the short form|ചെറിയ ഫോം പൂരിപ്പിക്കൂ
One minute. Tell us about your cranes or your skills.|ഒരു മിനിറ്റ്. നിങ്ങളുടെ ക്രെയിനോ കഴിവുകളോ പറയൂ.
We call you|ഞങ്ങൾ വിളിക്കും
Our team talks to you and checks your details and documents.|ഞങ്ങളുടെ ടീം സംസാരിച്ച് വിവരങ്ങളും രേഖകളും പരിശോധിക്കും.
Start getting jobs|ജോലി ലഭിച്ചുതുടങ്ങും
Install the Cranezo app and take your first booking.|Cranezo ആപ്പ് ഇൻസ്റ്റാൾ ചെയ്ത് ആദ്യ ബുക്കിംഗ് എടുക്കൂ.
Registration|രജിസ്ട്രേഷൻ
Takes about one minute. Fields marked * are needed.|ഏകദേശം ഒരു മിനിറ്റ്. * അടയാളമുള്ളവ നിർബന്ധം.
I am|ഞാൻ
Crane Owner|ക്രെയിൻ ഉടമ
Crane Operator|ക്രെയിൻ ഓപ്പറേറ്റർ
Owner / Business name *|ഉടമ / സ്ഥാപനത്തിന്റെ പേര് *
Full name (as on your license / ID) *|മുഴുവൻ പേര് (ലൈസൻസ് / ID-യിലേതുപോലെ) *
Owner or company name|ഉടമയുടെ അല്ലെങ്കിൽ കമ്പനിയുടെ പേര്
Your full name|നിങ്ങളുടെ മുഴുവൻ പേര്
Mobile and WhatsApp number *|മൊബൈൽ, WhatsApp നമ്പർ *
10 digit number|10 അക്ക നമ്പർ
Base yard location and operating areas *|യാർഡ് സ്ഥലവും പ്രവർത്തന മേഖലകളും *
Current city / home location and work preference *|ഇപ്പോഴത്തെ നഗരം / വീട്, താൽപ്പര്യമുള്ള ജോലി *
Yard city, areas you serve|യാർഡ് നഗരം, സേവന മേഖലകൾ
City, daily or monthly jobs|നഗരം, ദിവസ അല്ലെങ്കിൽ മാസ ജോലി
Types of equipment you own *|നിങ്ങൾക്കുള്ള യന്ത്രങ്ങൾ *
Which other equipment?|മറ്റ് ഏത് യന്ത്രം?
Hydra Crane (12T / 14T / 15T)|ഹൈഡ്ര ക്രെയിൻ (12T / 14T / 15T)
Mobile / Telescopic Crane (20T - 50T+)|മൊബൈൽ / ടെലിസ്കോപ്പിക് ക്രെയിൻ (20T - 50T+)
Crawler / Lattice Boom Crane|ക്രോളർ / ലാറ്റിസ് ബൂം ക്രെയിൻ
Forklift / Boom Lift|ഫോർക്ക്‌ലിഫ്റ്റ് / ബൂം ലിഫ്റ്റ്
Flatbed / Low-Bed Trailer|ഫ്ലാറ്റ്ബെഡ് / ലോ-ബെഡ് ട്രെയിലർ
Other|മറ്റുള്ളവ
Total fleet count and crane models / tonnage *|ആകെ യന്ത്രങ്ങൾ, മോഡൽ / ടൺ *
Do you supply trained operators with your machines? *|യന്ത്രത്തിനൊപ്പം ഓപ്പറേറ്ററെ നൽകുമോ? *
Yes, machine with operator|അതെ, ഓപ്പറേറ്റർ സഹിതം
Machine only (dry lease)|യന്ത്രം മാത്രം
Both options available|രണ്ടും ലഭ്യം
Documents you can share (optional)|പങ്കിടാവുന്ന രേഖകൾ (ഓപ്ഷണൽ)
RC Book|RC ബുക്ക്
Crane Insurance Copy|ക്രെയിൻ ഇൻഷുറൻസ് പകർപ്പ്
Owner ID Proof|ഉടമയുടെ ID രേഖ
We will ask you to send clear photos on WhatsApp|വ്യക്തമായ ഫോട്ടോ WhatsApp-ൽ അയയ്ക്കാൻ ആവശ്യപ്പെടും
for quick verification.|വേഗത്തിലുള്ള പരിശോധനയ്ക്ക്.
Primary role *|പ്രധാന ജോലി *
Hydra Crane Operator|ഹൈഡ്ര ക്രെയിൻ ഓപ്പറേറ്റർ
Mobile / Telescopic Crane Operator|മൊബൈൽ / ടെലിസ്കോപ്പിക് ക്രെയിൻ ഓപ്പറേറ്റർ
Forklift / Trailer Operator|ഫോർക്ക്‌ലിഫ്റ്റ് / ട്രെയിലർ ഓപ്പറേറ്റർ
Rigger / Signalman / Helper|റിഗ്ഗർ / സിഗ്നൽമാൻ / ഹെൽപ്പർ
Crane models and tonnage you have worked on, and years of experience *|നിങ്ങൾ പ്രവർത്തിപ്പിച്ച ക്രെയിൻ മോഡൽ, ടൺ, അനുഭവ വർഷം *
License and certification status *|ലൈസൻസ്, സർട്ടിഫിക്കറ്റ് നില *
Valid HMV (Heavy Motor Vehicle) Driving License|സാധുവായ HMV (ഹെവി വെഹിക്കിൾ) ലൈസൻസ്
LMV License only|LMV ലൈസൻസ് മാത്രം
Certified Rigger / Safety Trained (No HMV license)|സർട്ടിഫൈഡ് റിഗ്ഗർ / സുരക്ഷാ പരിശീലനം (HMV ലൈസൻസ് ഇല്ല)
Trainee / Helper|ട്രെയിനി / ഹെൽപ്പർ
Driving License|ഡ്രൈവിംഗ് ലൈസൻസ്
Aadhaar / ID Proof|ആധാർ / ID രേഖ
Operator Certificate|ഓപ്പറേറ്റർ സർട്ടിഫിക്കറ്റ്
We will ask you to send a clear photo on WhatsApp|വ്യക്തമായ ഫോട്ടോ WhatsApp-ൽ അയയ്ക്കാൻ ആവശ്യപ്പെടും
Send my details|എന്റെ വിവരങ്ങൾ അയയ്ക്കുക
Sending…|അയയ്ക്കുന്നു…
Could not send. Please try again.|അയയ്ക്കാനായില്ല. വീണ്ടും ശ്രമിക്കൂ.
Thank you!|നന്ദി!
We received your details. Our team will call you on|വിവരങ്ങൾ ലഭിച്ചു. ഞങ്ങളുടെ ടീം ഈ നമ്പറിൽ വിളിക്കും:
In a hurry? Call or WhatsApp|തിരക്കുണ്ടോ? വിളിക്കുക അല്ലെങ്കിൽ WhatsApp ചെയ്യുക
Add another registration|മറ്റൊരു രജിസ്ട്രേഷൻ ചേർക്കുക
Book cranes. Run cranes. Get paid clearly.|ക്രെയിൻ ബുക്ക് ചെയ്യൂ. ഓടിക്കൂ. വ്യക്തമായി പണം നേടൂ.
Call / WhatsApp:|കോൾ / WhatsApp:
Delete Account|അക്കൗണ്ട് ഡിലീറ്റ്
Data & Privacy Control|ഡാറ്റയും സ്വകാര്യതയും
Delete your Cranezo account|നിങ്ങളുടെ Cranezo അക്കൗണ്ട് ഡിലീറ്റ് ചെയ്യുക
You can request permanent deletion of your Cranezo account and personal data at any time.|നിങ്ങളുടെ Cranezo അക്കൗണ്ടും സ്വകാര്യ വിവരങ്ങളും സ്ഥിരമായി ഡിലീറ്റ് ചെയ്യാൻ എപ്പോൾ വേണമെങ്കിലും ആവശ്യപ്പെടാം.
1. Submit Request|1. അഭ്യർത്ഥന അയയ്ക്കുക
Raise a “Delete my account” support ticket inside the Cranezo app, or submit the form below.|Cranezo ആപ്പിൽ “Delete my account” സപ്പോർട്ട് ടിക്കറ്റ് നൽകുക, അല്ലെങ്കിൽ താഴെയുള്ള ഫോം അയയ്ക്കുക.
2. OTP Verification|2. OTP പരിശോധന
Our support team confirms the deletion request using a one-time code sent to your registered mobile number.|രജിസ്റ്റർ ചെയ്ത മൊബൈലിലേക്ക് അയയ്ക്കുന്ന കോഡ് വഴി ഞങ്ങളുടെ ടീം അഭ്യർത്ഥന സ്ഥിരീകരിക്കും.
3. Deleted Within 30 Days|3. 30 ദിവസത്തിനകം ഡിലീറ്റ് ചെയ്യും
Personal profile, uploaded documents, crane listings, and notification tokens are permanently removed.|സ്വകാര്യ പ്രൊഫൈൽ, രേഖകൾ, ക്രെയിൻ ലിസ്റ്റ്, നോട്ടിഫിക്കേഷൻ ടോക്കൺ എന്നിവ സ്ഥിരമായി നീക്കും.
What is deleted|എന്തെല്ലാം ഡിലീറ്റ് ചെയ്യും
Your profile (name, mobile number, email, photo, address), uploaded documents (licence, ID, business papers), crane listings and photos, saved devices, push-notification tokens, and support messages.|നിങ്ങളുടെ പ്രൊഫൈൽ (പേര്, മൊബൈൽ, ഇമെയിൽ, ഫോട്ടോ, വിലാസം), രേഖകൾ (ലൈസൻസ്, ID, ബിസിനസ് രേഖകൾ), ക്രെയിൻ ലിസ്റ്റും ഫോട്ടോകളും, സേവ് ചെയ്ത ഉപകരണങ്ങൾ, നോട്ടിഫിക്കേഷൻ ടോക്കൺ, സപ്പോർട്ട് സന്ദേശങ്ങൾ.
What we may retain|എന്തെല്ലാം സൂക്ഷിച്ചേക്കാം
Booking, payment, invoice, and settlement records are retained as required by Indian tax and accounting law (without personal profile details where possible). Open safety complaints or disputes are retained until resolved.|ബുക്കിംഗ്, പേയ്‌മെന്റ്, ഇൻവോയ്സ്, സെറ്റിൽമെന്റ് രേഖകൾ ഇന്ത്യൻ നികുതി നിയമപ്രകാരം സൂക്ഷിക്കും (സാധ്യമെങ്കിൽ സ്വകാര്യ വിവരങ്ങളില്ലാതെ). തീർപ്പാകാത്ത പരാതികൾ പരിഹരിക്കും വരെ സൂക്ഷിക്കും.
Request account deletion|അക്കൗണ്ട് ഡിലീറ്റ് അഭ്യർത്ഥന
Finish or cancel any active booking and settle pending balances before submitting. Deletion cannot be undone.|അയയ്ക്കുംമുമ്പ് നിലവിലെ ബുക്കിംഗ് തീർക്കുകയോ റദ്ദാക്കുകയോ ചെയ്ത് കുടിശ്ശിക അടയ്ക്കുക. ഡിലീറ്റ് തിരിച്ചെടുക്കാനാവില്ല.
Registered mobile number|രജിസ്റ്റർ ചെയ്ത മൊബൈൽ നമ്പർ
Email|ഇമെയിൽ
Send Deletion Request|ഡിലീറ്റ് അഭ്യർത്ഥന അയയ്ക്കുക
Legal Documentation|നിയമ രേഖകൾ
Contents|ഉള്ളടക്കം
Loading document…|രേഖ തുറക്കുന്നു…
A mobile crane is mounted on a wheeled carrier, so it drives to your site on its own and starts lifting soon after it arrives. Its telescopic boom extends to the height you need.|മൊബൈൽ ക്രെയിൻ ചക്രങ്ങളുള്ള വാഹനത്തിലാണ്, അതിനാൽ സ്വയം സൈറ്റിലെത്തി വൈകാതെ പണി തുടങ്ങും. ഇതിന്റെ ബൂം ആവശ്യമായ ഉയരം വരെ നീളും.
It is the most common choice for building work and factory lifts, because one machine can handle many kinds of loads in a single shift.|ഒരു ഷിഫ്റ്റിൽ പലതരം ഭാരം കൈകാര്യം ചെയ്യാമെന്നതിനാൽ കെട്ടിട, ഫാക്ടറി ജോലികൾക്ക് ഏറ്റവും കൂടുതൽ തിരഞ്ഞെടുക്കുന്നത് ഇതാണ്.
Lifting columns, beams and trusses into place for sheds and buildings.|ഷെഡുകൾക്കും കെട്ടിടങ്ങൾക്കും തൂണും ബീമും ട്രസ്സും ഉയർത്തി ഉറപ്പിക്കൽ.
Precast work|പ്രീകാസ്റ്റ് ജോലി
Placing precast slabs, stairs and wall panels.|പ്രീകാസ്റ്റ് സ്ലാബ്, പടികൾ, ഭിത്തി പാനലുകൾ സ്ഥാപിക്കൽ.
Machinery shifting|യന്ത്രങ്ങൾ മാറ്റൽ
Unloading and placing generators, air-conditioning units and plant.|ജനറേറ്റർ, എസി യൂണിറ്റ്, പ്ലാന്റ് ഉപകരണങ്ങൾ ഇറക്കി സ്ഥാപിക്കൽ.
Drives to the site on normal roads|സാധാരണ റോഡിലൂടെ സൈറ്റിലെത്തും
Ready to lift in a short time|കുറഞ്ഞ സമയത്തിൽ സജ്ജം
Telescopic boom suits changing heights|ടെലിസ്കോപ്പിക് ബൂം പല ഉയരങ്ങൾക്കും ചേരും
Works for short jobs and long shifts|ചെറിയ ജോലിക്കും നീണ്ട ഷിഫ്റ്റിനും അനുയോജ്യം
Check that the road to the site is wide enough|സൈറ്റിലേക്കുള്ള റോഡിന് വേണ്ട വീതിയുണ്ടോ എന്ന് നോക്കുക
Keep level, firm ground for the outriggers|ഔട്ട്‌റിഗറിന് നിരപ്പായ ഉറച്ച നിലം ഒരുക്കുക
Note the heaviest load and how far it must reach|ഏറ്റവും ഭാരമുള്ള ലോഡും എത്തേണ്ട ദൂരവും കുറിച്ചുവയ്ക്കുക
Look for power lines near the lifting area|ഉയർത്തുന്ന സ്ഥലത്തിനടുത്ത് വൈദ്യുത ലൈൻ ഉണ്ടോ എന്ന് നോക്കുക
What is a mobile crane best for?|മൊബൈൽ ക്രെയിൻ ഏതിനാണ് ഏറ്റവും നല്ലത്?
Medium to heavy lifts on sites with good road access, such as steel erection, precast slabs and heavy equipment.|നല്ല റോഡുള്ള സൈറ്റുകളിൽ സ്റ്റീൽ ഘടന, പ്രീകാസ്റ്റ് സ്ലാബ്, ഭാരമുള്ള ഉപകരണങ്ങൾ പോലുള്ള ഇടത്തരം മുതൽ ഭാരിച്ച ജോലികൾക്ക്.
How much space does it need?|എത്ര സ്ഥലം വേണം?
It needs level, firm ground wide enough to open its outriggers fully. Tell the owner about narrow access before booking.|ഔട്ട്‌റിഗർ മുഴുവൻ വിടർത്താൻ നിരപ്പായ ഉറച്ച സ്ഥലം വേണം. വഴി ഇടുങ്ങിയതാണെങ്കിൽ ബുക്ക് ചെയ്യുംമുമ്പ് ഉടമയോട് പറയുക.
A tower crane stands on a fixed base with a tall mast and a long horizontal arm. It stays on the site for the length of the project and covers a wide working circle.|ടവർ ക്രെയിൻ സ്ഥിര അടിത്തറയിൽ ഉയരമുള്ള തൂണും നീണ്ട കൈയുമായി നിൽക്കുന്നു. പ്രോജക്ട് തീരുംവരെ സൈറ്റിൽ തുടർന്ന് വലിയ വൃത്തത്തിൽ പ്രവർത്തിക്കും.
It is used where materials must be lifted to great heights every day, such as multi-storey residential and commercial buildings.|ബഹുനില പാർപ്പിട, വാണിജ്യ കെട്ടിടങ്ങൾ പോലെ ദിവസവും വലിയ ഉയരത്തിലേക്ക് സാധനം ഉയർത്തേണ്ടിടത്ത് ഉപയോഗിക്കുന്നു.
High-rise construction|ബഹുനില നിർമ്മാണം
Moving concrete, steel and formwork to upper floors.|കോൺക്രീറ്റ്, സ്റ്റീൽ, ഷട്ടറിംഗ് എന്നിവ മുകൾ നിലകളിൽ എത്തിക്കൽ.
Commercial buildings|വാണിജ്യ കെട്ടിടങ്ങൾ
Serving large floor plates from one fixed position.|ഒരിടത്തുനിന്ന് വലിയ ഫ്ലോർ വിസ്തൃതിയിൽ ജോലി.
Long projects|ദീർഘ പ്രോജക്ടുകൾ
Daily lifting over many months.|മാസങ്ങളോളം ദിവസവും ലിഫ്റ്റിംഗ്.
Reaches heights other cranes cannot|മറ്റ് ക്രെയിനുകൾ എത്താത്ത ഉയരത്തിൽ എത്തും
Takes very little ground space once erected|സ്ഥാപിച്ചാൽ വളരെ കുറച്ച് സ്ഥലം മതി
Covers a large area from one spot|ഒരിടത്തുനിന്ന് വലിയ ഭാഗം കവർ ചെയ്യും
Good value for long projects|ദീർഘ പ്രോജക്ടുകൾക്ക് ലാഭകരം
A foundation designed for the crane is needed|ക്രെയിനിനായി രൂപകൽപ്പന ചെയ്ത അടിത്തറ വേണം
Plan time to erect and dismantle it|സ്ഥാപിക്കാനും അഴിക്കാനും സമയം കണക്കാക്കുക
Check height permissions for your area|നിങ്ങളുടെ പ്രദേശത്തെ ഉയര അനുമതി പരിശോധിക്കുക
Make sure the arm can swing safely over the surroundings|ചുറ്റുപാടിനു മുകളിലൂടെ കൈ സുരക്ഷിതമായി തിരിയുമെന്ന് ഉറപ്പാക്കുക
Can a tower crane be hired for one day?|ടവർ ക്രെയിൻ ഒരു ദിവസത്തേക്ക് കിട്ടുമോ?
Usually not. It has to be erected on a foundation, so it is hired for weeks or months. For a one-day lift choose a mobile crane.|സാധാരണ ഇല്ല. അടിത്തറയിൽ സ്ഥാപിക്കേണ്ടതിനാൽ ആഴ്ചകളിലേക്കോ മാസങ്ങളിലേക്കോ ആണ് നൽകുക. ഒരു ദിവസത്തെ ജോലിക്ക് മൊബൈൽ ക്രെയിൻ എടുക്കുക.
What does it need on site?|സൈറ്റിൽ എന്തൊക്കെ വേണം?
A prepared foundation, a power supply and enough room for erection.|തയ്യാറാക്കിയ അടിത്തറ, വൈദ്യുതി, സ്ഥാപിക്കാനുള്ള സ്ഥലം.
A crawler crane moves on steel tracks instead of tyres. The tracks spread its weight over a large area, so it stays stable on soft ground while lifting very heavy loads.|ക്രോളർ ക്രെയിൻ ടയറിനു പകരം ഉരുക്ക് ട്രാക്കിലാണ് നീങ്ങുന്നത്. ഭാരം വലിയ ഭാഗത്ത് പരക്കുന്നതിനാൽ മൃദുവായ നിലത്തും അതിഭാരം ഉയർത്തുമ്പോൾ ഉറച്ചുനിൽക്കും.
It is brought to the site on trailers and is used for bridges, power plants and other heavy engineering work.|ട്രെയിലറിൽ സൈറ്റിൽ എത്തിക്കുന്നു, പാലം, പവർ പ്ലാന്റ് തുടങ്ങിയ ഭാരിച്ച എൻജിനീയറിംഗ് ജോലികൾക്ക് ഉപയോഗിക്കുന്നു.
Bridge work|പാലം പണി
Placing girders and deck sections.|ഗർഡറുകളും ഡെക്ക് ഭാഗങ്ങളും സ്ഥാപിക്കൽ.
Power and industry|വൈദ്യുതിയും വ്യവസായവും
Lifting boilers, turbines and large structural parts.|ബോയിലർ, ടർബൈൻ, വലിയ ഘടനാ ഭാഗങ്ങൾ ഉയർത്തൽ.
Foundation work|അടിത്തറ പണി
Supporting piling and heavy ground works.|പൈലിംഗിനും ഭാരിച്ച മണ്ണുപണിക്കും സഹായം.
Very high lifting capacity|വളരെ ഉയർന്ന ശേഷി
Stable on soft or uneven soil|മൃദുവായതോ നിരപ്പില്ലാത്തതോ ആയ മണ്ണിൽ സ്ഥിരത
Can move on site while set up|സജ്ജമാക്കിയ നിലയിൽ തന്നെ സൈറ്റിൽ നീങ്ങാം
Suited to long, heavy projects|ദീർഘവും ഭാരിച്ചതുമായ പ്രോജക്ടുകൾക്ക് അനുയോജ്യം
Plan transport by trailer to and from the site|ട്രെയിലറിൽ കൊണ്ടുവരാനും തിരികെ കൊണ്ടുപോകാനും ആസൂത്രണം ചെയ്യുക
Allow time and space for assembly|കൂട്ടിയോജിപ്പിക്കാൻ സമയവും സ്ഥലവും വയ്ക്കുക
Check the ground strength under the tracks|ട്രാക്കിനടിയിലെ നിലത്തിന്റെ ഉറപ്പ് പരിശോധിക്കുക
Prepare a lift plan for very heavy loads|അതിഭാരത്തിന് ലിഫ്റ്റ് പ്ലാൻ തയ്യാറാക്കുക
How does a crawler crane reach the site?|ക്രോളർ ക്രെയിൻ എങ്ങനെ സൈറ്റിൽ എത്തും?
It travels on low-bed trailers and is assembled at the site, so include that time in your plan.|ലോ-ബെഡ് ട്രെയിലറിൽ എത്തിച്ച് സൈറ്റിൽ കൂട്ടിയോജിപ്പിക്കും, ആ സമയവും കണക്കിലെടുക്കുക.
When should I choose it?|എപ്പോഴാണ് ഇത് തിരഞ്ഞെടുക്കേണ്ടത്?
When the load is very heavy or the ground is too soft for a wheeled crane.|ഭാരം വളരെ കൂടുതലോ ചക്ര ക്രെയിനിന് നിലം വളരെ മൃദുവോ ആകുമ്പോൾ.
A truck crane is a crane fitted on a truck. It travels at road speed, sets up in minutes and moves to the next job the same day.|ട്രക്കിൽ ഘടിപ്പിച്ച ക്രെയിനാണ് ട്രക്ക് ക്രെയിൻ. റോഡ് വേഗത്തിൽ സഞ്ചരിച്ച്, മിനിറ്റുകളിൽ സജ്ജമായി, അതേ ദിവസം അടുത്ത ജോലിക്ക് പോകും.
It is a practical choice for short lifts at several places.|പല സ്ഥലങ്ങളിലെ ചെറിയ ജോലികൾക്ക് പ്രായോഗികമായ തിരഞ്ഞെടുപ്പ്.
Utility work|പൊതു സേവന ജോലി
Replacing transformers and poles.|ട്രാൻസ്ഫോർമറും പോസ്റ്റും മാറ്റൽ.
Telecom|ടെലികോം
Lifting equipment on telecom sites.|ടെലികോം സൈറ്റുകളിൽ ഉപകരണങ്ങൾ ഉയർത്തൽ.
Loading and unloading|കയറ്റലും ഇറക്കലും
Moving materials between yards and sites.|യാർഡിനും സൈറ്റിനുമിടയിൽ സാധനം നീക്കൽ.
Fast to arrive and set up|വേഗം എത്തി സജ്ജമാകും
Moves between sites easily|സൈറ്റുകൾക്കിടയിൽ എളുപ്പം നീങ്ങും
Economical for short jobs|ചെറിയ ജോലികൾക്ക് ലാഭകരം
Works well on city roads and highways|നഗര റോഡിലും ഹൈവേയിലും നന്നായി പ്രവർത്തിക്കും
Confirm parking space next to the lifting point|ഉയർത്തുന്നിടത്തിനടുത്ത് പാർക്കിംഗ് ഉറപ്പാക്കുക
Check overhead wires|മുകളിലൂടെയുള്ള കമ്പികൾ പരിശോധിക്കുക
Know the weight of the load|ലോഡിന്റെ ഭാരം അറിഞ്ഞിരിക്കുക
Tell the owner if there is more than one site|ഒന്നിലധികം സൈറ്റുണ്ടെങ്കിൽ ഉടമയോട് പറയുക
Is it good for several small jobs in one day?|ഒരു ദിവസം പല ചെറിയ ജോലികൾക്ക് ഇത് നല്ലതാണോ?
Yes. It drives between sites on its own, so one booking can cover nearby jobs.|അതെ. സ്വയം ഓടിയെത്തുന്നതിനാൽ ഒറ്റ ബുക്കിംഗിൽ അടുത്തടുത്ത ജോലികൾ തീർക്കാം.
What loads can it handle?|എത്ര ഭാരം കൈകാര്യം ചെയ്യും?
It suits light to medium loads. For very heavy loads choose a mobile or crawler crane.|ലഘു മുതൽ ഇടത്തരം ഭാരത്തിന് അനുയോജ്യം. അതിഭാരത്തിന് മൊബൈൽ അല്ലെങ്കിൽ ക്രോളർ ക്രെയിൻ എടുക്കുക.
A pick and carry crane lifts a load and drives with it. It is compact and turns in tight spaces, so it works well inside factories, sheds and yards.|പിക്ക് & ക്യാരി ക്രെയിൻ ഭാരം ഉയർത്തി അതുമായി ഓടും. ചെറുതും ഇടുങ്ങിയിടത്ത് തിരിയുന്നതുമായതിനാൽ ഫാക്ടറി, ഷെഡ്, യാർഡ് എന്നിവയ്ക്കുള്ളിൽ നന്നായി പ്രവർത്തിക്കും.
It does not need outriggers, which saves time when there are many short moves.|ഔട്ട്‌റിഗർ വേണ്ട, അതിനാൽ പല ചെറിയ നീക്കങ്ങളിൽ സമയം ലാഭം.
Factories|ഫാക്ടറികൾ
Moving machines and dies between bays.|വിഭാഗങ്ങൾക്കിടയിൽ യന്ത്രങ്ങളും ഡൈകളും നീക്കൽ.
Warehouses|ഗോഡൗണുകൾ
Loading and unloading trucks.|ട്രക്കുകളിൽ കയറ്റലും ഇറക്കലും.
Fabrication yards|ഫാബ്രിക്കേഷൻ യാർഡുകൾ
Carrying steel sections across the yard.|യാർഡിൽ സ്റ്റീൽ ഭാഗങ്ങൾ കൊണ്ടുപോകൽ.
Drives while carrying the load|ഭാരവുമായി ഓടും
Fits narrow lanes and sheds|ഇടുങ്ങിയ വഴിയിലും ഷെഡിലും കടക്കും
Ready in a few minutes|ഏതാനും മിനിറ്റിൽ സജ്ജം
Low cost for frequent small lifts|അടിക്കടിയുള്ള ചെറിയ ലിഫ്റ്റിന് കുറഞ്ഞ ചെലവ്
Check door and roof height|വാതിലിന്റെയും മേൽക്കൂരയുടെയും ഉയരം പരിശോധിക്കുക
Keep the travel path level and clear|പോകുന്ന വഴി നിരപ്പായും തടസ്സമില്ലാതെയും വയ്ക്കുക
Know the weight of the heaviest piece|ഏറ്റവും ഭാരമുള്ള വസ്തുവിന്റെ ഭാരം അറിഞ്ഞിരിക്കുക
Plan how far the load has to move|ലോഡ് എത്ര ദൂരം നീക്കണമെന്ന് കണക്കാക്കുക
Can it work indoors?|കെട്ടിടത്തിനുള്ളിൽ പ്രവർത്തിക്കുമോ?
Often yes, if the doors and roof are high enough. Share the measurements with the owner.|വാതിലിനും മേൽക്കൂരയ്ക്കും ഉയരമുണ്ടെങ്കിൽ മിക്കപ്പോഴും സാധിക്കും. അളവുകൾ ഉടമയ്ക്ക് നൽകുക.
Can it lift to upper floors?|മുകൾ നിലകളിലേക്ക് ഉയർത്തുമോ?
It has a short reach. For height choose a mobile or tower crane.|ഇതിന് എത്തൽ കുറവാണ്. ഉയരത്തിന് മൊബൈൽ അല്ലെങ്കിൽ ടവർ ക്രെയിൻ എടുക്കുക.
A rough terrain crane has four-wheel drive and large tyres made for mud, slopes and unfinished ground.|റഫ് ടെറൈൻ ക്രെയിനിന് ചെളി, ചരിവ്, പണിതീരാത്ത നിലം എന്നിവയ്ക്കുള്ള ഫോർ വീൽ ഡ്രൈവും വലിയ ടയറുകളുമുണ്ട്.
It is used on project sites where an ordinary road crane would get stuck.|സാധാരണ ക്രെയിൻ കുടുങ്ങിപ്പോകുന്ന സൈറ്റുകളിൽ ഉപയോഗിക്കുന്നു.
Infrastructure sites|നിർമ്മാണ സൈറ്റുകൾ
Lifting before roads are paved.|റോഡ് ടാർ ചെയ്യുംമുമ്പേ ലിഫ്റ്റിംഗ്.
Pipelines|പൈപ്പ്‌ലൈനുകൾ
Placing pipes along rough routes.|ദുർഘട വഴികളിൽ പൈപ്പ് സ്ഥാപിക്കൽ.
Wet season work|മഴക്കാല ജോലി
Keeping a job moving on muddy ground.|ചെളിനിലത്തും ജോലി മുടങ്ങാതെ.
Moves on mud and slopes|ചെളിയിലും ചരിവിലും നീങ്ങും
Compact for its lifting power|ശേഷിക്ക് ആനുപാതികമായി ചെറിയ വലുപ്പം
Quick to set up on site|സൈറ്റിൽ വേഗം സജ്ജമാകും
Steers easily in small areas|ചെറിയ സ്ഥലത്തും എളുപ്പം തിരിയും
It may need a trailer for long road journeys|ദീർഘ യാത്രയ്ക്ക് ട്രെയിലർ വേണ്ടിവന്നേക്കാം
Choose firm spots for the outriggers|ഔട്ട്‌റിഗറിന് ഉറച്ച സ്ഥലം തിരഞ്ഞെടുക്കുക
Tell the owner about steep slopes|കുത്തനെയുള്ള ചരിവുണ്ടെങ്കിൽ ഉടമയോട് പറയുക
Keep the approach clear of deep trenches|വഴിയിൽ ആഴമുള്ള കുഴികൾ ഇല്ലെന്ന് ഉറപ്പാക്കുക
Can it drive on highways?|ഹൈവേയിൽ ഓടുമോ?
It is built for site ground. For long distances it is usually carried on a trailer.|ഇത് സൈറ്റിലെ നിലത്തിനുള്ളതാണ്. ദീർഘദൂരം സാധാരണ ട്രെയിലറിലാണ് കൊണ്ടുപോകുക.
When is it needed?|എപ്പോഴാണ് ഇത് വേണ്ടത്?
When the approach or working area is unpaved, sloped or wet.|വഴിയോ ജോലിസ്ഥലമോ ടാർ ചെയ്യാത്തതോ ചരിഞ്ഞതോ നനഞ്ഞതോ ആകുമ്പോൾ.
An all terrain crane travels fast on highways and can also work on rough ground. Several axles with all-wheel steering let a large machine move in limited space.|ഓൾ ടെറൈൻ ക്രെയിൻ ഹൈവേയിൽ വേഗത്തിൽ സഞ്ചരിക്കും, ദുർഘട നിലത്തും പ്രവർത്തിക്കും. പല ആക്സിലുകളും എല്ലാ വീലിലും സ്റ്റിയറിംഗും ഉള്ളതിനാൽ വലിയ യന്ത്രം കുറഞ്ഞ സ്ഥലത്ത് നീങ്ങും.
It is chosen for the biggest industrial and infrastructure lifts.|ഏറ്റവും വലിയ വ്യവസായ, അടിസ്ഥാന സൗകര്യ ലിഫ്റ്റുകൾക്കാണ് ഇത് തിരഞ്ഞെടുക്കുന്നത്.
Wind energy|കാറ്റിൽ നിന്നുള്ള ഊർജം
Lifting tower sections and turbine parts.|ടവർ ഭാഗങ്ങളും ടർബൈൻ ഭാഗങ്ങളും ഉയർത്തൽ.
Placing large vessels and equipment.|വലിയ ടാങ്കുകളും ഉപകരണങ്ങളും സ്ഥാപിക്കൽ.
Metro and flyovers|മെട്രോയും മേൽപ്പാലവും
Positioning heavy segments.|ഭാരമേറിയ സെഗ്മെന്റുകൾ സ്ഥാപിക്കൽ.
Highway travel with off-road ability|ഹൈവേ യാത്രയും ഓഫ്-റോഡ് ശേഷിയും
Very high capacity and long reach|വളരെ ഉയർന്ന ശേഷിയും നീണ്ട എത്തലും
Precise control for critical lifts|നിർണായക ലിഫ്റ്റുകൾക്ക് കൃത്യമായ നിയന്ത്രണം
No separate trailer for the crane itself|ക്രെയിനിന് പ്രത്യേക ട്രെയിലർ വേണ്ട
Check route permissions for a heavy vehicle|ഭാര വാഹനത്തിനുള്ള റൂട്ട് അനുമതി പരിശോധിക്കുക
Prepare firm ground for the outriggers|ഔട്ട്‌റിഗറിന് ഉറച്ച നിലം ഒരുക്കുക
Make a lift plan with weights and radius|ഭാരവും റേഡിയസും ചേർത്ത് ലിഫ്റ്റ് പ്ലാൻ തയ്യാറാക്കുക
Book early because few machines are available|യന്ത്രങ്ങൾ കുറവായതിനാൽ നേരത്തേ ബുക്ക് ചെയ്യുക
How is it different from a mobile crane?|ഇത് മൊബൈൽ ക്രെയിനിൽ നിന്ന് എങ്ങനെ വ്യത്യസ്തം?
It carries heavier loads, reaches further and copes better with rough ground.|കൂടുതൽ ഭാരം ഉയർത്തും, കൂടുതൽ ദൂരം എത്തും, ദുർഘട നിലം നന്നായി കൈകാര്യം ചെയ്യും.
How early should I book?|എത്ര നേരത്തേ ബുക്ക് ചെയ്യണം?
As early as you can, especially for multi-day lifts.|കഴിയുന്നത്ര നേരത്തേ, പ്രത്യേകിച്ച് പല ദിവസത്തെ ജോലികൾക്ക്.
`;

export const lines = new Map(LINES.trim().split('\n').map((line) => line.trim().split('|')));

// text with a number or a name in it
export const patterns = [
  [/^Up to (.+)$/, (m) => `${m[1]} വരെ`],
  [/^Under (\d+) min$/, (m) => `${m[1]} മിനിറ്റിൽ താഴെ`],
  [/^([\d–-]+) min$/, (m) => `${m[1]} മിനിറ്റ്`],
];

// the large heading on the home page, word by word
export const headline = ['ശരിയായ', 'ക്രെയിൻ,', 'കൃത്യ', 'സമയത്ത്', 'ബുക്ക് ചെയ്യൂ.'];
