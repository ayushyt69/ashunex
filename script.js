const $=(selector)=>document.querySelector(selector);
const $$=(selector)=>Array.from(document.querySelectorAll(selector));
const builder=$("#builder"),hero=$("#home"),steps=$$(".step");
let currentStep=0;
$("#year").textContent=new Date().getFullYear();

function showBuilder(){
  hero.classList.add("hidden");
  builder.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
  renderStep();
}
function showHome(){
  builder.classList.add("hidden");
  hero.classList.remove("hidden");
  window.scrollTo({top:0,behavior:"smooth"});
}
function renderStep(){
  steps.forEach((step,index)=>step.classList.toggle("active",index===currentStep));
  const total=steps.length;
  $("#stepLabel").textContent=currentStep===total-1?"Review your details":`Step ${currentStep+1} of ${total-1}`;
  $("#progressPercent").textContent=`${Math.round((currentStep+1)/total*100)}%`;
  $("#progressFill").style.width=`${(currentStep+1)/total*100}%`;
  $("#prevButton").disabled=currentStep===0;
  $("#nextButton").classList.toggle("hidden",currentStep===total-1);
  $("#submitButton").classList.toggle("hidden",currentStep!==total-1);
  $("#formError").textContent="";
  if(currentStep===total-1) buildReview();
}
function selected(name){
  return $$('input[name="'+name+'"]:checked').map(input=>input.value);
}
function validateStep(){
  const error=$("#formError");
  error.textContent="";
  if(currentStep===0&&!selected("category").length) error.textContent="Please choose a website category.";
  if(currentStep===1&&!selected("design").length) error.textContent="Please choose a design preference.";
  if(currentStep===2&&!selected("language").length) error.textContent="Please select at least one language.";
  if(currentStep===5){
    const required=[["businessName","Enter your business or project name."],["contactName","Enter your name."],["phone","Enter a contact number."],["description","Briefly describe your website requirements."]];
    for(const [id,message] of required){if(!$("#"+id).value.trim()){error.textContent=message;$("#"+id).focus();return false;}}
    const email=$("#email").value.trim();
    if(email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){error.textContent="Enter a valid email address.";$("#email").focus();return false;}
  }
  return !error.textContent;
}
function value(id){return $("#"+id).value.trim()||"Not provided";}
function group(title,content){
  const safe=content||"Not selected";
  return `<div class="review-group"><strong>${title}</strong><p class="${safe==="Not selected"?"empty":""}">${escapeHtml(safe)}</p></div>`;
}
function escapeHtml(value){
  return String(value).replace(/[&<>"']/g,char=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
}
function buildReview(){
  const details=[
    ["Website category",selected("category").join(", ")],
    ["Design preference",selected("design").join(", ")],
    ["Preferred colour",value("colorPreference")],
    ["Languages",selected("language").join(", ")],
    ["Website features",selected("feature").join(", ")],
    ["Built-in automation",selected("automation").join(", ")],
    ["Business / project name",value("businessName")],
    ["Contact name",value("contactName")],
    ["Phone / WhatsApp",value("phone")],
    ["Email",value("email")],
    ["Project description",value("description")],
    ["Reference link",value("reference")]
  ];
  $("#reviewContent").innerHTML=details.map(([title,content])=>group(title,content)).join("");
}
function makeBrief(){
  const lines=[
    "ASHUNEX — NEW WEBSITE PROJECT ENQUIRY",
    "",
    "WEBSITE CATEGORY: "+selected("category").join(", "),
    "DESIGN: "+selected("design").join(", "),
    "PREFERRED COLOUR: "+value("colorPreference"),
    "LANGUAGES: "+selected("language").join(", "),
    "FEATURES: "+(selected("feature").join(", ")||"Not selected"),
    "BUILT-IN AUTOMATION: "+(selected("automation").join(", ")||"Not selected"),
    "",
    "BUSINESS / PROJECT: "+value("businessName"),
    "CONTACT NAME: "+value("contactName"),
    "PHONE / WHATSAPP: "+value("phone"),
    "EMAIL: "+value("email"),
    "DESCRIPTION: "+value("description"),
    "REFERENCE: "+value("reference")
  ];
  return lines.join("\n");
}
$("#startButton").addEventListener("click",showBuilder);
$("#homeButton").addEventListener("click",showHome);
$("#nextButton").addEventListener("click",()=>{
  if(!validateStep())return;
  currentStep=Math.min(currentStep+1,steps.length-1);
  renderStep();
  window.scrollTo({top:builder.offsetTop-10,behavior:"smooth"});
});
$("#prevButton").addEventListener("click",()=>{
  currentStep=Math.max(0,currentStep-1);
  renderStep();
  window.scrollTo({top:builder.offsetTop-10,behavior:"smooth"});
});
$("#submitButton").addEventListener("click",()=>{
  const subject=encodeURIComponent("New ASHUNEX website project enquiry — "+value("businessName"));
  const body=encodeURIComponent(makeBrief());
  window.location.href="mailto:rajrahulrahulraj929@gmail.com?subject="+subject+"&body="+body;
});
$("#projectForm").addEventListener("submit",event=>event.preventDefault());