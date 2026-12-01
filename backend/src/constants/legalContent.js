'use strict';

// The full Terms & Conditions and Privacy Policy shown on the website (cranezo.com/terms, /privacy) and in the app.
// They are loaded into the legal_pages table by the migration 20261125000001; after that the Super Admin can edit
// them in the admin panel (Legal pages). Have a lawyer read them once before launch.

const OPERATOR = {
  legalName: 'Deepu Devadas',
  tradeName: 'Aadya Construction Equip Logistics',
  constitution: 'Proprietorship',
  gstin: '37AZCPD3387J1Z7',
  address: '1-25/9, GFCL Road, Valasapakala Junction, Kakinada, East Godavari, Andhra Pradesh, 533005, India',
  email: 'support@cranezo.com',
  phone: '+91 97057 99889',
  site: 'https://cranezo.com'
};

const WHO = `Cranezo (the "App", the "Platform", "we", "us" or "our") is owned and operated by ${OPERATOR.legalName}, trading as ${OPERATOR.tradeName}, a ${OPERATOR.constitution.toLowerCase()} registered under GST (GSTIN ${OPERATOR.gstin}), with its principal place of business at ${OPERATOR.address}.`;

const TERMS = {
  page_type: 'terms',
  title: 'Terms & Conditions',
  intro: 'Please read these terms carefully. They are a legal agreement between you and Cranezo and they apply every time you use the app or the website.',
  last_updated: '2026-11-25',
  sections: [
    {
      title: 'About these Terms',
      subtitle: 'Who we are and what you agree to',
      body: `${WHO}\n\nThese Terms & Conditions ("Terms") govern your access to and use of the Cranezo mobile application, the website ${OPERATOR.site} and all related services. By creating an account, verifying your phone number, or using the App in any way, you confirm that you have read, understood and agreed to these Terms and to our Privacy Policy. If you do not agree, please do not use the App.\n\nThese Terms are an electronic record under the Information Technology Act, 2000 and the rules made under it. They do not need a physical or digital signature.`
    },
    {
      title: 'What Cranezo is, and what it is not',
      subtitle: 'We are a marketplace, not a crane company',
      body: 'Cranezo is an online platform that connects Customers who need a crane or heavy-lifting service with Crane Owners who own cranes and Operators who run them. We provide the technology to search, request, accept, pay for, track and settle a job.\n\n• We do not own the cranes listed on the App, and we do not employ the Owners or Operators.\n• The service contract for each job is between the Customer and the Owner (and, where the Owner so arranges, the Operator). Cranezo is an intermediary and a facilitator of payment.\n• The physical lifting work, site safety, the condition of the crane and the conduct of the Operator are the responsibility of the Owner and the Operator who perform the job.\n\nNothing in the App makes Cranezo a crane hire company, a contractor, an employer, or an insurer.'
    },
    {
      title: 'Eligibility and your account',
      subtitle: 'Who may use the App and how accounts work',
      body: '• You must be at least 18 years old and capable of entering into a binding contract under the Indian Contract Act, 1872.\n• You sign in with your mobile number and a one-time password (OTP) sent by SMS. You must use a number that belongs to you.\n• One mobile number can hold one account for each role (Owner, Operator, Customer). You choose your role when you register.\n• You must give true, current and complete information and keep it up to date. Giving false details, or using another person\'s identity or documents, is a breach of these Terms.\n• You are responsible for everything done through your account and your phone. Keep your phone and OTP safe, and tell us immediately at support@cranezo.com if you think someone else has used your account.\n• Owners may add employees and Operators to their business account. The Owner is responsible for what those people do on the App.'
    },
    {
      title: 'Roles and what each person agrees to',
      subtitle: 'Customer, Crane Owner and Operator',
      body: 'Customers\nA Customer requests a crane by choosing the type, capacity, site location, date, time and duration. A Customer must give the correct site address and pin, a safe and accessible site, accurate details of the load and the work, and must be ready for the crane at the booked time. A Customer is responsible for any permits, permissions and site clearances the work needs, and for the safety of people and property at the site, except where the law makes the Owner or Operator responsible.\n\nCrane Owners\nAn Owner lists cranes, sets rates, and accepts or declines requests. An Owner confirms that they own or are lawfully entitled to hire out each listed crane; that the crane has a valid registration, fitness certificate, insurance and every licence the law requires; that it is maintained in safe working condition; and that every Operator they assign holds a valid licence and is trained for the crane. An Owner must honour a booking they accept.\n\nOperators\nAn Operator runs the crane on a job. An Operator confirms that their driving or crane-operation licence and ID documents are genuine and valid, that they will operate the crane safely and lawfully, will not work under the influence of alcohol or drugs, and will follow the site and safety instructions shown in the App.'
    },
    {
      title: 'Verification of Owners, Operators and cranes',
      subtitle: 'What our checks do and do not mean',
      body: 'Owners and Operators upload documents (for example a licence, ID proof, crane registration papers and photos). Our team may review them and mark them verified or rejected. A "verified" mark means we looked at the document uploaded to the App. It is not a guarantee of the person\'s skill, the crane\'s condition, or that a document is genuine in every respect.\n\nWe may refuse, suspend or remove any account, crane or document at our discretion, for example when a document is unclear, expired, or looks false.'
    },
    {
      title: 'Bookings and how a job works',
      subtitle: 'From request to completion',
      body: '1. The Customer sends a request with the crane type, capacity, site, date and time, and the hours or days needed. The App shows an estimated price before the request is sent.\n2. The request goes to suitable Owners near the site at the same time. An Owner may accept or decline. The first Owner who accepts gets the job.\n3. After acceptance the Customer pays an advance online within the time shown in the App, which confirms the booking. If the advance is not paid in time, the request lapses.\n4. The Owner assigns an Operator (or the Owner operates the crane). The Customer can follow the crane on the map.\n5. At the site the Operator marks arrival and starts the job. The Customer shares a one-time code to confirm and complete the job. The balance is then payable as per the App.\n6. A receipt and invoice are generated for the job.\n\nThe time to reach the site shown in the App is an estimate based on distance and an average speed. Traffic, weather, road conditions and breakdowns can change it. A request is not a confirmed booking until an Owner has accepted it and the advance has been paid.'
    },
    {
      title: 'Prices, taxes and fees',
      subtitle: 'What you pay and why',
      body: 'The price of a job is made up of the crane hire for the hours or days booked (at the Owner\'s rate and minimum hours), a distance or mobilisation charge when the site is far, any extra charges the Owner has set, applicable taxes such as GST, and the platform and online payment fees where they apply. The estimate is shown before you send the request, and the final amount follows the actual hours or days worked and any approved extension.\n\nOwners set their own rates. Cranezo may charge a service fee or commission on completed jobs, and may charge Owners a subscription fee for using the App as set out in the App. We may change our fees from time to time; a change does not affect a job already confirmed.\n\nWhere an Owner or Cranezo is required to charge GST, the invoice will show it. Each person is responsible for their own tax obligations on the money they earn.'
    },
    {
      title: 'Payments',
      subtitle: 'Online payments, advance and settlements',
      body: 'Online payments are processed by an RBI-authorised payment partner (Razorpay). You can pay by UPI, card or net banking where offered. We do not store your full card number, CVV, UPI PIN or net-banking password. These stay with the payment partner and your bank.\n\n• The advance paid by the Customer is collected through the App.\n• After a job is completed, the amount due to the Owner (after the platform fee and any other agreed deduction) is settled to the Owner as shown in the App. Where an Owner pays an Operator a commission, salary or daily wage through the App\'s records, the Owner is responsible for paying it.\n• Tips given by a Customer go to the Operator, and the App records how they are passed on.\n• A payment is complete only when the payment partner confirms it. If money is debited and the booking does not show as paid, it is usually returned by your bank within the period set by the payment partner. Write to us with the details if it is not.\n• You must not use stolen cards or another person\'s account, or try to pay or be paid outside the App to avoid fees for a job found through the App.'
    },
    {
      title: 'Cancellations, delays and refunds',
      subtitle: 'What happens when plans change',
      body: '• A Customer can cancel a request before an Owner accepts it at no cost.\n• After the advance is paid, cancellations, no-shows and early terminations are handled as per the cancellation and refund rules shown in the App at the time of booking. Depending on how close to the start time you cancel, the advance may be refunded in full, in part, or not at all.\n• If an Owner or Operator cancels after accepting, or does not arrive, the Customer is entitled to a refund of the advance paid, and we may take action against the Owner or Operator, including penalties, a warning or suspension.\n• If a Customer is not ready or the site is not accessible when the crane arrives, the Owner may charge for the time and travel as shown in the App.\n• Approved refunds are returned to the original payment method. The time it takes depends on the payment partner and your bank, normally 5 to 7 working days.\n\nA job that was started and completed is not refundable, except for a proven fault of the Owner or Operator, which we will review under the Disputes section.'
    },
    {
      title: 'Safety and responsible use',
      subtitle: 'Cranes are dangerous; please take this seriously',
      body: 'Crane work can cause serious injury, death and damage. Everyone using the App agrees to:\n\n• follow all applicable laws, including safety, motor vehicle, labour and construction rules;\n• check the ground, overhead lines, access and load details before the lift, and stop work if it is not safe;\n• use only licensed Operators and properly maintained and certified cranes and lifting gear;\n• report accidents, damage, injuries and near misses through the App and to the authorities as the law requires;\n• accept that an Operator may refuse or stop a lift they believe is unsafe.\n\nOperators who break conduct rules shown in the App (for example by no-shows, misconduct or unsafe operation) may be warned, charged a penalty where the App says so, blocked, or removed.'
    },
    {
      title: 'Location, photos and what you share',
      subtitle: 'Why the App asks for permissions',
      body: 'To work, the App needs certain permissions, which you can allow or refuse in your phone settings:\n\n• Location: to set the job site, find nearby Owners, show the crane\'s route and arrival time, and confirm arrival. Operators\' location is shared with the Customer and Owner during an active job.\n• Camera and photos: to upload profile pictures, crane photos, documents, and job photos.\n• Notifications: to tell you about requests, acceptances, payments and updates.\n\nIf you refuse a permission, some features may not work. Our use of this information is explained in the Privacy Policy.'
    },
    {
      title: 'Your content and conduct',
      subtitle: 'What you may and may not do',
      body: 'You keep ownership of the photos, documents, ratings, reviews and messages you submit, but you give Cranezo a non-exclusive, free right to store, display and use them to run, secure and improve the Platform and to settle disputes.\n\nYou must not:\n• give false, misleading or fake information, documents, ratings or reviews;\n• harass, threaten, abuse or discriminate against anyone, or post unlawful, obscene or defamatory material;\n• use the App to cheat, defraud, or launder money, or to break any law;\n• copy, scrape, reverse-engineer, interfere with or attempt to break the security of the App;\n• create more accounts to avoid a block or a penalty;\n• use the App to hire cranes for any unlawful purpose.'
    },
    {
      title: 'Ratings and reviews',
      subtitle: 'Honest feedback only',
      body: 'After a job, Customers, Owners and Operators may rate each other. Ratings help others decide. They must be honest and based on a real job. We may remove ratings that are fake, abusive or unrelated to the job, and we do not have to publish every rating.'
    },
    {
      title: 'Disputes and complaints',
      subtitle: 'How we help when something goes wrong',
      body: 'If a job goes wrong (damage, delay, non-arrival, price disagreement, misconduct, or a payment problem), raise a complaint from the booking in the App, or write to support@cranezo.com, within 7 days of the job. Please include photos and details.\n\nWe will look at the records on the App (bookings, messages, location, photos, payments) and may ask both sides for more information. We will try to help the parties settle fairly, and we may hold, release or refund money held on the Platform based on what we find. Because the work contract is between the Customer and the Owner, claims for loss, damage or injury caused at the site are between those parties and, where relevant, their insurers. Our decision on Platform money and account action is final within the App, but it does not take away anyone\'s right to go to a court.'
    },
    {
      title: 'Suspension and termination',
      subtitle: 'Ending your use of the App',
      body: 'You may stop using the App at any time, and you may delete your account from the App or through the page at ' + OPERATOR.site + '/delete-account. See the Privacy Policy for what happens to your data.\n\nWe may suspend, restrict or end your access, with or without notice, if you break these Terms, give false information, misuse the Platform, put others at risk, do not pay what you owe, or if we are required to by law. An Owner whose subscription has expired may be limited from accepting jobs until it is renewed, as shown in the App. Money already due for completed jobs will still be settled, after deducting any amount you owe.'
    },
    {
      title: 'Disclaimers',
      subtitle: 'What we do not promise',
      body: 'The App and its information are provided "as is" and "as available". To the fullest extent the law allows, we do not promise that:\n• the App will always be available, error-free or free of interruptions (maps, GPS, SMS and internet can fail);\n• prices, availability, arrival time and distance shown are exact;\n• any Owner, Operator, crane or Customer will meet your expectations or the law;\n• any document verified by us is complete or genuine in every respect.\n\nYou use the App and hire cranes at your own risk and judgment.'
    },
    {
      title: 'Limitation of liability',
      subtitle: 'The limits of our responsibility',
      body: 'Cranezo is an intermediary. To the fullest extent the law allows, we are not liable for any death, injury, property damage, delay, loss of business or profit, or indirect or consequential loss arising from a job, from the acts or omissions of Customers, Owners or Operators, from the condition of a crane or a site, or from the use of or inability to use the App.\n\nWhere we are held liable despite this, our total liability to you for any claim is limited to the fees that Cranezo itself received from you for the job in question, or INR 10,000, whichever is lower. Nothing in these Terms limits liability that cannot be limited by law, including for fraud or wilful misconduct.'
    },
    {
      title: 'Indemnity',
      subtitle: 'If your actions cause us a claim',
      body: 'You agree to compensate and protect Cranezo, its proprietor, and its staff and partners from any claim, loss, penalty or expense (including reasonable legal fees) arising from your breach of these Terms or of any law, your content, your misuse of the App, or your acts or omissions on a job.'
    },
    {
      title: 'Intellectual property',
      subtitle: 'Our name, app and content',
      body: 'The Cranezo name, logo, App design, software and content belong to ' + OPERATOR.legalName + ' (' + OPERATOR.tradeName + ') or its licensors. You are given a personal, limited, non-transferable right to use the App for its intended purpose. You may not copy, sell, modify or misuse our brand, software or content without written permission.'
    },
    {
      title: 'Changes to the App and to these Terms',
      subtitle: 'Updates over time',
      body: 'We may change or stop features, and we may update these Terms from time to time. The date at the top shows when they were last updated. For important changes we will tell you in the App. If you keep using the App after a change, you accept the updated Terms. If you do not agree, you should stop using the App and may delete your account.'
    },
    {
      title: 'Governing law and courts',
      subtitle: 'Indian law applies',
      body: 'These Terms are governed by the laws of India. Subject to any right you have under the Consumer Protection Act, 2019, the courts at Kakinada, Andhra Pradesh will have exclusive jurisdiction over any dispute that arises from these Terms or the App. We encourage you to contact us first, so that we can try to settle the matter informally.'
    },
    {
      title: 'General',
      subtitle: 'Other legal points',
      body: 'If any part of these Terms is found invalid, the rest stays in force. Our not enforcing a right at any time does not mean we give it up. You may not transfer your rights under these Terms to anyone without our written consent. These Terms, together with the Privacy Policy and the rules shown in the App, are the whole agreement between you and Cranezo about the Platform.'
    },
    {
      title: 'Contact and grievance officer',
      subtitle: 'How to reach us',
      body: `${OPERATOR.legalName}, trading as ${OPERATOR.tradeName}\nGSTIN: ${OPERATOR.gstin}\n${OPERATOR.address}\nEmail: ${OPERATOR.email}\nPhone / WhatsApp: ${OPERATOR.phone}\nWebsite: ${OPERATOR.site}\n\nIn line with the Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, the Grievance Officer is ${OPERATOR.legalName}, reachable at ${OPERATOR.email}. We acknowledge a complaint within 24 hours and aim to resolve it within 15 days.`
    }
  ]
};

const PRIVACY = {
  page_type: 'privacy',
  title: 'Privacy Policy',
  intro: 'Your privacy matters to us. This policy explains what personal information Cranezo collects, why, who sees it, how long we keep it, and the choices and rights you have.',
  last_updated: '2026-11-25',
  sections: [
    {
      title: 'Who is responsible for your data',
      subtitle: 'The data fiduciary',
      body: `${WHO}\n\nFor the Digital Personal Data Protection Act, 2023 and the Information Technology Act, 2000, ${OPERATOR.legalName} is the data fiduciary for the personal data described in this Privacy Policy. This policy applies to the Cranezo mobile app, the website ${OPERATOR.site} and all related services. By using them you agree to this policy. If you do not agree, please do not use the App.`
    },
    {
      title: 'Information we collect',
      subtitle: 'What you give us, and what we collect while you use the App',
      body: 'Information you give us\n• Account: your mobile number and country code, your role (Owner, Operator or Customer), your preferred language.\n• Profile: full name, email address, profile photo, company or business name, business address, city, state and pincode, years of experience, and business details such as ownership type, constitution, nature of business, directors, finance head and branch office details (where you choose to add them).\n• Identity and business documents: for Operators, driving or crane-operation licence number, expiry, licence front and back photos, voter ID, Aadhaar, PAN and other ID documents. For Owners and business Customers, GST number, Aadhaar number, PAN number and related documents. Aadhaar is collected only as a document for verification and is never used to authenticate you with UIDAI.\n• Crane details (Owners): crane type, capacity, registration number, model, rates, photos, documents (registration, insurance, fitness) and location.\n• Bookings and jobs: the crane, site address and pin, dates, hours, price, notes, job photos, ratings, tips, issues you report, and messages with our support team.\n• Payments: payment status, amounts, transaction and order references, settlement and invoice records. We do not receive or store your full card number, CVV, UPI PIN or bank password. The payment partner collects these.\n\nInformation collected automatically\n• Location: the job site you choose; your device\'s location when you use maps, search for nearby cranes or owners, and, for Operators and cranes, location during an active job so the Customer can track arrival.\n• Device and usage: device ID, device model and operating system, app version, language, push-notification token, IP address, and the dates and times of use.\n• Records of actions in the App, such as logins, requests, acceptances and errors, to run and secure the service.\n\nWe do not collect your contacts, your SMS inbox, or your call history.'
    },
    {
      title: 'Why we use your information',
      subtitle: 'The purposes of the processing',
      body: 'We use your information to:\n• create and secure your account, and sign you in with a one-time password;\n• verify Owners, Operators, cranes and documents, and prevent fraud and misuse;\n• match Customers with Owners and Operators near the job site, and show distance, route and arrival time;\n• process bookings, collect payments, settle money to Owners, record tips, salaries and commissions, and issue receipts and invoices;\n• send notifications about requests, acceptances, payments, reminders and important updates;\n• give customer support and resolve complaints, disputes and safety issues;\n• keep ratings and conduct records to protect people who use the Platform;\n• improve, test and fix the App, and understand how it is used;\n• meet our legal, tax, accounting and regulatory duties, and enforce our Terms.\n\nWe use your information only for these purposes, and only to the extent we need it.'
    },
    {
      title: 'Legal basis and your consent',
      subtitle: 'Why we are allowed to process your data',
      body: 'We process your data on the basis of your consent (given when you register and when you allow permissions such as location, camera or notifications), to perform the booking and service you asked for, and to meet legal obligations such as tax and accounting law. You can withdraw consent at any time by changing your phone permissions or by deleting your account. Withdrawing consent may stop parts of the App from working, and does not affect processing done before.'
    },
    {
      title: 'Who we share your information with',
      subtitle: 'People and companies that see your data',
      body: 'We do not sell your personal information. We share it only as follows:\n\n• Other users, as needed for a job. A Customer sees the Owner, Operator and crane details (name, photo, crane, rating, location and arrival time) once a request is accepted. An Owner and Operator see the Customer\'s name, contact and site details for the job. Your phone number is shared only when needed to complete the job.\n• Service providers who work for us under contract and may use your data only for that work:\n   - Razorpay, to process online payments.\n   - Twilio, to send and check one-time passwords by SMS.\n   - Google Firebase Cloud Messaging, to deliver push notifications.\n   - Google Maps and Places, for maps, search and distance.\n   - Our cloud hosting and database providers, to store and run the service securely.\n• Authorities, courts and regulators, when the law requires or to protect rights, safety, or to prevent fraud or crime.\n• A buyer or successor, if the business is sold or merged, who must continue to protect your data under this policy.\n\nThese providers have their own privacy policies, and some may process data outside India. We choose providers that protect data to a reasonable standard.'
    },
    {
      title: 'Location data',
      subtitle: 'How we use precise location',
      body: 'We use your device\'s precise location only to set or confirm the job site, find nearby cranes and owners, show routes and estimated arrival, and, for Operators and crane assignments, to share the crane\'s position with the Customer and Owner during a job. You can switch location off in your phone settings at any time. Without it you can still type an address, but tracking and nearby search will not work well. Operators who go online are visible as available to Owners; going offline stops this.'
    },
    {
      title: 'Documents, photos and files',
      subtitle: 'How your uploads are protected',
      body: 'Identity documents, licences, crane papers, profile pictures and job photos are stored on our servers and are not public. A copied file link does not open for a person who is not signed in. Only you, the people who need to see them for a job or for verification, and our authorised staff can view them. When you delete your account, your uploaded documents and photos are deleted.'
    },
    {
      title: 'How long we keep your data',
      subtitle: 'Retention',
      body: '• Account and profile data: for as long as your account is active.\n• After you delete your account: personal details, documents and photos are erased as set out in "Deleting your account" below.\n• Booking, payment, invoice and settlement records: kept for the period the Indian tax and accounting laws require (generally 6 to 8 years), without your personal details where possible.\n• Records needed for an open dispute, safety complaint, fraud investigation or legal claim: kept until it is closed.\n• Support messages: kept while your account is active and anonymised when it is deleted.\n• Technical logs: kept for a short period for security and fixing faults.'
    },
    {
      title: 'Deleting your account and your data',
      subtitle: 'How to delete, and what happens',
      body: `You can delete your account at any time:\n\n1. In the App, using the delete account option, or\n2. On the web, at ${OPERATOR.site}/delete-account, or by writing to ${OPERATOR.email} from your registered number or email. We confirm it is you with a one-time code sent to your registered mobile number.\n\nWhat is deleted: your name, mobile number, email, photo, address, business details, GST, Aadhaar and PAN numbers, licence and ID documents, crane photos and documents (for Owners), device IDs and push token, notification history, and the text of your support messages. Your phone number is released, so you may register again later as a new user.\n\nWhat we keep: booking, payment, invoice and settlement records, which the law requires us to keep, shown without your personal details, and records needed to resolve an open dispute or legal claim.\n\nBefore deleting, finish or cancel any booking in progress and clear pending settlements. We complete the deletion within 30 days of a verified request, and the App completes most of it immediately. Deletion cannot be undone.`
    },
    {
      title: 'Your rights',
      subtitle: 'What you can ask us to do',
      body: 'Under the Digital Personal Data Protection Act, 2023 you have the right to:\n• get a summary of the personal data we hold about you and how it is used;\n• correct or update inaccurate or incomplete data (you can edit most details in My Profile);\n• have your data erased, subject to the legal records we must keep;\n• withdraw consent;\n• nominate another person to exercise your rights if you die or become unable to;\n• have your grievance heard and resolved.\n\nTo use these rights, write to the Grievance Officer at ' + OPERATOR.email + '. We may ask for proof of who you are before acting. If you are not satisfied with our reply, you may complain to the Data Protection Board of India once it is in operation.'
    },
    {
      title: 'Security',
      subtitle: 'How we protect your information',
      body: 'We use reasonable security measures: encrypted (HTTPS) connections, access controls, signed-in only access to uploaded files, OTP-based sign-in, limited staff access, and monitoring. No system is completely secure. Please protect your phone, do not share your OTP with anyone, and tell us at once if you think your account has been misused. If a data breach that affects you occurs, we will inform you and the authorities as the law requires.'
    },
    {
      title: 'Notifications and messages',
      subtitle: 'What we send you',
      body: 'We send service messages: OTP SMS, booking and payment updates, safety and account notices, and push notifications. You can choose which notification groups you receive in the notification settings in the App, except messages that are essential to a booking or your security. We do not send third-party advertising.'
    },
    {
      title: 'Children',
      subtitle: 'The App is for adults',
      body: 'Cranezo is for people aged 18 and over. We do not knowingly collect personal data from children. If you believe a child has used the App, write to us and we will delete the account.'
    },
    {
      title: 'Cookies and similar tools',
      subtitle: 'On the website and in the app',
      body: 'The website and app use only the storage that is needed to keep you signed in, remember your language and display choice, and keep the service secure. We do not use advertising cookies or sell data to advertisers. Google services such as Maps may set their own technical cookies as set out in Google\'s policies.'
    },
    {
      title: 'Third-party links and services',
      subtitle: 'Outside our control',
      body: 'The App and website may link to or open services run by others, such as payment pages, maps or the Play Store. Their handling of your data is under their own privacy policies, and we are not responsible for it. Please read them before you share information.'
    },
    {
      title: 'Changes to this policy',
      subtitle: 'Updates',
      body: 'We may update this Privacy Policy as the App or the law changes. The date at the top shows the latest version. For important changes we will tell you in the App before they take effect. If you keep using the App afterwards, you accept the updated policy.'
    },
    {
      title: 'Contact and grievance officer',
      subtitle: 'Questions, requests and complaints',
      body: `${OPERATOR.legalName}, trading as ${OPERATOR.tradeName}\nGrievance Officer: ${OPERATOR.legalName}\nGSTIN: ${OPERATOR.gstin}\n${OPERATOR.address}\nEmail: ${OPERATOR.email}\nPhone / WhatsApp: ${OPERATOR.phone}\nWebsite: ${OPERATOR.site}\n\nWe acknowledge privacy requests and complaints within 24 hours and aim to resolve them within 15 days.`
    }
  ]
};

module.exports = { TERMS, PRIVACY, OPERATOR };
