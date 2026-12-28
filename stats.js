// Google Analytics: only on the real site, never for automatic tests or local copies. No plate number is ever sent.
(()=>{
  const ID='G-MM7F36MNBN';
  if(!['scancar.co.il','www.scancar.co.il','stavagababa.github.io'].includes(location.hostname)||navigator.webdriver)return;
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments)};
  gtag('js',new Date());
  gtag('config',ID,{allow_google_signals:false,allow_ad_personalization_signals:false});
  const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+ID;document.head.append(s);
  // which buttons are used (the name of the button only, never what was typed)
  const BUTTONS=[['.claims','claims_click'],['.yad2','yad2_click'],['.reviews','reviews_click'],['.levi','levi_click'],['#share','share_click'],['#cam,#pickCam,#pickPic','photo_click'],['#paste','paste_click']];
  addEventListener('click',e=>{const hit=BUTTONS.find(b=>e.target.closest&&e.target.closest(b[0]));if(hit)gtag('event',hit[1])},true);
})();
