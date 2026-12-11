(() => {
 const button=document.querySelector('.menu-button'), menu=document.querySelector('.menu'), shade=document.querySelector('.shade'), close=document.querySelector('.close-menu');
 if(!button||!menu||!shade||!close)return;
 function toggle(open){menu.classList.toggle('open',open);shade.classList.toggle('open',open);document.body.classList.toggle('menu-open',open);button.setAttribute('aria-expanded',String(open));menu.setAttribute('aria-hidden',String(!open));menu.inert=!open;if(open)close.focus();else button.focus()}
 menu.inert=true;
 button.addEventListener('click',()=>toggle(true));close.addEventListener('click',()=>toggle(false));shade.addEventListener('click',()=>toggle(false));document.addEventListener('keydown',e=>{if(e.key==='Escape'&&menu.classList.contains('open'))toggle(false);if(e.key==='Tab'&&menu.classList.contains('open')){const focusable=[...menu.querySelectorAll('button,a,summary')].filter(x=>x.getClientRects().length);if(e.shiftKey&&document.activeElement===focusable[0]){e.preventDefault();focusable.at(-1).focus()}else if(!e.shiftKey&&document.activeElement===focusable.at(-1)){e.preventDefault();focusable[0].focus()}}});
})();
