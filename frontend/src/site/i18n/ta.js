// Tamil text of the public website. One line each: English|Tamil.
// The English must be exactly what the page shows. A line that is missing simply stays in English.
const LINES = `
Home|முகப்பு
About|எங்களைப் பற்றி
Services|சேவைகள்
All Services|அனைத்துச் சேவைகள்
Every crane in detail|ஒவ்வொரு கிரேனும் விரிவாக
Crane Types & Specs|கிரேன் வகைகளும் விவரங்களும்
Capacity, reach and terrain|திறன், எட்டும் தூரம், நிலம்
How It Works|இது எப்படி வேலை செய்கிறது
Request to receipt in 4 steps|கோரிக்கை முதல் ரசீது வரை 4 படிகள்
Pricing|விலை
Hourly, daily and monthly|மணி, நாள், மாத அடிப்படையில்
Benefits for Everyone|அனைவருக்கும் பயன்கள்
Customers, owners, operators|வாடிக்கையாளர், உரிமையாளர், ஆபரேட்டர்
Mobile Crane|மொபைல் கிரேன்
Tower Crane|டவர் கிரேன்
Crawler Crane|கிராலர் கிரேன்
Truck Crane|டிரக் கிரேன்
Pick & Carry Crane|பிக் & கேரி கிரேன்
Rough Terrain Crane|ரஃப் டெரெய்ன் கிரேன்
All Terrain Crane|ஆல் டெரெய்ன் கிரேன்
Contact|தொடர்பு
Join the Crew|எங்களுடன் சேருங்கள்
Download App|செயலியைப் பதிவிறக்கு
Download the App|செயலியைப் பதிவிறக்கவும்
Coming soon on|விரைவில் வருகிறது
Fast. Reliable. Verified Operators.|வேகம். நம்பகம். சரிபார்த்த ஆபரேட்டர்கள்.
Register as Owner|உரிமையாளராகப் பதிவு
Register as Operator|ஆபரேட்டராகப் பதிவு
Location|இடம்
Crane Type|கிரேன் வகை
Date|தேதி
Pick a date|தேதியைத் தேர்ந்தெடு
Find a Crane|கிரேன் தேடு
Crane Categories|கிரேன் பிரிவுகள்
Verified Operators|சரிபார்த்த ஆபரேட்டர்கள்
6 App Languages|செயலியில் 6 மொழிகள்
Live GPS|நேரடி GPS
Real-Time Tracking|நேரடிக் கண்காணிப்பு
Our Services|எங்கள் சேவைகள்
A crane for every kind of job|ஒவ்வொரு வேலைக்கும் ஒரு கிரேன்
Seven crane types, from a quick yard lift to the heaviest bridge girder.|ஏழு வகை கிரேன்கள், சிறு யார்டு வேலை முதல் கனமான பாலத் தூண் வரை.
Road-ready · Quick setup|சாலைக்குத் தயார் · விரைவு அமைப்பு
Mounted on a multi-axle carrier for rapid highway arrival. The all-round choice for urban buildings and industrial lifts.|பல அச்சு வாகனத்தில் பொருத்தப்பட்டு நெடுஞ்சாலையில் விரைவாக வரும். நகரக் கட்டடங்களுக்கும் தொழிற்சாலை வேலைகளுக்கும் ஏற்றது.
Capacity|திறன்
Max reach|அதிகபட்ச எட்டு
Reach|எட்டும் தூரம்
Terrain|நிலம்
Setup time|அமைக்கும் நேரம்
Paved & Site Roads|தார் மற்றும் தளச் சாலைகள்
Steel erection|இரும்புக் கட்டமைப்பு
Precast slabs|முன்வார்ப்புப் பலகைகள்
HVAC & DG sets|AC மற்றும் ஜெனரேட்டர்
Book this crane|இந்தக் கிரேனை முன்பதிவு செய்
From request to finished job in four clear steps|கோரிக்கை முதல் வேலை முடிவு வரை நான்கு எளிய படிகள்
Submit Your Request|கோரிக்கையை அனுப்புங்கள்
Choose crane type, tonnage, site pin and time.|கிரேன் வகை, டன், தள இடம், நேரம் தேர்ந்தெடுங்கள்.
Get Confirmation|உறுதி பெறுங்கள்
Nearby verified owners respond fast with clear rates.|அருகிலுள்ள சரிபார்த்த உரிமையாளர்கள் தெளிவான விலையுடன் விரைவாகப் பதிலளிப்பார்கள்.
Track Progress|முன்னேற்றத்தைக் கண்காணியுங்கள்
Follow your crane live on the map to your site.|உங்கள் தளத்திற்கு வரும் கிரேனை வரைபடத்தில் நேரடியாகப் பாருங்கள்.
Job Completed|வேலை முடிந்தது
Close safely with OTP & get your digital receipt.|OTP மூலம் பாதுகாப்பாக முடித்து டிஜிட்டல் ரசீது பெறுங்கள்.
Step|படி
Helpful capacity notes guide you before you send.|அனுப்பும் முன் திறன் பற்றிய குறிப்புகள் உதவும்.
See full upfront breakdown and pay a small advance online.|முழு விலை விவரத்தை முன்பே பார்த்து, சிறு முன்பணத்தை ஆன்லைனில் செலுத்துங்கள்.
Real-time GPS ETA keeps your site team ready.|GPS வருகை நேரம் உங்கள் குழுவைத் தயாராக வைக்கும்.
Pay the balance online and download your invoice.|மீதியை ஆன்லைனில் செலுத்தி விலைப்பட்டியலைப் பதிவிறக்குங்கள்.
Transparent & Fair Pricing|வெளிப்படையான, நியாயமான விலை
No hidden charges. Owners set clear rates upfront and you see the full breakdown before booking.|மறைவான கட்டணம் இல்லை. உரிமையாளர்கள் விலையை முன்பே சொல்வார்கள், முன்பதிவுக்கு முன் முழு விவரம் தெரியும்.
Hourly Booking|மணிநேர முன்பதிவு
Owner Rate|உரிமையாளர் விலை
/ hour|/ மணி
Best for quick urban lifts, unloading, and short utility jobs.|நகரில் விரைவான தூக்குதல், இறக்குதல், குறுகிய வேலைகளுக்கு ஏற்றது.
Verified operator included|சரிபார்த்த ஆபரேட்டர் உண்டு
Upfront mobilization & distance fee|வருகை, தூரக் கட்டணம் முன்பே தெரியும்
Minimum hours set clearly by owner|குறைந்தபட்ச மணிநேரம் உரிமையாளர் தெளிவாக நிர்ணயிப்பார்
Digital receipt & OTP job closure|டிஜிட்டல் ரசீது, OTP மூலம் வேலை முடிப்பு
Check Hourly Cranes|மணிநேர கிரேன்களைப் பார்
Most Popular|மிகவும் பிரபலம்
Daily Booking|தினசரி முன்பதிவு
Clear Estimate|தெளிவான மதிப்பீடு
/ day|/ நாள்
Ideal for full-shift construction, steel erection, and slab work.|முழு ஷிப்ட் கட்டுமானம், இரும்பு, பலகை வேலைகளுக்கு ஏற்றது.
Verified crane & HMV operator|சரிபார்த்த கிரேன் & HMV ஆபரேட்டர்
All taxes & extras shown upfront|அனைத்து வரிகளும் கூடுதல் கட்டணங்களும் முன்பே தெரியும்
Live GPS tracking to your site|உங்கள் தளம் வரை நேரடி GPS கண்காணிப்பு
Pay small advance via UPI or card|UPI அல்லது கார்டில் சிறு முன்பணம்
Book Daily Shift|தினசரி ஷிப்ட் முன்பதிவு
Long Term|நீண்ட காலம்
Fleet Quote|பல கிரேன் விலைக்கோரிக்கை
/ month|/ மாதம்
Built for infrastructure, factories, and multi-month high-rise sites.|உள்கட்டமைப்பு, தொழிற்சாலை, பல மாத உயர் கட்டடத் தளங்களுக்கு.
Dedicated verified operator|உங்களுக்கான தனி ஆபரேட்டர்
Owner-managed maintenance support|பராமரிப்பு உரிமையாளர் பொறுப்பு
Flexible weekly or monthly terms|வார அல்லது மாத அடிப்படையில் நெகிழ்வான விதிமுறைகள்
Complete billing & ledger history|முழு பில் மற்றும் கணக்குப் பதிவு
Request Fleet Quote|விலைக்கோரிக்கை அனுப்பு
4 Hours|4 மணி நேரம்
8 Hours (Full Day)|8 மணி நேரம் (முழு நாள்)
Weekly / Monthly|வாரம் / மாதம்
Who It's For|இது யாருக்கு
One app, built around the three people behind every lift.|ஒரே செயலி, ஒவ்வொரு தூக்குதலுக்கும் பின்னால் உள்ள மூவருக்காக.
Customers|வாடிக்கையாளர்கள்
For Customers|வாடிக்கையாளர்களுக்கு
Book verified cranes easily and get your lift done on time.|சரிபார்த்த கிரேன்களை எளிதாக முன்பதிவு செய்து வேலையை நேரத்தில் முடியுங்கள்.
Quick booking across 7 specialized crane categories|7 வகை கிரேன்களில் விரைவு முன்பதிவு
Live GPS tracking from owner yard to your site|உரிமையாளர் யார்டு முதல் உங்கள் தளம் வரை நேரடி GPS
Upfront estimate & safe online payment via UPI or card|முன்மதிப்பீடு & UPI / கார்டு மூலம் பாதுகாப்பான கட்டணம்
OTP job completion & instant digital receipts|OTP மூலம் வேலை முடிப்பு & உடனடி டிஜிட்டல் ரசீது
Crane Owners|கிரேன் உரிமையாளர்கள்
For Crane Owners|கிரேன் உரிமையாளர்களுக்கு
First month free—receive nearby job requests and manage your fleet.|முதல் மாதம் இலவசம் — அருகிலுள்ள வேலைகளைப் பெற்று உங்கள் கிரேன்களை நிர்வகியுங்கள்.
Instant job alerts from verified sites near your yard|உங்கள் யார்டுக்கு அருகிலுள்ள தளங்களிலிருந்து உடனடி வேலை அறிவிப்பு
Set your own hourly, daily, or monthly rates|மணி, நாள், மாத விலையை நீங்களே நிர்ணயியுங்கள்
Assign verified operators & track live job status|ஆபரேட்டரை ஒதுக்கி வேலை நிலையை நேரடியாகக் கண்காணியுங்கள்
Clear earnings, advances & settlement ledger|வருமானம், முன்பணம், கணக்குத் தீர்வு தெளிவாக
Register Your Fleet|உங்கள் கிரேன்களைப் பதிவு செய்யுங்கள்
Operators|ஆபரேட்டர்கள்
For Operators|ஆபரேட்டர்களுக்கு
Receive dispatched jobs, navigate to sites, and track every payout.|வேலைகளைப் பெற்று, தளத்திற்கு வழி கண்டு, ஒவ்வொரு ஊதியத்தையும் கண்காணியுங்கள்.
Get direct job assignments from your fleet owner|உங்கள் உரிமையாளரிடமிருந்து நேரடியாக வேலை பெறுங்கள்
Turn-by-turn site navigation & step-by-step check-in|தளத்திற்கு வழிகாட்டுதலும் படிப்படியான வருகைப் பதிவும்
Keep HMV licence, safety checklists & ID verified|HMV உரிமம், பாதுகாப்புப் பட்டியல், அடையாளச் சான்றைச் சரிபார்த்து வைத்திருங்கள்
App in 6 languages, including Hindi & Telugu|இந்தி, தெலுங்கு உட்பட 6 மொழிகளில் செயலி
Apply as Operator|ஆபரேட்டராக விண்ணப்பி
On the Go|பயணத்திலும்
Book Anytime,|எப்போது வேண்டுமானாலும்,
Anywhere|எங்கிருந்தும் முன்பதிவு
Our mobile app makes crane booking faster and clearer—from live GPS tracking to digital receipts in your own language.|எங்கள் செயலி கிரேன் முன்பதிவை வேகமாகவும் தெளிவாகவும் ஆக்குகிறது — நேரடி GPS முதல் டிஜிட்டல் ரசீது வரை, உங்கள் சொந்த மொழியில்.
Partner Registration|கூட்டாளர் பதிவு
Instant Booking|உடனடி முன்பதிவு
Request nearby verified cranes in seconds|சில வினாடிகளில் அருகிலுள்ள சரிபார்த்த கிரேனைக் கேளுங்கள்
Live Tracking|நேரடிக் கண்காணிப்பு
Follow your crane street-by-street on the map|வரைபடத்தில் உங்கள் கிரேனைத் தெருத்தெருவாகப் பின்தொடருங்கள்
OTP Job Closure|OTP மூலம் வேலை முடிப்பு
Confirm completion safely with a 4-digit code|4 இலக்கக் குறியீட்டில் பாதுகாப்பாக உறுதிசெய்யுங்கள்
Easy Payments|எளிய கட்டணம்
Pay via UPI, card or net banking with receipts|UPI, கார்டு, நெட் பேங்கிங் — ரசீதுடன்
Available in 6 languages|6 மொழிகளில் கிடைக்கும்
FAQ|கேள்வி-பதில்
Frequently Asked Questions|அடிக்கடி கேட்கப்படும் கேள்விகள்
Frequently asked questions|அடிக்கடி கேட்கப்படும் கேள்விகள்
How quickly can I get a crane?|கிரேன் எவ்வளவு விரைவில் கிடைக்கும்?
Your request goes to every suitable owner near your site at the same time, and the first owner who accepts gets the job. How soon the crane arrives depends on how close it is, and you can follow it live on the map.|உங்கள் கோரிக்கை தளத்திற்கு அருகிலுள்ள பொருத்தமான அனைத்து உரிமையாளர்களுக்கும் ஒரே நேரத்தில் செல்லும்; முதலில் ஏற்பவருக்கே வேலை. கிரேன் வரும் நேரம் தூரத்தைப் பொறுத்தது, வரைபடத்தில் நேரடியாகப் பார்க்கலாம்.
How is the price decided?|விலை எப்படித் தீர்மானிக்கப்படுகிறது?
The price is the crane hire for your hours or days, a distance charge when the site is far, any extra charges the owner has set, and taxes where they apply. You see the estimate before you send the request.|உங்கள் மணி அல்லது நாள் கிரேன் வாடகை, தளம் தொலைவில் இருந்தால் தூரக் கட்டணம், உரிமையாளரின் கூடுதல் கட்டணங்கள், பொருந்தும் வரிகள் சேர்ந்ததே விலை. கோரிக்கை அனுப்பும் முன் மதிப்பீடு தெரியும்.
Do I have to pay in advance?|முன்பணம் செலுத்த வேண்டுமா?
Once an owner accepts, you pay a small advance online to confirm the booking. You pay the rest after the job is done.|உரிமையாளர் ஏற்றதும், முன்பதிவை உறுதிசெய்யச் சிறு முன்பணத்தை ஆன்லைனில் செலுத்துவீர்கள். மீதி வேலை முடிந்த பிறகு.
Are the operators trained and checked?|ஆபரேட்டர்கள் பயிற்சி பெற்றுச் சரிபார்க்கப்பட்டவர்களா?
Yes. Operators upload their licence and ID, and our team verifies them before they can take any job.|ஆம். ஆபரேட்டர்கள் உரிமமும் அடையாளச் சான்றும் பதிவேற்றுவார்கள்; எந்த வேலையும் எடுக்கும் முன் எங்கள் குழு சரிபார்க்கும்.
Can I book a crane for a later date?|பிந்தைய தேதிக்குக் கிரேன் முன்பதிவு செய்யலாமா?
Yes. Choose "Now" for an urgent job, or pick a date and time for later.|ஆம். அவசர வேலைக்கு "இப்போது" என்பதையும், பிறகு வேண்டுமெனில் தேதி, நேரத்தையும் தேர்ந்தெடுங்கள்.
Which languages does the app support?|செயலி எந்த மொழிகளில் உள்ளது?
English, Hindi, Telugu, Tamil, Kannada and Malayalam. You can change the language any time in the app.|ஆங்கிலம், இந்தி, தெலுங்கு, தமிழ், கன்னடம், மலையாளம். செயலியில் எப்போது வேண்டுமானாலும் மொழியை மாற்றலாம்.
Need help with a booking?|முன்பதிவில் உதவி வேண்டுமா?
Call +91|அழைக்க +91
Contact us|எங்களைத் தொடர்புகொள்ளுங்கள்
Contact Us|எங்களைத் தொடர்புகொள்ளுங்கள்
Ready to|தயாரா
Lift Your Next Project?|உங்கள் அடுத்த திட்டத்திற்கு?
Book a verified crane today and track it live to your site.|இன்றே சரிபார்த்த கிரேனை முன்பதிவு செய்து தளம் வரை நேரடியாகக் கண்காணியுங்கள்.
Get Started|தொடங்குங்கள்
LIFTING A BETTER TOMORROW|சிறந்த நாளையை உயர்த்துவோம்
Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.|வேகம், பாதுகாப்பு, வெளிப்படையான விலைக்காக உருவாக்கப்பட்ட அடுத்த தலைமுறை கிரேன் முன்பதிவு.
Navigation|பக்கங்கள்
Home Base|முதன்மைப் பக்கம்
Pricing & Trust|விலையும் நம்பிக்கையும்
Operational FAQ|கேள்வி-பதில்
Solutions|தீர்வுகள்
For Customers & Contractors|வாடிக்கையாளர்கள் & ஒப்பந்ததாரர்கள்
For Fleet Owners|கிரேன் உரிமையாளர்களுக்கு
For Certified Operators|சான்றளிக்கப்பட்ட ஆபரேட்டர்களுக்கு
Owner Portal|உரிமையாளர் தளம்
About Cranezo|Cranezo பற்றி
Control Hub|தொடர்பு மையம்
Connected Fleet|எங்களுடன் இணைந்திருங்கள்
Book, track, and stay connected with verified crane owners across India.|இந்தியா முழுவதும் சரிபார்த்த கிரேன் உரிமையாளர்களுடன் முன்பதிவு செய்து, கண்காணித்து, தொடர்பில் இருங்கள்.
Terms of Service|சேவை விதிமுறைகள்
Privacy Policy|தனியுரிமைக் கொள்கை
Select Location|இடத்தைத் தேர்ந்தெடு
Your site area|உங்கள் தளப் பகுதி
See nearby owners and live estimates in the Cranezo app.|அருகிலுள்ள உரிமையாளர்களையும் நேரடி மதிப்பீட்டையும் Cranezo செயலியில் பாருங்கள்.
Fixed Base|நிலையான அடித்தளம்
Soft & Rough Soil|மென்மையான, கரடுமுரடான மண்
Highways & Urban|நெடுஞ்சாலை, நகரம்
Factories & Yards|தொழிற்சாலை, யார்டு
Mud & Unpaved|சேறு, மண் சாலை
All Terrains|அனைத்து நிலங்களும்
Project Rig|திட்ட அமைப்பு
Heavy Rig|கனரக அமைப்பு
Fixed mast · High-rise|நிலையான தூண் · உயர் கட்டடம்
Tall fixed cranes that lift to great heights, built for multi-storey residential and commercial high-rise construction.|பெரும் உயரத்திற்குத் தூக்கும் நிலையான கிரேன்கள், பல மாடிக் குடியிருப்பு, வணிகக் கட்டுமானத்திற்கு.
High-rise towers|உயர் கோபுரங்கள்
Commercial IT parks|வணிக IT பூங்காக்கள்
Long-span slabs|நீண்ட பலகைகள்
Tracked · Ultra-heavy|சங்கிலித் தடம் · மிகக் கனம்
Runs on heavy steel tracks that spread massive ground loads. Engineered for bridges, viaducts, and soft terrain.|பெரும் எடையைத் தரையில் பரப்பும் கனமான இரும்புத் தடங்களில் ஓடும். பாலம், மேம்பாலம், மென் நிலத்திற்கு.
Bridge girders|பாலத் தூண்கள்
Power plants|மின் நிலையங்கள்
Heavy piling|கனரகப் பைலிங்
Highway speed · Multi-stop|நெடுஞ்சாலை வேகம் · பல நிறுத்தம்
Drives on highways at normal road speed and deploys outriggers in minutes—built for short, multi-stop site jobs.|நெடுஞ்சாலையில் வழக்கமான வேகத்தில் ஓடி, நிமிடங்களில் தாங்கிகளை விரிக்கும் — பல இடங்களின் குறுகிய வேலைகளுக்கு.
Telecom towers|தொலைத்தொடர்புக் கோபுரங்கள்
Transformer swaps|டிரான்ஸ்ஃபார்மர் மாற்றம்
Multi-site shifts|பல தள வேலைகள்
Compact · Moves with load|சிறியது · சுமையுடன் நகரும்
Compact and able to drive while carrying the load, ideal for factories, fabrication sheds, and tight yards.|சிறியது, சுமையைத் தூக்கியபடியே ஓடும்; தொழிற்சாலை, பட்டறை, நெருக்கமான யார்டுகளுக்கு ஏற்றது.
Factory machinery|தொழிற்சாலை இயந்திரங்கள்
Warehouse loading|கிடங்கு ஏற்றுதல்
Tight lanes|குறுகிய பாதைகள்
4WD · Mud & slopes|4WD · சேறும் சரிவும்
Four-wheel drive with oversized tyres for uneven, muddy, or unfinished sites where standard road cranes cannot go.|பெரிய டயர்களுடன் நான்கு சக்கர இயக்கம்; சாதாரண கிரேன் செல்ல முடியாத மேடுபள்ளம், சேறு உள்ள தளங்களுக்கு.
Unpaved infra sites|மண்சாலைத் திட்டத் தளங்கள்
Pipeline laying|குழாய் பதித்தல்
Monsoon earthwork|மழைக்கால மண் வேலை
Road speed + off-road|சாலை வேகம் + கரடு நிலம்
Highway speed combined with multi-axle all-wheel steering for heavy industrial and mega-infrastructure projects.|நெடுஞ்சாலை வேகமும் அனைத்துச் சக்கரத் திருப்பமும் கொண்டது; கனரகத் தொழில், பெரும் உள்கட்டமைப்புத் திட்டங்களுக்கு.
Wind turbines|காற்றாலைகள்
Refineries|சுத்திகரிப்பு ஆலைகள்
Metro viaducts|மெட்ரோ பாலங்கள்
Pick this when your site has road access and you need fast arrival with medium-to-heavy lifting.|தளத்திற்குச் சாலை வசதி இருந்து, விரைவாக வந்து நடுத்தர முதல் கனமான சுமை தூக்க வேண்டுமெனில் இதைத் தேர்ந்தெடுங்கள்.
Required for continuous concrete, rebar, and formwork hoisting across tall building footprints.|உயர் கட்டடங்களில் தொடர்ந்து கான்கிரீட், கம்பி, சென்ட்ரிங் ஏற்ற அவசியம்.
Ideal for multi-day or monthly heavy engineering lifts where stability on soft ground matters.|மென் நிலத்தில் உறுதி தேவைப்படும் பல நாள் அல்லது மாதக் கனரக வேலைகளுக்கு ஏற்றது.
Choose this when your work spans multiple locations or highway corridors in the same day.|ஒரே நாளில் பல இடங்கள் அல்லது நெடுஞ்சாலையில் வேலை இருந்தால் இதைத் தேர்ந்தெடுங்கள்.
Best value for 10T–20T lifts where the crane needs to carry materials across a yard or shed.|யார்டு அல்லது ஷெட்டுக்குள் பொருள் எடுத்துச் செல்லும் 10T–20T வேலைகளுக்குச் சிறந்த மதிப்பு.
Essential when approach roads are unpaved, sloped, or wet and standard tyres would slip.|அணுகு சாலை மண், சரிவு அல்லது ஈரமாக இருந்து சாதாரண டயர் வழுக்கும் இடத்தில் அவசியம்.
Combines highway travel speed with multi-axle off-road strength for mega infrastructure lifts.|நெடுஞ்சாலை வேகத்தையும் கரடு நில வலிமையையும் இணைத்துப் பெரும் திட்டங்களுக்கு.
Making it simple to book a verified crane you can trust|நம்பகமான, சரிபார்த்த கிரேனை எளிதாக முன்பதிவு செய்ய
Cranezo connects site teams and builders with verified crane owners and operators—with clear upfront prices, live GPS tracking, and digital receipts.|Cranezo தளக் குழுக்களையும் கட்டுநர்களையும் சரிபார்த்த கிரேன் உரிமையாளர், ஆபரேட்டர்களுடன் இணைக்கிறது — தெளிவான விலை, நேரடி GPS, டிஜிட்டல் ரசீதுடன்.
100% Checked Fleet|100% சரிபார்த்த கிரேன்கள்
RC, Insurance & HMV Licence Verified|RC, காப்பீடு & HMV உரிமம் சரிபார்ப்பு
Why We Exist|ஏன் Cranezo
Replacing endless broker calls with direct, transparent dispatch|முடிவில்லாத தரகர் அழைப்புகளுக்குப் பதிலாக நேரடி, வெளிப்படையான முன்பதிவு
Traditionally, hiring a crane means a chain of uncertain phone calls—who has one available, how far away is it, what will it actually cost, and when will it arrive?|வழக்கமாகக் கிரேன் வாடகைக்கு எடுக்கப் பல அழைப்புகள் தேவை — யாரிடம் உள்ளது, எவ்வளவு தூரம், உண்மையில் எவ்வளவு ஆகும், எப்போது வரும்?
Cranezo puts the entire workflow in one place. You select the crane type, pin your site, and send one request that reaches verified owners nearby simultaneously. Pricing, live map tracking, OTP completion, and GST receipts stay clear from start to finish.|Cranezo-இல் அனைத்தும் ஒரே இடத்தில். கிரேன் வகையைத் தேர்ந்தெடுத்து, தள இடத்தைக் குறித்து, ஒரு கோரிக்கை அனுப்பினால் அருகிலுள்ள சரிபார்த்த உரிமையாளர்கள் அனைவருக்கும் ஒரே நேரத்தில் செல்லும். விலை, நேரடி வரைபடம், OTP, GST ரசீது எல்லாம் தொடக்கம் முதல் முடிவு வரை தெளிவு.
7 Types|7 வகைகள்
10T to 1000T+ fleet range|10T முதல் 1000T+ வரை கிரேன்கள்
6 Languages|6 மொழிகள்
Yard-to-site tracking|யார்டு முதல் தளம் வரை கண்காணிப்பு
Ecosystem|எங்கள் வலையமைப்பு
One connected platform for every role on site|தளத்தின் ஒவ்வொரு பங்கிற்கும் ஒரே தளம்
Customers & Contractors|வாடிக்கையாளர்கள் & ஒப்பந்ததாரர்கள்
Builders, factories, and site engineers book by the hour, day, or month with clear upfront pricing and live map tracking.|கட்டுநர்கள், தொழிற்சாலைகள், பொறியாளர்கள் மணி, நாள் அல்லது மாத அடிப்படையில் தெளிவான விலை, நேரடி வரைபடத்துடன் முன்பதிவு செய்கிறார்கள்.
Get the app|செயலியைப் பெறுங்கள்
Get the App|செயலியைப் பெறுங்கள்
Fleet owners receive nearby customer requests directly, set their own rates, assign operators, and track earnings cleanly.|கிரேன் உரிமையாளர்கள் அருகிலுள்ள கோரிக்கைகளை நேரடியாகப் பெற்று, விலை நிர்ணயித்து, ஆபரேட்டரை ஒதுக்கி, வருமானத்தைக் கண்காணிக்கிறார்கள்.
Register your fleet|உங்கள் கிரேன்களைப் பதிவு செய்யுங்கள்
Certified Operators|சான்றளிக்கப்பட்ட ஆபரேட்டர்கள்
Operators receive job alerts, navigate directly to site pins, follow multilingual safety checks, and view transparent payouts.|ஆபரேட்டர்கள் வேலை அறிவிப்பு பெற்று, நேரடியாகத் தளத்திற்குச் சென்று, தம் மொழியில் பாதுகாப்புச் சோதனை செய்து, ஊதியத்தைத் தெளிவாகப் பார்க்கிறார்கள்.
Apply as operator|ஆபரேட்டராக விண்ணப்பி
Our Standards|எங்கள் தரம்
Four promises built into every booking|ஒவ்வொரு முன்பதிவிலும் நான்கு உறுதிமொழிகள்
Verified Trust|சரிபார்த்த நம்பிக்கை
Every crane’s RC, insurance, and operator HMV licence is reviewed before taking jobs.|வேலை எடுக்கும் முன் ஒவ்வொரு கிரேனின் RC, காப்பீடு, ஆபரேட்டரின் HMV உரிமம் சரிபார்க்கப்படும்.
Upfront Clarity|முன்கூட்டியே தெளிவு
Hire rate, mobilization distance, and taxes are shown clearly before you confirm.|உறுதிசெய்யும் முன் வாடகை, தூரம், வரிகள் தெளிவாகக் காட்டப்படும்.
Fast Matching|விரைவான பொருத்தம்
Requests broadcast to suitable nearby owners at once—the first to accept gets the job.|கோரிக்கை பொருத்தமான அருகிலுள்ள உரிமையாளர்களுக்கு ஒரே நேரத்தில் செல்லும் — முதலில் ஏற்பவருக்கே வேலை.
OTP Closure|OTP மூலம் முடிப்பு
Jobs only close when your site team shares the 4-digit completion code with the operator.|உங்கள் தளக் குழு 4 இலக்கக் குறியீட்டை ஆபரேட்டரிடம் சொன்னால் மட்டுமே வேலை முடியும்.
Safety First|பாதுகாப்பே முதல்
How we verify owners, cranes & operators|உரிமையாளர், கிரேன், ஆபரேட்டரை எப்படிச் சரிபார்க்கிறோம்
Fleet Papers Reviewed:|கிரேன் ஆவணச் சரிபார்ப்பு:
Registration Certificate (RC), fitness, and crane insurance checked before listing.|பட்டியலிடும் முன் பதிவுச் சான்றிதழ் (RC), தகுதிச் சான்று, காப்பீடு சரிபார்க்கப்படும்.
Operator Credentials:|ஆபரேட்டர் சான்றுகள்:
Valid Heavy Motor Vehicle (HMV) driving licence and government ID verified by our team.|செல்லுபடியாகும் கனரக வாகன (HMV) ஓட்டுநர் உரிமமும் அரசு அடையாள அட்டையும் எங்கள் குழு சரிபார்க்கும்.
Multilingual Safety Checklists:|பல மொழிப் பாதுகாப்புப் பட்டியல்:
Operators read safety & operating procedures in their own language.|ஆபரேட்டர்கள் பாதுகாப்பு விதிகளைத் தம் சொந்த மொழியில் படிக்கிறார்கள்.
Digital Audit Trail:|டிஜிட்டல் பதிவு:
Every arrival, setup, completion OTP, and payment receipt is logged securely.|ஒவ்வொரு வருகை, அமைப்பு, OTP, கட்டண ரசீதும் பாதுகாப்பாகப் பதிவாகும்.
Download the Cranezo app or write to our team for fleet onboarding.|Cranezo செயலியைப் பதிவிறக்குங்கள், அல்லது கிரேன்களைச் சேர்க்க எங்கள் குழுவுக்கு எழுதுங்கள்.
Everything is in the Cranezo app|அனைத்தும் Cranezo செயலியில்
Download Cranezo to book cranes, receive jobs and track your work.|கிரேன் முன்பதிவு, வேலை பெறுதல், கண்காணிப்புக்கு Cranezo-ஐப் பதிவிறக்குங்கள்.
Contact Support|ஆதரவைத் தொடர்புகொள்
We are here to help your site move|உங்கள் தள வேலை தொடர நாங்கள் உதவுகிறோம்
Questions about an active booking, fleet onboarding, or operator verification? Reach us directly by phone, WhatsApp, or email.|நடப்பு முன்பதிவு, கிரேன் சேர்ப்பு, ஆபரேட்டர் சரிபார்ப்பு பற்றிக் கேள்வியா? தொலைபேசி, WhatsApp அல்லது மின்னஞ்சலில் நேரடியாகத் தொடர்புகொள்ளுங்கள்.
Phone & Dispatch Desk|தொலைபேசி உதவி
Call now|இப்போது அழை
Email Support|மின்னஞ்சல் ஆதரவு
Open email|மின்னஞ்சலைத் திற
Copy email|மின்னஞ்சலை நகலெடு
Copied!|நகலெடுக்கப்பட்டது!
Already booked in the app?|செயலியில் ஏற்கனவே முன்பதிவு செய்தீர்களா?
Open|திறக்கவும்
Help & Support|உதவி & ஆதரவு
inside the Cranezo mobile app to link your booking ID—it reaches our dispatch team fastest.|Cranezo செயலிக்குள், உங்கள் முன்பதிவு ID இணையும் — இது எங்கள் குழுவை மிக விரைவாக அடையும்.
Register Fleet / Operator|கிரேன் / ஆபரேட்டர் பதிவு
Send us a message|எங்களுக்குச் செய்தி அனுப்புங்கள்
Choose a topic and fill out the details below.|தலைப்பைத் தேர்ந்தெடுத்துக் கீழே விவரங்களை நிரப்புங்கள்.
Booking Help|முன்பதிவு உதவி
Crane Owner Onboarding|கிரேன் உரிமையாளர் சேர்ப்பு
Operator Registration|ஆபரேட்டர் பதிவு
Payments & Receipts|கட்டணம் & ரசீது
General Enquiry|பொது விசாரணை
Your name|உங்கள் பெயர்
Phone number (optional)|தொலைபேசி எண் (விருப்பம்)
Email address|மின்னஞ்சல் முகவரி
How can we help?|எப்படி உதவலாம்?
Open in Email App|மின்னஞ்சல் செயலியில் திற
This prepares your message with your selected topic in your default email client.|தேர்ந்தெடுத்த தலைப்புடன் உங்கள் செய்தி மின்னஞ்சல் செயலியில் தயாராகும்.
Full name|முழுப் பெயர்
10-digit mobile|10 இலக்க மொபைல்
10-digit mobile number|10 இலக்க மொபைல் எண்
Share your crane requirement, city, or question...|உங்கள் கிரேன் தேவை, நகரம் அல்லது கேள்வியை எழுதுங்கள்...
Crane hire for every kind of lift|ஒவ்வொரு வேலைக்கும் கிரேன் வாடகை
Seven crane types from verified owners, with an operator, clear prices and live tracking.|சரிபார்த்த உரிமையாளர்களிடமிருந்து ஏழு வகை கிரேன்கள் — ஆபரேட்டர், தெளிவான விலை, நேரடிக் கண்காணிப்புடன்.
All cranes|அனைத்துக் கிரேன்களும்
Search by crane or job|கிரேன் அல்லது வேலை மூலம் தேடு
No crane matches your search.|உங்கள் தேடலுக்குப் பொருந்தும் கிரேன் இல்லை.
View Details|விவரங்களைக் காண்க
Enquire Now|இப்போது விசாரியுங்கள்
Compare cranes|கிரேன்களை ஒப்பிடுங்கள்
Crane|கிரேன்
Not sure which crane you need?|எந்தக் கிரேன் தேவை என்று தெரியவில்லையா?
Tell us your load, height and site. We will help you choose.|சுமை, உயரம், தளம் பற்றிச் சொல்லுங்கள். தேர்ந்தெடுக்க உதவுகிறோம்.
Talk to an Expert|நிபுணரிடம் பேசுங்கள்
How crane hire is priced|கிரேன் வாடகை எப்படிக் கணக்கிடப்படுகிறது
Each owner sets an hourly rate and a minimum number of hours for their crane. Many owners give a discount when you book more hours, and you see the price for each choice before you book.|ஒவ்வொரு உரிமையாளரும் தம் கிரேனுக்கு மணிநேர விலையும் குறைந்தபட்ச மணிநேரமும் நிர்ணயிக்கிறார். பலர் அதிக நேரம் முன்பதிவு செய்தால் தள்ளுபடி தருவார்கள்; முன்பதிவுக்கு முன் ஒவ்வொன்றின் விலையும் தெரியும்.
Crane hire for the hours or days you choose|நீங்கள் தேர்ந்தெடுக்கும் மணி அல்லது நாளுக்கான கிரேன் வாடகை
A lower price for longer bookings, where the owner offers it|உரிமையாளர் வழங்கினால், நீண்ட முன்பதிவுக்குக் குறைந்த விலை
A distance charge only when the site is far from the crane|தளம் கிரேனிலிருந்து தொலைவில் இருந்தால் மட்டுமே தூரக் கட்டணம்
Owner charges and GST, where they apply, shown before you pay|பொருந்தும் உரிமையாளர் கட்டணமும் GST-யும் செலுத்தும் முன் காட்டப்படும்
Specifications|தொழில்நுட்ப விவரங்கள்
About this crane|இந்தக் கிரேன் பற்றி
Where it is used|இது எங்கே பயன்படுகிறது
Benefits|பயன்கள்
Before you book|முன்பதிவுக்கு முன்
Other cranes|பிற கிரேன்கள்
Book and manage your|உங்கள்
site job|தள வேலையை
online|ஆன்லைனில் முன்பதிவு செய்யுங்கள்
Fast, reliable and affordable.|வேகம், நம்பகம், கட்டுப்படியான விலை.
I own cranes|என்னிடம் கிரேன் உள்ளது
Register my fleet|என் கிரேன்களைப் பதிவு செய்
I am an operator|நான் ஆபரேட்டர்
Find crane work|கிரேன் வேலை தேடு
Or fill the short form|அல்லது சிறு படிவத்தை நிரப்பவும்
Why Cranezo|ஏன் Cranezo
Everything for steady crane work, in one app|தொடர்ந்த கிரேன் வேலைக்கு அனைத்தும், ஒரே செயலியில்
Jobs come to you|வேலை உங்களைத் தேடி வரும்
Nearby customers send a request and your phone rings. Accept, and the job is yours.|அருகிலுள்ள வாடிக்கையாளர் கோரிக்கை அனுப்பினால் உங்கள் போன் ஒலிக்கும். ஏற்றால் வேலை உங்களுடையது.
Clear payments|தெளிவான கட்டணம்
Every job shows what the customer paid, the platform fee and your share. Owners and operators can see the full history.|ஒவ்வொரு வேலையிலும் வாடிக்கையாளர் செலுத்தியது, தளக் கட்டணம், உங்கள் பங்கு தெரியும். உரிமையாளரும் ஆபரேட்டரும் முழு வரலாற்றைப் பார்க்கலாம்.
Daily, monthly or per job|தினசரி, மாதம் அல்லது ஒரு வேலைக்கு
Operators can be paid per job or a fixed monthly salary. Customers book by the hour, day or month.|ஆபரேட்டருக்கு ஒரு வேலைக்கோ மாதச் சம்பளமோ தரலாம். வாடிக்கையாளர் மணி, நாள், மாத அடிப்படையில் முன்பதிவு செய்கிறார்.
Live tracking|நேரடிக் கண்காணிப்பு
The customer watches the crane arrive on the map, so there are fewer calls and no confusion.|வாடிக்கையாளர் கிரேன் வருவதை வரைபடத்தில் பார்ப்பதால், அழைப்புகள் குறையும், குழப்பம் இல்லை.
Verified and safe|சரிபார்ப்பும் பாதுகாப்பும்
Cranes and operators are checked before they work, and every operator reads the safety rules in their own language.|வேலைக்கு முன் கிரேனும் ஆபரேட்டரும் சரிபார்க்கப்படும்; ஒவ்வொரு ஆபரேட்டரும் பாதுகாப்பு விதிகளைத் தம் மொழியில் படிக்கிறார்.
In your language|உங்கள் மொழியில்
The Cranezo app works in English, Hindi, Telugu, Tamil, Kannada and Malayalam.|Cranezo செயலி ஆங்கிலம், இந்தி, தெலுங்கு, தமிழ், கன்னடம், மலையாளத்தில் இயங்குகிறது.
How it works|இது எப்படி வேலை செய்கிறது
Three simple steps|மூன்று எளிய படிகள்
Fill the short form|சிறு படிவத்தை நிரப்புங்கள்
One minute. Tell us about your cranes or your skills.|ஒரு நிமிடம். உங்கள் கிரேன் அல்லது திறன் பற்றிச் சொல்லுங்கள்.
We call you|நாங்கள் அழைப்போம்
Our team talks to you and checks your details and documents.|எங்கள் குழு உங்களிடம் பேசி விவரங்களையும் ஆவணங்களையும் சரிபார்க்கும்.
Start getting jobs|வேலை பெறத் தொடங்குங்கள்
Install the Cranezo app and take your first booking.|Cranezo செயலியை நிறுவி முதல் முன்பதிவை எடுங்கள்.
Registration|பதிவு
Takes about one minute. Fields marked * are needed.|சுமார் ஒரு நிமிடம் ஆகும். * குறியிட்டவை அவசியம்.
I am|நான்
Crane Owner|கிரேன் உரிமையாளர்
Crane Operator|கிரேன் ஆபரேட்டர்
Owner / Business name *|உரிமையாளர் / நிறுவனப் பெயர் *
Full name (as on your license / ID) *|முழுப் பெயர் (உரிமம் / அடையாளச் சான்றில் உள்ளபடி) *
Owner or company name|உரிமையாளர் அல்லது நிறுவனப் பெயர்
Your full name|உங்கள் முழுப் பெயர்
Mobile and WhatsApp number *|மொபைல் & WhatsApp எண் *
10 digit number|10 இலக்க எண்
Base yard location and operating areas *|யார்டு இடமும் வேலை செய்யும் பகுதிகளும் *
Current city / home location and work preference *|தற்போதைய நகரம் / வீட்டு இடமும் விரும்பும் வேலையும் *
Yard city, areas you serve|யார்டு நகரம், சேவை தரும் பகுதிகள்
City, daily or monthly jobs|நகரம், தினசரி அல்லது மாத வேலை
Types of equipment you own *|உங்களிடம் உள்ள இயந்திர வகைகள் *
Which other equipment?|வேறு எந்த இயந்திரம்?
Hydra Crane (12T / 14T / 15T)|ஹைட்ரா கிரேன் (12T / 14T / 15T)
Mobile / Telescopic Crane (20T - 50T+)|மொபைல் / டெலஸ்கோபிக் கிரேன் (20T - 50T+)
Crawler / Lattice Boom Crane|கிராலர் / லேட்டிஸ் பூம் கிரேன்
Forklift / Boom Lift|ஃபோர்க்லிஃப்ட் / பூம் லிஃப்ட்
Flatbed / Low-Bed Trailer|ஃபிளாட்பெட் / லோ-பெட் டிரெய்லர்
Other|பிற
Total fleet count and crane models / tonnage *|மொத்த இயந்திரங்கள், மாடல் / டன் *
Do you supply trained operators with your machines? *|இயந்திரத்துடன் பயிற்சி பெற்ற ஆபரேட்டர் தருவீர்களா? *
Yes, machine with operator|ஆம், ஆபரேட்டருடன் இயந்திரம்
Machine only (dry lease)|இயந்திரம் மட்டும்
Both options available|இரண்டும் உண்டு
Documents you can share (optional)|பகிரக்கூடிய ஆவணங்கள் (விருப்பம்)
RC Book|RC புத்தகம்
Crane Insurance Copy|கிரேன் காப்பீட்டு நகல்
Owner ID Proof|உரிமையாளர் அடையாளச் சான்று
We will ask you to send clear photos on WhatsApp|தெளிவான படங்களை WhatsApp-இல் அனுப்பச் சொல்வோம்
for quick verification.|விரைவான சரிபார்ப்புக்காக.
Primary role *|முதன்மைப் பணி *
Hydra Crane Operator|ஹைட்ரா கிரேன் ஆபரேட்டர்
Mobile / Telescopic Crane Operator|மொபைல் / டெலஸ்கோபிக் கிரேன் ஆபரேட்டர்
Forklift / Trailer Operator|ஃபோர்க்லிஃப்ட் / டிரெய்லர் ஆபரேட்டர்
Rigger / Signalman / Helper|ரிக்கர் / சிக்னல்மேன் / உதவியாளர்
Crane models and tonnage you have worked on, and years of experience *|நீங்கள் இயக்கிய கிரேன் மாடல், டன், அனுபவ ஆண்டுகள் *
License and certification status *|உரிமம் மற்றும் சான்றிதழ் நிலை *
Valid HMV (Heavy Motor Vehicle) Driving License|செல்லுபடியாகும் HMV (கனரக வாகன) ஓட்டுநர் உரிமம்
LMV License only|LMV உரிமம் மட்டும்
Certified Rigger / Safety Trained (No HMV license)|சான்று பெற்ற ரிக்கர் / பாதுகாப்புப் பயிற்சி (HMV உரிமம் இல்லை)
Trainee / Helper|பயிற்சியாளர் / உதவியாளர்
Driving License|ஓட்டுநர் உரிமம்
Aadhaar / ID Proof|ஆதார் / அடையாளச் சான்று
Operator Certificate|ஆபரேட்டர் சான்றிதழ்
We will ask you to send a clear photo on WhatsApp|தெளிவான படத்தை WhatsApp-இல் அனுப்பச் சொல்வோம்
Send my details|என் விவரங்களை அனுப்பு
Sending…|அனுப்புகிறது…
Could not send. Please try again.|அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.
Thank you!|நன்றி!
We received your details. Our team will call you on|உங்கள் விவரங்கள் கிடைத்தன. எங்கள் குழு இந்த எண்ணில் அழைக்கும்:
In a hurry? Call or WhatsApp|அவசரமா? அழைக்கவும் அல்லது WhatsApp செய்யவும்
Add another registration|மற்றொரு பதிவைச் சேர்
Book cranes. Run cranes. Get paid clearly.|கிரேன் முன்பதிவு. கிரேன் இயக்கம். தெளிவான வருமானம்.
Call / WhatsApp:|அழைப்பு / WhatsApp:
Delete Account|கணக்கை நீக்கு
Data & Privacy Control|தரவு & தனியுரிமை
Delete your Cranezo account|உங்கள் Cranezo கணக்கை நீக்குங்கள்
You can request permanent deletion of your Cranezo account and personal data at any time.|உங்கள் Cranezo கணக்கையும் தனிப்பட்ட தரவையும் நிரந்தரமாக நீக்க எப்போது வேண்டுமானாலும் கோரலாம்.
1. Submit Request|1. கோரிக்கை அனுப்புங்கள்
Raise a “Delete my account” support ticket inside the Cranezo app, or submit the form below.|Cranezo செயலியில் “Delete my account” ஆதரவுச் சீட்டு எழுப்புங்கள், அல்லது கீழுள்ள படிவத்தை அனுப்புங்கள்.
2. OTP Verification|2. OTP சரிபார்ப்பு
Our support team confirms the deletion request using a one-time code sent to your registered mobile number.|உங்கள் பதிவு செய்த மொபைலுக்கு அனுப்பும் குறியீட்டால் எங்கள் குழு கோரிக்கையை உறுதிசெய்யும்.
3. Deleted Within 30 Days|3. 30 நாட்களுக்குள் நீக்கம்
Personal profile, uploaded documents, crane listings, and notification tokens are permanently removed.|தனிப்பட்ட சுயவிவரம், ஆவணங்கள், கிரேன் பட்டியல், அறிவிப்பு டோக்கன்கள் நிரந்தரமாக நீக்கப்படும்.
What is deleted|எவை நீக்கப்படும்
Your profile (name, mobile number, email, photo, address), uploaded documents (licence, ID, business papers), crane listings and photos, saved devices, push-notification tokens, and support messages.|உங்கள் சுயவிவரம் (பெயர், மொபைல், மின்னஞ்சல், படம், முகவரி), ஆவணங்கள் (உரிமம், அடையாளச் சான்று, தொழில் ஆவணங்கள்), கிரேன் பட்டியல், படங்கள், சாதனங்கள், அறிவிப்பு டோக்கன்கள், ஆதரவுச் செய்திகள்.
What we may retain|எவை வைத்திருக்கப்படலாம்
Booking, payment, invoice, and settlement records are retained as required by Indian tax and accounting law (without personal profile details where possible). Open safety complaints or disputes are retained until resolved.|முன்பதிவு, கட்டணம், விலைப்பட்டியல், கணக்குத் தீர்வுப் பதிவுகள் இந்திய வரிச் சட்டப்படி வைக்கப்படும் (இயன்றவரை தனிப்பட்ட விவரமின்றி). தீராத பாதுகாப்புப் புகார்கள் தீரும் வரை வைக்கப்படும்.
Request account deletion|கணக்கு நீக்கக் கோரிக்கை
Finish or cancel any active booking and settle pending balances before submitting. Deletion cannot be undone.|அனுப்பும் முன் நடப்பு முன்பதிவை முடிக்கவும் அல்லது ரத்து செய்யவும், நிலுவையைச் செலுத்தவும். நீக்கத்தைத் திரும்பப் பெற முடியாது.
Registered mobile number|பதிவு செய்த மொபைல் எண்
Email|மின்னஞ்சல்
Send Deletion Request|நீக்கக் கோரிக்கை அனுப்பு
Legal Documentation|சட்ட ஆவணங்கள்
Contents|பொருளடக்கம்
Loading document…|ஆவணம் ஏற்றப்படுகிறது…
A mobile crane is mounted on a wheeled carrier, so it drives to your site on its own and starts lifting soon after it arrives. Its telescopic boom extends to the height you need.|மொபைல் கிரேன் சக்கர வாகனத்தில் பொருத்தப்பட்டது; தானே தளத்திற்கு ஓட்டி வந்து விரைவில் தூக்கத் தொடங்கும். இதன் பூம் தேவையான உயரத்திற்கு நீளும்.
It is the most common choice for building work and factory lifts, because one machine can handle many kinds of loads in a single shift.|ஒரே இயந்திரம் ஒரு ஷிப்டில் பல வகைச் சுமைகளைக் கையாளுவதால், கட்டட, தொழிற்சாலை வேலைகளுக்கு இதுவே அதிகம் தேர்ந்தெடுக்கப்படுகிறது.
Lifting columns, beams and trusses into place for sheds and buildings.|ஷெட், கட்டடங்களுக்குத் தூண், உத்தரம், ட்ரஸ் தூக்கிப் பொருத்துதல்.
Precast work|முன்வார்ப்பு வேலை
Placing precast slabs, stairs and wall panels.|முன்வார்ப்புப் பலகை, படிக்கட்டு, சுவர்ப் பலகைகளைப் பொருத்துதல்.
Machinery shifting|இயந்திர இடமாற்றம்
Unloading and placing generators, air-conditioning units and plant.|ஜெனரேட்டர், ஏசி, ஆலைக் கருவிகளை இறக்கி வைத்தல்.
Drives to the site on normal roads|சாதாரணச் சாலையில் தளத்திற்கு ஓட்டி வரும்
Ready to lift in a short time|குறுகிய நேரத்தில் தயார்
Telescopic boom suits changing heights|டெலஸ்கோபிக் பூம் மாறும் உயரங்களுக்கு ஏற்றது
Works for short jobs and long shifts|குறுகிய வேலைக்கும் நீண்ட ஷிப்டுக்கும் ஏற்றது
Check that the road to the site is wide enough|தளத்திற்கான சாலை போதுமான அகலமா எனப் பாருங்கள்
Keep level, firm ground for the outriggers|தாங்கிகளுக்குச் சமமான, உறுதியான தரை வைத்திருங்கள்
Note the heaviest load and how far it must reach|மிகக் கனமான சுமையும் எட்ட வேண்டிய தூரமும் குறித்துக்கொள்ளுங்கள்
Look for power lines near the lifting area|தூக்கும் இடத்தருகே மின் கம்பிகள் உள்ளனவா எனப் பாருங்கள்
What is a mobile crane best for?|மொபைல் கிரேன் எதற்குச் சிறந்தது?
Medium to heavy lifts on sites with good road access, such as steel erection, precast slabs and heavy equipment.|நல்ல சாலை வசதியுள்ள தளங்களில் இரும்புக் கட்டமைப்பு, முன்வார்ப்புப் பலகை, கனக் கருவிகள் போன்ற நடுத்தர முதல் கன வேலைகளுக்கு.
How much space does it need?|எவ்வளவு இடம் தேவை?
It needs level, firm ground wide enough to open its outriggers fully. Tell the owner about narrow access before booking.|தாங்கிகளை முழுதாக விரிக்கச் சமமான, உறுதியான இடம் தேவை. வழி குறுகலாக இருந்தால் முன்பதிவுக்கு முன் உரிமையாளரிடம் சொல்லுங்கள்.
A tower crane stands on a fixed base with a tall mast and a long horizontal arm. It stays on the site for the length of the project and covers a wide working circle.|டவர் கிரேன் நிலையான அடித்தளத்தில் உயர்ந்த தூணுடனும் நீண்ட கிடைக் கரத்துடனும் நிற்கும். திட்டம் முடியும் வரை தளத்திலேயே இருந்து பரந்த வட்டத்தில் வேலை செய்யும்.
It is used where materials must be lifted to great heights every day, such as multi-storey residential and commercial buildings.|பல மாடிக் குடியிருப்பு, வணிகக் கட்டடங்கள் போல் தினமும் பெரும் உயரத்திற்குப் பொருள் தூக்க வேண்டிய இடங்களில் பயன்படும்.
High-rise construction|உயர் கட்டடக் கட்டுமானம்
Moving concrete, steel and formwork to upper floors.|கான்கிரீட், இரும்பு, சென்ட்ரிங் பொருட்களை மேல் மாடிகளுக்கு எடுத்தல்.
Commercial buildings|வணிகக் கட்டடங்கள்
Serving large floor plates from one fixed position.|ஒரே நிலையிலிருந்து பெரிய தளப் பரப்புக்கு வேலை.
Long projects|நீண்ட திட்டங்கள்
Daily lifting over many months.|பல மாதங்கள் தினசரித் தூக்கும் வேலை.
Reaches heights other cranes cannot|பிற கிரேன்கள் எட்டாத உயரம் எட்டும்
Takes very little ground space once erected|அமைத்த பிறகு மிகக் குறைந்த தரை இடமே போதும்
Covers a large area from one spot|ஒரே இடத்திலிருந்து பெரிய பரப்பை எட்டும்
Good value for long projects|நீண்ட திட்டங்களுக்கு நல்ல மதிப்பு
A foundation designed for the crane is needed|கிரேனுக்காக வடிவமைத்த அடித்தளம் தேவை
Plan time to erect and dismantle it|அமைக்கவும் பிரிக்கவும் நேரம் திட்டமிடுங்கள்
Check height permissions for your area|உங்கள் பகுதியின் உயர அனுமதியைச் சரிபாருங்கள்
Make sure the arm can swing safely over the surroundings|கரம் சுற்றுப்புறத்தின் மேல் பாதுகாப்பாகச் சுழல முடியுமா என உறுதிசெய்யுங்கள்
Can a tower crane be hired for one day?|டவர் கிரேனை ஒரு நாளுக்கு வாடகைக்கு எடுக்கலாமா?
Usually not. It has to be erected on a foundation, so it is hired for weeks or months. For a one-day lift choose a mobile crane.|பொதுவாக இல்லை. அடித்தளத்தில் அமைக்க வேண்டியதால் வாரங்கள் அல்லது மாதங்களுக்கு எடுக்கப்படும். ஒரு நாள் வேலைக்கு மொபைல் கிரேன் எடுங்கள்.
What does it need on site?|தளத்தில் என்ன தேவை?
A prepared foundation, a power supply and enough room for erection.|தயாரான அடித்தளம், மின் இணைப்பு, அமைக்கப் போதுமான இடம்.
A crawler crane moves on steel tracks instead of tyres. The tracks spread its weight over a large area, so it stays stable on soft ground while lifting very heavy loads.|கிராலர் கிரேன் டயருக்குப் பதில் இரும்புத் தடங்களில் நகரும். தடங்கள் எடையைப் பரந்த பரப்பில் பரப்புவதால், மென் நிலத்திலும் மிகக் கனமான சுமை தூக்கும்போது உறுதியாக நிற்கும்.
It is brought to the site on trailers and is used for bridges, power plants and other heavy engineering work.|டிரெய்லரில் தளத்திற்குக் கொண்டுவரப்பட்டு, பாலம், மின் நிலையம் போன்ற கனரகப் பொறியியல் வேலைகளுக்குப் பயன்படும்.
Bridge work|பாலப் பணி
Placing girders and deck sections.|பாலத் தூண், தளப் பகுதிகளைப் பொருத்துதல்.
Power and industry|மின்சாரம் & தொழில்
Lifting boilers, turbines and large structural parts.|பாய்லர், டர்பைன், பெரிய கட்டமைப்புப் பாகங்களைத் தூக்குதல்.
Foundation work|அடித்தள வேலை
Supporting piling and heavy ground works.|பைலிங், கனமான தரை வேலைகளுக்கு உதவி.
Very high lifting capacity|மிக அதிகத் தூக்கும் திறன்
Stable on soft or uneven soil|மென்மையான, மேடுபள்ள மண்ணில் உறுதி
Can move on site while set up|அமைத்த நிலையிலேயே தளத்தில் நகரலாம்
Suited to long, heavy projects|நீண்ட, கனமான திட்டங்களுக்கு ஏற்றது
Plan transport by trailer to and from the site|தளத்திற்கு டிரெய்லரில் கொண்டுவந்து செல்லத் திட்டமிடுங்கள்
Allow time and space for assembly|பொருத்துவதற்கு நேரமும் இடமும் ஒதுக்குங்கள்
Check the ground strength under the tracks|தடங்களின் கீழ்த் தரை வலிமையைச் சரிபாருங்கள்
Prepare a lift plan for very heavy loads|மிகக் கனமான சுமைக்குத் தூக்கும் திட்டம் தயாரியுங்கள்
How does a crawler crane reach the site?|கிராலர் கிரேன் தளத்திற்கு எப்படி வரும்?
It travels on low-bed trailers and is assembled at the site, so include that time in your plan.|லோ-பெட் டிரெய்லரில் வந்து தளத்தில் பொருத்தப்படும்; அந்த நேரத்தையும் திட்டத்தில் சேருங்கள்.
When should I choose it?|எப்போது இதைத் தேர்ந்தெடுக்க வேண்டும்?
When the load is very heavy or the ground is too soft for a wheeled crane.|சுமை மிகக் கனமாகவோ, சக்கரக் கிரேனுக்குத் தரை மிக மென்மையாகவோ இருக்கும்போது.
A truck crane is a crane fitted on a truck. It travels at road speed, sets up in minutes and moves to the next job the same day.|டிரக் கிரேன் என்பது லாரியில் பொருத்தப்பட்ட கிரேன். சாலை வேகத்தில் சென்று, நிமிடங்களில் தயாராகி, அதே நாளில் அடுத்த வேலைக்குச் செல்லும்.
It is a practical choice for short lifts at several places.|பல இடங்களில் குறுகிய வேலைகளுக்கு நடைமுறையான தேர்வு.
Utility work|பொதுச் சேவைப் பணி
Replacing transformers and poles.|டிரான்ஸ்ஃபார்மர், கம்பங்கள் மாற்றுதல்.
Telecom|தொலைத்தொடர்பு
Lifting equipment on telecom sites.|தொலைத்தொடர்புத் தளங்களில் கருவிகள் தூக்குதல்.
Loading and unloading|ஏற்றுதல், இறக்குதல்
Moving materials between yards and sites.|யார்டுக்கும் தளத்திற்கும் இடையே பொருள் நகர்த்தல்.
Fast to arrive and set up|விரைவாக வந்து அமையும்
Moves between sites easily|தளங்களுக்கிடையே எளிதாக நகரும்
Economical for short jobs|குறுகிய வேலைகளுக்குச் சிக்கனம்
Works well on city roads and highways|நகரச் சாலையிலும் நெடுஞ்சாலையிலும் நன்றாக இயங்கும்
Confirm parking space next to the lifting point|தூக்கும் இடத்தருகே நிறுத்த இடம் உள்ளதா என உறுதிசெய்யுங்கள்
Check overhead wires|மேலே செல்லும் கம்பிகளைச் சரிபாருங்கள்
Know the weight of the load|சுமையின் எடையைத் தெரிந்துகொள்ளுங்கள்
Tell the owner if there is more than one site|ஒன்றுக்கு மேற்பட்ட தளம் இருந்தால் உரிமையாளரிடம் சொல்லுங்கள்
Is it good for several small jobs in one day?|ஒரே நாளில் பல சிறு வேலைகளுக்கு இது ஏற்றதா?
Yes. It drives between sites on its own, so one booking can cover nearby jobs.|ஆம். தானே தளங்களுக்கிடையே ஓடுவதால், ஒரே முன்பதிவில் அருகிலுள்ள வேலைகளை முடிக்கலாம்.
What loads can it handle?|எவ்வளவு சுமை தாங்கும்?
It suits light to medium loads. For very heavy loads choose a mobile or crawler crane.|இலகு முதல் நடுத்தரச் சுமைக்கு ஏற்றது. மிகக் கனமான சுமைக்கு மொபைல் அல்லது கிராலர் கிரேன் எடுங்கள்.
A pick and carry crane lifts a load and drives with it. It is compact and turns in tight spaces, so it works well inside factories, sheds and yards.|பிக் & கேரி கிரேன் சுமையைத் தூக்கியபடியே ஓடும். சிறியது, குறுகிய இடத்தில் திரும்பும்; தொழிற்சாலை, ஷெட், யார்டுக்குள் நன்றாக வேலை செய்யும்.
It does not need outriggers, which saves time when there are many short moves.|தாங்கிகள் தேவையில்லை; பல குறுகிய நகர்வுகளில் நேரம் மிச்சம்.
Factories|தொழிற்சாலைகள்
Moving machines and dies between bays.|பகுதிகளுக்கிடையே இயந்திரங்கள், அச்சுகள் நகர்த்தல்.
Warehouses|கிடங்குகள்
Loading and unloading trucks.|லாரிகளில் ஏற்றுதல், இறக்குதல்.
Fabrication yards|இரும்புப் பட்டறை யார்டுகள்
Carrying steel sections across the yard.|யார்டுக்குள் இரும்புப் பாகங்களை எடுத்துச் செல்லுதல்.
Drives while carrying the load|சுமையுடனே ஓடும்
Fits narrow lanes and sheds|குறுகிய பாதை, ஷெட்டுக்குள் பொருந்தும்
Ready in a few minutes|சில நிமிடங்களில் தயார்
Low cost for frequent small lifts|அடிக்கடி சிறு தூக்குதலுக்குக் குறைந்த செலவு
Check door and roof height|கதவு, கூரை உயரத்தைச் சரிபாருங்கள்
Keep the travel path level and clear|நகரும் பாதையைச் சமமாகவும் தடையின்றியும் வையுங்கள்
Know the weight of the heaviest piece|மிகக் கனமான பொருளின் எடையைத் தெரிந்துகொள்ளுங்கள்
Plan how far the load has to move|சுமை எவ்வளவு தூரம் நகர வேண்டும் எனத் திட்டமிடுங்கள்
Can it work indoors?|உள்ளே வேலை செய்யுமா?
Often yes, if the doors and roof are high enough. Share the measurements with the owner.|கதவும் கூரையும் உயரமாக இருந்தால் பெரும்பாலும் ஆம். அளவுகளை உரிமையாளரிடம் பகிருங்கள்.
Can it lift to upper floors?|மேல் மாடிகளுக்குத் தூக்குமா?
It has a short reach. For height choose a mobile or tower crane.|இதன் எட்டும் தூரம் குறைவு. உயரத்திற்கு மொபைல் அல்லது டவர் கிரேன் எடுங்கள்.
A rough terrain crane has four-wheel drive and large tyres made for mud, slopes and unfinished ground.|ரஃப் டெரெய்ன் கிரேனுக்குச் சேறு, சரிவு, செப்பனிடாத தரைக்கான நான்கு சக்கர இயக்கமும் பெரிய டயர்களும் உண்டு.
It is used on project sites where an ordinary road crane would get stuck.|சாதாரணக் கிரேன் சிக்கிக்கொள்ளும் திட்டத் தளங்களில் பயன்படும்.
Infrastructure sites|உள்கட்டமைப்புத் தளங்கள்
Lifting before roads are paved.|சாலை போடும் முன்பே தூக்கும் வேலை.
Pipelines|குழாய்ப் பாதைகள்
Placing pipes along rough routes.|கரடான வழிகளில் குழாய் பதித்தல்.
Wet season work|மழைக்கால வேலை
Keeping a job moving on muddy ground.|சேற்றுத் தரையிலும் வேலையைத் தொடர்தல்.
Moves on mud and slopes|சேற்றிலும் சரிவிலும் நகரும்
Compact for its lifting power|தூக்கும் திறனுக்கு ஏற்பச் சிறிய அளவு
Quick to set up on site|தளத்தில் விரைவாக அமையும்
Steers easily in small areas|சிறிய இடத்தில் எளிதாகத் திரும்பும்
It may need a trailer for long road journeys|நீண்ட சாலைப் பயணத்திற்கு டிரெய்லர் தேவைப்படலாம்
Choose firm spots for the outriggers|தாங்கிகளுக்கு உறுதியான இடங்களைத் தேர்ந்தெடுங்கள்
Tell the owner about steep slopes|செங்குத்தான சரிவு இருந்தால் உரிமையாளரிடம் சொல்லுங்கள்
Keep the approach clear of deep trenches|அணுகு வழியில் ஆழமான குழிகள் இல்லாமல் வையுங்கள்
Can it drive on highways?|நெடுஞ்சாலையில் ஓடுமா?
It is built for site ground. For long distances it is usually carried on a trailer.|இது தளத் தரைக்காக உருவானது. நீண்ட தூரத்திற்குப் பொதுவாக டிரெய்லரில் கொண்டு செல்லப்படும்.
When is it needed?|எப்போது தேவை?
When the approach or working area is unpaved, sloped or wet.|அணுகு வழி அல்லது வேலை இடம் மண், சரிவு அல்லது ஈரமாக இருக்கும்போது.
An all terrain crane travels fast on highways and can also work on rough ground. Several axles with all-wheel steering let a large machine move in limited space.|ஆல் டெரெய்ன் கிரேன் நெடுஞ்சாலையில் வேகமாகச் செல்லும், கரடு நிலத்திலும் வேலை செய்யும். பல அச்சுகளும் அனைத்துச் சக்கரத் திருப்பமும் பெரிய இயந்திரத்தைக் குறைந்த இடத்தில் நகர்த்த உதவும்.
It is chosen for the biggest industrial and infrastructure lifts.|மிகப்பெரிய தொழில், உள்கட்டமைப்புத் தூக்கு வேலைகளுக்குத் தேர்ந்தெடுக்கப்படும்.
Wind energy|காற்றாலை ஆற்றல்
Lifting tower sections and turbine parts.|கோபுரப் பகுதிகள், டர்பைன் பாகங்கள் தூக்குதல்.
Placing large vessels and equipment.|பெரிய கலன்கள், கருவிகளைப் பொருத்துதல்.
Metro and flyovers|மெட்ரோ & மேம்பாலம்
Positioning heavy segments.|கனமான பாலப் பகுதிகளை நிலைநிறுத்துதல்.
Highway travel with off-road ability|நெடுஞ்சாலைப் பயணமும் கரடு நிலத் திறனும்
Very high capacity and long reach|மிக அதிகத் திறன், நீண்ட எட்டு
Precise control for critical lifts|முக்கியத் தூக்குதல்களுக்குத் துல்லியக் கட்டுப்பாடு
No separate trailer for the crane itself|கிரேனுக்குத் தனி டிரெய்லர் தேவையில்லை
Check route permissions for a heavy vehicle|கனரக வாகனத்திற்கான வழி அனுமதியைச் சரிபாருங்கள்
Prepare firm ground for the outriggers|தாங்கிகளுக்கு உறுதியான தரை தயாரியுங்கள்
Make a lift plan with weights and radius|எடை, ஆரம் சேர்த்துத் தூக்கும் திட்டம் வகுங்கள்
Book early because few machines are available|இயந்திரங்கள் குறைவு என்பதால் முன்கூட்டியே முன்பதிவு செய்யுங்கள்
How is it different from a mobile crane?|இது மொபைல் கிரேனிலிருந்து எப்படி வேறுபடுகிறது?
It carries heavier loads, reaches further and copes better with rough ground.|அதிகச் சுமை தூக்கும், அதிக தூரம் எட்டும், கரடு நிலத்தை நன்றாகச் சமாளிக்கும்.
How early should I book?|எவ்வளவு முன்பே முன்பதிவு செய்ய வேண்டும்?
As early as you can, especially for multi-day lifts.|இயன்றவரை முன்கூட்டியே, குறிப்பாகப் பல நாள் வேலைகளுக்கு.
`;

export const lines = new Map(LINES.trim().split('\n').map((line) => line.trim().split('|')));

// text with a number or a name in it
export const patterns = [
  [/^Up to (.+)$/, (m) => `${m[1]} வரை`],
  [/^Under (\d+) min$/, (m) => `${m[1]} நிமிடத்திற்குள்`],
  [/^([\d–-]+) min$/, (m) => `${m[1]} நிமிடம்`],
];

// the large heading on the home page, word by word
export const headline = ['சரியான', 'கிரேனை', 'சரியான', 'நேரத்தில்', 'புக் செய்க.'];
