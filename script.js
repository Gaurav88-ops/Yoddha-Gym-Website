// Navbar shadow and back-to-top button
const nav=document.querySelector(".navbar"),topBtn=document.getElementById("topBtn");
window.addEventListener("scroll",()=>{nav.classList.toggle("scrolled",scrollY>40);topBtn.style.display=scrollY>300?"block":"none"});
topBtn.addEventListener("click",()=>window.scrollTo({top:0,behavior:"smooth"}));

// Reveal animations
const items=document.querySelectorAll(".reveal");
if("IntersectionObserver" in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.12});items.forEach(el=>io.observe(el))}
else{items.forEach(el=>el.classList.add("show"))}

// Close mobile menu after navigation
document.querySelectorAll(".navbar .nav-link").forEach(a=>a.addEventListener("click",()=>{const m=document.getElementById("menu");if(m.classList.contains("show"))bootstrap.Collapse.getOrCreateInstance(m).hide()}));

// Plan buttons take visitors to the enquiry form and prefill subject
document.querySelectorAll(".choose").forEach(btn=>btn.addEventListener("click",()=>{document.getElementById("subject").value=btn.dataset.plan+" Membership Enquiry";document.getElementById("contact").scrollIntoView({behavior:"smooth"})}));

// EmailJS setup: replace all three values with credentials from your EmailJS account.
const EMAILJS_PUBLIC_KEY="YOUR_PUBLIC_KEY";
const EMAILJS_SERVICE_ID="YOUR_SERVICE_ID";
const EMAILJS_TEMPLATE_ID="YOUR_TEMPLATE_ID";
const form=document.getElementById("contactForm"),status=document.getElementById("formStatus");
form.addEventListener("submit",async e=>{
 e.preventDefault();if(!form.reportValidity())return;
 const ready=[EMAILJS_PUBLIC_KEY,EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID].every(v=>v&&!v.startsWith("YOUR_"));
 if(!ready||!window.emailjs){status.textContent="Form validation successful. Add your EmailJS keys in script.js to enable email delivery.";status.style.color="#a15c00";return}
 try{emailjs.init({publicKey:EMAILJS_PUBLIC_KEY});status.textContent="Sending...";await emailjs.sendForm(EMAILJS_SERVICE_ID,EMAILJS_TEMPLATE_ID,form);status.textContent="Thank you! Your message has been sent.";status.style.color="green";form.reset()}
 catch(err){console.error(err);status.textContent="Message could not be sent. Please check your EmailJS settings.";status.style.color="red"}
});
document.getElementById("year").textContent=new Date().getFullYear();
