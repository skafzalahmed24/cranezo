// Kannada text of the public website. One line each: English|Kannada.
// The English must be exactly what the page shows. A line that is missing simply stays in English.
const LINES = `
Home|ಮುಖಪುಟ
About|ನಮ್ಮ ಬಗ್ಗೆ
Services|ಸೇವೆಗಳು
All Services|ಎಲ್ಲಾ ಸೇವೆಗಳು
Every crane in detail|ಪ್ರತಿ ಕ್ರೇನ್ ವಿವರವಾಗಿ
Crane Types & Specs|ಕ್ರೇನ್ ವಿಧಗಳು ಮತ್ತು ವಿವರ
Capacity, reach and terrain|ಸಾಮರ್ಥ್ಯ, ವ್ಯಾಪ್ತಿ ಮತ್ತು ನೆಲ
How It Works|ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ
Request to receipt in 4 steps|ವಿನಂತಿಯಿಂದ ರಸೀದಿಯವರೆಗೆ 4 ಹಂತ
Pricing|ಬೆಲೆ
Hourly, daily and monthly|ಗಂಟೆ, ದಿನ ಮತ್ತು ತಿಂಗಳ ಲೆಕ್ಕದಲ್ಲಿ
Benefits for Everyone|ಎಲ್ಲರಿಗೂ ಪ್ರಯೋಜನ
Customers, owners, operators|ಗ್ರಾಹಕರು, ಮಾಲೀಕರು, ಆಪರೇಟರ್‌ಗಳು
Mobile Crane|ಮೊಬೈಲ್ ಕ್ರೇನ್
Tower Crane|ಟವರ್ ಕ್ರೇನ್
Crawler Crane|ಕ್ರಾಲರ್ ಕ್ರೇನ್
Truck Crane|ಟ್ರಕ್ ಕ್ರೇನ್
Pick & Carry Crane|ಪಿಕ್ & ಕ್ಯಾರಿ ಕ್ರೇನ್
Rough Terrain Crane|ರಫ್ ಟೆರೇನ್ ಕ್ರೇನ್
All Terrain Crane|ಆಲ್ ಟೆರೇನ್ ಕ್ರೇನ್
Contact|ಸಂಪರ್ಕ
Join the Crew|ನಮ್ಮೊಂದಿಗೆ ಸೇರಿ
Download App|ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್
Download the App|ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ
Coming soon on|ಶೀಘ್ರದಲ್ಲೇ
Fast. Reliable. Verified Operators.|ವೇಗ. ನಂಬಿಕೆ. ಪರಿಶೀಲಿಸಿದ ಆಪರೇಟರ್‌ಗಳು.
Register as Owner|ಮಾಲೀಕರಾಗಿ ನೋಂದಾಯಿಸಿ
Register as Operator|ಆಪರೇಟರ್ ಆಗಿ ನೋಂದಾಯಿಸಿ
Location|ಸ್ಥಳ
Crane Type|ಕ್ರೇನ್ ವಿಧ
Date|ದಿನಾಂಕ
Pick a date|ದಿನಾಂಕ ಆಯ್ಕೆಮಾಡಿ
Find a Crane|ಕ್ರೇನ್ ಹುಡುಕಿ
Crane Categories|ಕ್ರೇನ್ ವರ್ಗಗಳು
Verified Operators|ಪರಿಶೀಲಿಸಿದ ಆಪರೇಟರ್‌ಗಳು
6 App Languages|ಆ್ಯಪ್‌ನಲ್ಲಿ 6 ಭಾಷೆಗಳು
Live GPS|ಲೈವ್ GPS
Real-Time Tracking|ರಿಯಲ್-ಟೈಮ್ ಟ್ರ್ಯಾಕಿಂಗ್
Our Services|ನಮ್ಮ ಸೇವೆಗಳು
A crane for every kind of job|ಪ್ರತಿ ಕೆಲಸಕ್ಕೂ ಒಂದು ಕ್ರೇನ್
Seven crane types, from a quick yard lift to the heaviest bridge girder.|ಏಳು ವಿಧದ ಕ್ರೇನ್‌ಗಳು, ಸಣ್ಣ ಯಾರ್ಡ್ ಕೆಲಸದಿಂದ ಭಾರಿ ಸೇತುವೆ ಗರ್ಡರ್‌ವರೆಗೆ.
Road-ready · Quick setup|ರಸ್ತೆಗೆ ಸಿದ್ಧ · ತ್ವರಿತ ಸೆಟಪ್
Mounted on a multi-axle carrier for rapid highway arrival. The all-round choice for urban buildings and industrial lifts.|ಬಹು ಆಕ್ಸಲ್ ವಾಹನದ ಮೇಲಿದ್ದು ಹೆದ್ದಾರಿಯಲ್ಲಿ ಬೇಗ ತಲುಪುತ್ತದೆ. ನಗರದ ಕಟ್ಟಡ ಮತ್ತು ಕೈಗಾರಿಕಾ ಕೆಲಸಗಳಿಗೆ ಸೂಕ್ತ.
Capacity|ಸಾಮರ್ಥ್ಯ
Max reach|ಗರಿಷ್ಠ ವ್ಯಾಪ್ತಿ
Reach|ವ್ಯಾಪ್ತಿ
Terrain|ನೆಲ
Setup time|ಸೆಟಪ್ ಸಮಯ
Paved & Site Roads|ಡಾಂಬರು ಮತ್ತು ಸೈಟ್ ರಸ್ತೆಗಳು
Steel erection|ಸ್ಟೀಲ್ ರಚನೆ ನಿಲ್ಲಿಸುವುದು
Precast slabs|ಪ್ರಿಕಾಸ್ಟ್ ಸ್ಲ್ಯಾಬ್‌ಗಳು
HVAC & DG sets|AC ಮತ್ತು ಜನರೇಟರ್
Book this crane|ಈ ಕ್ರೇನ್ ಬುಕ್ ಮಾಡಿ
From request to finished job in four clear steps|ವಿನಂತಿಯಿಂದ ಕೆಲಸ ಮುಗಿಯುವವರೆಗೆ ನಾಲ್ಕು ಸರಳ ಹಂತ
Submit Your Request|ನಿಮ್ಮ ವಿನಂತಿ ಕಳುಹಿಸಿ
Choose crane type, tonnage, site pin and time.|ಕ್ರೇನ್ ವಿಧ, ಟನ್, ಸ್ಥಳ ಮತ್ತು ಸಮಯ ಆಯ್ಕೆಮಾಡಿ.
Get Confirmation|ಖಚಿತತೆ ಪಡೆಯಿರಿ
Nearby verified owners respond fast with clear rates.|ಹತ್ತಿರದ ಪರಿಶೀಲಿಸಿದ ಮಾಲೀಕರು ಸ್ಪಷ್ಟ ದರದೊಂದಿಗೆ ಬೇಗ ಉತ್ತರಿಸುತ್ತಾರೆ.
Track Progress|ಪ್ರಗತಿ ನೋಡಿ
Follow your crane live on the map to your site.|ನಿಮ್ಮ ಸ್ಥಳಕ್ಕೆ ಬರುವ ಕ್ರೇನ್ ಅನ್ನು ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಲೈವ್ ನೋಡಿ.
Job Completed|ಕೆಲಸ ಮುಗಿಯಿತು
Close safely with OTP & get your digital receipt.|OTP ಯಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಮುಗಿಸಿ ಡಿಜಿಟಲ್ ರಸೀದಿ ಪಡೆಯಿರಿ.
Step|ಹಂತ
Helpful capacity notes guide you before you send.|ಕಳುಹಿಸುವ ಮೊದಲು ಸಾಮರ್ಥ್ಯದ ಸಲಹೆಗಳು ನೆರವಾಗುತ್ತವೆ.
See full upfront breakdown and pay a small advance online.|ಪೂರ್ತಿ ಲೆಕ್ಕ ಮೊದಲೇ ನೋಡಿ, ಸ್ವಲ್ಪ ಮುಂಗಡ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ.
Real-time GPS ETA keeps your site team ready.|GPS ಆಗಮನ ಸಮಯ ನಿಮ್ಮ ತಂಡವನ್ನು ಸಿದ್ಧವಾಗಿಡುತ್ತದೆ.
Pay the balance online and download your invoice.|ಬಾಕಿ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಪಾವತಿಸಿ ಇನ್‌ವಾಯ್ಸ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.
Transparent & Fair Pricing|ಪಾರದರ್ಶಕ, ನ್ಯಾಯಯುತ ಬೆಲೆ
No hidden charges. Owners set clear rates upfront and you see the full breakdown before booking.|ಗುಪ್ತ ಶುಲ್ಕವಿಲ್ಲ. ಮಾಲೀಕರು ದರ ಮೊದಲೇ ತಿಳಿಸುತ್ತಾರೆ, ಬುಕಿಂಗ್‌ಗೆ ಮುನ್ನ ಪೂರ್ತಿ ಲೆಕ್ಕ ಕಾಣುತ್ತದೆ.
Hourly Booking|ಗಂಟೆ ಲೆಕ್ಕದ ಬುಕಿಂಗ್
Owner Rate|ಮಾಲೀಕರ ದರ
/ hour|/ ಗಂಟೆ
Best for quick urban lifts, unloading, and short utility jobs.|ನಗರದ ಸಣ್ಣ ಲಿಫ್ಟ್, ಇಳಿಸುವಿಕೆ ಮತ್ತು ಅಲ್ಪ ಕಾಲದ ಕೆಲಸಗಳಿಗೆ ಸೂಕ್ತ.
Verified operator included|ಪರಿಶೀಲಿಸಿದ ಆಪರೇಟರ್ ಸೇರಿದೆ
Upfront mobilization & distance fee|ಆಗಮನ ಮತ್ತು ದೂರ ಶುಲ್ಕ ಮೊದಲೇ ಸ್ಪಷ್ಟ
Minimum hours set clearly by owner|ಕನಿಷ್ಠ ಗಂಟೆ ಮಾಲೀಕರು ಸ್ಪಷ್ಟವಾಗಿ ನಿಗದಿಪಡಿಸುತ್ತಾರೆ
Digital receipt & OTP job closure|ಡಿಜಿಟಲ್ ರಸೀದಿ ಮತ್ತು OTP ಯಿಂದ ಕೆಲಸ ಮುಕ್ತಾಯ
Check Hourly Cranes|ಗಂಟೆ ಲೆಕ್ಕದ ಕ್ರೇನ್ ನೋಡಿ
Most Popular|ಅತಿ ಜನಪ್ರಿಯ
Daily Booking|ದಿನದ ಬುಕಿಂಗ್
Clear Estimate|ಸ್ಪಷ್ಟ ಅಂದಾಜು
/ day|/ ದಿನ
Ideal for full-shift construction, steel erection, and slab work.|ಪೂರ್ತಿ ಶಿಫ್ಟ್ ನಿರ್ಮಾಣ, ಸ್ಟೀಲ್ ಮತ್ತು ಸ್ಲ್ಯಾಬ್ ಕೆಲಸಕ್ಕೆ ಸೂಕ್ತ.
Verified crane & HMV operator|ಪರಿಶೀಲಿಸಿದ ಕ್ರೇನ್ & HMV ಆಪರೇಟರ್
All taxes & extras shown upfront|ಎಲ್ಲಾ ತೆರಿಗೆ ಮತ್ತು ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ ಮೊದಲೇ ಕಾಣುತ್ತದೆ
Live GPS tracking to your site|ನಿಮ್ಮ ಸ್ಥಳದವರೆಗೆ ಲೈವ್ GPS ಟ್ರ್ಯಾಕಿಂಗ್
Pay small advance via UPI or card|UPI ಅಥವಾ ಕಾರ್ಡ್‌ನಿಂದ ಸ್ವಲ್ಪ ಮುಂಗಡ
Book Daily Shift|ದಿನದ ಶಿಫ್ಟ್ ಬುಕ್ ಮಾಡಿ
Long Term|ದೀರ್ಘಾವಧಿ
Fleet Quote|ಫ್ಲೀಟ್ ದರಪಟ್ಟಿ
/ month|/ ತಿಂಗಳು
Built for infrastructure, factories, and multi-month high-rise sites.|ಮೂಲಸೌಕರ್ಯ, ಕಾರ್ಖಾನೆ ಮತ್ತು ಹಲವು ತಿಂಗಳ ಎತ್ತರದ ಕಟ್ಟಡ ಸ್ಥಳಗಳಿಗೆ.
Dedicated verified operator|ನಿಮಗಾಗಿ ಪ್ರತ್ಯೇಕ ಪರಿಶೀಲಿತ ಆಪರೇಟರ್
Owner-managed maintenance support|ನಿರ್ವಹಣೆ ಮಾಲೀಕರ ಜವಾಬ್ದಾರಿ
Flexible weekly or monthly terms|ವಾರ ಅಥವಾ ತಿಂಗಳ ಸುಲಭ ಷರತ್ತು
Complete billing & ledger history|ಪೂರ್ತಿ ಬಿಲ್ ಮತ್ತು ಲೆಕ್ಕದ ದಾಖಲೆ
Request Fleet Quote|ಫ್ಲೀಟ್ ದರಪಟ್ಟಿ ಕೇಳಿ
4 Hours|4 ಗಂಟೆ
8 Hours (Full Day)|8 ಗಂಟೆ (ಪೂರ್ತಿ ದಿನ)
Weekly / Monthly|ವಾರ / ತಿಂಗಳು
Who It's For|ಇದು ಯಾರಿಗೆ
One app, built around the three people behind every lift.|ಒಂದೇ ಆ್ಯಪ್, ಪ್ರತಿ ಲಿಫ್ಟ್‌ನ ಹಿಂದಿರುವ ಮೂವರಿಗಾಗಿ.
Customers|ಗ್ರಾಹಕರು
For Customers|ಗ್ರಾಹಕರಿಗೆ
Book verified cranes easily and get your lift done on time.|ಪರಿಶೀಲಿಸಿದ ಕ್ರೇನ್ ಸುಲಭವಾಗಿ ಬುಕ್ ಮಾಡಿ ಕೆಲಸ ಸಮಯಕ್ಕೆ ಮುಗಿಸಿ.
Quick booking across 7 specialized crane categories|7 ವಿಧದ ಕ್ರೇನ್‌ಗಳಲ್ಲಿ ತ್ವರಿತ ಬುಕಿಂಗ್
Live GPS tracking from owner yard to your site|ಮಾಲೀಕರ ಯಾರ್ಡ್‌ನಿಂದ ನಿಮ್ಮ ಸ್ಥಳದವರೆಗೆ ಲೈವ್ GPS
Upfront estimate & safe online payment via UPI or card|ಮೊದಲೇ ಅಂದಾಜು & UPI ಅಥವಾ ಕಾರ್ಡ್‌ನಿಂದ ಸುರಕ್ಷಿತ ಪಾವತಿ
OTP job completion & instant digital receipts|OTP ಯಿಂದ ಕೆಲಸ ಮುಕ್ತಾಯ & ತಕ್ಷಣ ಡಿಜಿಟಲ್ ರಸೀದಿ
Crane Owners|ಕ್ರೇನ್ ಮಾಲೀಕರು
For Crane Owners|ಕ್ರೇನ್ ಮಾಲೀಕರಿಗೆ
First month free—receive nearby job requests and manage your fleet.|ಮೊದಲ ತಿಂಗಳು ಉಚಿತ — ಹತ್ತಿರದ ಕೆಲಸ ಪಡೆದು ನಿಮ್ಮ ಕ್ರೇನ್ ನಿರ್ವಹಿಸಿ.
Instant job alerts from verified sites near your yard|ನಿಮ್ಮ ಯಾರ್ಡ್ ಹತ್ತಿರದ ಸ್ಥಳಗಳಿಂದ ತಕ್ಷಣ ಕೆಲಸದ ಸೂಚನೆ
Set your own hourly, daily, or monthly rates|ಗಂಟೆ, ದಿನ, ತಿಂಗಳ ದರ ನೀವೇ ನಿಗದಿಪಡಿಸಿ
Assign verified operators & track live job status|ಆಪರೇಟರ್ ನಿಯೋಜಿಸಿ, ಕೆಲಸದ ಸ್ಥಿತಿ ಲೈವ್ ನೋಡಿ
Clear earnings, advances & settlement ledger|ಗಳಿಕೆ, ಮುಂಗಡ ಮತ್ತು ಲೆಕ್ಕ ಸ್ಪಷ್ಟವಾಗಿ
Register Your Fleet|ನಿಮ್ಮ ಕ್ರೇನ್ ನೋಂದಾಯಿಸಿ
Operators|ಆಪರೇಟರ್‌ಗಳು
For Operators|ಆಪರೇಟರ್‌ಗಳಿಗೆ
Receive dispatched jobs, navigate to sites, and track every payout.|ಕೆಲಸ ಪಡೆಯಿರಿ, ಸ್ಥಳಕ್ಕೆ ದಾರಿ ನೋಡಿ, ಪ್ರತಿ ಪಾವತಿ ಗಮನಿಸಿ.
Get direct job assignments from your fleet owner|ನಿಮ್ಮ ಮಾಲೀಕರಿಂದ ನೇರವಾಗಿ ಕೆಲಸ ಪಡೆಯಿರಿ
Turn-by-turn site navigation & step-by-step check-in|ಸ್ಥಳಕ್ಕೆ ನ್ಯಾವಿಗೇಶನ್ ಮತ್ತು ಹಂತ ಹಂತದ ಚೆಕ್-ಇನ್
Keep HMV licence, safety checklists & ID verified|HMV ಲೈಸೆನ್ಸ್, ಸುರಕ್ಷತಾ ಪಟ್ಟಿ ಮತ್ತು ಗುರುತಿನ ಚೀಟಿ ಪರಿಶೀಲಿತವಾಗಿಡಿ
App in 6 languages, including Hindi & Telugu|ಹಿಂದಿ, ತೆಲುಗು ಸೇರಿ 6 ಭಾಷೆಗಳಲ್ಲಿ ಆ್ಯಪ್
Apply as Operator|ಆಪರೇಟರ್ ಆಗಿ ಅರ್ಜಿ ಹಾಕಿ
On the Go|ಎಲ್ಲಿದ್ದರೂ
Book Anytime,|ಯಾವಾಗ ಬೇಕಾದರೂ,
Anywhere|ಎಲ್ಲಿಂದಲಾದರೂ ಬುಕ್ ಮಾಡಿ
Our mobile app makes crane booking faster and clearer—from live GPS tracking to digital receipts in your own language.|ನಮ್ಮ ಆ್ಯಪ್ ಕ್ರೇನ್ ಬುಕಿಂಗ್ ಅನ್ನು ವೇಗ ಮತ್ತು ಸ್ಪಷ್ಟಗೊಳಿಸುತ್ತದೆ — ಲೈವ್ GPS ನಿಂದ ಡಿಜಿಟಲ್ ರಸೀದಿಯವರೆಗೆ, ನಿಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ.
Partner Registration|ಪಾಲುದಾರ ನೋಂದಣಿ
Instant Booking|ತಕ್ಷಣ ಬುಕಿಂಗ್
Request nearby verified cranes in seconds|ಕೆಲವೇ ಸೆಕೆಂಡುಗಳಲ್ಲಿ ಹತ್ತಿರದ ಪರಿಶೀಲಿತ ಕ್ರೇನ್ ಕೇಳಿ
Live Tracking|ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್
Follow your crane street-by-street on the map|ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ಕ್ರೇನ್ ಅನ್ನು ಬೀದಿ ಬೀದಿಯಾಗಿ ನೋಡಿ
OTP Job Closure|OTP ಯಿಂದ ಕೆಲಸ ಮುಕ್ತಾಯ
Confirm completion safely with a 4-digit code|4 ಅಂಕಿಯ ಕೋಡ್‌ನಿಂದ ಸುರಕ್ಷಿತವಾಗಿ ಖಚಿತಪಡಿಸಿ
Easy Payments|ಸುಲಭ ಪಾವತಿ
Pay via UPI, card or net banking with receipts|UPI, ಕಾರ್ಡ್ ಅಥವಾ ನೆಟ್ ಬ್ಯಾಂಕಿಂಗ್, ರಸೀದಿಯೊಂದಿಗೆ
Available in 6 languages|6 ಭಾಷೆಗಳಲ್ಲಿ ಲಭ್ಯ
FAQ|ಪ್ರಶ್ನೋತ್ತರ
Frequently Asked Questions|ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು
Frequently asked questions|ಪದೇ ಪದೇ ಕೇಳುವ ಪ್ರಶ್ನೆಗಳು
How quickly can I get a crane?|ಕ್ರೇನ್ ಎಷ್ಟು ಬೇಗ ಸಿಗುತ್ತದೆ?
Your request goes to every suitable owner near your site at the same time, and the first owner who accepts gets the job. How soon the crane arrives depends on how close it is, and you can follow it live on the map.|ನಿಮ್ಮ ವಿನಂತಿ ಸ್ಥಳದ ಹತ್ತಿರದ ಎಲ್ಲಾ ಸೂಕ್ತ ಮಾಲೀಕರಿಗೆ ಒಟ್ಟಿಗೆ ಹೋಗುತ್ತದೆ, ಮೊದಲು ಒಪ್ಪಿದವರಿಗೆ ಕೆಲಸ. ಕ್ರೇನ್ ಬರುವ ಸಮಯ ದೂರದ ಮೇಲೆ ಅವಲಂಬಿತ, ಮ್ಯಾಪ್‌ನಲ್ಲಿ ಲೈವ್ ನೋಡಬಹುದು.
How is the price decided?|ಬೆಲೆ ಹೇಗೆ ನಿರ್ಧಾರವಾಗುತ್ತದೆ?
The price is the crane hire for your hours or days, a distance charge when the site is far, any extra charges the owner has set, and taxes where they apply. You see the estimate before you send the request.|ನಿಮ್ಮ ಗಂಟೆ ಅಥವಾ ದಿನಗಳ ಕ್ರೇನ್ ಬಾಡಿಗೆ, ಸ್ಥಳ ದೂರವಿದ್ದರೆ ದೂರ ಶುಲ್ಕ, ಮಾಲೀಕರ ಹೆಚ್ಚುವರಿ ಶುಲ್ಕ ಮತ್ತು ಅನ್ವಯಿಸುವ ತೆರಿಗೆ ಸೇರಿ ಬೆಲೆ. ವಿನಂತಿ ಕಳುಹಿಸುವ ಮೊದಲೇ ಅಂದಾಜು ಕಾಣುತ್ತದೆ.
Do I have to pay in advance?|ಮುಂಗಡ ಕೊಡಬೇಕೇ?
Once an owner accepts, you pay a small advance online to confirm the booking. You pay the rest after the job is done.|ಮಾಲೀಕರು ಒಪ್ಪಿದ ನಂತರ ಬುಕಿಂಗ್ ಖಚಿತಪಡಿಸಲು ಸ್ವಲ್ಪ ಮುಂಗಡ ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಕೊಡುತ್ತೀರಿ. ಉಳಿದದ್ದು ಕೆಲಸದ ನಂತರ.
Are the operators trained and checked?|ಆಪರೇಟರ್‌ಗಳು ತರಬೇತಿ ಪಡೆದು ಪರಿಶೀಲಿತರೇ?
Yes. Operators upload their licence and ID, and our team verifies them before they can take any job.|ಹೌದು. ಆಪರೇಟರ್‌ಗಳು ಲೈಸೆನ್ಸ್ ಮತ್ತು ಗುರುತಿನ ಚೀಟಿ ಅಪ್‌ಲೋಡ್ ಮಾಡುತ್ತಾರೆ, ಕೆಲಸ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ.
Can I book a crane for a later date?|ಮುಂದಿನ ದಿನಾಂಕಕ್ಕೆ ಕ್ರೇನ್ ಬುಕ್ ಮಾಡಬಹುದೇ?
Yes. Choose "Now" for an urgent job, or pick a date and time for later.|ಹೌದು. ತುರ್ತು ಕೆಲಸಕ್ಕೆ "ಈಗ" ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ನಂತರದ ದಿನಾಂಕ ಮತ್ತು ಸಮಯ ಆರಿಸಿ.
Which languages does the app support?|ಆ್ಯಪ್ ಯಾವ ಭಾಷೆಗಳಲ್ಲಿದೆ?
English, Hindi, Telugu, Tamil, Kannada and Malayalam. You can change the language any time in the app.|ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು, ತಮಿಳು, ಕನ್ನಡ ಮತ್ತು ಮಲಯಾಳಂ. ಆ್ಯಪ್‌ನಲ್ಲಿ ಯಾವಾಗ ಬೇಕಾದರೂ ಭಾಷೆ ಬದಲಿಸಬಹುದು.
Need help with a booking?|ಬುಕಿಂಗ್‌ಗೆ ಸಹಾಯ ಬೇಕೇ?
Call +91|ಕರೆ ಮಾಡಿ +91
Contact us|ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ
Contact Us|ನಮ್ಮನ್ನು ಸಂಪರ್ಕಿಸಿ
Ready to|ಸಿದ್ಧರೇ
Lift Your Next Project?|ನಿಮ್ಮ ಮುಂದಿನ ಯೋಜನೆಗೆ?
Book a verified crane today and track it live to your site.|ಇಂದೇ ಪರಿಶೀಲಿತ ಕ್ರೇನ್ ಬುಕ್ ಮಾಡಿ, ಸ್ಥಳದವರೆಗೆ ಲೈವ್ ನೋಡಿ.
Get Started|ಪ್ರಾರಂಭಿಸಿ
LIFTING A BETTER TOMORROW|ಉತ್ತಮ ನಾಳೆಯತ್ತ
Next-generation crane booking and heavy lifting logistics engineered for speed, safety, and transparent pricing.|ವೇಗ, ಸುರಕ್ಷತೆ ಮತ್ತು ಪಾರದರ್ಶಕ ಬೆಲೆಗಾಗಿ ರೂಪಿಸಿದ ಹೊಸ ತಲೆಮಾರಿನ ಕ್ರೇನ್ ಬುಕಿಂಗ್.
Navigation|ಪುಟಗಳು
Home Base|ಮುಖ್ಯ ಪುಟ
Pricing & Trust|ಬೆಲೆ ಮತ್ತು ನಂಬಿಕೆ
Operational FAQ|ಪ್ರಶ್ನೋತ್ತರ
Solutions|ಪರಿಹಾರಗಳು
For Customers & Contractors|ಗ್ರಾಹಕರು & ಗುತ್ತಿಗೆದಾರರಿಗೆ
For Fleet Owners|ಕ್ರೇನ್ ಮಾಲೀಕರಿಗೆ
For Certified Operators|ಪ್ರಮಾಣಿತ ಆಪರೇಟರ್‌ಗಳಿಗೆ
Owner Portal|ಮಾಲೀಕರ ಪೋರ್ಟಲ್
About Cranezo|Cranezo ಬಗ್ಗೆ
Control Hub|ಸಂಪರ್ಕ ಕೇಂದ್ರ
Connected Fleet|ನಮ್ಮ ಜೊತೆ ಸಂಪರ್ಕದಲ್ಲಿರಿ
Book, track, and stay connected with verified crane owners across India.|ಭಾರತದಾದ್ಯಂತ ಪರಿಶೀಲಿತ ಕ್ರೇನ್ ಮಾಲೀಕರೊಂದಿಗೆ ಬುಕ್ ಮಾಡಿ, ಟ್ರ್ಯಾಕ್ ಮಾಡಿ, ಸಂಪರ್ಕದಲ್ಲಿರಿ.
Terms of Service|ಸೇವಾ ನಿಯಮಗಳು
Privacy Policy|ಗೌಪ್ಯತಾ ನೀತಿ
Select Location|ಸ್ಥಳ ಆಯ್ಕೆಮಾಡಿ
Your site area|ನಿಮ್ಮ ಸ್ಥಳದ ಪ್ರದೇಶ
See nearby owners and live estimates in the Cranezo app.|ಹತ್ತಿರದ ಮಾಲೀಕರು ಮತ್ತು ಲೈವ್ ಅಂದಾಜು Cranezo ಆ್ಯಪ್‌ನಲ್ಲಿ ನೋಡಿ.
Fixed Base|ಸ್ಥಿರ ತಳ
Soft & Rough Soil|ಮೃದು ಮತ್ತು ಒರಟು ಮಣ್ಣು
Highways & Urban|ಹೆದ್ದಾರಿ ಮತ್ತು ನಗರ
Factories & Yards|ಕಾರ್ಖಾನೆ ಮತ್ತು ಯಾರ್ಡ್
Mud & Unpaved|ಕೆಸರು ಮತ್ತು ಕಚ್ಚಾ ನೆಲ
All Terrains|ಎಲ್ಲಾ ನೆಲ
Project Rig|ಪ್ರಾಜೆಕ್ಟ್ ಸೆಟಪ್
Heavy Rig|ಭಾರಿ ಸೆಟಪ್
Fixed mast · High-rise|ಸ್ಥಿರ ಕಂಬ · ಎತ್ತರದ ಕಟ್ಟಡ
Tall fixed cranes that lift to great heights, built for multi-storey residential and commercial high-rise construction.|ಬಹಳ ಎತ್ತರಕ್ಕೆ ಎತ್ತುವ ಸ್ಥಿರ ಕ್ರೇನ್‌ಗಳು, ಬಹುಮಹಡಿ ವಸತಿ ಮತ್ತು ವಾಣಿಜ್ಯ ನಿರ್ಮಾಣಕ್ಕೆ.
High-rise towers|ಎತ್ತರದ ಗೋಪುರಗಳು
Commercial IT parks|ವಾಣಿಜ್ಯ IT ಪಾರ್ಕ್‌ಗಳು
Long-span slabs|ಉದ್ದದ ಸ್ಲ್ಯಾಬ್‌ಗಳು
Tracked · Ultra-heavy|ಟ್ರ್ಯಾಕ್ ಚಕ್ರ · ಅತಿ ಭಾರಿ
Runs on heavy steel tracks that spread massive ground loads. Engineered for bridges, viaducts, and soft terrain.|ಭಾರವನ್ನು ನೆಲದ ಮೇಲೆ ಹರಡುವ ಉಕ್ಕಿನ ಟ್ರ್ಯಾಕ್‌ಗಳ ಮೇಲೆ ಚಲಿಸುತ್ತದೆ. ಸೇತುವೆ, ಮೇಲ್ಸೇತುವೆ ಮತ್ತು ಮೃದು ನೆಲಕ್ಕೆ.
Bridge girders|ಸೇತುವೆ ಗರ್ಡರ್‌ಗಳು
Power plants|ವಿದ್ಯುತ್ ಸ್ಥಾವರಗಳು
Heavy piling|ಭಾರಿ ಪೈಲಿಂಗ್
Highway speed · Multi-stop|ಹೆದ್ದಾರಿ ವೇಗ · ಹಲವು ಸ್ಥಳ
Drives on highways at normal road speed and deploys outriggers in minutes—built for short, multi-stop site jobs.|ಹೆದ್ದಾರಿಯಲ್ಲಿ ಸಾಮಾನ್ಯ ವೇಗದಲ್ಲಿ ಚಲಿಸಿ ನಿಮಿಷಗಳಲ್ಲಿ ಸಿದ್ಧವಾಗುತ್ತದೆ — ಹಲವು ಸ್ಥಳಗಳ ಸಣ್ಣ ಕೆಲಸಗಳಿಗೆ.
Telecom towers|ಟೆಲಿಕಾಂ ಟವರ್‌ಗಳು
Transformer swaps|ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಬದಲಾವಣೆ
Multi-site shifts|ಹಲವು ಸ್ಥಳಗಳ ಕೆಲಸ
Compact · Moves with load|ಚಿಕ್ಕದು · ಭಾರದೊಂದಿಗೆ ಚಲಿಸುತ್ತದೆ
Compact and able to drive while carrying the load, ideal for factories, fabrication sheds, and tight yards.|ಚಿಕ್ಕದಾಗಿದ್ದು ಭಾರ ಹೊತ್ತೇ ಚಲಿಸುತ್ತದೆ, ಕಾರ್ಖಾನೆ, ಶೆಡ್ ಮತ್ತು ಇಕ್ಕಟ್ಟಾದ ಯಾರ್ಡ್‌ಗೆ ಸೂಕ್ತ.
Factory machinery|ಕಾರ್ಖಾನೆ ಯಂತ್ರಗಳು
Warehouse loading|ಗೋದಾಮು ಲೋಡಿಂಗ್
Tight lanes|ಇಕ್ಕಟ್ಟಾದ ದಾರಿಗಳು
4WD · Mud & slopes|4WD · ಕೆಸರು ಮತ್ತು ಇಳಿಜಾರು
Four-wheel drive with oversized tyres for uneven, muddy, or unfinished sites where standard road cranes cannot go.|ದೊಡ್ಡ ಟೈರ್ ಮತ್ತು ನಾಲ್ಕು ಚಕ್ರ ಚಾಲನೆ, ಸಾಮಾನ್ಯ ಕ್ರೇನ್ ಹೋಗಲಾಗದ ಏರುತಗ್ಗು, ಕೆಸರು ಸ್ಥಳಗಳಿಗೆ.
Unpaved infra sites|ಕಚ್ಚಾ ನಿರ್ಮಾಣ ಸ್ಥಳಗಳು
Pipeline laying|ಪೈಪ್‌ಲೈನ್ ಅಳವಡಿಕೆ
Monsoon earthwork|ಮಳೆಗಾಲದ ಮಣ್ಣಿನ ಕೆಲಸ
Road speed + off-road|ರಸ್ತೆ ವೇಗ + ಆಫ್-ರೋಡ್
Highway speed combined with multi-axle all-wheel steering for heavy industrial and mega-infrastructure projects.|ಹೆದ್ದಾರಿ ವೇಗ ಮತ್ತು ಎಲ್ಲಾ ಚಕ್ರ ಸ್ಟೀರಿಂಗ್, ಭಾರಿ ಕೈಗಾರಿಕೆ ಮತ್ತು ಬೃಹತ್ ಯೋಜನೆಗಳಿಗೆ.
Wind turbines|ಗಾಳಿಯಂತ್ರಗಳು
Refineries|ರಿಫೈನರಿಗಳು
Metro viaducts|ಮೆಟ್ರೋ ಸೇತುವೆಗಳು
Pick this when your site has road access and you need fast arrival with medium-to-heavy lifting.|ಸ್ಥಳಕ್ಕೆ ರಸ್ತೆ ಇದ್ದು, ಬೇಗ ಬಂದು ಮಧ್ಯಮದಿಂದ ಭಾರಿ ತೂಕ ಎತ್ತಬೇಕಾದರೆ ಇದನ್ನು ಆರಿಸಿ.
Required for continuous concrete, rebar, and formwork hoisting across tall building footprints.|ಎತ್ತರದ ಕಟ್ಟಡಗಳಲ್ಲಿ ನಿರಂತರವಾಗಿ ಕಾಂಕ್ರೀಟ್, ಕಬ್ಬಿಣ ಮತ್ತು ಸೆಂಟ್ರಿಂಗ್ ಏರಿಸಲು ಅಗತ್ಯ.
Ideal for multi-day or monthly heavy engineering lifts where stability on soft ground matters.|ಮೃದು ನೆಲದಲ್ಲಿ ಸ್ಥಿರತೆ ಬೇಕಾದ ಹಲವು ದಿನ ಅಥವಾ ತಿಂಗಳ ಭಾರಿ ಕೆಲಸಗಳಿಗೆ ಸೂಕ್ತ.
Choose this when your work spans multiple locations or highway corridors in the same day.|ಒಂದೇ ದಿನ ಹಲವು ಸ್ಥಳ ಅಥವಾ ಹೆದ್ದಾರಿಯಲ್ಲಿ ಕೆಲಸವಿದ್ದರೆ ಇದನ್ನು ಆರಿಸಿ.
Best value for 10T–20T lifts where the crane needs to carry materials across a yard or shed.|ಯಾರ್ಡ್ ಅಥವಾ ಶೆಡ್‌ನಲ್ಲಿ ಸಾಮಾನು ಸಾಗಿಸುವ 10T–20T ಕೆಲಸಗಳಿಗೆ ಹೆಚ್ಚು ಲಾಭದಾಯಕ.
Essential when approach roads are unpaved, sloped, or wet and standard tyres would slip.|ದಾರಿ ಕಚ್ಚಾ, ಇಳಿಜಾರು ಅಥವಾ ಒದ್ದೆಯಾಗಿ ಸಾಮಾನ್ಯ ಟೈರ್ ಜಾರುವಲ್ಲಿ ಅಗತ್ಯ.
Combines highway travel speed with multi-axle off-road strength for mega infrastructure lifts.|ಬೃಹತ್ ಯೋಜನೆಗಳಿಗೆ ಹೆದ್ದಾರಿ ವೇಗ ಮತ್ತು ಆಫ್-ರೋಡ್ ಶಕ್ತಿ ಎರಡೂ.
Making it simple to book a verified crane you can trust|ನೀವು ನಂಬಬಹುದಾದ ಪರಿಶೀಲಿತ ಕ್ರೇನ್ ಬುಕಿಂಗ್ ಸುಲಭಗೊಳಿಸುವುದು
Cranezo connects site teams and builders with verified crane owners and operators—with clear upfront prices, live GPS tracking, and digital receipts.|Cranezo ಸೈಟ್ ತಂಡ ಮತ್ತು ಬಿಲ್ಡರ್‌ಗಳನ್ನು ಪರಿಶೀಲಿತ ಕ್ರೇನ್ ಮಾಲೀಕರು, ಆಪರೇಟರ್‌ಗಳೊಂದಿಗೆ ಜೋಡಿಸುತ್ತದೆ — ಸ್ಪಷ್ಟ ಬೆಲೆ, ಲೈವ್ GPS ಮತ್ತು ಡಿಜಿಟಲ್ ರಸೀದಿಯೊಂದಿಗೆ.
100% Checked Fleet|100% ಪರಿಶೀಲಿತ ಕ್ರೇನ್‌ಗಳು
RC, Insurance & HMV Licence Verified|RC, ವಿಮೆ & HMV ಲೈಸೆನ್ಸ್ ಪರಿಶೀಲಿತ
Why We Exist|ನಾವು ಏಕೆ ಇದ್ದೇವೆ
Replacing endless broker calls with direct, transparent dispatch|ಮುಗಿಯದ ಬ್ರೋಕರ್ ಕರೆಗಳ ಬದಲು ನೇರ, ಪಾರದರ್ಶಕ ಬುಕಿಂಗ್
Traditionally, hiring a crane means a chain of uncertain phone calls—who has one available, how far away is it, what will it actually cost, and when will it arrive?|ಸಾಮಾನ್ಯವಾಗಿ ಕ್ರೇನ್ ಬಾಡಿಗೆಗೆ ಹಲವು ಫೋನ್ ಕರೆ ಬೇಕು — ಯಾರ ಬಳಿ ಇದೆ, ಎಷ್ಟು ದೂರ, ನಿಜವಾಗಿ ಎಷ್ಟು ಖರ್ಚು, ಯಾವಾಗ ಬರುತ್ತದೆ?
Cranezo puts the entire workflow in one place. You select the crane type, pin your site, and send one request that reaches verified owners nearby simultaneously. Pricing, live map tracking, OTP completion, and GST receipts stay clear from start to finish.|Cranezo ಯಲ್ಲಿ ಎಲ್ಲವೂ ಒಂದೇ ಕಡೆ. ಕ್ರೇನ್ ವಿಧ ಆರಿಸಿ, ಸ್ಥಳ ಗುರುತಿಸಿ, ಒಂದು ವಿನಂತಿ ಕಳುಹಿಸಿದರೆ ಹತ್ತಿರದ ಪರಿಶೀಲಿತ ಮಾಲೀಕರಿಗೆ ಒಟ್ಟಿಗೆ ತಲುಪುತ್ತದೆ. ಬೆಲೆ, ಲೈವ್ ಮ್ಯಾಪ್, OTP ಮತ್ತು GST ರಸೀದಿ ಆರಂಭದಿಂದ ಕೊನೆಯವರೆಗೆ ಸ್ಪಷ್ಟ.
7 Types|7 ವಿಧ
10T to 1000T+ fleet range|10T ಯಿಂದ 1000T+ ವರೆಗೆ ಕ್ರೇನ್‌ಗಳು
6 Languages|6 ಭಾಷೆಗಳು
Yard-to-site tracking|ಯಾರ್ಡ್‌ನಿಂದ ಸ್ಥಳದವರೆಗೆ ಟ್ರ್ಯಾಕಿಂಗ್
Ecosystem|ನಮ್ಮ ಜಾಲ
One connected platform for every role on site|ಸ್ಥಳದ ಪ್ರತಿಯೊಬ್ಬರಿಗೂ ಒಂದೇ ವೇದಿಕೆ
Customers & Contractors|ಗ್ರಾಹಕರು & ಗುತ್ತಿಗೆದಾರರು
Builders, factories, and site engineers book by the hour, day, or month with clear upfront pricing and live map tracking.|ಬಿಲ್ಡರ್‌ಗಳು, ಕಾರ್ಖಾನೆಗಳು, ಸೈಟ್ ಎಂಜಿನಿಯರ್‌ಗಳು ಗಂಟೆ, ದಿನ ಅಥವಾ ತಿಂಗಳಿಗೆ ಸ್ಪಷ್ಟ ಬೆಲೆ ಮತ್ತು ಲೈವ್ ಮ್ಯಾಪ್‌ನೊಂದಿಗೆ ಬುಕ್ ಮಾಡುತ್ತಾರೆ.
Get the app|ಆ್ಯಪ್ ಪಡೆಯಿರಿ
Get the App|ಆ್ಯಪ್ ಪಡೆಯಿರಿ
Fleet owners receive nearby customer requests directly, set their own rates, assign operators, and track earnings cleanly.|ಕ್ರೇನ್ ಮಾಲೀಕರು ಹತ್ತಿರದ ವಿನಂತಿಗಳನ್ನು ನೇರವಾಗಿ ಪಡೆದು, ದರ ನಿಗದಿಪಡಿಸಿ, ಆಪರೇಟರ್ ನಿಯೋಜಿಸಿ, ಗಳಿಕೆ ನೋಡುತ್ತಾರೆ.
Register your fleet|ನಿಮ್ಮ ಕ್ರೇನ್ ನೋಂದಾಯಿಸಿ
Certified Operators|ಪ್ರಮಾಣಿತ ಆಪರೇಟರ್‌ಗಳು
Operators receive job alerts, navigate directly to site pins, follow multilingual safety checks, and view transparent payouts.|ಆಪರೇಟರ್‌ಗಳು ಕೆಲಸದ ಸೂಚನೆ ಪಡೆದು, ನೇರವಾಗಿ ಸ್ಥಳಕ್ಕೆ ಹೋಗಿ, ತಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಸುರಕ್ಷತಾ ತಪಾಸಣೆ ಮಾಡಿ, ಪಾವತಿ ಸ್ಪಷ್ಟವಾಗಿ ನೋಡುತ್ತಾರೆ.
Apply as operator|ಆಪರೇಟರ್ ಆಗಿ ಅರ್ಜಿ ಹಾಕಿ
Our Standards|ನಮ್ಮ ಗುಣಮಟ್ಟ
Four promises built into every booking|ಪ್ರತಿ ಬುಕಿಂಗ್‌ನಲ್ಲಿ ನಾಲ್ಕು ಭರವಸೆ
Verified Trust|ಪರಿಶೀಲಿತ ನಂಬಿಕೆ
Every crane’s RC, insurance, and operator HMV licence is reviewed before taking jobs.|ಕೆಲಸ ತೆಗೆದುಕೊಳ್ಳುವ ಮೊದಲು ಪ್ರತಿ ಕ್ರೇನ್‌ನ RC, ವಿಮೆ ಮತ್ತು ಆಪರೇಟರ್‌ನ HMV ಲೈಸೆನ್ಸ್ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ.
Upfront Clarity|ಮೊದಲೇ ಸ್ಪಷ್ಟತೆ
Hire rate, mobilization distance, and taxes are shown clearly before you confirm.|ಖಚಿತಪಡಿಸುವ ಮೊದಲು ಬಾಡಿಗೆ, ದೂರ ಮತ್ತು ತೆರಿಗೆ ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣುತ್ತದೆ.
Fast Matching|ತ್ವರಿತ ಹೊಂದಾಣಿಕೆ
Requests broadcast to suitable nearby owners at once—the first to accept gets the job.|ವಿನಂತಿ ಹತ್ತಿರದ ಸೂಕ್ತ ಮಾಲೀಕರಿಗೆ ಒಟ್ಟಿಗೆ ಹೋಗುತ್ತದೆ — ಮೊದಲು ಒಪ್ಪಿದವರಿಗೆ ಕೆಲಸ.
OTP Closure|OTP ಯಿಂದ ಮುಕ್ತಾಯ
Jobs only close when your site team shares the 4-digit completion code with the operator.|ನಿಮ್ಮ ತಂಡ 4 ಅಂಕಿಯ ಕೋಡ್ ಆಪರೇಟರ್‌ಗೆ ಹೇಳಿದಾಗ ಮಾತ್ರ ಕೆಲಸ ಮುಗಿಯುತ್ತದೆ.
Safety First|ಸುರಕ್ಷತೆ ಮೊದಲು
How we verify owners, cranes & operators|ಮಾಲೀಕ, ಕ್ರೇನ್ ಮತ್ತು ಆಪರೇಟರ್ ಪರಿಶೀಲನೆ ಹೇಗೆ
Fleet Papers Reviewed:|ಕ್ರೇನ್ ದಾಖಲೆ ಪರಿಶೀಲನೆ:
Registration Certificate (RC), fitness, and crane insurance checked before listing.|ಪಟ್ಟಿಗೆ ಸೇರಿಸುವ ಮೊದಲು ನೋಂದಣಿ ಪತ್ರ (RC), ಫಿಟ್‌ನೆಸ್ ಮತ್ತು ವಿಮೆ ಪರಿಶೀಲನೆ.
Operator Credentials:|ಆಪರೇಟರ್ ದಾಖಲೆಗಳು:
Valid Heavy Motor Vehicle (HMV) driving licence and government ID verified by our team.|ಮಾನ್ಯ ಭಾರಿ ವಾಹನ (HMV) ಚಾಲನಾ ಲೈಸೆನ್ಸ್ ಮತ್ತು ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ನಮ್ಮ ತಂಡ ಪರಿಶೀಲಿಸುತ್ತದೆ.
Multilingual Safety Checklists:|ಬಹುಭಾಷಾ ಸುರಕ್ಷತಾ ಪಟ್ಟಿ:
Operators read safety & operating procedures in their own language.|ಆಪರೇಟರ್‌ಗಳು ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ತಮ್ಮದೇ ಭಾಷೆಯಲ್ಲಿ ಓದುತ್ತಾರೆ.
Digital Audit Trail:|ಡಿಜಿಟಲ್ ದಾಖಲೆ:
Every arrival, setup, completion OTP, and payment receipt is logged securely.|ಪ್ರತಿ ಆಗಮನ, ಸೆಟಪ್, OTP ಮತ್ತು ಪಾವತಿ ರಸೀದಿ ಸುರಕ್ಷಿತವಾಗಿ ದಾಖಲಾಗುತ್ತದೆ.
Download the Cranezo app or write to our team for fleet onboarding.|Cranezo ಆ್ಯಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ ಕ್ರೇನ್ ಸೇರಿಸಲು ನಮ್ಮ ತಂಡಕ್ಕೆ ಬರೆಯಿರಿ.
Everything is in the Cranezo app|ಎಲ್ಲವೂ Cranezo ಆ್ಯಪ್‌ನಲ್ಲಿದೆ
Download Cranezo to book cranes, receive jobs and track your work.|ಕ್ರೇನ್ ಬುಕ್ ಮಾಡಲು, ಕೆಲಸ ಪಡೆಯಲು, ಟ್ರ್ಯಾಕ್ ಮಾಡಲು Cranezo ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.
Contact Support|ಬೆಂಬಲ ಸಂಪರ್ಕಿಸಿ
We are here to help your site move|ನಿಮ್ಮ ಸ್ಥಳದ ಕೆಲಸ ಸಾಗಲು ನಾವು ನೆರವಾಗುತ್ತೇವೆ
Questions about an active booking, fleet onboarding, or operator verification? Reach us directly by phone, WhatsApp, or email.|ಚಾಲ್ತಿ ಬುಕಿಂಗ್, ಕ್ರೇನ್ ಸೇರ್ಪಡೆ ಅಥವಾ ಆಪರೇಟರ್ ಪರಿಶೀಲನೆ ಬಗ್ಗೆ ಪ್ರಶ್ನೆಯೇ? ಫೋನ್, WhatsApp ಅಥವಾ ಇಮೇಲ್‌ನಲ್ಲಿ ನೇರವಾಗಿ ಸಂಪರ್ಕಿಸಿ.
Phone & Dispatch Desk|ಫೋನ್ ಸಹಾಯ ಕೇಂದ್ರ
Call now|ಈಗ ಕರೆ ಮಾಡಿ
Email Support|ಇಮೇಲ್ ಬೆಂಬಲ
Open email|ಇಮೇಲ್ ತೆರೆಯಿರಿ
Copy email|ಇಮೇಲ್ ನಕಲಿಸಿ
Copied!|ನಕಲಿಸಲಾಗಿದೆ!
Already booked in the app?|ಆ್ಯಪ್‌ನಲ್ಲಿ ಈಗಾಗಲೇ ಬುಕ್ ಮಾಡಿದ್ದೀರಾ?
Open|ತೆರೆಯಿರಿ
Help & Support|ಸಹಾಯ & ಬೆಂಬಲ
inside the Cranezo mobile app to link your booking ID—it reaches our dispatch team fastest.|Cranezo ಆ್ಯಪ್ ಒಳಗೆ, ನಿಮ್ಮ ಬುಕಿಂಗ್ ID ಜೋಡಣೆಯಾಗುತ್ತದೆ — ಇದು ನಮ್ಮ ತಂಡಕ್ಕೆ ಬೇಗ ತಲುಪುತ್ತದೆ.
Register Fleet / Operator|ಕ್ರೇನ್ / ಆಪರೇಟರ್ ನೋಂದಣಿ
Send us a message|ನಮಗೆ ಸಂದೇಶ ಕಳುಹಿಸಿ
Choose a topic and fill out the details below.|ವಿಷಯ ಆರಿಸಿ ಕೆಳಗೆ ವಿವರ ತುಂಬಿ.
Booking Help|ಬುಕಿಂಗ್ ಸಹಾಯ
Crane Owner Onboarding|ಕ್ರೇನ್ ಮಾಲೀಕರ ಸೇರ್ಪಡೆ
Operator Registration|ಆಪರೇಟರ್ ನೋಂದಣಿ
Payments & Receipts|ಪಾವತಿ & ರಸೀದಿ
General Enquiry|ಸಾಮಾನ್ಯ ವಿಚಾರಣೆ
Your name|ನಿಮ್ಮ ಹೆಸರು
Phone number (optional)|ಫೋನ್ ಸಂಖ್ಯೆ (ಐಚ್ಛಿಕ)
Email address|ಇಮೇಲ್ ವಿಳಾಸ
How can we help?|ನಾವು ಹೇಗೆ ಸಹಾಯ ಮಾಡಬಹುದು?
Open in Email App|ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ತೆರೆಯಿರಿ
This prepares your message with your selected topic in your default email client.|ಆಯ್ಕೆ ಮಾಡಿದ ವಿಷಯದೊಂದಿಗೆ ನಿಮ್ಮ ಸಂದೇಶ ಇಮೇಲ್ ಆ್ಯಪ್‌ನಲ್ಲಿ ಸಿದ್ಧವಾಗುತ್ತದೆ.
Full name|ಪೂರ್ಣ ಹೆಸರು
10-digit mobile|10 ಅಂಕಿಯ ಮೊಬೈಲ್
10-digit mobile number|10 ಅಂಕಿಯ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ
Share your crane requirement, city, or question...|ನಿಮ್ಮ ಕ್ರೇನ್ ಅಗತ್ಯ, ನಗರ ಅಥವಾ ಪ್ರಶ್ನೆ ಬರೆಯಿರಿ...
Crane hire for every kind of lift|ಪ್ರತಿ ಕೆಲಸಕ್ಕೂ ಕ್ರೇನ್ ಬಾಡಿಗೆ
Seven crane types from verified owners, with an operator, clear prices and live tracking.|ಪರಿಶೀಲಿತ ಮಾಲೀಕರಿಂದ ಏಳು ವಿಧದ ಕ್ರೇನ್ — ಆಪರೇಟರ್, ಸ್ಪಷ್ಟ ಬೆಲೆ ಮತ್ತು ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್‌ನೊಂದಿಗೆ.
All cranes|ಎಲ್ಲಾ ಕ್ರೇನ್‌ಗಳು
Search by crane or job|ಕ್ರೇನ್ ಅಥವಾ ಕೆಲಸದಿಂದ ಹುಡುಕಿ
No crane matches your search.|ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಯಾವ ಕ್ರೇನ್ ಸಿಗಲಿಲ್ಲ.
View Details|ವಿವರ ನೋಡಿ
Enquire Now|ಈಗ ವಿಚಾರಿಸಿ
Compare cranes|ಕ್ರೇನ್ ಹೋಲಿಸಿ
Crane|ಕ್ರೇನ್
Not sure which crane you need?|ಯಾವ ಕ್ರೇನ್ ಬೇಕೆಂದು ಗೊತ್ತಿಲ್ಲವೇ?
Tell us your load, height and site. We will help you choose.|ಭಾರ, ಎತ್ತರ ಮತ್ತು ಸ್ಥಳ ತಿಳಿಸಿ. ಆಯ್ಕೆಗೆ ಸಹಾಯ ಮಾಡುತ್ತೇವೆ.
Talk to an Expert|ತಜ್ಞರೊಂದಿಗೆ ಮಾತನಾಡಿ
How crane hire is priced|ಕ್ರೇನ್ ಬಾಡಿಗೆ ಹೇಗೆ ನಿರ್ಧಾರ
Each owner sets an hourly rate and a minimum number of hours for their crane. Many owners give a discount when you book more hours, and you see the price for each choice before you book.|ಪ್ರತಿ ಮಾಲೀಕರು ತಮ್ಮ ಕ್ರೇನ್‌ಗೆ ಗಂಟೆ ದರ ಮತ್ತು ಕನಿಷ್ಠ ಗಂಟೆ ನಿಗದಿಪಡಿಸುತ್ತಾರೆ. ಹೆಚ್ಚು ಗಂಟೆ ಬುಕ್ ಮಾಡಿದರೆ ಹಲವರು ರಿಯಾಯಿತಿ ಕೊಡುತ್ತಾರೆ, ಬುಕ್ ಮಾಡುವ ಮೊದಲೇ ಪ್ರತಿ ಆಯ್ಕೆಯ ಬೆಲೆ ಕಾಣುತ್ತದೆ.
Crane hire for the hours or days you choose|ನೀವು ಆರಿಸಿದ ಗಂಟೆ ಅಥವಾ ದಿನಗಳ ಕ್ರೇನ್ ಬಾಡಿಗೆ
A lower price for longer bookings, where the owner offers it|ಮಾಲೀಕರು ನೀಡಿದರೆ ದೀರ್ಘ ಬುಕಿಂಗ್‌ಗೆ ಕಡಿಮೆ ಬೆಲೆ
A distance charge only when the site is far from the crane|ಸ್ಥಳ ಕ್ರೇನ್‌ನಿಂದ ದೂರವಿದ್ದರೆ ಮಾತ್ರ ದೂರ ಶುಲ್ಕ
Owner charges and GST, where they apply, shown before you pay|ಅನ್ವಯಿಸುವ ಮಾಲೀಕರ ಶುಲ್ಕ ಮತ್ತು GST ಪಾವತಿಗೆ ಮುನ್ನ ಕಾಣುತ್ತದೆ
Specifications|ತಾಂತ್ರಿಕ ವಿವರ
About this crane|ಈ ಕ್ರೇನ್ ಬಗ್ಗೆ
Where it is used|ಇದನ್ನು ಎಲ್ಲಿ ಬಳಸುತ್ತಾರೆ
Benefits|ಪ್ರಯೋಜನಗಳು
Before you book|ಬುಕ್ ಮಾಡುವ ಮೊದಲು
Other cranes|ಇತರ ಕ್ರೇನ್‌ಗಳು
Book and manage your|ನಿಮ್ಮ
site job|ಸ್ಥಳದ ಕೆಲಸವನ್ನು
online|ಆನ್‌ಲೈನ್‌ನಲ್ಲಿ ಬುಕ್ ಮಾಡಿ
Fast, reliable and affordable.|ವೇಗ, ನಂಬಿಕೆ ಮತ್ತು ಕೈಗೆಟುಕುವ ಬೆಲೆ.
I own cranes|ನನ್ನ ಬಳಿ ಕ್ರೇನ್ ಇದೆ
Register my fleet|ನನ್ನ ಕ್ರೇನ್ ನೋಂದಾಯಿಸಿ
I am an operator|ನಾನು ಆಪರೇಟರ್
Find crane work|ಕ್ರೇನ್ ಕೆಲಸ ಹುಡುಕಿ
Or fill the short form|ಅಥವಾ ಸಣ್ಣ ಫಾರ್ಮ್ ತುಂಬಿ
Why Cranezo|Cranezo ಏಕೆ
Everything for steady crane work, in one app|ನಿರಂತರ ಕ್ರೇನ್ ಕೆಲಸಕ್ಕೆ ಎಲ್ಲವೂ ಒಂದೇ ಆ್ಯಪ್‌ನಲ್ಲಿ
Jobs come to you|ಕೆಲಸ ನಿಮ್ಮ ಬಳಿ ಬರುತ್ತದೆ
Nearby customers send a request and your phone rings. Accept, and the job is yours.|ಹತ್ತಿರದ ಗ್ರಾಹಕರು ವಿನಂತಿ ಕಳುಹಿಸಿದಾಗ ಫೋನ್ ರಿಂಗ್ ಆಗುತ್ತದೆ. ಒಪ್ಪಿದರೆ ಕೆಲಸ ನಿಮ್ಮದು.
Clear payments|ಸ್ಪಷ್ಟ ಪಾವತಿ
Every job shows what the customer paid, the platform fee and your share. Owners and operators can see the full history.|ಪ್ರತಿ ಕೆಲಸದಲ್ಲಿ ಗ್ರಾಹಕರು ಕೊಟ್ಟದ್ದು, ಪ್ಲಾಟ್‌ಫಾರ್ಮ್ ಶುಲ್ಕ ಮತ್ತು ನಿಮ್ಮ ಪಾಲು ಕಾಣುತ್ತದೆ. ಮಾಲೀಕರು, ಆಪರೇಟರ್‌ಗಳು ಪೂರ್ತಿ ಇತಿಹಾಸ ನೋಡಬಹುದು.
Daily, monthly or per job|ದಿನ, ತಿಂಗಳು ಅಥವಾ ಪ್ರತಿ ಕೆಲಸಕ್ಕೆ
Operators can be paid per job or a fixed monthly salary. Customers book by the hour, day or month.|ಆಪರೇಟರ್‌ಗೆ ಪ್ರತಿ ಕೆಲಸಕ್ಕೆ ಅಥವಾ ತಿಂಗಳ ಸಂಬಳ ನೀಡಬಹುದು. ಗ್ರಾಹಕರು ಗಂಟೆ, ದಿನ ಅಥವಾ ತಿಂಗಳಿಗೆ ಬುಕ್ ಮಾಡುತ್ತಾರೆ.
Live tracking|ಲೈವ್ ಟ್ರ್ಯಾಕಿಂಗ್
The customer watches the crane arrive on the map, so there are fewer calls and no confusion.|ಗ್ರಾಹಕರು ಕ್ರೇನ್ ಬರುವುದನ್ನು ಮ್ಯಾಪ್‌ನಲ್ಲಿ ನೋಡುತ್ತಾರೆ, ಹಾಗಾಗಿ ಕರೆ ಕಡಿಮೆ, ಗೊಂದಲವಿಲ್ಲ.
Verified and safe|ಪರಿಶೀಲಿತ ಮತ್ತು ಸುರಕ್ಷಿತ
Cranes and operators are checked before they work, and every operator reads the safety rules in their own language.|ಕೆಲಸಕ್ಕೆ ಮುನ್ನ ಕ್ರೇನ್ ಮತ್ತು ಆಪರೇಟರ್ ಪರಿಶೀಲನೆ, ಪ್ರತಿ ಆಪರೇಟರ್ ಸುರಕ್ಷತಾ ನಿಯಮಗಳನ್ನು ತಮ್ಮ ಭಾಷೆಯಲ್ಲಿ ಓದುತ್ತಾರೆ.
In your language|ನಿಮ್ಮ ಭಾಷೆಯಲ್ಲಿ
The Cranezo app works in English, Hindi, Telugu, Tamil, Kannada and Malayalam.|Cranezo ಆ್ಯಪ್ ಇಂಗ್ಲಿಷ್, ಹಿಂದಿ, ತೆಲುಗು, ತಮಿಳು, ಕನ್ನಡ ಮತ್ತು ಮಲಯಾಳಂನಲ್ಲಿದೆ.
How it works|ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ
Three simple steps|ಮೂರು ಸರಳ ಹಂತ
Fill the short form|ಸಣ್ಣ ಫಾರ್ಮ್ ತುಂಬಿ
One minute. Tell us about your cranes or your skills.|ಒಂದು ನಿಮಿಷ. ನಿಮ್ಮ ಕ್ರೇನ್ ಅಥವಾ ಕೌಶಲ್ಯದ ಬಗ್ಗೆ ತಿಳಿಸಿ.
We call you|ನಾವು ಕರೆ ಮಾಡುತ್ತೇವೆ
Our team talks to you and checks your details and documents.|ನಮ್ಮ ತಂಡ ಮಾತನಾಡಿ ನಿಮ್ಮ ವಿವರ ಮತ್ತು ದಾಖಲೆ ಪರಿಶೀಲಿಸುತ್ತದೆ.
Start getting jobs|ಕೆಲಸ ಪಡೆಯಲು ಆರಂಭಿಸಿ
Install the Cranezo app and take your first booking.|Cranezo ಆ್ಯಪ್ ಹಾಕಿಕೊಂಡು ಮೊದಲ ಬುಕಿಂಗ್ ಪಡೆಯಿರಿ.
Registration|ನೋಂದಣಿ
Takes about one minute. Fields marked * are needed.|ಸುಮಾರು ಒಂದು ನಿಮಿಷ. * ಗುರುತಿನವು ಅಗತ್ಯ.
I am|ನಾನು
Crane Owner|ಕ್ರೇನ್ ಮಾಲೀಕ
Crane Operator|ಕ್ರೇನ್ ಆಪರೇಟರ್
Owner / Business name *|ಮಾಲೀಕ / ಸಂಸ್ಥೆಯ ಹೆಸರು *
Full name (as on your license / ID) *|ಪೂರ್ಣ ಹೆಸರು (ಲೈಸೆನ್ಸ್ / ID ಯಲ್ಲಿರುವಂತೆ) *
Owner or company name|ಮಾಲೀಕ ಅಥವಾ ಸಂಸ್ಥೆಯ ಹೆಸರು
Your full name|ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರು
Mobile and WhatsApp number *|ಮೊಬೈಲ್ ಮತ್ತು WhatsApp ಸಂಖ್ಯೆ *
10 digit number|10 ಅಂಕಿಯ ಸಂಖ್ಯೆ
Base yard location and operating areas *|ಯಾರ್ಡ್ ಸ್ಥಳ ಮತ್ತು ಕೆಲಸದ ಪ್ರದೇಶಗಳು *
Current city / home location and work preference *|ಈಗಿನ ನಗರ / ಮನೆ ಸ್ಥಳ ಮತ್ತು ಬಯಸುವ ಕೆಲಸ *
Yard city, areas you serve|ಯಾರ್ಡ್ ನಗರ, ಸೇವೆ ನೀಡುವ ಪ್ರದೇಶ
City, daily or monthly jobs|ನಗರ, ದಿನದ ಅಥವಾ ತಿಂಗಳ ಕೆಲಸ
Types of equipment you own *|ನಿಮ್ಮ ಬಳಿ ಇರುವ ಯಂತ್ರಗಳು *
Which other equipment?|ಬೇರೆ ಯಾವ ಯಂತ್ರ?
Hydra Crane (12T / 14T / 15T)|ಹೈಡ್ರಾ ಕ್ರೇನ್ (12T / 14T / 15T)
Mobile / Telescopic Crane (20T - 50T+)|ಮೊಬೈಲ್ / ಟೆಲಿಸ್ಕೋಪಿಕ್ ಕ್ರೇನ್ (20T - 50T+)
Crawler / Lattice Boom Crane|ಕ್ರಾಲರ್ / ಲ್ಯಾಟಿಸ್ ಬೂಮ್ ಕ್ರೇನ್
Forklift / Boom Lift|ಫೋರ್ಕ್‌ಲಿಫ್ಟ್ / ಬೂಮ್ ಲಿಫ್ಟ್
Flatbed / Low-Bed Trailer|ಫ್ಲಾಟ್‌ಬೆಡ್ / ಲೋ-ಬೆಡ್ ಟ್ರೇಲರ್
Other|ಇತರೆ
Total fleet count and crane models / tonnage *|ಒಟ್ಟು ಯಂತ್ರಗಳು ಮತ್ತು ಮಾದರಿ / ಟನ್ *
Do you supply trained operators with your machines? *|ಯಂತ್ರದ ಜೊತೆ ತರಬೇತಿ ಪಡೆದ ಆಪರೇಟರ್ ನೀಡುತ್ತೀರಾ? *
Yes, machine with operator|ಹೌದು, ಆಪರೇಟರ್ ಸಹಿತ ಯಂತ್ರ
Machine only (dry lease)|ಯಂತ್ರ ಮಾತ್ರ
Both options available|ಎರಡೂ ಲಭ್ಯ
Documents you can share (optional)|ನೀವು ಹಂಚಬಹುದಾದ ದಾಖಲೆಗಳು (ಐಚ್ಛಿಕ)
RC Book|RC ಪುಸ್ತಕ
Crane Insurance Copy|ಕ್ರೇನ್ ವಿಮೆ ಪ್ರತಿ
Owner ID Proof|ಮಾಲೀಕರ ಗುರುತಿನ ಚೀಟಿ
We will ask you to send clear photos on WhatsApp|WhatsApp ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಫೋಟೋ ಕಳುಹಿಸಲು ಕೇಳುತ್ತೇವೆ
for quick verification.|ತ್ವರಿತ ಪರಿಶೀಲನೆಗಾಗಿ.
Primary role *|ಮುಖ್ಯ ಕೆಲಸ *
Hydra Crane Operator|ಹೈಡ್ರಾ ಕ್ರೇನ್ ಆಪರೇಟರ್
Mobile / Telescopic Crane Operator|ಮೊಬೈಲ್ / ಟೆಲಿಸ್ಕೋಪಿಕ್ ಕ್ರೇನ್ ಆಪರೇಟರ್
Forklift / Trailer Operator|ಫೋರ್ಕ್‌ಲಿಫ್ಟ್ / ಟ್ರೇಲರ್ ಆಪರೇಟರ್
Rigger / Signalman / Helper|ರಿಗ್ಗರ್ / ಸಿಗ್ನಲ್‌ಮ್ಯಾನ್ / ಸಹಾಯಕ
Crane models and tonnage you have worked on, and years of experience *|ನೀವು ಕೆಲಸ ಮಾಡಿದ ಕ್ರೇನ್ ಮಾದರಿ, ಟನ್ ಮತ್ತು ಅನುಭವದ ವರ್ಷ *
License and certification status *|ಲೈಸೆನ್ಸ್ ಮತ್ತು ಪ್ರಮಾಣಪತ್ರ ಸ್ಥಿತಿ *
Valid HMV (Heavy Motor Vehicle) Driving License|ಮಾನ್ಯ HMV (ಭಾರಿ ವಾಹನ) ಚಾಲನಾ ಲೈಸೆನ್ಸ್
LMV License only|LMV ಲೈಸೆನ್ಸ್ ಮಾತ್ರ
Certified Rigger / Safety Trained (No HMV license)|ಪ್ರಮಾಣಿತ ರಿಗ್ಗರ್ / ಸುರಕ್ಷತಾ ತರಬೇತಿ (HMV ಲೈಸೆನ್ಸ್ ಇಲ್ಲ)
Trainee / Helper|ತರಬೇತಿದಾರ / ಸಹಾಯಕ
Driving License|ಚಾಲನಾ ಲೈಸೆನ್ಸ್
Aadhaar / ID Proof|ಆಧಾರ್ / ಗುರುತಿನ ಚೀಟಿ
Operator Certificate|ಆಪರೇಟರ್ ಪ್ರಮಾಣಪತ್ರ
We will ask you to send a clear photo on WhatsApp|WhatsApp ನಲ್ಲಿ ಸ್ಪಷ್ಟ ಫೋಟೋ ಕಳುಹಿಸಲು ಕೇಳುತ್ತೇವೆ
Send my details|ನನ್ನ ವಿವರ ಕಳುಹಿಸಿ
Sending…|ಕಳುಹಿಸಲಾಗುತ್ತಿದೆ…
Could not send. Please try again.|ಕಳುಹಿಸಲಾಗಲಿಲ್ಲ. ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.
Thank you!|ಧನ್ಯವಾದ!
We received your details. Our team will call you on|ನಿಮ್ಮ ವಿವರ ಸಿಕ್ಕಿದೆ. ನಮ್ಮ ತಂಡ ಈ ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುತ್ತದೆ:
In a hurry? Call or WhatsApp|ತುರ್ತೇ? ಕರೆ ಅಥವಾ WhatsApp ಮಾಡಿ
Add another registration|ಇನ್ನೊಂದು ನೋಂದಣಿ ಸೇರಿಸಿ
Book cranes. Run cranes. Get paid clearly.|ಕ್ರೇನ್ ಬುಕ್ ಮಾಡಿ. ಕ್ರೇನ್ ಓಡಿಸಿ. ಸ್ಪಷ್ಟ ಪಾವತಿ ಪಡೆಯಿರಿ.
Call / WhatsApp:|ಕರೆ / WhatsApp:
Delete Account|ಖಾತೆ ಅಳಿಸಿ
Data & Privacy Control|ಡೇಟಾ ಮತ್ತು ಗೌಪ್ಯತೆ
Delete your Cranezo account|ನಿಮ್ಮ Cranezo ಖಾತೆ ಅಳಿಸಿ
You can request permanent deletion of your Cranezo account and personal data at any time.|ನಿಮ್ಮ Cranezo ಖಾತೆ ಮತ್ತು ವೈಯಕ್ತಿಕ ಡೇಟಾ ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಲು ಯಾವಾಗ ಬೇಕಾದರೂ ಕೇಳಬಹುದು.
1. Submit Request|1. ವಿನಂತಿ ಕಳುಹಿಸಿ
Raise a “Delete my account” support ticket inside the Cranezo app, or submit the form below.|Cranezo ಆ್ಯಪ್‌ನಲ್ಲಿ “Delete my account” ಟಿಕೆಟ್ ಹಾಕಿ, ಅಥವಾ ಕೆಳಗಿನ ಫಾರ್ಮ್ ಕಳುಹಿಸಿ.
2. OTP Verification|2. OTP ಪರಿಶೀಲನೆ
Our support team confirms the deletion request using a one-time code sent to your registered mobile number.|ನಿಮ್ಮ ನೋಂದಾಯಿತ ಮೊಬೈಲ್‌ಗೆ ಕಳುಹಿಸುವ ಕೋಡ್‌ನಿಂದ ನಮ್ಮ ತಂಡ ವಿನಂತಿ ಖಚಿತಪಡಿಸುತ್ತದೆ.
3. Deleted Within 30 Days|3. 30 ದಿನಗಳಲ್ಲಿ ಅಳಿಸಲಾಗುತ್ತದೆ
Personal profile, uploaded documents, crane listings, and notification tokens are permanently removed.|ವೈಯಕ್ತಿಕ ಪ್ರೊಫೈಲ್, ದಾಖಲೆಗಳು, ಕ್ರೇನ್ ಪಟ್ಟಿ ಮತ್ತು ನೋಟಿಫಿಕೇಶನ್ ಟೋಕನ್ ಶಾಶ್ವತವಾಗಿ ತೆಗೆಯಲಾಗುತ್ತದೆ.
What is deleted|ಏನು ಅಳಿಸಲಾಗುತ್ತದೆ
Your profile (name, mobile number, email, photo, address), uploaded documents (licence, ID, business papers), crane listings and photos, saved devices, push-notification tokens, and support messages.|ನಿಮ್ಮ ಪ್ರೊಫೈಲ್ (ಹೆಸರು, ಮೊಬೈಲ್, ಇಮೇಲ್, ಫೋಟೋ, ವಿಳಾಸ), ದಾಖಲೆಗಳು (ಲೈಸೆನ್ಸ್, ID, ವ್ಯಾಪಾರ ಪತ್ರ), ಕ್ರೇನ್ ಪಟ್ಟಿ ಮತ್ತು ಫೋಟೋ, ಉಳಿಸಿದ ಸಾಧನಗಳು, ನೋಟಿಫಿಕೇಶನ್ ಟೋಕನ್ ಮತ್ತು ಬೆಂಬಲ ಸಂದೇಶಗಳು.
What we may retain|ಏನನ್ನು ಇಟ್ಟುಕೊಳ್ಳಬಹುದು
Booking, payment, invoice, and settlement records are retained as required by Indian tax and accounting law (without personal profile details where possible). Open safety complaints or disputes are retained until resolved.|ಬುಕಿಂಗ್, ಪಾವತಿ, ಇನ್‌ವಾಯ್ಸ್ ಮತ್ತು ಲೆಕ್ಕದ ದಾಖಲೆಗಳನ್ನು ಭಾರತದ ತೆರಿಗೆ ಕಾನೂನಿನಂತೆ ಇಡಲಾಗುತ್ತದೆ (ಸಾಧ್ಯವಾದಲ್ಲಿ ವೈಯಕ್ತಿಕ ವಿವರವಿಲ್ಲದೆ). ಬಾಕಿ ಇರುವ ದೂರುಗಳನ್ನು ಬಗೆಹರಿಯುವವರೆಗೆ ಇಡಲಾಗುತ್ತದೆ.
Request account deletion|ಖಾತೆ ಅಳಿಸಲು ವಿನಂತಿ
Finish or cancel any active booking and settle pending balances before submitting. Deletion cannot be undone.|ಕಳುಹಿಸುವ ಮೊದಲು ಚಾಲ್ತಿ ಬುಕಿಂಗ್ ಮುಗಿಸಿ ಅಥವಾ ರದ್ದುಮಾಡಿ, ಬಾಕಿ ಪಾವತಿಸಿ. ಅಳಿಸಿದ್ದನ್ನು ಹಿಂಪಡೆಯಲಾಗದು.
Registered mobile number|ನೋಂದಾಯಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ
Email|ಇಮೇಲ್
Send Deletion Request|ಅಳಿಸುವ ವಿನಂತಿ ಕಳುಹಿಸಿ
Legal Documentation|ಕಾನೂನು ದಾಖಲೆಗಳು
Contents|ವಿಷಯಸೂಚಿ
Loading document…|ದಾಖಲೆ ಲೋಡ್ ಆಗುತ್ತಿದೆ…
A mobile crane is mounted on a wheeled carrier, so it drives to your site on its own and starts lifting soon after it arrives. Its telescopic boom extends to the height you need.|ಮೊಬೈಲ್ ಕ್ರೇನ್ ಚಕ್ರದ ವಾಹನದ ಮೇಲಿರುತ್ತದೆ, ತಾನೇ ಸ್ಥಳಕ್ಕೆ ಬಂದು ಬೇಗ ಕೆಲಸ ಆರಂಭಿಸುತ್ತದೆ. ಇದರ ಬೂಮ್ ಬೇಕಾದ ಎತ್ತರಕ್ಕೆ ಚಾಚುತ್ತದೆ.
It is the most common choice for building work and factory lifts, because one machine can handle many kinds of loads in a single shift.|ಒಂದೇ ಯಂತ್ರ ಒಂದು ಶಿಫ್ಟ್‌ನಲ್ಲಿ ಹಲವು ಬಗೆಯ ಭಾರ ನಿಭಾಯಿಸುವುದರಿಂದ ಕಟ್ಟಡ ಮತ್ತು ಕಾರ್ಖಾನೆ ಕೆಲಸಕ್ಕೆ ಇದೇ ಸಾಮಾನ್ಯ ಆಯ್ಕೆ.
Lifting columns, beams and trusses into place for sheds and buildings.|ಶೆಡ್ ಮತ್ತು ಕಟ್ಟಡಗಳಿಗೆ ಕಂಬ, ಬೀಮ್, ಟ್ರಸ್ ಎತ್ತಿ ಜೋಡಿಸುವುದು.
Precast work|ಪ್ರಿಕಾಸ್ಟ್ ಕೆಲಸ
Placing precast slabs, stairs and wall panels.|ಪ್ರಿಕಾಸ್ಟ್ ಸ್ಲ್ಯಾಬ್, ಮೆಟ್ಟಿಲು, ಗೋಡೆ ಫಲಕ ಇಡುವುದು.
Machinery shifting|ಯಂತ್ರ ಸ್ಥಳಾಂತರ
Unloading and placing generators, air-conditioning units and plant.|ಜನರೇಟರ್, ಎಸಿ ಘಟಕ ಮತ್ತು ಯಂತ್ರಗಳನ್ನು ಇಳಿಸಿ ಇಡುವುದು.
Drives to the site on normal roads|ಸಾಮಾನ್ಯ ರಸ್ತೆಯಲ್ಲಿ ಸ್ಥಳಕ್ಕೆ ಬರುತ್ತದೆ
Ready to lift in a short time|ಕಡಿಮೆ ಸಮಯದಲ್ಲಿ ಸಿದ್ಧ
Telescopic boom suits changing heights|ಟೆಲಿಸ್ಕೋಪಿಕ್ ಬೂಮ್ ಬದಲಾಗುವ ಎತ್ತರಕ್ಕೆ ಸೂಕ್ತ
Works for short jobs and long shifts|ಸಣ್ಣ ಕೆಲಸಕ್ಕೂ ದೀರ್ಘ ಶಿಫ್ಟ್‌ಗೂ ಸರಿ
Check that the road to the site is wide enough|ಸ್ಥಳದ ರಸ್ತೆ ಸಾಕಷ್ಟು ಅಗಲವಿದೆಯೇ ನೋಡಿ
Keep level, firm ground for the outriggers|ಔಟ್‌ರಿಗ್ಗರ್‌ಗೆ ಸಮತಟ್ಟಾದ ಗಟ್ಟಿ ನೆಲ ಇರಲಿ
Note the heaviest load and how far it must reach|ಅತಿ ಭಾರದ ತೂಕ ಮತ್ತು ತಲುಪಬೇಕಾದ ದೂರ ಗುರುತಿಸಿಕೊಳ್ಳಿ
Look for power lines near the lifting area|ಲಿಫ್ಟ್ ಜಾಗದ ಬಳಿ ವಿದ್ಯುತ್ ತಂತಿ ಇದೆಯೇ ನೋಡಿ
What is a mobile crane best for?|ಮೊಬೈಲ್ ಕ್ರೇನ್ ಯಾವುದಕ್ಕೆ ಉತ್ತಮ?
Medium to heavy lifts on sites with good road access, such as steel erection, precast slabs and heavy equipment.|ಒಳ್ಳೆಯ ರಸ್ತೆ ಇರುವ ಸ್ಥಳಗಳಲ್ಲಿ ಸ್ಟೀಲ್ ರಚನೆ, ಪ್ರಿಕಾಸ್ಟ್ ಸ್ಲ್ಯಾಬ್, ಭಾರಿ ಉಪಕರಣದಂಥ ಮಧ್ಯಮದಿಂದ ಭಾರಿ ಕೆಲಸಕ್ಕೆ.
How much space does it need?|ಎಷ್ಟು ಜಾಗ ಬೇಕು?
It needs level, firm ground wide enough to open its outriggers fully. Tell the owner about narrow access before booking.|ಔಟ್‌ರಿಗ್ಗರ್ ಪೂರ್ತಿ ತೆರೆಯಲು ಸಮತಟ್ಟಾದ ಗಟ್ಟಿ ಜಾಗ ಬೇಕು. ದಾರಿ ಕಿರಿದಾಗಿದ್ದರೆ ಬುಕ್ ಮಾಡುವ ಮೊದಲು ಮಾಲೀಕರಿಗೆ ತಿಳಿಸಿ.
A tower crane stands on a fixed base with a tall mast and a long horizontal arm. It stays on the site for the length of the project and covers a wide working circle.|ಟವರ್ ಕ್ರೇನ್ ಸ್ಥಿರ ತಳದ ಮೇಲೆ ಎತ್ತರದ ಕಂಬ ಮತ್ತು ಉದ್ದದ ತೋಳಿನೊಂದಿಗೆ ನಿಲ್ಲುತ್ತದೆ. ಯೋಜನೆ ಮುಗಿಯುವವರೆಗೆ ಸ್ಥಳದಲ್ಲೇ ಇದ್ದು ವಿಶಾಲ ವೃತ್ತದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.
It is used where materials must be lifted to great heights every day, such as multi-storey residential and commercial buildings.|ಬಹುಮಹಡಿ ವಸತಿ, ವಾಣಿಜ್ಯ ಕಟ್ಟಡಗಳಂತೆ ಪ್ರತಿದಿನ ಬಹಳ ಎತ್ತರಕ್ಕೆ ಸಾಮಾನು ಎತ್ತಬೇಕಾದಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.
High-rise construction|ಎತ್ತರದ ಕಟ್ಟಡ ನಿರ್ಮಾಣ
Moving concrete, steel and formwork to upper floors.|ಕಾಂಕ್ರೀಟ್, ಸ್ಟೀಲ್, ಸೆಂಟ್ರಿಂಗ್ ಮೇಲಿನ ಮಹಡಿಗೆ ಸಾಗಿಸುವುದು.
Commercial buildings|ವಾಣಿಜ್ಯ ಕಟ್ಟಡಗಳು
Serving large floor plates from one fixed position.|ಒಂದೇ ಸ್ಥಳದಿಂದ ದೊಡ್ಡ ವಿಸ್ತೀರ್ಣಕ್ಕೆ ಸೇವೆ.
Long projects|ದೀರ್ಘ ಯೋಜನೆಗಳು
Daily lifting over many months.|ಹಲವು ತಿಂಗಳು ಪ್ರತಿದಿನ ಲಿಫ್ಟಿಂಗ್.
Reaches heights other cranes cannot|ಬೇರೆ ಕ್ರೇನ್ ತಲುಪದ ಎತ್ತರ ತಲುಪುತ್ತದೆ
Takes very little ground space once erected|ನಿಲ್ಲಿಸಿದ ನಂತರ ಬಹಳ ಕಡಿಮೆ ನೆಲ ಸಾಕು
Covers a large area from one spot|ಒಂದೇ ಕಡೆಯಿಂದ ದೊಡ್ಡ ಪ್ರದೇಶ ತಲುಪುತ್ತದೆ
Good value for long projects|ದೀರ್ಘ ಯೋಜನೆಗೆ ಲಾಭದಾಯಕ
A foundation designed for the crane is needed|ಕ್ರೇನ್‌ಗಾಗಿ ವಿನ್ಯಾಸ ಮಾಡಿದ ಅಡಿಪಾಯ ಬೇಕು
Plan time to erect and dismantle it|ನಿಲ್ಲಿಸಲು ಮತ್ತು ಬಿಚ್ಚಲು ಸಮಯ ಯೋಜಿಸಿ
Check height permissions for your area|ನಿಮ್ಮ ಪ್ರದೇಶದ ಎತ್ತರದ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ
Make sure the arm can swing safely over the surroundings|ತೋಳು ಸುತ್ತಮುತ್ತ ಸುರಕ್ಷಿತವಾಗಿ ತಿರುಗಬಲ್ಲದೇ ಖಚಿತಪಡಿಸಿ
Can a tower crane be hired for one day?|ಟವರ್ ಕ್ರೇನ್ ಒಂದು ದಿನಕ್ಕೆ ಬಾಡಿಗೆಗೆ ಸಿಗುತ್ತದೆಯೇ?
Usually not. It has to be erected on a foundation, so it is hired for weeks or months. For a one-day lift choose a mobile crane.|ಸಾಮಾನ್ಯವಾಗಿ ಇಲ್ಲ. ಅಡಿಪಾಯದ ಮೇಲೆ ನಿಲ್ಲಿಸಬೇಕಾದ್ದರಿಂದ ವಾರ ಅಥವಾ ತಿಂಗಳಿಗೆ ಕೊಡುತ್ತಾರೆ. ಒಂದು ದಿನದ ಕೆಲಸಕ್ಕೆ ಮೊಬೈಲ್ ಕ್ರೇನ್ ಆರಿಸಿ.
What does it need on site?|ಸ್ಥಳದಲ್ಲಿ ಏನು ಬೇಕು?
A prepared foundation, a power supply and enough room for erection.|ಸಿದ್ಧ ಅಡಿಪಾಯ, ವಿದ್ಯುತ್ ಮತ್ತು ನಿಲ್ಲಿಸಲು ಸಾಕಷ್ಟು ಜಾಗ.
A crawler crane moves on steel tracks instead of tyres. The tracks spread its weight over a large area, so it stays stable on soft ground while lifting very heavy loads.|ಕ್ರಾಲರ್ ಕ್ರೇನ್ ಟೈರ್ ಬದಲು ಉಕ್ಕಿನ ಟ್ರ್ಯಾಕ್ ಮೇಲೆ ಚಲಿಸುತ್ತದೆ. ಟ್ರ್ಯಾಕ್ ತೂಕವನ್ನು ವಿಶಾಲವಾಗಿ ಹರಡುವುದರಿಂದ ಮೃದು ನೆಲದಲ್ಲೂ ಭಾರಿ ತೂಕ ಎತ್ತುವಾಗ ಸ್ಥಿರವಾಗಿರುತ್ತದೆ.
It is brought to the site on trailers and is used for bridges, power plants and other heavy engineering work.|ಟ್ರೇಲರ್‌ನಲ್ಲಿ ಸ್ಥಳಕ್ಕೆ ತರುತ್ತಾರೆ, ಸೇತುವೆ, ವಿದ್ಯುತ್ ಸ್ಥಾವರ ಮತ್ತಿತರ ಭಾರಿ ಎಂಜಿನಿಯರಿಂಗ್ ಕೆಲಸಕ್ಕೆ ಬಳಸುತ್ತಾರೆ.
Bridge work|ಸೇತುವೆ ಕೆಲಸ
Placing girders and deck sections.|ಗರ್ಡರ್ ಮತ್ತು ಡೆಕ್ ಭಾಗಗಳನ್ನು ಇಡುವುದು.
Power and industry|ವಿದ್ಯುತ್ ಮತ್ತು ಕೈಗಾರಿಕೆ
Lifting boilers, turbines and large structural parts.|ಬಾಯ್ಲರ್, ಟರ್ಬೈನ್ ಮತ್ತು ದೊಡ್ಡ ರಚನಾ ಭಾಗ ಎತ್ತುವುದು.
Foundation work|ಅಡಿಪಾಯ ಕೆಲಸ
Supporting piling and heavy ground works.|ಪೈಲಿಂಗ್ ಮತ್ತು ಭಾರಿ ನೆಲದ ಕೆಲಸಕ್ಕೆ ನೆರವು.
Very high lifting capacity|ಅತಿ ಹೆಚ್ಚು ಎತ್ತುವ ಸಾಮರ್ಥ್ಯ
Stable on soft or uneven soil|ಮೃದು ಅಥವಾ ಏರುತಗ್ಗಿನ ನೆಲದಲ್ಲಿ ಸ್ಥಿರ
Can move on site while set up|ಸಿದ್ಧಗೊಳಿಸಿದ ಸ್ಥಿತಿಯಲ್ಲೇ ಸ್ಥಳದಲ್ಲಿ ಚಲಿಸಬಹುದು
Suited to long, heavy projects|ದೀರ್ಘ, ಭಾರಿ ಯೋಜನೆಗೆ ಸೂಕ್ತ
Plan transport by trailer to and from the site|ಟ್ರೇಲರ್‌ನಲ್ಲಿ ತರಲು ಮತ್ತು ಒಯ್ಯಲು ಯೋಜಿಸಿ
Allow time and space for assembly|ಜೋಡಣೆಗೆ ಸಮಯ ಮತ್ತು ಜಾಗ ಇಡಿ
Check the ground strength under the tracks|ಟ್ರ್ಯಾಕ್ ಕೆಳಗಿನ ನೆಲದ ಗಟ್ಟಿತನ ಪರಿಶೀಲಿಸಿ
Prepare a lift plan for very heavy loads|ಅತಿ ಭಾರದ ತೂಕಕ್ಕೆ ಲಿಫ್ಟ್ ಯೋಜನೆ ಮಾಡಿ
How does a crawler crane reach the site?|ಕ್ರಾಲರ್ ಕ್ರೇನ್ ಸ್ಥಳಕ್ಕೆ ಹೇಗೆ ಬರುತ್ತದೆ?
It travels on low-bed trailers and is assembled at the site, so include that time in your plan.|ಲೋ-ಬೆಡ್ ಟ್ರೇಲರ್‌ನಲ್ಲಿ ಬಂದು ಸ್ಥಳದಲ್ಲಿ ಜೋಡಿಸಲಾಗುತ್ತದೆ, ಆ ಸಮಯವನ್ನೂ ಯೋಜನೆಯಲ್ಲಿ ಸೇರಿಸಿ.
When should I choose it?|ಇದನ್ನು ಯಾವಾಗ ಆರಿಸಬೇಕು?
When the load is very heavy or the ground is too soft for a wheeled crane.|ಭಾರ ಬಹಳ ಹೆಚ್ಚಿದ್ದಾಗ ಅಥವಾ ಚಕ್ರದ ಕ್ರೇನ್‌ಗೆ ನೆಲ ತುಂಬಾ ಮೃದುವಾಗಿದ್ದಾಗ.
A truck crane is a crane fitted on a truck. It travels at road speed, sets up in minutes and moves to the next job the same day.|ಟ್ರಕ್ ಕ್ರೇನ್ ಎಂದರೆ ಟ್ರಕ್ ಮೇಲೆ ಅಳವಡಿಸಿದ ಕ್ರೇನ್. ರಸ್ತೆ ವೇಗದಲ್ಲಿ ಹೋಗಿ, ನಿಮಿಷಗಳಲ್ಲಿ ಸಿದ್ಧವಾಗಿ, ಅದೇ ದಿನ ಮುಂದಿನ ಕೆಲಸಕ್ಕೆ ಹೋಗುತ್ತದೆ.
It is a practical choice for short lifts at several places.|ಹಲವು ಕಡೆಯ ಸಣ್ಣ ಕೆಲಸಗಳಿಗೆ ಪ್ರಾಯೋಗಿಕ ಆಯ್ಕೆ.
Utility work|ಸಾರ್ವಜನಿಕ ಸೇವಾ ಕೆಲಸ
Replacing transformers and poles.|ಟ್ರಾನ್ಸ್‌ಫಾರ್ಮರ್ ಮತ್ತು ಕಂಬ ಬದಲಿಸುವುದು.
Telecom|ಟೆಲಿಕಾಂ
Lifting equipment on telecom sites.|ಟೆಲಿಕಾಂ ಸ್ಥಳಗಳಲ್ಲಿ ಉಪಕರಣ ಎತ್ತುವುದು.
Loading and unloading|ಲೋಡಿಂಗ್ ಮತ್ತು ಅನ್‌ಲೋಡಿಂಗ್
Moving materials between yards and sites.|ಯಾರ್ಡ್ ಮತ್ತು ಸ್ಥಳಗಳ ನಡುವೆ ಸಾಮಾನು ಸಾಗಣೆ.
Fast to arrive and set up|ಬೇಗ ಬಂದು ಸಿದ್ಧವಾಗುತ್ತದೆ
Moves between sites easily|ಸ್ಥಳಗಳ ನಡುವೆ ಸುಲಭವಾಗಿ ಸಾಗುತ್ತದೆ
Economical for short jobs|ಸಣ್ಣ ಕೆಲಸಕ್ಕೆ ಮಿತವ್ಯಯ
Works well on city roads and highways|ನಗರ ರಸ್ತೆ ಮತ್ತು ಹೆದ್ದಾರಿಯಲ್ಲಿ ಚೆನ್ನಾಗಿ ಕೆಲಸ
Confirm parking space next to the lifting point|ಲಿಫ್ಟ್ ಸ್ಥಳದ ಪಕ್ಕ ನಿಲ್ಲಿಸಲು ಜಾಗ ಖಚಿತಪಡಿಸಿ
Check overhead wires|ಮೇಲಿನ ತಂತಿಗಳನ್ನು ಪರಿಶೀಲಿಸಿ
Know the weight of the load|ಭಾರದ ತೂಕ ತಿಳಿದಿರಿ
Tell the owner if there is more than one site|ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು ಸ್ಥಳವಿದ್ದರೆ ಮಾಲೀಕರಿಗೆ ತಿಳಿಸಿ
Is it good for several small jobs in one day?|ಒಂದೇ ದಿನ ಹಲವು ಸಣ್ಣ ಕೆಲಸಕ್ಕೆ ಇದು ಸರಿಯೇ?
Yes. It drives between sites on its own, so one booking can cover nearby jobs.|ಹೌದು. ತಾನೇ ಸ್ಥಳಗಳ ನಡುವೆ ಚಲಿಸುವುದರಿಂದ ಒಂದೇ ಬುಕಿಂಗ್‌ನಲ್ಲಿ ಹತ್ತಿರದ ಕೆಲಸಗಳು ಆಗುತ್ತವೆ.
What loads can it handle?|ಎಷ್ಟು ಭಾರ ಎತ್ತಬಲ್ಲದು?
It suits light to medium loads. For very heavy loads choose a mobile or crawler crane.|ಹಗುರದಿಂದ ಮಧ್ಯಮ ಭಾರಕ್ಕೆ ಸೂಕ್ತ. ಅತಿ ಭಾರಕ್ಕೆ ಮೊಬೈಲ್ ಅಥವಾ ಕ್ರಾಲರ್ ಕ್ರೇನ್ ಆರಿಸಿ.
A pick and carry crane lifts a load and drives with it. It is compact and turns in tight spaces, so it works well inside factories, sheds and yards.|ಪಿಕ್ & ಕ್ಯಾರಿ ಕ್ರೇನ್ ಭಾರ ಎತ್ತಿಕೊಂಡೇ ಚಲಿಸುತ್ತದೆ. ಚಿಕ್ಕದಾಗಿದ್ದು ಇಕ್ಕಟ್ಟಿನಲ್ಲಿ ತಿರುಗುತ್ತದೆ, ಕಾರ್ಖಾನೆ, ಶೆಡ್, ಯಾರ್ಡ್ ಒಳಗೆ ಚೆನ್ನಾಗಿ ಕೆಲಸ ಮಾಡುತ್ತದೆ.
It does not need outriggers, which saves time when there are many short moves.|ಔಟ್‌ರಿಗ್ಗರ್ ಬೇಡ, ಹಲವು ಸಣ್ಣ ಸಾಗಣೆಗಳಲ್ಲಿ ಸಮಯ ಉಳಿಯುತ್ತದೆ.
Factories|ಕಾರ್ಖಾನೆಗಳು
Moving machines and dies between bays.|ವಿಭಾಗಗಳ ನಡುವೆ ಯಂತ್ರ ಮತ್ತು ಡೈ ಸಾಗಣೆ.
Warehouses|ಗೋದಾಮುಗಳು
Loading and unloading trucks.|ಟ್ರಕ್‌ಗಳಿಗೆ ಲೋಡಿಂಗ್ ಮತ್ತು ಅನ್‌ಲೋಡಿಂಗ್.
Fabrication yards|ಫ್ಯಾಬ್ರಿಕೇಶನ್ ಯಾರ್ಡ್‌ಗಳು
Carrying steel sections across the yard.|ಯಾರ್ಡ್‌ನಲ್ಲಿ ಸ್ಟೀಲ್ ಭಾಗಗಳನ್ನು ಸಾಗಿಸುವುದು.
Drives while carrying the load|ಭಾರದೊಂದಿಗೇ ಚಲಿಸುತ್ತದೆ
Fits narrow lanes and sheds|ಕಿರಿದಾದ ದಾರಿ ಮತ್ತು ಶೆಡ್‌ಗೆ ಹೊಂದುತ್ತದೆ
Ready in a few minutes|ಕೆಲವೇ ನಿಮಿಷಗಳಲ್ಲಿ ಸಿದ್ಧ
Low cost for frequent small lifts|ಪದೇ ಪದೇ ಸಣ್ಣ ಲಿಫ್ಟ್‌ಗೆ ಕಡಿಮೆ ವೆಚ್ಚ
Check door and roof height|ಬಾಗಿಲು ಮತ್ತು ಚಾವಣಿ ಎತ್ತರ ಪರಿಶೀಲಿಸಿ
Keep the travel path level and clear|ಸಾಗುವ ದಾರಿ ಸಮತಟ್ಟಾಗಿ, ಖಾಲಿಯಾಗಿರಲಿ
Know the weight of the heaviest piece|ಅತಿ ಭಾರದ ವಸ್ತುವಿನ ತೂಕ ತಿಳಿದಿರಿ
Plan how far the load has to move|ಭಾರ ಎಷ್ಟು ದೂರ ಸಾಗಬೇಕೆಂದು ಯೋಜಿಸಿ
Can it work indoors?|ಒಳಾಂಗಣದಲ್ಲಿ ಕೆಲಸ ಮಾಡುತ್ತದೆಯೇ?
Often yes, if the doors and roof are high enough. Share the measurements with the owner.|ಬಾಗಿಲು, ಚಾವಣಿ ಸಾಕಷ್ಟು ಎತ್ತರವಿದ್ದರೆ ಹೆಚ್ಚಾಗಿ ಹೌದು. ಅಳತೆಗಳನ್ನು ಮಾಲೀಕರಿಗೆ ತಿಳಿಸಿ.
Can it lift to upper floors?|ಮೇಲಿನ ಮಹಡಿಗೆ ಎತ್ತುತ್ತದೆಯೇ?
It has a short reach. For height choose a mobile or tower crane.|ಇದರ ವ್ಯಾಪ್ತಿ ಕಡಿಮೆ. ಎತ್ತರಕ್ಕೆ ಮೊಬೈಲ್ ಅಥವಾ ಟವರ್ ಕ್ರೇನ್ ಆರಿಸಿ.
A rough terrain crane has four-wheel drive and large tyres made for mud, slopes and unfinished ground.|ರಫ್ ಟೆರೇನ್ ಕ್ರೇನ್‌ಗೆ ಕೆಸರು, ಇಳಿಜಾರು, ಕಚ್ಚಾ ನೆಲಕ್ಕೆ ತಕ್ಕ ನಾಲ್ಕು ಚಕ್ರ ಚಾಲನೆ ಮತ್ತು ದೊಡ್ಡ ಟೈರ್ ಇವೆ.
It is used on project sites where an ordinary road crane would get stuck.|ಸಾಮಾನ್ಯ ಕ್ರೇನ್ ಸಿಕ್ಕಿಹಾಕಿಕೊಳ್ಳುವ ಯೋಜನಾ ಸ್ಥಳಗಳಲ್ಲಿ ಬಳಸುತ್ತಾರೆ.
Infrastructure sites|ಮೂಲಸೌಕರ್ಯ ಸ್ಥಳಗಳು
Lifting before roads are paved.|ರಸ್ತೆ ಹಾಕುವ ಮೊದಲೇ ಲಿಫ್ಟಿಂಗ್.
Pipelines|ಪೈಪ್‌ಲೈನ್‌ಗಳು
Placing pipes along rough routes.|ಒರಟು ಮಾರ್ಗಗಳಲ್ಲಿ ಪೈಪ್ ಇಡುವುದು.
Wet season work|ಮಳೆಗಾಲದ ಕೆಲಸ
Keeping a job moving on muddy ground.|ಕೆಸರು ನೆಲದಲ್ಲೂ ಕೆಲಸ ಮುಂದುವರಿಸುವುದು.
Moves on mud and slopes|ಕೆಸರು ಮತ್ತು ಇಳಿಜಾರಿನಲ್ಲಿ ಚಲಿಸುತ್ತದೆ
Compact for its lifting power|ಸಾಮರ್ಥ್ಯಕ್ಕೆ ಹೋಲಿಸಿದರೆ ಚಿಕ್ಕ ಗಾತ್ರ
Quick to set up on site|ಸ್ಥಳದಲ್ಲಿ ಬೇಗ ಸಿದ್ಧ
Steers easily in small areas|ಸಣ್ಣ ಜಾಗದಲ್ಲಿ ಸುಲಭವಾಗಿ ತಿರುಗುತ್ತದೆ
It may need a trailer for long road journeys|ದೂರದ ಪ್ರಯಾಣಕ್ಕೆ ಟ್ರೇಲರ್ ಬೇಕಾಗಬಹುದು
Choose firm spots for the outriggers|ಔಟ್‌ರಿಗ್ಗರ್‌ಗೆ ಗಟ್ಟಿ ಜಾಗ ಆರಿಸಿ
Tell the owner about steep slopes|ಕಡಿದಾದ ಇಳಿಜಾರಿದ್ದರೆ ಮಾಲೀಕರಿಗೆ ತಿಳಿಸಿ
Keep the approach clear of deep trenches|ದಾರಿಯಲ್ಲಿ ಆಳವಾದ ಗುಂಡಿ ಇಲ್ಲದಂತೆ ನೋಡಿ
Can it drive on highways?|ಹೆದ್ದಾರಿಯಲ್ಲಿ ಓಡುತ್ತದೆಯೇ?
It is built for site ground. For long distances it is usually carried on a trailer.|ಇದು ಸ್ಥಳದ ನೆಲಕ್ಕಾಗಿ ನಿರ್ಮಿತ. ದೂರಕ್ಕೆ ಸಾಮಾನ್ಯವಾಗಿ ಟ್ರೇಲರ್‌ನಲ್ಲಿ ಸಾಗಿಸುತ್ತಾರೆ.
When is it needed?|ಇದು ಯಾವಾಗ ಬೇಕು?
When the approach or working area is unpaved, sloped or wet.|ದಾರಿ ಅಥವಾ ಕೆಲಸದ ಜಾಗ ಕಚ್ಚಾ, ಇಳಿಜಾರು ಅಥವಾ ಒದ್ದೆಯಾಗಿದ್ದಾಗ.
An all terrain crane travels fast on highways and can also work on rough ground. Several axles with all-wheel steering let a large machine move in limited space.|ಆಲ್ ಟೆರೇನ್ ಕ್ರೇನ್ ಹೆದ್ದಾರಿಯಲ್ಲಿ ವೇಗವಾಗಿ ಸಾಗುತ್ತದೆ, ಒರಟು ನೆಲದಲ್ಲೂ ಕೆಲಸ ಮಾಡುತ್ತದೆ. ಹಲವು ಆಕ್ಸಲ್ ಮತ್ತು ಎಲ್ಲಾ ಚಕ್ರ ಸ್ಟೀರಿಂಗ್‌ನಿಂದ ದೊಡ್ಡ ಯಂತ್ರ ಕಡಿಮೆ ಜಾಗದಲ್ಲಿ ಚಲಿಸುತ್ತದೆ.
It is chosen for the biggest industrial and infrastructure lifts.|ಅತಿ ದೊಡ್ಡ ಕೈಗಾರಿಕಾ ಮತ್ತು ಮೂಲಸೌಕರ್ಯ ಲಿಫ್ಟ್‌ಗಳಿಗೆ ಇದನ್ನು ಆರಿಸುತ್ತಾರೆ.
Wind energy|ಪವನ ಶಕ್ತಿ
Lifting tower sections and turbine parts.|ಗೋಪುರದ ಭಾಗ ಮತ್ತು ಟರ್ಬೈನ್ ಬಿಡಿಭಾಗ ಎತ್ತುವುದು.
Placing large vessels and equipment.|ದೊಡ್ಡ ಟ್ಯಾಂಕ್ ಮತ್ತು ಉಪಕರಣ ಅಳವಡಿಸುವುದು.
Metro and flyovers|ಮೆಟ್ರೋ ಮತ್ತು ಮೇಲ್ಸೇತುವೆ
Positioning heavy segments.|ಭಾರಿ ಸೆಗ್ಮೆಂಟ್‌ಗಳನ್ನು ಜೋಡಿಸುವುದು.
Highway travel with off-road ability|ಹೆದ್ದಾರಿ ಪ್ರಯಾಣ ಮತ್ತು ಆಫ್-ರೋಡ್ ಸಾಮರ್ಥ್ಯ
Very high capacity and long reach|ಅತಿ ಹೆಚ್ಚು ಸಾಮರ್ಥ್ಯ ಮತ್ತು ದೂರ ವ್ಯಾಪ್ತಿ
Precise control for critical lifts|ನಿರ್ಣಾಯಕ ಲಿಫ್ಟ್‌ಗೆ ನಿಖರ ನಿಯಂತ್ರಣ
No separate trailer for the crane itself|ಕ್ರೇನ್‌ಗೆ ಪ್ರತ್ಯೇಕ ಟ್ರೇಲರ್ ಬೇಡ
Check route permissions for a heavy vehicle|ಭಾರಿ ವಾಹನದ ಮಾರ್ಗ ಅನುಮತಿ ಪರಿಶೀಲಿಸಿ
Prepare firm ground for the outriggers|ಔಟ್‌ರಿಗ್ಗರ್‌ಗೆ ಗಟ್ಟಿ ನೆಲ ಸಿದ್ಧಪಡಿಸಿ
Make a lift plan with weights and radius|ತೂಕ ಮತ್ತು ತ್ರಿಜ್ಯದೊಂದಿಗೆ ಲಿಫ್ಟ್ ಯೋಜನೆ ಮಾಡಿ
Book early because few machines are available|ಯಂತ್ರಗಳು ಕಡಿಮೆ ಇರುವುದರಿಂದ ಮುಂಚೆಯೇ ಬುಕ್ ಮಾಡಿ
How is it different from a mobile crane?|ಇದು ಮೊಬೈಲ್ ಕ್ರೇನ್‌ಗಿಂತ ಹೇಗೆ ಭಿನ್ನ?
It carries heavier loads, reaches further and copes better with rough ground.|ಹೆಚ್ಚು ಭಾರ ಎತ್ತುತ್ತದೆ, ಹೆಚ್ಚು ದೂರ ತಲುಪುತ್ತದೆ, ಒರಟು ನೆಲವನ್ನು ಚೆನ್ನಾಗಿ ನಿಭಾಯಿಸುತ್ತದೆ.
How early should I book?|ಎಷ್ಟು ಮುಂಚೆ ಬುಕ್ ಮಾಡಬೇಕು?
As early as you can, especially for multi-day lifts.|ಸಾಧ್ಯವಾದಷ್ಟು ಮುಂಚೆ, ವಿಶೇಷವಾಗಿ ಹಲವು ದಿನಗಳ ಕೆಲಸಕ್ಕೆ.
`;

export const lines = new Map(LINES.trim().split('\n').map((line) => line.trim().split('|')));

// text with a number or a name in it
export const patterns = [
  [/^Up to (.+)$/, (m) => `${m[1]} ವರೆಗೆ`],
  [/^Under (\d+) min$/, (m) => `${m[1]} ನಿಮಿಷದೊಳಗೆ`],
  [/^([\d–-]+) min$/, (m) => `${m[1]} ನಿಮಿಷ`],
];

// the large heading on the home page, word by word
export const headline = ['ಸರಿಯಾದ', 'ಕ್ರೇನ್,', 'ಸರಿಯಾದ', 'ಸಮಯಕ್ಕೆ', 'ಬುಕ್ ಮಾಡಿ.'];
