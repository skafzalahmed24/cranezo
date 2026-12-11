// Hindi text of the public website. One line each: English|Hindi.
// The English must be exactly what the page shows. A line that is missing simply stays in English.
const LINES = `
Home|होम
About|हमारे बारे में
Services|सेवाएँ
All Services|सभी सेवाएँ
Every crane in detail|हर क्रेन की पूरी जानकारी
Crane Types & Specs|क्रेन के प्रकार और विवरण
Capacity, reach and terrain|क्षमता, पहुँच और ज़मीन
How It Works|यह कैसे काम करता है
Request to receipt in 4 steps|अनुरोध से रसीद तक 4 कदम
Pricing|कीमत
Hourly, daily and monthly|घंटे, दिन और महीने के हिसाब से
Benefits for Everyone|सबके लिए फ़ायदे
Customers, owners, operators|ग्राहक, मालिक, ऑपरेटर
Mobile Crane|मोबाइल क्रेन
Tower Crane|टावर क्रेन
Crawler Crane|क्रॉलर क्रेन
Truck Crane|ट्रक क्रेन
Pick & Carry Crane|पिक एंड कैरी क्रेन
Rough Terrain Crane|रफ़ टेरेन क्रेन
All Terrain Crane|ऑल टेरेन क्रेन
Contact|संपर्क
Join the Crew|हमसे जुड़ें
Download App|ऐप डाउनलोड करें
Download the App|ऐप डाउनलोड करें
Coming soon on|जल्द आ रहा है
Fast. Reliable. Verified Operators.|तेज़। भरोसेमंद। जाँचे हुए ऑपरेटर।
Register as Owner|मालिक के रूप में पंजीकरण
Register as Operator|ऑपरेटर के रूप में पंजीकरण
Location|स्थान
Crane Type|क्रेन का प्रकार
Date|तारीख़
Pick a date|तारीख़ चुनें
Find a Crane|क्रेन खोजें
Crane Categories|क्रेन श्रेणियाँ
Verified Operators|जाँचे हुए ऑपरेटर
6 App Languages|ऐप में 6 भाषाएँ
Live GPS|लाइव GPS
Real-Time Tracking|रियल-टाइम ट्रैकिंग
Our Services|हमारी सेवाएँ
A crane for every kind of job|हर काम के लिए एक क्रेन
Seven crane types, from a quick yard lift to the heaviest bridge girder.|सात तरह की क्रेन, यार्ड के छोटे काम से लेकर सबसे भारी पुल गर्डर तक।
Road-ready · Quick setup|सड़क पर तैयार · जल्दी सेटअप
Mounted on a multi-axle carrier for rapid highway arrival. The all-round choice for urban buildings and industrial lifts.|कई धुरी वाले वाहन पर लगी, हाईवे से जल्दी पहुँचती है। शहरी इमारतों और औद्योगिक कामों के लिए हर तरह से सही।
Capacity|क्षमता
Max reach|अधिकतम पहुँच
Reach|पहुँच
Terrain|ज़मीन
Setup time|सेटअप समय
Paved & Site Roads|पक्की और साइट की सड़कें
Steel erection|स्टील ढाँचा खड़ा करना
Precast slabs|प्रीकास्ट स्लैब
HVAC & DG sets|AC और जनरेटर सेट
Book this crane|यह क्रेन बुक करें
From request to finished job in four clear steps|अनुरोध से काम पूरा होने तक चार आसान कदम
Submit Your Request|अपना अनुरोध भेजें
Choose crane type, tonnage, site pin and time.|क्रेन का प्रकार, टन क्षमता, साइट का स्थान और समय चुनें।
Get Confirmation|पुष्टि पाएँ
Nearby verified owners respond fast with clear rates.|आस-पास के जाँचे हुए मालिक साफ़ दरों के साथ जल्दी जवाब देते हैं।
Track Progress|प्रगति देखें
Follow your crane live on the map to your site.|नक्शे पर देखें कि आपकी क्रेन साइट की ओर कहाँ पहुँची है।
Job Completed|काम पूरा
Close safely with OTP & get your digital receipt.|OTP से काम सुरक्षित बंद करें और डिजिटल रसीद पाएँ।
Step|कदम
Helpful capacity notes guide you before you send.|भेजने से पहले क्षमता से जुड़े सुझाव आपकी मदद करते हैं।
See full upfront breakdown and pay a small advance online.|पूरा हिसाब पहले देखें और थोड़ा एडवांस ऑनलाइन दें।
Real-time GPS ETA keeps your site team ready.|GPS से पहुँचने का समय पता रहता है, ताकि साइट टीम तैयार रहे।
Pay the balance online and download your invoice.|बाकी रकम ऑनलाइन दें और इनवॉइस डाउनलोड करें।
Transparent & Fair Pricing|साफ़ और सही कीमत
No hidden charges. Owners set clear rates upfront and you see the full breakdown before booking.|कोई छिपा शुल्क नहीं। मालिक दरें पहले बताते हैं और बुकिंग से पहले आप पूरा हिसाब देखते हैं।
Hourly Booking|घंटे के हिसाब से बुकिंग
Owner Rate|मालिक की दर
/ hour|/ घंटा
Best for quick urban lifts, unloading, and short utility jobs.|शहर के छोटे लिफ़्ट, सामान उतारने और कम समय के कामों के लिए बेहतर।
Verified operator included|जाँचा हुआ ऑपरेटर शामिल
Upfront mobilization & distance fee|आने-जाने और दूरी का शुल्क पहले से साफ़
Minimum hours set clearly by owner|न्यूनतम घंटे मालिक पहले बताता है
Digital receipt & OTP job closure|डिजिटल रसीद और OTP से काम बंद
Check Hourly Cranes|घंटे वाली क्रेन देखें
Most Popular|सबसे लोकप्रिय
Daily Booking|रोज़ के हिसाब से बुकिंग
Clear Estimate|साफ़ अनुमान
/ day|/ दिन
Ideal for full-shift construction, steel erection, and slab work.|पूरी शिफ़्ट के निर्माण, स्टील और स्लैब के काम के लिए सही।
Verified crane & HMV operator|जाँची हुई क्रेन और HMV ऑपरेटर
All taxes & extras shown upfront|सभी टैक्स और अतिरिक्त शुल्क पहले दिखते हैं
Live GPS tracking to your site|साइट तक लाइव GPS ट्रैकिंग
Pay small advance via UPI or card|UPI या कार्ड से थोड़ा एडवांस दें
Book Daily Shift|रोज़ की शिफ़्ट बुक करें
Long Term|लंबी अवधि
Fleet Quote|फ़्लीट कोटेशन
/ month|/ महीना
Built for infrastructure, factories, and multi-month high-rise sites.|इन्फ्रास्ट्रक्चर, फ़ैक्ट्री और कई महीनों की ऊँची इमारतों की साइट के लिए।
Dedicated verified operator|आपके लिए अलग जाँचा हुआ ऑपरेटर
Owner-managed maintenance support|रखरखाव की ज़िम्मेदारी मालिक की
Flexible weekly or monthly terms|हफ़्ते या महीने की आसान शर्तें
Complete billing & ledger history|पूरा बिल और हिसाब का रिकॉर्ड
Request Fleet Quote|फ़्लीट कोटेशन माँगें
4 Hours|4 घंटे
8 Hours (Full Day)|8 घंटे (पूरा दिन)
Weekly / Monthly|साप्ताहिक / मासिक
Who It's For|यह किसके लिए है
One app, built around the three people behind every lift.|एक ऐप, हर लिफ़्ट से जुड़े तीन लोगों के लिए।
Customers|ग्राहक
For Customers|ग्राहकों के लिए
Book verified cranes easily and get your lift done on time.|जाँची हुई क्रेन आसानी से बुक करें और काम समय पर पूरा करें।
Quick booking across 7 specialized crane categories|7 तरह की क्रेन में तुरंत बुकिंग
Live GPS tracking from owner yard to your site|मालिक के यार्ड से आपकी साइट तक लाइव GPS ट्रैकिंग
Upfront estimate & safe online payment via UPI or card|पहले से अनुमान और UPI या कार्ड से सुरक्षित भुगतान
OTP job completion & instant digital receipts|OTP से काम पूरा और तुरंत डिजिटल रसीद
Crane Owners|क्रेन मालिक
For Crane Owners|क्रेन मालिकों के लिए
First month free—receive nearby job requests and manage your fleet.|पहला महीना मुफ़्त — आस-पास के काम पाएँ और अपनी क्रेन संभालें।
Instant job alerts from verified sites near your yard|यार्ड के पास की जाँची हुई साइट से तुरंत काम की सूचना
Set your own hourly, daily, or monthly rates|घंटे, दिन या महीने की दर खुद तय करें
Assign verified operators & track live job status|ऑपरेटर लगाएँ और काम की स्थिति लाइव देखें
Clear earnings, advances & settlement ledger|कमाई, एडवांस और भुगतान का साफ़ हिसाब
Register Your Fleet|अपनी क्रेन पंजीकृत करें
Operators|ऑपरेटर
For Operators|ऑपरेटरों के लिए
Receive dispatched jobs, navigate to sites, and track every payout.|काम पाएँ, साइट तक रास्ता देखें और हर भुगतान पर नज़र रखें।
Get direct job assignments from your fleet owner|अपने मालिक से सीधे काम पाएँ
Turn-by-turn site navigation & step-by-step check-in|साइट तक रास्ता और कदम-दर-कदम चेक-इन
Keep HMV licence, safety checklists & ID verified|HMV लाइसेंस, सुरक्षा सूची और पहचान पत्र जाँचे हुए रखें
App in 6 languages, including Hindi & Telugu|हिंदी और तेलुगु समेत 6 भाषाओं में ऐप
Apply as Operator|ऑपरेटर के लिए आवेदन करें
On the Go|चलते-फिरते
Book Anytime,|कभी भी,
Anywhere|कहीं भी बुक करें
Our mobile app makes crane booking faster and clearer—from live GPS tracking to digital receipts in your own language.|हमारा ऐप क्रेन बुकिंग को तेज़ और आसान बनाता है — लाइव GPS ट्रैकिंग से डिजिटल रसीद तक, आपकी अपनी भाषा में।
Partner Registration|पार्टनर पंजीकरण
Instant Booking|तुरंत बुकिंग
Request nearby verified cranes in seconds|कुछ सेकंड में पास की जाँची हुई क्रेन मँगाएँ
Live Tracking|लाइव ट्रैकिंग
Follow your crane street-by-street on the map|नक्शे पर अपनी क्रेन को हर गली से आते देखें
OTP Job Closure|OTP से काम बंद
Confirm completion safely with a 4-digit code|4 अंकों के कोड से काम पूरा होने की पुष्टि करें
Easy Payments|आसान भुगतान
Pay via UPI, card or net banking with receipts|UPI, कार्ड या नेट बैंकिंग से भुगतान, रसीद के साथ
Available in 6 languages|6 भाषाओं में उपलब्ध
FAQ|सवाल-जवाब
Frequently Asked Questions|अक्सर पूछे जाने वाले सवाल
Frequently asked questions|अक्सर पूछे जाने वाले सवाल
How quickly can I get a crane?|क्रेन कितनी जल्दी मिल सकती है?
Your request goes to every suitable owner near your site at the same time, and the first owner who accepts gets the job. How soon the crane arrives depends on how close it is, and you can follow it live on the map.|आपका अनुरोध साइट के पास के सभी सही मालिकों को एक साथ जाता है, और जो पहले स्वीकार करता है उसे काम मिलता है। क्रेन कितनी जल्दी पहुँचेगी यह दूरी पर निर्भर है, और आप उसे नक्शे पर लाइव देख सकते हैं।
How is the price decided?|कीमत कैसे तय होती है?
The price is the crane hire for your hours or days, a distance charge when the site is far, any extra charges the owner has set, and taxes where they apply. You see the estimate before you send the request.|कीमत में आपके घंटों या दिनों का क्रेन किराया, साइट दूर होने पर दूरी शुल्क, मालिक के अतिरिक्त शुल्क और लागू टैक्स होते हैं। अनुरोध भेजने से पहले आप अनुमान देखते हैं।
Do I have to pay in advance?|क्या पहले भुगतान करना होता है?
Once an owner accepts, you pay a small advance online to confirm the booking. You pay the rest after the job is done.|मालिक के स्वीकार करने पर बुकिंग पक्की करने के लिए आप थोड़ा एडवांस ऑनलाइन देते हैं। बाकी रकम काम पूरा होने के बाद।
Are the operators trained and checked?|क्या ऑपरेटर प्रशिक्षित और जाँचे हुए हैं?
Yes. Operators upload their licence and ID, and our team verifies them before they can take any job.|हाँ। ऑपरेटर अपना लाइसेंस और पहचान पत्र अपलोड करते हैं, और कोई भी काम लेने से पहले हमारी टीम उनकी जाँच करती है।
Can I book a crane for a later date?|क्या बाद की तारीख़ के लिए क्रेन बुक कर सकते हैं?
Yes. Choose "Now" for an urgent job, or pick a date and time for later.|हाँ। तुरंत काम के लिए "अभी" चुनें, या बाद की तारीख़ और समय चुनें।
Which languages does the app support?|ऐप किन भाषाओं में है?
English, Hindi, Telugu, Tamil, Kannada and Malayalam. You can change the language any time in the app.|अंग्रेज़ी, हिंदी, तेलुगु, तमिल, कन्नड़ और मलयालम। आप ऐप में कभी भी भाषा बदल सकते हैं।
Need help with a booking?|बुकिंग में मदद चाहिए?
Call +91|कॉल करें +91
Contact us|हमसे संपर्क करें
Contact Us|हमसे संपर्क करें
Ready to|क्या आप तैयार हैं
Lift Your Next Project?|अपने अगले प्रोजेक्ट के लिए?
Book a verified crane today and track it live to your site.|आज ही जाँची हुई क्रेन बुक करें और साइट तक लाइव देखें।
Get Started|शुरू करें
LIFTING A BETTER TOMORROW|बेहतर कल की ओर
Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.|तेज़ी, सुरक्षा और साफ़ कीमत के लिए बनी नई पीढ़ी की क्रेन बुकिंग सेवा।
Navigation|पेज
Home Base|मुख्य पेज
Pricing & Trust|कीमत और भरोसा
Operational FAQ|सवाल-जवाब
Solutions|समाधान
For Customers & Contractors|ग्राहक और ठेकेदार
For Fleet Owners|क्रेन मालिकों के लिए
For Certified Operators|प्रमाणित ऑपरेटरों के लिए
Owner Portal|मालिक पोर्टल
About Cranezo|Cranezo के बारे में
Control Hub|संपर्क केंद्र
Connected Fleet|हमसे जुड़े रहें
Book, track, and stay connected with verified crane owners across India.|पूरे भारत के जाँचे हुए क्रेन मालिकों से बुक करें, ट्रैक करें और जुड़े रहें।
Terms of Service|सेवा की शर्तें
Privacy Policy|गोपनीयता नीति
Select Location|स्थान चुनें
Your site area|आपकी साइट का इलाका
See nearby owners and live estimates in the Cranezo app.|पास के मालिक और लाइव अनुमान Cranezo ऐप में देखें।
Fixed Base|स्थिर आधार
Soft & Rough Soil|नरम और ऊबड़-खाबड़ मिट्टी
Highways & Urban|हाईवे और शहर
Factories & Yards|फ़ैक्ट्री और यार्ड
Mud & Unpaved|कीचड़ और कच्ची ज़मीन
All Terrains|हर तरह की ज़मीन
Project Rig|प्रोजेक्ट सेटअप
Heavy Rig|भारी सेटअप
Fixed mast · High-rise|स्थिर खंभा · ऊँची इमारत
Tall fixed cranes that lift to great heights, built for multi-storey residential and commercial high-rise construction.|बहुत ऊँचाई तक उठाने वाली स्थिर क्रेन, बहुमंज़िला आवासीय और व्यावसायिक निर्माण के लिए।
High-rise towers|ऊँची इमारतें
Commercial IT parks|व्यावसायिक IT पार्क
Long-span slabs|लंबे स्लैब
Tracked · Ultra-heavy|ट्रैक वाली · बहुत भारी
Runs on heavy steel tracks that spread massive ground loads. Engineered for bridges, viaducts, and soft terrain.|भारी स्टील ट्रैक पर चलती है जो वज़न को ज़मीन पर फैला देते हैं। पुल, फ़्लाईओवर और नरम ज़मीन के लिए।
Bridge girders|पुल गर्डर
Power plants|बिजली घर
Heavy piling|भारी पाइलिंग
Highway speed · Multi-stop|हाईवे की रफ़्तार · कई जगह
Drives on highways at normal road speed and deploys outriggers in minutes—built for short, multi-stop site jobs.|सामान्य रफ़्तार से हाईवे पर चलती है और मिनटों में तैयार होती है — कई जगहों के छोटे कामों के लिए।
Telecom towers|टेलीकॉम टावर
Transformer swaps|ट्रांसफ़ॉर्मर बदलना
Multi-site shifts|कई साइट पर काम
Compact · Moves with load|छोटी · वज़न लेकर चलती है
Compact and able to drive while carrying the load, ideal for factories, fabrication sheds, and tight yards.|छोटी और वज़न उठाकर चलने वाली, फ़ैक्ट्री, वर्कशेड और तंग यार्ड के लिए सही।
Factory machinery|फ़ैक्ट्री की मशीनें
Warehouse loading|गोदाम में लोडिंग
Tight lanes|तंग गलियाँ
4WD · Mud & slopes|4WD · कीचड़ और ढलान
Four-wheel drive with oversized tyres for uneven, muddy, or unfinished sites where standard road cranes cannot go.|बड़े टायर और चार पहियों की ड्राइव, उन कच्ची या कीचड़ वाली साइट के लिए जहाँ आम क्रेन नहीं पहुँचती।
Unpaved infra sites|कच्ची निर्माण साइट
Pipeline laying|पाइपलाइन बिछाना
Monsoon earthwork|बरसात में मिट्टी का काम
Road speed + off-road|सड़क की रफ़्तार + कच्चे रास्ते
Highway speed combined with multi-axle all-wheel steering for heavy industrial and mega-infrastructure projects.|हाईवे की रफ़्तार और सभी पहियों का स्टीयरिंग, भारी औद्योगिक और बड़े इन्फ्रास्ट्रक्चर प्रोजेक्ट के लिए।
Wind turbines|पवन चक्की
Refineries|रिफ़ाइनरी
Metro viaducts|मेट्रो पुल
Pick this when your site has road access and you need fast arrival with medium-to-heavy lifting.|जब साइट तक सड़क हो और जल्दी पहुँचकर मध्यम से भारी वज़न उठाना हो, तब इसे चुनें।
Required for continuous concrete, rebar, and formwork hoisting across tall building footprints.|ऊँची इमारतों में लगातार कंक्रीट, सरिया और शटरिंग ऊपर पहुँचाने के लिए ज़रूरी।
Ideal for multi-day or monthly heavy engineering lifts where stability on soft ground matters.|कई दिनों या महीनों के भारी कामों के लिए सही, जहाँ नरम ज़मीन पर स्थिरता ज़रूरी हो।
Choose this when your work spans multiple locations or highway corridors in the same day.|जब एक ही दिन में कई जगहों या हाईवे पर काम हो, तब इसे चुनें।
Best value for 10T–20T lifts where the crane needs to carry materials across a yard or shed.|10T–20T के उन कामों के लिए किफ़ायती, जहाँ सामान यार्ड या शेड में एक जगह से दूसरी जगह ले जाना हो।
Essential when approach roads are unpaved, sloped, or wet and standard tyres would slip.|जब रास्ता कच्चा, ढलान वाला या गीला हो और आम टायर फिसलें, तब ज़रूरी।
Combines highway travel speed with multi-axle off-road strength for mega infrastructure lifts.|बड़े प्रोजेक्ट के भारी कामों के लिए हाईवे की रफ़्तार और कच्चे रास्ते की ताकत।
Making it simple to book a verified crane you can trust|भरोसेमंद क्रेन बुक करना आसान बनाना
Cranezo connects site teams and builders with verified crane owners and operators—with clear upfront prices, live GPS tracking, and digital receipts.|Cranezo साइट टीम और बिल्डरों को जाँचे हुए क्रेन मालिकों और ऑपरेटरों से जोड़ता है — साफ़ कीमत, लाइव GPS ट्रैकिंग और डिजिटल रसीद के साथ।
100% Checked Fleet|100% जाँची हुई क्रेन
RC, Insurance & HMV Licence Verified|RC, बीमा और HMV लाइसेंस की जाँच
Why We Exist|हम क्यों हैं
Replacing endless broker calls with direct, transparent dispatch|दलालों को बार-बार फ़ोन करने की जगह सीधी और साफ़ बुकिंग
Traditionally, hiring a crane means a chain of uncertain phone calls—who has one available, how far away is it, what will it actually cost, and when will it arrive?|आम तौर पर क्रेन किराए पर लेने के लिए कई फ़ोन करने पड़ते हैं — किसके पास क्रेन है, कितनी दूर है, असल में कितना खर्च होगा और कब पहुँचेगी?
Cranezo puts the entire workflow in one place. You select the crane type, pin your site, and send one request that reaches verified owners nearby simultaneously. Pricing, live map tracking, OTP completion, and GST receipts stay clear from start to finish.|Cranezo में सब कुछ एक जगह है। क्रेन का प्रकार चुनें, साइट का स्थान लगाएँ और एक अनुरोध भेजें जो पास के सभी जाँचे हुए मालिकों तक एक साथ पहुँचता है। कीमत, लाइव ट्रैकिंग, OTP और GST रसीद शुरू से आख़िर तक साफ़ रहते हैं।
7 Types|7 प्रकार
10T to 1000T+ fleet range|10T से 1000T+ तक की क्रेन
6 Languages|6 भाषाएँ
Yard-to-site tracking|यार्ड से साइट तक ट्रैकिंग
Ecosystem|हमारा नेटवर्क
One connected platform for every role on site|साइट के हर व्यक्ति के लिए एक प्लेटफ़ॉर्म
Customers & Contractors|ग्राहक और ठेकेदार
Builders, factories, and site engineers book by the hour, day, or month with clear upfront pricing and live map tracking.|बिल्डर, फ़ैक्ट्री और साइट इंजीनियर घंटे, दिन या महीने के लिए साफ़ कीमत और लाइव ट्रैकिंग के साथ बुक करते हैं।
Get the app|ऐप पाएँ
Get the App|ऐप पाएँ
Fleet owners receive nearby customer requests directly, set their own rates, assign operators, and track earnings cleanly.|क्रेन मालिकों को पास के ग्राहकों के अनुरोध सीधे मिलते हैं, वे अपनी दर तय करते हैं, ऑपरेटर लगाते हैं और कमाई देखते हैं।
Register your fleet|अपनी क्रेन पंजीकृत करें
Certified Operators|प्रमाणित ऑपरेटर
Operators receive job alerts, navigate directly to site pins, follow multilingual safety checks, and view transparent payouts.|ऑपरेटरों को काम की सूचना मिलती है, वे सीधे साइट पहुँचते हैं, अपनी भाषा में सुरक्षा जाँच करते हैं और भुगतान साफ़ देखते हैं।
Apply as operator|ऑपरेटर के लिए आवेदन
Our Standards|हमारे मानक
Four promises built into every booking|हर बुकिंग के साथ चार वादे
Verified Trust|जाँचा हुआ भरोसा
Every crane’s RC, insurance, and operator HMV licence is reviewed before taking jobs.|काम लेने से पहले हर क्रेन की RC, बीमा और ऑपरेटर का HMV लाइसेंस जाँचा जाता है।
Upfront Clarity|पहले से साफ़ हिसाब
Hire rate, mobilization distance, and taxes are shown clearly before you confirm.|पुष्टि से पहले किराया, दूरी और टैक्स साफ़ दिखते हैं।
Fast Matching|तेज़ मिलान
Requests broadcast to suitable nearby owners at once—the first to accept gets the job.|अनुरोध पास के सभी सही मालिकों को एक साथ जाता है — जो पहले स्वीकार करे, काम उसका।
OTP Closure|OTP से काम बंद
Jobs only close when your site team shares the 4-digit completion code with the operator.|काम तभी बंद होता है जब आपकी टीम ऑपरेटर को 4 अंकों का कोड बताती है।
Safety First|सुरक्षा पहले
How we verify owners, cranes & operators|हम मालिक, क्रेन और ऑपरेटर की जाँच कैसे करते हैं
Fleet Papers Reviewed:|क्रेन के कागज़ों की जाँच:
Registration Certificate (RC), fitness, and crane insurance checked before listing.|सूची में डालने से पहले रजिस्ट्रेशन (RC), फ़िटनेस और बीमा की जाँच।
Operator Credentials:|ऑपरेटर के दस्तावेज़:
Valid Heavy Motor Vehicle (HMV) driving licence and government ID verified by our team.|हमारी टीम वैध HMV ड्राइविंग लाइसेंस और सरकारी पहचान पत्र जाँचती है।
Multilingual Safety Checklists:|कई भाषाओं में सुरक्षा सूची:
Operators read safety & operating procedures in their own language.|ऑपरेटर सुरक्षा के नियम अपनी भाषा में पढ़ते हैं।
Digital Audit Trail:|डिजिटल रिकॉर्ड:
Every arrival, setup, completion OTP, and payment receipt is logged securely.|हर आगमन, सेटअप, OTP और भुगतान रसीद सुरक्षित दर्ज होती है।
Download the Cranezo app or write to our team for fleet onboarding.|Cranezo ऐप डाउनलोड करें या क्रेन जोड़ने के लिए हमारी टीम को लिखें।
Everything is in the Cranezo app|सब कुछ Cranezo ऐप में है
Download Cranezo to book cranes, receive jobs and track your work.|क्रेन बुक करने, काम पाने और ट्रैक करने के लिए Cranezo डाउनलोड करें।
Contact Support|सहायता से संपर्क
We are here to help your site move|आपकी साइट का काम चलता रहे, हम मदद के लिए हैं
Questions about an active booking, fleet onboarding, or operator verification? Reach us directly by phone, WhatsApp, or email.|बुकिंग, क्रेन जोड़ने या ऑपरेटर जाँच से जुड़ा सवाल? फ़ोन, WhatsApp या ईमेल से सीधे बात करें।
Phone & Dispatch Desk|फ़ोन सहायता
Call now|अभी कॉल करें
Email Support|ईमेल सहायता
Open email|ईमेल खोलें
Copy email|ईमेल कॉपी करें
Copied!|कॉपी हो गया!
Already booked in the app?|ऐप से बुक कर चुके हैं?
Open|खोलें
Help & Support|मदद और सहायता
inside the Cranezo mobile app to link your booking ID—it reaches our dispatch team fastest.|Cranezo ऐप के अंदर, ताकि बुकिंग ID जुड़ जाए — यह हमारी टीम तक सबसे जल्दी पहुँचता है।
Register Fleet / Operator|क्रेन / ऑपरेटर पंजीकरण
Send us a message|हमें संदेश भेजें
Choose a topic and fill out the details below.|विषय चुनें और नीचे जानकारी भरें।
Booking Help|बुकिंग में मदद
Crane Owner Onboarding|क्रेन मालिक पंजीकरण
Operator Registration|ऑपरेटर पंजीकरण
Payments & Receipts|भुगतान और रसीद
General Enquiry|सामान्य पूछताछ
Your name|आपका नाम
Phone number (optional)|फ़ोन नंबर (वैकल्पिक)
Email address|ईमेल पता
How can we help?|हम कैसे मदद करें?
Open in Email App|ईमेल ऐप में खोलें
This prepares your message with your selected topic in your default email client.|आपका संदेश चुने गए विषय के साथ आपके ईमेल ऐप में तैयार होगा।
Full name|पूरा नाम
10-digit mobile|10 अंकों का मोबाइल
10-digit mobile number|10 अंकों का मोबाइल नंबर
Share your crane requirement, city, or question...|अपनी क्रेन की ज़रूरत, शहर या सवाल लिखें...
Crane hire for every kind of lift|हर तरह के काम के लिए किराए पर क्रेन
Seven crane types from verified owners, with an operator, clear prices and live tracking.|जाँचे हुए मालिकों से सात तरह की क्रेन — ऑपरेटर, साफ़ कीमत और लाइव ट्रैकिंग के साथ।
All cranes|सभी क्रेन
Search by crane or job|क्रेन या काम से खोजें
No crane matches your search.|आपकी खोज से कोई क्रेन नहीं मिली।
View Details|पूरी जानकारी
Enquire Now|पूछताछ करें
Compare cranes|क्रेन की तुलना करें
Crane|क्रेन
Not sure which crane you need?|समझ नहीं आ रहा कौन सी क्रेन चाहिए?
Tell us your load, height and site. We will help you choose.|वज़न, ऊँचाई और साइट बताइए। हम चुनने में मदद करेंगे।
Talk to an Expert|विशेषज्ञ से बात करें
How crane hire is priced|क्रेन किराया कैसे तय होता है
Each owner sets an hourly rate and a minimum number of hours for their crane. Many owners give a discount when you book more hours, and you see the price for each choice before you book.|हर मालिक अपनी क्रेन की प्रति घंटा दर और न्यूनतम घंटे तय करता है। कई मालिक ज़्यादा घंटे बुक करने पर छूट देते हैं, और बुकिंग से पहले आप हर विकल्प की कीमत देखते हैं।
Crane hire for the hours or days you choose|आपके चुने घंटों या दिनों का क्रेन किराया
A lower price for longer bookings, where the owner offers it|लंबी बुकिंग पर कम कीमत, जहाँ मालिक देता हो
A distance charge only when the site is far from the crane|दूरी शुल्क तभी, जब साइट क्रेन से दूर हो
Owner charges and GST, where they apply, shown before you pay|मालिक के शुल्क और GST, जहाँ लागू हों, भुगतान से पहले दिखते हैं
Specifications|तकनीकी विवरण
About this crane|इस क्रेन के बारे में
Where it is used|इसका उपयोग कहाँ होता है
Benefits|फ़ायदे
Before you book|बुकिंग से पहले
Other cranes|अन्य क्रेन
Book and manage your|अपनी
site job|साइट का काम
online|ऑनलाइन बुक करें
Fast, reliable and affordable.|तेज़, भरोसेमंद और किफ़ायती।
I own cranes|मेरे पास क्रेन है
Register my fleet|अपनी क्रेन पंजीकृत करें
I am an operator|मैं ऑपरेटर हूँ
Find crane work|क्रेन का काम पाएँ
Or fill the short form|या छोटा फ़ॉर्म भरें
Why Cranezo|Cranezo क्यों
Everything for steady crane work, in one app|लगातार काम के लिए सब कुछ, एक ऐप में
Jobs come to you|काम आपके पास आता है
Nearby customers send a request and your phone rings. Accept, and the job is yours.|पास के ग्राहक अनुरोध भेजते हैं और आपका फ़ोन बजता है। स्वीकार करें, काम आपका।
Clear payments|साफ़ भुगतान
Every job shows what the customer paid, the platform fee and your share. Owners and operators can see the full history.|हर काम में दिखता है कि ग्राहक ने कितना दिया, प्लेटफ़ॉर्म शुल्क और आपका हिस्सा। पूरा रिकॉर्ड देख सकते हैं।
Daily, monthly or per job|रोज़, महीने या हर काम के हिसाब से
Operators can be paid per job or a fixed monthly salary. Customers book by the hour, day or month.|ऑपरेटर को हर काम का या महीने का वेतन मिल सकता है। ग्राहक घंटे, दिन या महीने के लिए बुक करते हैं।
Live tracking|लाइव ट्रैकिंग
The customer watches the crane arrive on the map, so there are fewer calls and no confusion.|ग्राहक नक्शे पर क्रेन को आते देखता है, इसलिए कम फ़ोन और कोई उलझन नहीं।
Verified and safe|जाँचा हुआ और सुरक्षित
Cranes and operators are checked before they work, and every operator reads the safety rules in their own language.|काम से पहले क्रेन और ऑपरेटर की जाँच होती है, और हर ऑपरेटर अपनी भाषा में सुरक्षा नियम पढ़ता है।
In your language|आपकी भाषा में
The Cranezo app works in English, Hindi, Telugu, Tamil, Kannada and Malayalam.|Cranezo ऐप अंग्रेज़ी, हिंदी, तेलुगु, तमिल, कन्नड़ और मलयालम में चलता है।
How it works|यह कैसे काम करता है
Three simple steps|तीन आसान कदम
Fill the short form|छोटा फ़ॉर्म भरें
One minute. Tell us about your cranes or your skills.|एक मिनट। अपनी क्रेन या अपने हुनर के बारे में बताइए।
We call you|हम आपको फ़ोन करते हैं
Our team talks to you and checks your details and documents.|हमारी टीम आपसे बात करके जानकारी और कागज़ जाँचती है।
Start getting jobs|काम मिलना शुरू
Install the Cranezo app and take your first booking.|Cranezo ऐप लगाएँ और पहली बुकिंग लें।
Registration|पंजीकरण
Takes about one minute. Fields marked * are needed.|लगभग एक मिनट लगता है। * वाले खाने ज़रूरी हैं।
I am|मैं हूँ
Crane Owner|क्रेन मालिक
Crane Operator|क्रेन ऑपरेटर
Owner / Business name *|मालिक / कंपनी का नाम *
Full name (as on your license / ID) *|पूरा नाम (लाइसेंस / पहचान पत्र के अनुसार) *
Owner or company name|मालिक या कंपनी का नाम
Your full name|आपका पूरा नाम
Mobile and WhatsApp number *|मोबाइल और WhatsApp नंबर *
10 digit number|10 अंकों का नंबर
Base yard location and operating areas *|यार्ड का स्थान और काम के इलाके *
Current city / home location and work preference *|शहर / घर का स्थान और पसंद का काम *
Yard city, areas you serve|यार्ड का शहर, जहाँ आप सेवा देते हैं
City, daily or monthly jobs|शहर, रोज़ या महीने का काम
Types of equipment you own *|आपके पास कौन सी मशीनें हैं *
Which other equipment?|और कौन सी मशीन?
Hydra Crane (12T / 14T / 15T)|हाइड्रा क्रेन (12T / 14T / 15T)
Mobile / Telescopic Crane (20T - 50T+)|मोबाइल / टेलीस्कोपिक क्रेन (20T - 50T+)
Crawler / Lattice Boom Crane|क्रॉलर / लैटिस बूम क्रेन
Forklift / Boom Lift|फ़ोर्कलिफ़्ट / बूम लिफ़्ट
Flatbed / Low-Bed Trailer|फ़्लैटबेड / लो-बेड ट्रेलर
Other|अन्य
Total fleet count and crane models / tonnage *|कुल मशीनें और उनके मॉडल / टन क्षमता *
Do you supply trained operators with your machines? *|क्या आप मशीन के साथ ऑपरेटर देते हैं? *
Yes, machine with operator|हाँ, मशीन ऑपरेटर के साथ
Machine only (dry lease)|सिर्फ़ मशीन
Both options available|दोनों विकल्प
Documents you can share (optional)|दस्तावेज़ जो आप भेज सकते हैं (वैकल्पिक)
RC Book|RC बुक
Crane Insurance Copy|क्रेन बीमा की कॉपी
Owner ID Proof|मालिक का पहचान पत्र
We will ask you to send clear photos on WhatsApp|हम आपसे WhatsApp पर साफ़ फ़ोटो भेजने को कहेंगे
for quick verification.|ताकि जाँच जल्दी हो।
Primary role *|मुख्य काम *
Hydra Crane Operator|हाइड्रा क्रेन ऑपरेटर
Mobile / Telescopic Crane Operator|मोबाइल / टेलीस्कोपिक क्रेन ऑपरेटर
Forklift / Trailer Operator|फ़ोर्कलिफ़्ट / ट्रेलर ऑपरेटर
Rigger / Signalman / Helper|रिगर / सिग्नलमैन / हेल्पर
Crane models and tonnage you have worked on, and years of experience *|किन क्रेन पर काम किया है और कितने साल का अनुभव *
License and certification status *|लाइसेंस और प्रमाणपत्र *
Valid HMV (Heavy Motor Vehicle) Driving License|वैध HMV (भारी वाहन) ड्राइविंग लाइसेंस
LMV License only|सिर्फ़ LMV लाइसेंस
Certified Rigger / Safety Trained (No HMV license)|प्रमाणित रिगर / सुरक्षा प्रशिक्षित (HMV लाइसेंस नहीं)
Trainee / Helper|प्रशिक्षु / हेल्पर
Driving License|ड्राइविंग लाइसेंस
Aadhaar / ID Proof|आधार / पहचान पत्र
Operator Certificate|ऑपरेटर प्रमाणपत्र
We will ask you to send a clear photo on WhatsApp|हम आपसे WhatsApp पर साफ़ फ़ोटो भेजने को कहेंगे
Send my details|मेरी जानकारी भेजें
Sending…|भेजा जा रहा है…
Could not send. Please try again.|भेज नहीं पाए। कृपया दोबारा कोशिश करें।
Thank you!|धन्यवाद!
We received your details. Our team will call you on|आपकी जानकारी मिल गई। हमारी टीम आपको इस नंबर पर फ़ोन करेगी:
In a hurry? Call or WhatsApp|जल्दी है? फ़ोन या WhatsApp करें
Add another registration|एक और पंजीकरण करें
Book cranes. Run cranes. Get paid clearly.|क्रेन बुक करें। क्रेन चलाएँ। साफ़ भुगतान पाएँ।
Call / WhatsApp:|कॉल / WhatsApp:
Delete Account|खाता हटाएँ
Data & Privacy Control|डेटा और गोपनीयता
Delete your Cranezo account|अपना Cranezo खाता हटाएँ
You can request permanent deletion of your Cranezo account and personal data at any time.|आप कभी भी अपना Cranezo खाता और निजी जानकारी हमेशा के लिए हटाने का अनुरोध कर सकते हैं।
1. Submit Request|1. अनुरोध भेजें
Raise a “Delete my account” support ticket inside the Cranezo app, or submit the form below.|Cranezo ऐप में “Delete my account” सहायता टिकट बनाएँ, या नीचे का फ़ॉर्म भरें।
2. OTP Verification|2. OTP से पुष्टि
Our support team confirms the deletion request using a one-time code sent to your registered mobile number.|हमारी टीम आपके मोबाइल पर भेजे गए कोड से अनुरोध की पुष्टि करती है।
3. Deleted Within 30 Days|3. 30 दिन में हटा दिया जाता है
Personal profile, uploaded documents, crane listings, and notification tokens are permanently removed.|निजी प्रोफ़ाइल, दस्तावेज़, क्रेन की सूची और सूचना टोकन हमेशा के लिए हटा दिए जाते हैं।
What is deleted|क्या हटाया जाता है
Your profile (name, mobile number, email, photo, address), uploaded documents (licence, ID, business papers), crane listings and photos, saved devices, push-notification tokens, and support messages.|आपकी प्रोफ़ाइल (नाम, मोबाइल, ईमेल, फ़ोटो, पता), दस्तावेज़ (लाइसेंस, पहचान पत्र, व्यापार के कागज़), क्रेन की सूची और फ़ोटो, सेव डिवाइस, सूचना टोकन और सहायता संदेश।
What we may retain|क्या रखा जा सकता है
Booking, payment, invoice, and settlement records are retained as required by Indian tax and accounting law (without personal profile details where possible). Open safety complaints or disputes are retained until resolved.|बुकिंग, भुगतान, इनवॉइस और हिसाब के रिकॉर्ड भारतीय टैक्स कानून के अनुसार रखे जाते हैं (जहाँ हो सके, निजी जानकारी के बिना)। खुली शिकायतें हल होने तक रखी जाती हैं।
Request account deletion|खाता हटाने का अनुरोध
Finish or cancel any active booking and settle pending balances before submitting. Deletion cannot be undone.|भेजने से पहले चालू बुकिंग पूरी या रद्द करें और बकाया चुकाएँ। हटाया गया खाता वापस नहीं आता।
Registered mobile number|पंजीकृत मोबाइल नंबर
Email|ईमेल
Send Deletion Request|हटाने का अनुरोध भेजें
Legal Documentation|कानूनी दस्तावेज़
Contents|विषय सूची
Loading document…|दस्तावेज़ खुल रहा है…
`;

export const HI = new Map(LINES.trim().split('\n').map((line) => line.trim().split('|')));

// text with a number or a name in it
export const HI_PATTERNS = [
  [/^Up to (.+)$/, (m) => `${m[1]} तक`],
  [/^Under (\d+) min$/, (m) => `${m[1]} मिनट से कम`],
  [/^([\d–-]+) min$/, (m) => `${m[1]} मिनट`],
];
