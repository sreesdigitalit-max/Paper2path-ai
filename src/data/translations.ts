import { SupportedLanguage } from '../types/document';

export interface LanguageOption {
  code: SupportedLanguage;
  nameEnglish: string;
  nativeName: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nameEnglish: 'English', nativeName: 'English' },
  { code: 'ml', nameEnglish: 'Malayalam', nativeName: 'മലയാളം' },
  { code: 'hi', nameEnglish: 'Hindi', nativeName: 'हिन्दी' },
  { code: 'ta', nameEnglish: 'Tamil', nativeName: 'தமிழ்' },
  { code: 'kn', nameEnglish: 'Kannada', nativeName: 'ಕನ್ನಡ' },
];

export interface UIStrings {
  tagline: string;
  welcomeHeading: string;
  welcomeSubtext: string;
  understandDocBtn: string;
  languageSectionTitle: string;
  languageHelper: string;
  myActionsTitle: string;
  myActionsSubtitle: string;
  viewAllActions: string;
  prototypeNoticeTitle: string;
  prototypeNoticeBody: string;
  navHome: string;
  navUpload: string;
  navUnderstand: string;
  navGuidance: string;
  navActions: string;
  uploadTitle: string;
  uploadSubtitle: string;
  sampleSectionTitle: string;
  sampleSectionSubtitle: string;
  understandingTitle: string;
  simpleExplanationHeading: string;
  importantDetailsHeading: string;
  originalTextLabel: string;
  extractedTextHeading: string;
  extractedTextNoticeTitle: string;
  extractedTextNoticeBody: string;
  ocrUnavailableTitle: string;
  ocrUnavailableBody: string;
  nextToGuidanceBtn: string;
  guidanceTitle: string;
  priorityChecklistHeading: string;
  requiredDocsHeading: string;
  unverifiedHeading: string;
  completedLabel: string;
  pendingLabel: string;
  notVerifiedBadge: string;
  supportedBadge: string;
}

export const UI_TRANSLATIONS: Record<SupportedLanguage, UIStrings> = {
  en: {
    tagline: 'From Documents to Decisions. From Confusion to Action.',
    welcomeHeading: 'Understand your documents. Know your next step.',
    welcomeSubtext:
      'Official letters can feel overwhelming. Upload a text-based PDF for plain-language AI analysis and ordered steps, or explore a fictional sample notice below.',
    understandDocBtn: 'Understand a Document',
    languageSectionTitle: 'Preferred Language',
    languageHelper: 'Select the language you want for explanations and action steps.',
    myActionsTitle: 'My Actions',
    myActionsSubtitle: 'Keep track of steps from your notices.',
    viewAllActions: 'Open My Actions',
    prototypeNoticeTitle: 'PDF Text Extraction & Gemini AI Analysis · Official Verification Not Connected',
    prototypeNoticeBody:
      'Uploaded PDFs have their selectable text extracted in your browser and analyzed using Gemini AI without storing files. OCR for scanned images and official-source verification against government portals are not connected yet.',
    navHome: 'Home',
    navUpload: 'Upload',
    navUnderstand: 'Understand',
    navGuidance: 'Guidance',
    navActions: 'My Actions',
    uploadTitle: 'Choose a Document to Review',
    uploadSubtitle:
      'Upload a text-based PDF for Gemini AI analysis in your preferred language, or try a separate fictional sample letter below.',
    sampleSectionTitle: 'Try a Fictional Sample Letter',
    sampleSectionSubtitle:
      'Separate fictional demonstration notices you can explore without uploading a document.',
    understandingTitle: 'Document Understanding',
    simpleExplanationHeading: 'Plain-Language Explanation',
    importantDetailsHeading: 'Additional Key Highlights',
    originalTextLabel: 'Exact supporting sentence from document',
    extractedTextHeading: 'Extracted Document Text',
    extractedTextNoticeTitle: 'Analyzed From Your Extracted PDF Text Only · Not Officially Verified',
    extractedTextNoticeBody:
      'Everything below is generated solely from the text extracted from your PDF. Details found in the letter are NOT verified through an official government portal.',
    ocrUnavailableTitle: 'No Selectable Text Found — OCR Is Not Yet Available',
    ocrUnavailableBody:
      'This PDF appears to contain scanned pages or images without selectable text. Optical Character Recognition (OCR) for scanned documents is not available in this stage yet.',
    nextToGuidanceBtn: 'See Action Guidance',
    guidanceTitle: 'Action Guidance',
    priorityChecklistHeading: 'What to Do Next (In Order)',
    requiredDocsHeading: 'Supporting Documents Mentioned',
    unverifiedHeading: 'Official-Source Verification Status',
    completedLabel: 'Completed',
    pendingLabel: 'Pending',
    notVerifiedBadge: 'Not Officially Verified',
    supportedBadge: 'Found in Document Text',
  },
  ml: {
    tagline: 'രേഖകളിൽ നിന്ന് തീരുമാനങ്ങളിലേക്ക്. ആശയക്കുഴപ്പത്തിൽ നിന്ന് നടപടികളിലേക്ക്.',
    welcomeHeading: 'നിങ്ങളുടെ രേഖകൾ മനസ്സിലാക്കുക. അടുത്ത ഘട്ടം അറിയുക.',
    welcomeSubtext:
      'സർക്കാർ കത്തുകളും നോട്ടീസുകളും മനസ്സിലാക്കാൻ ബുദ്ധിമുട്ടായി തോന്നാം. ലളിതമായ ഭാഷയിൽ AI വിശദീകരണത്തിനും അടുത്ത നടപടികൾക്കുമായി ഒരു PDF അപ്‌ലോഡ് ചെയ്യുക, അല്ലെങ്കിൽ സാമ്പിൾ കത്ത് കാണുക.',
    understandDocBtn: 'ഒരു രേഖ മനസ്സിലാക്കുക',
    languageSectionTitle: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    languageHelper: 'വിവരണത്തിനും നടപടികൾക്കുമായി നിങ്ങൾക്ക് എളുപ്പമുള്ള ഭാഷ തിരഞ്ഞെടുക്കുക.',
    myActionsTitle: 'എന്റെ നടപടികൾ',
    myActionsSubtitle: 'നിങ്ങളുടെ നോട്ടീസുകളിലെ പ്രധാന കാര്യങ്ങൾ ഇവിടെ സൂക്ഷിക്കാം.',
    viewAllActions: 'എന്റെ നടപടികൾ കാണുക',
    prototypeNoticeTitle: 'PDF ടെക്സ്റ്റ് വേർതിരിക്കലും Gemini AI വിശകലനവും · ഔദ്യോഗിക പരിശോധന ലഭ്യമല്ല',
    prototypeNoticeBody:
      'അപ്‌ലോഡ് ചെയ്ത PDF-കളിലെ ടെക്സ്റ്റ് ബ്രൗസറിൽ വേർതിരിച്ച് Gemini AI വഴി വിശകലനം ചെയ്യുന്നു; ഫയലുകൾ സൂക്ഷിക്കില്ല. സ്കാൻ ചെയ്ത ചിത്രങ്ങൾക്കുള്ള OCR-ഉം ഔദ്യോഗിക പോർട്ടൽ പരിശോധനയും ഇതുവരെ ലഭ്യമല്ല.',
    navHome: 'ഹോം',
    navUpload: 'അപ്‌ലോഡ്',
    navUnderstand: 'വിവരണം',
    navGuidance: 'നിർദ്ദേശം',
    navActions: 'നടപടികൾ',
    uploadTitle: 'പരിശോധിക്കാൻ ഒരു രേഖ തിരഞ്ഞെടുക്കുക',
    uploadSubtitle: 'Gemini AI വിശകലനത്തിനായി ഒരു PDF തിരഞ്ഞെടുക്കുക, അല്ലെങ്കിൽ താഴെയുള്ള സാമ്പിൾ കത്ത് കാണുക.',
    sampleSectionTitle: 'സാമ്പിൾ കത്ത് പരീക്ഷിക്കുക',
    sampleSectionSubtitle: 'രേഖ അപ്‌ലോഡ് ചെയ്യാതെ പരീക്ഷിക്കാവുന്ന സാമ്പിൾ കത്തുകൾ.',
    understandingTitle: 'രേഖയുടെ വിവരണം',
    simpleExplanationHeading: 'സാധാരണ ഭാഷയിലുള്ള വിശദീകരണം',
    importantDetailsHeading: 'പ്രധാന വിവരങ്ങൾ',
    originalTextLabel: 'രേഖയിൽ നിന്നുള്ള യഥാർത്ഥ വാചകം',
    extractedTextHeading: 'Extracted Document Text',
    extractedTextNoticeTitle: 'നിങ്ങളുടെ PDF-ൽ നിന്ന് വേർതിരിച്ച വാചകം മാത്രം അടിസ്ഥാനമാക്കി · ഔദ്യോഗികമായി പരിശോധിച്ചിട്ടില്ല',
    extractedTextNoticeBody:
      'താഴെ കാണുന്ന വിവരങ്ങൾ നിങ്ങളുടെ PDF-ലെ ടെക്സ്റ്റിൽ നിന്ന് മാത്രമാണ് തയ്യാറാക്കിയത്. ഇവ ഔദ്യോഗിക സർക്കാർ പോർട്ടലിൽ പരിശോധിച്ചവയല്ല.',
    ocrUnavailableTitle: 'തിരഞ്ഞെടുക്കാവുന്ന ടെക്സ്റ്റ് കണ്ടെത്തിയില്ല — OCR ഇതുവരെ ലഭ്യമല്ല',
    ocrUnavailableBody:
      'ഈ PDF സ്കാൻ ചെയ്ത ചിത്രമോ ഫോട്ടോയോ ആകാം. സ്കാൻ ചെയ്ത രേഖകൾ വായിക്കാനുള്ള OCR സൗകര്യം ഇതുവരെ ലഭ്യമല്ല.',
    nextToGuidanceBtn: 'അടുത്ത നടപടികൾ കാണുക',
    guidanceTitle: 'ചെയ്യേണ്ട കാര്യങ്ങൾ',
    priorityChecklistHeading: 'അടുത്തതായി ചെയ്യേണ്ടത് (ക്രമത്തിൽ)',
    requiredDocsHeading: 'കത്തിൽ പരാമർശിച്ച രേഖകൾ',
    unverifiedHeading: 'ഔദ്യോഗിക സ്ഥിരീകരണ നില',
    completedLabel: 'പൂർത്തിയായി',
    pendingLabel: 'ബാക്കിയുണ്ട്',
    notVerifiedBadge: 'ഔദ്യോഗികമായി സ്ഥിരീകരിച്ചിട്ടില്ല',
    supportedBadge: 'രേഖയിലുള്ള വിവരം',
  },
  hi: {
    tagline: 'दस्तावेज़ों से निर्णय तक। उलझन से स्पष्ट कदम तक।',
    welcomeHeading: 'अपने दस्तावेज़ समझें। अपना अगला कदम जानें।',
    welcomeSubtext:
      'सरकारी पत्र और नोटिस समझना कठिन हो सकता है। सरल भाषा में AI व्याख्या और चरणबद्ध मार्गदर्शन के लिए PDF अपलोड करें, या नमूना पत्र देखें।',
    understandDocBtn: 'दस्तावेज़ समझें',
    languageSectionTitle: 'पसंदीदा भाषा',
    languageHelper: 'व्याख्या और कार्य सूची के लिए वह भाषा चुनें जिसे पढ़ना सबसे आसान हो।',
    myActionsTitle: 'मेरे कार्य',
    myActionsSubtitle: 'अपने नोटिस से जुड़े ज़रूरी काम यहाँ देखें।',
    viewAllActions: 'मेरे कार्य खोलें',
    prototypeNoticeTitle: 'PDF टेक्स्ट निष्कर्षण व Gemini AI विश्लेषण · आधिकारिक सत्यापन उपलब्ध नहीं',
    prototypeNoticeBody:
      'अपलोड की गई PDF का टेक्स्ट ब्राउज़र में निकाला जाता है और बिना फ़ाइल सहेजे Gemini AI से विश्लेषित किया जाता है। स्कैन की गई छवियों के लिए OCR और आधिकारिक पोर्टल सत्यापन अभी जुड़े नहीं हैं।',
    navHome: 'होम',
    navUpload: 'अपलोड',
    navUnderstand: 'समझें',
    navGuidance: 'मार्गदर्शन',
    navActions: 'मेरे कार्य',
    uploadTitle: 'जाँच के लिए दस्तावेज़ चुनें',
    uploadSubtitle: 'Gemini AI विश्लेषण के लिए PDF चुनें, या नीचे दिए गए काल्पनिक नमूना पत्र आज़माएँ।',
    sampleSectionTitle: 'नमूना पत्र आज़माएँ',
    sampleSectionSubtitle: 'बिना फ़ाइल अपलोड किए देखने के लिए अलग काल्पनिक उदाहरण।',
    understandingTitle: 'दस्तावेज़ की समझ',
    simpleExplanationHeading: 'सरल भाषा में व्याख्या',
    importantDetailsHeading: 'मुख्य बिंदु',
    originalTextLabel: 'दस्तावेज़ से सटीक सहायक वाक्य',
    extractedTextHeading: 'Extracted Document Text',
    extractedTextNoticeTitle: 'केवल आपकी PDF के निकाले गए टेक्स्ट पर आधारित · आधिकारिक रूप से सत्यापित नहीं',
    extractedTextNoticeBody:
      'नीचे दी गई जानकारी केवल आपकी PDF से निकाले गए टेक्स्ट पर आधारित है। इसे किसी आधिकारिक सरकारी पोर्टल से सत्यापित नहीं किया गया है।',
    ocrUnavailableTitle: 'चयन करने योग्य टेक्स्ट नहीं मिला — OCR अभी उपलब्ध नहीं है',
    ocrUnavailableBody:
      'यह PDF स्कैन किए गए पृष्ठ या छवि जैसी लगती है। स्कैन किए गए दस्तावेज़ों के लिए OCR अभी उपलब्ध नहीं है।',
    nextToGuidanceBtn: 'कार्य मार्गदर्शन देखें',
    guidanceTitle: 'आगे क्या करें',
    priorityChecklistHeading: 'अगले कदम (प्राथमिकता क्रम में)',
    requiredDocsHeading: 'दस्तावेज़ में उल्लिखित सहायक कागज़ात',
    unverifiedHeading: 'आधिकारिक सत्यापन स्थिति',
    completedLabel: 'पूर्ण',
    pendingLabel: 'बाक़ी',
    notVerifiedBadge: 'आधिकारिक रूप से सत्यापित नहीं',
    supportedBadge: 'दस्तावेज़ टेक्स्ट में मिला',
  },
  ta: {
    tagline: 'ஆவணங்களிலிருந்து முடிவுகளுக்கு. குழப்பத்திலிருந்து செயலுக்கு.',
    welcomeHeading: 'உங்கள் ஆவணங்களைப் புரிந்துகொள்ளுங்கள். அடுத்த படியை அறியுங்கள்.',
    welcomeSubtext:
      'அரசு கடிதங்கள் மற்றும் அறிவிப்புகளைப் புரிந்துகொள்வது சிரமமாக இருக்கலாம். எளிய மொழியில் AI விளக்கம் மற்றும் அடுத்த படிகளைப் பெற PDF-ஐப் பதிவேற்றவும், அல்லது மாதிரி கடிதத்தைப் பார்க்கவும்.',
    understandDocBtn: 'ஆவணத்தை புரிந்துகொள்',
    languageSectionTitle: 'விருப்பமான மொழி',
    languageHelper: 'விளக்கம் மற்றும் செயல் பட்டியலுக்கான மொழியைத் தேர்ந்தெடுக்கவும்.',
    myActionsTitle: 'என் செயல்கள்',
    myActionsSubtitle: 'உங்கள் அறிவிப்புகளில் உள்ள பணிகளைக் கண்காணிக்கவும்.',
    viewAllActions: 'என் செயல்களைத் திற',
    prototypeNoticeTitle: 'PDF உரை பிரித்தெடுத்தல் & Gemini AI பகுப்பாய்வு · அதிகாரப்பூர்வ சரிபார்ப்பு இல்லை',
    prototypeNoticeBody:
      'பதிவேற்றிய PDF-இல் உள்ள உரை உலாவியில் பிரித்தெடுக்கப்பட்டு, கோப்பைச் சேமிக்காமல் Gemini AI மூலம் பகுப்பாய்வு செய்யப்படுகிறது. OCR மற்றும் அதிகாரப்பூர்வ இணையதள சரிபார்ப்பு இன்னும் இணைக்கப்படவில்லை.',
    navHome: 'முகப்பு',
    navUpload: 'பதிவேற்று',
    navUnderstand: 'விளக்கம்',
    navGuidance: 'வழிகாட்டி',
    navActions: 'செயல்கள்',
    uploadTitle: 'ஆய்வு செய்ய ஆவணத்தைத் தேர்ந்தெடுக்கவும்',
    uploadSubtitle: 'Gemini AI பகுப்பாய்வுக்கு PDF-ஐத் தேர்ந்தெடுக்கவும், அல்லது கீழே உள்ள மாதிரி கடிதத்தைப் பார்க்கவும்.',
    sampleSectionTitle: 'மாதிரி கடிதத்தைப் பார்க்கவும்',
    sampleSectionSubtitle: 'பதிவேற்றம் இன்றி பார்க்கக்கூடிய தனி மாதிரி கடிதங்கள்.',
    understandingTitle: 'ஆவண விளக்கம்',
    simpleExplanationHeading: 'எளிய மொழி விளக்கம்',
    importantDetailsHeading: 'முக்கிய குறிப்புகள்',
    originalTextLabel: 'ஆவணத்திலிருந்து துல்லியமான ஆதார வாக்கியம்',
    extractedTextHeading: 'Extracted Document Text',
    extractedTextNoticeTitle: 'உங்கள் PDF உரையிலிருந்து மட்டும் பகுப்பாய்வு · அதிகாரப்பூர்வமாக சரிபார்க்கப்படவில்லை',
    extractedTextNoticeBody:
      'கீழே உள்ள விவரங்கள் உங்கள் PDF-இலிருந்து பிரித்தெடுக்கப்பட்ட உரையை மட்டுமே அடிப்படையாகக் கொண்டவை. இவை அரசு இணையதளத்துடன் சரிபார்க்கப்படவில்லை.',
    ocrUnavailableTitle: 'தேர்ந்தெடுக்கக்கூடிய உரை இல்லை — OCR இன்னும் கிடைக்கவில்லை',
    ocrUnavailableBody:
      'இந்த PDF ஸ்கேன் செய்யப்பட்ட படமாக இருக்கலாம். ஸ்கேன் செய்யப்பட்ட ஆவணங்களுக்கான OCR வசதி இன்னும் கிடைக்கவில்லை.',
    nextToGuidanceBtn: 'செயல் வழிகாட்டியைப் பார்',
    guidanceTitle: 'செயல் வழிகாட்டுதல்',
    priorityChecklistHeading: 'அடுத்து செய்ய வேண்டியவை (வரிசையில்)',
    requiredDocsHeading: 'குறிப்பிடப்பட்ட துணை ஆவணங்கள்',
    unverifiedHeading: 'அதிகாரப்பூர்வ சரிபார்ப்பு நிலை',
    completedLabel: 'முடிந்தது',
    pendingLabel: 'நிலுவையில்',
    notVerifiedBadge: 'அதிகாரப்பூர்வமாக சரிபார்க்கப்படவில்லை',
    supportedBadge: 'ஆவண உரையில் உள்ளது',
  },
  kn: {
    tagline: 'ದಾಖಲೆಗಳಿಂದ ನಿರ್ಧಾರಗಳಿಗೆ. ಗೊಂದಲದಿಂದ ಕ್ರಮಕ್ಕೆ.',
    welcomeHeading: 'ನಿಮ್ಮ ದಾಖಲೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ. ನಿಮ್ಮ ಮುಂದಿನ ಹೆಜ್ಜೆಯನ್ನು ತಿಳಿಯಿರಿ.',
    welcomeSubtext:
      'ಸರ್ಕಾರಿ ಪತ್ರಗಳು ಮತ್ತು ಸೂಚನೆಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳುವುದು ಕಷ್ಟವಾಗಬಹುದು. ಸರಳ ಭಾಷೆಯಲ್ಲಿ AI ವಿವರಣೆ ಮತ್ತು ಮುಂದಿನ ಕ್ರಮಗಳನ್ನು ಪಡೆಯಲು PDF ಅಪ್‌ಲೋಡ್ ಮಾಡಿ, ಅಥವಾ ಮಾದರಿ ಪತ್ರವನ್ನು ನೋಡಿ.',
    understandDocBtn: 'ದಾಖಲೆಯನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ',
    languageSectionTitle: 'ಆಯ್ಕೆಯ ಭಾಷೆ',
    languageHelper: 'ವಿವರಣೆ ಮತ್ತು ಕ್ರಮಗಳ ಪಟ್ಟಿಗಾಗಿ ನಿಮಗೆ ಸುಲಭವಾದ ಭಾಷೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ.',
    myActionsTitle: 'ನನ್ನ ಕ್ರಮಗಳು',
    myActionsSubtitle: 'ನಿಮ್ಮ ಸೂಚನೆಗಳ ಪ್ರಮುಖ ಕೆಲಸಗಳನ್ನು ಇಲ್ಲಿ ಗಮನಿಸಿ.',
    viewAllActions: 'ನನ್ನ ಕ್ರಮಗಳನ್ನು ತೆರೆಯಿರಿ',
    prototypeNoticeTitle: 'PDF ಪಠ್ಯ ಹೊರತೆಗೆಯುವಿಕೆ ಮತ್ತು Gemini AI ವಿಶ್ಲೇಷಣೆ · ಅಧಿಕೃತ ದೃಢೀಕರಣವಿಲ್ಲ',
    prototypeNoticeBody:
      'ಅಪ್‌ಲೋಡ್ ಮಾಡಿದ PDF ನ ಪಠ್ಯವನ್ನು ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಹೊರತೆಗೆದು ಫೈಲ್ ಸಂಗ್ರಹಿಸದೆ Gemini AI ಮೂಲಕ ವಿಶ್ಲೇಷಿಸಲಾಗುತ್ತದೆ. OCR ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ದೃಢೀಕರಣ ಇನ್ನೂ ಸಂಪರ್ಕಗೊಂಡಿಲ್ಲ.',
    navHome: 'ಮುಖಪುಟ',
    navUpload: 'ಅಪ್‌ಲೋಡ್',
    navUnderstand: 'ವಿವರಣೆ',
    navGuidance: 'ಮಾರ್ಗದರ್ಶನ',
    navActions: 'ಕ್ರಮಗಳು',
    uploadTitle: 'ಪರಿಶೀಲಿಸಲು ದಾಖಲೆಯನ್ನು ಆಯ್ಕೆಮಾಡಿ',
    uploadSubtitle: 'Gemini AI ವಿಶ್ಲೇಷಣೆಗೆ PDF ಆಯ್ಕೆಮಾಡಿ, ಅಥವಾ ಕೆಳಗಿನ ಮಾದರಿ ಪತ್ರವನ್ನು ಪ್ರಯತ್ನಿಸಿ.',
    sampleSectionTitle: 'ಮಾದರಿ ಪತ್ರವನ್ನು ನೋಡಿ',
    sampleSectionSubtitle: 'ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಮಾಡದೆಯೇ ನೋಡಬಹುದಾದ ಪ್ರತ್ಯೇಕ ಮಾದರಿ ಪತ್ರಗಳು.',
    understandingTitle: 'ದಾಖಲೆ ವಿವರಣೆ',
    simpleExplanationHeading: 'ಸರಳ ಭಾಷೆಯ ವಿವರಣೆ',
    importantDetailsHeading: 'ಪ್ರಮುಖ ಅಂಶಗಳು',
    originalTextLabel: 'ಮೂಲ ದಾಖಲೆಯ ನಿಖರ ಬೆಂಬಲ ವಾಕ್ಯ',
    extractedTextHeading: 'Extracted Document Text',
    extractedTextNoticeTitle: 'ನಿಮ್ಮ PDF ಪಠ್ಯದಿಂದ ಮಾತ್ರ ವಿಶ್ಲೇಷಿಸಲಾಗಿದೆ · ಅಧಿಕೃತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ',
    extractedTextNoticeBody:
      'ಕೆಳಗಿನ ವಿವರಗಳನ್ನು ನಿಮ್ಮ PDF ನಿಂದ ಹೊರತೆಗೆದ ಪಠ್ಯದಿಂದ ಮಾತ್ರ ತಯಾರಿಸಲಾಗಿದೆ. ಇವುಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ನಿಂದ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ.',
    ocrUnavailableTitle: 'ಆಯ್ಕೆಮಾಡಬಹುದಾದ ಪಠ್ಯ ಕಂಡುಬಂದಿಲ್ಲ — OCR ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ',
    ocrUnavailableBody:
      'ಈ PDF ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಪುಟಗಳು ಅಥವಾ ಚಿತ್ರಗಳನ್ನು ಹೊಂದಿರಬಹುದು. ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ದಾಖಲೆಗಳಿಗಾಗಿ OCR ಸೌಲಭ್ಯ ಇನ್ನೂ ಲಭ್ಯವಿಲ್ಲ.',
    nextToGuidanceBtn: 'ಮುಂದಿನ ಕ್ರಮಗಳನ್ನು ನೋಡಿ',
    guidanceTitle: 'ಕ್ರಮದ ಮಾರ್ಗದರ್ಶನ',
    priorityChecklistHeading: 'ಮುಂದೆ ಏನು ಮಾಡಬೇಕು (ಕ್ರಮದಲ್ಲಿ)',
    requiredDocsHeading: 'ಉಲ್ಲೇಖಿಸಲಾದ ಸಹಾಯಕ ದಾಖಲೆಗಳು',
    unverifiedHeading: 'ಅಧಿಕೃತ ದೃಢೀಕರಣ ಸ್ಥಿತಿ',
    completedLabel: 'ಪೂರ್ಣಗೊಂಡಿದೆ',
    pendingLabel: 'ಬಾಕಿ ಇದೆ',
    notVerifiedBadge: 'ಅಧಿಕೃತವಾಗಿ ದೃಢೀಕರಿಸಲಾಗಿಲ್ಲ',
    supportedBadge: 'ದಾಖಲೆ ಪಠ್ಯದಲ್ಲಿ ಕಂಡುಬಂದಿದೆ',
  },
};
