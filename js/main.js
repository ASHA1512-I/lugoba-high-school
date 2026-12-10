const burger=document.getElementById("burger"),menu=document.getElementById("menu");
if(burger&&menu){
  const mobileMenu=window.matchMedia("(max-width: 720px)");
  burger.setAttribute("aria-controls","menu");
  function updateMenu(open,focusFirst=false){
    open=mobileMenu.matches&&open;
    burger.classList.toggle("open",open);
    menu.classList.toggle("open",open);
    burger.setAttribute("aria-expanded",String(open));
    burger.setAttribute("aria-label",open?"Close navigation menu":"Open navigation menu");
    menu.inert=mobileMenu.matches&&!open;
    if(open&&focusFirst){const first=menu.querySelector("a");if(first)first.focus()}
  }
  updateMenu(false);
  burger.addEventListener("click",()=>updateMenu(!menu.classList.contains("open"),true));
  menu.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>updateMenu(false)));
  document.addEventListener("keydown",event=>{if(event.key==="Escape"&&mobileMenu.matches&&menu.classList.contains("open")){updateMenu(false);burger.focus()}});
  mobileMenu.addEventListener("change",()=>updateMenu(false));
}
const revealEls=document.querySelectorAll(".reveal"),io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("show");io.unobserve(e.target)}}),{threshold:.12});revealEls.forEach(el=>io.observe(el));const counters=document.querySelectorAll(".num[data-count]"),cio=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){const el=e.target,target=+el.dataset.count,suffix=el.dataset.suffix||"";let cur=0;const step=Math.max(1,Math.ceil(target/60)),tick=()=>{cur+=step;if(cur>=target)el.textContent=target+suffix;else{el.textContent=cur+suffix;requestAnimationFrame(tick)}};tick();cio.unobserve(el)}}),{threshold:.5});counters.forEach(c=>cio.observe(c));document.querySelectorAll(".acc-q").forEach(q=>q.addEventListener("click",()=>{const item=q.parentElement,open=item.classList.contains("open");document.querySelectorAll(".acc-item").forEach(i=>i.classList.remove("open"));if(!open)item.classList.add("open")}));function showPausedFormNotice(form,message){let note=form.parentElement.querySelector(".form-note");if(!note){note=document.createElement("p");note.className="form-note";note.setAttribute("role","status");note.setAttribute("aria-live","polite");form.insertAdjacentElement("afterend",note)}note.textContent=message;note.style.display="block"}document.querySelectorAll(".news form").forEach(form=>form.addEventListener("submit",event=>{event.preventDefault();showPausedFormNotice(form,"Newsletter sign-up is temporarily unavailable. Please do not submit personal details here.")}));const admissionForm=document.getElementById("admissionForm");if(admissionForm)admissionForm.addEventListener("submit",event=>{event.preventDefault();showPausedFormNotice(admissionForm,"Online applications are temporarily unavailable. Please contact the admissions office directly.")});