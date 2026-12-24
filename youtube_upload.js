// Загрузка Shorts за ОДИН вызов. Открыть https://studio.youtube.com/channel/UCGV1ALaAFMdrfwsOx3ifg5g/videos/upload?d=ud ,
// выполнить весь файл через javascript_tool, затем без await:
//   window.R='идёт';yt('имя.mp4','Название #shorts',`Описание`,'15:00',25).then(r=>window.R=r,e=>window.R='ERR '+e)
// Через ~100 с прочитать window.R. Видео заранее лежит в ветке video репозитория. Проверено 24.12: работает и со скрытой панелью браузера.
const _p=HTMLMediaElement.prototype.play;HTMLMediaElement.prototype.play=function(){this.muted=true;return _p.call(this)};
window.yt=async(file,title,desc,time,day)=>{
 const W=t=>new Promise(r=>setTimeout(r,t)),U=async(f,n=200)=>{for(let i=0;i<n;i++){const x=f();if(x)return x;await W(500)}throw 'не дождался: '+f};
 const D='ytcp-uploads-dialog ',$=s=>document.querySelector(s),R=n=>$(D+`tp-yt-paper-radio-button[name="${n}"]`),vis=x=>x&&x.offsetParent;
 const b=await(await fetch('https://raw.githubusercontent.com/zttjcf9tyw-lang/moneyfiles-video/video/'+file)).arrayBuffer();
 const inp=await U(()=>$('ytcp-uploads-file-picker input[type=file]')),d=new DataTransfer();d.items.add(new File([b],file,{type:'video/mp4'}));inp.files=d.files;inp.dispatchEvent(new Event('change',{bubbles:true}));
 // без фокуса окна execCommand не печатает, поэтому есть запасной путь через событие input
 const set=async(s,t)=>{const e=await U(()=>$(D+s+' #textbox'));e.focus();getSelection().selectAllChildren(e);document.execCommand('insertText',false,t);await W(600);if(e.innerText.trim().slice(0,15)!==t.slice(0,15)){e.textContent=t;e.dispatchEvent(new InputEvent('input',{bubbles:true,composed:true,inputType:'insertText',data:t}));e.dispatchEvent(new Event('change',{bubbles:true,composed:true}))}await W(1500)};
 await U(()=>$(D+'#title-textarea #textbox')?.innerText.trim());await W(4000);await set('#title-textarea',title);await set('#description-textarea',desc);await W(1500);
 if(!$('ytcp-uploads-dialog').innerText.trim().startsWith(title.slice(0,15)))throw 'название не встало';
 (await U(()=>R('VIDEO_MADE_FOR_KIDS_NOT_MFK'))).click();await W(800);if(!R('VIDEO_HAS_ALTERED_CONTENT_NO')){$(D+'#toggle-button').click();await W(1500)}
 (await U(()=>R('VIDEO_PAID_PRODUCT_PLACEMENT_NO'))).click();(await U(()=>R('VIDEO_HAS_ALTERED_CONTENT_NO'))).click();await W(2500); // с рекламой: VIDEO_PAID_PRODUCT_PLACEMENT_NOTIFY
 for(let i=0;i<3;i++){const n=$(D+'#next-button');if(vis(n)){n.click();await W(2500)}}
 await U(()=>!/Загружено: \d+ %/.test($('ytcp-uploads-dialog').innerText));
 if(!vis($(D+'#datepicker-trigger'))){($(D+'#second-container-expand-button')||$(D+'#schedule-radio-button')).click();await W(2000)}
 if(!$(D+'#datepicker-trigger').innerText.trim().startsWith(day+' ')){$(D+'#datepicker-trigger').click();(await U(()=>[...document.querySelectorAll('.calendar-day')].find(x=>x.innerText.trim()==day&&!x.classList.contains('disabled')&&!x.classList.contains('invisible')),40)).click();await W(1500)}
 const ti=[...document.querySelectorAll(D+'input')].find(i=>/^\d\d?:\d\d$/.test(i.value));ti.focus();ti.select();document.execCommand('insertText',false,time);if(ti.value!==time){Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value').set.call(ti,time);ti.dispatchEvent(new Event('input',{bubbles:true,composed:true}))}
 ti.dispatchEvent(new Event('change',{bubbles:true,composed:true}));ti.dispatchEvent(new KeyboardEvent('keydown',{key:'Enter',keyCode:13,bubbles:true,composed:true}));ti.blur();ti.dispatchEvent(new FocusEvent('blur',{bubbles:true,composed:true}));await W(2000);
 const got=$(D+'#datepicker-trigger').innerText.trim()+' '+ti.value;if(!got.startsWith(day+' ')||ti.value!==time)throw 'дата или время не встали '+got;
 await U(()=>/Проверка завершена|Нарушен/.test($('ytcp-uploads-dialog').innerText),900);const pr=$('ytcp-uploads-dialog').innerText.match(/Проверка завершена[^\n]*|[^\n]*арушен[^\n]*/)?.[0];if(!/не найдено/.test(pr||''))throw 'проверка: '+pr;
 $(D+'#done-button').click();await W(8000);
 return got+' | '+pr+' | '+[...document.querySelectorAll('tp-yt-paper-dialog,ytcp-dialog')].filter(vis).map(x=>x.innerText.replace(/\s+/g,' ').slice(0,200)).join('|')};
