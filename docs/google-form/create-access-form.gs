/**
 * Creates the "Get Access" Google Form for Agriculture Ecosystem (MVP 2) with every field.
 *
 * HOW TO RUN (2 minutes):
 *  1. Open https://script.google.com and click "New project".
 *  2. Delete the sample code, paste this whole file, click Save.
 *  3. Choose the function createAccessForm, click Run, and allow permissions.
 *  4. Open View > Logs (or Execution log). Copy the "Share this link" URL.
 *  5. Paste that link into src/lib/access-form.ts as GOOGLE_FORM_URL. Done:
 *     every "Get Access" button now opens your Google Form.
 *  Replies are collected in the form's Responses tab (you can link it to a Google Sheet there).
 */
function createAccessForm() {
  var form = FormApp.create('Agriculture Ecosystem - Get Access (MVP 2)');
  form.setDescription('Agriculture Ecosystem, Andhra Pradesh. Tell us about you and your farm and we will set up your access. యాక్సెస్ కోసం మీ వివరాలు నింపండి.');
  form.setCollectEmail(false);
  form.setConfirmationMessage('Thank you! We will contact you when your access is ready. ధన్యవాదాలు!');
  form.setAllowResponseEdits(false);
  form.setShowLinkToRespondAgain(false);

  var q = form.addTextItem().setTitle("Full name").setRequired(true);
  var q = form.addTextItem().setTitle("Mobile / WhatsApp number").setRequired(true);
  q.setValidation(FormApp.createTextValidation().requireTextMatchesPattern('^(\\+91[ -]?)?[6-9][0-9]{9}$').setHelpText('Enter a valid 10-digit mobile number').build());
  q.setHelpText("10-digit number. We contact you here when your access is ready.");
  var q = form.addTextItem().setTitle("Email address").setRequired(true);
  q.setValidation(FormApp.createTextValidation().requireTextIsEmail().build());
  var q = form.addMultipleChoiceItem().setTitle("I am a").setRequired(true); q.setChoiceValues(["Farmer", "Landowner", "Agricultural worker", "Agriculture expert / officer", "FPO / farmer collective", "Other"]);
  var q = form.addListItem().setTitle("District").setRequired(true); q.setChoiceValues(["Alluri Sitharama Raju", "Anakapalli", "Anantapur", "Annamayya", "Bapatla", "Chittoor", "Dr. B.R. Ambedkar Konaseema", "East Godavari", "Eluru", "Guntur", "Kakinada", "Krishna", "Kurnool", "Markapuram", "Nandyal", "NTR", "Palnadu", "Parvathipuram Manyam", "Polavaram", "Prakasam", "Sri Potti Sriramulu Nellore", "Sri Sathya Sai", "Srikakulam", "Tirupati", "Visakhapatnam", "Vizianagaram", "West Godavari", "YSR Kadapa"]);
  var q = form.addTextItem().setTitle("Mandal").setRequired(true);
  var q = form.addTextItem().setTitle("Village").setRequired(true);
  var q = form.addMultipleChoiceItem().setTitle("Preferred language").setRequired(true); q.setChoiceValues(["Telugu", "English", "Hindi"]);
  var q = form.addTextItem().setTitle("Total land (acres)").setRequired(true);
  q.setValidation(FormApp.createTextValidation().requireNumberGreaterThanOrEqualTo(0).build());
  q.setHelpText("Enter 0 if you do not own or lease land.");
  var q = form.addCheckboxItem().setTitle("Main crops you grow").setRequired(true); q.setChoiceValues(["Paddy", "Cotton", "Chilli", "Maize", "Sugarcane", "Banana", "Turmeric", "Groundnut", "Other"]);
  var q = form.addListItem().setTitle("Soil type").setRequired(false); q.setChoiceValues(["Red Soil", "Black Cotton", "Sandy", "Loamy", "Clay", "Alluvial", "Unknown"]);
  var q = form.addCheckboxItem().setTitle("Water source").setRequired(false); q.setChoiceValues(["Borewell", "Canal", "Rain-fed", "Drip", "Sprinkler", "Tank", "River"]);
  var q = form.addCheckboxItem().setTitle("Features you want to use").setRequired(true); q.setChoiceValues(["AI Assistant (Telugu / English)", "Crop Advisor", "Weather alerts", "Mandi prices", "Government schemes", "2D aerial farm view", "3D smart paddy field", "Jobs & workers", "Equipment"]);
  var q = form.addListItem().setTitle("How did you hear about us?").setRequired(false); q.setChoiceValues(["Friend or family", "WhatsApp", "Social media", "Rythu Seva Kendram / agriculture office", "FPO / farmer group", "News", "Other"]);
  var q = form.addParagraphTextItem().setTitle("Anything else you want to tell us?").setRequired(false);
  var q = form.addCheckboxItem().setTitle("I agree to be contacted about my access request.").setRequired(true); q.setChoiceValues(["Yes, I agree"]);

  Logger.log('Share this link (paste into GOOGLE_FORM_URL): ' + form.getPublishedUrl());
  Logger.log('Edit the form here: ' + form.getEditUrl());
}
