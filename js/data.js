/* ==========================================================================
   Structured Soybean Crop Data (Extracted from PDF Pages 1-8)
   ========================================================================== */

(function (global) {
  "use strict";

  var CHECKLIST_STAGES = [
    {
      id: "stage1",
      title: { mr: "१. पेरणीपूर्व नियोजन व मशागत", en: "1. Pre-Sowing Planning & Tillage" },
      items: [
        {
          id: "s1_1",
          important: false,
          title: { mr: "माती परीक्षण", en: "Soil Testing" },
          desc: {
            mr: "जमिनीचा पोत आणि उपलब्ध अन्नद्रव्यांनुसार खताचे नियोजन केले.",
            en: "Planned fertilizer application based on soil health and available nutrients."
          }
        },
        {
          id: "s1_2",
          important: false,
          title: { mr: "खोल नांगरणी व पाळी", en: "Deep Ploughing & Harrowing" },
          desc: {
            mr: "उन्हाळ्यात खोल नांगरणी करून काडीकचरा वेचून जमीन भुसभुशीत केली.",
            en: "Completed summer deep ploughing, removed stubbles, and pulverized soil."
          }
        },
        {
          id: "s1_3",
          important: false,
          title: { mr: "शेणखत / सेंद्रिय खत", en: "FYM / Organic Compost" },
          desc: {
            mr: "शेवटच्या पाळीपूर्वी चांगले कुजलेले शेणखत (किंवा कंपोस्ट) जमिनीत मिसळले.",
            en: "Mixed well-decomposed farmyard manure or compost before final harrowing."
          }
        },
        {
          id: "s1_4",
          important: true,
          title: { mr: "उगवण क्षमता चाचणी (Germination Test)", en: "Seed Germination Test" },
          desc: {
            mr: "घरचे किंवा बाजारातील बियाणे पेरण्यापूर्वी ७०% पेक्षा जास्त उगवण क्षमता असल्याची खात्री केली.",
            en: "Verified >70% germination rate of home-saved or market seed before sowing."
          }
        }
      ]
    },
    {
      id: "stage2",
      title: { mr: "२. बियाणे निवड व बीजप्रक्रिया", en: "2. Seed Selection & Seed Treatment" },
      items: [
        {
          id: "s2_1",
          important: false,
          title: { mr: "सुधारित वाणाची निवड", en: "Improved Variety Selection" },
          desc: {
            mr: "जमिनीच्या प्रकारानुसार योग्य वाण (उदा. JS 335, JS 9305, KDS 726 / फुले संगम, MAUS 158, फुले दुर्वा इत्यादी) निवडले.",
            en: "Selected suitable variety for soil type (e.g. JS 335, JS 9305, KDS 726 / Phule Sangam, MAUS 158, Phule Durva)."
          }
        },
        {
          id: "s2_2",
          important: true,
          title: { mr: "बुरशीनाशक बीजप्रक्रिया", en: "Fungicide Seed Treatment" },
          desc: {
            mr: "ट्रायकोडर्मा किंवा रासायनिक बुरशीनाशक (उदा. थायरम + कार्बेन्डाझिम / कार्बॉक्सिन) लावून बुरशीजन्य रोगांपासून संरक्षण केले.",
            en: "Treated seeds with Trichoderma or chemical fungicide (Thiram + Carbendazim / Carboxin) against fungal diseases."
          }
        },
        {
          id: "s2_3",
          important: true,
          title: { mr: "जिवाणू संवर्धन (Rhizobium + PSB)", en: "Bio-fertilizer Treatment (Rhizobium + PSB)" },
          desc: {
            mr: "नत्र स्थिरीकरण आणि स्फुरद विरघळवण्यासाठी रायझोबियम व पीएसबीची जैविक बीजप्रक्रिया केली.",
            en: "Applied Rhizobium and PSB bio-inoculants for nitrogen fixation and phosphorus solubilization."
          }
        },
        {
          id: "s2_4",
          important: false,
          title: { mr: "कीटकनाशक बीजप्रक्रिया", en: "Insecticide Seed Treatment" },
          desc: {
            mr: "खोडमाशी व चकती किडीच्या (Girdle beetle) सुरुवातीच्या नियंत्रणासाठी थायामेथोक्सामची बीजप्रक्रिया केली.",
            en: "Treated seeds with Thiamethoxam for early protection against stem fly and girdle beetle."
          }
        }
      ]
    },
    {
      id: "stage3",
      title: { mr: "३. पेरणी तंत्रज्ञान", en: "3. Sowing Technology" },
      items: [
        {
          id: "s3_1",
          important: true,
          title: { mr: "पेरणीची वेळ", en: "Optimal Sowing Time" },
          desc: {
            mr: "जमिनीत पुरेसा ओलावा (किमान ७५ ते १०० मिमी चांगला पाऊस) झाल्यावरच पेरणी केली.",
            en: "Sowed only after adequate soil moisture (at least 75–100 mm rainfall)."
          }
        },
        {
          id: "s3_2",
          important: true,
          title: { mr: "बीबीएफ (BBF) किंवा रुंद वरंबा-सरी पद्धत", en: "Broad Bed Furrow (BBF) / Ridge-Furrow Method" },
          desc: {
            mr: "पाण्याचा निचरा आणि पावसाचा खंड पडल्यास ओलावा टिकवण्यासाठी ब्रॉड बेड फरो (BBF) किंवा पट्टा पद्धतीने पेरणी केली.",
            en: "Used BBF or strip method for drainage during heavy rain and moisture retention during dry spells."
          }
        },
        {
          id: "s3_3",
          important: true,
          title: { mr: "पेरणीची खोली", en: "Sowing Depth" },
          desc: {
            mr: "बियाणे ३ ते ४ सेमी पेक्षा जास्त खोल जाणार नाही याची काळजी घेतली (खोल पेरणीने उगवण खुंटते).",
            en: "Maintained 3–4 cm sowing depth (deeper sowing stunts germination)."
          }
        },
        {
          id: "s3_4",
          important: false,
          title: { mr: "बियाण्याचे प्रमाण व अंतर", en: "Seed Rate & Spacing" },
          desc: {
            mr: "एकरी योग्य बियाणे प्रमाण (वाणानुसार २० ते २५ किलो) आणि दोन ओळींत ४५ सेमी व दोन रोपांत ५–७ सेमी अंतर राखले.",
            en: "Maintained 20–25 kg/acre seed rate with 45 cm row-to-row and 5–7 cm plant-to-plant spacing."
          }
        }
      ]
    },
    {
      id: "stage4",
      title: { mr: "४. खत व पोषण व्यवस्थापन", en: "4. Fertilizer & Nutrient Management" },
      items: [
        {
          id: "s4_1",
          important: true,
          title: { mr: "संतुलित बेसल डोस (पेरणीवेळी खत)", en: "Balanced Basal Dose at Sowing" },
          desc: {
            mr: "पेरणी करताना नत्र, स्फुरद, पालाश आणि गंधक (Sulphur) युक्त खताची मात्रा दिली (उदा. 20:60:20 + सल्फर).",
            en: "Applied balanced N, P, K and Sulphur fertilizer at sowing (e.g. 20:60:20 + Sulphur)."
          }
        },
        {
          id: "s4_2",
          important: false,
          title: { mr: "सूक्ष्म अन्नद्रव्ये", en: "Micronutrients" },
          desc: {
            mr: "झिंक किंवा बोरॉनची कमतरता असल्यास जमिनीत किंवा फवारणीद्वारे वापर केला.",
            en: "Applied Zinc or Boron via soil or foliar spray if deficiency was observed."
          }
        },
        {
          id: "s4_3",
          important: true,
          title: { mr: "फुलोरा अवस्थेत फवारणी (३० ते ३५ दिवस)", en: "Flowering Stage Spray (30–35 Days)" },
          desc: {
            mr: "१९:१९:१९ किंवा १२:६१:०० + बोरॉन फवारणी करून फुलांची संख्या वाढवली.",
            en: "Sprayed 19:19:19 or 12:61:00 + Boron to boost flower count and reduce flower drop."
          }
        },
        {
          id: "s4_4",
          important: true,
          title: { mr: "शेंगा भरताना फवारणी (५५ ते ६० दिवस)", en: "Pod Filling Stage Spray (55–60 Days)" },
          desc: {
            mr: "००:५२:३४ किंवा १३:००:४५ फवारणी करून दाण्यांचा आकार, वजन व चकाकी वाढवली.",
            en: "Sprayed 00:52:34 or 13:00:45 to improve grain size, weight, and luster."
          }
        }
      ]
    },
    {
      id: "stage5",
      title: { mr: "५. तण नियंत्रण व आंतरमशागत", en: "5. Weed Control & Interculture" },
      items: [
        {
          id: "s5_1",
          important: false,
          title: { mr: "पेरणीनंतर तणनाशक (Pre-emergence)", en: "Pre-emergence Herbicide" },
          desc: {
            mr: "पेरणीनंतर ४८ तासांच्या आत ओल असताना योग्य तणनाशकाचा (उदा. डायक्लोसुलम किंवा पेंडीमेथॅलिन) वापर केला.",
            en: "Applied recommended pre-emergence herbicide (Diclosulam or Pendimethalin) within 48 hours of sowing in moist soil."
          }
        },
        {
          id: "s5_2",
          important: false,
          title: { mr: "उगवणीनंतर तणनाशक (Post-emergence)", en: "Post-emergence Herbicide" },
          desc: {
            mr: "पेरणी नंतर १५ ते २० दिवसांच्या आत शिफारशीत तणनाशक योग्य ओल असताना फवारले.",
            en: "Sprayed recommended post-emergence herbicide within 15–20 days after sowing in adequate moisture."
          }
        },
        {
          id: "s5_3",
          important: true,
          title: { mr: "कोळपणी (Interculture)", en: "Interculture / Hoeing" },
          desc: {
            mr: "पेरणी नंतर २० ते २५ आणि ३० ते ३५ दिवसांनी दोन वेळा कोळपणी करून जमिनीतील हवा खेळती ठेवली व मातीची धूप रोखली.",
            en: "Performed two interculture operations at 20–25 and 30–35 DAS to aerate soil and prevent erosion."
          }
        },
        {
          id: "s5_4",
          important: true,
          title: { mr: "खुरपणी / निंदणी (Hand Weeding)", en: "Hand Weeding" },
          desc: {
            mr: "कोळपणीनंतर किंवा तणनाशकाच्या वापरानंतरही रोपांच्या बुंध्याभोवती उरलेले तण काढण्यासाठी २० ते ३० दिवसांच्या दरम्यान हाताने खुरपणी केली.",
            en: "Did manual hand weeding between 20–30 DAS to remove tough weeds around plant stems."
          }
        }
      ]
    },
    {
      id: "stage6",
      title: { mr: "६. कीड व रोग नियंत्रण", en: "6. Pest & Disease Control" },
      items: [
        {
          id: "s6_1",
          important: false,
          title: { mr: "कामगंध व पिवळे चिकट सापळे", en: "Pheromone & Yellow Sticky Traps" },
          desc: {
            mr: "खोडकीड, लष्करी अळी व रसशोषक किडींचे प्राथमिक निरीक्षण करण्यासाठी सापळे लावले.",
            en: "Installed traps for early monitoring of stem fly, armyworm, and sucking pests."
          }
        },
        {
          id: "s6_2",
          important: true,
          title: { mr: "खोडकिडा व चकती किडा नियंत्रण", en: "Stem Fly & Girdle Beetle Control" },
          desc: {
            mr: "लक्षणे दिसताच किंवा प्रादुर्भाव पातळी गाठण्यापूर्वी शिफारशीत कीटकनाशकाची वेळेवर पहिली फवारणी केली.",
            en: "Sprayed recommended insecticide promptly at first symptoms or before crossing ETL."
          }
        },
        {
          id: "s6_3",
          important: true,
          title: { mr: "पाने खाणाऱ्या अळ्या व शेंगा पोखरणारी अळी", en: "Leaf-eating & Pod Borer Caterpillars" },
          desc: {
            mr: "पीक फुलोऱ्यात व शेंगा धरताना इमामेक्टिन बेन्झोएट किंवा क्लोरँट्रानिलीप्रोलची योग्य वेळी फवारणी केली.",
            en: "Sprayed Emamectin Benzoate or Chlorantraniliprole timely during flowering and podding."
          }
        },
        {
          id: "s6_4",
          important: false,
          title: { mr: "तांबेरा व करपा नियंत्रण", en: "Rust & Blight Control" },
          desc: {
            mr: "ढगाळ हवामानात बुरशीनाशकाची प्रतिबंधात्मक फवारणी केली.",
            en: "Applied preventive fungicide spray during prolonged cloudy weather."
          }
        }
      ]
    },
    {
      id: "stage7",
      title: { mr: "७. पाणी व्यवस्थापन (ओलावा संवर्धन)", en: "7. Water Management & Moisture Conservation" },
      items: [
        {
          id: "s7_1",
          important: true,
          title: { mr: "पावसाचा खंड पडल्यास संरक्षित पाणी", en: "Protective Irrigation During Dry Spell" },
          desc: {
            mr: "पीक फुलोऱ्यात असताना आणि शेंगा भरण्याच्या अत्यंत संवेदनशील टप्प्यावर तुषार सिंचनाने संरक्षित पाणी दिले.",
            en: "Provided protective sprinkler irrigation during dry spells at flowering and pod-filling stages."
          }
        },
        {
          id: "s7_2",
          important: false,
          title: { mr: "अतिरिक्त पाण्याचा निचरा", en: "Excess Water Drainage" },
          desc: {
            mr: "अतिवृष्टी झाल्यास शेतात पाणी साचून न राहता सरी-वरंब्यांद्वारे पाणी सुरक्षित बाहेर काढले.",
            en: "Drained excess rainwater safely through furrows to avoid waterlogging."
          }
        }
      ]
    },
    {
      id: "stage8",
      title: { mr: "८. काढणी, मळणी व साठवणूक", en: "8. Harvesting, Threshing & Storage" },
      items: [
        {
          id: "s8_1",
          important: true,
          title: { mr: "योग्य पक्वतेची वेळ", en: "Optimal Maturity Harvest" },
          desc: {
            mr: "पाने पिवळी पडून गळल्यानंतर आणि शेंगांचा रंग तपकिरी/काळपट झाल्यावर लगेच काढणी केली (शेंगा शेतात फुटून नुकसान टाळले).",
            en: "Harvested promptly once leaves yellowed/dropped and pods turned brown/dark to prevent shattering."
          }
        },
        {
          id: "s8_2",
          important: true,
          title: { mr: "मळणी यंत्राचा वेग (Thresher RPM)", en: "Thresher Speed (300–400 RPM)" },
          desc: {
            mr: "बियाण्याचा डोळा (Germ) फुटू नये म्हणून मळणी यंत्राचा वेग ३०० ते ४०० RPM च्या आसपास नियंत्रित ठेवला.",
            en: "Maintained thresher speed around 300–400 RPM to prevent seed germ damage."
          }
        },
        {
          id: "s8_3",
          important: false,
          title: { mr: "साठवणूक ओलावा", en: "Safe Storage Moisture (10–12%)" },
          desc: {
            mr: "बियाण्यातील ओलावा १० ते १२% पर्यंत सुकवून कोरड्या जागी पोत्यांची योग्य थप्पी लावून साठवणूक केली.",
            en: "Dried grain to 10–12% moisture and stacked bags properly in a dry store."
          }
        }
      ]
    },
    {
      id: "stage9",
      title: { mr: "९. शासकीय नोंदी व हिशोब", en: "9. Government Records & Accounts" },
      items: [
        {
          id: "s9_1",
          important: true,
          title: { mr: "पीक विमा (Crop Insurance)", en: "Crop Insurance (PMFBY)" },
          desc: {
            mr: "वेळेत विमा हप्ता भरून पावती सुरक्षित ठेवली.",
            en: "Paid crop insurance premium on time and kept the receipt safely."
          }
        },
        {
          id: "s9_2",
          important: true,
          title: { mr: "ई-पीक पाहणी (E-Peek Pahani)", en: "E-Peek Pahani Digital Entry" },
          desc: {
            mr: "महसूल नोंदीसाठी मुदतीत स्वतःच्या मोबाईलवरून अचूक नोंद केली.",
            en: "Completed accurate E-Peek Pahani crop entry via mobile app within deadline."
          }
        },
        {
          id: "s9_3",
          important: true,
          title: { mr: "स्थानिक नैसर्गिक आपत्ती सूचना (Intimation)", en: "72-Hour Calamity Intimation" },
          desc: {
            mr: "अतिवृष्टी किंवा कीड रोगामुळे नुकसान झाल्यास ७२ तासांच्या आत विमा कंपनीकडे क्लेम नोंदवला.",
            en: "Filed loss intimation to insurance company within 72 hours of heavy rain or pest damage."
          }
        }
      ]
    }
  ];

  var SCHEDULE_TASKS = [
    {
      id: "sch1",
      sr: 1,
      offsetDays: 0,
      task: { mr: "बियाणे पेरणी (Sowing)", en: "Seed Sowing" },
      duration: { mr: "० दिवस", en: "0 Days" },
      purpose: {
        mr: "जमिनीत किमान ७५–१०० मिमी पाऊस व वाफसा असताना; खोली ३–४ सेमी.",
        en: "After 75–100 mm rain & field capacity; sowing depth 3–4 cm."
      }
    },
    {
      id: "sch2",
      sr: 2,
      offsetDays: 1,
      task: { mr: "पेरणी नंतर तणनाशक (Pre-emergence)", en: "Pre-emergence Herbicide" },
      duration: { mr: "१ ते २ दिवस (२४–४८ तास)", en: "1 to 2 Days (24–48 hrs)" },
      purpose: {
        mr: "बियाणे उगवण्यापूर्वी ओल असताना तण प्रतिबंधासाठी फवारणी.",
        en: "Spray before emergence while soil is moist to prevent weed germination."
      }
    },
    {
      id: "sch3",
      sr: 3,
      offsetDays: 22,
      task: { mr: "पहिली कोळपणी", en: "First Interculture (Hoeing)" },
      duration: { mr: "२० ते २५ दिवस", en: "20 to 25 Days" },
      purpose: {
        mr: "दोन ओळींतील तण काढणे, माती भुसभुशीत करणे व वाफसा टिकवणे.",
        en: "Remove inter-row weeds, loosen soil, and conserve moisture."
      }
    },
    {
      id: "sch4",
      sr: 4,
      offsetDays: 27,
      task: { mr: "खुरपणी (निंदणी)", en: "Hand Weeding" },
      duration: { mr: "२५ ते ३० दिवस", en: "25 to 30 Days" },
      purpose: {
        mr: "कोळपणीनंतर रोपांच्या बुंध्याभोवती राहिलेले चिवट तण हाताने काढणे.",
        en: "Manually remove tough weeds remaining near plant base after hoeing."
      }
    },
    {
      id: "sch5",
      sr: 5,
      offsetDays: 23,
      task: { mr: "पहिली फवारणी (कीड नियंत्रण व वाढ)", en: "First Spray (Pest Control & Growth)" },
      duration: { mr: "२० ते २५ दिवस", en: "20 to 25 Days" },
      purpose: {
        mr: "खोडमाशी, चकती किडा व पाने खाणाऱ्या अळ्यांचे नियंत्रण + १९:१९:१९ विद्राव्य खत.",
        en: "Control stem fly, girdle beetle & leaf eaters + 19:19:19 water-soluble fertilizer."
      }
    },
    {
      id: "sch6",
      sr: 6,
      offsetDays: 32,
      task: { mr: "दुसरी कोळपणी", en: "Second Interculture (Hoeing)" },
      duration: { mr: "३० ते ३५ दिवस", en: "30 to 35 Days" },
      purpose: {
        mr: "पिकाच्या मुळांना मातीचा आधार देणे व उरलेले तण दाबणे.",
        en: "Provide soil earthing-up support to roots and suppress late weeds."
      }
    },
    {
      id: "sch7",
      sr: 7,
      offsetDays: 40,
      task: { mr: "दुसरी फवारणी (फुलोरा अवस्था)", en: "Second Spray (Flowering Stage)" },
      duration: { mr: "३५ ते ४५ दिवस", en: "35 to 45 Days" },
      purpose: {
        mr: "फुलांची संख्या वाढवणे व गळ थांबवणे; १२:६१:०० किंवा १९:१९:१९ + बोरॉन + कीटकनाशक.",
        en: "Boost flowers & stop drop; 12:61:00 or 19:19:19 + Boron + Insecticide."
      }
    },
    {
      id: "sch8",
      sr: 8,
      offsetDays: 60,
      task: { mr: "तिसरी फवारणी (शेंगा भरणे अवस्था)", en: "Third Spray (Pod Filling Stage)" },
      duration: { mr: "५५ ते ६५ दिवस", en: "55 to 65 Days" },
      purpose: {
        mr: "दाण्यांचा टपोरेपणा व वजन वाढवणे; ००:५२:३४ किंवा १३:००:४५ + अळीनाशक (उदा. इमामेक्टिन).",
        en: "Increase grain size & weight; 00:52:34 or 13:00:45 + larvicide (e.g. Emamectin)."
      }
    },
    {
      id: "sch9",
      sr: 9,
      offsetDays: 95,
      task: { mr: "पीक काढणी (Harvesting)", en: "Crop Harvesting" },
      duration: { mr: "९० ते १०० दिवस (वाणानुसार)", en: "90 to 100 Days (variety-wise)" },
      purpose: {
        mr: "पाने पिवळी पडून गळल्यावर, शेंगांचा रंग तपकिरी/काळपट झाल्यावर.",
        en: "Once leaves yellow & fall and pods turn brown/dark."
      }
    },
    {
      id: "sch10",
      sr: 10,
      offsetDays: 98,
      task: { mr: "मळणी (Threshing)", en: "Threshing" },
      duration: { mr: "कापणीनंतर २–३ दिवस", en: "2–3 Days After Harvesting" },
      purpose: {
        mr: "बियाण्याचा ओलावा कमी झाल्यावर; मळणी यंत्राचा वेग ३५०–४०० RPM ठेवून.",
        en: "After crop dries adequately; keep thresher speed at 350–400 RPM."
      }
    }
  ];

  var EXPENSE_ITEMS = [
    { id: "exp1", sr: 1, label: { mr: "पेरणीपूर्व मशागत (नांगरणी, रोटाव्हेटर, पाळी)", en: "Pre-sowing Tillage (Ploughing, Rotavator, Harrowing)" } },
    { id: "exp2", sr: 2, label: { mr: "बियाणे", en: "Seeds" } },
    { id: "exp3", sr: 3, label: { mr: "खत / खाद (रासायनिक व जैविक)", en: "Fertilizers & Manure (Chemical & Organic)" } },
    { id: "exp4", sr: 4, label: { mr: "पेरणी (ट्रॅक्टर / बैल)", en: "Sowing (Tractor / Bullocks)" } },
    { id: "exp5", sr: 5, label: { mr: "खुरपणी", en: "Hand Weeding" } },
    { id: "exp6", sr: 6, label: { mr: "कोळपणी", en: "Interculture / Hoeing" } },
    { id: "exp7", sr: 7, label: { mr: "पहिली फवारणी", en: "First Spraying" } },
    { id: "exp8", sr: 8, label: { mr: "दुसरी फवारणी", en: "Second Spraying" } },
    { id: "exp9", sr: 9, label: { mr: "तिसरी फवारणी", en: "Third Spraying" } },
    { id: "exp10", sr: 10, label: { mr: "पीक कापणी (Harvesting)", en: "Crop Harvesting" } },
    { id: "exp11", sr: 11, label: { mr: "ताडपत्री / चवाळे (जमा केलेले सोयाबीन झाकण्यासाठी)", en: "Tarpaulin / Sheets (for covering harvested Soybean)" } },
    { id: "exp12", sr: 12, label: { mr: "दोरी (गंजी / ढीग झाकण्यासाठी)", en: "Rope (for tying stack / heap cover)" } },
    { id: "exp13", sr: 13, label: { mr: "मळणी (Threshing)", en: "Threshing" } },
    { id: "exp14", sr: 14, label: { mr: "दोरा (सुतळी), पोते (50–70 kg bags)", en: "Twine & Gunny/PP Bags (50–70 kg)" } },
    { id: "exp15", sr: 15, label: { mr: "वाहतूक व हमाली (घरापर्यंत)", en: "Transport & Labour (Farm to Home)" } },
    { id: "exp16", sr: 16, label: { mr: "हमाली व वाहतूक (आडतीपर्यंत / बाजारापर्यंत)", en: "Labour & Transport (Home to Market / Mandi)" } },
    { id: "exp17", sr: 17, label: { mr: "पीक विमा भरणे", en: "Crop Insurance Premium" } }
  ];

  var BENEFIT_ITEMS = [
    { id: "ben18", sr: 18, label: { mr: "शासकीय अनुदान (उदा. बियाणे, खत, औजारे)", en: "Govt Subsidy (e.g. Seeds, Fertilizers, Implements)" } },
    { id: "ben19", sr: 19, label: { mr: "पीक विमा परतावा / भरपाई रक्कम", en: "Crop Insurance Claim / Compensation Received" } }
  ];

  var RECEIPT_ITEMS = [
    { id: "rec1", label: { mr: "बियाणे खरेदी पावती", en: "Seed Purchase Receipt" } },
    { id: "rec2", label: { mr: "खते व औषधे खरेदी बिल", en: "Fertilizer & Pesticide Purchase Bills" } },
    { id: "rec3", label: { mr: "पीक विमा भरल्याची पावती / अर्ज प्रत", en: "Crop Insurance Payment Receipt / Application Copy" } },
    { id: "rec4", label: { mr: "शासकीय खरेदी केंद्र / आडत पावती (उत्पादन विक्री पावती)", en: "Govt Procurement Center / Mandi Sale Receipt" } },
    { id: "rec5", label: { mr: "मशागत, वाहतूक किंवा इतर खर्चाच्या पावत्या", en: "Tillage, Transport, or Other Expense Receipts" } }
  ];

  var RISK_SCENARIOS = [
    {
      id: "risk1",
      num: 1,
      icon: "sun",
      title: { mr: "पावसाचा सलग १५–२० दिवस खंड पडला", en: "Continuous 15–20 Days Dry Spell" },
      subtitle: { mr: "(कडक ऊन व कोरडे हवामान)", en: "(Harsh Sun & Dry Weather)" },
      symptoms: [
        { mr: "पावसाचा खंड", en: "Moisture stress" },
        { mr: "रसशोषक किडींची वाढ (पांढरी माशी)", en: "Sucking pests (Whitefly)" },
        { mr: "पिवळा मोझॅक रोगाचा फैलाव व फुलगळ", en: "Yellow Mosaic Virus & flower drop" }
      ],
      risk: {
        mr: "पानातील ओलावा संपल्याने प्रकाशसंश्लेषण थांबते, फुलांची गळ होते आणि पांढऱ्या माशीमुळे संपूर्ण शेतात पिवळा मोझॅक विषाणू पसरतो.",
        en: "Leaf moisture loss halts photosynthesis, causes flower drop, and whiteflies rapidly spread Yellow Mosaic Virus across the plot."
      },
      actions: [
        { id: "r1_a1", text: { mr: "तुषार सिंचनाने (Sprinkler) रात्री किंवा पहाटे हलके पाणी द्यावे.", en: "Give light sprinkler irrigation during night or early morning." } },
        { id: "r1_a2", text: { mr: "१% पोटॅशियम नायट्रेट (13:00:45) – १०० ग्रॅम प्रति १० लिटर फवारावे (ताण सहन करण्याची ताकद वाढते).", en: "Spray 1% Potassium Nitrate (13:00:45) – 100g per 10L water to improve drought tolerance." } },
        { id: "r1_a3", text: { mr: "पांढरी माशी दिसताच अॅसिटामिप्रिड किंवा थायामेथोक्सामची तातडीने फवारणी करावी.", en: "Spray Acetamiprid or Thiamethoxam immediately on spotting whiteflies." } },
        { id: "r1_a4", text: { mr: "कोरड्या जमिनीत खोल कोळपणी करू नये (उरलासुरला ओलावाही उडून जातो).", en: "Avoid deep hoeing in dry soil as it accelerates loss of remaining moisture." } }
      ]
    },
    {
      id: "risk2",
      num: 2,
      icon: "cloudRain",
      title: { mr: "सलग मुसळधार पाऊस / शेतात पाणी साचून राहिले", en: "Continuous Heavy Rain / Waterlogging in Field" },
      subtitle: { mr: "(अतिवृष्टी / निचरा नसणे)", en: "(Excess Rain / Poor Drainage)" },
      symptoms: [
        { mr: "अतिवृष्टी / निचरा नसणे", en: "Standing water" },
        { mr: "मुळांना हवेचा अभाव (रायझोबियम गाठी निष्क्रिय)", en: "Root hypoxia (inactive Rhizobium nodules)" },
        { mr: "बुरशीजन्य मूळकुज (Rhizoctonia / Fusarium)", en: "Fungal Root Rot (Rhizoctonia / Fusarium)" }
      ],
      risk: {
        mr: "मुळांना ऑक्सिजन न मिळाल्याने झाड पिवळे पडते, मुळे कुजतात आणि खोड सडते.",
        en: "Lack of oxygen causes yellowing, root decay, and collar/stem rot."
      },
      actions: [
        { id: "r2_a1", text: { mr: "बांध फोडून किंवा सऱ्या मोकळ्या करून साचलेले पाणी त्वरित बाहेर काढावे.", en: "Open field bunds or clear furrows immediately to drain standing water." } },
        { id: "r2_a2", text: { mr: "वाफसा आल्यावर लगेच उथळ कोळपणी करावी (जमिनीत हवा खेळती राहील).", en: "Perform shallow hoeing as soon as field capacity returns to aerate roots." } },
        { id: "r2_a3", text: { mr: "मूळकुज रोखण्यासाठी कॉपर ऑक्सिक्लोराईड किंवा कार्बेन्डाझिम मुळांशी जाईल अशा प्रकारे आळवणी / फवारणी करावी.", en: "Drench or spray Copper Oxychloride or Carbendazim near root zone to stop root rot." } },
        { id: "r2_a4", text: { mr: "झाड पिवळे पडल्यास 19:19:19 किंवा युरिया (१%) विद्राव्य खताची हलकी फवारणी करावी.", en: "If plants turn yellow, give a light foliar spray of 19:19:19 or 1% Urea." } },
        { id: "r2_a5", text: { mr: "७२ तासांच्या आत 'क्रॉप इन्शुरन्स' अॅपवर नैसर्गिक आपत्तीची (Inundation) तक्रार नोंदवावी.", en: "Report inundation damage on the Crop Insurance app within 72 hours." } }
      ]
    },
    {
      id: "risk3",
      num: 3,
      icon: "bug",
      title: { mr: "झाडावर छिद्रे, पाने जाळीदार होणे किंवा शेंड्याला रिंग पडणे", en: "Holes in Leaves, Skeletonized Foliage or Ring on Stem Tip" },
      subtitle: { mr: "(चकती किडा / खोडमाशी / अळी)", en: "(Girdle Beetle / Stem Fly / Caterpillars)" },
      symptoms: [
        { mr: "चकती किडा / खोडमाशी / अळी", en: "Girdle beetle / Stem fly" },
        { mr: "फांद्या व अन्नवाहिन्या बंद (चकती किडा)", en: "Blocked vascular vessels" },
        { mr: "झाडाचा मुख्य शेंडा वाळणे व उत्पादनात ५०% घट", en: "Wilting tip & up to 50% yield loss" }
      ],
      risk: {
        mr: "चकती किड्याने खोडाला दोन रिंग केल्यास अन्नपुरवठा तुटतो; लष्करी अळी एकाच रात्रीत झाडाचा पाला फस्त करते.",
        en: "Double girdling cuts nutrient flow to upper shoots; Spodoptera / armyworms can defoliate plants overnight."
      },
      actions: [
        { id: "r3_a1", text: { mr: "शेतात 'T' आकाराचे पक्षी थांबे (प्रति एकरी ५ ते १०) लावावेत.", en: "Install 5–10 'T'-shaped bird perches per acre." } },
        { id: "r3_a2", text: { mr: "एकरी ५ कामगंध सापळे लावावेत.", en: "Install 5 pheromone traps per acre." } },
        { id: "r3_a3", text: { mr: "लक्षणे दिसताच क्लोरँट्रानिलीप्रोल (कोराजन) किंवा प्रोफेनोफॉस + सायपरमेथ्रीनची फवारणी करावी.", en: "Spray Chlorantraniliprole (Coragen) or Profenofos + Cypermethrin promptly." } },
        { id: "r3_a4", text: { mr: "चकती किड्याने रिंग केलेला भाग हाताने तोडून नष्ट करावा (अळी आत शिरणार नाही).", en: "Pluck and destroy girdled shoots manually so the larva cannot bore downward." } }
      ]
    },
    {
      id: "risk4",
      num: 4,
      icon: "cloudRain",
      title: { mr: "पीक काढणीला आले असताना परतीचा पाऊस / ढगाळ हवामान", en: "Return Rain / Cloudy Weather at Harvesting Stage" },
      subtitle: { mr: "(काढणीतील नुकसान धोका)", en: "(Harvesting Quality Risk)" },
      symptoms: [
        { mr: "परतीचा पाऊस + वाळलेले पीक", en: "Wet mature crop" },
        { mr: "शेंगांमध्ये पाणी साचणे", en: "Water inside pods" },
        { mr: "दाण्यांना मोड + बुरशी (काळे दाणे)", en: "Vivipary sprouting & mold (black grains)" }
      ],
      risk: {
        mr: "बियाण्याची प्रत घसरते, तेलाचे प्रमाण कमी होते, अंकुरण क्षमता नष्ट होते आणि बाजारात भाव निम्म्यावर येतो.",
        en: "Seed quality drops sharply, oil content falls, germination is lost, and market price halves."
      },
      actions: [
        { id: "r4_a1", text: { mr: "पाऊस चालू असताना किंवा झाड ओले असताना कापणी करू नये.", en: "Do not harvest while raining or when plants are wet." } },
        { id: "r4_a2", text: { mr: "कापलेले पीक शेतात असल्यास त्वरित उंचवट्यावर आणून ताडपत्रीने झाकावे (खाली हवा खेळती राहील).", en: "Move harvested bundles to higher ground and cover with tarpaulin keeping bottom ventilated." } },
        { id: "r4_a3", text: { mr: "ढीग झाकताना आत दमटपणा राहून उष्णता निर्माण होणार नाही याची काळजी घ्यावी; ऊन पडताच पीक पसरवून वाळवावे.", en: "Prevent heat buildup inside covered heaps; spread crop in sunlight as soon as sun comes out." } },
        { id: "r4_a4", text: { mr: "ओल्या किंवा दमट शेंगांची मळणी करू नये, दाणे तुटतात.", en: "Never thresh wet or damp pods as grains crack and bruise." } }
      ]
    },
    {
      id: "risk5",
      num: 5,
      icon: "warehouse",
      title: { mr: "काढणीनंतर दाण्यांमध्ये ओलावा जास्त असणे व बाजारात भाव पडणे", en: "High Post-Harvest Grain Moisture & Falling Market Prices" },
      subtitle: { mr: "(ओलावा > १२% व साठवणूक)", en: "(Moisture > 12% & Storage)" },
      symptoms: [
        { mr: "ओलावा > १२%", en: "Moisture > 12%" },
        { mr: "साठवणुकीत बुरशी व उष्णता", en: "Storage mold & heating" },
        { mr: "बाजारात वजन व भावात जबर कपात", en: "Heavy deduction in Mandi price & weight" }
      ],
      risk: {
        mr: "हमीभाव केंद्रावर माल नाकारला जातो किंवा व्यापारी मनमानी भावकपात करतात; बियाणे म्हणून वापरणे अशक्य होते.",
        en: "MSP centers reject high-moisture grain or traders impose heavy price cuts; seeds become unusable for next sowing."
      },
      actions: [
        { id: "r5_a1", text: { mr: "दाणे ताडपत्रीवर उन्हात २–३ दिवस सुकवून ओलावा १० ते १२% च्या खाली आणावा (दातांत दाणा दाबल्यास 'कट' असा आवाज यायला हवा).", en: "Sun-dry grains on tarpaulin for 2–3 days until moisture drops below 10–12% (crisp 'cut' sound when bitten)." } },
        { id: "r5_a2", text: { mr: "पोती जमिनीवर न ठेवता लाकडी फळ्यांवर (Pallets) ठेवावीत आणि भिंतीपासून किमान २ फूट अंतर ठेवावे.", en: "Stack bags on wooden pallets—never directly on floor—at least 2 feet away from walls." } },
        { id: "r5_a3", text: { mr: "भाव पडलेले असल्यास तातडीने न विकता कोरड्या गोदामात माल ठेवून हमीभाव केंद्र (NAFED) सुरू होण्याची वाट पाहावी.", en: "If market prices crash, store dry grain safely and wait for Govt MSP (NAFED) procurement." } }
      ]
    }
  ];

  global.AppData = {
    CHECKLIST_STAGES: CHECKLIST_STAGES,
    SCHEDULE_TASKS: SCHEDULE_TASKS,
    EXPENSE_ITEMS: EXPENSE_ITEMS,
    BENEFIT_ITEMS: BENEFIT_ITEMS,
    RECEIPT_ITEMS: RECEIPT_ITEMS,
    RISK_SCENARIOS: RISK_SCENARIOS
  };
})(window);
