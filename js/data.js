window.SN = {
  business: {
    name: "S.N. Enterprises",
    established: "2023",
    businessType: "Scaffolding rental and sales",
    sells: "All types of scaffolding and accessories.",
    serviceArea: "All Pune, Maharashtra, India",
    gst: null,
    logo: "assets/logo-header.png",
    address: {
      line1: "Ajinkyatara, Shop No. 20, S.No. 120 (A+B) Parvati, Plot No. 14 B",
      line2: "Near Sawai Hotel",
      area: "Sinhagad Road",
      city: "Pune",
      state: "Maharashtra",
      pin: "411030"
    },
    // Directions link and embedded map (S N Enterprises shop listing).
    mapsUrl: "https://maps.google.com/?cid=13330352501130313407",
    mapsEmbedUrl: "https://www.google.com/maps?q=S+N+Enterprises,+Ajinkyatara+Shop+No+20,+Sinhgad+Road,+Pune+411030&ll=18.4955375,73.8369609&z=17&output=embed",
    phones: ["+91 9511723106"],
    whatsapp: ["+91 9511723106"],
    email: ["s.n.enterprisespune20@gmail.com"],
    hours: [" 9:00 AM - 7:00 PM"],
    enquiryRecipient: ["Office"],
    catalogue: "assets/catalogue.pdf"
  },

  why: [
    { key: "why.variety", icon: "layers" },
    { key: "why.bulk", icon: "truck" },
    { key: "why.delivery", icon: "map" },
    { key: "why.support", icon: "phone" }
  ],

  products: [
    {
      id: "h-frame",
      category: "scaffolding",
      img: "assets/products/H Frame.jpg",
      name: { en: "H-Frame Scaffolding Set", mr: "एच-फ्रेम स्कॅफोल्डिंग संच", hi: "एच-फ्रेम स्कैफोल्डिंग सेट" },
      blurb: {
        en: "Used to create temporary access structures for construction, plastering and maintenance work.",
        mr: "बांधकाम, प्लास्टर आणि देखभाल कामासाठी तात्पुरती प्रवेश रचना तयार करण्यासाठी वापरले जाते.",
        hi: "निर्माण, प्लास्टर और रखरखाव कार्य के लिए अस्थायी पहुँच संरचना बनाने हेतु उपयोग किया जाता है."
      },
      specs: ["height", "width", "tube", "material", "finish"]
    },
    {
      id: "props",
      category: "scaffolding",
      img: "assets/products/prop.jpeg",
      name: { en: "Props", mr: "प्रॉप्स", hi: "प्रॉप्स" },
      blurb: {
        en: "Supporting components used in scaffolding construction.",
        mr: "स्कॅफोल्डिंग बांधकाममध्ये वापरले जाणारे समर्थन कंपोनेंट.",
        hi: "स्कैफोल्डिंग निर्माण में उपयोग किए जाने वाले समर्थन घटक."
      },
      specs: ["length", "diameter", "material", "finish"]
    },
    {
      id: "platform",
      category: "scaffolding",
      img: "assets/products/platform.jpeg",
      name: { en: "Scaffolding Platform", mr: "स्कॅफोल्डिंग प्लॅटफॉर्म", hi: "स्कैफोल्डिंग प्लेटफ़ॉर्म" },
      blurb: {
        en: "Provides a working surface when used with a compatible scaffolding system.",
        mr: "सुसंगत स्कॅफोल्डिंग सिस्टमसह वापरल्यास कामाचा पृष्ठभाग देते.",
        hi: "संगत स्कैफोल्डिंग सिस्टम के साथ उपयोग करने पर कार्य सतह प्रदान करता है."
      },
      specs: ["length", "width", "type", "material", "finish"]
    },
    {
      id: "base-jack",
      category: "accessories",
      img: "assets/products/base jack.jpeg",
      name: { en: "Base Jack", mr: "बेस जॅक", hi: "बेस जैक" },
      blurb: {
        en: "An adjustable component used for levelling and supporting compatible scaffolding structures.",
        mr: "सुसंगत स्कॅफोल्डिंग रचना समतल आणि आधार देण्यासाठी वापरला जाणारा समायोज्य भाग.",
        hi: "संगत स्कैफोल्डिंग संरचनाओं को समतल और सहारा देने वाला समायोज्य घटक."
      },
      specs: ["adjustment", "stem", "plate", "material", "finish", "load"]
    },
    {
      id: "vertical",
      category: "scaffolding",
      img: "assets/products/vertical.jpeg",
      name: { en: "Vertical / Standard", mr: "व्हर्टिकल / स्टँडर्ड", hi: "वर्टिकल / स्टैंडर्ड" },
      blurb: {
        en: "An upright component of a compatible modular scaffolding system.",
        mr: "सुसंगत मॉड्युलर स्कॅफोल्डिंग सिस्टमचा उभा भाग.",
        hi: "संगत मॉड्यूलर स्कैफोल्डिंग सिस्टम का ऊर्ध्वाधर घटक."
      },
      specs: ["length", "diameter", "system", "material", "finish"]
    },
    {
      id: "ledger",
      category: "scaffolding",
      img: "assets/products/ledger.jpeg",
      name: { en: "Ledger / Horizontal Member", mr: "लेजर / आडवा भाग", hi: "लेजर / क्षैतिज सदस्य" },
      blurb: {
        en: "Connects vertical members within compatible scaffolding systems.",
        mr: "सुसंगत स्कॅफोल्डिंग सिस्टममध्ये उभे भाग जोडते.",
        hi: "संगत स्कैफोल्डिंग सिस्टम में ऊर्ध्वाधर सदस्यों को जोड़ता है."
      },
      specs: ["length", "diameter", "connection", "material", "finish"]
    },
    {
      id: "wheels",
      category: "accessories",
      img: "assets/products/wheel.jpeg",
      name: { en: "Scaffolding Wheels", mr: "स्कॅफोल्डिंग चाके", hi: "स्कैफोल्डिंग पहिये" },
      blurb: {
        en: "Wheels fitted to compatible mobile scaffolding equipment.",
        mr: "सुसंगत मोबाइल स्कॅफोल्डिंग उपकरणांवर बसवलेली चाके.",
        hi: "संगत मोबाइल स्कैफोल्डिंग उपकरणों पर लगे पहिये."
      },
      specs: ["diameter", "locking", "compatibility", "load", "material"]
    },
    {
      id: "joint-pins",
      category: "accessories",
      img: "assets/products/joint pin.jpeg",
      name: { en: "Joint Pins", mr: "जॉइंट पिन", hi: "जॉइंट पिन" },
      blurb: {
        en: "Connectors used to join compatible scaffold frame sections.",
        mr: "सुसंगत स्कॅफोल्ड फ्रेम विभाग जोडण्यासाठी वापरले जाणारे जोडणी घटक.",
        hi: "संगत स्कैफोल्ड फ्रेम खंडों को जोड़ने के लिए उपयोग किए जाने वाले कनेक्टर."
      },
      specs: ["dimensions", "type", "compatibility", "material", "finish"]
    },
    {
      id: "couplers",
      category: "accessories",
      img: "assets/products/coupler.jpeg",
      name: { en: "Couplers and Clamps", mr: "कपलर आणि क्लॅम्प", hi: "कपलर और क्लैंप" },
      blurb: {
        en: "Accessories for connecting compatible scaffold tubes and components.",
        mr: "सुसंगत स्कॅफोल्ड ट्यूब आणि भाग जोडण्यासाठी उपयोजने.",
        hi: "संगत स्कैफोल्ड ट्यूब और घटकों को जोड़ने के लिए सहायक उपकरण."
      },
      specs: ["type", "tube", "material", "finish", "load"]
    }
  ],

  otherCategories: [
    { en: "Cross braces", mr: "क्रॉस ब्रेस", hi: "क्रॉस ब्रेस" },
    { en: "Adjustable props", mr: "समायोज्य प्रॉप", hi: "समायोज्य प्रॉप" },
    { en: "Base plates", mr: "बेस प्लेट", hi: "बेस प्लेट" },
    { en: "U-head jacks", mr: "यू-हेड जॅक", hi: "यू-हेड जैक" },
    { en: "Shuttering plates", mr: "शटरिंग प्लेट", hi: "शटरिंग प्लेट" },
    { en: "Cuplock accessories", mr: "कपलॉक उपयोजने", hi: "कपलॉक सहायक उपकरण" }
  ]
};
