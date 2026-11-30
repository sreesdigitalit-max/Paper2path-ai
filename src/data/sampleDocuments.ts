import { CitizenTask, SampleDocument } from '../types/document';

const NOT_SPECIFIED = 'Not specified in the document.';

export const SAMPLE_DOCUMENTS: SampleDocument[] = [
  {
    id: 'sample-pension-life-cert',
    title: 'Annual Life Verification Certificate for Continuation of Senior Citizen Pension',
    documentType: 'Welfare Pension Renewal Letter',
    issuingAuthority: 'Office of the District Social Welfare Officer (Fictional Sample)',
    referenceNumber: 'SWO/PEN/2026/04819',
    issueDate: '10.11.2026',
    summaryPreview:
      'Fictional sample notice requesting Annual Life Verification Certificate on or before 30.12.2026 so monthly entitlement of INR 2,500/- continues from January 2027.',
    isFictionalSample: true,
    plainExplanation: {
      en: 'Fictional Sample Data: This notice asks beneficiaries under Scheme Code SC-04 to submit their Annual Life Verification Certificate on or before 30.12.2026 so their monthly entitlement of INR 2,500/- is not temporarily suspended from January 2027. You can complete this either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan, or by presenting your original Pension Passbook at your designated pension-disbursing bank branch. No departmental processing fee is payable. Contact or helpline details are not specified in the document.',
      ml: 'സാമ്പിൾ വിവരങ്ങൾ (Fictional Sample): Scheme Code SC-04 പ്രകാരമുള്ള പ്രതിമാസ ആനുകൂല്യമായ INR 2,500/- ജനുവരി 2027 മുതൽ താൽക്കാലികമായി നിർത്തിവയ്ക്കാതിരിക്കാൻ 30.12.2026-നോ അതിനുമുമ്പോ Annual Life Verification Certificate സമർപ്പിക്കണമെന്ന് ഈ കത്ത് അറിയിക്കുന്നു. അടുത്തുള്ള Ward Citizens Service Centre (CSC)-ൽ ബയോമെട്രിക് ജീവൻ പ്രമാൺ വഴിയോ, നിങ്ങളുടെ പെൻഷൻ ബാങ്ക് ശാഖയിൽ യഥാർത്ഥ Pension Passbook ഹാജരാക്കിയോ ഇത് പൂർത്തിയാക്കാം. ഫീസ് ഇല്ല. ബന്ധപ്പെടാനുള്ള വിവരങ്ങൾ കത്തിൽ നൽകിയിട്ടില്ല.',
      hi: 'काल्पनिक नमूना जानकारी (Fictional Sample): यह पत्र Scheme Code SC-04 के लाभार्थियों से अनुरोध करता है कि जनवरी 2027 से INR 2,500/- की मासिक राशि के अस्थायी निलंबन से बचने के लिए 30.12.2026 को या उससे पहले Annual Life Verification Certificate जमा करें। यह कार्य नज़दीकी Ward Citizens Service Centre (CSC) में बायोमेट्रिक जीवन प्रमाण द्वारा या अपनी पेंशन बैंक शाखा में मूल Pension Passbook दिखाकर पूरा किया जा सकता है। कोई विभागीय शुल्क देय नहीं है। संपर्क जानकारी दस्तावेज़ में निर्दिष्ट नहीं है।',
      ta: 'மாதிரி தரவு (Fictional Sample): Scheme Code SC-04 கீழ் உள்ள பயனாளிகள் January 2027 முதல் INR 2,500/- மாதாந்திர தொகை தற்காலிகமாக நிறுத்தப்படுவதைத் தவிர்க்க 30.12.2026 அன்றோ அல்லது அதற்கு முன்போ Annual Life Verification Certificate சமர்ப்பிக்க வேண்டும். அருகிலுள்ள Ward Citizens Service Centre (CSC)-இல் பயோமெட்ரிக் ஜீவன் பிரமான் மூலமாகவோ அல்லது உங்கள் ஓய்வூதிய வங்கி கிளையில் அசல் Pension Passbook வழங்கியோ இதை முடிக்கலாம். கட்டணம் இல்லை. தொடர்பு விவரங்கள் ஆவணத்தில் குறிப்பிடப்படவில்லை.',
      kn: 'ಕಾಲ್ಪನಿಕ ಮಾದರಿ ಮಾಹಿತಿ (Fictional Sample): Scheme Code SC-04 ಅಡಿಯಲ್ಲಿನ ಫಲಾನುಭವಿಗಳು January 2027 ರಿಂದ INR 2,500/- ಮಾಸಿಕ ಮೊತ್ತ ತಾತ್ಕಾಲಿಕವಾಗಿ ನಿಲ್ಲದಂತೆ ತಡೆಯಲು 30.12.2026 ರಂದು ಅಥವಾ ಅದಕ್ಕೂ ಮೊದಲು Annual Life Verification Certificate ಸಲ್ಲಿಸಲು ಕೋರಲಾಗಿದೆ. ಹತ್ತಿರದ Ward Citizens Service Centre (CSC) ನಲ್ಲಿ ಬಯೋಮೆಟ್ರಿಕ್ ಜೀವನ್ ಪ್ರಮಾಣ್ ಮೂಲಕ ಅಥವಾ ನಿಮ್ಮ ಪಿಂಚಣಿ ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಮೂಲ Pension Passbook ಹಾಜರುಪಡಿಸಿ ಪೂರ್ಣಗೊಳಿಸಬಹುದು. ಯಾವುದೇ ಶುಲ್ಕವಿಲ್ಲ. ಸಂಪರ್ಕ ವಿವರಗಳನ್ನು ದಾಖಲೆಯಲ್ಲಿ ನಮೂದಿಸಲಾಗಿಲ್ಲ.',
    },
    structuredDetails: [
      {
        id: 'title_purpose',
        label: 'Document Title and Purpose',
        value:
          'Annual Life Verification Certificate for Continuation of Senior Citizen Pension — Requests beneficiaries under Scheme Code SC-04 to furnish their Annual Life Verification Certificate to avoid temporary suspension of monthly disbursement from January 2027.',
        supportingSentence:
          'Subject: Annual Life Verification Certificate for Continuation of Senior Citizen Pension. All beneficiaries under Scheme Code SC-04 are requested to furnish their Annual Life Verification Certificate on or before 30.12.2026 to avoid temporary suspension of monthly disbursement from January 2027.',
        foundInDocument: true,
      },
      {
        id: 'reference_number',
        label: 'Reference Number',
        value: 'File Ref: SWO/PEN/2026/04819 · Beneficiary Pension ID: KLM-88412 · Scheme Code SC-04',
        supportingSentence:
          'File Ref: SWO/PEN/2026/04819 | Beneficiary Pension ID: KLM-88412 | Monthly Entitlement: INR 2,500/- (Scheme Code SC-04)',
        foundInDocument: true,
      },
      {
        id: 'letter_date',
        label: 'Letter Date',
        value: '10.11.2026',
        supportingSentence: 'File Ref: SWO/PEN/2026/04819 | Date: 10.11.2026',
        foundInDocument: true,
      },
      {
        id: 'submission_deadline',
        label: 'Submission Deadline',
        value: '30.12.2026',
        supportingSentence:
          'All beneficiaries under Scheme Code SC-04 are requested to furnish their Annual Life Verification Certificate on or before 30.12.2026 to avoid temporary suspension of monthly disbursement from January 2027.',
        foundInDocument: true,
      },
      {
        id: 'amounts_mentioned',
        label: 'Amounts Mentioned',
        value: 'Monthly Entitlement: INR 2,500/- · Departmental processing fee: No fee payable',
        supportingSentence:
          'Beneficiary Pension ID: KLM-88412 | Monthly Entitlement: INR 2,500/-. No departmental processing fee is payable to any official for annual life certificate endorsement.',
        foundInDocument: true,
      },
      {
        id: 'required_actions',
        label: 'Required Actions',
        value:
          'Furnish the Annual Life Verification Certificate on or before 30.12.2026 either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch.',
        supportingSentence:
          'Verification may be completed either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch.',
        foundInDocument: true,
      },
      {
        id: 'supporting_documents',
        label: 'Supporting Documents Mentioned',
        value:
          'Annual Life Verification Certificate (to be furnished) · Original Pension Passbook (only if verifying at your designated pension-disbursing bank branch)',
        supportingSentence:
          'Verification may be completed either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch.',
        foundInDocument: true,
      },
      {
        id: 'contact_help',
        label: 'Contact or Help Information',
        value: NOT_SPECIFIED,
        supportingSentence: NOT_SPECIFIED,
        foundInDocument: false,
      },
    ],
    keyFindings: [
      {
        id: 'f-pen-1',
        category: 'date',
        label: 'Letter Date & Submission Deadline',
        value: 'Letter Date: 10.11.2026 · Deadline: 30.12.2026',
        plainNote:
          'Exact dates preserved from the sample notice. Disbursement suspension risk starts from January 2027 if not furnished on or before 30.12.2026.',
        originalTextExcerpt:
          '"File Ref: SWO/PEN/2026/04819 | Date: 10.11.2026" ... "All beneficiaries under Scheme Code SC-04 are requested to furnish their Annual Life Verification Certificate on or before 30.12.2026 to avoid temporary suspension of monthly disbursement from January 2027."',
        documentSection: 'Header & Paragraph 1',
        verification: 'supported_by_document',
      },
      {
        id: 'f-pen-2',
        category: 'reference',
        label: 'Reference Number & Pension ID',
        value: 'SWO/PEN/2026/04819 · ID: KLM-88412',
        plainNote:
          'Exact identifiers printed in the letter header.',
        originalTextExcerpt:
          '"File Ref: SWO/PEN/2026/04819 | Date: 10.11.2026 | Beneficiary Pension ID: KLM-88412 | Monthly Entitlement: INR 2,500/-"',
        documentSection: 'Header Block',
        verification: 'supported_by_document',
      },
      {
        id: 'f-pen-3',
        category: 'amount',
        label: 'Monthly Entitlement & Processing Fee',
        value: 'Monthly Entitlement: INR 2,500/- · Processing Fee: None payable',
        plainNote:
          'Exact monthly amount from the header, and the letter confirms no departmental processing fee is payable.',
        originalTextExcerpt:
          '"Monthly Entitlement: INR 2,500/-" ... "No departmental processing fee is payable to any official for annual life certificate endorsement."',
        documentSection: 'Header & Paragraph 3',
        verification: 'supported_by_document',
      },
      {
        id: 'f-pen-4',
        category: 'requirement',
        label: 'Two Permitted Verification Options',
        value: 'Ward CSC (biometric Jeevan Pramaan) OR Bank Branch (original Pension Passbook)',
        plainNote:
          'Original Pension Passbook is only specified for the bank branch option; no other ID documents are named in the text.',
        originalTextExcerpt:
          '"Verification may be completed either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch."',
        documentSection: 'Paragraph 2',
        verification: 'supported_by_document',
      },
    ],
    actionSteps: [
      {
        id: 'act-pen-1',
        order: 1,
        priority: 'urgent',
        title: 'Complete Annual Life Verification Certificate on or before 30.12.2026',
        description:
          'Choose either option stated in the notice: complete biometric Jeevan Pramaan at your nearest Ward Citizens Service Centre (CSC), OR present your original Pension Passbook at your designated pension-disbursing bank branch.',
        deadlineText: '30.12.2026',
        deadlineSupportedByDoc: true,
        verification: 'supported_by_document',
        verificationNote:
          'Deadline (30.12.2026) and both submission options are explicitly stated in the fictional sample text.',
      },
      {
        id: 'act-pen-2',
        order: 2,
        priority: 'important',
        title: 'Confirm no departmental processing fee is charged',
        description:
          'The notice explicitly states that no departmental processing fee is payable to any official for annual life certificate endorsement.',
        deadlineSupportedByDoc: false,
        verification: 'supported_by_document',
        verificationNote:
          'Fee statement is explicitly written in the final paragraph of the sample letter.',
      },
      {
        id: 'act-pen-3',
        order: 3,
        priority: 'helpful',
        title: 'Check contact details and visiting hours locally',
        description:
          'Contact phone numbers, helpline numbers, and office visiting hours are not specified in the document. Confirm with your Ward CSC or bank branch before travelling.',
        deadlineSupportedByDoc: false,
        verification: 'not_verified',
        verificationNote:
          'Contact or help information is not specified in the document.',
      },
    ],
    requiredDocuments: [
      {
        id: 'doc-pen-1',
        name: 'Original Pension Passbook (ID: KLM-88412)',
        note: 'Explicitly stated only if you choose verification at your designated pension-disbursing bank branch. Not stated as mandatory if using biometric Jeevan Pramaan at a Ward CSC.',
        requirementStatus: 'mandatory_if_chosen_option',
        bringCopy: 'Original Pension Passbook (for bank branch option)',
        supportingSentence:
          'Verification may be completed either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch.',
        verification: 'supported_by_document',
      },
      {
        id: 'doc-pen-2',
        name: 'Other Identity Documents (e.g., Aadhaar or Photo ID)',
        note: 'Not specified in the document. Do not assume additional papers are mandatory without confirming with the Ward CSC or bank branch.',
        requirementStatus: 'optional_suggestion',
        bringCopy: 'Not specified in the document.',
        supportingSentence: NOT_SPECIFIED,
        verification: 'not_verified',
      },
    ],
    unverifiedNotes: [
      'Contact or help information (phone number, email, website, or helpline): Not specified in the document.',
      'Office opening hours and whether additional photo ID is needed at a Ward CSC: Not specified in the document.',
    ],
    fullOriginalTranscript:
      'OFFICE OF THE DISTRICT SOCIAL WELFARE OFFICER (SAMPLE)\nFile Ref: SWO/PEN/2026/04819 | Date: 10.11.2026\nBeneficiary Pension ID: KLM-88412 | Monthly Entitlement: INR 2,500/-\n\nSubject: Annual Life Verification Certificate for Continuation of Senior Citizen Pension\n\nAll beneficiaries under Scheme Code SC-04 are requested to furnish their Annual Life Verification Certificate on or before 30.12.2026 to avoid temporary suspension of monthly disbursement from January 2027.\n\nVerification may be completed either at the nearest Ward Citizens Service Centre (CSC) via biometric Jeevan Pramaan or by presenting the original Pension Passbook at your designated pension-disbursing bank branch.\n\nNo departmental processing fee is payable to any official for annual life certificate endorsement.',
  },
  {
    id: 'sample-property-tax',
    title: 'Municipal Property Tax Revision & Early Rebate Notice',
    documentType: 'Municipal Tax Assessment Letter',
    issuingAuthority: 'City Municipal Corporation — Revenue Wing (Fictional Sample)',
    referenceNumber: 'CMC/REV/WARD-12/2026-903',
    issueDate: '04.11.2026',
    summaryPreview:
      'Fictional sample notice assessing FY 2026-27 annual residential property tax at INR 3,400/-, with 5% (INR 170/-) early-bird rebate up to 15.12.2026.',
    isFictionalSample: true,
    plainExplanation: {
      en: 'Fictional Sample Data: This notice states that your Assessed Annual Residential Property Tax for FY 2026-27 is INR 3,400/-. If settled on or before 15.12.2026, a 5% early-bird rebate (INR 170/-) applies. Standard payment without late penalty is accepted up to 31.01.2027, and 1% per month interest applies from 01.02.2027 onwards. Monthly amount and contact information are not specified in the document.',
      ml: 'സാമ്പിൾ വിവരങ്ങൾ (Fictional Sample): FY 2026-27 വർഷത്തെ നിങ്ങളുടെ വാർഷിക വസ്തുനികുതി INR 3,400/- ആണ്. 15.12.2026-നോ അതിനുമുമ്പോ അടച്ചാൽ 5% (INR 170/-) ഇളവ് ലഭിക്കും. പിഴയില്ലാതെ അടയ്ക്കാനുള്ള അവസാന തീയതി 31.01.2027 ആണ്. പ്രതിമാസ തുകയും ബന്ധപ്പെടാനുള്ള വിവരങ്ങളും കത്തിൽ നൽകിയിട്ടില്ല.',
      hi: 'काल्पनिक नमूना जानकारी (Fictional Sample): FY 2026-27 के लिए आपका वार्षिक आवासीय संपत्ति कर INR 3,400/- निर्धारित है। 15.12.2026 तक भुगतान करने पर 5% (INR 170/-) की छूट लागू होगी। बिना विलंब शुल्क भुगतान की अंतिम तिथि 31.01.2027 है। मासिक राशि और संपर्क जानकारी दस्तावेज़ में निर्दिष्ट नहीं है।',
      ta: 'மாதிரி தரவு (Fictional Sample): FY 2026-27 ஆம் ஆண்டிற்கான வருடாந்திர சொத்து வரி INR 3,400/- ஆகும். 15.12.2026-க்குள் செலுத்தினால் 5% (INR 170/-) தள்ளுபடி உண்டு. அபராதம் இன்றி செலுத்த கடைசி தேதி 31.01.2027. மாதாந்திர தொகை மற்றும் தொடர்பு விவரங்கள் ஆவணத்தில் இல்லை.',
      kn: 'ಕಾಲ್ಪನಿಕ ಮಾದರಿ ಮಾಹಿತಿ (Fictional Sample): FY 2026-27 ಸಾಲಿನ ವಾರ್ಷಿಕ ಆಸ್ತಿ ತೆರಿಗೆ INR 3,400/- ಆಗಿದೆ. 15.12.2026 ರೊಳಗೆ ಪಾವತಿಸಿದರೆ 5% (INR 170/-) ರಿಯಾಯಿತಿ ಸಿಗುತ್ತದೆ. ದಂಡವಿಲ್ಲದೆ ಪಾವತಿಸಲು ಕೊನೆಯ ದಿನಾಂಕ 31.01.2027. ಮಾಸಿಕ ಮೊತ್ತ ಮತ್ತು ಸಂಪರ್ಕ ಮಾಹಿತಿ ದಾಖಲೆಯಲ್ಲಿ ನಮೂದಿಸಲಾಗಿಲ್ಲ.',
    },
    structuredDetails: [
      {
        id: 'title_purpose',
        label: 'Document Title and Purpose',
        value:
          'Municipal Property Tax Assessment Notice (FY 2026-27) — Notifies Assessed Annual Residential Property Tax of INR 3,400/-, early-bird rebate date, and standard payment schedule.',
        supportingSentence:
          'Assessed Annual Residential Property Tax for FY 2026-27: INR 3,400/-.',
        foundInDocument: true,
      },
      {
        id: 'reference_number',
        label: 'Reference Number',
        value: 'Notice No: CMC/REV/WARD-12/2026-903',
        supportingSentence:
          'Notice No: CMC/REV/WARD-12/2026-903 | Issue Date: 04.11.2026',
        foundInDocument: true,
      },
      {
        id: 'letter_date',
        label: 'Letter Date',
        value: '04.11.2026',
        supportingSentence:
          'Notice No: CMC/REV/WARD-12/2026-903 | Issue Date: 04.11.2026',
        foundInDocument: true,
      },
      {
        id: 'submission_deadline',
        label: 'Submission Deadline',
        value: '15.12.2026 (early-bird rebate) · 31.01.2027 (without late penalty) · within 21 days (objections)',
        supportingSentence:
          'Early-bird rebate of 5% (INR 170/-) applies if settled on or before 15.12.2026. Standard payment without late penalty is accepted up to 31.01.2027.',
        foundInDocument: true,
      },
      {
        id: 'amounts_mentioned',
        label: 'Amounts Mentioned',
        value: 'Assessed Annual Property Tax: INR 3,400/- · Early-bird 5% rebate: INR 170/- · Late interest: 1% per month',
        supportingSentence:
          'Assessed Annual Residential Property Tax for FY 2026-27: INR 3,400/-. Early-bird rebate of 5% (INR 170/-) applies if settled on or before 15.12.2026.',
        foundInDocument: true,
      },
      {
        id: 'required_actions',
        label: 'Required Actions',
        value:
          'Settle property tax of INR 3,400/- on or before 15.12.2026 for 5% rebate, or up to 31.01.2027 without late penalty; file any written clerical objection at the Ward Revenue Counter within 21 days from issue date.',
        supportingSentence:
          'Standard payment without late penalty is accepted up to 31.01.2027. Any clerical objection regarding plinth area or occupancy status may be filed in writing at the Ward Revenue Counter within 21 days from issue date.',
        foundInDocument: true,
      },
      {
        id: 'supporting_documents',
        label: 'Supporting Documents Mentioned',
        value: 'Written objection (only if disputing plinth area or occupancy status)',
        supportingSentence:
          'Any clerical objection regarding plinth area or occupancy status may be filed in writing at the Ward Revenue Counter within 21 days from issue date.',
        foundInDocument: true,
      },
      {
        id: 'contact_help',
        label: 'Contact or Help Information',
        value: NOT_SPECIFIED,
        supportingSentence: NOT_SPECIFIED,
        foundInDocument: false,
      },
    ],
    keyFindings: [
      {
        id: 'f-tax-1',
        category: 'amount',
        label: 'Assessed Annual Tax & Rebate',
        value: 'INR 3,400/- (5% rebate: INR 170/-)',
        plainNote: 'Exact annual amounts preserved from the notice (no monthly amount is stated).',
        originalTextExcerpt:
          '"Assessed Annual Residential Property Tax for FY 2026-27: INR 3,400/-. Early-bird rebate of 5% (INR 170/-) applies if settled on or before 15.12.2026."',
        documentSection: 'Section 1',
        verification: 'supported_by_document',
      },
      {
        id: 'f-tax-2',
        category: 'date',
        label: 'Payment & Interest Dates',
        value: 'Issue: 04.11.2026 · Rebate: 15.12.2026 · Due: 31.01.2027',
        plainNote: 'Interest at 1% per month applies from 01.02.2027 onwards.',
        originalTextExcerpt:
          '"Standard payment without late penalty is accepted up to 31.01.2027. Interest at 1% per month applies from 01.02.2027 onwards."',
        documentSection: 'Section 2',
        verification: 'supported_by_document',
      },
      {
        id: 'f-tax-3',
        category: 'reference',
        label: 'Notice Number',
        value: 'CMC/REV/WARD-12/2026-903',
        plainNote: 'Ward: 12 (East Zone) · Category: Self-Occupied Residential.',
        originalTextExcerpt:
          '"Notice No: CMC/REV/WARD-12/2026-903 | Issue Date: 04.11.2026"',
        documentSection: 'Header',
        verification: 'supported_by_document',
      },
      {
        id: 'f-tax-4',
        category: 'requirement',
        label: 'Clerical Objection Window',
        value: 'Within 21 days from issue date (04.11.2026)',
        plainNote: 'Optional written objection at Ward Revenue Counter if plinth area or occupancy status is incorrect.',
        originalTextExcerpt:
          '"Any clerical objection regarding plinth area or occupancy status may be filed in writing at the Ward Revenue Counter within 21 days from issue date."',
        documentSection: 'Section 3',
        verification: 'supported_by_document',
      },
    ],
    actionSteps: [
      {
        id: 'act-tax-1',
        order: 1,
        priority: 'important',
        title: 'File written objection at Ward Revenue Counter if details are wrong',
        description:
          'Only needed if plinth area or occupancy status needs correction; must be filed in writing within 21 days from 04.11.2026.',
        deadlineText: 'Within 21 days from 04.11.2026 (if disputing)',
        deadlineSupportedByDoc: true,
        verification: 'supported_by_document',
        verificationNote: '21-day objection rule is stated in Section 3 of the sample notice.',
      },
      {
        id: 'act-tax-2',
        order: 2,
        priority: 'helpful',
        title: 'Settle on or before 15.12.2026 for 5% early-bird rebate (INR 170/-)',
        description: 'Optional early settlement saves INR 170/- on the INR 3,400/- assessment.',
        deadlineText: '15.12.2026',
        deadlineSupportedByDoc: true,
        verification: 'supported_by_document',
        verificationNote: 'Rebate date and amount appear in Section 1.',
      },
      {
        id: 'act-tax-3',
        order: 3,
        priority: 'urgent',
        title: 'Complete standard payment up to 31.01.2027 to avoid 1% monthly interest',
        description: 'Interest at 1% per month applies from 01.02.2027 onwards.',
        deadlineText: '31.01.2027',
        deadlineSupportedByDoc: true,
        verification: 'supported_by_document',
        verificationNote: 'Exact dates appear in Section 2.',
      },
    ],
    requiredDocuments: [
      {
        id: 'doc-tax-1',
        name: 'Written Objection (only if disputing plinth area or occupancy status)',
        note: 'Explicitly mentioned only for filing a clerical objection at the Ward Revenue Counter.',
        requirementStatus: 'mandatory_if_chosen_option',
        bringCopy: 'Written objection within 21 days (if applicable)',
        supportingSentence:
          'Any clerical objection regarding plinth area or occupancy status may be filed in writing at the Ward Revenue Counter within 21 days from issue date.',
        verification: 'supported_by_document',
      },
    ],
    unverifiedNotes: [
      'Contact or help information (phone, email, or online portal URL): Not specified in the document.',
      'Accepted payment methods (cash, cheque, or online): Not specified in the document.',
    ],
    fullOriginalTranscript:
      'CITY MUNICIPAL CORPORATION — REVENUE WING (SAMPLE)\nNotice No: CMC/REV/WARD-12/2026-903 | Issue Date: 04.11.2026\nWard: 12 (East Zone) | Category: Self-Occupied Residential\n\nAssessed Annual Residential Property Tax for FY 2026-27: INR 3,400/-. Early-bird rebate of 5% (INR 170/-) applies if settled on or before 15.12.2026.\n\nStandard payment without late penalty is accepted up to 31.01.2027. Interest at 1% per month applies from 01.02.2027 onwards.\n\nAny clerical objection regarding plinth area or occupancy status may be filed in writing at the Ward Revenue Counter within 21 days from issue date.',
  },
  {
    id: 'sample-electricity-subsidy',
    title: 'Domestic Electricity Subsidy & Meter KYC Verification',
    documentType: 'Utility Subsidy Verification Notice',
    issuingAuthority: 'State Electricity Distribution Board (Fictional Sample)',
    referenceNumber: 'SEDB/CONS/2026/77210',
    issueDate: '14.11.2026',
    summaryPreview:
      'Fictional sample notice requesting Consumer-ID verification by 10.01.2027 to retain Lifeline Domestic Tariff Subsidy (up to 150 units/month).',
    isFictionalSample: true,
    plainExplanation: {
      en: 'Fictional Sample Data: Consumers wishing to retain uninterrupted Lifeline Domestic Tariff Subsidy (up to 150 units/month) must complete Consumer-ID verification by 10.01.2027 by presenting a recent electricity bill and household ID at their local Section Office Consumer Help Desk. Non-completion affects subsidy credit only and will NOT result in disconnection of electricity supply. Monthly bill amount and phone/email contact details are not specified in the document.',
      ml: 'സാമ്പിൾ വിവരങ്ങൾ (Fictional Sample): Lifeline Domestic Tariff Subsidy (മാസം 150 യൂണിറ്റ് വരെ) തുടരുന്നതിന് 10.01.2027-നകം പ്രാദേശിക Section Office Consumer Help Desk-ൽ ഏറ്റവും പുതിയ വൈദ്യുതി ബില്ലും ഗാർഹിക തിരിച്ചറിയൽ രേഖയും ഹാജരാക്കി Consumer-ID പരിശോധന പൂർത്തിയാക്കണം. വൈദ്യുതി കണക്ഷൻ വിച്ഛേദിക്കില്ല. ഫോൺ/ഇമെയിൽ വിവരങ്ങൾ കത്തിൽ നൽകിയിട്ടില്ല.',
      hi: 'काल्पनिक नमूना जानकारी (Fictional Sample): Lifeline Domestic Tariff Subsidy (150 units/month तक) जारी रखने के लिए 10.01.2027 तक स्थानीय Section Office Consumer Help Desk में हालिया बिजली बिल और घरेलू पहचान पत्र प्रस्तुत करके Consumer-ID सत्यापन पूरा करना होगा। बिजली कनेक्शन नहीं काटा जाएगा। फ़ोन या ईमेल संपर्क जानकारी दस्तावेज़ में निर्दिष्ट नहीं है।',
      ta: 'மாதிரி தரவு (Fictional Sample): Lifeline Domestic Tariff Subsidy (மாதம் 150 யூனிட் வரை) தொடர 10.01.2027-க்குள் உள்ளூர் Section Office Consumer Help Desk-இல் சமீபத்திய மின்சார பில் மற்றும் குடும்ப அடையாள அட்டையை வழங்கி Consumer-ID சரிபார்ப்பை முடிக்க வேண்டும். மின் இணைப்பு துண்டிக்கப்படாது. தொலைபேசி/மின்னஞ்சல் விவரங்கள் ஆவணத்தில் இல்லை.',
      kn: 'ಕಾಲ್ಪನಿಕ ಮಾದರಿ ಮಾಹಿತಿ (Fictional Sample): Lifeline Domestic Tariff Subsidy (ತಿಂಗಳಿಗೆ 150 ಯೂನಿಟ್‌ಗಳವರೆಗೆ) ಮುಂದುವರಿಸಲು 10.01.2027 ರೊಳಗೆ ಸ್ಥಳೀಯ Section Office Consumer Help Desk ನಲ್ಲಿ ಇತ್ತೀಚಿನ ವಿದ್ಯುತ್ ಬಿಲ್ ಮತ್ತು ಮನೆಯ ಗುರುತಿನ ಚೀಟಿಯನ್ನು ನೀಡಿ Consumer-ID ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಬೇಕು. ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳಿಸಲಾಗುವುದಿಲ್ಲ. ಫೋನ್/ಇಮೇಲ್ ವಿವರಗಳು ದಾಖಲೆಯಲ್ಲಿಲ್ಲ.',
    },
    structuredDetails: [
      {
        id: 'title_purpose',
        label: 'Document Title and Purpose',
        value:
          'Consumer-ID Verification Notice for Lifeline Domestic Tariff Subsidy (up to 150 units/month) — Advises consumers to verify Consumer-ID by 10.01.2027 to retain subsidy credit without disconnection risk.',
        supportingSentence:
          'Consumers wishing to retain uninterrupted Lifeline Domestic Tariff Subsidy (up to 150 units/month) must complete Consumer-ID verification by 10.01.2027.',
        foundInDocument: true,
      },
      {
        id: 'reference_number',
        label: 'Reference Number',
        value: 'Consumer Ref: SEDB/CONS/2026/77210 · Tariff Category: LT-1A Domestic',
        supportingSentence:
          'Consumer Ref: SEDB/CONS/2026/77210 | Issue Date: 14.11.2026 | Tariff Category: LT-1A Domestic',
        foundInDocument: true,
      },
      {
        id: 'letter_date',
        label: 'Letter Date',
        value: '14.11.2026',
        supportingSentence: 'Consumer Ref: SEDB/CONS/2026/77210 | Issue Date: 14.11.2026',
        foundInDocument: true,
      },
      {
        id: 'submission_deadline',
        label: 'Submission Deadline',
        value: '10.01.2027',
        supportingSentence:
          'Consumers wishing to retain uninterrupted Lifeline Domestic Tariff Subsidy (up to 150 units/month) must complete Consumer-ID verification by 10.01.2027.',
        foundInDocument: true,
      },
      {
        id: 'amounts_mentioned',
        label: 'Amounts Mentioned',
        value: NOT_SPECIFIED,
        supportingSentence: NOT_SPECIFIED,
        foundInDocument: false,
      },
      {
        id: 'required_actions',
        label: 'Required Actions',
        value:
          'Complete Consumer-ID verification by 10.01.2027 by presenting your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        supportingSentence:
          'Please present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        foundInDocument: true,
      },
      {
        id: 'supporting_documents',
        label: 'Supporting Documents Mentioned',
        value: 'Recent electricity bill and household ID',
        supportingSentence:
          'Please present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        foundInDocument: true,
      },
      {
        id: 'contact_help',
        label: 'Contact or Help Information',
        value: 'Local Section Office Consumer Help Desk (no phone or email specified)',
        supportingSentence:
          'Please present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        foundInDocument: true,
      },
    ],
    keyFindings: [
      {
        id: 'f-elec-1',
        category: 'date',
        label: 'Issue Date & Verification Deadline',
        value: 'Issue Date: 14.11.2026 · Deadline: 10.01.2027',
        plainNote: 'Exact dates preserved from the notice.',
        originalTextExcerpt:
          '"Consumer Ref: SEDB/CONS/2026/77210 | Issue Date: 14.11.2026" ... "must complete Consumer-ID verification by 10.01.2027."',
        documentSection: 'Header & Clause 1',
        verification: 'supported_by_document',
      },
      {
        id: 'f-elec-2',
        category: 'reference',
        label: 'Consumer Reference',
        value: 'SEDB/CONS/2026/77210',
        plainNote: 'Tariff Category: LT-1A Domestic.',
        originalTextExcerpt:
          '"Consumer Ref: SEDB/CONS/2026/77210 | Issue Date: 14.11.2026 | Tariff Category: LT-1A Domestic"',
        documentSection: 'Header',
        verification: 'supported_by_document',
      },
      {
        id: 'f-elec-3',
        category: 'requirement',
        label: 'No Disconnection Assurance',
        value: 'Affects subsidy credit only — no disconnection',
        plainNote: 'Power supply will NOT be disconnected even if KYC is not completed.',
        originalTextExcerpt:
          '"Note: Non-completion of KYC affects subsidy credit only and shall NOT result in disconnection of electricity supply."',
        documentSection: 'Clause 3',
        verification: 'supported_by_document',
      },
    ],
    actionSteps: [
      {
        id: 'act-elec-1',
        order: 1,
        priority: 'important',
        title: 'Present recent electricity bill and household ID at Section Office Consumer Help Desk',
        description: 'Required by 10.01.2027 to retain Lifeline Domestic Tariff Subsidy (up to 150 units/month).',
        deadlineText: '10.01.2027',
        deadlineSupportedByDoc: true,
        verification: 'supported_by_document',
        verificationNote: 'Deadline and required items appear in Clauses 1 and 2.',
      },
    ],
    requiredDocuments: [
      {
        id: 'doc-elec-1',
        name: 'Recent electricity bill',
        note: 'Explicitly requested in Clause 2.',
        requirementStatus: 'explicitly_required',
        bringCopy: 'Present recent electricity bill',
        supportingSentence:
          'Please present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        verification: 'supported_by_document',
      },
      {
        id: 'doc-elec-2',
        name: 'Household ID',
        note: 'Explicitly requested in Clause 2 (specific ID card type is not named in the notice).',
        requirementStatus: 'explicitly_required',
        bringCopy: 'Present household ID',
        supportingSentence:
          'Please present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.',
        verification: 'supported_by_document',
      },
    ],
    unverifiedNotes: [
      'Phone number, email, and Section Office timings: Not specified in the document.',
      'Which specific household ID card types are accepted: Not specified in the document.',
    ],
    fullOriginalTranscript:
      'STATE ELECTRICITY DISTRIBUTION BOARD (SAMPLE)\nConsumer Ref: SEDB/CONS/2026/77210 | Issue Date: 14.11.2026\nTariff Category: LT-1A Domestic\n\nConsumers wishing to retain uninterrupted Lifeline Domestic Tariff Subsidy (up to 150 units/month) must complete Consumer-ID verification by 10.01.2027.\n\nPlease present your recent electricity bill and household ID at your local Section Office Consumer Help Desk.\n\nNote: Non-completion of KYC affects subsidy credit only and shall NOT result in disconnection of electricity supply.',
  },
];

export const INITIAL_SAMPLE_TASKS: CitizenTask[] = [
  {
    id: 'task-init-1',
    documentId: 'sample-pension-life-cert',
    documentTitle: 'Annual Life Verification Certificate for Continuation of Senior Citizen Pension (Fictional Sample)',
    title: 'Complete Annual Life Verification Certificate (Ward CSC or Bank Branch)',
    notes: 'Use Reference SWO/PEN/2026/04819 (Pension ID: KLM-88412). Original Pension Passbook required if choosing bank branch.',
    deadlineText: '30.12.2026',
    deadlineSupportedByDoc: true,
    status: 'pending',
    priority: 'urgent',
    verification: 'supported_by_document',
  },
  {
    id: 'task-init-2',
    documentId: 'sample-property-tax',
    documentTitle: 'Municipal Property Tax Revision & Early Rebate Notice (Fictional Sample)',
    title: 'Pay property tax INR 3,400/- (or settle early for 5% rebate INR 170/-)',
    notes: 'Notice No: CMC/REV/WARD-12/2026-903. Standard payment without late penalty up to 31.01.2027.',
    deadlineText: '15.12.2026',
    deadlineSupportedByDoc: true,
    status: 'pending',
    priority: 'helpful',
    verification: 'supported_by_document',
  },
];
