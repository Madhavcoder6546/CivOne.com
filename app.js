const locations = {
  "andhra-pradesh": ["Alluri Sitharama Raju", "Anakapalli", "Anantapur", "Annamayya", "Bapatla", "Chittoor", "Dr. B. R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Prakasam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"],
  "arunachal-pradesh": ["Anjaw", "Bichom", "Changlang", "Dibang Valley", "East Kameng", "East Siang", "Itanagar Capital Complex", "Kamle", "Keyi Panyor", "Kra Daadi", "Kurung Kumey", "Lepa Rada", "Lohit", "Longding", "Lower Dibang Valley", "Lower Siang", "Lower Subansiri", "Namsai", "Pakke Kessang", "Papum Pare", "Shi-Yomi", "Siang", "Tawang", "Tirap", "Upper Siang", "Upper Subansiri", "West Kameng", "West Siang"],
  "assam": ["Bajali", "Baksa", "Barpeta", "Biswanath", "Bongaigaon", "Cachar", "Charaideo", "Chirang", "Darrang", "Dhemaji", "Dhubri", "Dibrugarh", "Dima Hasao", "Goalpara", "Golaghat", "Hailakandi", "Hojai", "Jorhat", "Kamrup", "Kamrup Metropolitan", "Karbi Anglong", "Karimganj", "Kokrajhar", "Lakhimpur", "Majuli", "Morigaon", "Nagaon", "Nalbari", "Sivasagar", "Sonitpur", "South Salmara-Mankachar", "Sribhumi", "Tinsukia", "Udalguri", "West Karbi Anglong"],
  "bihar": ["Araria", "Arwal", "Aurangabad", "Banka", "Begusarai", "Bhagalpur", "Bhojpur", "Buxar", "Darbhanga", "East Champaran", "Gaya", "Gopalganj", "Jamui", "Jehanabad", "Kaimur", "Katihar", "Khagaria", "Kishanganj", "Lakhisarai", "Madhepura", "Madhubani", "Munger", "Muzaffarpur", "Nalanda", "Nawada", "Patna", "Purnia", "Rohtas", "Saharsa", "Samastipur", "Saran", "Sheikhpura", "Sheohar", "Sitamarhi", "Siwan", "Supaul", "Vaishali", "West Champaran"],
  "chhattisgarh": ["Balod", "Baloda Bazar", "Balrampur-Ramanujganj", "Bastar", "Bemetara", "Bijapur", "Bilaspur", "Dantewada", "Dhamtari", "Durg", "Gariaband", "Gaurela-Pendra-Marwahi", "Janjgir-Champa", "Jashpur", "Kabirdham", "Kanker", "Khairagarh-Chhuikhadan-Gandai", "Kondagaon", "Korba", "Korea", "Mahasamund", "Manendragarh-Chirmiri-Bharatpur", "Mohla-Manpur-Ambagarh Chowki", "Mungeli", "Narayanpur", "Raigarh", "Raipur", "Rajnandgaon", "Sakti", "Sarangarh-Bilaigarh", "Sukma", "Surajpur", "Surguja"],
  "goa": ["North Goa", "South Goa"],
  "gujarat": ["Ahmedabad", "Amreli", "Anand", "Aravalli", "Banaskantha", "Bharuch", "Bhavnagar", "Botad", "Chhota Udepur", "Dahod", "Dang", "Devbhoomi Dwarka", "Gandhinagar", "Gir Somnath", "Jamnagar", "Junagadh", "Kheda", "Kutch", "Mahisagar", "Mehsana", "Morbi", "Narmada", "Navsari", "Panchmahal", "Patan", "Porbandar", "Rajkot", "Sabarkantha", "Surat", "Surendranagar", "Tapi", "Vadodara", "Valsad"],
  "haryana": ["Ambala", "Bhiwani", "Charkhi Dadri", "Faridabad", "Fatehabad", "Gurugram", "Hisar", "Jhajjar", "Jind", "Kaithal", "Karnal", "Kurukshetra", "Mahendragarh", "Nuh", "Palwal", "Panchkula", "Panipat", "Rewari", "Rohtak", "Sirsa", "Sonipat", "Yamunanagar"],
  "himachal-pradesh": ["Bilaspur", "Chamba", "Hamirpur", "Kangra", "Kinnaur", "Kullu", "Lahaul and Spiti", "Mandi", "Shimla", "Sirmaur", "Solan", "Una"],
  "jharkhand": ["Bokaro", "Chatra", "Deoghar", "Dhanbad", "Dumka", "East Singhbhum", "Garhwa", "Giridih", "Godda", "Gumla", "Hazaribagh", "Jamtara", "Khunti", "Koderma", "Latehar", "Lohardaga", "Pakur", "Palamu", "Ramgarh", "Ranchi", "Sahibganj", "Seraikela-Kharsawan", "Simdega", "West Singhbhum"],
  "karnataka": ["Bagalkot", "Ballari", "Belagavi", "Bengaluru Rural", "Bengaluru Urban", "Bidar", "Chamarajanagar", "Chikkaballapur", "Chikkamagaluru", "Chitradurga", "Dakshina Kannada", "Davanagere", "Dharwad", "Gadag", "Hassan", "Haveri", "Kalaburagi", "Kodagu", "Kolar", "Koppal", "Mandya", "Mysuru", "Raichur", "Ramanagara", "Shivamogga", "Tumakuru", "Udupi", "Uttara Kannada", "Vijayanagara", "Vijayapura", "Yadgir"],
  "kerala": ["Alappuzha", "Ernakulam", "Idukki", "Kannur", "Kasaragod", "Kollam", "Kottayam", "Kozhikode", "Malappuram", "Palakkad", "Pathanamthitta", "Thiruvananthapuram", "Thrissur", "Wayanad"],
  "madhya-pradesh": ["Agar Malwa", "Alirajpur", "Anuppur", "Ashoknagar", "Balaghat", "Barwani", "Betul", "Bhind", "Bhopal", "Burhanpur", "Chhatarpur", "Chhindwara", "Damoh", "Datia", "Dewas", "Dhar", "Dindori", "Guna", "Gwalior", "Harda", "Indore", "Jabalpur", "Jhabua", "Katni", "Khandwa", "Khargone", "Maihar", "Mandla", "Mandsaur", "Mauganj", "Morena", "Narmadapuram", "Narsinghpur", "Neemuch", "Niwari", "Panna", "Pandhurna", "Raisen", "Rajgarh", "Ratlam", "Rewa", "Sagar", "Satna", "Sehore", "Seoni", "Shahdol", "Shajapur", "Sheopur", "Shivpuri", "Sidhi", "Singrauli", "Tikamgarh", "Ujjain", "Umaria", "Vidisha"],
  "maharashtra": ["Ahilyanagar", "Akola", "Amravati", "Beed", "Bhandara", "Buldhana", "Chandrapur", "Dharashiv", "Dhule", "Gadchiroli", "Gondia", "Hingoli", "Jalgaon", "Jalna", "Kolhapur", "Latur", "Mumbai City", "Mumbai Suburban", "Nagpur", "Nanded", "Nandurbar", "Nashik", "Palghar", "Parbhani", "Pune", "Raigad", "Ratnagiri", "Sangli", "Satara", "Sindhudurg", "Solapur", "Thane", "Wardha", "Washim", "Yavatmal"],
  "manipur": ["Bishnupur", "Chandel", "Churachandpur", "Imphal East", "Imphal West", "Jiribam", "Kakching", "Kamjong", "Kangpokpi", "Noney", "Pherzawl", "Senapati", "Tamenglong", "Tengnoupal", "Thoubal", "Ukhrul"],
  "meghalaya": ["East Garo Hills", "East Jaintia Hills", "East Khasi Hills", "Eastern West Khasi Hills", "North Garo Hills", "Ri-Bhoi", "South Garo Hills", "South West Garo Hills", "South West Khasi Hills", "West Garo Hills", "West Jaintia Hills", "West Khasi Hills"],
  "mizoram": ["Aizawl", "Champhai", "Hnahthial", "Khawzawl", "Kolasib", "Lawngtlai", "Lunglei", "Mamit", "Saitual", "Serchhip", "Siaha"],
  "nagaland": ["Chumoukedima", "Dimapur", "Kiphire", "Kohima", "Longleng", "Meluri", "Mokokchung", "Mon", "Niuland", "Noklak", "Peren", "Phek", "Shamator", "Tseminyu", "Tuensang", "Wokha", "Zunheboto"],
  "odisha": ["Angul", "Balangir", "Balasore", "Bargarh", "Bhadrak", "Boudh", "Cuttack", "Deogarh", "Dhenkanal", "Gajapati", "Ganjam", "Jagatsinghpur", "Jajpur", "Jharsuguda", "Kalahandi", "Kandhamal", "Kendrapara", "Kendujhar", "Khordha", "Koraput", "Malkangiri", "Mayurbhanj", "Nabarangpur", "Nayagarh", "Nuapada", "Puri", "Rayagada", "Sambalpur", "Subarnapur", "Sundargarh"],
  "punjab": ["Amritsar", "Barnala", "Bathinda", "Faridkot", "Fatehgarh Sahib", "Fazilka", "Ferozepur", "Gurdaspur", "Hoshiarpur", "Jalandhar", "Kapurthala", "Ludhiana", "Malerkotla", "Mansa", "Moga", "Pathankot", "Patiala", "Rupnagar", "Sahibzada Ajit Singh Nagar", "Sangrur", "Shaheed Bhagat Singh Nagar", "Sri Muktsar Sahib", "Tarn Taran"],
  "rajasthan": ["Ajmer", "Alwar", "Balotra", "Banswara", "Baran", "Barmer", "Beawar", "Bharatpur", "Bhilwara", "Bikaner", "Bundi", "Chittorgarh", "Churu", "Dausa", "Deeg", "Dholpur", "Didwana-Kuchaman", "Dudu", "Dungarpur", "Gangapur City", "Hanumangarh", "Jaipur", "Jaipur Rural", "Jaisalmer", "Jalore", "Jhalawar", "Jhunjhunu", "Jodhpur", "Jodhpur Rural", "Karauli", "Kekri", "Khairthal-Tijara", "Kota", "Kotputli-Behror", "Nagaur", "Neem Ka Thana", "Pali", "Phalodi", "Pratapgarh", "Rajsamand", "Salumbar", "Sanchore", "Sawai Madhopur", "Shahpura", "Sikar", "Sirohi", "Sri Ganganagar", "Tonk", "Udaipur"],
  "sikkim": ["Gangtok", "Gyalshing", "Mangan", "Namchi", "Pakyong", "Soreng"],
  "tamil-nadu": ["Ariyalur", "Chengalpattu", "Chennai", "Coimbatore", "Cuddalore", "Dharmapuri", "Dindigul", "Erode", "Kallakurichi", "Kancheepuram", "Kanniyakumari", "Karur", "Krishnagiri", "Madurai", "Mayiladuthurai", "Nagapattinam", "Namakkal", "Nilgiris", "Perambalur", "Pudukkottai", "Ramanathapuram", "Ranipet", "Salem", "Sivaganga", "Tenkasi", "Thanjavur", "Theni", "Thoothukudi", "Tiruchirappalli", "Tirunelveli", "Tirupathur", "Tiruppur", "Tiruvallur", "Tiruvannamalai", "Tiruvarur", "Vellore", "Viluppuram", "Virudhunagar"],
  "telangana": ["Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon", "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam", "Komaram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak", "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal", "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet", "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"],
  "tripura": ["Dhalai", "Gomati", "Khowai", "North Tripura", "Sepahijala", "South Tripura", "Unakoti", "West Tripura"],
  "uttar-pradesh": ["Agra", "Aligarh", "Ambedkar Nagar", "Amethi", "Amroha", "Auraiya", "Ayodhya", "Azamgarh", "Baghpat", "Bahraich", "Ballia", "Balrampur", "Banda", "Barabanki", "Bareilly", "Basti", "Bhadohi", "Bijnor", "Budaun", "Bulandshahr", "Chandauli", "Chitrakoot", "Deoria", "Etah", "Etawah", "Farrukhabad", "Fatehpur", "Firozabad", "Gautam Buddha Nagar", "Ghaziabad", "Ghazipur", "Gonda", "Gorakhpur", "Hamirpur", "Hapur", "Hardoi", "Hathras", "Jalaun", "Jaunpur", "Jhansi", "Kannauj", "Kanpur Dehat", "Kanpur Nagar", "Kasganj", "Kaushambi", "Kheri", "Kushinagar", "Lalitpur", "Lucknow", "Maharajganj", "Mahoba", "Mainpuri", "Mathura", "Mau", "Meerut", "Mirzapur", "Moradabad", "Muzaffarnagar", "Pilibhit", "Pratapgarh", "Prayagraj", "Raebareli", "Rampur", "Saharanpur", "Sambhal", "Sant Kabir Nagar", "Shahjahanpur", "Shamli", "Shravasti", "Siddharthnagar", "Sitapur", "Sonbhadra", "Sultanpur", "Unnao", "Varanasi"],
  "uttarakhand": ["Almora", "Bageshwar", "Chamoli", "Champawat", "Dehradun", "Haridwar", "Nainital", "Pauri Garhwal", "Pithoragarh", "Rudraprayag", "Tehri Garhwal", "Udham Singh Nagar", "Uttarkashi"],
  "west-bengal": ["Alipurduar", "Bankura", "Birbhum", "Cooch Behar", "Dakshin Dinajpur", "Darjeeling", "Hooghly", "Howrah", "Jalpaiguri", "Jhargram", "Kalimpong", "Kolkata", "Malda", "Murshidabad", "Nadia", "North 24 Parganas", "Paschim Bardhaman", "Paschim Medinipur", "Purba Bardhaman", "Purba Medinipur", "Purulia", "South 24 Parganas", "Uttar Dinajpur"],
  "andaman-nicobar": ["Nicobar", "North and Middle Andaman", "South Andaman"],
  "chandigarh": ["Chandigarh"],
  "dadra-nagar-haveli-daman-diu": ["Dadra and Nagar Haveli", "Daman", "Diu"],
  "delhi": ["Central Delhi", "East Delhi", "New Delhi", "North Delhi", "North East Delhi", "North West Delhi", "Shahdara", "South Delhi", "South East Delhi", "South West Delhi", "West Delhi"],
  "jammu-kashmir": ["Anantnag", "Bandipora", "Baramulla", "Budgam", "Doda", "Ganderbal", "Jammu", "Kathua", "Kishtwar", "Kulgam", "Kupwara", "Poonch", "Pulwama", "Rajouri", "Ramban", "Reasi", "Samba", "Shopian", "Srinagar", "Udhampur"],
  "ladakh": ["Kargil", "Leh"],
  "lakshadweep": ["Agatti", "Amini", "Andrott", "Bitra", "Chetlat", "Kadmat", "Kalpeni", "Kavaratti", "Kiltan", "Minicoy"],
  "puducherry": ["Karaikal", "Mahe", "Puducherry", "Yanam"]
};

const serviceDetails = {
  "birth-certificate": {
    title: "Birth Certificate",
    description: "Explore the sample process for requesting a birth certificate. Requirements and processing timelines depend on the relevant local authority.",
    requirements: ["Birth details", "Parent or applicant details", "Supporting documents as required by the relevant authority"],
    steps: ["Select your state and district", "Review the applicable authority's requirements", "Use the official government portal or service centre to submit an application"]
  },
  "income-certificate": {
    title: "Income Certificate",
    description: "A sample service information page for income certificate applications.",
    requirements: ["Applicant details", "Proof of income, where required", "Address or residence proof, where required"],
    steps: ["Select your location", "Check the official eligibility criteria", "Submit the application through the authorised channel"]
  },
  "residence-certificate": {
    title: "Residence Certificate",
    description: "Information about residence or domicile certificate services. Exact rules vary by state.",
    requirements: ["Applicant details", "Proof of residence", "Additional documents required by the issuing authority"],
    steps: ["Choose the relevant state and district", "Check the state-specific requirements", "Apply through the official service channel"]
  },
  "registration-services": {
    title: "Registration Services",
    description: "Sample information for identity and civil registration services.",
    requirements: ["Applicant information", "Relevant supporting records"],
    steps: ["Identify the required registration", "Review official instructions", "Use the authorised registration service"]
  },
  "welfare-schemes": {
    title: "Welfare Schemes",
    description: "Browse information about public welfare schemes and benefit programmes. Eligibility is scheme-specific.",
    requirements: ["Eligibility information", "Identity and residence records, where applicable", "Scheme-specific supporting documents"],
    steps: ["Choose a scheme", "Review eligibility and benefit details", "Apply through the official scheme portal or department"]
  },
  "land-records": {
    title: "Land Records",
    description: "Sample information about viewing land and property records through the appropriate state authority.",
    requirements: ["District or tehsil information", "Survey, khasra or property reference, where applicable"],
    steps: ["Select the relevant location", "Open the official state land records service", "Search using the details requested by that service"]
  },
  "utility-services": {
    title: "Local Utility Services",
    description: "Sample directory for local municipal and utility services.",
    requirements: ["Service address", "Consumer or property reference, where applicable"],
    steps: ["Choose the relevant local authority", "Select the required utility service", "Follow the authority's official process"]
  },
  "education-services": {
    title: "Education Services",
    description: "Sample directory of education-related public services, certificates and student support information.",
    requirements: ["Student or applicant details", "Institution details, where applicable", "Scheme-specific documents"],
    steps: ["Select the education service", "Review eligibility and documents", "Apply through the responsible department"]
  },
  "employment-services": {
    title: "Employment Services",
    description: "Sample information about employment registration and public career services.",
    requirements: ["Applicant details", "Education and skill information, where required"],
    steps: ["Choose the relevant employment service", "Review registration requirements", "Continue through the authorised employment portal"]
  },
  "grievance": {
    title: "Submit a Grievance",
    description: "This sample section explains how a public grievance portal may guide a user through submission and tracking.",
    requirements: ["Department or service concerned", "Clear description of the issue", "Relevant reference details, if available"],
    steps: ["Identify the responsible department", "Use its official grievance channel", "Save the acknowledgement number for future tracking"]
  }
};

const demoApplications = {
  "CIVONE1001": {
    status: "Under review",
    message: "Your sample application has been received and is under review."
  },
  "CIVONE1002": {
    status: "Approved",
    message: "Your sample application has been approved. This is demonstration data only."
  },
  "CIVONE1003": {
    status: "Documents required",
    message: "The sample record indicates that additional documents are required."
  },
  "CIVONE1004": {
    status: "Completed",
    message: "The sample application process is marked as completed."
  }
};

document.addEventListener("DOMContentLoaded", () => {
  initializeLocationSelector();
  initializeServiceSearch();
  initializeServiceDetails();
  initializeApplicationTracking();
});

function initializeLocationSelector() {
  const form = document.getElementById("location-form");
  const stateSelect = document.getElementById("state-select");
  const citySelect = document.getElementById("city-select");
  const feedback = document.getElementById("location-feedback");

  if (!form || !stateSelect || !citySelect || !feedback) return;

  stateSelect.addEventListener("change", () => {
    const state = stateSelect.value;
    const districts = locations[state] || [];

    citySelect.replaceChildren();

    const placeholder = document.createElement("option");
    placeholder.value = "";
    placeholder.textContent = districts.length ? "Select your city or district" : "No locations available";
    citySelect.append(placeholder);

    districts.forEach((district) => {
      const option = document.createElement("option");
      option.value = district;
      option.textContent = district;
      citySelect.append(option);
    });

    citySelect.disabled = districts.length === 0;
    feedback.textContent = "";
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const stateOption = stateSelect.options[stateSelect.selectedIndex];
    const city = citySelect.value;

    if (!stateSelect.value || !city) {
      feedback.textContent = "Please select both your state and city or district.";
      return;
    }

    feedback.textContent = `Selected location: ${stateOption.text} — ${city}.`;
  });
}

function initializeServiceSearch() {
  const searchForm = document.getElementById("service-search-form");
  const searchInput = document.getElementById("service-search");
  const categorySelect = document.getElementById("service-category");
  const serviceList = document.getElementById("service-list");
  const feedback = document.getElementById("service-feedback");

  if (!searchForm || !searchInput || !categorySelect || !serviceList || !feedback) return;

  const filterServices = () => {
    const query = searchInput.value.trim().toLocaleLowerCase();
    const category = categorySelect.value;
    const cards = Array.from(serviceList.querySelectorAll(".service-card"));
    let visibleCount = 0;

    cards.forEach((card) => {
      const cardCategory = card.dataset.category || "";
      const searchableText = card.textContent.toLocaleLowerCase();
      const matchesQuery = !query || searchableText.includes(query);
      const matchesCategory = !category || cardCategory === category;
      const visible = matchesQuery && matchesCategory;

      card.hidden = !visible;

      if (visible) visibleCount += 1;
    });

    feedback.textContent = visibleCount === 0
      ? "No services match your search. Try another keyword or category."
      : `${visibleCount} service${visibleCount === 1 ? "" : "s"} found.`;
  };

  searchForm.addEventListener("submit", (event) => {
    event.preventDefault();
    filterServices();
  });

  searchInput.addEventListener("input", filterServices);
  categorySelect.addEventListener("change", filterServices);
  filterServices();
}

function initializeServiceDetails() {
  const serviceList = document.getElementById("service-list");
  const title = document.getElementById("service-details-title");
  const content = document.getElementById("service-details-content");

  if (!serviceList || !title || !content) return;

  serviceList.addEventListener("click", (event) => {
    const link = event.target.closest("a[data-service]");
    if (!link) return;

    event.preventDefault();

    const service = serviceDetails[link.dataset.service];

    if (!service) {
      title.textContent = "Service not found";
      content.textContent = "The requested service information is not available.";
      return;
    }

    title.textContent = service.title;
    content.replaceChildren();

    const description = document.createElement("p");
    description.textContent = service.description;
    content.append(description);

    const requirementsHeading = document.createElement("h3");
    requirementsHeading.textContent = "Indicative requirements";
    content.append(requirementsHeading);

    const requirementsList = document.createElement("ul");
    service.requirements.forEach((requirement) => {
      const item = document.createElement("li");
      item.textContent = requirement;
      requirementsList.append(item);
    });
    content.append(requirementsList);

    const stepsHeading = document.createElement("h3");
    stepsHeading.textContent = "How it may work";
    content.append(stepsHeading);

    const stepsList = document.createElement("ol");
    service.steps.forEach((step) => {
      const item = document.createElement("li");
      item.textContent = step;
      stepsList.append(item);
    });
    content.append(stepsList);

    const disclaimer = document.createElement("p");
    disclaimer.textContent = "CivOne is a sample portal. Confirm current requirements and apply only through the relevant official government authority.";
    content.append(disclaimer);

    document.getElementById("service-details").scrollIntoView({
      behavior: "smooth",
      block: "start"
    });
  });
}

function initializeApplicationTracking() {
  const form = document.getElementById("tracking-form");
  const input = document.getElementById("application-number");
  const feedback = document.getElementById("tracking-feedback");

  if (!form || !input || !feedback) return;

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const reference = input.value.trim().toUpperCase();

    if (!reference) {
      feedback.textContent = "Please enter an application reference number.";
      return;
    }

    const application = demoApplications[reference];

    if (!application) {
      feedback.textContent = "No sample record found. Try CIVONE1001, CIVONE1002, CIVONE1003 or CIVONE1004.";
      return;
    }

    feedback.textContent = `Demo status: ${application.status}. ${application.message}`;
  });
}