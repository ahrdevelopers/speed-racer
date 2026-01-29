////////////////////////////////////////////////////////////
// MAIN
////////////////////////////////////////////////////////////
var stageW=768;
var stageH=1024;
var contentW = 576;
var contentH = 900;

var initialized = false; 
var adShown = "no";

function initGDApi(){ // invoke this function to initialize api
	console.log("--TRY---");
	if(!initialized){ // Api will be initialized once, so preroll is shown once either
	   
	var settings = {
		gameId: "14246e5aca0d4bfa8a8d5607c63deb7b",
		userId: "617D97FE-96DF-46B4-AE9C-7A3A35A00AE3-s1",
		resumeGame: resumeGame,
		pauseGame: pauseGame,
					
		onInit: function (data) {
			initialized = true;
				console.log("GD API initialized");
				console.log("--------");
						
					},
				
					onError: function (data) {
						console.log("Error:",data);
						initMain(); // init main game
					}
				};
				(function(i,s,o,g,r,a,m){
					i['GameDistribution']=r;i[r]=i[r]||function(){(i[r].q=i[r].q||[]).push(arguments)};i[r].l=1*new Date();a=s.createElement(o);m=s.getElementsByTagName(o)[0];a.async=1;a.src=g;m.parentNode.insertBefore(a, m);
				})(window, document, 'script', '//html5.api.gamedistribution.com/libs/gd/api.js', 'gdApi');
       
				gdApi(settings);
				
				function resumeGame() {
					console.log("Resume game");
					initMain(); // init main game
					myAdShow();
				}

				function pauseGame() {
					console.log("Pause game");
				}  

	}
		
}
		
function myAdShow() {
	console.log("AdShown: "+adShown);
   if(adShown=="no") {
		toggleMute(true);
		console.log("Show preroll ad");
		adShown="yes";
		gdApi.showBanner();
		}
	else {
		console.log("Banner closed ");
		toggleMute(false);
	}
}

/*!
 * 
 * START BUILD GAME - This is the function that runs build game
 * 
 */
function initMain(){
	if(!$.browser.mobile || !isTablet){
		$('#canvasHolder').show();	
	}
	
	initGameCanvas(stageW,stageH);
	buildGameCanvas();
	buildGameButton();
	
	playSoundLoop('musicGame');
	setSoundVolume('soundEngine', 0);
	
	goPage('main');
	resizeCanvas();
}

var windowW=windowH=0;
var scalePercent=0;
var offset = {x:0, y:0, left:0, top:0};

/*!
 * 
 * GAME RESIZE - This is the function that runs to resize and centralize the game
 * 
 */
function resizeGameFunc(){
	setTimeout(function() {
		$('.mobileRotate').css('left', checkContentWidth($('.mobileRotate')));
		$('.mobileRotate').css('top', checkContentHeight($('.mobileRotate')));
		
		windowW = window.innerWidth;
		windowH = window.innerHeight;
		
		scalePercent = windowW/contentW;
		if((contentH*scalePercent)>windowH){
			scalePercent = windowH/contentH;
		}
		
		scalePercent = scalePercent > 1 ? 1 : scalePercent;
		
		if(windowW > stageW && windowH > stageH){
			if(windowW > stageW){
				scalePercent = windowW/stageW;
				if((stageH*scalePercent)>windowH){
					scalePercent = windowH/stageH;
				}	
			}
		}
		
		var newCanvasW = ((stageW)*scalePercent);
		var newCanvasH = ((stageH)*scalePercent);
		
		offset.left = 0;
		offset.top = 0;
		
		if(newCanvasW > windowW){
			offset.left = -((newCanvasW) - windowW);
		}else{
			offset.left = windowW - (newCanvasW);
		}
		
		if(newCanvasH > windowH){
			offset.top = -((newCanvasH) - windowH);
		}else{
			offset.top = windowH - (newCanvasH);	
		}
		
		offset.x = 0;
		offset.y = 0;
		
		if(offset.left < 0){
			offset.x = Math.abs((offset.left/scalePercent)/2);
		}
		if(offset.top < 0){
			offset.y = Math.abs((offset.top/scalePercent)/2);
		}
		
		$('canvas').css('width', newCanvasW);
		$('canvas').css('height', newCanvasH);
		
		$('canvas').css('left', (offset.left/2));
		$('canvas').css('top', (offset.top/2));
		
		$(window).scrollTop(0);
		
		resizeCanvas();
	}, 100);	
}