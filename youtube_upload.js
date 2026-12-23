// Загрузка Shorts за ОДИН вызов. Открыть https://studio.youtube.com/channel/UCGV1ALaAFMdrfwsOx3ifg5g/videos/upload?d=ud ,
// выполнить весь файл через javascript_tool, затем запустить без await:
//   yt('stupnya_v1.mp4','Название #shorts',`Описание`,'15:00').then(r=>window.R=r,e=>window.R='ERR '+e)
// Через ~90 с прочитать window.R. Скриншоты и клики мышью не нужны. Видео заранее лежит в ветке video этого репозитория.
// Дата: открыт календарь, выбирается сегодняшнее число (day можно передать последним аргументом). Проверено вживую всё, кроме блока «дата» и финального клика скриптом.
window.yt=async(file,title,desc,time,day=new Date().getDate())=>{
 const W=t=>new Promise(r=>setTimeout(r,t)),U=async(f,n=160)=>{for(let i=0;i<n;i++){const x=f();if(x)return x;await W(500)}throw 'не дождался: '+f};
 const D='ytcp-uploads-dialog ',$=s=>document.querySelector(s),R=n=>$(D+`tp-yt-paper-radio-button[name="${n}"]`);
 const b=await(await fetch('https://raw.githubusercontent.com/zttjcf9tyw-lang/moneyfiles-video/video/'+file)).arrayBuffer();
 const inp=await U(()=>$('ytcp-uploads-file-picker input[type=file]')),d=new DataTransfer();d.items.add(new File([b],file,{type:'video/mp4'}));inp.files=d.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 const set=async(s,t)=>{const e=await U(()=>$(D+s+' #textbox'));e.focus();getSelection().selectAllChildren(e);document.execCommand('insertText',false,t);await W(1200)};
 await U(()=>$(D+'#title-textarea #textbox')?.innerText.trim());await W(4000);await set('#title-textarea',title);await set('#description-textarea',desc);
 (await U(()=>R('VIDEO_MADE_FOR_KIDS_NOT_MFK'))).click();await W(800);if(!R('VIDEO_HAS_ALTERED_CONTENT_NO')){$(D+'#toggle-button').click();await W(1500)}
 (await U(()=>R('VIDEO_PAID_PRODUCT_PLACEMENT_NO'))).click();(await U(()=>R('VIDEO_HAS_ALTERED_CONTENT_NO'))).click();await W(2500); // с рекламой в видео: VIDEO_PAID_PRODUCT_PLACEMENT_NOTIFY
 for(let i=0;i<3;i++){$(D+'#next-button').click();await W(2200)}
 await U(()=>!/Загружено: \d+ %/.test($('ytcp-uploads-dialog').innerText));
 ($(D+'#second-container-expand-button')||$(D+'#schedule-radio-button')).click();await W(1500);
 $(D+'#datepicker-trigger').click();await W(1200);
 const c=[...document.querySelectorAll('.calendar-day')].find(x=>x.innerText.trim()==day&&!x.classList.contains('disabled')&&!x.classList.contains('invisible'));if(!c)throw 'нет дня в календаре';c.click();await W(1500);
 const ti=[...document.querySelectorAll(D+'input')].find(i=>/^\d\d?:\d\d$/.test(i.value));ti.focus();ti.select();document.execCommand('insertText',false,time);ti.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',keyCode:13,bubbles:true}));ti.blur();await W(1200);
 const got=[$(D+'#datepicker-trigger').innerText.trim(),ti.value];if(ti.value!==time)throw 'время не встало '+got;
 $(D+'#done-button').click();await W(4000);const ok=[...document.querySelectorAll('ytcp-button,button')].find(x=>x.innerText.trim()==='OK'&&x.offsetParent);if(ok)ok.click();await W(5000);
 return [...document.querySelectorAll('tp-yt-paper-dialog,ytcp-dialog')].filter(x=>x.offsetParent).map(x=>x.innerText.slice(0,300)).join('|')||String(got)};
