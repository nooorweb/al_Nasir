const assert=require('node:assert/strict');
const fs=require('node:fs');
const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright');
const base=process.env.WEBSITE_URL||'http://127.0.0.1:3000';
const x=locator=>locator.evaluate(el=>new DOMMatrixReadOnly(getComputedStyle(el).transform).m41);
(async()=>{
 const browser=await chromium.launch({executablePath:process.env.BROWSER_PATH||'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',headless:true});
 try{
  const context=await browser.newContext({viewport:{width:1200,height:900},reducedMotion:'no-preference'});
  const page=await context.newPage(),errors=[];
  page.on('pageerror',error=>errors.push(error.message));
  await page.goto(base,{waitUntil:"domcontentloaded"});
  const region=page.getByRole('region',{name:'Courses carousel'}),track=region.locator('.course-marquee-track');
  await region.scrollIntoViewIfNeeded();await page.mouse.move(5,5);
  const count=await region.locator('.course-card:not([aria-hidden])').count();assert.ok(count>0);
  assert.equal(await region.locator('.course-marquee-group').count(),2);
  const geometry=await track.evaluate(el=>({width:el.getBoundingClientRect().width,groups:[...el.children].map(group=>group.getBoundingClientRect().width)}));
  assert.ok(Math.abs(geometry.groups[0]-geometry.groups[1])<0.5);assert.ok(Math.abs(geometry.width-geometry.groups[0]*2)<0.5);
  const start=await x(track);await page.waitForTimeout(600);assert.ok(await x(track)<start-8,'Carousel must move smoothly to the left');
  await region.hover();await page.waitForTimeout(50);const pausedX=await x(track);await page.waitForTimeout(400);assert.ok(Math.abs(await x(track)-pausedX)<1,'Hover must pause scrolling');
  await page.mouse.move(5,5);
  await page.getByRole('button',{name:'Pause scrolling',exact:true}).click();
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'paused');
  await page.getByRole('button',{name:'Resume scrolling',exact:true}).click();
  assert.equal(await track.evaluate(el=>getComputedStyle(el).animationPlayState),'running');
  const seam=await track.evaluate(async el=>{
   const animation=el.getAnimations()[0],duration=animation.effect.getTiming().duration;
   animation.currentTime=duration-50;await new Promise(requestAnimationFrame);
   const before=el.children[1].firstElementChild.getBoundingClientRect().left;
   animation.currentTime=duration+50;await new Promise(requestAnimationFrame);
   const after=el.children[0].firstElementChild.getBoundingClientRect().left;
   return Math.abs(after-before);
  });
  assert.ok(seam<10,'Infinite loop must reset without a visible jump');
  await track.evaluate(el=>{const animation=el.getAnimations()[0];animation.currentTime=Number(animation.effect.getTiming().duration)-1000;});
  await region.hover();
  await region.locator('.course-marquee-group').nth(1).locator('a').first().click();
  await page.waitForURL(/\/courses\/.+/,{waitUntil:'domcontentloaded'});await page.getByRole('heading',{level:1}).waitFor();
  console.log('PASS: continuous leftward movement, hover/manual pause, seamless reset and duplicate-card navigation.');
  await page.goto(base,{waitUntil:"domcontentloaded"});await region.scrollIntoViewIfNeeded();
  const pause=page.getByRole('button',{name:'Pause scrolling',exact:true});
  await pause.focus();await page.keyboard.press('Tab');
  assert.ok(await page.evaluate(()=>document.activeElement.closest('.course-card')!==null));
  const last=region.locator('.course-card:not([aria-hidden]) a').last();await last.focus();
  const bounds=await last.boundingBox(),area=await region.boundingBox();
  assert.ok(bounds.x>=area.x-1&&bounds.x+bounds.width<=area.x+area.width+1,'Keyboard-focused course must remain visible');
  await page.getByRole('link',{name:'View All Courses',exact:true}).focus();
  assert.equal(await region.evaluate(el=>el.scrollLeft),0);
  await page.getByRole('link',{name:'View All Courses',exact:true}).click();await page.waitForURL('**/courses',{waitUntil:'domcontentloaded'});
  const grid=page.locator('.course-grid');await grid.waitFor();
  assert.equal(await page.locator('.course-marquee').count(),0);assert.equal(await grid.locator('.course-card').count(),count);
  const metrics=await grid.locator('.course-card').first().evaluate(card=>{
   const banner=card.firstElementChild,s=getComputedStyle(card);
   return {radius:s.borderRadius,padding:s.padding,border:s.borderColor,background:s.backgroundColor,bannerHeight:banner.getBoundingClientRect().height,bannerRadius:getComputedStyle(banner).borderRadius};
  });
  assert.deepEqual(metrics,{radius:'16px',padding:'16px',border:'rgb(229, 231, 235)',background:'rgb(255, 255, 255)',bannerHeight:200,bannerRadius:'12px'});
  for(const [width,columns] of [[1440,3],[1024,3],[768,2],[390,1],[320,1]]){
   await page.setViewportSize({width,height:900});
   assert.equal(await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length),columns);
   assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'Grid overflow at '+width);
  }
  await page.setViewportSize({width:1200,height:900});
  await grid.scrollIntoViewIfNeeded();await page.evaluate(()=>window.scrollBy(0,-120));
  if(process.env.SCREENSHOTS){fs.mkdirSync('verification',{recursive:true});const rect=await grid.boundingBox();await page.screenshot({path:'verification/course-card-reference-match.png',clip:{x:rect.x,y:rect.y,width:rect.width,height:480}});}
  await page.getByRole('link',{name:'Back to Home',exact:true}).click();await page.waitForURL(base+'/',{waitUntil:'domcontentloaded'});
  await page.setViewportSize({width:390,height:850});await region.scrollIntoViewIfNeeded();
  const mobileWidth=await region.locator('.course-card').first().evaluate(el=>el.getBoundingClientRect().width);assert.equal(mobileWidth,340);
  assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
  if(process.env.SCREENSHOTS){await page.getByRole('button',{name:'Pause scrolling',exact:true}).click();await track.evaluate(el=>el.getAnimations()[0].currentTime=0);await region.screenshot({path:'verification/course-carousel-mobile.png'});}
  const reduced=await browser.newContext({viewport:{width:390,height:850},reducedMotion:'reduce'}),reducedPage=await reduced.newPage();
  await reducedPage.goto(base,{waitUntil:"domcontentloaded"});const reducedRegion=reducedPage.getByRole('region',{name:'Courses carousel'});await reducedRegion.scrollIntoViewIfNeeded();
  assert.equal(await reducedRegion.locator('.course-marquee-track').evaluate(el=>getComputedStyle(el).animationName),'none');
  assert.equal(await reducedPage.getByRole('button',{name:'Pause scrolling',exact:true}).isVisible(),false);
  assert.equal(await reducedRegion.getByRole('article').count(),count);
  for(const amount of [1,2]){
   const small=await browser.newContext({viewport:{width:1200,height:900}}),p=await small.newPage();
   const response=await small.request.get(base+'/api/courses'),courses=(await response.json()).slice(0,amount);
   await p.route('**/api/courses',route=>route.fulfill({json:courses}));await p.goto(base,{waitUntil:"domcontentloaded"});
   await p.waitForFunction(n=>document.querySelectorAll('.course-marquee .course-card:not([aria-hidden])').length===n,courses.length);
   assert.ok(await p.locator('.course-marquee-group').first().evaluate(el=>el.getBoundingClientRect().width>=el.closest('.course-marquee').clientWidth),'Small catalog must fill the carousel track');
   await small.close();
  }
  const empty=await browser.newContext(),emptyPage=await empty.newPage();
  await emptyPage.route('**/api/courses',route=>route.fulfill({json:[]}));await emptyPage.goto(base,{waitUntil:'domcontentloaded'});
  await emptyPage.getByText('No active courses are currently listed for this option.',{exact:true}).waitFor();
  assert.equal(await emptyPage.locator('.course-marquee').count(),0);
  await empty.close();
  assert.deepEqual(errors,[]);
  console.log('PASS: RTL motion, seamless looping, hover/manual pause, clickable duplicate cards, keyboard access, exact card dimensions, 3/2/1-column static grids, mobile, reduced motion and small catalogs.');
 }finally{await browser.close();}
})().catch(error=>{console.error(error);process.exitCode=1;});
