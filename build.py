#!/usr/bin/env python3
"""ShubhVivah 2.0 – premium wedding invitation studio (static site generator).
    python3 build.py            # builds ./dist
    SV_BASE=https://yourdomain.com python3 build.py
"""
import json, os, shutil, pathlib
from jinja2 import Environment

BASE = os.environ.get("SV_BASE", "https://shubhvivah.example").rstrip("/")
VER = "3"
R = pathlib.Path(__file__).parent
OUT = R / "dist"
SL = {"home": "", "templates": "templates/", "vtemplates": "video-templates/", "card": "card-maker/", "video": "video-maker/", "audio": "audio-extract/", 
      "studio3d": "3d-studio/", "website": "wedding-website/", "projects": "my-projects/", "about": "about/", "contact": "contact/", "blog": "blog/"}
K = list(SL)

L = {
"en": dict(name="ShubhVivah", other="hi", sw="हिन्दी",
 nav=["Home", "Card Templates", "Video Templates", "3D Studio", "Wedding Website", "My Projects"],
 p={
  "home": ("ShubhVivah – Wedding Invitation Card & Video Studio",
           "Design a premium Hindi, English or bilingual wedding invitation in minutes. 54 designer templates, photo cards, PNG/JPEG export and animated videos. Free, no login.",
           "A wedding invitation studio in your browser",
           "54 designer templates, photo invitations, Hindi + English typography, PNG/JPEG cards and animated videos — all made on your phone, with nothing uploaded."),
  "templates": ("Wedding Invitation Templates – 54 Royal, Floral & Modern Designs | ShubhVivah",
                "Browse 54 wedding invitation designs across royal, floral, minimal, luxury, traditional, creative and photo collections. Filter by theme, search by name.",
                "Invitation templates", "Pick a design, then make it yours. Every template has its own layout, ornaments and typography."),
  "vtemplates": ("Wedding Video Invitation Templates – 20 Cinematic Concepts | ShubhVivah",
                 "20 scene-based wedding invitation videos: royal palace, gold particles, floral bloom, peacock, mandala, save-the-date and more. Vertical, landscape or square.",
                 "Video invitation templates", "Each video is a six-scene film — opening, names, family, date, venue, closing — with its own motion, palette and transitions."),
  "card": ("Wedding Card Maker – Hindi & English, Photo Cards | ShubhVivah",
           "Edit names, date, venue and message with a live preview. Change theme, fonts, photo and format, then download as PNG or JPEG.",
           "Card maker", "Everything updates as you type. Drag any line on the card to move it."),
  "video": ("Wedding Invitation Video Maker | ShubhVivah",
            "Turn your invitation into an animated vertical video with your own music, recorded in your browser.",
            "Video maker", "Preview the animation, add your music, then record it."),
  "audio": ("Extract audio from a video – free, in your browser | ShubhVivah",
            "Pull the audio track out of your own video, trim it, fade it and download it as WAV or WebM. Nothing is uploaded.",
            "Video to audio", "Take the sound out of your own wedding video, trim the part you want, then use it as music in the video studio."),
  "studio3d": ("3D Wedding Video Studio – Cartoon 3D | ShubhVivah",
               "Build a 3D cartoon wedding invitation video in your browser: characters, outfits, jewellery, mandap, animation, camera and 1080p export.",
               "3D wedding studio", "Cartoon 3D characters, a mandap, fairy lights and petals — record a 1080p invitation video right here, no install."),
  "website": ("Free Wedding Website Maker – countdown, events & QR | ShubhVivah",
              "Build a one-page wedding invitation website with a live countdown, every event, venue map and a QR code. Download the page as a single HTML file.",
              "Wedding website maker", "Fill the details once — get a ready invitation page with countdown, events, venue map and QR. Download it as one HTML file."),
  "projects": ("My Projects | ShubhVivah", "Your saved invitations, stored on this device only.",
               "My projects", "Saved on this device only. Export a JSON backup to keep them safe."),
  "about": ("About ShubhVivah", "ShubhVivah helps families design elegant Indian wedding invitations without a designer.",
            "About ShubhVivah", "ShubhVivah helps families create elegant Indian wedding invitations without any design skills. Everything runs in your browser, so your photos and details never leave your device."),
  "contact": ("Contact ShubhVivah", "Get in touch with ShubhVivah by email or WhatsApp.", "Contact", "Questions or feedback? Write to us."),
  "blog": ("Wedding Invitation Ideas & Wording | ShubhVivah", "Wording, themes and ideas for your invitation.", "Wedding inspiration", "Wording, themes and ideas for your invitation.")},
 ui=dict(design="Design", template="Template", theme="Theme", themeAuto="Template colours", bg="Background", ink="Text",
   accent="Accent", palReset="Reset to template colours", content="Content", lang="Invitation language", bi="Hindi + English",
   hi="Hindi", en="English", bride="Bride name", groom="Groom name", bride_hi="Bride (Hindi)", groom_hi="Groom (Hindi)",
   date="Date", time="Time", venue="Venue", fam="Families", msg="Message", type="Typography", hindi="Hindi", english="English",
   heading="heading", names="names", body="body", size="Text size", weight="Weight", auto="Auto", align="Alignment",
   center="Center", left="Left", right="Right", ls="Letter spacing", lh="Line height", elements="Elements", addText="Add text",
   undo="Undo", redo="Redo", photo="Photo", upload="Couple photo", zoom="Zoom", remove="Remove photo", format="Format",
   quality="Video quality", show="Show / hide", up="Move up", down="Move down", dup="Duplicate", del_="Delete",
   custom="Text", saved="Saved on this device", exporting="Preparing your file…", rec="Recording… keep this tab open.",
   nomr="This browser cannot record video. Try Chrome, Edge or Safari.", done="Video downloaded.", bad="Could not read this file.",
   imported="Project imported.", photoBig="That photo is too large (max 6 MB).", video="video", card="card",
   none="No saved projects yet.", open="Open", all="All", sort="Sort", featured="Featured", new="New", popular="Popular",
   recent="Recently used", fav="Favourites", search="Search", searchPh="Search templates…", width="Width", height="Height", apply="Apply", noResults="No templates match those filters.",
   use="Use this template", useVideo="Use this video", close="Close", confirmDel="Delete this project?",
   videoTemplate="Video template", aStep1="1. Choose a file", aChoose="Video or audio file",
   aExtract="Extract audio", aNote="Your file never leaves this device. MP3 encoding needs FFmpeg, which is not bundled — WAV and WebM audio are produced here.",
   aStep2="2. Trim, fade, download", aStart="Start", aEnd="End", aVolume="Volume", aLoop="Loop", aYes="Yes", aNo="No",
   aFadeIn="Fade in", aFadeOut="Fade out", aPreview="Preview selection", aWav="Download WAV", aWebm="Download WebM",
   aDur="Duration", aSel="Selection", aReady="Loaded", aWorking="Reading the audio…",
   aFallback="This file cannot be decoded directly — capturing its audio in real time…",
   aFail="Could not read audio from this file.", aDone="Audio extracted.", aDoneCapture="Audio captured in real time.",
   aRendering="Rendering…", aPreviewing="Playing", aSaved="Saved", aNoEncoder="This browser cannot encode WebM audio.",
   aUse="Use this audio in the video studio", aGo="Open video studio →",
   aSavedStudio="Saved for the video studio — open the studio and pick it as the audio track.",
   aTooBig="That selection is too long to keep in the studio (max ~30s). Trim it shorter and try again.",
   photoSlot="Photo placement", psAuto="As the template sets", psTop="Top", psBottom="Bottom", psCircle="Round (top)", psNone="No photo",
   audioTrack="Audio track", audioNone="No extracted audio yet — use the Audio tool to pull audio out of your own video.",
   audioUse="Use extracted audio", audioStop="Remove extracted audio", audioUsing="in use",
   audioHint="Recorded into the video. Upload a music file here or use the audio you extracted.",
   premium="Premium", freePlan="Free", premiumBlurb="This design is part of the premium collection.",
   oneTime="one-time", payNow="Pay now", later="Not now", unlock="Unlock", premiumExport="Premium designs can be exported after upgrading.",
   noApi="Payments are not connected on this build.", noCreds="The payment server has no merchant credentials yet — see CASHFREE_SETUP.md.",
   creating="Creating your order…", payFail="Could not start the payment.",
   checking="Checking your payment with the gateway…", paidTitle="Payment successful", paidBody="Premium is active on this device. Every collection is unlocked.",
   pendingTitle="Payment not confirmed yet", pendingBody="If you completed the payment, it can take a minute. Reopen this page to check again.",
   orderId="Order", toGallery="Browse designs", toPricing="Pricing", alreadyPremium="You are on Premium",
   thanks="Thank you — all collections are unlocked.", txHistory="Your orders", noTx="No orders yet.",
   f1="30+ card designs", f2="Basic editor and PNG export", f3="Video preview with music", f4="Projects saved on this device",
   p1="Every premium card collection", p2="All video and cartoon templates", p3="No watermark, 1080p export", p4="Advanced audio editor", p5="One payment, lifetime access",
   goPremium="Go Premium",
   bgStyle="Background design", bgAuto="As the template sets", bg_plain="Simple rule", bg_double="Classic double", bg_arch="Arch",
   bg_mandala="Mandala", bg_peacock="Peacock", bg_floral="Floral corners", bg_temple="Temple", bg_lattice="Mehndi lattice",
   bg_deco="Art deco", bg_foil="Gold foil", bg_lotus="Lotus", bg_wash="Watercolour", bg_chain="Diamond chain", bg_palace="Palace",
   bg_om="Om", bg_kalash="Kalash", bg_mandap="Mandap", bg_cartoon="Cartoon", bg_bokeh="Bokeh lights", bg_sunburst="Sunburst",
   bg_rangoli="Rangoli", bg_confetti="Confetti", bg_ring="Ring", bg_marigoldbg="Marigold flowers",
   pagesTitle="Invitation pages", multiSet="Multi-page set", multiOn="5 pages (cover, devotional, invite, events, venue)", multiOff="Single page only",
   showPage="Page on screen", pgCover="1 · Cover", pgDeity="2 · Devotional", pgInvite="3 · Invitation", pgEvents="4 · Events", pgVenue="5 · Venue & QR",
   pagesHint="The PDF downloads all four pages together — print them as a folded card or hand them out as a set.",
   qrTitle="QR code on the card", qrLink="Link the QR opens", qrPos="Corner", qrSize="Size",
   qrDl="Download QR", qrOff="Remove QR", qrNeed="Type a link first.",
   qrHint="Scan with any phone camera to open your invitation link — put it on the card or in the video's last scene.",
   qr_br="Bottom right", qr_bl="Bottom left", qr_tr="Top right", qr_tl="Top left",
   s3dHint="Drag the sliders and pick options — the scene updates live. Press Record to save a video of what you see.",
   s3dLook="Look & scene", s3dMode="Style", s3dCartoon="Cartoon 3D", s3dPremium="Premium 3D (soft shading)",
   s3dScene="Background", s3dMandap="Wedding mandap", s3dPalace="Palace", s3dGarden="Garden", s3dNight="Night sky",
   s3dAnim="Animation", s3dNamaste="Namaste", s3dGarland="Garland (jaimala)", s3dDance="Dance", s3dWalk="Walk", s3dIdle="Idle sway", s3dTwirl="Twirl reveal", s3dHearts="Hearts in the air",
   s3dPeople="Couple", s3dBride="Bride name", s3dGroom="Groom name", s3dBrideOutfit="Bride outfit", s3dGroomOutfit="Groom outfit",
   s3dJewel="Jewellery", s3dHair="Bride hairstyle", s3dBun="Bun", s3dOpen="Open hair",
   s3dText="Name text on scene", s3dPetals="Falling petals", s3dFormat="Video format", s3dDur="Length",
   s3dRecord="Record 3D video",
   addScene="Add a scene", addScenePick="Pick a scene to add…",
   shayari="Shayari (fills the message)", shayariTitle="Shayari on screen", shayariText="Couplet shown in the video", shayariNone="Choose a shayari…",
   musicVol="Music volume", audioOk="audio included", audioMissing="no audio track", godArt="Devotional artwork", godNone="None (use motifs only)", cutTol="Background tolerance", cutBg="Remove background", cutHint="Works best on photos with a plain or studio backdrop. Raise the tolerance if edges remain, lower it if the subject gets eaten.",
   cutNoPhoto="Add a photo first.", cutWorking="Cutting out the background…", cutDone="Background removed — the photo now has a transparent background.",
   cutFail="Could not process this photo in the browser.",
   scenes="Scenes & timeline", transition="Transition", total="Total length",
   videoFormat="Video format", combo="Font combination", comboNone="Choose a combination",
   combo_royal="Royal serif", combo_script="Script & flourish", combo_modern="Modern sans",
   combo_luxe="Luxe gold", combo_editorial="Editorial", combo_traditional="Traditional",
   trCross="Cross fade", trDip="Dip to colour", trSlide="Slide", trWipe="Wipe", trNone="None",
   searchVPh="Search video templates…", png="Download PNG", jpg="Download JPEG", pdf="Download PDF", pdfDone="PDF ready", pdfFail="Could not build the PDF.",
   play="Preview", recbtn="Record video", music="Music (optional)", save="Save project", exp="Export JSON", imp="Import JSON"),
 faq=[("Is ShubhVivah free?", "Yes. There is no login, no payment and nothing is uploaded; your cards are made and saved in your browser."),
      ("Can I make a Hindi wedding card?", "Yes. Choose Hindi, English or Hindi + English, and pick a Hindi and an English font separately."),
      ("Can I add our photo?", "Yes. The photo collections have a framed photo area — upload a picture and adjust the zoom and position."),
      ("What format is the video?", "Your browser records MP4 where it can, otherwise WebM. MP4 plays best on WhatsApp and phones.")],
 cta=("Make a card", "Make a video", "Browse templates"),
 feat=[("54 designer templates", "Royal, floral, minimal, luxury, traditional, creative and photo collections — each with its own layout."),
       ("Hindi + English typography", "Six independent font controls, Devanagari shaping and bilingual names on one card."),
       ("Photo invitations", "Upload a couple photo, then crop, zoom and frame it inside the design."),
       ("Private by design", "Saved on your device. Export a JSON backup any time.")],
 blog=["How to word a Hindi wedding invitation", "Haldi, Mehndi and Sangeet invite ideas", "Choosing colours for a royal wedding card",
       "Photo invitations: what to wear and which frame", "Save-the-date or full invitation? A simple guide"]),
"hi": dict(name="ShubhVivah", other="en", sw="English",
 nav=["होम", "कार्ड टेम्पलेट", "वीडियो टेम्पलेट", "3D स्टूडियो", "वेडिंग वेबसाइट", "मेरे प्रोजेक्ट"],
 p={
  "home": ("ShubhVivah – शादी का कार्ड और वीडियो स्टूडियो",
           "मिनटों में हिन्दी, English या दोनों में प्रीमियम शादी का निमंत्रण बनाएं। 54 डिज़ाइनर टेम्पलेट, फोटो कार्ड, PNG/JPEG और एनिमेटेड वीडियो। मुफ़्त, बिना लॉगिन।",
           "आपके ब्राउज़र में शादी का निमंत्रण स्टूडियो",
           "54 डिज़ाइनर टेम्पलेट, फोटो कार्ड, हिन्दी + English टाइपोग्राफ़ी, PNG/JPEG कार्ड और एनिमेटेड वीडियो — सब फ़ोन पर, कुछ भी अपलोड किए बिना।"),
  "templates": ("शादी कार्ड टेम्पलेट – 54 रॉयल, फ्लोरल और मॉडर्न डिज़ाइन | ShubhVivah",
                "रॉयल, फ्लोरल, मिनिमल, लक्ज़री, पारंपरिक, क्रिएटिव और फोटो कलेक्शन में 54 शादी कार्ड डिज़ाइन देखें। थीम से छाँटें, नाम से खोजें।",
                "निमंत्रण टेम्पलेट", "डिज़ाइन चुनें और उसे अपना बनाएं। हर टेम्पलेट का अपना लेआउट, सजावट और टाइपोग्राफ़ी है।"),
  "vtemplates": ("शादी वीडियो निमंत्रण टेम्पलेट – 20 सिनेमैटिक कॉन्सेप्ट | ShubhVivah",
                 "20 सीन-आधारित शादी निमंत्रण वीडियो: रॉयल पैलेस, गोल्ड पार्टिकल, फ्लोरल ब्लूम, मोर, मंडल, सेव-द-डेट और भी। वर्टिकल, लैंडस्केप या स्क्वेयर।",
                 "वीडियो निमंत्रण टेम्पलेट", "हर वीडियो छह सीन की फ़िल्म है — शुरुआत, नाम, परिवार, तिथि, स्थान, समापन — अपनी मोशन, रंग और ट्रांज़िशन के साथ।"),
  "card": ("शादी कार्ड मेकर – हिन्दी और English, फोटो कार्ड | ShubhVivah",
           "नाम, तिथि, स्थान और संदेश बदलें, लाइव प्रीव्यू देखें। थीम, फ़ॉन्ट, फोटो और साइज़ बदलकर PNG या JPEG में डाउनलोड करें।",
           "कार्ड मेकर", "जैसे-जैसे लिखेंगे, कार्ड बदलता जाएगा। कार्ड पर किसी भी लाइन को खींचकर आगे-पीछे कर सकते हैं।"),
  "video": ("शादी निमंत्रण वीडियो मेकर | ShubhVivah",
            "अपने संगीत के साथ निमंत्रण को एनिमेटेड वर्टिकल वीडियो बनाएं, सीधे ब्राउज़र में रिकॉर्ड करें।",
            "वीडियो मेकर", "एनिमेशन देखें, संगीत जोड़ें और वीडियो रिकॉर्ड करें।"),
  "audio": ("वीडियो से ऑडियो निकालें – मुफ़्त, ब्राउज़र में | ShubhVivah",
            "अपने वीडियो की ऑडियो निकालें, काटें, फ़ेड लगाएं और WAV या WebM में डाउनलोड करें। कुछ भी अपलोड नहीं होता।",
            "वीडियो से ऑडियो", "अपने शादी के वीडियो की आवाज़ निकालें, ज़रूरी हिस्सा काटें, और वीडियो स्टूडियो में संगीत की तरह इस्तेमाल करें।"),
  "studio3d": ("3D वेडिंग वीडियो स्टूडियो – कार्टून 3D | ShubhVivah",
               "ब्राउज़र में 3D कार्टून शादी निमंत्रण वीडियो बनाएं: किरदार, कपड़े, गहने, मंडप, एनिमेशन, कैमरा और 1080p एक्सपोर्ट।",
               "3D वेडिंग स्टूडियो", "कार्टून 3D किरदार, मंडप, फ़ेयरी लाइट और फूल — 1080p निमंत्रण वीडियो यहीं रिकॉर्ड करें, कुछ इंस्टॉल किए बिना।"),
  "website": ("मुफ़्त वेडिंग वेबसाइट मेकर – काउंटडाउन, इवेंट और QR | ShubhVivah",
              "एक पेज की शादी निमंत्रण वेबसाइट बनाएं — लाइव काउंटडाउन, सारे इवेंट, नक्शा और QR कोड। पूरा पेज एक HTML फ़ाइल में डाउनलोड करें।",
              "वेडिंग वेबसाइट मेकर", "एक बार जानकारी भरें — काउंटडाउन, इवेंट, नक्शा और QR वाला निमंत्रण पेज तैयार। एक HTML फ़ाइल में डाउनलोड करें।"),
  "projects": ("मेरे प्रोजेक्ट | ShubhVivah", "आपके सेव किए हुए निमंत्रण, सिर्फ़ इसी डिवाइस पर।",
               "मेरे प्रोजेक्ट", "सिर्फ़ इसी डिवाइस पर सेव होते हैं। बैकअप के लिए JSON एक्सपोर्ट करें।"),
  "about": ("ShubhVivah के बारे में", "ShubhVivah परिवारों को बिना डिज़ाइनर सुंदर भारतीय शादी निमंत्रण बनाने में मदद करता है।",
            "ShubhVivah के बारे में", "ShubhVivah परिवारों को बिना डिज़ाइन सीखे सुंदर भारतीय शादी निमंत्रण बनाने में मदद करता है। सब कुछ आपके ब्राउज़र में चलता है, आपकी जानकारी और फ़ोटो डिवाइस से बाहर नहीं जाती।"),
  "contact": ("संपर्क करें | ShubhVivah", "ईमेल या WhatsApp पर ShubhVivah से संपर्क करें।", "संपर्क", "सवाल या सुझाव? हमें लिखें।"),
  "blog": ("शादी के निमंत्रण के आइडिया | ShubhVivah", "निमंत्रण के शब्द, थीम और रस्मों के आइडिया।", "शादी की प्रेरणा", "निमंत्रण के शब्द, थीम और आइडिया।")},
 ui=dict(design="डिज़ाइन", template="टेम्पलेट", theme="थीम", themeAuto="टेम्पलेट के रंग", bg="बैकग्राउंड", ink="टेक्स्ट",
   accent="एक्सेंट", palReset="टेम्पलेट के रंग पर लौटें", content="जानकारी", lang="निमंत्रण की भाषा", bi="हिन्दी + English",
   hi="हिन्दी", en="English", bride="वधू का नाम", groom="वर का नाम", bride_hi="वधू (हिन्दी)", groom_hi="वर (हिन्दी)",
   date="तिथि", time="समय", venue="स्थान", fam="परिवार", msg="संदेश", type="टाइपोग्राफ़ी", hindi="हिन्दी", english="English",
   heading="शीर्षक", names="नाम", body="सामान्य", size="टेक्स्ट साइज़", weight="मोटाई", auto="ऑटो", align="संरेखण",
   center="बीच में", left="बाएँ", right="दाएँ", ls="अक्षर दूरी", lh="लाइन ऊँचाई", elements="एलिमेंट", addText="टेक्स्ट जोड़ें",
   undo="पूर्ववत", redo="फिर से", photo="फोटो", upload="जोड़े की फोटो", zoom="ज़ूम", remove="फोटो हटाएं", format="साइज़",
   quality="वीडियो क्वालिटी", show="दिखाएं / छिपाएं", up="ऊपर करें", down="नीचे करें", dup="कॉपी", del_="हटाएं",
   custom="टेक्स्ट", saved="इस डिवाइस पर सेव हो गया", exporting="फ़ाइल तैयार हो रही है…", rec="रिकॉर्डिंग चल रही है… यह टैब खुला रखें।",
   nomr="यह ब्राउज़र वीडियो रिकॉर्ड नहीं कर सकता। Chrome, Edge या Safari आज़माएं।", done="वीडियो डाउनलोड हो गया।",
   bad="यह फ़ाइल पढ़ी नहीं जा सकी।", imported="प्रोजेक्ट इम्पोर्ट हो गया।", photoBig="फ़ोटो बहुत बड़ी है (अधिकतम 6 MB)।",
   video="वीडियो", card="कार्ड", none="अभी कोई प्रोजेक्ट सेव नहीं है।", open="खोलें", all="सभी", sort="क्रम",
   featured="चुनिंदा", new="नए", popular="लोकप्रिय", recent="हाल में इस्तेमाल", fav="पसंदीदा", search="खोजें", width="चौड़ाई", height="ऊँचाई", apply="लागू करें",
   searchPh="टेम्पलेट खोजें…", noResults="इन फ़िल्टर से कोई टेम्पलेट नहीं मिला।", use="यह टेम्पलेट चुनें", useVideo="यह वीडियो चुनें", close="बंद करें",
   videoTemplate="वीडियो टेम्पलेट", aStep1="1. फ़ाइल चुनें", aChoose="वीडियो या ऑडियो फ़ाइल",
   aExtract="ऑडियो निकालें", aNote="आपकी फ़ाइल डिवाइस से बाहर नहीं जाती। MP3 के लिए FFmpeg चाहिए जो शामिल नहीं है — यहाँ WAV और WebM ऑडियो बनता है।",
   aStep2="2. काटें, फ़ेड लगाएं, डाउनलोड करें", aStart="शुरुआत", aEnd="अंत", aVolume="आवाज़", aLoop="लूप", aYes="हाँ", aNo="नहीं",
   aFadeIn="फ़ेड इन", aFadeOut="फ़ेड आउट", aPreview="चुना हिस्सा सुनें", aWav="WAV डाउनलोड", aWebm="WebM डाउनलोड",
   aDur="लंबाई", aSel="चुना हुआ", aReady="लोड हुआ", aWorking="ऑडियो पढ़ा जा रहा है…",
   aFallback="यह फ़ाइल सीधे डिकोड नहीं हो सकी — असली समय में ऑडियो कैप्चर किया जा रहा है…",
   aFail="इस फ़ाइल से ऑडियो नहीं पढ़ा जा सका।", aDone="ऑडियो निकाल दिया गया।", aDoneCapture="ऑडियो कैप्चर हो गया।",
   aRendering="तैयार हो रहा है…", aPreviewing="चल रहा है", aSaved="सेव हो गया", aNoEncoder="यह ब्राउज़र WebM ऑडियो नहीं बना सकता।",
   aUse="यह ऑडियो वीडियो स्टूडियो में इस्तेमाल करें", aGo="वीडियो स्टूडियो खोलें →",
   aSavedStudio="वीडियो स्टूडियो के लिए सेव हो गया — स्टूडियो खोलें और इसे ऑडियो ट्रैक चुनें।",
   aTooBig="चुना हिस्सा स्टूडियो में रखने के लिए बहुत लंबा है (अधिकतम ~30 सेकंड)। छोटा करके फिर कोशिश करें।",
   photoSlot="फोटो की जगह", psAuto="टेम्पलेट के अनुसार", psTop="ऊपर", psBottom="नीचे", psCircle="गोल (ऊपर)", psNone="फोटो नहीं",
   audioTrack="ऑडियो ट्रैक", audioNone="अभी कोई निकाला हुआ ऑडियो नहीं — ऑडियो टूल से अपने वीडियो की आवाज़ निकालें।",
   audioUse="निकाला हुआ ऑडियो चुनें", audioStop="निकाला हुआ ऑडियो हटाएं", audioUsing="चालू",
   audioHint="वीडियो में रिकॉर्ड हो जाएगा। यहाँ संगीत फ़ाइल चुनें या निकाला हुआ ऑडियो इस्तेमाल करें।",
   premium="प्रीमियम", freePlan="मुफ़्त", premiumBlurb="यह डिज़ाइन प्रीमियम कलेक्शन का हिस्सा है।",
   oneTime="एक बार", payNow="अभी भुगतान करें", later="अभी नहीं", unlock="खोलें", premiumExport="प्रीमियम डिज़ाइन अपग्रेड के बाद डाउनलोड हो सकते हैं।",
   noApi="इस बिल्ड में भुगतान जुड़ा नहीं है।", noCreds="पेमेंट सर्वर पर मर्चेंट क्रेडेंशियल नहीं हैं — CASHFREE_SETUP.md देखें।",
   creating="आपका ऑर्डर बन रहा है…", payFail="भुगतान शुरू नहीं हो सका।",
   checking="गेटवे से भुगतान की पुष्टि हो रही है…", paidTitle="भुगतान सफल", paidBody="इस डिवाइस पर प्रीमियम चालू है। सारे कलेक्शन खुल गए।",
   pendingTitle="भुगतान अभी पुष्टि नहीं हुआ", pendingBody="अगर भुगतान कर दिया है तो एक मिनट लग सकता है। यह पेज फिर खोलें।",
   orderId="ऑर्डर", toGallery="डिज़ाइन देखें", toPricing="प्राइसिंग", alreadyPremium="आप प्रीमियम पर हैं",
   thanks="धन्यवाद — सारे कलेक्शन खुल गए।", txHistory="आपके ऑर्डर", noTx="अभी कोई ऑर्डर नहीं।",
   f1="30+ कार्ड डिज़ाइन", f2="बेसिक एडिटर और PNG एक्सपोर्ट", f3="संगीत के साथ वीडियो प्रीव्यू", f4="प्रोजेक्ट इसी डिवाइस पर सेव",
   p1="सारे प्रीमियम कार्ड कलेक्शन", p2="सारे वीडियो और कार्टून टेम्पलेट", p3="बिना वॉटरमार्क, 1080p एक्सपोर्ट", p4="एडवांस ऑडियो एडिटर", p5="एक बार भुगतान, हमेशा के लिए",
   goPremium="प्रीमियम लें",
   bgStyle="बैकग्राउंड डिज़ाइन", bgAuto="टेम्पलेट के अनुसार", bg_plain="सादा बॉर्डर", bg_double="क्लासिक डबल", bg_arch="आर्च",
   bg_mandala="मंडल", bg_peacock="मोर", bg_floral="फूल कोने", bg_temple="मंदिर", bg_lattice="मेहंदी जाली",
   bg_deco="आर्ट डेको", bg_foil="गोल्ड फॉइल", bg_lotus="कमल", bg_wash="वॉटरकलर", bg_chain="हीरा चेन", bg_palace="महल",
   bg_om="ॐ", bg_kalash="कलश", bg_mandap="मंडप", bg_cartoon="कार्टून", bg_bokeh="बोकेह लाइट", bg_sunburst="सूर्य किरणें",
   bg_rangoli="रंगोली", bg_confetti="कन्फेटी", bg_ring="रिंग", bg_marigoldbg="गेंदा फूल",
   pagesTitle="निमंत्रण के पेज", multiSet="मल्टी-पेज सेट", multiOn="5 पेज (कवर, भक्ति, निमंत्रण, कार्यक्रम, स्थान)", multiOff="सिर्फ़ एक पेज",
   showPage="स्क्रीन पर पेज", pgCover="1 · कवर", pgDeity="2 · भक्ति पेज", pgInvite="3 · निमंत्रण", pgEvents="4 · कार्यक्रम", pgVenue="5 · स्थान और QR",
   pagesHint="PDF में चारों पेज एक साथ डाउनलोड होते हैं — फोल्डिंग कार्ड की तरह प्रिंट करें या सेट के रूप में बांटें।",
   qrTitle="कार्ड पर QR कोड", qrLink="QR किस लिंक को खोले", qrPos="कोना", qrSize="साइज़",
   qrDl="QR डाउनलोड", qrOff="QR हटाएं", qrNeed="पहले लिंक लिखें।",
   qrHint="किसी भी फ़ोन के कैमरे से स्कैन करने पर आपका निमंत्रण लिंक खुलेगा — कार्ड पर या वीडियो के आखिरी सीन में लगाएं।",
   qr_br="नीचे दाएँ", qr_bl="नीचे बाएँ", qr_tr="ऊपर दाएँ", qr_tl="ऊपर बाएँ",
   s3dHint="स्लाइडर और विकल्प बदलें — सीन तुरंत बदलता है। जो दिख रहा है उसका वीडियो सेव करने के लिए Record दबाएं।",
   s3dLook="लुक और सीन", s3dMode="स्टाइल", s3dCartoon="कार्टून 3D", s3dPremium="प्रीमियम 3D (सॉफ्ट शेडिंग)",
   s3dScene="बैकग्राउंड", s3dMandap="शादी का मंडप", s3dPalace="महल", s3dGarden="बगीचा", s3dNight="रात का आसमान",
   s3dAnim="एनिमेशन", s3dNamaste="नमस्ते", s3dGarland="जयमाला", s3dDance="डांस", s3dWalk="चलना", s3dIdle="हल्का झूलना", s3dTwirl="ट्विर्ल रिवील", s3dHearts="दिल हवा में",
   s3dPeople="जोड़ा", s3dBride="वधू का नाम", s3dGroom="वर का नाम", s3dBrideOutfit="वधू की पोशाक", s3dGroomOutfit="वर की पोशाक",
   s3dJewel="गहने", s3dHair="वधू का हेयरस्टाइल", s3dBun="जूड़ा", s3dOpen="खुले बाल",
   s3dText="सीन पर नाम", s3dPetals="गिरते फूल", s3dFormat="वीडियो फ़ॉर्मैट", s3dDur="लंबाई",
   s3dRecord="3D वीडियो रिकॉर्ड करें",
   addScene="सीन जोड़ें", addScenePick="जोड़ने के लिए सीन चुनें…",
   shayari="शायरी (संदेश में भर जाएगी)", shayariTitle="स्क्रीन पर शायरी", shayariText="वीडियो में दिखने वाली शायरी", shayariNone="शायरी चुनें…",
   musicVol="संगीत की आवाज़", audioOk="ऑडियो शामिल", audioMissing="ऑडियो ट्रैक नहीं", godArt="भक्ति चित्र", godNone="कोई नहीं (सिर्फ़ सजावट)", cutTol="बैकग्राउंड सहनशीलता", cutBg="बैकग्राउंड हटाएं", cutHint="सादे या स्टूडियो बैकग्राउंड वाली फोटो पर सबसे अच्छा काम करता है। किनारे बचें तो सहनशीलता बढ़ाएं, विषय कटने लगे तो घटाएं।",
   cutNoPhoto="पहले फोटो जोड़ें।", cutWorking="बैकग्राउंड हटाया जा रहा है…", cutDone="बैकग्राउंड हट गया — अब फोटो पारदर्शी है।",
   cutFail="यह फोटो ब्राउज़र में प्रोसेस नहीं हो सकी।",
   scenes="सीन और टाइमलाइन", transition="ट्रांज़िशन", total="कुल लंबाई",
   videoFormat="वीडियो फ़ॉर्मैट", combo="फ़ॉन्ट कॉम्बिनेशन", comboNone="कॉम्बिनेशन चुनें",
   combo_royal="रॉयल सेरिफ़", combo_script="स्क्रिप्ट", combo_modern="मॉडर्न सैन्स",
   combo_luxe="लक्स गोल्ड", combo_editorial="एडिटोरियल", combo_traditional="पारंपरिक",
   trCross="क्रॉस फ़ेड", trDip="डिप", trSlide="स्लाइड", trWipe="वाइप", trNone="कोई नहीं",
   searchVPh="वीडियो टेम्पलेट खोजें…",
   confirmDel="यह प्रोजेक्ट हटाना है?", png="PNG डाउनलोड", jpg="JPEG डाउनलोड", pdf="PDF डाउनलोड", pdfDone="PDF तैयार है", pdfFail="PDF नहीं बन सका।", play="प्रीव्यू", recbtn="वीडियो रिकॉर्ड करें",
   music="संगीत (वैकल्पिक)", save="प्रोजेक्ट सेव करें", exp="JSON एक्सपोर्ट", imp="JSON इम्पोर्ट"),
 faq=[("क्या ShubhVivah मुफ़्त है?", "हाँ। लॉगिन नहीं, भुगतान नहीं और कुछ भी अपलोड नहीं होता; कार्ड आपके ब्राउज़र में बनते और सेव होते हैं।"),
      ("क्या हिन्दी शादी कार्ड बन सकता है?", "हाँ। हिन्दी, English या हिन्दी + English चुनें, और हिन्दी व English फ़ॉन्ट अलग-अलग चुनें।"),
      ("क्या अपनी फोटो लगा सकते हैं?", "हाँ। फोटो कलेक्शन में फ्रेम वाला फोटो हिस्सा है — फोटो अपलोड करें और ज़ूम व स्थिति बदलें।"),
      ("वीडियो किस फ़ॉर्मैट में मिलता है?", "ब्राउज़र जहाँ सपोर्ट करे वहाँ MP4, वरना WebM। WhatsApp और फ़ोन पर MP4 सबसे अच्छा चलता है।")],
 cta=("कार्ड बनाएं", "वीडियो बनाएं", "टेम्पलेट देखें"),
 feat=[("54 डिज़ाइनर टेम्पलेट", "रॉयल, फ्लोरल, मिनिमल, लक्ज़री, पारंपरिक, क्रिएटिव और फोटो कलेक्शन — हर एक का अपना लेआउट।"),
       ("हिन्दी + English टाइपोग्राफ़ी", "छह अलग फ़ॉन्ट कंट्रोल, सही देवनागरी रेंडरिंग और एक कार्ड पर दोनों भाषाओं के नाम।"),
       ("फोटो निमंत्रण", "जोड़े की फोटो अपलोड करें, फिर क्रॉप, ज़ूम और फ्रेम करें।"),
       ("आपकी जानकारी आपके पास", "डिवाइस पर सेव होती है। JSON बैकअप कभी भी लें।")],
 blog=["हिन्दी शादी निमंत्रण के शब्द कैसे लिखें", "हल्दी, मेहंदी और संगीत के निमंत्रण आइडिया",
       "शाही शादी कार्ड के लिए रंग कैसे चुनें", "फोटो निमंत्रण: क्या पहनें और कौन सा फ्रेम",
       "सेव-द-डेट या पूरा निमंत्रण? आसान गाइड"]),
}

BASE_T = """<!doctype html><html lang="{{lang}}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{{t}}</title><meta name="description" content="{{d}}">{% if noindex %}<meta name="robots" content="noindex">{% endif %}<link rel="canonical" href="{{url}}">{% for l,u in alts %}<link rel="alternate" hreflang="{{l}}" href="{{u}}">{% endfor %}<meta property="og:title" content="{{t}}"><meta property="og:description" content="{{d}}"><meta property="og:type" content="website"><meta property="og:url" content="{{url}}"><meta name="theme-color" content="#5E1624"><link rel="icon" href="{{root}}static/favicon.svg" type="image/svg+xml"><link rel="apple-touch-icon" href="{{root}}static/img/apple-touch-icon.png"><link rel="manifest" href="{{root}}static/manifest.webmanifest"><link rel="icon" type="image/png" sizes="192x192" href="{{root}}static/img/icon-192.png"><meta name="apple-mobile-web-app-title" content="ShubhVivah"><meta property="og:image" content="{{ogimg}}"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta property="og:site_name" content="ShubhVivah"><meta property="og:locale" content="{{oglocale}}"><meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="{{t}}"><meta name="twitter:description" content="{{d}}"><meta name="twitter:image" content="{{ogimg}}"><link rel="stylesheet" href="{{root}}static/fonts.css?v={{ver}}"><link rel="stylesheet" href="{{root}}static/style.css?v={{ver}}">{% if ld %}<script type="application/ld+json">{{ld|safe}}</script>{% endif %}</head><body data-page="{{k}}"><header><a class="logo" href="{{root}}{{lang}}/"><svg class="mark" viewBox="0 0 96 96" width="34" height="34" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#F6DFA6"/><stop offset=".5" stop-color="#C49A3C"/><stop offset="1" stop-color="#8F6B1E"/></linearGradient></defs><path d="M14 84V40a34 34 0 0 1 68 0v44" fill="none" stroke="url(#lg)" stroke-width="3.2"/><path d="M22 84V42a26 26 0 0 1 52 0v42" fill="none" stroke="url(#lg)" stroke-width="1.2" opacity=".75"/><path d="M48 14c3 4 6 6 6 10a6 6 0 0 1-12 0c0-4 3-6 6-10z" fill="url(#lg)"/><text x="48" y="70" text-anchor="middle" font-family="Cormorant Garamond,Georgia,serif" font-size="34" font-weight="600" fill="url(#lg)">SV</text><circle cx="20" cy="84" r="2.6" fill="url(#lg)"/><circle cx="76" cy="84" r="2.6" fill="url(#lg)"/></svg>{{c.name}}</a><nav>{% for key,n in navs %}<a href="{{root}}{{lang}}/{{key}}"{% if key==cur %} aria-current="page"{% endif %}>{{n}}</a>{% endfor %}<a class="sw" href="{{root}}{{c.other}}/{{slug}}">{{c.sw}}</a></nav></header><main>{{body|safe}}</main><footer><div class="author"><img src="{{root}}{{photo}}" alt="{{aname}}" width="72" height="72" loading="lazy"><div><b>{{aname}}</b><span>{{arole}}</span><span>{{aaddr}}</span><span><a href="tel:{{aphone_raw}}">{{aphone}}</a> · <a href="mailto:{{aemail}}">{{aemail}}</a></span></div></div><nav class="fn"><a href="{{root}}{{lang}}/card-maker/">{{c.nav[1]}}</a><a href="{{root}}{{lang}}/video-maker/">{{c.nav[2]}}</a><a href="{{root}}{{lang}}/audio-extract/">{{c.ui["audioTrack"]}}</a><a href="{{root}}{{lang}}/about/">About</a><a href="{{root}}{{lang}}/contact/">Contact</a><a href="{{root}}{{lang}}/blog/">Blog</a></nav><p class="tag">Har Shubh Shuruaat, Ab Digital Andaaz Mein.</p><p>© ShubhVivah · <span class="ver">v{{ver}}</span></p></footer><nav class="tabbar" aria-label="Quick navigation">
<a href="{{root}}{{lang}}/"{% if k=="home" %} class="on"{% endif %}><span>⌂</span>{{c.nav[0]}}</a>
<a href="{{root}}{{lang}}/templates/"{% if k in ("templates","card") %} class="on"{% endif %}><span>▤</span>{{c.nav[1]}}</a>
<a href="{{root}}{{lang}}/video-templates/"{% if k in ("vtemplates","video") %} class="on"{% endif %}><span>▶</span>{{c.nav[2]}}</a>
<a href="{{root}}{{lang}}/3d-studio/"{% if k=="studio3d" %} class="on"{% endif %}><span>◆</span>{{c.nav[3]}}</a>
<a href="{{root}}{{lang}}/wedding-website/"{% if k=="website" %} class="on"{% endif %}><span>❦</span>{{c.nav[4]}}</a>
</nav>
<script>window.SV={"lang":"{{lang}}","root":"{{root}}","api":"{{api}}","U":{{ui|safe}},"L":{{js|safe}}}</script><script src="{{root}}static/designs.js?v={{ver}}"></script><script src="{{root}}static/video.js?v={{ver}}"></script><script src="{{root}}static/audio.js?v={{ver}}"></script><script src="{{root}}static/cutout.js?v={{ver}}"></script><script src="{{root}}static/pdf.js?v={{ver}}"></script><script src="{{root}}static/qr.js?v={{ver}}"></script><script src="{{root}}static/three.min.js?v={{ver}}"></script><script src="{{root}}static/studio3d.js?v={{ver}}"></script><script src="{{root}}static/analytics.js?v={{ver}}" defer></script><script src="{{root}}static/app.js?v={{ver}}"></script></body></html>"""


PROFILE = dict(name="Raj Mehra", role_en="Professional Software Engineer", role_hi="प्रोफेशनल सॉफ्टवेयर इंजीनियर",
               addr_en="Seoni, Madhya Pradesh, India", addr_hi="सिवनी, मध्य प्रदेश, भारत",
               phone="+91 75092 91446", phone_raw="+917509291446",
               email="nagiyaraj.725@gmail.com", photo="static/img/raj.webp")
ORG = {"@type": "Organization", "name": "ShubhVivah", "url": BASE,
       "logo": BASE + "/static/logo.svg", "founder": {"@type": "Person", "name": PROFILE["name"]},
       "contactPoint": {"@type": "ContactPoint", "contactType": "customer support",
                        "email": PROFILE["email"], "telephone": PROFILE["phone_raw"], "areaServed": "IN"}}
PERSON = {"@type": "Person", "name": PROFILE["name"], "jobTitle": PROFILE["role_en"],
          "email": PROFILE["email"], "telephone": PROFILE["phone_raw"], "image": BASE + "/" + PROFILE["photo"],
          "url": BASE, "worksFor": {"@type": "Organization", "name": "ShubhVivah"},
          "address": {"@type": "PostalAddress", "addressLocality": "Seoni",
                      "addressRegion": "Madhya Pradesh", "addressCountry": "IN"}}

env = Environment(autoescape=True)


def head(c, k):
    t, d, h1, lead = c["p"][k]
    return '<section class="hd"><h1>%s</h1><p>%s</p></section>' % (h1, lead)


def body(lang, k):
    c = L[lang]
    u = c["ui"]
    r = "../" * (1 + SL[k].count("/")) + lang + "/"
    h = head(c, k)
    if k == "home":
        a = c["cta"]
        hi = lang == "hi"
        hero_h = "Har Shubh Shuruaat, Ab Digital Andaaz Mein." if not hi else "हर शुभ शुरुआत, अब डिजिटल अंदाज़ में।"
        sub = ("Create beautiful wedding invitations, cinematic videos, 3D characters and unforgettable wedding memories.") if not hi else \
              ("सुंदर शादी के कार्ड, सिनेमैटिक वीडियो, 3D किरदार और यादगार पल — सब एक जगह, मुफ़्त।")
        eyebrow = "Free · No login · Nothing uploaded" if not hi else "मुफ़्त · बिना लॉगिन · कुछ अपलोड नहीं"
        stats = ([("83", "card designs"), ("39", "video templates"), ("9", "devotional artworks"),
                  ("3", "studios: card · video · 3D")] if not hi else
                 [("83", "कार्ड डिज़ाइन"), ("39", "वीडियो टेम्पलेट"), ("9", "भक्ति चित्र"),
                  ("3", "स्टूडियो: कार्ड · वीडियो · 3D")])
        steps = ([("Pick a design", "Browse 83 cards or 39 video templates — royal, floral, ceremony and devotional."),
                  ("Make it yours", "Type the names, date and venue. Add a photo, cartoon couple, devotional art or QR."),
                  ("Download", "PNG, JPEG or PDF for cards; a recorded video for films. Everything stays on your device.")]
                 if not hi else
                 [("डिज़ाइन चुनें", "83 कार्ड या 39 वीडियो टेम्पलेट देखें — रॉयल, फ्लोरल, रस्में और भक्ति।"),
                  ("अपना बनाएं", "नाम, तिथि और स्थान लिखें। फोटो, कार्टून जोड़ा, भक्ति चित्र या QR जोड़ें।"),
                  ("डाउनलोड करें", "कार्ड PNG, JPEG या PDF में; वीडियो रिकॉर्ड करके। सब कुछ आपके डिवाइस पर रहता है।")])
        cats = ([("Royal &amp; palace", "templates/"), ("Floral &amp; pastel", "templates/"),
                 ("Ceremonies", "templates/"), ("Devotional", "templates/"), ("Photo cards", "templates/"),
                 ("Video films", "video-templates/")] if not hi else
                [("रॉयल और महल", "templates/"), ("फूल और पेस्टल", "templates/"),
                 ("सभी रस्में", "templates/"), ("भक्ति", "templates/"), ("फोटो कार्ड", "templates/"),
                 ("वीडियो फ़िल्म", "video-templates/")])
        rituals = (["Engagement", "Ring ceremony", "Haldi", "Mehndi", "Sangeet", "Tilak", "Roka",
                    "Ganesh Sthapana", "Varmala", "Reception", "Vidaai", "Griha Pravesh"] if not hi else
                   ["सगाई", "रिंग सेरेमनी", "हल्दी", "मेहंदी", "संगीत", "तिलक", "रोका", "गणेश स्थापना",
                    "वरमाला", "रिसेप्शन", "विदाई", "गृह प्रवेश"])
        social = (["Instagram story 1080x1920", "Instagram post 1080x1350", "WhatsApp card 1080x1350",
                   "Square post 1080x1080", "A5 print 1240x1748"] if not hi else
                  ["इंस्टाग्राम स्टोरी 1080x1920", "इंस्टाग्राम पोस्ट 1080x1350", "व्हाट्सऐप कार्ड 1080x1350",
                   "स्क्वायर पोस्ट 1080x1080", "A5 प्रिंट 1240x1748"])
        p = []
        p.append('<section class="hero"><p class="eyebrow">' + eyebrow + '</p>')
        p.append('<h1 class="display">' + hero_h + '</h1>')
        p.append('<p class="sub">' + sub + '</p>')
        p.append('<div class="bt c">')
        p.append('<a class="btn" href="' + r + 'card-maker/">' + a[0] + '</a>')
        p.append('<a class="btn alt" href="' + r + 'video-maker/">' + a[1] + '</a>')
        p.append('<a class="btn alt" href="' + r + '3d-studio/">' + ("3D studio" if not hi else "3D स्टूडियो") + '</a>')
        p.append('</div><div class="stats">')
        p.append("".join('<div><b>' + n + '</b><span>' + t + '</span></div>' for n, t in stats))
        p.append('</div></section><div id="teaser" class="grid teaser"></div>')
        p.append('<section class="steps"><h2>' + ("How it works" if not hi else "कैसे बनता है") + '</h2><div class="stepgrid">')
        p.append("".join('<div class="step"><i>' + str(i + 1) + '</i><h3>' + t + '</h3><p>' + d + '</p></div>'
                         for i, (t, d) in enumerate(steps)))
        p.append('</div></section>')
        p.append('<section class="cats"><h2>' + ("Wedding categories" if not hi else "शादी की श्रेणियाँ") + '</h2><div class="chips">')
        p.append("".join('<a class="chip" href="' + r + u + '">' + t + '</a>' for t, u in cats))
        p.append('</div></section>')
        p.append('<section class="cats"><h2>' + ("Wedding rituals" if not hi else "शादी की रस्में") + '</h2><div class="chips">')
        p.append("".join('<a class="chip" href="' + r + 'templates/">' + t + '</a>' for t in rituals))
        p.append('</div></section>')
        p.append('<section class="ft">')
        p.append("".join("<div><h2>" + t + "</h2><p>" + d + "</p></div>" for t, d in c["feat"]))
        p.append('</section>')
        p.append('<section class="cats"><h2>' + ("Social media sizes" if not hi else "सोशल मीडिया साइज़") + '</h2><div class="chips">')
        p.append("".join('<a class="chip" href="' + r + 'card-maker/">' + t + '</a>' for t in social))
        p.append('</div></section>')
        p.append('<section class="faq"><h2>' + ("FAQ" if not hi else "सवाल-जवाब") + '</h2>')
        p.append("".join("<details><summary>" + q + "</summary><p>" + a2 + "</p></details>" for q, a2 in c["faq"]))
        p.append('</section>')
        return "".join(p)
    if k == "templates":
        return h + '<div id="filters" class="filters"></div><div id="grid" class="grid"></div>'
    if k == "website":
        return h + '<div id="wsite"></div>'
    if k == "studio3d":
        return h + ('<div class="ed s3dwrap"><div class="cvw">'
                    '<canvas id="s3d" width="1080" height="1920"></canvas>'
                    '<p class="hint">' + u["s3dHint"] + '</p></div>'
                    '<div id="s3dpanel" class="pn"></div></div>')
    if k == "audio":
        return h + '<div id="apanel" class="pn"></div>'
    if k == "vtemplates":
        return h + '<div id="filters" class="filters"></div><div id="vgrid" class="grid vgrid"></div>'
    if k in ("card", "video"):
        isv = k == "video"
        bt = '<button class="btn" id="png">%s</button><button class="btn" id="jpg">%s</button><button class="btn alt" id="pdf">%s</button>' % (u["png"], u["jpg"], u["pdf"]) if not isv else \
             '<button class="btn" id="play">%s</button><button class="btn" id="rec">%s</button>' % (u["play"], u["recbtn"])
        music = '<label class="fld music">%s<input type="file" id="music" accept="audio/*"></label>' % u["music"] if isv else ""
        return h + ('<div class="ed"><div class="cvw">'
                    '<canvas id="cv" width="1080" height="1350" role="img" aria-label="%s"></canvas>'
                    '<p id="st" role="status"></p>'
                    '<div class="bt">%s<button class="btn alt" id="save">%s</button>'
                    '<button class="btn alt" id="exp">%s</button>'
                    '<label class="btn alt imp">%s<input type="file" id="imp" accept=".json,application/json" hidden></label></div>'
                    '%s</div><div id="panel" class="pn"></div></div>') % (u["play"] if isv else u["png"], bt, u["save"], u["exp"], u["imp"], music)
    if k == "projects":
        return h + '<ul id="plist" class="pl"></ul>'
    if k == "contact":
        pr = PROFILE
        return h + ('<div class="contactcard"><img src="%s%s" alt="%s" width="96" height="96">'
                    '<div><b>%s</b><span>%s</span><span>%s</span></div></div>'
                    '<div class="bt"><a class="btn" href="mailto:%s">%s</a>'
                    '<a class="btn alt" href="tel:%s">%s</a>'
                    '<a class="btn alt" href="https://wa.me/%s">WhatsApp</a></div>'
                    % ("../" * (1 + SL[k].count("/")), pr["photo"], pr["name"], pr["name"],
                       pr["role_hi"] if lang == "hi" else pr["role_en"],
                       pr["addr_hi"] if lang == "hi" else pr["addr_en"],
                       pr["email"], pr["email"], pr["phone_raw"], pr["phone"],
                       pr["phone_raw"].lstrip("+")))
    if k == "blog":
        return h + '<ul class="pl blog">' + "".join("<li><strong>%s</strong></li>" % t for t in c["blog"]) + "</ul>"
    if k == "about":
        pr = PROFILE
        hi = lang == "hi"
        role = pr["role_hi"] if hi else pr["role_en"]
        addr = pr["addr_hi"] if hi else pr["addr_en"]
        bio = ("ShubhVivah ko maine isliye banaya kyunki har parivar apne shubh avsar ka card khud "
               "design kar sake — bina designer, bina login, bina paisa. Poora studio browser me chalta hai: "
               "cards, videos, cartoon, audio aur shayari.") if hi else \
              ("I built ShubhVivah so that every family can design their own wedding card without a "
               "designer, without a login and without paying. The whole studio runs in the browser: cards, "
               "videos, cartoons, audio and shayari.")
        skills = ["Python", "Jinja2", "JavaScript", "Canvas API", "Web Audio", "MediaRecorder",
                  "Pillow", "SEO", "UI/UX"] if not hi else ["Python", "Jinja2", "JavaScript", "Canvas API",
                  "Web Audio", "MediaRecorder", "Pillow", "SEO", "UI/UX"]
        rt = "../" * (1 + SL[k].count("/"))
        out = '<section class="profile">'
        out += '<img src="' + rt + pr["photo"] + '" alt="' + pr["name"] + '" width="168" height="168" loading="lazy">'
        out += '<div class="pinfo"><h2>' + pr["name"] + '</h2><p class="role">' + role + '</p>'
        out += '<p class="addr">' + addr + '</p><p class="bio">' + bio + '</p>'
        out += '<div class="chips-skill">' + "".join('<span class="chip-skill">' + x + '</span>' for x in skills) + '</div>'
        out += '<div class="bt"><a class="btn" href="mailto:' + pr["email"] + '">' + pr["email"] + '</a>'
        out += '<a class="btn alt" href="tel:' + pr["phone_raw"] + '">' + pr["phone"] + '</a>'
        out += '<a class="btn alt" href="https://wa.me/' + pr["phone_raw"].lstrip("+") + '">WhatsApp</a></div>'
        out += '</div></section>'
        out += '<section class="ft">' + "".join("<div><h2>" + t + "</h2><p>" + d + "</p></div>" for t, d in c["feat"]) + '</section>'
        return h + out
    return h


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    shutil.copytree(R / "static", OUT / "static")
    tpl = env.from_string(BASE_T)
    for lang, c in L.items():
        for k in K:
            t, d, h1, lead = c["p"][k]
            slug = SL[k]
            root = "../" * (1 + slug.count("/"))
            url = "%s/%s/%s" % (BASE, lang, slug)
            graph = [ORG, PERSON]
            if k == "home":
                graph = graph + [
                    {"@type": "WebSite", "name": "ShubhVivah", "url": "%s/%s/" % (BASE, lang), "inLanguage": lang},
                    {"@type": "WebApplication", "name": "ShubhVivah", "applicationCategory": "DesignApplication",
                     "operatingSystem": "Any", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "INR"}},
                    {"@type": "FAQPage", "mainEntity": [{"@type": "Question", "name": q,
                                                         "acceptedAnswer": {"@type": "Answer", "text": a}} for q, a in c["faq"]]}]
            ld = json.dumps({"@context": "https://schema.org", "@graph": graph}, ensure_ascii=False)
            html = tpl.render(lang=lang, t=t, d=d, h1=h1, lead=lead, url=url, k=k, noindex=(k == "projects"),
                              ld=ld, c=c, root=root, slug=slug, cur=SL[k], ver=VER,
                              navs=list(zip([SL["home"], SL["templates"], SL["vtemplates"], SL["studio3d"], SL["website"], SL["projects"]], c["nav"])), body=body(lang, k), api=os.environ.get("SV_API", ""),
                              ui=json.dumps(c["ui"], ensure_ascii=False),
                              ogimg="%s/static/img/og.png" % BASE, oglocale="hi_IN" if lang == "hi" else "en_IN",
                              photo=PROFILE["photo"], aname=PROFILE["name"],
                              arole=PROFILE["role_hi"] if lang == "hi" else PROFILE["role_en"],
                              aaddr=PROFILE["addr_hi"] if lang == "hi" else PROFILE["addr_en"],
                              aphone=PROFILE["phone"], aphone_raw=PROFILE["phone_raw"], aemail=PROFILE["email"],
                              js=json.dumps({"saved": c["ui"]["saved"]}, ensure_ascii=False),
                              alts=[("en", "%s/en/%s" % (BASE, slug)), ("hi", "%s/hi/%s" % (BASE, slug)),
                                    ("x-default", "%s/en/%s" % (BASE, slug))])
            p = OUT / lang / slug
            p.mkdir(parents=True, exist_ok=True)
            (p / "index.html").write_text(html, encoding="utf-8")
    urls = [SL[k] for k in K if k not in ("projects", "payment")]
    sm = ['<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
          'xmlns:xhtml="http://www.w3.org/1999/xhtml">']
    for lang in L:
        for s in urls:
            sm.append("<url><loc>%s/%s/%s</loc>" % (BASE, lang, s) +
                      "".join('<xhtml:link rel="alternate" hreflang="%s" href="%s/%s/%s"/>' % (l, BASE, l, s) for l in L) + "</url>")
    (OUT / "sitemap.xml").write_text("".join(sm) + "</urlset>", encoding="utf-8")
    (OUT / "robots.txt").write_text("User-agent: *\nAllow: /\nDisallow: /en/my-projects/\nDisallow: /hi/my-projects/\nSitemap: %s/sitemap.xml\n" % BASE)
    (OUT / "index.html").write_text('<!doctype html><meta charset="utf-8"><title>ShubhVivah</title>'
                                    '<script>location.replace((navigator.language||"").startsWith("hi")?"hi/":"en/")</script>'
                                    '<a href="en/">English</a> · <a href="hi/">हिन्दी</a>')
    print("Built", len(list(OUT.rglob("*.html"))), "pages ->", OUT)


if __name__ == "__main__":
    main()
