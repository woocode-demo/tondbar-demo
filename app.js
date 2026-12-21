const q=s=>document.querySelector(s),tabs=q('.tabs'),shot=q('#shot'),viewer=q('dialog');
const views=[
[0,'میز فرمان','تعداد بسته‌های آماده، مقصد سفارش‌ها و روند ارسال را یک‌جا ببینید.'],
[4,'ناوگان','سقف وزن کل بسته و اندازهٔ بزرگ‌ترین ضلع هر کالا را برای هر روش جدا تنظیم کنید.'],
[6,'نقشهٔ پوشش','استان‌های مجاز هر روش را مشخص کنید. پیش از فروش، نرخ یک بستهٔ نمونه را در آزمون تعرفه بسنجید.'],
[3,'تقویم شمسی','روز مورد نظر را باز کنید و رزروها و ظرفیت باقی‌ماندهٔ هر بازه را ببینید.'],
[2,'استودیوی چاپ','اندازهٔ برچسب را با کاغذ چاپگر هماهنگ کنید و جای بارکد و کد QR را پیش از چاپ بررسی کنید.'],
[7,'رهگیری','شمارهٔ سفارش یا کد رهگیری را جست‌وجو کنید. خریدار تاریخچهٔ مرسوله را در برگهٔ فروشگاه می‌بیند.'],
[9,'گزارش‌ها','بازهٔ زمانی را انتخاب کنید و سهم روش‌ها و هزینهٔ ارسال را در آن بازه مقایسه کنید.']];
function selectPanel(id){
 const [,title,txt]=views.find(v=>v[0]===+id);
 for(const btn of tabs.children){const on=btn.dataset.id==id;btn.setAttribute('aria-selected',on);btn.tabIndex=on?0:-1}
 q('#panel').setAttribute('aria-labelledby','tab'+id);
 q('#caption').textContent=title;q('#explain').textContent=txt;
 shot.alt=title;shot.src=id+'.png';shot.classList.remove('swap');void shot.offsetWidth;shot.classList.add('swap');
}
views.forEach(([id,title],i)=>{
 const btn=document.createElement('button');btn.id='tab'+id;btn.dataset.id=id;btn.textContent=title;
 btn.setAttribute('role','tab');btn.setAttribute('aria-controls','panel');btn.onclick=()=>selectPanel(id);
 btn.onkeydown=e=>{if(!['ArrowLeft','ArrowRight'].includes(e.key))return;e.preventDefault();const next=tabs.children[(i+(e.key==='ArrowLeft'?1:-1)+views.length)%views.length];next.focus();next.click()};
 tabs.append(btn);
});
selectPanel(0);
document.querySelectorAll('[data-show]').forEach(el=>el.onclick=e=>{e.preventDefault();selectPanel(el.dataset.show);q('#gallery').scrollIntoView()});
function zoom(src,title){viewer.querySelector('img').src=viewer.querySelector('a').href=src;viewer.querySelector('img').alt=title;viewer.showModal()}
q('#preview').onclick=q('#enlarge').onclick=()=>zoom(shot.src,shot.alt);
document.querySelectorAll('[data-full]').forEach(el=>el.onclick=()=>zoom(el.dataset.full+'.png',el.firstChild.alt));
for(const [size,label] of [['A4','فاکتور فروش با فضای بیشتر برای ردیف‌های سفارش · ۲۱۰ در ۲۹۷ میلی‌متر'],['A5','فاکتور کوچک داخل بسته · ۱۴۸ در ۲۱۰ میلی‌متر'],['A6','برچسب ارسال با فضای نشانی و بارکد · ۱۰۵ در ۱۴۸ میلی‌متر'],['۱۰۰×۱۵۰','برچسب حرارتی با عرض ۱۰۰ و طول ۱۵۰ میلی‌متر'],['۸۰×۱۲۰','برچسب حرارتی باریک با عرض ۸۰ و طول ۱۲۰ میلی‌متر']]){
 const btn=document.createElement('button');btn.textContent=size;btn.onclick=()=>{for(const t of q('#paper').children)t.setAttribute('aria-pressed',t===btn);q('#size').textContent=label};q('#paper').append(btn)
}
q('#paper').children[2].click();
q('#buy').onclick=()=>{if(BUY_URL)location.href=BUY_URL;else{q('#note').hidden=false;q('#note').scrollIntoView()}}
