const translations = {
  en: {
    eyebrow:"SCHOOL ELECTION PLATFORM", headline:'Your voice.<br><span>Your choice.</span>',
    description:"A simple and transparent way to take part in your classroom election.",
    loginButton:'Sign in to continue <span aria-hidden="true">→</span>', secureNote:"One student, one vote per election round.",
    featureOneTitle:"Fair participation",featureOneText:"Each eligible student gets one vote in each election round.",
    featureTwoTitle:"Scheduled elections",featureTwoText:"Teachers can set when each election opens and closes.",
    featureThreeTitle:"Clear results",featureThreeText:"Authorized teachers can review reports after voting.",
    readyEyebrow:"READY TO PARTICIPATE?",readyTitle:"Make your choice count.",signIn:"Sign in",
    footerText:"School election platform",modalTitle:"Welcome to VoteSphere",modalSubtitle:"Choose your account type to continue.",
    student:"Student",teacher:"Teacher",superAdmin:"Super Admin",studentId:"Student ID",studentName:"Student name",
    username:"Username",password:"Password",continue:"Continue",
    prototypeNote:"Prototype preview only. Sign-in and voting are not connected to a live database yet."
  },
  my: {
    eyebrow:"ကျောင်းရွေးကောက်ပွဲစနစ်", headline:'သင့်အသံ။<br><span>သင့်ရွေးချယ်မှု။</span>',
    description:"အတန်းရွေးကောက်ပွဲတွင် ပါဝင်မဲပေးရန် ရိုးရှင်းပြီး ပွင့်လင်းသောနည်းလမ်း။",
    loginButton:'ဆက်လက်ရန် ဝင်ရောက်ပါ <span aria-hidden="true">→</span>', secureNote:"ရွေးကောက်ပွဲတစ်ကြိမ်လျှင် ကျောင်းသားတစ်ဦး မဲတစ်မဲသာ။",
    featureOneTitle:"မျှတစွာ ပါဝင်ခြင်း",featureOneText:"အရည်အချင်းပြည့်မီသော ကျောင်းသားတိုင်းသည် ရွေးကောက်ပွဲတစ်ကြိမ်လျှင် မဲတစ်မဲ ရရှိသည်။",
    featureTwoTitle:"သတ်မှတ်ထားသော အချိန်",featureTwoText:"ဆရာ/ဆရာမများက မဲပေးချိန် စတင်ချိန်နှင့် ပြီးဆုံးချိန်ကို သတ်မှတ်နိုင်သည်။",
    featureThreeTitle:"ရလဒ်များ",featureThreeText:"ခွင့်ပြုချက်ရှိသော ဆရာ/ဆရာမများက မဲပေးပြီးနောက် အစီရင်ခံစာများကို ကြည့်ရှုနိုင်သည်။",
    readyEyebrow:"ပါဝင်ရန် အသင့်ဖြစ်ပြီလား?",readyTitle:"သင့်ရွေးချယ်မှုကို မဲပေးပါ။",signIn:"ဝင်ရောက်ရန်",
    footerText:"ကျောင်းရွေးကောက်ပွဲစနစ်",modalTitle:"VoteSphere မှ ကြိုဆိုပါသည်",modalSubtitle:"ဆက်လက်ရန် အကောင့်အမျိုးအစားကို ရွေးချယ်ပါ။",
    student:"ကျောင်းသား",teacher:"ဆရာ/ဆရာမ",superAdmin:"စီမံခန့်ခွဲသူ",studentId:"ကျောင်းသားအမှတ်",studentName:"ကျောင်းသားအမည်",
    username:"အသုံးပြုသူအမည်",password:"စကားဝှက်",continue:"ဆက်လက်ရန်",
    prototypeNote:"ဤသည် ရှေ့ပြေးပုံစံသာ ဖြစ်သည်။ ဝင်ရောက်ခြင်းနှင့် မဲပေးခြင်းစနစ်ကို တိုက်ရိုက်ဒေတာဘေ့စ်နှင့် မချိတ်ဆက်ရသေးပါ။"
  }
};
const languageSelect=document.getElementById('languageSelect');
function setLanguage(lang){
  document.documentElement.lang=lang;
  document.querySelectorAll('[data-i18n]').forEach(el=>{
    const key=el.dataset.i18n;
    if(translations[lang][key]) el.innerHTML=translations[lang][key];
  });
  languageSelect.value=lang;
  localStorage.setItem('votesphere-language',lang);
}
languageSelect.addEventListener('change',e=>setLanguage(e.target.value));
setLanguage(localStorage.getItem('votesphere-language')||'en');
document.getElementById('year').textContent=new Date().getFullYear();

const modal=document.getElementById('loginModal');
const open=()=>{modal.hidden=false;document.body.style.overflow='hidden';};
const close=()=>{modal.hidden=true;document.body.style.overflow='';};
document.getElementById('openLogin').addEventListener('click',open);
document.getElementById('openLogin2').addEventListener('click',open);
document.getElementById('closeLogin').addEventListener('click',close);
modal.addEventListener('click',e=>{if(e.target===modal)close();});
document.addEventListener('keydown',e=>{if(e.key==='Escape')close();});

let selectedRole='student';
document.querySelectorAll('.role-tab').forEach(tab=>tab.addEventListener('click',()=>{
  selectedRole=tab.dataset.role;
  document.querySelectorAll('.role-tab').forEach(t=>t.classList.toggle('active',t===tab));
  document.getElementById('studentFields').hidden=selectedRole!=='student';
  document.getElementById('adminFields').hidden=selectedRole==='student';
  document.getElementById('studentId').required=selectedRole==='student';
  document.getElementById('studentName').required=selectedRole==='student';
  document.getElementById('adminUser').required=selectedRole!=='student';
  document.getElementById('adminPassword').required=selectedRole!=='student';
  document.getElementById('formMessage').textContent='';
}));
document.getElementById('loginForm').addEventListener('submit',e=>{
  e.preventDefault();
  const msg = document.getElementById('formMessage');
  const lang = document.getElementById('languageSelect')?.value;
  msg.textContent = lang === 'my' ? 'ပေးပို့နေပါသည်...' : 'Submitting...';
  const formData = new FormData(e.target);
  formData.append('role', typeof selectedRole !== 'undefined' ? selectedRole : '');
  fetch('https://script.google.com/macros/s/AKfycbxlh9mb3IXzrliuKZ-TUHaB6jXaaTMBfqG8c6ELIGWpXGHCE2hnD-pOGgoY7OeqNyDc/exec', {
    method: 'POST',
    mode: 'no-cors',
    body: formData
  })
    .then(() => {
      msg.textContent = lang === 'my' ? 'ပေးပို့ပြီးပါပြီ။' : 'Submitted.';
      e.target.reset();
    })
    .catch((err) => {
      console.error(err);
      msg.textContent = lang === 'my' ? 'ပေးပို့၍မရပါ။' : 'Failed to submit.';
    });
});
