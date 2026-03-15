var isAnExitEvent ="no";
var companyid1 ;
var sitename1  ;
var emailid1 ;
var firstname1 ;
var lastname1 ="ordercaptureexit";
var lastnameoriginal ="nwlawrence";
var ordertotal1 ;
var orderid1 ;
var eventtype1 ;
var clickedOnSurvey ="no";
var companyid0 ;
var sitename0  ;
var emailid0 ;
var firstname0 ;
var lastname0 ="ordercaptureexit";
var ordertotal0 ;
var orderid0 ;
var eventtype0 ;
var lastnamecheck;
var surveyactivated="no";
var eventtypeforsurveycheck="test";
var actioninitiated ="test";
var submitclicked ="no";
var alreadyShownGlobal;
var exitEventId ="notset";
var nwcurrencySymbols ={"USD":"$", "INR":"&#8377;","ILS":"&#8362;"}
var wonSegment;
var tictactoewon =false;
var deckWon =false;
var scrambleWon =false;
var rockPaperScissorsWon =false;



function detectURLs(message) {
	var urlRegex = /(((https?:\/\/)|(www\.))[^\s]+)/g;
	return message.match(urlRegex)
  }
  function initiateScratchCardProvider(fgvalue,winmessage)
	{
		//console.log("fgvalue is ",fgvalue);
		

		nw$('#nwscratchpromo,#mobilenwscratchpromo').html('');
		//alert("fgvalue "+fgvalue);
		if(fgvalue ==undefined)
			fgvalue = 'https://neowauk.com/marketing/assets/img/surveyblue.png';
		//console.log("goinat to cal scratchpag is ",nw$('#nwscratchpromo').html());	
		nw$('#nwscratchpromo,#mobilenwscratchpromo').wScratchPad({
    	size        : 70,       
		height:'200px',
    	bg:  'https://www.neowauk.com/WebSiteEventManager/pages/img/nwlogotextimage.png',
    	realtime    : true, 
		//offerContent    : 'hrlo how are u', 
		offerContent    : winmessage, 
    	fg: fgvalue,
    	//'cursor': 'url("http://jennamolby.com/scratch-and-win/images/coin1.png") 5 5, default',
 		});
	}
function functionOne(s,callback){
    // do some asynchronus work 
    callback();
}  
function inImageLoadCheck(stringobject,callback){
    // do some asynchronus work 
	preLoadScratch(stringobject,function(){	
	//console.log("insider inimageloadcheck");
	loadScriptfb("https://www.neowauk.com/EventProvider/jquery/svg.js", function () {
		//console.log("..spinfontstyle",spinfontstyle);
		
			if(!nw$("#temp"+stringobject.eventidrendered).find(".minimizeinmobile").length) 
			{
			//	console.log("insider imagenot present");
					
				

				callback();

				}
		
	});	
     nw$("#temp"+stringobject.eventidrendered).find(".minimizeinmobile").each(function(){
	 let inImageUrl = nw$(this).css("background-image");
	// console.log(inImageUrl);
	 inImageUrl =inImageUrl.replace('url("','');
	 inImageUrl =inImageUrl.replace('")','');
	 nw$.ajax({
		type: 'HEAD',
		url:inImageUrl,
		}).done(function(data, status, jqXHR){
   			//console.log('image present');
			   nw$img = nw$('<img>').attr('src', inImageUrl).on('load', function( response, status, xhr ) {
				//console.log(status);
				//console.log(" in imageloaded");
				callback();
			 });	   
			//rendernwbox(data);
		}).fail(function (msg) {
		console.log('image not present');
		callback();
		}).always(function (msg) {
		//console.log('ALWAYS');
	});
	
	});	

    //callback();
});
} 

function preLoadScratch(stringobject,callback)
{
	if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="scratchandwin")
	{
		var fgimage = nw$("#nwscratchpromo").attr("fgimage");
		//console.log("fgimageurl1 ",fgimage);
		//var imgPath = "https://www.neowauk.com/WebSiteEventManager/pages/img/sun-tornado1.png";
		var imgPath = fgimage;
		nw$.getScript( "//www.neowauk.com/EventProvider/scratchcardprovider.js", function() {
		nw$('<img src="'+ imgPath +'">').load(function() {
		//	console.log("..inpreload scratch...");
			/*initiateScratchCardProvider(fgimage,stringobject.scratchandwinmessage);
			nw$("#nwscratchpromo").attr("align","left");
			nw$("#nwscratchpromo").show();
			console.log("..inpreload scratch call bacl...");*/
			callback();
			});	
		});	

	}
	else
	{
		callback();
	}
}
function qimageLoadCheck(stringobject,seperateMobileDesignFromJava,isMobile,callback){

if(!isMobile.matches|| seperateMobileDesignFromJava!="yes")
		nw$("#temp"+stringobject.eventidrendered).html(stringobject.displayonpagecode.split("\\").join(""));
	else
	nw$("#temp"+stringobject.eventidrendered).html(stringobject.displayonpagecodemobile.split("\\").join(""));

	nw$("#temp"+stringobject.eventidrendered).find("#questionpic").css("background",'url('+stringobject.qImageUrl+')');
	nw$("#temp"+stringobject.eventidrendered).find("#questionpic").css("background-size","100% 100%");
	nw$("#temp"+stringobject.eventidrendered).find("#questionpic").html("").css("resize","none");

	nw$("temp#"+stringobject.eventidrendered).find("#questionpic").css("background",'url('+stringobject.qImageUrl+')');
	nw$("temp#"+stringobject.eventidrendered).find("#questionpic").css("background-size","100% 100%");
	nw$("temp#"+stringobject.eventidrendered).find("#questionpic").html("").css("resize","none");
	
	inImageLoadCheck(stringobject,function(){
		//console.log("stringobject.qImageUrl..",stringobject.qImageUrl);	
		if(stringobject.qImageUrl==undefined||stringobject.qImageUrl==''||stringobject.qImageUrl.indexOf('src=null')!=-1)
		{
			if(nw$("#temp"+stringobject.eventidrendered).html()!='')
				nw$("#"+stringobject.eventidrendered).html(nw$("#temp"+stringobject.eventidrendered).html());
			//console.log("no q image");
			nw$("#temp"+stringobject.eventidrendered).html('');
			callback();
		}
		else
		{
			nw$.ajax({
				type: 'HEAD',
				url:stringobject.qImageUrl,
				}).done(function(data, status, jqXHR){
					  // console.log('qimage present');
					   nw$img = nw$('<img>').attr('src', stringobject.qImageUrl).on('load', function() {
						//console.log("ss",nw$("#temp"+stringobject.eventidrendered).html());
						//nw$("#temp"+stringobject.eventidrendered).html('hwllow how are u');
						//console.log("qimageload completed");
						setTimeout(function(){
							//nw$("#temp"+stringobject.eventidrendered).html('');
							if(nw$("#temp"+stringobject.eventidrendered).html()!='')
								nw$("#"+stringobject.eventidrendered).html(nw$("#temp"+stringobject.eventidrendered).html());
							nw$("#temp"+stringobject.eventidrendered).html('');
							callback();
							},1);
						});
				}).fail(function (msg) {
					//console.log('image not present');
					setTimeout(function(){
					//nw$("#temp"+stringobject.eventidrendered).html('');
					if(nw$("#temp"+stringobject.eventidrendered).html()!='')
						nw$("#"+stringobject.eventidrendered).html(nw$("#temp"+stringobject.eventidrendered).html());
					nw$("#temp"+stringobject.eventidrendered).html('');
					callback();
					},1);
					//callback();
				}).always(function (msg) {
				//console.log('ALWAYS');
			});
			
			var randomNum = Math.round(Math.random() * 10000);
			var oImg=new Image;
			//oImg.src=stringobject.qImageUrl+"?rand="+randomNum;
			//oImg.onload=function(){console.log('Image succesfully loaded!',stringobject.qImageUrl);
			//nw$(".nwimageholder").onload=function(){console.log('Image succesfully loaded!',stringobject.qImageUrl);

			//console.log("here...");
			
		}
	});	
}

  function preloadNwImages(stringObj,htmlContent)
  {
	  /*var image = nw$('<img />').attr('src', imgUrl).attr('id','nwpreloadimage').hide();	
	  //image.id= "preloadneowauk";
	  nw$('#luckybox').append(image);
	  console.log("imag uel",imgUrl);
	  image.onload = function() {
		  console.log($(this).attr('src') + ' - done!');
	  return true;	
	  }*/
	nw$('#luckybox').append(htmlContent.split("\\").join(""));

 		nw$('#luckybox').find(".minimizeinmobile").each(function(){
		  //console.log(nw$(this).html());
	  	});
	 	nw$('#luckybox').html();
  
	if(stringObj.qImageUrl!=undefined)
	{
	  	
		
		var randomNum = Math.round(Math.random() * 10000);
	  	var oImg=new Image;
	  	oImg.src=stringObj.qImageUrl+"?rand="+randomNum;
	  	oImg.onload=function(){console.log('Image succesfully loaded!',stringObj.qImageUrl)
			setTimeout(function(){
					rendernwbox(stringObj)
				},1000);
		}
		oImg.onerror=function(){console.log('No network connection or image is not available.');
		rendernwbox(stringObj);
		}
	}
	else
	{
		rendernwbox(stringObj);
	}	
	  
  }
  
function idleCheck()  
{
	nw$(function(){
		idleTimer = null;
	  idleState = false;
	  idleWait = definedIdleTime; // user defined seconds
	
	  nw$("#welcome").hide();
	  nw$('*').bind('mousemove keydown scroll click', function () {
		clearTimeout(idleTimer);
		  if (idleState === true) {
		   console.log("in idle");
		   nw$("#"+exitEventId).css("display","block");
			nw$("#"+exitEventId).addClass("modalDialog");
			nw$("#"+exitEventId).attr("align","center");
			//document.getElementById(exitEventId).classList.add('modalDialog');
			//∂document.getElementById(exitEventId).setAttribute("align","center");
			nw$("#"+exitEventId).css("left","0%");
			nw$("#"+exitEventId).css('position',"");
			//nw$("#"+stringobject.eventidrendered).find("#nwwrapper").css('position',"");
			//nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css('position',"");
			nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated","yes");
		  }
	
		idleState = false;
		idleTimer = setTimeout(function () {
	
			idleState = true;
		}, idleWait);
	  });
	  nw$("body").trigger("mousemove keydown scroll click");
	});
	
}
function preloadSingleImage(imgUrl)
{
	/*var image = nw$('<img />').attr('src', imgUrl).attr('id','nwpreloadimage').hide();	
	//image.id= "preloadneowauk";
	nw$('#luckybox').append(image);
	console.log("imag uel",imgUrl);
	image.onload = function() {
        console.log($(this).attr('src') + ' - done!');
	return true;	
    }*/

	var randomNum = Math.round(Math.random() * 10000);
	var oImg=new Image;
	oImg.src=imgUrl+"?rand="+randomNum;
	oImg.onload=function(){console.log('Image succesfully loaded!')}
	oImg.onerror=function(){console.log('No network connection or image is not available.')}	
	
}  
function preloadImages(innerHTML)
{
	/*var fragment = document.createElement('div');
	
	fragment.innerHTML = innerHTML;
	fragment.style.display="none";
	fragment.id ="tempLuck"*/
	//nw$('#luckybox').append(innerHTML);
	//console.log(innerHTML);
	var imageUrlsInPop = detectURLs(innerHTML);
	console.log("imageUrlsInPop..",imageUrlsInPop);
	nw$( imageUrlsInPop).each(function() {
		console.log("loading imges");
		//var imageUrl = nw$(this).css("background-image").replace(/(url\(|\)|'|")/gi, '');
		//var image = nw$('<img />').attr('src', imageUrl).hide();
	});
	//nw$('#luckybox').html();
}

var my_scroll1 = (function(){ // A functions thats checks the speed of scrolling
	 var last_position, new_position, timer, delta, delay = 50; 
	 function clear() {
	     last_position = null;
	     delta = 0;
	 }

	 clear();
	 return function(){
	     new_position = window.scrollY;
	     if ( last_position != null ){
	         delta = new_position -  last_position;
	     }
	     last_position = new_position;
	     clearTimeout(timer);
	     timer = setTimeout(clear, delay);
	     return delta;
	 };
	 })();
var nwjqueryloaded ="no";
var shown = "no";
loadScriptfb("https://www.neowauk.com/EventProvider/jquery/nwjquery.js", function () {
	var xaxis=0;
	var yaxis=0;  
	
	var moveup="no";
	var d  =  nw$(window).scrollTop();
	nw$(document).mousemove(function(event){
    d  =  nw$(window).scrollTop();
    if(yaxis>event.pageY)
       moveup ="yes";
     xaxis=event.pageX;
     yaxis=event.pageY; 
 });
 var isMobileForExit = window.matchMedia("only screen and (max-width: 760px)");
 //console.log(" is mobile for exit",isMobileForExit);
 if(isMobileForExit)
 	if(isMobileForExit.matches)
 		nw$(document).on('scroll', myScrollSpeedFunction );
 
  	nw$(window).mouseleave(function() {
  		var browserurl= window.location.href;
	 	//console.log("exit for ",exitEventId,nw$('#json-storeobj-'+exitEventId).data("json").isAnExitEventFromJava) ;
   
		if(!nw$('#json-storeobj-'+exitEventId).data("json"))
			return true;
		//if((yaxis-d) < 55 && moveup == "yes" && browserurl.indexOf("finishorder.php") == -1 && nw$('#json-storeobj-'+exitEventId).data("json").isAnExitEventFromJava =="Y" && nw$("#json-storeobj-"+exitEventId).attr("data-surveyactivated")=="no")
		if((yaxis-d) < 55 && (moveup == "yes" ||moveup == "no") && browserurl.indexOf("finishorder.php") == -1 && nw$('#json-storeobj-'+exitEventId).data("json").isAnExitEventFromJava =="Y" && nw$("#json-storeobj-"+exitEventId).attr("data-surveyactivated")=="no")
   		{
	   		console.log("exit leave2");
 			if( shown =="no" )         
    		{
    	 		//console.log("going to show1a");
    	 		//console.log("eventtypeforsurveycheck--"+eventtypeforsurveycheck);
    	 		//if(window.location.href.indexOf('52.220.172.255')!=-1)
				document.getElementById("luckybox").style.display='block';
				nw$("#"+exitEventId).css("display","block");
				shown="yes";
				// document.getElementById(stringobject.eventidrendered).classList.add('modalDialog');
				//document.getElementById(stringobject.eventidrendered).setAttribute("align","center");
				nw$("#"+exitEventId).addClass('modalDialog');
				nw$("#"+exitEventId).attr('align','center');
				nw$("#"+exitEventId).css("left","0%");
				nw$("#"+exitEventId).css('position','');
				//console.log("activated value",nw$('#json-storeobj-'+exitEventId).attr("data-surveyactivated"));
				nw$("#json-storeobj-"+exitEventId).attr("data-surveyactivated","yes");
				//console.log("activated value",nw$('#json-storeobj-'+exitEventId).attr("data-surveyactivated"));
				

				//nw$("#"+stringobject.eventidrendered).css("left","0%");
				//nw$("#"+stringobject.eventidrendered).css('position',"");
				//nw$("#"+stringobject.eventidrendered).find("#nwwrapper").css('position',"");
				//nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css('position',"");
				// nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated","yes");
		 
				if(eventtypeforsurveycheck=='survey')
					surveyactivated="yes";
				var rockcookie  = getCookie("bq123");
				var rocksitename  = rockcookie  +"kidi"+"rocknshop-survey";
				if (rockcookie  =='')
				{
					setCookie("bq123", Math.random(), "90",sitename);
				}
				if(document.getElementById('luckybox').innerHTML!='')
				{
					fetcheventforexittrack(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,orderid1,eventtype1);
				}
       		}
    	}
    	curposition  =yaxis ;
    });
 });   

 function showTimerClock(timepassed)
 {
	 //console.log("timepassed.. in show time clock-----sss-">+timepassed);
	 clearInterval(xTime);
	 var now = new Date().getTime();
	// console.log("Now Time------>"+timepassed);
	 //var  countDownDate   = parseInt(now) + parseInt(timepassed) ;
	 var  countDownDate   = parseInt(timepassed) ;
	 //console.log("countdowndaate------>"+countDownDate);
	 xTime = setInterval(function() {
		const totalSeconds = Math.floor(timepassed / 1000);
  const totalMinutes = Math.floor(totalSeconds / 60);
  const totalHours = Math.floor(totalMinutes / 60);
  const daysremaining = Math.floor(totalHours / 24);
	 // Get todays date and time
		 var now = new Date().getTime();
		 distance = countDownDate - now;
		 //console.log("distance is ",distance);
		 days = Math.floor(distance / (1000 * 60 * 60 * 24));
		 //console.log("days is ",days);
		 //console.log("daysremaining is ",daysremaining);
		 hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		 minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
		 seconds = Math.floor((distance % (1000 * 60)) / 1000);
	 nw$(".days").html(days);
	 nw$(".hours").html(hours);
	 nw$(".minutes").html(minutes);
	 nw$(".seconds").html(seconds);
		 // If the count down is finished, write some text 
		 if (distance < 0) {
		 clearInterval(xTime);
		 if(document.getElementById("timerText")!=null)
		 {
			document.getElementById("timerText").innerHTML = "";
		 }	
		 	
		 }
	 }, 1000);
	//document.getElementById("parktimer").style.display="none";
		
 }

var xTime = "";
function showNewTimer(timepassed)
{
	//console.log("timepassed.."+timepassed);
	clearInterval(xTime);
	var  countDownDate   = new Date(new Date().getTime() + timepassed) ;
	xTime = setInterval(function() {
	// Get todays date and time
		var now = new Date().getTime();
		var distance = countDownDate - now;
		var days = Math.floor(distance / (1000 * 60 * 60 * 24));
		var hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
		var minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
		var seconds = Math.floor((distance % (1000 * 60)) / 1000);
		if(document.getElementById("timerText")!=null)
			document.getElementById("timerText").innerHTML = days +"<span class=timerClass style=margin-left:2px;font-size:12px;>Days </span>" + ":" + hours +"<span class=timerClass >Hours </span>"+ ":"
		+ minutes +"<span class=timerClass >Minutes </span>" + ":" + seconds +"<span class=timerClass >Seconds </span>";
		// If the count down is finished, write some text 
		if (distance < 0) {
			clearInterval(xTime);
			document.getElementById("timerText").innerHTML = "EXPIRED";
		}
	}, 1000);
	}

var urlcalled = "";
var urlforcheckout="test";
var urlcalledforcloseaction = "";
var urlforcheckoutforcloseaction="test";
           
function JSONscriptRequest(fullUrl) {
	// REST request path
    this.fullUrl = fullUrl; 
    // Keep IE from caching requests
    //this.noCacheIE = '&noCacheIE=' + (new Date()).getTime();
    // Get the DOM location to put the script tag
    this.headLoc = document.getElementsByTagName("head").item(0);
    // Generate a unique script tag id
    this.scriptId = 'JscriptId' + JSONscriptRequest.scriptCounter++;
}

// Static script ID counter
JSONscriptRequest.scriptCounter = 1;

var url1="test";
var x ="nothing";
var y ="nothing";
var z ="nothing";
var displayonpagerun ="false"

// buildScriptTag method
//
JSONscriptRequest.prototype.buildScriptTag = function () {
	// Create the script tag
    this.scriptObj = document.createElement("script");
    // Add script object attributes
    this.scriptObj.setAttribute("type", "text/javascript");
    this.scriptObj.setAttribute("charset", "utf-8");
    this.scriptObj.setAttribute("src", this.fullUrl );
    this.scriptObj.setAttribute("id", this.scriptId);        
}
 
// removeScriptTag method
// 
JSONscriptRequest.prototype.removeScriptTag = function () {
    // Destroy the script tag
    this.headLoc.removeChild(this.scriptObj);  
}

// addScriptTag method
//
JSONscriptRequest.prototype.addScriptTag = function () {
    // Create the script tag
    this.headLoc.appendChild(this.scriptObj);
}

//a master function to handle what comes in and request information appropriately

// getDataFromServer function taken from file below
// prepare the remote script
function getDataFromServer(id,url1) 
{
    var bObj = new JSONscriptRequest(url1); 
    // Build the dynamic script tag
    bObj.buildScriptTag(); 
    // Add the script tag to the page
    bObj.addScriptTag();
    return false;
} 

function loadScript(src)
{
	var script = document.createElement("script");   
	script.type = "text/javascript";     
	document.getElementsByTagName("head")[0].appendChild(script);      
	script.src = src;
}

/*nw$( "#answerbox" ).change(function() {
  console.log( "inside " );
});*/

function closeluck(popid,passedValue) {
	var isMobile = window.matchMedia("only screen and (max-width: 760px)");
	if(!isMobile.matches && isAnExitEvent !="yes")	{
		if(document.getElementById('spindiv')!=null)     
			document.getElementById('spindiv').style.display='none';
	}
	//adding animate
	nw$("#"+popid).css("transition","none");
	nw$("#"+popid).fadeOut("slow");
	//nw$("#"+popid).css("width","0px");
	
	/*if(presentationTypeFromJava=='sidepanelright' ||presentationTypeFromJava=='sidepanelleft')
	{
		nw$("#"+popid).fadeOut("slow");
		nw$("#"+popid).css("width","0px");
	}
	else
	{
		nw$("#"+popid).css("transition","none");
		nw$("#"+popid).fadeOut("slow");
	}*/
	nw$("#loadingtransparentcover").css("display","none");
	if(document.getElementById('mobileParent')!=null )
		document.getElementById('mobileParent').style.display='none';
	if(isAnExitEvent =="yes")
	{
		document.getElementById('luckybox').innerHTML="";
		document.getElementById('luckybox').removeAttribute("class");
	}
	//commenting temperorily on 2/3/2025
	/*if(passedValue=="engaged")
		executeevent("surveyoptionclick",nw$("#"+popid));*/
	fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,eventIdForClose,"closeaction");
	//added on 11-5-2019 to temp hide the tab after close as the behavious is inconsistent
	actioninitiated = "closepop";
}  

var onreview ="no";
var eventIdForClose ="0";

function isEmailValid(emailCaptured){
var validEmailRegEx = /^[A-Z0-9_'%=+!`#~$*?^{}&|-]+([\.][A-Z0-9_'%=+!`#~$*?^{}&|-]+)*@[A-Z0-9-]+(\.[A-Z0-9-]+)+$/i
var isEmailValid = validEmailRegEx.test(emailCaptured);
return isEmailValid ;
}

function findspaceforsurvey(waitimagehtvalue) {   
	var divhtpx= divTagContent.style.height;
	var length =divhtpx.length-2;
	var divht =divhtpx.substr(0,length);
	imgHeight =waitimagehtvalue;
	imgHeight =parseInt(imgHeight);
	var topspace =parseInt(divht/2)-parseInt(imgHeight/2);
	divTagContent.setAttribute("align","center");
	document.getElementById("wtimage").style.marginTop=topspace+"px";
	document.getElementById("divButton").style.visibility="hidden";
	return true;
}

var answerinaction="test";
function doNothingForClick()
{
	console.log("do nothing for click");
}
function fetchnextforsurveyreview(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype,answerselected,waitimagevalue,waitimagehtvalue) {
	//console.log("in fect next3");
	
	if(answerinaction== answerselected)
		return false;
	answerinaction = answerselected;
	//alert("..answerselected"+answerselected);
	//console.log("anseer seleced is..",answerselected);
	let positionofq = answerselected.indexOf("q");
	let selectedEventId = answerselected.substr("0",positionofq);
	var answerhtml = "test";
	if(nw$("#"+selectedEventId).find("#answerselected").length!=0)
	var ansHtml=	nw$("#"+selectedEventId).find("#answerselected").html();
	//console.log("in fect ansHtml2",ansHtml);

	//if(ansHtml.indexOf("surveytext")!=-1)
	/*if(nw$("#"+selectedEventId).find("#answerbox").length)
	{
		nw$(".submitbuttonwrap").css("display","block");
		if(ansHtml.indexOf("surveytext")!=-1)
			return false;
	}*/
	if(nw$("#"+selectedEventId).find("#answerbox").length!=0)
	{
		var textareavalue = nw$("#"+selectedEventId).find("#answerbox").val();
	}
	//console.log("in fect next2");
	clickedOnSurvey ="yes";
	var res = answerselected.split("zy");
	
	if(nw$("#nwwrapper").find('.answerareaboxwrap').length==0 && nw$("#mobilenwwrapper").find('.answerareaboxwrap').length ==0)
	{
		ans = res[0];
		answerchange(ans,"surveyoptionclick");
	}
	//console.log("in fect next3");
	nw$("#nwwrapper").css("verticalAlign","middle");
	//console.log("preentationtypefromjava is",presentationTypeFromJava);
	if(nw$("#"+answerselected).html().indexOf("surveytext")!=-1)
	{
		nw$(".submitbuttonwrap").css("display","block");
		
			return false;	
	}
	
	if(presentationTypeFromJava=="modalpopup"&& nw$(".previewwidget").length==0)
	{
		nw$("#"+selectedEventId+">#wrapperforpop >#nwwrapper,#"+selectedEventId+">#wrapperforpop >#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		//nw$("#"+selectedEventId+">#wrapperforpop >#nwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		//nw$("#"+selectedEventId+">#wrapperforpop >#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	}
	else
	{
		nw$("#"+selectedEventId+">#nwwrapper,#"+selectedEventId+">#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		nw$(".previewwidget").find('.nwspinner').css("left","46%");
	}
	if(presentationTypeFromJava=="inpage" )
		nw$("#nwwrapper").find(".nwspinner").css("position","relative").css("top","50%").css("width","80px").css("left","47%");	
	//console.log("..the answer is--"+ans);
	
	var actualanswer =res[0];
	var nextq =res[1];
	//console.log("in fect next4");
	if(document.getElementById("answerbox")!=null)
	{
		console.log("The Final answer selected "+answerselected);
	}	
	ordertotal =ordertotal+"@2"+answerselected;
	var questionidvalue = currentQuestionId;
	ordertotal =ordertotal+"@2"+questionidvalue; 
	//console.log("order total value",ordertotal);

	
	//added on 10292019
	//console.log("document.getElementById-"+document.getElementById("answerbox"));
	//console.log("in fect next5");
	//if(document.getElementById("answerbox")!=null)
	if(nw$("#"+selectedEventId).find("#answerbox").length)
	{
		ordertotal =ordertotal +"@2"+textareavalue ;
		console.log("inside if loop vala--"+textareavalue);
	}	
	//console.log("textarea val--"+ordertotal);
	//console.log("ordertotal.ssdef"+ordertotal);
	//added on 10142019
	if(answerselected.indexOf("closenwpop")!=-1)
	{
		//nw$("#luckybox").css("display" ,"none");
		closeluck(selectedEventId,"engaged");
		return false;
	}
	if(answerselected.indexOf("last")!=-1)
		executeeventwithtimeoutforsurvey("surveyoptionclick",waitimagehtvalue,ans,selectedEventId);
	else	
		if(window.location.href.indexOf('previewfromneowauk')!=-1)
		{	
			fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,'beforeCheckout');
		}
		else
		{
			fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,selectedEventId);
			//fetcheventforreviewforsurvey(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype);
		}	
}
function fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {
	sitename1  =sitename;
	companyid1  =companyid;
	emailid1 =emailid;
	firstname1 = firstname;
	ordertotal1 = ordertotal;
	orderid1 =orderid;
	eventtype1 =eventtype;   	
	if(emailid=="")
		emailid =' ';
	if(firstname=="")
		firstname=' ';
	if(lastname=='')
		lastname=' ';
	if(ordertotal=='')
		ordertotal=' ';
	if(orderid=='')
		orderid=' ';	
	if(firstname=='Guest'||firstname=='print')
		firstname=' ';	
	
	if (getCookie("bq123")=='')
	{
		 setCookie("bq123", Math.random(), "90",sitename);
	}
	if(window.location.href.indexOf('previewfromneowauk')==-1)
		sitename = getCookie("bq123")+"kidi"+sitename;
	if(window.location.href.indexOf('previewfromneowauk')!=-1)
	{
		lastname = lastname+"~*12";
	}
	var currentpageurl =location.href;
	currentpageurl =currentpageurl.split("http://").join("");
	currentpageurl =currentpageurl.split("https://").join("");
	currentpageurl =currentpageurl .split("/").join("n1w9");
	//added on 12192014 to replace the ? smybmol
	currentpageurl =currentpageurl .split("?").join("n1w8");
	lastname=lastname+"~"+currentpageurl;
	var number ="squestionvalue";
	orderid =orderid+"@d"+number;
	//console.log("number="+number);
	lastname = lastname+"~*surveysecond";
	//console.log("the eventype is.. "+eventtype);
	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplay" ;
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
	if (window.XMLHttpRequest) {
		   req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
	   req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalue+"$"+ Math.random() ;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	//script.src = checkurl;
	script.src =url1;
	//console.log("The url called is "+checkurl);
	document.body.appendChild(script);
	urlcalled = checkurl;
	urlforcheckout =  url1;
		
	//added for multiple calling starts
	if(x=="nothing")
		x= url1;
	else if(y=="nothing")
		y=url1;
	else
		z=url1;
	//added for multiple calling ends
	
}

function fetcheventforcheckout(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {

	//console.log("going to load jquery-local");
	loadScriptfb("https://www.neowauk.com/EventProvider/jquery/nwjquery.js", function () {
		
	//console.log("in simply123456-abcd");
	sitename1  =sitename;
	companyid1  =companyid;
	emailid1 =emailid;
	firstname1 = firstname;
	ordertotal1 = ordertotal;
	orderid1 =orderid;
	eventtype1 =eventtype;   	
	sitename0  =sitename;
	companyid0  =companyid;
	emailid0 =emailid;
	firstname0 = firstname;
	ordertotal0 = ordertotal;
	orderid0 =orderid;
	eventtype0 =eventtype; 

	if(window.location.href.indexOf('previewfromneowauk')!=-1)
	{
		var previewWarning = document.createElement('div');
		
		if(window.location.href.indexOf('WebSiteEventManager')!=-1)
			previewWarning.innerHTML ="<div class=previewloading style=z-index:999999;position:fixed;top:300px;left:470px;background-color:black;color:white;padding:10px;>Loading the preview...</div>";
		else
			previewWarning.innerHTML ="<div class=previewloading style=z-index:999999;position:fixed;top:300px;left:600px;background-color:black;color:white;padding:10px;>Loading the preview...</div>";

			document.body.appendChild(previewWarning);
		//fetcheventforreview(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype);
		fetcheventforreview(companyid,sitename,"neowauk@gmail.com","Admin","Team","100","1111","beforeCheckout");
		return false;
	}

	if(emailid=="")
	emailid =' ';
	if(firstname=="")
	firstname=' ';
	if(lastname=='')
	lastname=' ';
	if(ordertotal=='')
	ordertotal=' ';
	if(orderid=='')
	orderid=' ';	
	if(firstname=='Guest'||firstname=='print')
		firstname=' ';	

	if (getCookie("bq123")=='')
	{
		setCookie("bq123", Math.random(), "90",sitename);
	}
	sitename = getCookie("bq123")+"kidi"+sitename;
	var currentpageurl =location.href;
	currentpageurl =currentpageurl.split("http://").join("");
	currentpageurl =currentpageurl.split("https://").join("");
	currentpageurl =currentpageurl .split("/").join("n1w9");
	//added on 12192014 to replace the ? smybmol
	currentpageurl =currentpageurl .split("?").join("n1w8");
	lastname=lastname+"~"+currentpageurl;
	var number ="squestionvalue";
	orderid =orderid+"@d"+number;
	lastnameoriginal=lastname;
	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplay" ;
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
	if (window.XMLHttpRequest) {
	req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
	req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalue+"$"+ Math.random() ;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = checkurl;
	document.body.appendChild(script);
	urlcalled = checkurl;
	});	
}


var obp = 0;
var  durationinwebsite= 0;
var  spinfontsize= 18;
var  spinwheelsize= 112;
var  wheelBorderColor= "lightgrey";
var  dormanttime= 0;
var  spinfontstyle= "arial";
var  spinfontcolor= "black";
var tabContent =" t";
var popupHorizontalPosition =" t";
var tabHorizontalPosition =" t";
var isAnExitEventFromJava = "";
var eventIdFromJava ="";
var eventCategoryFromJava ="";
var selectedevent;
var minimizeFactorFromJava ="1";

function checkfordisplay(stringObjList)
{
	//console.log("here");
	obp = stringObjList;
	//console.log("obp..",obp);
	//obp.forEach(processsCheckForrDisplay);
	var i;
	for (var key in obp) {
		processsCheckForDisplay(obp[key],key);
	}
}

var definedIdleTime = "notdefined";
function checkString(string) {
    return /^[0-9]*$/.test(string);
}

function processsCheckForDisplay(stringObj,key) {
	var newDiv  =document.createElement("div");
	newDiv.id ="json-store"+key;
	document.body.appendChild(newDiv);
	newDiv.id ="json-store"+key;
	nw$("#json-store"+key).attr("data-json",JSON.stringify(stringObj));
	if(exitEventId=="notset");
		nw$("#json-store"+key).attr("data-surveyactivated","no");
	selectedevent = stringObj.selectedeventid;
	eventIdFromJava = stringObj.selectedeventid;
	minimizeFactorFromJava = stringObj.minimizefactor;
	seperateMobileDesignFromJava = stringObj.seperatemobiledesign;
	var  shownonceflag = stringObj.shownonceflag;
	var  eventEngagedAlready= stringObj.eventEngagedAlready;
	var  couponreminderflag= stringObj.couponreminderflag;
	var  couponremindermessage= stringObj.couponremindermessage;
	//alreadyShownGlobal = shownonceflag;
	durationinwebsite= stringObj.durationinwebsite;
	spinfontsize= stringObj.spinfontsize;
	spinwheelsize= stringObj.spinwheelsize;
	spinfontstyle= stringObj.spinfontstyle;
	spinfontcolor= stringObj.spinfontcolor;
	wheelBorderColor= stringObj.wheelBorderColor;
	dormanttime= stringObj.dormanttime;
	tabContent= stringObj.tabContent;
	popupHorizontalPosition  =stringObj.popupHorizontalPosition 
	tabHorizontalPosition  =stringObj.tabHorizontalPosition 
	if(popupHorizontalPosition !=undefined)
		popupHorizontalPosition  = popupHorizontalPosition.replace("px","");
	if(tabHorizontalPosition  !=undefined)
		tabHorizontalPosition  = tabHorizontalPosition.replace("px","");
	isAnExitEventFromJava = stringObj.isAnExitEventFromJava;
	//console.log("...stringObj.idleTime..",stringObj.idletime);
	definedIdleTime = stringObj.idletime;
	if(checkString(definedIdleTime))
	definedIdleTime = definedIdleTime*100*60;
	//console.log("definedIdleTime..",definedIdleTime);


	//change below in Java side
	/*if(nw$.isNumeric(stringObj.idletime))
	{
		nw$("#json-store"+key).data("json").isAnExitEventFromJava ="Y";
		isAnExitEventFromJava="Y";
		
	}*/	
	if(tabContent!="")
		stringObj.eventName= tabContent;
	eventIdForClose =selectedevent ;
	eventCategoryFromJava =stringObj.eventcategory;
	

	if(selectedevent == '0')
	{
		console.log("the selected event is" +selectedevent );
	}
	else
	{
		let y = document.createElement('div');

		if(document.getElementById("offerbutton")==null)
			document.body.appendChild(y);
		y.id="tabholder";
		nw$("#tabholder").css("display","none");
		//y.innerHTML = "<a  class = 'animated shake'  style=bottom:30x;left:20px;display:block;position:fixed;z-index:999999; href=javascript:checkfordisplayretrigger();><span class=myButton id=myButton style=box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143); display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 20px; font-weight: bold; padding: 13px 76px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;>Check it Out</span></a>";
		var isMobile = window.matchMedia("only screen and (max-width: 760px)");
		var ma = document.createElement('div');
		ma.id = "couponreminderdiv";
		//ma.innerHTML ="<a id ='reminderbutton'  class = 'snackbarofferbutton' style=bottom:40px;left:50px;display:none;position:fixed;z-index:.5; href=javascript:checkfordisplayretrigger();><span class=myButton id=myButton style='box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143); display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; padding: 13px 10px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+couponremindermessage+"&nbsp;<span id =spindiv style=display:none;color:#fff;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></span></a>";
		ma.innerHTML ="<div style=margin-top:7px; >"+couponremindermessage+"&nbsp;<span id =closereminder ></span></div>";
		if(!isMobile.matches && stringObj.isAnExitEventFromJava!="Y" && stringObj.tabModeFromJava!="nothing")
		{
			if(tabContent!="")
			{
				if(stringObj.tabModeFromJava=='toprightribbon')
						y.innerHTML ="<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'corner-ribbon top-right sticky blue' style=background:transparent;z-index:9999;right:-40px;width:120px;top:10px;text-align:center;max-height:50px; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"'));><div class=myButton1 id=myButton1 style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px;*/ cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+" style=display:none;color:grey;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";
				else if(stringObj.tabModeFromJava=='rightsidebar')
						y.innerHTML ="<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'sticky-container' style=z-index:9999; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><div class=myButton id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px;*/ cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none;display:inline-block; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+" style=display:none;color:grey;margin-top:6px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";
				else if(stringObj.tabModeFromJava=='leftsidebar')
						y.innerHTML ="<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'sticky-container-left' style=z-index:9999; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><div class=myButton id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px;*/ cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none; display:inline-block;text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+" style=display:none;color:grey;margin-top:6px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";

				else
				{
					//y.innerHTML+="<a id ='offerbutton'  class = 'snackbarofferbutton' style=bottom:40px;left:50px;display:none;position:fixed;z-index:.5; href=javascript:checkfordisplayretrigger();><span class=myButton1 id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143);*/ display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; padding: 13px 10px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv style=display:none;color:grey;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></span></a>";
					if(nw$("#tabholder").html().indexOf(stringObj.selectedeventid)==-1)
						nw$("#tabholder").append("<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'snackbarofferbutton' style=bottom:40px;left:50px;position:fixed;z-index:.5; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><span class=myButton1 id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143);*/ display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; padding: 13px 10px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+ " style=display:none;color:grey;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></span></a></div>");
				}	
			}
			else
			{
				if(stringObj.tabModeFromJava=='toprightribbon')
						y.innerHTML+= "<a id =id ='tab"+stringObj.selectedeventid+"'  class = 'corner-ribbon top-right sticky blue' style=z-index:9999;right:-40px;width:120px;top:10px;text-align:center;max-height:50px; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"'));><div class=myButton id=myButton style='box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+ " style=display:none;color:#fff;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";
				else if(stringObj.tabModeFromJava=='rightsidebar')
						y.innerHTML+="<a id =id ='tab"+stringObj.selectedeventid+"' class = 'sticky-container' style=z-index:9999; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><div class=myButton id=myButton style='box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none;display:inline-block text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+ " style=display:none;color:#fff;margin-top:5px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";
				else if(stringObj.tabModeFromJava=='leftsidebar')
						y.innerHTML ="<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'sticky-container-left' style=z-index:9999; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><div class=myButton id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px;*/ cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; max-height:50px;line-height:2; text-decoration: none;display:inline-block; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+" style=display:none;color:grey;margin-top:5px;float:right; class='ld ld-ring ld-spin'></span></div></a></div>";

				else
				{
					if(y.innerHTML.indexOf(stringObj.selectedeventid)==-1)
						y.innerHTML += "<a id =id ='tab"+stringObj.selectedeventid+"'  class = 'snackbarofferbutton' style=bottom:40px;left:50px;display:none;position:fixed;z-index:.5; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"'));><span class=myButton id=myButton style='box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143); display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; padding: 13px 10px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+ " style=display:none;color:#fff;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></span></a>";
				}	
			}
		}
		//console.log("mobile tab mode is..->",stringObj.mobileTabModeFromJava);
		// if(isMobile.matches && stringObj.isAnExitEventFromJava!="Y" && stringObj.tabModeFromJava!="nothing")
		//{
		//	if(tabContent!="")
		//	{
		//		if(nw$("#tabholder").html().indexOf(stringObj.selectedeventid)==-1)
		//				nw$("#tabholder").append("<div><a id ='tab"+stringObj.selectedeventid+"'  class = 'snackbarofferbutton' style=bottom:40px;left:50px;position:fixed;z-index:.5; href=javascript:checkfordisplayretrigger('"+stringObj.selectedeventid+"');><span class=myButton1 id=myButton style='/*box-shadow: rgb(39, 104, 115) 0px 10px 27px -7px; background-color: rgb(89, 155, 179); border-radius: 3px; border: 1px solid rgb(41, 102, 143);*/ display: inline-block; cursor: pointer; color: rgb(255, 255, 255); font-family: Arial; font-size: 12px; font-weight: bold; padding: 13px 10px; text-decoration: none; text-shadow: rgb(61, 118, 138) -23px 0px 31px;'>"+stringObj.eventName+"&nbsp;<span id =spindiv"+stringObj.selectedeventid+ " style=display:none;color:grey;margin-top:2px;float:right; class='ld ld-ring ld-spin'></span></span></a></div>");
		//}
		//}
		if(stringObj.isAnExitEventFromJava=="Y" && window.location.href.indexOf('previewfromneowauk')!=-1)
		{
			var exitEventNotify = document.createElement('div');
			//exitEventNotify.innerHTML ="<div id=exiteventnotification style=z-index:99999;position:fixed;top:100px;left:1000px;background-color:black;color:white;padding:10px;>Please note that, 'On Exit trigger' will start working, when you activate the event on your website </div>";
			document.body.appendChild(exitEventNotify);
		}
		if(tabHorizontalPosition  !='' && stringObj.tabModeFromJava=='slideup')
		{		
			tabHorizontalPosition   = stringObj.tabHorizontalPosition.split("px").join("") +"%";
			nw$("#tab"+stringObj.selectedeventid).css("left",tabHorizontalPosition);
		}
		if(!isMobile.matches)
		{
			if(document.getElementById("couponreminderdiv")==null)
			{
				document.body.appendChild(ma);
				document.getElementById("couponreminderdiv").classList.add("reminder");
				document.getElementById("couponreminderdiv").style.display ="none";
			}
		}
		/*console.log("eventEngagedAlready--",eventEngagedAlready);
		console.log("couponreminderflag--",couponreminderflag);
		console.log("stringObj.alreadytriedflag--",stringObj.alreadytriedflag);*/
		if(eventEngagedAlready==true && couponreminderflag =="yes" && document.getElementById("couponreminderdiv")!=null && stringObj.alreadytriedflag!="false")
		{
			document.getElementById("couponreminderdiv").style.display="block";
			document.getElementById('offerbutton').style.visibility="hidden";
		}
	//commented temperorily
	//document.body.appendChild(z);
	}
	 //changed for testing by j
	var alreadytriedflag = stringObj.alreadytriedflag;
	if (alreadytriedflag=="false")
	{
		// var url1 = "http://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"&"+ Math.random() ;
		if (window.XMLHttpRequest) {
			req = new XMLHttpRequest();
		} else if (window.ActiveXObject) {
			req = new ActiveXObject("Microsoft.XMLHTTP");
		}
		
		url1 =url1.replace("undefined", stringObj.selectedeventid);		
		url1 =url1.replace("beforecheckoutid", stringObj.selectedeventid);
		url1 =url1.replace("aftercheckoutid", stringObj.selectedeventid);
		
		var script = document.createElement("script");                
		script.type = "text/javascript";
		script.language = "javascript";
		script.src = url1;
		document.body.appendChild(script);
		url1=url1.replace(selectedevent,"undefined");
	}
	else
	{
		if (isAnExitEvent !="yes")   
		{
			console.log("duraition in webste",durationinwebsite);
			var timetoshow = dormanttime-durationinwebsite;
			if(timetoshow<0)
				timetoshow=0;
			
			alreadyShownGlobal =alreadytriedflag;
			if(alreadyShownGlobal=="true")
				timetoshow=0;
		//added on 11-5-2019 to temp hide the tab asfter close as the behavious is inconsistent
		console.log("time to show",timetoshow);
			if(actioninitiated != "closepop")
			{
				setTimeout(function(){	if(document.getElementById('tabholder')!=null)
				document.getElementById('tabholder').style.display='block';},timetoshow*1000);
			}
		}
	}
}
	

 //added from india on 06052016
 function checkfordisplayretrigger(selectedEventId)
 {
	
	ans="test";
	nw$("#offerbutton").fadeOut(6000);
	nw$("#tab"+selectedEventId).fadeOut(6000);
	if(presentationTypeFromJava=='sidepanelright' ||presentationTypeFromJava=='sidepanelleft')
	{
		nw$("#"+selectedEventId).css("width","0px");
		nw$("#"+selectedEventId).css("transition","");
	}
		nw$("#spindiv"+selectedEventId).css("display","inline");
	repeat ="yes";
	var stringObj =obp;
	var selectedevent = selectedEventId;
	eventIdForClose = selectedevent ;
	if(selectedevent == '0')
	{
		console.log("the selected event2 is" +selectedevent );
	}
	
    var alreadytriedflag = stringObj.alreadytriedflag;
    alreadyShownGlobal = alreadytriedflag;
	 if (window.XMLHttpRequest) {
		req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	url1 =url1.replace("undefined", selectedevent);
	url1 =url1.replace("beforecheckoutid", selectedevent);
	url1 =url1.replace("aftercheckoutid", selectedevent);
	url1 =url1.replace("closeaction",selectedevent );
	//console.log("url1--"+url1);
	if(clickedOnSurvey=="yes")
	{
		fetcheventforcheckout(companyid0,sitename0,emailid0,firstname0,"surveyretrigger",ordertotal0,orderid0,eventtype0)
		//fetcheventforreview(companyid1,sitename1,"neowauk@gmail.com","Admin","Team","100","1111","beforeCheckout");
		return true;
	}
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = url1;
	document.body.appendChild(script);
	url1 =url1.replace(selectedevent,"undefined" );
}
 
var imgHeight;
var imgWidth;

 function findspace(waitimagehtvalue) {
   	var divhtpx= divTagContent.style.height;
   	var length =divhtpx.length-2;
    var divht =divhtpx.substr(0,length);
    imgHeight =waitimagehtvalue;
    imgHeight =parseInt(imgHeight);
   	var topspace =parseInt(divht/2)-parseInt(imgHeight/2);
   	divTagContent.setAttribute("align","center");
    document.getElementById("wtimage").style.marginTop=topspace+"px";
    document.getElementById("divButton").style.visibility="hidden";
    setTimeout( "executeevent()",1000);   
   	return true;
}

 function callback(){
	 setTimeout("show()", 10000);
	 return true;
}

var divTagContent;
 

function executespinwheel(waitimagevalue,waitimagehtvalue,answer,selectedEventId)
{
	//console.log("in spin and wheel");
	//console.log("submitclick",submitclicked);
	//console.log("selectedEventId",selectedEventId);
	if(selectedEventId===undefined)
		return false;
	/*if(nw$("#execbuttontext").css("cursor")!="pointer")
	{
		console.log("trigger from edit page");
		return false;
	}*/
	//console.log("vala",nw$("#"+selectedEventId).find("#answerbox").length);
	if(submitclicked=="yes")
		return false;
	submitclicked="yes";
	//console.log("valb",nw$("#"+selectedEventId).find("#answerbox").length);
	if(nw$("#"+selectedEventId).find("#answerbox").length==1)
	{
		//console.log("val",nw$("#"+selectedEventId).find("#answerbox").val());
		if(nw$("#"+selectedEventId).find("#answerbox").val()=="")
		{
			//comented for shopifyplus customer parfum
			console.log("empty email field..");			
			nw$("#"+selectedEventId).find("#answerbox").addClass("myGlower");
			window.setInterval(function() {  
			nw$("#"+selectedEventId).find("#answerbox").toggleClass('active');
			}, 1000);
			submitclicked ="no";
			//console.log("going to return false");
			return false;
			
		}
		else
		{	
			if (!isEmailValid(nw$("#"+selectedEventId).find("#answerbox").val()))
			{
				nw$("#"+selectedEventId).find("#answerbox").addClass("myGlower");
			window.setInterval(function() {  
			nw$("#"+selectedEventId).find("#answerbox").toggleClass('active');
			}, 1000);
			submitclicked ="no";
			return false;
			}
			//if(!nw$("#"+selectedEventId).find("#confirmcheckboxfield").checked)
			console.log(!nw$("#"+selectedEventId).find("#confirmcheckboxfield").find('input').is(":checked"));
			if(nw$("#"+selectedEventId).find("#confirmcheckboxfield").length)
			{
				if(!nw$("#"+selectedEventId).find("#confirmcheckboxfield").find('input').is(":checked"))
				{
					console.log("not checked..");
					nw$("#"+selectedEventId).find("#confirmcheckboxfield").addClass("myGlower");
					nw$("#"+selectedEventId).find("#confirmcheckboxfield").addClass("active");
					submitclicked="no";
					return false;	

				}
			}
		}
	}
	if(nw$("#"+selectedEventId).find("#mobileanswerbox").length)
	{
		//console.log(nw$("#"+selectedEventId).find("#mobileanswerbox").val());
		if(nw$("#"+selectedEventId).find("#mobileanswerbox").val()=="")
		{
			//comented for shopifyplus customer 
			console.log("empty email field in mobile..");
			$("#"+selectedEventId).find("#mobileanswerbox").addClass("myGlower");
			window.setInterval(function() {  
			nw$("#"+selectedEventId).find("#mobileanswerbox").toggleClass('active');
			}, 1000);
			submitclicked ="no";
			return false;
		}
		else
		{	
			if (!isEmailValid(nw$("#"+selectedEventId).find("#mobileanswerbox").val()))
			{
				nw$("#"+selectedEventId).find("#mobileanswerbox").addClass("myGlower");
				window.setInterval(function() {  
				nw$("#"+selectedEventId).find("#mobileanswerbox").toggleClass('active');
				}, 1000);
				submitclicked ="no";
				return false;
			}
			console.log(!nw$("#"+selectedEventId).find("#mobileconfirmcheckboxfield").find('input').is(":checked"));
			if(nw$("#"+selectedEventId).find("#mobileconfirmcheckboxfield").length)
			{
				if(!nw$("#"+selectedEventId).find("#mobileconfirmcheckboxfield").find('input').is(":checked"))
				{
					console.log("not checked..");
					nw$("#"+selectedEventId).find("#mobileconfirmcheckboxfield").addClass("myGlower");
					nw$("#"+selectedEventId).find("#mobileconfirmcheckboxfield").addClass("active");
					submitclicked="no";
					return false;	

				}
			}	
		}
	}	
	wheelSpinning =false;   
	startSpinNw();
	answerchange(answer);
}

function executeeventwithtimeoutforsurvey(waitimagevalue,waitimagehtvalue,answer,selectedEventId)
{	   
    //console.log("debudding survey");  
    executeevent("surveyoptionclick",nw$("#"+selectedEventId));
}


function  executeeventwithtimeout(waitimagevalue,waitimagehtvalue,answer,selectedEventId)
{
	console.log("selectedEventId.ssss.....->",selectedEventId);
	if(selectedEventId===undefined)
	return false;
	if (nw$("#"+selectedEventId).find(".nwtictactoeboard").length && !tictactoewon)
		return false;
	if(nw$("#"+selectedEventId).find(".deck").length && !deckWon)	
		return false;
	if(nw$("#"+selectedEventId).find(".nwrpssection").length && !rockPaperScissorsWon)	
		return false;
	if(nw$("#"+selectedEventId).find(".nwwordscramblesection ").length && !scrambleWon)	
		return false;
	if(selectedEventId==undefined)
		return false;
	if(submitclicked=="yes")
	{	
		console.log("Inside submit clicked check..");
		return false;
	}	
	submitclicked ="yes"; 
	   answerchange(answer);
	
	console.log("selectedEventId..12",selectedEventId);
	nw$("#"+selectedEventId).find("#answerbox").keyup(function() {
	nw$("#"+selectedEventId).find("#answerbox").removeClass("myGlower");
	nw$("#"+selectedEventId).find("#answerbox").addClass("active");
	});
	console.log("waitimagevalue..",waitimagevalue);
	if(waitimagevalue!="surveyoptionclick")
	{
		console.log("answerbox lengh.",nw$("#"+selectedEventId).find("#answerbox").length);
		if(nw$("#"+selectedEventId).find("#answerbox").length)
		{
			console.log(nw$("#"+selectedEventId).find("#answerbox").val());
			
			if(nw$("#"+selectedEventId).find("#answerbox").val()=="")
			{
				nw$("#"+selectedEventId).find("#answerbox").addClass("myGlower");
				window.setInterval(function() {  
				nw$("#"+selectedEventId).find("#answerbox").toggleClass('active');
				}, 1000);
				submitclicked ="no";
				return false;
			}
			else
			{	
				if (!isEmailValid(nw$("#"+selectedEventId).find("#answerbox").val()))
				{
					nw$("#"+selectedEventId).find("#answerbox").addClass("myGlower");
				window.setInterval(function() {  
				nw$("#"+selectedEventId).find("#answerbox").toggleClass('active');
				}, 1000);
				submitclicked ="no";
				return false;
				}
				if(nw$("#"+selectedEventId).find("#confirmcheckboxfield").length)
                {
					console.log(!nw$("#"+selectedEventId).find("#confirmcheckboxfield").find('input').is(":checked"));
					if(!nw$("#"+selectedEventId).find("#confirmcheckboxfield").find('input').is(":checked"))
					{
						nw$("#"+selectedEventId).find("#confirmcheckboxfield").addClass("active");
						return false;	

					}
				}	
			}
		}
	
	}
	
	if(nw$("#"+selectedEventId).find("#mobileanswerbox").length)
	{
		console.log(nw$("#"+selectedEventId).find("#mobileanswerbox").val());
		if(nw$("#"+selectedEventId).find("#mobileanswerbox").val()=="")
		{
			nw$("#"+selectedEventId).find("#mobileanswerbox").addClass("myGlower");
			window.setInterval(function() {  
			nw$("#"+selectedEventId).find("#mobileanswerbox").toggleClass('active');
			}, 1000);
			submitclicked ="no";
			return false;
		}
		else
		{	
			if (!isEmailValid(nw$("#"+selectedEventId).find("#mobileanswerbox").val()))
			{
				nw$("#"+selectedEventId).find("#mobileanswerbox").addClass("myGlower");
				window.setInterval(function() {  
				nw$("#"+selectedEventId).find("#mobileanswerbox").toggleClass('active');
				}, 1000);
				submitclicked ="no";
				return false;
			}
		}
	}
	if(nw$("#"+selectedEventId).find("#execbuttontext").length)
		var newDesign =true;
	nw$("#"+selectedEventId).find("#textinbutton").html("");
	nw$("#"+selectedEventId).find("#mobiletextinbutton").html("");
	nw$("#"+selectedEventId).find("#neowaukemailbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	nw$("#"+selectedEventId).find("#mobileneowaukemailbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	console.log("waitimage2--"+waitimagevalue);
	//if(nw$("#"+selectedEventId).find("#neowaukemailbutton")==null && nw$("#"+selectedEventId).find("#neowaukemailbutton")==null)
	if(nw$("#"+selectedEventId).find("#neowaukemailbutton").length==0 )
	{
		//console.log("no evenit..");
		//nw$("#"+selectedEventId).innerHTML+= "<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: absolute;top: 50%;left:45%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;left:40%;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>";
	//document.getElementById("nwwrapper").innerHTML+= "<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: absolute;top: 50%;left:45%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;left:40%;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>";
		//nw$("#"+selectedEventId+">#nwwrapper,#"+selectedEventId+">#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		nw$("#"+selectedEventId).find("#nwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		nw$("#"+selectedEventId).find("#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		
	}
	if(newDesign)
	{
		nw$("#"+selectedEventId).find(".nwspinner").css("top","27%");
		nw$("#"+selectedEventId).find(".nwspinner").css("transform","none");
	}
	if(presentationTypeFromJava=="inpage" )
		nw$("#nwwrapper").find(".nwspinner").css("position","fixed").css("top","50%").css("width","80px").css("left","50%");	


		console.log("loaded111");
		// Using an anonymous function
		setTimeout(function() {
		executeevent('test',nw$("#"+selectedEventId));
		}, 1000);

		//setTimeout( "executeevent('test',nw$("+selectedEventId+"))",1000);
	
}

function executeevent(valuepassed,selectedEventIdPassed) {
	console.log("selectedEventIdPassed.."+selectedEventIdPassed);
	var firstnamevalue =firstNameFromJava;
	firstnamevalue = "neowauk";
	var lastnamevalue = lastNameFromJava;
	var companyidvalue = companyid1;
	var sitenamevalue = siteNameFromJava;
	console.log("email id1--",emailid1);
	var emailidvalue = "neowauk@gmail.com";
	var ordertotalvalue = orderTotalFromJava;
	var orderidvalue = orderIdFromJava;
	var questionidvalue = currentQuestionId; 
	var customerfirstnamevalue = "";
	var customerlastnamevalue="";
	var customerphonenumbervalue ="";
	eventtypevalue = nw$(selectedEventIdPassed).attr("id");
	console.log("eventtypevalue..",eventtypevalue);
	
	/*if(window.location.href.indexOf('previewfromneowauk')!=-1)
		eventtypevalue ="beforecheckout";*/
	
	if(window.location.href.indexOf('previewfromneowauk')!=-1)
	{
		lastnamevalue = lastnamevalue+"~*12";
	}	

	var answerboxvalue = ans;
	if(nw$(selectedEventIdPassed).find("#answerbox").length!=0)
		answerboxvalue=nw$(selectedEventIdPassed).find("#answerbox").val();
	if(nw$(selectedEventIdPassed).find("#mobileanswerbox").length!=0)
		answerboxvalue=nw$(selectedEventIdPassed).find("#mobileanswerbox").val();
	if(nw$(selectedEventIdPassed).find("#firstnameanswerbox").length!=0)
		customerfirstnamevalue=nw$(selectedEventIdPassed).find("#firstnameanswerbox").val();
	if(nw$(selectedEventIdPassed).find("#mobilefirstnameanswerbox").length!=0)
		customerfirstnamevalue=nw$(selectedEventIdPassed).find("#mobileanswerbox").val();	
	if(nw$(selectedEventIdPassed).find("#lastnameanswerbox").length!=0)
		customerlastnamevalue=nw$(selectedEventIdPassed).find("#lastnameanswerbox").val();
	if(nw$(selectedEventIdPassed).find("#mobilelastnameanswerbox").length!=0)
		customerlastnamevalue=nw$(selectedEventIdPassed).find("#mobilelastnameanswerbox").val();
	if(nw$(selectedEventIdPassed).find("#phonenumberanswerbox").length!=0)
		customerphonenumbervalue=nw$(selectedEventIdPassed).find("#phonenumberanswerbox").val();
	if(nw$(selectedEventIdPassed).find("#mobilephonenumberanswerbox").length!=0)
		customerphonenumbervalue=nw$(selectedEventIdPassed).find("#mobilephonenumberanswerbox").val();	
			
	var  methodexecute = displayresultonpage
	//var  pagevalueexecute= "execute$"+companyidvalue+"$"+sitenamevalue+"$"+emailidvalue+"$"+ firstnamevalue+"$"+lastnamevalue+"$"+ordertotalvalue+"$"+orderidvalue+"$"+eventtypevalue+"$"+answerboxvalue+"$"+questionidvalue;
	var  pagevalueexecute= "execute$"+companyid1+"$"+sitename1+"$"+emailid1+"$"+ firstname1+"$"+lastname1+"$"+ordertotal1+"$"+orderid1+"$"+eventtype1+"$"+answerboxvalue+"$"+currentQuestionId;
	var url1 = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalueexecute;
	if (window.XMLHttpRequest) {
		req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	methodexecute = displayonpage;
	pagevalueexecute="execute$"+companyidvalue+"$"+sitenamevalue+"$"+emailidvalue+"$"+ firstnamevalue+"$"+lastnamevalue+"$"+ordertotalvalue+"$"+orderidvalue+"$"+eventtypevalue+"$"+"displayonpage"+"$"+answerboxvalue+"$"+questionidvalue+"$"+Math.random();
	//pagevalueexecute="execute$"+companyid1+"$"+sitename1+"$"+emailid1+"$"+ firstname1+"$"+lastname1+"$"+ordertotal1+"$"+orderid1+"$"+eventIdFromJava+"$"+"displayonpage"+"$"+answerboxvalue+"$"+currentQuestionId+"$"+Math.random();
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalueexecute;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = url1;
	//document.body.appendChild(script);
	//REVERTED  ON 1242021AS PRODUCT QUIZ IS NOT RETURNING RESULTS

	//added on 0629/2021
	var dataToBeSent  = {
		companyid : companyidvalue, //
		sitename: sitenamevalue,
		emailid: emailidvalue,

		firstname:firstnamevalue, 
		lastname:lastnamevalue,
		ordertotal: ordertotalvalue,
		orderid:orderidvalue,
		eventtype:eventtypevalue,
		answerboxvalue:answerboxvalue,
		questionid:questionidvalue,
		customerfirstname:customerfirstnamevalue,
		customerlastname:customerlastnamevalue,
		customerphonenumber:customerphonenumbervalue

		};

	nw$.ajax({
		type: 'PUT',
		
		url:'https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/',
		contentType: 'application/json',
		data: JSON.stringify(dataToBeSent), 
	}).done(function(data, status, jqXHR){
   
  
		console.log('SUCCESS');
		//console.log(data);
		rendernwbox(data);

	}).fail(function (msg) {
		console.log('FAIL');
	}).always(function (msg) {
		//console.log('ALWAYS');
	});


}
var ans ='test';
function answerchange(a,valuepassed)
{
	if(a=='undefined')
	{
	ans =a;
	}
	else
	{
	if(document.getElementById("answerbox")!=null && valuepassed!="surveyoptionclick")
		ans= document.getElementById("answerbox").value;
	else
	{
		ans =a;
	}
	if(document.getElementById("mobileanswerbox")!=null)
		ans= document.getElementById("mobileanswerbox").value;

	}    
}
function sleep(ms)
{
	var dt = new Date();
	dt.setTime(dt.getTime() + ms);
	while (new Date().getTime() < dt.getTime());
}
var currentQuestionId;
var presentationTypeFromJava;
var wheelDataFromJava;
var seperateMobileDesignFromJava;
var firstNameFromJava;
var lastNameFromJava;
var siteNameFromJava;
var orderIdFromJava;
var orderTotalFromJava;


function displayonpage(listOfStringObject) {
	//alert("in display");
	//console.log("in displayon page1");
	stringobject = listOfStringObject;
	//console.log("stringobject..",stringobject.productFinderResults);
	/*if(stringobject.productFinderResults!=undefined)
	{
		var foundProductsJson = JSON.parse(stringobject.productFinderResults);
		console.log("stringobject. name.1",foundProductsJson);
		var foundProductJson = foundProductsJson[0];
		console.log("stringobject. name.2a",foundProductJson);
		
		console.log("stringobject. name.4b",foundProductJson.name);
	}*/
	rendernwbox(stringobject);
	//preloadNwImages(stringobject,stringobject.displayonpagecode);
	

}

function rendernwbox(stringobject)
{
	//console.log("In render Box --111..");
	var displayonpagejscode = stringobject.displayonpagecode;
	var displayonpagejscodemobile = stringobject.displayonpagecodemobile;
	currentQuestionId = stringobject.currentQuestionId;
	//console.log("stringobject.eventidrendered ",stringobject.eventidrendered);
	var word = stringobject.word;
	var hint = stringobject.hint;
	//console.log("stringobject.qImageUrl ",stringobject.qImageUrl);
	//preloadImages(displayonpagejscode);
	//preloadSingleImage(stringobject.qImageUrl);
	//console.log("going to render...");
	wonSegment =stringobject.toBeWonSegment;
	presentationTypeFromJava = stringobject.presentationtype;
	wheelDataFromJava = stringobject.wheeldata;
	firstNameFromJava = stringobject.firstname;
	lastNameFromJava = stringobject.lastname;
	siteNameFromJava = stringobject.sitename;
	orderIdFromJava = stringobject.orderid;
	orderTotalFromJava = stringobject.ordertotal;
	eventIdForClose =stringobject.eventidrendered;
	var currentQuestionDisplayValue = stringobject.currentQuestionDisplayValue;
	//console.log("currentQuestionDisplayValue",currentQuestionDisplayValue);
	
	var isMobile = window.matchMedia("only screen and (max-width: 760px)");
	var inPageReview = 'N'
	//for inpagepreview
	if(window.location.href.indexOf("WebSiteEventManager") != -1 )  
		inPageReview='Y'

	//alert("length.."+nw$("#"+stringobject.eventidrendered).length);
	/*if(stringobject.eventidrendered =='c1157e165')
	{
		alert("loading..");

	}*/
	nw$("#luckybox,#luckyboxreviewinedit").append("<div id =temp"+stringobject.eventidrendered+" ></div>");
	nw$("#temp"+stringobject.eventidrendered).hide();
	if(!nw$("#"+stringobject.eventidrendered).length)
	{
		//alert("apending..");
		if((window.location.href.indexOf("EditEvent")!=-1||window.location.href.indexOf("ActivateEvent")!=-1) && window.location.href.indexOf("previewfromneowauk")==-1)
		{	
			nw$("#luckyboxreviewinedit").append("<div id ="+stringobject.eventidrendered+" class='nwpopholder' ></div>");
			//$("#activatemessageneowauk").html(" Pop up activated"); 
			
		}
		else
			nw$("#luckybox").append("<div id ="+stringobject.eventidrendered+" class='nwpopholder' ></div>");
	}
		//alert("displayonpagejscode.."+displayonpagejscode);
	if(displayonpagejscode!="inactive")
	{
		var pr =presentationTypeFromJava;
		//console.log("pr value2  is..",pr);
		var modalDialogClass= "modalDialog";				
		if(isMobile.matches && pr!="inpage")
		{
			pr="modalpopup";
			presentationTypeFromJava = "modalpopup";
			modalDialogClass ="mobileModalDialog"
		}
		var eventtype ="survey";
		var timetoshow="0";
		var durationinwebsite =nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").durationinwebsite;
		var dormanttime =nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").dormanttime;
		timetoshow = dormanttime-durationinwebsite;
		if(timetoshow<0)
			timetoshow = 0;
		//console.log("timetoshow",timetoshow);	
		//console.log("displayonpagejscode",displayonpagejscode);	

		//added for image load optimization starts
		/*imageLoadCheck(stringobject,seperateMobileDesignFromJava,isMobile)(()=>{
			console.log("I am a callback");
		});*/
		/*functionOne("test",function(){
			console.log("I am a callback");
		});*/
		//console.log("stringobject.inPageDivID",stringobject.inPageDivId);
		var inPageDivId = stringobject.inPageDivId;
		if(pr.indexOf('inpage')!=-1 && nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated")=="no") {
			nw$("#"+inPageDivId).css("text-align","center");
			nw$("#mobilenwwrapper").css("position","relative");
			nw$("#"+inPageDivId).css("margin-top","30px");
			nw$("#"+inPageDivId).html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		}
		qimageLoadCheck(stringobject,seperateMobileDesignFromJava,isMobile,function(){
			//console.log("I am a callback guys");
		
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="spinandwin")
			{
				
				nw$("#"+stringobject.eventidrendered).find("#canvas").css("top","unset");
				initiatewheel(wheelDataFromJava,isAnExitEventFromJava,stringobject.eventidrendered);
				//$(".spinwheelpointer").find("img").css("margin-left","0px");
				//$(".spinwheelpointer").css("text-align","center");
			}
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="scratchandwin")
			{
				var fgimage = nw$("#nwscratchpromo").attr("fgimage");
				//console.log("fgimageurl ",fgimage);
				var imgPath = "https://www.neowauk.com/WebSiteEventManager/pages/img/sun-tornado1.png";
				nw$.getScript( "//www.neowauk.com/EventProvider/scratchcardprovider.js", function() {
					nw$('<img src="'+ imgPath +'">').load(function() {
						
					  
						//console.log("..spinfontstyle",spinfontstyle);
						initiateScratchCardProvider(fgimage,stringobject.scratchandwinmessage);
						nw$("#nwscratchpromo,#mobilenwscratchpromo").attr("align","left");
						nw$("#nwscratchpromo").css("padding","0px");
						nw$("#nwscratchpromo").show();
						});	
					});	
			}
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="tictactoe")
			{
				nw$.getScript( "//www.neowauk.com/EventProvider/tictactoeprovider.js", function() {
					initiateTicTacToe();
					setTimeout(winReset(human),1000);  
				});	
			}
			if (stringobject.eventcategory=="wordscramble")
			{				
				//console.log("In wordscramble");
				nw$.getScript( "https://www.neowauk.com/EventProvider/wordscramble.js", function() {
					//initiateTicTacToe();
					//console.log("Wordscramble loaded");
					initWordGame(stringobject.eventidrendered,word,hint);
					//setTimeout(winReset(human),1000);  
				});	
			}
			//console.log("the category12 is .."+nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory);
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="rockpaperscissors")
			{
				nw$.getScript( "//www.neowauk.com/EventProvider/tictactoeprovider.js", function() {
					initRockPaperScissors();					 
				});	
			}
			//nw$("#nwscratchpromo").hide();
		
			
			//added for image load optimization ends
			
			/*if(!isMobile.matches|| seperateMobileDesignFromJava!="yes")
				nw$("#"+stringobject.eventidrendered).html(displayonpagejscode.split("\\").join(""));
			else
			nw$("#"+stringobject.eventidrendered).html(displayonpagejscodemobile.split("\\").join(""));*/
				//nw$("#luckybox").html(displayonpagejscodemobile.split("\\").join(""));

			/*nw$("#"+stringobject.eventidrendered).find("#questionpic").css("background",'url('+stringobject.qImageUrl+')');
			nw$("#"+stringobject.eventidrendered).find("#questionpic").css("background-size","100% 100%");
			nw$("#"+stringobject.eventidrendered).find("#questionpic").html("").css("resize","none");*/
			
			nw$("#luckyboxreviewinedit").find(".closeicon").css("display","none");
			loadScriptfb("https://www.neowauk.com/EventProvider/jquery/svg.js", function () {
				nw$(".closeicon,.closeelement").click(function(){closeluck(stringobject.eventidrendered);});
				nw$(".closeicon,.closeelement").hover(function(){
					nw$(this).css("cursor","pointer");
					nw$(this).css("opacity",".5");
				},
				function(){nw$(this).css('cursor','pointer').css("opacity","1")}
				);
			});
			nw$("#"+stringobject.eventidrendered).find('.questionnumber').html(currentQuestionDisplayValue);
			if(!nw$("#"+stringobject.eventidrendered).find('.closeicon').length)
			{
				if(!nw$("#"+stringobject.eventidrendered).find('.defaultcloseicon').length)
					nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#nwresultwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper,#"+stringobject.eventidrendered+">#mobilenwresultwrapper").prepend('<div class=defaultcloseicon style="z-index:1;position:relative;float:right;margin-top:7px;margin-right:7px;font-size:16px;"><span style="display: block; width: 20px; height: 20px; background: #E6E7ED; text-align: center;align-content: center; align-items: center; border-radius: 50%; -moz-border-radius: 50%; -webkit-border-radius: 50%;" onClick="javascript:closeluck(\''+stringobject.eventidrendered+'\');" title="Close"><img style="vertical-align:middle;display:inline;" src="https://www.neowauk.com/EventProvider/nwclose3.png"></span></div');
				nw$(".defaultcloseicon").hover(function(){
					nw$(this).css("cursor","pointer");
					nw$(this).css("opacity",".5");
				},
				function(){nw$(this).css('cursor','pointer').css("opacity","1")}
				);
			}
	

			var questionPositionLeft= stringobject.questionPositionLeft;
			var questionPositionTop= stringobject.questionPositionTop;
			var answerPositionLeft= stringobject.answerPositionLeft;
			var answerPositionTop= stringobject.answerPositionTop;
			console.log("questionPositionLeft-->",questionPositionLeft);
			console.log("questionPositionTop-->",questionPositionTop);
			console.log("answerPositionLeft-->",answerPositionLeft);
			console.log("answerPositionTop-->",answerPositionTop);

			console.log("stringobject.mobileQuestionPositionLeft-->",stringobject.mobileQuestionPositionLeft);
			console.log("stringobject.mobileQuestionPositionTop-->",stringobject.mobileQuestionPositionTop);
			console.log("stringobject.mobileAnswerPositionLeft-->",stringobject.mobileAnswerPositionLeft);
			console.log("stringobject.mobileAnswerPositionTop-->",stringobject.mobileAnswerPositionTop);
			console.log("Is Mobile Value..",isMobile);
			if(isMobile.matches)
			{
				questionPositionLeft=   (stringobject.mobileQuestionPositionLeft !=undefined && stringobject.mobileQuestionPositionLeft.trim() !='') ? stringobject.mobileQuestionPositionLeft : questionPositionLeft;
				questionPositionTop=   (stringobject.mobileQuestionPositionTop !=undefined && stringobject.mobileQuestionPositionTop.trim() !='') ? stringobject.mobileQuestionPositionTop : questionPositionTop;
				answerPositionLeft=   (stringobject.mobileAnswerPositionLeft !=undefined && stringobject.mobileAnswerPositionLeft.trim() !='') ? stringobject.mobileAnswerPositionLeft : answerPositionLeft;
				answerPositionTop=   (stringobject.mobileAnswerPositionTop !=undefined && stringobject.mobileAnswerPositionTop.trim() !='') ? stringobject.mobileAnswerPositionTop : answerPositionTop;
			}
			console.log("questionPositionLeft()..",questionPositionLeft);
			console.log("questionPositionTop()..",questionPositionTop);
			console.log("answerPositionLeft()..",answerPositionLeft);
			console.log("answerPositionTop()..",answerPositionTop);				


			var specificPositionDefined = false;
			if(questionPositionLeft!=undefined)
			{	
				if( questionPositionLeft.trim()!==''&& questionPositionTop.trim()!=='' && answerPositionLeft.trim()!=='' && answerPositionTop.trim()!=='')
				{
					console.log("specific positions defiened..");
					specificPositionDefined =true;
				}	
				if((questionPositionLeft!='0px' ||questionPositionTop!='0px' || answerPositionLeft!='0px' ||answerPositionTop!='0px') && specificPositionDefined)
				{
					console.log("adjusting specific QA positions");
					nw$("#"+stringobject.eventidrendered+">#nwwrapper").find("#questiondiv").css("margin-left",questionPositionLeft);
					nw$("#"+stringobject.eventidrendered+">#nwwrapper").find("#questiondiv").css("margin-top",questionPositionTop);
					nw$("#"+stringobject.eventidrendered+">#nwwrapper").find("#answerdiv").css("margin-left",answerPositionLeft);
					nw$("#"+stringobject.eventidrendered+">#nwwrapper").find("#answerdiv").css("margin-top",answerPositionTop);

					nw$("#"+stringobject.eventidrendered+">#mobilenwwrapper").find("#mobilequestiondiv").css("margin-left",questionPositionLeft);
					nw$("#"+stringobject.eventidrendered+">#mobilenwwrapper").find("#mobilequestiondiv").css("margin-top",questionPositionTop);
					nw$("#"+stringobject.eventidrendered+">#mobilenwwrapper").find("#mobileanswerdiv").css("margin-left",answerPositionLeft);
					nw$("#"+stringobject.eventidrendered+">#mobilenwwrapper").find("#mobileanswerdiv").css("margin-top",answerPositionTop);
				}		
			}	

			nw$("#luckybox,#luckyboxreviewinedit").css("z-index","99999");
			if(inPageReview =='Y')
				nw$("#"+stringobject.eventidrendered).fadeIn();
			nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").css("position","absolute");
			nw$("#"+stringobject.eventidrendered).removeClass("ui-resizable");	
			nw$("#"+stringobject.eventidrendered).find(".textholder").css("resize","none");
			
			
			//if(isAnExitEventFromJava=='Y' && inPageReview =='N')
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava=='Y' && inPageReview =='N')
			{
				pr="modalpopup";
				console.log("setting to modalpop");
				exitEventId =stringobject.eventidrendered;
				nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").css("position","relative");
				nw$("#"+stringobject.eventidrendered+">#nwresultwrapper,#"+stringobject.eventidrendered+">#mobilenwresultwrapper").css("position","relative");

				nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").wrap("<div id = 'wrapperforpop' ></div>");
				nw$("#"+stringobject.eventidrendered+">#nwresultwrapper,#"+stringobject.eventidrendered+">#mobilenwresultwrapper").wrap("<div id = 'wrapperforpop' ></div>");
				if(checkString(definedIdleTime)&& definedIdleTime!=0) {
					idleCheck();
				}			
			}
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated")=="no" && inPageReview =='N')
					nw$("#"+stringobject.eventidrendered).css("display","none");
			/*if(isAnExitEventFromJava=='Y')
				nw$("#"+stringobject.eventidrendered).css("display","block");*/
			//console.log("pr..",pr);
			//console.log("inPageReview..",inPageReview);
			if (pr=='popup' && nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava!='Y'&& inPageReview =='N')
			{
				//alert("in pop");
				//console.log("poping..");
				nw$("#"+stringobject.eventidrendered+">#nwwrapper").css("bottom","15px");
					nw$("#"+stringobject.eventidrendered+">#nwresultwrapper").css("bottom","15px");
				if (nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated")=="no")
				{
					nw$("#"+stringobject.eventidrendered).css("display","none");
					setTimeout(function(){
					setTimeout(function(){
					nw$("#"+stringobject.eventidrendered).fadeIn();
					document.getElementById(stringobject.eventidrendered).classList.add('snackbarleft') ; 
					fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,eventIdForClose,"popupactuallyshown");
					}, 3000)},timetoshow*1000);;
					nw$(".previewloading").css("display","none");
					
				}
			} 
			
			if(pr=='modalpopup' && nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava!='Y' && inPageReview =='N')
			{
				console.log("in modal");
				nw$("#"+stringobject.eventidrendered).find("#timerText").wrap("<div id = 'timerWrap' align='left' ></div>");
				
				if(dormanttime==0)
				{
					setTimeout(function(){
						
						document.getElementById(stringobject.eventidrendered).classList.add(modalDialogClass);
						document.getElementById(stringobject.eventidrendered).setAttribute("align","center");
						fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastnameoriginal,ordertotal1,eventIdForClose,"popupactuallyshown");
					},1*1000);
				}
				else
				{
					setTimeout(function(){document.getElementById(stringobject.eventidrendered).classList.add(modalDialogClass);
					document.getElementById(stringobject.eventidrendered).setAttribute("align","center");
					fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastnameoriginal,ordertotal1,eventIdForClose,"popupactuallyshown");},timetoshow*1000);
				}
				nw$("#"+stringobject.eventidrendered).css("left","0%");
				nw$("#"+stringobject.eventidrendered).css('position',"");
				nw$('body').click(function(e){if(e.target.id=='luckybox')closeluck();})
				nw$(".previewloading").css("display","none");
			}
			
			if(pr=='sidepanelright'||pr=='sidepanelleft')
			{
				//alert("in modal");
				if(dormanttime==0)
				{
					setTimeout(function(){
						document.getElementById(stringobject.eventidrendered).classList.add(pr);
						fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,eventIdForClose,"popupactuallyshown");
					},1*1000);	
				}
				else
				{
					setTimeout(function(){document.getElementById(stringobject.eventidrendered).classList.add(pr);
					fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,eventIdForClose,"popupactuallyshown");},timetoshow*1000);
				}
				//nw$("#"+stringobject.eventidrendered).css("left","0%");
				nw$("#"+stringobject.eventidrendered).css("display","block");
				if(nw$("#nwwrapper").length)
				{
					document.getElementById(stringobject.eventidrendered).classList.add(pr);
					nw$("#"+stringobject.eventidrendered).css("width",nw$("#nwwrapper").css("width"));
					nw$("#"+stringobject.eventidrendered).css("height",nw$("#nwwrapper").css("height"));
				}
				else
				{
					document.getElementById(stringobject.eventidrendered).classList.add(pr);
					nw$("#"+stringobject.eventidrendered).css("width",nw$("#nwresultwrapper").css("width"));
					nw$("#"+stringobject.eventidrendered).css("height",nw$("#nwresultwrapper").css("height"));
				}
				nw$('body').click(function(e){if(e.target.id=='luckybox')closeluck();})
			}
			
			if(pr=='modalpopup' && nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava!='Y'&& inPageReview =='N')

			{
				console.log("in modal2")
				nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").css("position","relative");
				nw$("#"+stringobject.eventidrendered+">#nwresultwrapper,#"+stringobject.eventidrendered+">#mobilenwresultwrapper").css("position","relative");
				nw$( "#spinwheeldiv" ).first().css( "text-align", "-webkit-auto" );
				//nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").css("position","");
				nw$("#"+stringobject.eventidrendered+">#nwwrapper,#"+stringobject.eventidrendered+">#mobilenwwrapper").wrap("<div id = 'wrapperforpop' ></div>");
				nw$("#"+stringobject.eventidrendered+">#nwresultwrapper,#"+stringobject.eventidrendered+">#mobilenwresultwrapper").wrap("<div id = 'wrapperforpop' ></div>");

				if (nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated")=="no")
				{
					/*document.getElementById(stringobject.eventidrendered).childNodes[0].style.transition="transform 1.5s";
					//document.getElementById(stringobject.eventidrendered).childNodes[0].style.transform="translateY(0)";
					setTimeout(function(){
						document.getElementById(stringobject.eventidrendered).childNodes[0].style.transform="translateY(300)";
					}, 200);*/
					console.log("in modal2 inside")
					nw$("#"+stringobject.eventidrendered).fadeIn(1500);
				}
			}
			//console.log("the pr-222025 value",pr);
			//console.log("the pr-222025sss value",stringobject.eventidrendered);
			nw$("#"+stringobject.eventidrendered).css("font-weight","100");
			
			if(pr.indexOf('inpage')!=-1)
			{
				//nw$("#quizholder").html(nw$("#"+stringobject.eventidrendered).html());
				nw$("#"+stringobject.eventidrendered).find('.defaultcloseicon').css("display","none");
				//console.log("loading..");
				if(!nw$("#"+inPageDivId).find("#luckybox").length)
					nw$("#"+inPageDivId).html("");
				nw$("#"+inPageDivId).append(nw$('#luckybox'));
				nw$("#"+inPageDivId).find(nw$('#'+stringobject.eventidrendered).show());
				nw$("#"+inPageDivId).find("#nwwrapper").css("position","");
				nw$("#"+inPageDivId).find("#mobilenwwrapper").css("position","");
				//nw$("#"+inPageDivId).find("#luckybox").css("display","inline-block");
				nw$("#"+inPageDivId).find("#luckybox").css("display","inline");
			
				

			}	
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).find("#timerText"))
			{
			// console.log("requesting timer..");
				nw$("#wrapperforpop,.previewwidget").find("#timerText").css("display","flex");
				showTimerClock(nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").timerClockEndTime);
			}
			//commenting the upgraded selection option for now
			/*nw$("#answersegment").find(".htmlformat").prepend("<input style='float:left;position:static;margin-right;5px;' type ='radio'/>")
			nw$("#answersegment").find(".htmlformat").click(
    		function(){
        		nw$(this).find("input").attr("checked",true);
        	});
			nw$("#answersegment").find(".htmlformat").click(
    			function(){
      			  nw$(this).find("input").attr("checked",true);
       		});*/

			if (nw$("#"+stringobject.eventidrendered).find(".deck").length!=0)
			{
				prepGame();
				initGame();
				//$(".spinwheelpointer").find("img").css("margin-left","0px");
				//$(".spinwheelpointer").css("text-align","center");
			}
			//console.log("static ads..",stringobject.eventcategory);
			if(stringobject.eventcategory=='staticads')
			{
				nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css("cursor","pointer");
				nw$("#"+stringobject.eventidrendered).on( "click", function() {console.log(nw$( "#c8072e11" ).find("#nwwrapper").attr("data-linkurl"));
					window.open(nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").attr("data-linkurl"), "_blank");
			  	});
			}
			nw$(".nwpreview").find("#nwwrapper").css("position","relative");
			//nw$(".nwpreview").css("position","fixed");
			nw$(".nwpreview").find(".nwpopholder").css("left","");
			nw$(".nwbrandupgradeprompt").show();
			nw$('.nwbrandupgradeprompt').appendTo('.nwpreview')
			nw$('#nwwrapper,#mobilenwwrapper').find('.deck').css("box-sizing","border-box");
			nw$('#nwwrapper,#mobilenwwrapper').find('#emailholder').css("box-sizing","border-box");
			nw$('#nwwrapper,#mobilenwwrapper').find('#mobileemailholder').css("box-sizing","border-box");
			nw$('#nwwrapper,#mobilenwwrapper').find('#answerbox').css("padding","0px 0px");
			nw$('#nwwrapper,#mobilenwwrapper').find('#mobileanswerbox').css("padding","0px,0px");
			nw$('#nwwrapper,#mobilenwwrapper').find('.textholder').css("box-sizing","border-box");
			nw$('#nwwrapper,#mobilenwwrapper').find('.textholder').css("box-sizing","border-box");
			nw$('#nwwrapper,#mobilenwwrapper').find('.nwformfield').css("padding","0px 0px");
			nw$('#nwwrapper,#mobilenwwrapper').find('.nwformfield').css("padding","0px,0px");
			nw$('#nwwrapper,#mobilenwwrapper').find('.nwwordscrambleword').css("padding","0px"); 
			nw$("#emailholder,#mobileemailholder").click(function(){nw$(window).resize(function() {
				nw$("#"+stringobject.eventidrendered).find("#wrapperforpop").css("margin-top","5px");     
			}); });
			nw$(".defaultcloseicon").css("z-index","10");
			//console.log("customer plan value..",nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").customerPlan);
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="productfinder")
				renderProductsFinder(stringobject);
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="assessment")
			{
				console.log("Going to render for assessment...>");
				renderAssessmentsFinder(stringobject);
			}
				
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="trivia")
				renderTriviaResultMessage(stringobject);	
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").customerPlan=="limited" ||
				nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").companyid=='c3792')
			{
				//console.log("inside customer plan..");
				//console.log("powere",nw$("#"+stringobject.eventidrendered).find(".poweredby").length);
				if(pr=='modalpopup')
				{
					//console.log("power -if",nw$("#"+stringobject.eventidrendered).find(".poweredby").length);
					if(nw$("#"+stringobject.eventidrendered).find(".poweredby").length==0)
						nw$("#"+stringobject.eventidrendered).find("#wrapperforpop").append("<div class='poweredby' style='color:white;text-align: center;position: relative;top: 10px;width: 500px;display: block;'>Powered by <a href='https://www.neowauk.com?popreferral=1'> <img src='https://www.neowauk.com/mobster/assets/favicon.png' style='width: 100px;top: 40px;margin: -2px;'></a></div>");
				}
				else if (pr=='sidepanelleft'||pr=='sidepanelright')
				{
					if(nw$("#"+stringobject.eventidrendered).find(".poweredby").length==0)
						nw$("#"+stringobject.eventidrendered).append("<div class='poweredby' style='color:black;text-align: center;position: fixed;top: 25%;width: 500px;display: block;'>Powered by <a href='https://www.neowauk.com?popreferral=1'> <img src='https://www.neowauk.com/mobster/assets/favicon.png' style='width: 100px;top: 40px;margin: -2px;'></a></div>");

				}
				else
				{
					//console.log("power -else",nw$("#"+stringobject.eventidrendered).find(".poweredby").length);
					if(nw$("#"+stringobject.eventidrendered).find(".poweredby").length==0)	
						nw$("#"+stringobject.eventidrendered).append("<div class='poweredby' style='color:black;text-align: center;position: relative;top: 10px;width: 500px;display: block;'>Powered by <a href='https://www.neowauk.com?popreferral=1'> <img src='https://www.neowauk.com/mobster/assets/favicon.png' style='width: 100px;top: 40px;margin: -2px;'></a></div>");
				}	
			}
			//a temp fix as wix websites are consering the padding and enlarging images and shapes
			nw$(".shape,.minimizeinmobile,.nwimageholder").css("padding","0px");
			nw$("#"+stringobject.eventidrendered).find("#productfinderholder,#wheelprizemessage,#mobileproductfinderholder,#mobileproductfinderholder").css("background","none");
			nw$(".draggerdiv").removeClass('ui-resizable ui-resizable-disabled cke_editable_inline cke_contents_ltr ui-resizable-autohide');
			nw$(".choicehtml,.draggerdiv").removeAttr("aria-label title tabindex");
			nw$(".choicehtml").css("cursor","pointer");
			nw$("#"+stringobject.eventidrendered+">#neowaukemailbutton,#"+stringobject.eventidrendered+">#mobileneowaukemailbutton").removeAttr("aria-label");
			nw$("#"+stringobject.eventidrendered+">#neowaukemailbutton,#"+stringobject.eventidrendered+">#mobileneowaukemailbutton").removeAttr("title");;
			nw$("#"+stringobject.eventidrendered+">#textinbutton").removeAttr("aria-label");
			nw$("#"+stringobject.eventidrendered+">#textinbutton").removeAttr("title");
			nw$(".choicehtml").removeAttr("title");


			/*if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="scratchandwin")
			{
				var fgimage = nw$("#nwscratchpromo").attr("fgimage");
				console.log("fgimageurl ",fgimage);
				var imgPath = "https://www.neowauk.com/WebSiteEventManager/pages/img/sun-tornado1.png";
				nw$.getScript( "//www.neowauk.com/EventProvider/scratchcardprovider.js", function() {
					nw$('<img src="'+ imgPath +'">').load(function() {
						
					  
						console.log("..spinfontstyle",spinfontstyle);
						initiateScratchCardProvider(fgimage,stringobject.scratchandwinmessage);
						nw$("#nwscratchpromo").attr("align","left");
						nw$("#nwscratchpromo").show();
						});	
					});	
			}*/
			//nw$(".choicehtml").attr("contenteditable","false");
			//nw$('.draggerdiv').attr('contentEditable',false);
			nw$("#"+stringobject.eventidrendered).find(".choicehtml").attr("contenteditable","false");
			nw$("#"+stringobject.eventidrendered).find(".draggerdiv").attr("contenteditable","false");

			nw$('#questiondiv,#answerdiv,#mobilequestiondiv,#mobileanswerdiv').css('text-align','left');
			nw$("#"+stringobject.eventidrendered+">br").remove();
			popupHorizontalPosition =nw$("#json-storeobj-"+stringobject.eventidrendered).data('json').popupHorizontalPosition.split("px").join("")+"%";
			if(pr=="modalpopup")
				//nw$("#"+stringobject.eventidrendered).find("#wrapperforpop").css("left",popupHorizontalPosition);
				nw$("#"+stringobject.eventidrendered).find("#wrapperforpop").css("left","0%");
			//else
			if(pr=="popup")
				nw$("#"+stringobject.eventidrendered).css("left",popupHorizontalPosition);	
			nw$("#"+stringobject.eventidrendered).find("#neowaukemailbutton").hover(function() {
				nw$("#"+stringobject.eventidrendered).find("#neowaukemailbutton").css("opacity",".5");
				}, function() {
					nw$("#"+stringobject.eventidrendered).find("#neowaukemailbutton").css("opacity","1");
				}
			);
			nw$("#"+stringobject.eventidrendered).find("#mobileneowaukemailbutton").hover(function() {
				nw$("#"+stringobject.eventidrendered).find("#mobileneowaukemailbutton").css("opacity",".5");
				}, function() {
					nw$("#"+stringobject.eventidrendered).find("#mobileneowaukemailbutton").css("opacity","1");
				}
			);
			nw$('.tooltipnew > .tooltiptext').css("display","none");
			nw$('.answersegmentclass > .tooltiptext').css("display","none");
			nw$("#"+stringobject.eventidrendered).find("#textinbutton").hover(function() {
				nw$("#"+stringobject.eventidrendered).find("neowaukemailbutton").css("opacity",".5");
				nw$("#"+stringobject.eventidrendered).find("#textinbutton").css("cursor","pointer");
				}, function() {
					nw$("#"+stringobject.eventidrendered).find("#textinbutton").css("opacity","1");
				}
			);
			nw$("#"+stringobject.eventidrendered).find("#mobiletextinbutton").hover(function() {
				nw$("#"+stringobject.eventidrendered).find("mobileneowaukemailbutton").css("opacity",".5");
				nw$("#"+stringobject.eventidrendered).find("#textinbutton").css("cursor","pointer");
				}, function() {
					nw$("#"+stringobject.eventidrendered).find("#mobiletextinbutton").css("opacity","1");
				}
			);
			nw$("#"+stringobject.eventidrendered).find("#answerbox").css("background-color","white");
			nw$("#"+stringobject.eventidrendered).find("#mobileanswerbox").css("background-color","white");
			nw$("#"+stringobject.eventidrendered).find("#emailtext").css("border","none");
			nw$("#"+stringobject.eventidrendered).find("#mobileemailtext").css("border","none");
			if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="survey"||nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="trivia"||nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory=="productfinder")
			{
				/*nw$("#nwwrapper,#nwresultwrapper,mobilenwrapper,mobilenwresultwrapper").css("min-height",nw$("#nwwrapper").css("height"));
				nw$("#nwwrapper").css("height","auto");
				nw$("#questiondiv").css("position","relative");
				nw$("#answerdiv").css("position","relative");*/
				//console.log("need to add logic later 1");
				//$("#c3790e8").find("#answerdiv").clone().css("attr","anwserdivfoheight").css("position","relative").css("visibility","hidden").appendTo("#nwwrapper");
				//$("#c3790e8").find("#nwwrapper,#nwresultwrapper,mobilenwrapper,mobilenwresultwrapper").css("min-height",nw$("#nwwrapper").css("height")).css("height","auto");
				//commenting on 7/12/2022 to fix a survey autolength issue
				if (!nw$("#"+stringobject.eventidrendered).find("#anwserdivfoheight").length)
				{
					nw$("#"+stringobject.eventidrendered).find("#answerdiv").clone().attr("id","anwserdivfoheight").css("position","relative").css("visibility","hidden").appendTo("#nwwrapper");
					nw$("#"+stringobject.eventidrendered).find("#nwwrapper,mobilenwrapper").css("min-height",nw$("#nwwrapper").css("height")).css("height","auto");
				}	
			}
			//fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastname1,ordertotal1,eventIdForClose,"popupactuallyshown");
			//nw$("#"+stringobject.eventidrendered).find( "button,#mobileexecbuttontext,#execbuttontext,#textinbutton, #neowaukemailbutton ,#mobileneowaukemailbutton,#mobiletextinbutton").click(function() {
			//nw$("#"+stringobject.eventidrendered).find( "#mobileexecbuttontext,#execbuttontext,#textinbutton, #neowaukemailbutton ,#mobileneowaukemailbutton,#mobiletextinbutton").click(function() {
			nw$("#"+stringobject.eventidrendered).find( "#neowaukemailbutton ,#mobileneowaukemailbutton").click(function() {
				//console.log("text12 in button click..");
				if (nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").eventcategory!="spinandwin")
			{
				//console.log("the id for submit..",nw$(this).parents(".nwpopholder").attr('id'))
			//	console.log("nw$(this).htl",nw$(this).html());
				executeeventwithtimeout('noimage','noimage',"test",nw$(this).parents(".nwpopholder").attr('id'));
			}
			else
			{
				//console.log("nw$(this).htl",nw$(this).html());
				executespinwheel('noimage','noimage',"test",nw$(this).parents(".nwpopholder").attr('id'));
			}
			});
			
			if(nw$("#"+stringobject.eventidrendered).find("#emailholder").length)
			{
				nw$("#"+stringobject.eventidrendered).find("#answersegment").css("display","none");
				nw$("#"+stringobject.eventidrendered).find("#mobileanswersegment").css("display","none");
			} 
			//surveyactivated="yes";
			if(nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava!='Y')
				nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated","yes");
			if(seperateMobileDesignFromJava!="yes" && isMobile.matches ) 
			{
				fromMobileDevice = "yes";
				minifyFactorCaptured = minimizeFactorFromJava;
				/*nw$("#"+stringobject.eventidrendered+">#nwwrapper").css("transform","scale("+minimizeFactorFromJava+")");
				nw$("#"+stringobject.eventidrendered+">#nwresultwrapper").css("transform","scale("+minimizeFactorFromJava+")");*/
				nw$("#"+stringobject.eventidrendered).find("#nwwrapper").css("transform","scale("+minimizeFactorFromJava+")");
				nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css("transform","scale("+minimizeFactorFromJava+")");
				//nw$("#"+stringobject.eventidrendered).css("transform","scale("+minimizeFactorFromJava+")");
				//if(nw$("#nwwrapper").length)
				if(nw$("#"+stringobject.eventidrendered).find("#nwwrapper").length)
					var widthofpopup = nw$("#nwwrapper").css("width");
				else
					var widthofpopup = nw$("#nwresultwrapper").css("width");
				widthofpopup = widthofpopup.toString().replace("px","");
				var widthofbrowserwindow = nw$(window).width();
				var heightofbrowserwindow = nw$(window).height();
				widthofbrowserwindow = widthofbrowserwindow.toString().replace("px","");
				var leftobeapplied = widthofbrowserwindow - widthofpopup;
				if (leftobeapplied<0 && pr!="inpage")
				{
					//nw$("#"+stringobject.eventidrendered+">#nwwrapper").css("left",leftobeapplied/2+"px");
					//nw$("#"+stringobject.eventidrendered+">#wrapperforpop>#nwwrapper,#"+stringobject.eventidrendered+">wrapperforpop>#nwresultwrapper,#"+stringobject.eventidrendered+">nwresultwrapper,#"+stringobject.eventidrendered+">#nwwrapper").css("left",leftobeapplied/2+"px").css("bottom","").css("position","absolute");
					nw$("#"+stringobject.eventidrendered).find("#nwwrapper").css("left",leftobeapplied/2+"px").css("bottom","").css("position","absolute");
					nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css("left",leftobeapplied/2+"px").css("bottom","").css("position","absolute");
				}
				if(pr=='inpage')	
				{
					nw$("#"+stringobject.eventidrendered).css("margin-left","-14%");
					nw$("#"+stringobject.eventidrendered).css("margin-bottom","-14%");

				}
				
			}
			if(pr=="inpage")
			{
				nw$("#nwwrapper > br").remove();
				nw$("#nwresultwrapper > br").remove();
				nw$("#"+stringobject.eventidrendered+">#nwwrapper").find("#anwserdivfoheight").css("position","absolute");
				/*nw$("#nwwrapper br").remove();
				nw$("#nwresultwrapper> br").remove(); */
				if(!isMobile.matches )
					nw$("#"+stringobject.eventidrendered).css("display","inline-block");
			}
			//nw$("#luckybox").find(".minimizeinmobile,.nwimageholder,.shape").html(' ');
			/*if(nw$("#answersegment").find(".vertical-align"))
			{
				nw$("#answersegment").find(".htmlformat").prepend("<input class='nwsurveyradio' style='float:left;position:static;margin-right;5px;' type ='radio'/>")
				nw$("#answersegment").find(".htmlformat").click(
					function(){
						nw$(this).find("input").attr("checked",true);
				});

			}*/
			nw$("#timerText").css("display","flex");
			nw$("#luckybox").find(".minimizeinmobile,.nwimageholder,.roundedsquare,.square").html(' ');
			nw$("#luckybox").find(".horizontalline,.verticalline").css('border-style',"none");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.tooltipnew').css("background","none");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-resizable-handle').css("background","none");
			//console.log("sds2");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-resizable-handle').attr("contenteditable","false").removeClass("ui-resizable-handle");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-resizable-s').attr("contenteditable","false").removeClass("ui-resizable-s");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-resizable-e').attr("contenteditable","false").removeClass("ui-resizable-e");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-resizable-se').attr("contenteditable","false").removeClass("ui-resizable-se");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-icon-gripsmall-diagonal-se').attr("contenteditable","false").removeClass("ui-icon-gripsmall-diagonal-se");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.ui-icon').attr("contenteditable","false").removeClass("ui-icon");
			nw$(".previewwidget,#"+stringobject.eventidrendered).find('.nwpopholder').css("font-size","14px");
			
			nw$(".previewwidget").find('#nwwrapper').css("position","");
			nw$(".previewwidget").find('#mobilenwwrapper').css("position","");
			nw$(".previewloading").css("display","none");
			nw$(".previewwidget").find("#wheelprizemessage,#mobilewheelprizemessage").css("position","");
			nw$(".previewwidget").find("#spinwheeldiv,#mobilespinwheeldiv").find("img").css("margin-left","0px");
			nw$('.draggerdiv').each(function() {
				console.log("removing P divs");	
  				// Check if the div has exactly one child, and if that child is a 'p' tag
   				//console.log(nw$(this).children().length);
				if (nw$(this).children().length === 1 && nw$(this).children().is('p')) {
					//console.log(nw$(this).children().children('p').length);
					console.log(nw$(this).children().children().html());
					if(nw$(this).children().children().length==0)					
					{
						nw$(this).remove(); // Remove the div element
					}	       			
				}
			});

			if(pr=='fullpage' && nw$("#json-storeobj-"+stringobject.eventidrendered).data("json").isAnExitEventFromJava!='Y')
			{
				//alert("in modal");
				//console.log("in Full page rendering123..");
				nw$("#"+stringobject.eventidrendered).find("#timerText").wrap("<div id = 'timerWrap' align='left' ></div>");
				if(dormanttime==0)
				{
					setTimeout(function(){
						
						document.getElementById(stringobject.eventidrendered).classList.add('modalDialog');
						document.getElementById(stringobject.eventidrendered).setAttribute("align","center");
						fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastnameoriginal,ordertotal1,eventIdForClose,"popupactuallyshown");
					},1*1000);
				}
				else
				{
					setTimeout(function(){document.getElementById(stringobject.eventidrendered).classList.add('modalDialog');
					document.getElementById(stringobject.eventidrendered).setAttribute("align","center");
					fetcheventforclose(companyid1,sitename1,emailid1,firstname1,lastnameoriginal,ordertotal1,eventIdForClose,"popupactuallyshown");},timetoshow*1000);
				}
				nw$("#"+stringobject.eventidrendered).css("left","0%");
				nw$("#"+stringobject.eventidrendered).css('position',"");
				nw$('body').click(function(e){if(e.target.id=='luckybox')closeluck();})
				nw$(".previewloading").css("display","none");
				nw$("#nwwrapper").find(".draggerdiv").css("position","relative");
				nw$("#nwwrapper").find(".draggerdiv").css("text-align","center");
				nw$("#nwwrapper").find(".draggerdiv").css("margin-left","0px");
				nw$("#nwwrapper").css("width","100%");
				nw$("#nwwrapper").css("height","1000px");
				//console.log("adjusted in eventprovider");
				nw$("#nwwrapper").css("margin-top","0px");
				nw$("#timerText").css("display","flex");
				
			}
		});	
		
	}
}

/*function displayresultonpage(stringobject) {
	alert("sdsdsdsdsd");
	var displayonpagejscode = stringobject.displayonpagecode;
	launchJavascript(displayonpagejscode);
	
}*/
function loadUrl(url) {
	if(url.indexOf("kloud")!=-1)
		url =url.replace("www.","");
	if(url.indexOf("co.")!=-1)
		url =url.replace(".myshopify.com","");
	console.log("in load url")
	if(url.indexOf("http")!=-1)
		document.location.href=url;
	else
	document.location.href="https://"+url;
}
function getCurrencySymbol(cur) {
	console.log("cssss.red.123.",cur);
	if(cur=='undefined')
	{
		cur="USD";
	}
	var curtrim = cur.trim();
	//console.log("derived symbol..",currencySymbols[curtrim]);
	var symbol =nwcurrencySymbols[curtrim];
	console.log("sumbol is ",symbol);
	if(symbol==undefined)
	{
		symbol="$";
	}
	return symbol;	
}

function renderTriviaResultMessage(stringObject)
{
	//console.log("going to write in trivia.."+stringObject.triviaResultMessage);
	if(stringObject.triviaResultMessage!=undefined)
	{
		console.log("going to write.."+stringObject.triviaResultMessage);
		nw$("#triviaresultmessageholder").html(stringObject.triviaResultMessage);	
		nw$("#mobiletriviaresultmessageholder").html(stringObject.triviaResultMessage);
	}
}	
function renderProductsFinder(stringObject)
{
	if(stringObject.productFinderResults!=undefined)
	{
		nw$("#productfinderholder,#mobileproductfinderholder").html("<div class='glide__track' data-glide-el='track'><div id ='nwproductlist'  class= 'glide__slides' style='width:auto;'> </div></div>");
		var foundProductsJson = JSON.parse(stringObject.productFinderResults);
		console.log("stringobject. name.1.",foundProductsJson.length);
		if(!foundProductsJson.length)
		{
			nw$("#nwproductlist").append("<span>Sorry we could not find any products</span>");
			return true;
		}
		var foundProductJson = foundProductsJson[0];
		console.log("stringobject. name.2a",foundProductJson);
		//var name = foundProductJson.name;
		console.log("stringobject. name.4b",foundProductJson.url);
		nw$.each(foundProductsJson, function(i, val) {
			console.log("i.sdsdsds..",i);
			j=i;
			i=i+1;
			console.log("foundProductsJson[j]...",foundProductsJson[j].name);
			
			nw$("#nwproductlist").append("<a class= 'glide__slide' style='text-decoration:none;' href=javascript:loadUrl('"+encodeURIComponent(foundProductsJson[j].url)+"')><div id=nwproduct"+j +" class='finderproductgrid' style='width:300px;height:300px;margin:5px;'></div></a>");
			//nw$("#nwproductlist").append("<div class= 'glide__slide'><div id=nwproduct"+j +" class='finderproductgrid' style='margin:5px;'></div></div>");
			let pImage  = foundProductsJson[j].image.replace(/\/$/,'');
			console.log("pimage",pImage);
			nw$(".productfinder").css("resize","none");
			if(nw$('.productfinder').attr('data-tilesize'))
			{
				console.log("tilesize present..",nw$('.productfinder').attr('data-tilesize'))
				nw$("#nwproduct"+j).append("<div class='finderproductimage'><img style=height:"+nw$('.productfinder').attr('data-tilesize')+";width:"+nw$('.productfinder').attr('data-tilesize')+"; src="+pImage+"></div>");
			}
			else
			{
				console.log("tilesize not present..",nw$('.productfinder').attr('data-tilesize'))
				nw$("#nwproduct"+j).append("<div class='finderproductimage'><img style=height:160px;width:160px; src="+pImage+"></div>");
			}	
			nw$("#nwproduct"+j).append("<div style='margin-top:1px;' class='finderproductname'>"+foundProductsJson[j].name+"</div>");
			nw$("#nwproduct"+j).append("<div style='margin-top:-15px;' class='finderproductprice'>"+getCurrencySymbol(foundProductsJson[j].currency) +foundProductsJson[j].price+"</div>");
			
		});

		nw$("#productfinderholder,#mobileproductfinderholder").append("<div class='glide__arrows' data-glide-el='controls'> <button class='glide__arrow glide__arrow--left' data-glide-dir='<'>  <i class='far fa-arrow-alt-circle-left'></i> </button> <button class='glide__arrow glide__arrow--right' data-glide-dir='>'> <i class='far fa-arrow-alt-circle-right'></i> </button></div>");
		nw$("#productfinderholder").css("text-align","center");
		//nw$("#productfinderholder").css("width","300px");
		loadScriptfb("https://www.neowauk.com/EventProvider/glide.min.js", function () {
			new Glide('#productfinderholder,#mobileproductfinderholder', {
				type: 'carousel',	
				focusAt:'center',	
				gap:'0px',		
			  	startAt: 1,
				  perView: 1,
				   peak:{ before: 0, after: 0 },
				direction: 'ltr'				
			}).mount();
		});
		
	}


}


function renderAssessmentsFinder(stringObject)
{
	if(stringObject.productFinderResults!=undefined)
	{
		nw$("#productfinderholder,#mobileproductfinderholder").html("<div class='glide__track1' data-glide-el='track'><div id ='nwproductlist'  class= 'glide__slides1' style='width:auto;'> </div></div>");
		var foundProductsJson = JSON.parse(stringObject.productFinderResults);
		console.log("stringobject. name.1.",foundProductsJson.length);
		if(!foundProductsJson.length)
		{
			nw$("#nwproductlist").append("<span>Assessments are not mapped yet</span>");
			return true;
		}
		var foundProductJson = foundProductsJson[0];
		console.log("stringobject. name.2a",foundProductJson);
		//var name = foundProductJson.name;
		console.log("stringobject. name.4b",foundProductJson.url);
		nw$.each(foundProductsJson, function(i, val) {
			console.log("i.sdsdsds--->sdsdsdsds..",i);
			j=i;
			i=i+1;
			console.log("foundProductsJson[j]...",foundProductsJson[j].name);
			console.log(" tile size" ,nw$('.productfinder').attr('data-tilesize'));
			if(nw$('.productfinder').attr('data-tilesize'))
			{
				
				nw$("#nwproductlist").append("<div id=nwproduct"+j +" class='finderproductgrid1' style='height:"+nw$('.productfinder').attr('data-tilesize')+";width:"+nw$('.productfinder').attr('data-tilesize')+"; margin:5px;'></div>");

			}
			else
			{
				nw$("#nwproductlist").append("<div id=nwproduct"+j +" class='finderproductgrid1' style='width:400px;height:300px;margin:5px;'></div>");
			}					
			
			//nw$("#nwproductlist").append("<div class= 'glide__slide'><div id=nwproduct"+j +" class='finderproductgrid' style='margin:5px;'></div></div>");
			//let pImage  = foundProductsJson[j].image.replace(/\/$/,'');
			//console.log("pimage",pImage);
			nw$(".productfinder").css("resize","none");			
			nw$("#nwproduct"+j).append("<div>"+ foundProductsJson[j].url  + "</div>");
			
			
		});

		//nw$("#productfinderholder,#mobileproductfinderholder").append("<div class='glide__arrows' data-glide-el='controls'> <button class='glide__arrow glide__arrow--left' data-glide-dir='<'>  <i class='far fa-arrow-alt-circle-left'></i> </button> <button class='glide__arrow glide__arrow--right' data-glide-dir='>'> <i class='far fa-arrow-alt-circle-right'></i> </button></div>");
		nw$("#productfinderholder").css("text-align","center");
		//nw$("#productfinderholder").css("width","300px");
		/*loadScriptfb("https://www.neowauk.com/EventProvider/glide.min.js", function () {
			new Glide('#productfinderholder,#mobileproductfinderholder', {
				type: 'carousel',	
				focusAt:'center',	
				gap:'0px',		
			  	startAt: 1,
				  perView: 1,
				   peak:{ before: 0, after: 0 },
				direction: 'ltr'				
			}).mount();
		});*/
		
	}


}

function displayresultonpage(stringobject) {
	cocnsole.log("in displat result");
	var isMobile = window.matchMedia("only screen and (max-width: 760px)");
	var displayonpagejscode = stringobject.displayonpagecode;
	var displayonpagejscodemobile = stringobject.displayonpagecodemobile;
	
	if(!isMobile.matches|| seperateMobileDesignFromJava!="yes")
	{
		nw$("#"+stringobject.eventidrendered).html(displayonpagejscode.split("\\").join(""));
	}
	else
	{
		nw$("#luckybox").html(displayonpagejscodemobile.split("\\").join(""));
	}
}

var mins = 10;  //Set the number of minutes you need
var secs = mins * 60;
var currentSeconds = 0;
var currentMinutes = 0;
var currentDays = 0;

function Decrement() {
	currentHours = Math.floor(secs / (60*60));
	currentDays = Math.floor(secs / (60*60*24));
	currentMinutes = Math.floor(secs / 60);
	currentSeconds = secs % 60;
	if(currentSeconds <= 9) currentSeconds = "0" + currentSeconds;
		secs--;
	if ( currentDays <1) 
		document.getElementById("timerText").innerHTML =   currentHours + " Hours:" + currentMinutes + " Minutes:" + currentSeconds +" Seconds"; //Set the element id you need the time put into.
	else
		document.getElementById("timerText").innerHTML = currentDays+ " Days" //Set the element id you need the time put into.
	if(secs !== -1) setTimeout('Decrement()',1000);
}

function settime(end)
{
	mins=end;
	secs = mins * 60;
}

(function () {
	 
	function loadScript(url, callback) {
 		var script = document.createElement("script")
        script.type = "text/javascript";
 
        if (script.readyState) { //IE
            script.onreadystatechange = function () {
                if (script.readyState == "loaded" || script.readyState == "complete") {
                    script.onreadystatechange = null;
                    callback();
                }
            };
        } else { //Others
            script.onload = function () {
                callback();
            };
        }
 
        script.src = url;
        document.getElementsByTagName("head")[0].appendChild(script);
    }
 //customized for shop-with-rose to tacklejquery mismatch.03152015- now avoiding for all websites.
//if(window.location.href.indexOf("http") == -1 )    
 	var isMobileDevice = navigator.userAgent.match(/iPhone|iPod|android|blackberry/i) != null ;
	 var  isPhone = navigator.userAgent.match(/mobile/i) != null ;
	//commented to fix the timer issue on tab			
	//if(isMobileDevice && isPhone)
	//commenting this jquery load as it is creating conflicts in some websites
	/*loadScript("https://ajax.googleapis.com/ajax/libs/jquery/1.11.2/jquery.min.js", function () {
 	//jQuery loaded
   // console.log('jquery loaded');
	});*/
 })();

(function () {
	 
    function loadScript(url, callback) {
 
        var script = document.createElement("script")
        script.type = "text/javascript";
 
        if (script.readyState) { //IE
            script.onreadystatechange = function () {
                if (script.readyState == "loaded" || script.readyState == "complete") {
                    script.onreadystatechange = null;
                    callback();
                }
            };
        } else { //Others
            script.onload = function () {
                callback();
            };
        }
 
        script.src = url;
        document.getElementsByTagName("head")[0].appendChild(script);
    }
 
    loadScript("https://www.neowauk.com/EventProvider/countdown.js", function () {
 
         //jQuery loaded
        // console.log('CountDown loaded');
 
    });
})();
var fromMobileDevice="no";
var minifyFactorCaptured="1";

var repeat ="no";

function initiateAgain()
{
	
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = urlcalled ;
	document.body.appendChild(script);
}


(function () {
	 
    function loadScriptfb(url, callback) {
 
        var script = document.createElement("script")
        script.type = "text/javascript";
 
        if (script.readyState) { //IE
            script.onreadystatechange = function () {
                if (script.readyState == "loaded" || script.readyState == "complete") {
                    script.onreadystatechange = null;
                    callback();
                }
            };
        } else { //Others
            script.onload = function () {
                callback();
            };
        }
 
        script.src = url;
        document.getElementsByTagName("head")[0].appendChild(script);
    }
 
   // loadScriptfb("https://connect.facebook.net/en_US/all.js#appId=317443385033212&amp;xfbml=1", function () {
	loadScriptfb("https://connect.facebook.net/en_US/sdk.js#xfbml=1&version=v3.0", function () {

 
         //jQuery loaded
         //console.log('fb loaded');
 
    });
 
 
})();


(function () {
	 
    function loadcss(url, callback) {
 
        var script = document.createElement("link")
        script.setAttribute("rel", "stylesheet")
        script.setAttribute("type", "text/css")
        script.setAttribute("href", url)
 
        if (script.readyState) { //IE
            script.onreadystatechange = function () {
                if (script.readyState == "loaded" || script.readyState == "complete") {
                    script.onreadystatechange = null;
                    callback();
                }
            };
        } else { //Others
            script.onload = function () {
                callback();
            };
        }
 
        script.src = url;
        document.getElementsByTagName("head")[0].appendChild(script);
    }
 
    loadcss("https://fonts.googleapis.com/css?family=Lato|Inconsolata|Montserrat|Roboto|Playfair+Display|Alegreya|Arimo|Chivo|Karla|libre-baskerville|Merriweather|Raleway|Lora|Muli|Newton|archivo-narrow|roboto-slab|Domine|Questrial|Signika|Titillium-Web|Bitter|Arvo|Dosis|varela-round|old-standard-tt", function () {
 
         //jQuery loaded
         //console.log('css loaded');
 
    });
 
 
})();

function loadScriptfb(url, callback) {
 
        var script = document.createElement("script")
        script.type = "text/javascript";
 
        if (script.readyState) { //IE
            script.onreadystatechange = function () {
                if (script.readyState == "loaded" || script.readyState == "complete") {
                    script.onreadystatechange = null;
                    callback();
                }
            };
        } else { //Others
            script.onload = function () {
                callback();
            };
        }
 
        script.src = url;
        document.getElementsByTagName("head")[0].appendChild(script);
    }

function fetcheventforreview(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {
	//alert("here");
	onreview ="yes";  
	review ="yes";
	lastname = lastname+"~*12";
	var number ="squestionvalue";
	orderid =orderid+"@d"+number;

	/*if (getCookie("bq123")=='')
	{
		setCookie("bq123", Math.random(), "90",sitename);
	}
	sitename = getCookie("bq123")+"kidi"+sitename;*/

	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplay" ;
	url1 = "https://www.neowauk.com//EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
	if (window.XMLHttpRequest) {
		req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalue+"$"+ Math.random() ;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = checkurl;
	//script.src = url1;
	document.body.appendChild(script);

}

function fetcheventforreviewforsurvey(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {
	lastname = lastname+"~*surveysecond";
	lastnamecheck=lastname;
	var number ="squestionvalue";
	orderid =orderid+"@d"+number;

	if (getCookie("bq123")=='')
	{
		setCookie("bq123", Math.random(), "90",sitename);
	}
	sitename = getCookie("bq123")+"kidi"+sitename;
	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplay" ;
	url1 = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
	if (window.XMLHttpRequest) {
	req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
	req = new ActiveXObject("Microsoft.XMLHTTP");
			}
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = checkurl;
	document.body.appendChild(script);
}

function executeeventwithtimeoutforreview(waitimagevalue)
{	   
	var divTag =  document.getElementById('div1');
	var divTagContent = document.getElementById("divContent");
	var waitimage = "<img src=\""+waitimagevalue+"\">";
	divTagContent.innerHTML=waitimage;
	divTagContent.setAttribute("align","center");
	document.getElementById("divButton").style.visibility="hidden";
	setTimeout( "executeevent()",1000);
}

// called by the remote script upon successful execution
function processResponse(response,div) { 

    document.getElementById(div.divid).innerHTML = response.json;
  //  alert (response.json);
	launchJavascript(response.json);
}


//and execute any javascript embedded in the code
function launchJavascript(responseText) {
  // RegExp from prototype.sonio.net
  var ScriptFragment = '(?:<script.*?>)((\n|.)*?)(?:</script>)';           
  var match    = new RegExp(ScriptFragment, 'img');
  var scripts  = responseText.match(match);
  if(scripts) {
	var js = '';
    for(var s = 0; s < scripts.length; s++) {
        var match = new RegExp(ScriptFragment, 'im');
			js += scripts[s].match(match)[1];
        }
        eval(js);
	}
}

// changed the delimiter from  : to and only number is assigned to cookie. Need to revisit and review
function setCookie(cname, cvalue, exdays,sitenamedomain) {
    var d = new Date();
    d.setTime(d.getTime() + (exdays*24*60*60*1000));
    var expires = "expires="+d.toGMTString();
//    document.cookie = cname + "=" + cvalue + "; " + expires;
	sitenamedomain =sitenamedomain .substring(sitenamedomain.indexOf('.')+1)
	//document.cookie = cname+"="+cvalue+expires +'; domain=mybigcommerce.com ';
	//document.cookie = cname+"="+cvalue+","+expires+ ', domain='+sitenamedomain ;
	//adding time paramater  to see if cookie sticks 
	document.cookie = cname+"="+cvalue+","+expires+";path=/" ;
	//alert(document.cookie);
}

function getCookie(cname) {
    var name = cname + "=";
	//console.log("The Cookies" + document.cookie);
    var ca = document.cookie.split(';');
 	//alert(ca);
    for(var i=0; i<ca.length; i++) {
        var c = ca[i];
	//alert(c);
        while (c.charAt(0)==' ') c = c.substring(1);
        if (c.indexOf(name) != -1) return c.substring(name.length, c.length).replace(":path=/","");
    }
    return "";
}

function checkCookie() {
    var user = getCookie("username");
    if (user != "") {
        alert("Welcome again " + user);
    } else {
        user = prompt("Please enter your name:", "");
        if (user != "" && user != null) {
            setCookie("username", user, 365);
        }
    }
}

var theWheel;
var theNwWheel;
function createWheelMobile(prizes)
{ 
	//var prizes = document.getElementsByName('prize');
	//alert("prizes[0]--"+prizes[0].value);
	var temp = new Array();
	// this will return an array with strings "1", "2", etc.
	temp = prizes.split("n1e9");
	var temp0span= temp[0].split("m1e7");
	var temp1span= temp[1].split("m1e7");
	var temp2span= temp[2].split("m1e7");
	var temp3span= temp[3].split("m1e7");
	var temp4span= temp[4].split("m1e7");
	var temp5span= temp[5].split("m1e7");

	//added for image rendering in 
	/*if(temp0span[0].indexOf("http")!=-1)
	{
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder1 class=wheelSegmentImage style=display:none; src="+temp0span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder2 class=wheelSegmentImage style=display:none; src="+temp1span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder3 class=wheelSegmentImage style=display:none; src="+temp2span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder4 class=wheelSegmentImage style=display:none; src="+temp3span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder5 class=wheelSegmentImage style=display:none; src="+temp4span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder6 class=wheelSegmentImage style=display:none; src="+temp5span[0]+">");
	}*/	
    //added for image rendering in 
	if(temp0span[0].indexOf("http")!=-1)
	{
		console.log("temp0span[0]-->",temp0span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder1 class=wheelSegmentImage style=display:none; src="+temp0span[0]+">");

	}		
	
	//added for image rendering in 
	if(temp1span[0].indexOf("http")!=-1)	
	{	
		console.log("temp1span[0]-->",temp1span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder2 class=wheelSegmentImage style=display:none; src="+temp1span[0]+">");
	}	
	//added for image rendering in 
	if(temp2span[0].indexOf("http")!=-1)	
	{	
		console.log("temp2span[0]-->",temp2span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder3 class=wheelSegmentImage style=display:none; src="+temp2span[0]+">");
	}	
	//added for image rendering in 
	if(temp3span[0].indexOf("http")!=-1)
	{		
		console.log("temp3span[0]-->",temp3span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder4 class=wheelSegmentImage style=display:none; src="+temp3span[0]+">");
	}
		//added for image rendering in 
	if(temp4span[0].indexOf("http")!=-1)	
	{	
		console.log("temp4span[0]-->",temp4span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder5 class=wheelSegmentImage style=display:none; src="+temp4span[0]+">");
	}
	//added for image rendering in 
	if(temp5span[0].indexOf("http")!=-1)	
	{	
		console.log("temp5span[0]-->",temp5span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder6 class=wheelSegmentImage style=display:none; src="+temp5span[0]+">");
	}	


	//adding to not to disturb existing wheels
	var color0;
	var color1;
	var color2;
	var color3;
	var color4;
	var color5;

	if(temp0span[1].indexOf("<br>")!=-1)
	color0= "#FFB6C1";
	else
	color0 ="#"+temp0span[1];

	if(temp1span[1].indexOf("<br>")!=-1)
	color1= "#DEB887";
	else
	color1 = "#"+temp1span[1];

	if(temp2span[1].indexOf("<br>")!=-1)
	color2= "#A1CAD8";
	else
	color2 = "#"+temp2span[1];

	if(temp3span[1].indexOf("<br>")!=-1)
	color3= "#e7706f";
	else
	color3 = "#"+temp3span[1];

	if(temp4span[1].indexOf("<br>")!=-1)
	color4= "#eae56f";
	else
	color4 = "#"+temp4span[1];

	if(temp5span[1].indexOf("<br>")!=-1)
	color5= "#33FFBB";
	else
	color5 ="#"+temp5span[1];

	spinwheelsize = spinwheelsize.replace('px','');
	spinfontsize = spinfontsize.replace('px','');
	spinfontstyle = spinfontstyle.replace('px','');
	spinfontcolor = spinfontcolor.replace('px','');
	console.log("creating wheel");
	var loadednumber=0;
	//if(temp0span[0].indexOf("http")!=-1)
	//{
	var nw$div = nw$("#json-storeobj-"+selectedEventId); // Replace 'yourDivId' with the actual ID of your div
    var nw$images = nw$div.find('.wheelSegmentImage');
    var totalImages = nw$images.length;
   // var loadedImagesCount = 0;
   console.log(" the totalImages...",totalImages);
	if(nw$('.wheelSegmentImage').length>0)
	{	
	nw$('.wheelSegmentImage').load(function() {
		console.log(" the image loaded...");

		setTimeout(function() {
			loadednumber=loadednumber+1;
			console.log("loaded value.."+loadednumber);
			if (loadednumber>=totalImages)
			{
				theWheel = new Winwheel({
					'numSegments'  : 6,     // Specify number of segments.
					'outerRadius'  : spinwheelsize,   // Set outer radius so wheel fits inside the background.
					'textFontSize' : spinfontsize,    // Set font size as desired.
					'textFillStyle': spinfontcolor,	
					'textFontFamily': spinfontstyle,
					'borderColor' :wheelBorderColor,	
					'strokeStyle'  : '',
					'segments'     :        // Define segments including colour and text.
					[
					{'fillStyle' : color0, 'text' : temp0span[0],'width' : temp0span[2],'height': temp0span[3],'left' : temp0span[4],'top': temp0span[5]},
					{'fillStyle' : color1, 'text' : temp1span[0], 'width' : temp1span[2],'height': temp1span[3],'left' : temp1span[4],'top': temp1span[5]},
					{'fillStyle' : color2, 'text' : temp2span[0],'width' : temp2span[2],'height': temp2span[3],'left' : temp2span[4],'top': temp2span[5]},
					{'fillStyle' : color3, 'text' : temp3span[0],'width' : temp3span[2],'height': temp3span[3],'left' : temp3span[4],'top': temp3span[5]},
					{'fillStyle' : color4, 'text' : temp4span[0],'width' : temp4span[2],'height': temp4span[3],'left' : temp4span[4],'top': temp4span[5]},
					{'fillStyle' : color5, 'text' : temp5span[0],'width' : temp5span[2],'height': temp5span[3],'left' : temp5span[4],'top': temp5span[5]},
					],
					'animation' :           // Specify the animation to use.
					{
						'type'     : 'spinToStop',
						'duration' : 5,     // Duration in seconds.
						'spins'    : 8,     // Number of complete spins.
						'callbackFinished' : 'alertPrizeNw('+selectedEventId+')'
					}
			
				});
			}	

			},200);	
			

		});
	}
	else
	{
		theWheel = new Winwheel({
			'numSegments'  : 6,     // Specify number of segments.
			'outerRadius'  : spinwheelsize,   // Set outer radius so wheel fits inside the background.
			'textFontSize' : spinfontsize,    // Set font size as desired.
			'textFillStyle': spinfontcolor,	
			'textFontFamily': spinfontstyle,
			'borderColor' :wheelBorderColor,	
			'strokeStyle'  : '',
			'segments'     :        // Define segments including colour and text.
			[
			{'fillStyle' : color0, 'text' : temp0span[0]},
			{'fillStyle' : color1, 'text' : temp1span[0] },
			{'fillStyle' : color2, 'text' : temp2span[0]},
			{'fillStyle' : color3, 'text' : temp3span[0]},
			{'fillStyle' : color4, 'text' : temp4span[0]},
			{'fillStyle' : color5, 'text' : temp5span[0]},
			],
			'animation' :           // Specify the animation to use.
			{
				'type'     : 'spinToStop',
				'duration' : 5,     // Duration in seconds.
				'spins'    : 8,     // Number of complete spins.
				'callbackFinished' : 'alertPrizeNw('+selectedEventId+')'
			}
		});

	}	



			
 }

function createWheel(prizes,selectedEventId)
{ 
	var temp = new Array();
	// this will return an array with strings "1", "2", etc.
	temp = prizes.split("n1e9");
	console.log("temp[0]-->",temp[0]);
	var temp0span= temp[0].split("m1e7");
	console.log("temp[1]-->",temp[1]);
	var temp1span= temp[1].split("m1e7");
	var temp2span= temp[2].split("m1e7");
	var temp3span= temp[3].split("m1e7");
	var temp4span= temp[4].split("m1e7");
	var temp5span= temp[5].split("m1e7");
	//added for image rendering in wheel
	console.log("temp0span ",temp0span[0]);
	console.log("temp1span ",temp1span[0]);
	console.log("temp2span ",temp2span[0]);
	console.log("temp3span ",temp3span[0]);
	console.log("temp4span ",temp4span[0]);

    console.log("width  ",temp0span[2]);
	console.log("width  ",temp1span[2]);
	console.log("width  ",temp2span[2]);
	console.log("width ",temp3span[2]);
	console.log("width ",temp4span[2]);
	console.log("width ",temp5span[2]);	

	console.log("height ",temp0span[3]);
	console.log("height ",temp1span[3]);
	console.log("height",temp2span[3]);
	console.log("height ",temp3span[3]);
	console.log("height ",temp4span[3]);
	console.log("height ",temp5span[3]);
	

	/*if(temp0span[0].indexOf("http")!=-1)
	{
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder1 class=wheelSegmentImage style=display:none; src="+temp0span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder2 class=wheelSegmentImage style=display:none; src="+temp1span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder3 class=wheelSegmentImage style=display:none; src="+temp2span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder4 class=wheelSegmentImage style=display:none; src="+temp3span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder5 class=wheelSegmentImage style=display:none; src="+temp4span[0]+">");
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder6 class=wheelSegmentImage style=display:none; src="+temp5span[0]+">");
	}*/

	if(temp0span[0].indexOf("http")!=-1)
	{
		console.log("temp0span[0]-->",temp0span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder1 class=wheelSegmentImage style=display:none; src="+temp0span[0]+">");

	}		
	
	//added for image rendering in 
	if(temp1span[0].indexOf("http")!=-1)	
	{	
		console.log("temp1span[0]-->",temp1span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder2 class=wheelSegmentImage style=display:none; src="+temp1span[0]+">");
	}	
	//added for image rendering in 
	if(temp2span[0].indexOf("http")!=-1)	
	{	
		console.log("temp2span[0]-->",temp2span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder3 class=wheelSegmentImage style=display:none; src="+temp2span[0]+">");
	}	
	//added for image rendering in 
	if(temp3span[0].indexOf("http")!=-1)
	{		
		console.log("temp3span[0]-->",temp3span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder4 class=wheelSegmentImage style=display:none; src="+temp3span[0]+">");
	}
		//added for image rendering in 
	if(temp4span[0].indexOf("http")!=-1)	
	{	
		console.log("temp4span[0]-->",temp4span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder5 class=wheelSegmentImage style=display:none; src="+temp4span[0]+">");
	}
	//added for image rendering in 
	if(temp5span[0].indexOf("http")!=-1)	
	{	
		console.log("temp5span[0]-->",temp5span[0])	;
		nw$("#json-storeobj-"+selectedEventId).append("<img id=wheelImageHolder6 class=wheelSegmentImage style=display:none; src="+temp5span[0]+">");
	}	




	//adding to not to disturb existing wheels
	var color0;
	var color1;
	var color2;
	var color3;
	var color4;
	var color5;

	if(temp0span[1].indexOf("<br>")!=-1)
	color0= "#FFB6C1";
	else
	color0 ="#"+temp0span[1];

	if(temp1span[1].indexOf("<br>")!=-1)
	color1= "#DEB887";
	else
	color1 = "#"+temp1span[1];

	if(temp2span[1].indexOf("<br>")!=-1)
	color2= "#A1CAD8";
	else
	color2 = "#"+temp2span[1];

	if(temp3span[1].indexOf("<br>")!=-1)
	color3= "#e7706f";
	else
	color3 = "#"+temp3span[1];

	if(temp4span[1].indexOf("<br>")!=-1)
	color4= "#eae56f";
	else
	color4 = "#"+temp4span[1];

	if(temp5span[1].indexOf("<br>")!=-1)
	color5= "#33FFBB";
	else
	color5 ="#"+temp5span[1];

	spinwheelsize = spinwheelsize.replace('px','');
	spinfontsize = spinfontsize.replace('px','');
	spinfontstyle = spinfontstyle.replace('px','');
	spinfontcolor = spinfontcolor.replace('px','');

	//console.log("goint to create wheel- wheelBorderColor",wheelBorderColor);
	if(wheelBorderColor.indexOf("http")!=-1)
		wheelBorderColor="lightgrey";
	
	document.fonts.load('16px "'+spinfontstyle+'"').then(() => {
	// Make font using elements visible
	//console.log("spinwheel before font loaded")
	var loadednumber=0;
	//if(temp0span[0].indexOf("http")!=-1)
	//{
	var nw$div = nw$("#json-storeobj-"+selectedEventId); // Replace 'yourDivId' with the actual ID of your div
    var nw$images = nw$div.find('.wheelSegmentImage');
    var totalImages = nw$images.length;
   // var loadedImagesCount = 0;
   console.log(" the totalImages...",totalImages);
	if(nw$('.wheelSegmentImage').length>0)
	{	
	nw$('.wheelSegmentImage').load(function() {
		console.log(" the image loaded...");

		setTimeout(function() {
			loadednumber=loadednumber+1;
			console.log("loaded value.."+loadednumber);
			if (loadednumber>=totalImages)
			{
				theWheel = new Winwheel({
					'numSegments'  : 6,     // Specify number of segments.
					'outerRadius'  : spinwheelsize,   // Set outer radius so wheel fits inside the background.
					'textFontSize' : spinfontsize,    // Set font size as desired.
					'textFillStyle': spinfontcolor,	
					'textFontFamily': spinfontstyle,
					'borderColor' :wheelBorderColor,	
					'strokeStyle'  : '',
					'segments'     :        // Define segments including colour and text.
					[
					{'fillStyle' : color0, 'text' : temp0span[0],'width' : temp0span[2],'height': temp0span[3],'left' : temp0span[4],'top': temp0span[5]},
					{'fillStyle' : color1, 'text' : temp1span[0], 'width' : temp1span[2],'height': temp1span[3],'left' : temp1span[4],'top': temp1span[5]},
					{'fillStyle' : color2, 'text' : temp2span[0],'width' : temp2span[2],'height': temp2span[3],'left' : temp2span[4],'top': temp2span[5]},
					{'fillStyle' : color3, 'text' : temp3span[0],'width' : temp3span[2],'height': temp3span[3],'left' : temp3span[4],'top': temp3span[5]},
					{'fillStyle' : color4, 'text' : temp4span[0],'width' : temp4span[2],'height': temp4span[3],'left' : temp4span[4],'top': temp4span[5]},
					{'fillStyle' : color5, 'text' : temp5span[0],'width' : temp5span[2],'height': temp5span[3],'left' : temp5span[4],'top': temp5span[5]},
					],
					'animation' :           // Specify the animation to use.
					{
						'type'     : 'spinToStop',
						'duration' : 5,     // Duration in seconds.
						'spins'    : 8,     // Number of complete spins.
						'callbackFinished' : 'alertPrizeNw('+selectedEventId+')'
					}
			
				});
			}	

			},200);	
			

		});
	}
	else
	{
		theWheel = new Winwheel({
			'numSegments'  : 6,     // Specify number of segments.
			'outerRadius'  : spinwheelsize,   // Set outer radius so wheel fits inside the background.
			'textFontSize' : spinfontsize,    // Set font size as desired.
			'textFillStyle': spinfontcolor,	
			'textFontFamily': spinfontstyle,
			'borderColor' :wheelBorderColor,	
			'strokeStyle'  : '',
			'segments'     :        // Define segments including colour and text.
			[
			{'fillStyle' : color0, 'text' : temp0span[0]},
			{'fillStyle' : color1, 'text' : temp1span[0] },
			{'fillStyle' : color2, 'text' : temp2span[0]},
			{'fillStyle' : color3, 'text' : temp3span[0]},
			{'fillStyle' : color4, 'text' : temp4span[0]},
			{'fillStyle' : color5, 'text' : temp5span[0]},
			],
			'animation' :           // Specify the animation to use.
			{
				'type'     : 'spinToStop',
				'duration' : 5,     // Duration in seconds.
				'spins'    : 8,     // Number of complete spins.
				'callbackFinished' : 'alertPrizeNw('+selectedEventId+')'
			}
		});

	}	



			});			
 }
// Vars used by the code in this page to do power controls.
var wheelPower    = 0;
var wheelSpinning = false;

// -------------------------------------------------------
// Function to handle the onClick on the power buttons.
// -------------------------------------------------------
function powerSelected(powerLevel)
{
	// Ensure that power can't be changed while wheel is spinning.
	if (wheelSpinning == false)
	{
		// Reset all to grey incase this is not the first time the user has selected the power.
		document.getElementById('pw1').className = "";
		document.getElementById('pw2').className = "";
		document.getElementById('pw3').className = "";
		
		// Now light up all cells below-and-including the one selected by changing the class.
		if (powerLevel >= 1)
		{
			document.getElementById('pw1').className = "pw1";
		}
			
		if (powerLevel >= 2)
		{
			document.getElementById('pw2').className = "pw2";
		}
			
		if (powerLevel >= 3)
		{
			document.getElementById('pw3').className = "pw3";
		}
		
		// Set wheelPower var used when spin button is clicked.
		wheelPower = powerLevel;
		
		// Light up the spin button by changing it's source image and adding a clickable class to it.
		document.getElementById('spin_button').src = "spin_on.png";
		document.getElementById('spin_button').className = "clickable";
	}
}

// -------------------------------------------------------
// Click handler for spin button.
// -------------------------------------------------------
function startSpin()
{
	// Ensure that spinning can't be clicked again while already running.
	if (wheelSpinning == false)
	{
		// Based on the power level selected adjust the number of spins for the wheel, the more times is has
		// to rotate with the duration of the animation the quicker the wheel spins.
		if (wheelPower == 1)
		{
			theWheel.animation.spins = 3;
		}
		else if (wheelPower == 2)
		{
			theWheel.animation.spins = 8;
		}
		else if (wheelPower == 3)
		{
			theWheel.animation.spins = 15;
		}
		
		// Disable the spin button so can't click again while wheel is spinning.
		// document.getElementById('spin_button').src       = "spin_off.png";
		//  document.getElementById('spin_button').className = "";
		
		// Begin the spin animation by calling startAnimation on the wheel object.
		theWheel.startAnimation();
		
		// Set to true so that power can't be changed and spin button re-enabled during
		// the current animation. The user will have to reset before spinning again.
		wheelSpinning = true;
	}
}

// -------------------------------------------------------
// Click handler for spin button. Neowauk version to avoid conflict with other apps
// -------------------------------------------------------
function startSpinNw()
{
	// Ensure that spinning can't be clicked again while already running.
	//console.log("In SpinNw..");
	if (wheelSpinning == false)
	{
		// Based on the power level selected adjust the number of spins for the wheel, the more times is has
		// to rotate with the duration of the animation the quicker the wheel spins.
		if (wheelPower == 1)
		{
			theWheel.animation.spins = 3;
		}
		else if (wheelPower == 2)
		{
			theWheel.animation.spins = 8;
		}
		else if (wheelPower == 3)
		{
			theWheel.animation.spins = 15;
		}
		
		// Disable the spin button so can't click again while wheel is spinning.
		// document.getElementById('spin_button').src       = "spin_off.png";
		//  document.getElementById('spin_button').className = "";
		
		var segmentNumber = wonSegment;
		//console.log("wonSegment..",wonSegment);
		if (segmentNumber!="random") {
			// Get random angle inside specified segment of the wheel.
			let stopAt = theWheel.getRandomForSegment(segmentNumber);

			// Important thing is to set the stopAngle of the animation before stating the spin.
			theWheel.animation.stopAngle = stopAt;
		}	
			// Get random angle inside specified segment of the wheel.
		//	let stopAt = theWheel.getRandomForSegment(segmentNumber);

			// Important thing is to set the stopAngle of the animation before stating the spin.
		//	theWheel.animation.stopAngle = stopAt;
		// Begin the spin animation by calling startAnimation on the wheel object.
		theWheel.startAnimationNw();
		
		// Set to true so that power can't be changed and spin button re-enabled during
		// the current animation. The user will have to reset before spinning again.
		wheelSpinning = true;
	}
}

// -------------------------------------------------------
// Function for reset button.
// -------------------------------------------------------
function resetWheel()
{
	theWheel.stopAnimation(false);  // Stop the animation, false as param so does not call callback function.
	theWheel.rotationAngle = 0;     // Re-set the wheel angle to 0 degrees.
	theWheel.draw();                // Call draw to render changes to the wheel.
	
	document.getElementById('pw1').className = "";  // Remove all colours from the power level indicators.
	document.getElementById('pw2').className = "";
	document.getElementById('pw3').className = "";
	
	wheelSpinning = false;          // Reset to false to power buttons and spin can be clicked again.
}

// -------------------------------------------------------
// Called when the spin animation has finished by the callback feature of the wheel because I specified callback in the parameters.
// -------------------------------------------------------
function alertPrizeNw(selectedEventId)
{
	selectedEventId = nw$(selectedEventId).attr("id");
	// Get the segment indicated by the pointer on the wheel background which is at 0 degrees.
	var winningSegment = theWheel.getIndicatedSegment();
	// Do basic alert of the segment text. You would probably want to do something more interesting with this information.
	if(nw$("#"+selectedEventId).find("#execbuttontext").length)
		var newDesign = true; 
	nw$("#"+selectedEventId).find("#textinbutton").html("");
	nw$("#"+selectedEventId).find("#mobiletextinbutton").html("");
	nw$("#"+selectedEventId).find("#neowaukemailbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	nw$("#"+selectedEventId).find("#mobileneowaukemailbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	nw$("#"+selectedEventId).find("#spinwheelbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	nw$("#"+selectedEventId).find("#mobilespinwheelbutton").html("<div class='nwspinner' style= 'left: auto;width: auto;height: auto;position: relative;top: 50%; transform: translateY(-50%);'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	if(newDesign)
	{
		nw$("#"+selectedEventId).find(".nwspinner").css("top","27%");
		nw$("#"+selectedEventId).find(".nwspinner").css("transform","none");
	}
	setTimeout( "executewheelprize(theWheel.getIndicatedSegment().text.replace('%',''),"+selectedEventId+","+theWheel.getIndicatedSegmentNumber()+")",1000);  
}

function initiatewheel(prizes,exitFlag,selectedEventId)
{
	var wheelScriptUrl;
	console.log("event id ininitiate wheel  ",selectedEventId);
	if(selectedEventId.indexOf('c7108')!=-1||selectedEventId.indexOf('c9759')!=-1)
		wheelScriptUrl = "https://www.neowauk.com/EventProvider/WinwheelNwImage.js";
	else
		wheelScriptUrl = "https://www.neowauk.com/EventProvider/WinwheelNw.js";

	//loadScriptfb("https://www.neowauk.com/EventProvider/WinwheelNw.js", function () {
	loadScriptfb(wheelScriptUrl, function () {
		//console.log('wheeljsloaded loaded-1');
		loadScriptfb("https://www.neowauk.com/EventProvider/TweenMax.min.js", function () {
			//console.log('tweetjsjsloaded loaded');
			//if(exitFlag!='Y')
		//	document.getElementById("luckybox").style.display ="block";
		});
		createWheel(prizes,selectedEventId);
	//if(exitFlag!='Y')
	//document.getElementById("luckybox").style.display ="block";
	});
}

function initiatewheelmobile(prizes,exitFlag)
{
	loadScriptfb("https://www.neowauk.com/EventProvider/WinwheelNw.js", function () {
    //console.log('wheeljsloaded loaded-1');
	loadScriptfb("https://www.neowauk.com/EventProvider/TweenMax.min.js", function () {
        // console.log('tweetjsjsloaded loaded');

	if(exitFlag!='Y')
		document.getElementById("luckybox").style.display ="block";
    });

	createWheelMobile(prizes);
	if(exitFlag!='Y')
		document.getElementById("luckybox").style.display ="block";
 });

}

function executewheelprize(offerwon,selectedEventId,actualWonSegment) {
	//console.log("actualWonSegment",actualWonSegment);
	selectedEventId = nw$(selectedEventId).attr("id")
	offerwon = offerwon.replace	("$","dollar");
	var firstnamevalue =firstNameFromJava;
	firstnamevalue = "neowauk";
	var lastnamevalue = lastNameFromJava;
	var companyidvalue = companyid1;
	var sitenamevalue = siteNameFromJava;
	var emailidvalue = emailid1;
	emailidvalue="neowauk@gmail.com";
	var ordertotalvalue = orderTotalFromJava;
	var orderidvalue = orderIdFromJava;
	questionidvalue = "wheelcoupon"+ offerwon; 
	eventtypevalue = selectedevent;
	var companyidvalue = companyid1;
	//added on 11/30/2021
	eventtypevalue = selectedEventId;
	var answerboxvalue = ans;
	var  methodexecute = displayresultonpage
	//var  pagevalueexecute= "execute$"+companyidvalue+"$"+sitenamevalue+"$"+emailidvalue+"$"+ firstnamevalue+"$"+lastnamevalue+"$"+ordertotalvalue+"$"+orderidvalue+"$"+eventtypevalue+"$"+answerboxvalue+"$"+questionidvalue;
	var  pagevalueexecute= "execute$"+companyid1+"$"+sitename1+"$"+emailid1+"$"+ firstname1+"$"+lastname1+"$"+ordertotal1+"$"+orderid1+"$"+eventtype1+"$"+answerboxvalue+"$"+questionidvalue;

	//commented on 11/30/2021
	//if(window.location.href.indexOf('previewfromneowauk')!=-1)
	//	eventtypevalue ="beforecheckout";
	
	var url1 = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalueexecute;
	if (window.XMLHttpRequest) {
		req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	methodexecute = displayonpage;
	pagevalueexecute="execute$"+companyidvalue+"$"+sitenamevalue+"$"+emailidvalue+"$"+ firstnamevalue+"$"+lastnamevalue+"$"+ordertotalvalue+"$"+orderidvalue+"$"+selectedEventId+"$"+"displayonpage"+"$"+answerboxvalue+"$"+questionidvalue+"$"+Math.random();
	//pagevalueexecute="execute$"+companyidvalue+"$"+sitenamevalue+"$"+emailidvalue+"$"+ firstnamevalue+"$"+lastnamevalue+"$"+ordertotalvalue+"$"+orderidvalue+"$"+eventtypevalue+"$"+"displayonpage"+"$"+answerboxvalue+"$"+questionidvalue+"$"+Math.random();
	//pagevalueexecute="execute$"+companyid1+"$"+sitename1+"$"+emailid1+"$"+ firstname1+"$"+lastname1+"$"+ordertotal1+"$"+orderid1+"$"+selectedevent+"$"+"displayonpage"+"$"+answerboxvalue+"$"+questionidvalue+"$"+Math.random();
	url1 = "https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/"+pagevalueexecute;
	
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = url1;
	//document.body.appendChild(script);

	//REVERTED ON 1232021 AS SPIN WHEEL IS NOT PICKING THE CORRECT OFFER
	//added on 11/28/2021
	//console.log("actualWonSegment.toString",actualWonSegment.toString);
	//console.log("actualWonSegment.toString()",actualWonSegment.toString());
	var dataToBeSent  = {
		companyid : companyidvalue, //
		sitename: sitenamevalue,
		emailid: emailidvalue,

		firstname:firstnamevalue, 
		lastname:lastnamevalue,
		ordertotal: ordertotalvalue,
		orderid:orderidvalue,
		eventtype:eventtypevalue,
		answerboxvalue:answerboxvalue,
		questionid:questionidvalue,
		wonWheelSegment:actualWonSegment.toString()

		};

	nw$.ajax({
		type: 'PUT',
		
		url:'https://www.neowauk.com/EventProvider/rrh/popupcontentproviders/',
		contentType: 'application/json',
		data: JSON.stringify(dataToBeSent), 
	}).done(function(data, status, jqXHR){
   
  
		//console.log('SUCCESS');
		//console.log(data);
		rendernwbox(data);

	}).fail(function (msg) {
		console.log('FAIL');
	}).always(function (msg) {
		//console.log('ALWAYS');
	});

}


function fetcheventforexittrack(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {
	sitename1  =sitename;
	companyid1  =companyid;
	emailid1 =emailid;
	firstname1 = firstname;
	ordertotal1 = ordertotal;
	orderid1 =orderid;
	eventtype1 =eventtype;
	if(emailid=="")
		emailid =' ';
	if(firstname=="")
		firstname=' ';
	if(lastname=='')
		lastname=' ';
	if(ordertotal=='')
		ordertotal=' ';
	if(orderid=='')
		orderid=' ';	
	if(firstname=='Guest'||firstname=='print')
		firstname=' ';	
	if (getCookie("bq123")=='')
	{
		setCookie("bq123", Math.random(), "90",sitename);
	}
	sitename = getCookie("bq123")+"kidi"+sitename;
	var currentpageurl =location.href;

	currentpageurl =currentpageurl.split("http://").join("");
	currentpageurl =currentpageurl.split("https://").join("");
	currentpageurl =currentpageurl .split("/").join("n1w9");
	//added on 12192014 to replace the ? smybmol

	currentpageurl =currentpageurl .split("?").join("n1w8");
	var number ="squestionvalue";
	orderid =orderid+"@d"+number;
	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	//var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplay" ;
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplaydontcall" ;

	url1 = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
	if (window.XMLHttpRequest) {
	req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
	req = new ActiveXObject("Microsoft.XMLHTTP");
	}
	url1 = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = checkurl;
	//alert("callin");
	document.body.appendChild(script);
	//alert("calling");
	urlcalled = checkurl;
	urlforcheckout =  url1;
	//added for multiple calling starts
	if(x=="nothing")
		x= url1;
	else if(y=="nothing")
		y=url1;
	else
		z=url1;

	//added for multiple calling ends

 }
 
function fetcheventforclose(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype) {

	if(window.location.href.indexOf('previewfromneowauk')!=-1)
		return false;
	if(emailid=="")
		emailid =' ';
	if(firstname=="")
		firstname=' ';
	if(lastname=='')
		lastname=' ';
	if(ordertotal=='')
		ordertotal=' ';
	if(orderid=='')
		orderid=' ';	
	if(firstname=='Guest'||firstname=='print')
		firstname=' ';	
	if (getCookie("bq123")=='')
	{
		setCookie("bq123", Math.random(), "90",sitename);
	}
	sitename = getCookie("bq123")+"kidi"+sitename;
	var currentpageurl =location.href;
	currentpageurl =currentpageurl.split("http://").join("");
	currentpageurl =currentpageurl.split("https://").join("");
	currentpageurl =currentpageurl .split("/").join("n1w9");
	//added on 12192014 to replace the ? smybmol
	currentpageurl =currentpageurl .split("?").join("n1w8");
	var number ="squestionvalue";
	//orderid =orderid+"@d"+number;
	var pagevalue=	"fetch$"+companyid+"$"+sitename+"$"+emailid+"$"+ firstname+"$"+lastname+"$"+ordertotal+"$"+orderid+"$"+eventtype+"$"+"displayonpage";
	var urlclose ="";
	var checkurl = "https://www.neowauk.com/EventProvider/rrh/domaincheck/alreadytried12"+pagevalue+"$"+ Math.random()+"?callback=checkfordisplaydontcall" ;
	urlclose = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var method=checkfordisplay;
		
	if (window.XMLHttpRequest) {
		req = new XMLHttpRequest();
	} else if (window.ActiveXObject) {
		req = new ActiveXObject("Microsoft.XMLHTTP");
	}

	urlclose = "https://www.neowauk.com/EventProvider/rrh/eventproviders/"+pagevalue+"$"+ Math.random() ;
	var script = document.createElement("script");                
	script.type = "text/javascript";
	script.language = "javascript";
	script.src = checkurl;
	document.body.appendChild(script);
	urlcalledforcloseaction = checkurl;
	urlforcheckoutforcloseaction =  url1;
	eventtype =eventtype1;
	
	eventtype =eventtype1;	
}
 
function checkfordisplaydontcall()
{
	//console.log("close triggered");
}

function fetchnextfromtextboxsubmit(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype,answerselected,waitimagevalue,waitimagehtvalue) {
	var answerhtml = document.getElementById(answerselected).innerHTML;
	if(document.getElementById("answerbox")!=null)
	{
		var textareavalue = document.getElementById("answerbox").value;
		if(textareavalue.trim()=='')
		{
			nw$('#answerbox').addClass("myGlower");
			window.setInterval(function() {  
			nw$('#answerbox').toggleClass('active');
			}, 1000);
			return false;
		}	

	}	
	clickedOnSurvey ="yes";
	var divTag =  document.getElementById('div1');
    divTagContent = document.getElementById("divContent");
    var waitimage = "<img id =wtimage style=\"vertical-align:middle\" src=\""+waitimagevalue+"\">";
	var res = answerselected.split("zy");
	ans = res[0];
	answerchange(ans);
	
	if(presentationTypeFromJava=="modalpopup")
		nw$("#nwwrapper,#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:46%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	else
		nw$("#nwwrapper,#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");

	var actualanswer =res[0];
	var nextq =res[1];
	
	if(document.getElementById("answerbox")!=null)
	{
		
	}	ordertotal =ordertotal+"@2"+answerselected;

	var questionidvalue = currentQuestionId;
	ordertotal =ordertotal+"@2"+questionidvalue; 
	
	//added on 10292019
	if(document.getElementById("answerbox")!=null)
	{
		ordertotal =ordertotal +"@2"+textareavalue ;
	}	
	//added on 10142019
	if(answerselected.indexOf("closenwpop")!=-1)
	{
		nw$("#luckybox").css("display" ,"none");
		//return false;
	}
	let positionofq = answerselected.indexOf("q");
	let selectedEventId = answerselected.substr("0",positionofq);
	if(answerselected.indexOf("last")!=-1)
		executeeventwithtimeoutforsurvey(waitimagevalue,waitimagehtvalue,ans);
	else	

	if(window.location.href.indexOf('previewfromneowauk')!=-1)		
	{	
		fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,'beforeCheckout');
	}	
	else
	{
		//fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,'undefined');
			//fetcheventforreviewforsurvey(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype);
			fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,selectedEventId);
	}	
}

function fetchnextforcheckboxsurvey(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype,answerselected,waitimagevalue,waitimagehtvalue) {
	if(answerinaction== answerselected)
		return false;
	
	var answerSelectedSplit =  answerselected.split("zy");	
	answerinaction = answerselected;
	answerselected ="";
	
	var nextQ = answerSelectedSplit[1];
	var i =0;
	var nw$boxes = nw$('input[name=checkbox]:checked');nw$boxes.each(function(){
		//console.log(this.id);
		var checkBoxSelectedId = this.id.split("zy");
		if(i==0)
		answerselected =checkBoxSelectedId[0] ;
		else
		answerselected =answerselected+"^"+checkBoxSelectedId[0];
		//alert("..this.id.."+this.id);
		i=i+1;
		
	});
	answerselected =answerselected+"zy"+nextQ;
	//alert("..answerselected"+answerselected);
	
	let positionofq = answerselected.indexOf("q");
	let selectedEventId = answerselected.substr("0",positionofq);
	//alert("selectedEventId."+selectedEventId);
	var answerhtml = "test";
	if(nw$("#"+selectedEventId).find("#answerselected").length!=0)
		nw$("#"+selectedEventId).find("#answerselected").html();

	if(answerhtml.indexOf("surveytext")!=-1)
	{
		nw$(".submitbuttonwrap").css("display","block");
		return false;
	}
	if(nw$("#"+selectedEventId).find("#answerbox").length!=0)
	{
		var textareavalue = nw$("#"+selectedEventId).find("#answerbox").val();
	}
	clickedOnSurvey ="yes";
	var res = answerselected.split("zy");
	if(nw$("#nwwrapper").find('.answerareaboxwrap').length==0 && nw$("#mobilenwwrapper").find('.answerareaboxwrap').length ==0)
	{
		ans = res[0];
		answerchange(ans,"surveyoptionclick");
	}
	nw$("#nwwrapper").css("verticalAlign","middle");
	//console.log("preentationtypefromjava is",presentationTypeFromJava);
	if(presentationTypeFromJava=="modalpopup" && nw$(".previewwidget").length==0)
		nw$("#"+selectedEventId+">#wrapperforpop >#nwwrapper,#"+selectedEventId+">#wrapperforpop >#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:46%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
	else
	{
		nw$("#"+selectedEventId+">#nwwrapper,#"+selectedEventId+">#mobilenwwrapper").append("<div class='nwspinner' style= 'position: absolute;top: 50%;left:40%;opacity:.7 ; background:lightgrey;transform: translateY(-50%);padding:10px;border-radius:5px;'><div class='bounce1'></div> <div class='bounce2'></div><div class='bounce3'></div>");
		nw$(".previewwidget").find('.nwspinner').css("left","46%");
	}
	if(presentationTypeFromJava=="inpage" )
		nw$("#nwwrapper").find(".nwspinner").css("position","relative").css("top","50%").css("width","80px").css("left","47%");	

	//console.log("..the answer is--"+ans);
	var actualanswer =res[0];
	var nextq =res[1];
	if(document.getElementById("answerbox")!=null)
	{
		console.log("The Final answer selected "+answerselected);
	}	
	ordertotal =ordertotal+"@2"+answerselected;
	var questionidvalue = currentQuestionId;
	ordertotal =ordertotal+"@2"+questionidvalue; 
	//added on 10292019
	//console.log("document.getElementById-"+document.getElementById("answerbox"));
	if(document.getElementById("answerbox")!=null)
	{
		ordertotal =ordertotal +"@2"+textareavalue ;
		console.log("inside if loop val--"+textareavalue);
	}	
	//console.log("textarea val--"+ordertotal);
	//console.log("ordertotal.ssdef"+ordertotal);
	//added on 10142019
	if(answerselected.indexOf("closenwpop")!=-1)
	{
		nw$("#luckybox").css("display" ,"none");
	}
	if(answerselected.indexOf("last")!=-1)
		executeeventwithtimeoutforsurvey("surveyoptionclick",waitimagehtvalue,ans,selectedEventId);
	else	
		if(window.location.href.indexOf('previewfromneowauk')!=-1)
		{	
			fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,'beforeCheckout');
		}
		else
		{
			fetcheventforsurveynext(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,selectedEventId);
			//fetcheventforreviewforsurvey(companyid,sitename,emailid,firstname,lastname,ordertotal,orderid,eventtype);
		}	
}

function myScrollSpeedFunction(){

	//console.log("scroll speed..",my_scroll1());
		let scrollSpeed = my_scroll1();
		console.log("scroll speed.ssss.",scrollSpeed);
         if((scrollSpeed < -200||scrollSpeed > 200)&& shown=="no"){
             //Your code here to display Exit Intent popup
			console.log('Must show mobile Exit Intent popup')
			document.getElementById("luckybox").style.display='block';
			shown ="yes";
			$("#"+exitEventId).css("display","block");
			$("#"+exitEventId).addClass("modalDialog");
			$("#"+exitEventId).attr("align","center");
			//document.getElementById(exitEventId).classList.add('modalDialog');
			//∂document.getElementById(exitEventId).setAttribute("align","center");
			nw$("#"+exitEventId).css("left","0%");
			nw$("#"+exitEventId).css('position',"");
			//nw$("#"+stringobject.eventidrendered).find("#nwwrapper").css('position',"");
			//nw$("#"+stringobject.eventidrendered).find("#nwresultwrapper").css('position',"");
			nw$("#json-storeobj-"+stringobject.eventidrendered).attr("data-surveyactivated","yes");
         }
     
 }


// Shuffle function From http://stackoverflow.com/a/2450976
function shuffle(array) {
  var currentIndex = array.length, temporaryValue, randomIndex;
	
  while (0 !== currentIndex) {
    randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex -= 1;
    temporaryValue = array[currentIndex];
    array[currentIndex] = array[randomIndex];
    array[randomIndex] = temporaryValue;
  }

  return array;
}

// Initial Game

var symbols, opened = [],match = 0,
		moves = 0,
		$deck ,
		$scorePanel,
		$moveNum; 

function prepGame(){
	// symbols = ['bicycle', 'bicycle', 'leaf', 'leaf', 'cube', 'cube', 'anchor', 'anchor', 'paper-plane-o', 'paper-plane-o', 'bolt', 'bolt', 'bomb', 'bomb', 'diamond', 'diamond'];
	//symbols = ['bicycle', 'bicycle','leaf', 'leaf', 'cube', 'cube', 'anchor', 'anchor']
	//symbols = [nw$('.deck').data("symbols")];
	//console.log("nw$('.deck').-",nw$('.deck').attr("data-symbols"))
	if(nw$('.deck').attr("data-symbols")!=undefined )
		symbols= nw$('.deck').attr("data-symbols").split(',');
	else
	symbols = ['bicycle', 'bicycle','leaf', 'leaf', 'cube', 'cube', 'anchor', 'anchor'];

	console.log("symbols",symbols);
	opened = [];
		match = 0;
		moves = 0;
		$deck = nw$('.deck');
		
		$scorePanel = nw$('#score-panel');
		$moveNum = $scorePanel.find('.moves');
		$ratingStars = $scorePanel.find('i');
		
		delay = 800;
		gameCardsQTY = symbols.length / 2;
		rank3stars = gameCardsQTY + 2;
		rank2stars = gameCardsQTY + 6;
		rank1stars = gameCardsQTY + 10;
		$deck.find('.card').css("background",$deck.attr("data-defaultcolor"));
// Card flip
$deck.on('click', '.card:not(".match, .open")', function() {
	//alert(nw$(this).parents(".nwpopholder").attr('id'));
	if(nw$('.memoryshow').length > 1) { return true; }
	
	var $this = nw$(this),
			card = $this.context.innerHTML;
  $this.addClass('open memoryshow');
 // $deck.find('.open').css("background",$deck.attr("data-opencolor"));
console.log("pushing to opened", card);	
 opened.push(card);
 console.log("open", open);	

	// Compare with opened card
  if (opened.length > 1) {
	  console.log("..opened.length",opened.length);
	  console.log("..card",card);
	  console.log("..opened[0]",opened[0]);

    if (card === opened[0]) {
		console.log("..card",card);
      $deck.find('.open').addClass('match animated infinite rubberBand');
	 // $deck.find('.open').css("background",$deck.attr("data-matchcolor"));
	  
      setTimeout(function() {
        $deck.find('.match').removeClass('open memoryshow animated infinite rubberBand');
      }, delay);
      match++;
    } else {
      $deck.find('.open').addClass('notmatch animated infinite wobble');
	//  $deck.find('.open').css("background",$deck.attr("data-nomatchcolor"));
			setTimeout(function() {
				$deck.find('.open').removeClass('animated infinite wobble');
			}, delay / 1.5);
      setTimeout(function() {
        $deck.find('.open').removeClass('open memoryshow notmatch animated infinite wobble');
      }, delay);
    }
    opened = [];
		moves++;
		setRating(moves);
		$moveNum.html(moves);
  }
	var endGameendGame = nw$(this).parents(".nwpopholder").attr('id');
	//alert("pop ipd23.."+popId);
	// End Game if match all cards
	if (gameCardsQTY === match) {
		setRating(moves);
		var score = setRating(moves).score;
		setTimeout(function() {
			//alert(nw$(this).html());
			//alert(nw$(this).parents(".nwpopholder").attr('id'));
			endGame(moves, score,endGameendGame);
		}, 500);
  }
});
}




function initGame() {
	
	var cards = shuffle(symbols);
  	$deck.empty();
	$deck.css("display","inline-block");
  	match = 0;
  	moves = 0;
  	$moveNum.html(moves);
  	$ratingStars.removeClass('fa-star-o').addClass('fa-star');
	for (var i = 0; i < cards.length; i++) {
		$deck.append(nw$('<li class="card"><i class="fa fa-' + cards[i] + '"></i></li>'))
		$deck.find('.card').css("background",$deck.attr("data-defaultcolor"));
	}
};

// Set Rating and final Score
function setRating(moves) {
	var rating = 3;
	if (moves > rank3stars && moves < rank2stars) {
		$ratingStars.eq(2).removeClass('fa-star').addClass('fa-star-o');
		rating = 2;
	} else if (moves > rank2stars && moves < rank1stars) {
		$ratingStars.eq(1).removeClass('fa-star').addClass('fa-star-o');
		rating = 1;
	} else if (moves > rank1stars) {
		$ratingStars.eq(0).removeClass('fa-star').addClass('fa-star-o');
		rating = 0;
	}	
	return { score: rating };
};

// End Game
function endGame(moves, score,gamePopId) {
	//alert("1141");
	//executeeventwithtimeout('noimage','noimage',"test",nw$(this).parents(".nwpopholder").attr('id'));
	deckWon =true;
	executeeventwithtimeout('noimage','noimage',"test",gamePopId);

	//alertPrizeNw('+selectedEventId+')
	/*swal({
		allowEscapeKey: false,
		allowOutsideClick: false,
		title: 'Congratulations! You Won!',
		text: 'With ' + moves + ' Moves and ' + score + ' Stars.\nBoom Shaka Lak!',
		type: 'success',
		confirmButtonColor: '#9BCB3C',
		confirmButtonText: 'Play again!'
	}).then(function(isConfirm) {
		alert("22");
		alertPrizeNw('+selectedEventId+')*/
		
		/*if (isConfirm) {
			initGame();
		}
	})*/
}

function initRockPaperScissors(){
	//console.log("in rock12");
	const gameContainer = document.querySelector(".containernwrps"),
  	userResult = document.querySelector(".user_result img"),
  	cpuResult = document.querySelector(".cpu_result img"),
  	result = document.querySelector(".result"),
  	optionImages = document.querySelectorAll(".nw_rps_icon_link");
	// Loop through each option image element
	optionImages.forEach((image, index) => {
		//console.log("the index");
  		image.addEventListener("click", (e) => {			
			nw$(".nw_user_rps_icon").html('<span id="rock" style="padding:10px;margin-right:5px;display: inline-block;" class="nw_user_rps_icon"><i id="rock" class="far fa-hand-rock fa-rotate-90"></i></span>');
			nw$(".nw_cpu_rps_icon").html('<span id="rock" style="display: inline-block;padding:10px;margin-right:5px;"  class="fa-flip-horizontal nw_cpu_rps_icon"><i id="rock" class="far fa-hand-rock fa-rotate-90"></i></span>');
			console.log("hi");
    		image.classList.add("active");
    		// Loop through each option image again
    		optionImages.forEach((image2, index2) => {
      			// If the current index doesn't match the clicked index
      			// Remove the "active" class from the other option images
      			index !== index2 && image2.classList.remove("active");
    		});
    		gameContainer.classList.add("start");
			nw$('.nw_user_rps_icon').addClass("start");
			nw$('.nw_cpu_rps_icon').addClass("start");
    		    		let time = setTimeout(() => {
			nw$('.nw_user_rps_icon').removeClass("start");
			nw$('.nw_cpu_rps_icon').removeClass("start");
      		let customerSelected = e.target.parentElement.id;
      		if(e.target.parentElement.id=='')
			{				
				if(+e.target.parentElement.getAttribute("class").indexOf("rock")!=-1)
					customerSelected ="rock"
				if(+e.target.parentElement.getAttribute("class").indexOf("paper")!=-1)
					customerSelected ="paper"
				if(+e.target.parentElement.getAttribute("class").indexOf("scissors")!=-1)
					customerSelected ="scissors"
			}  
      		// Generate a random number between 0 and 2
      		let randomNumber = Math.floor(Math.random() * 3);
      		// Create an array of CPU image options	  
			let cpuChoices = ["rock", "paper", "scissors"];
      		// Set the CPU image to a random option from the array
      		//cpuResult.src = cpuImages[randomNumber];
			let cpuSelected = cpuChoices[randomNumber];			  
      		// Assign a letter value to the CPU option (R for rock, P for paper, S for scissors)
      		let cpuValue = ["R", "P", "S"][randomNumber];
      		// Assign a letter value to the clicked option (based on index)			  
			let userIndex =0;
			if(customerSelected=='rock')
			{
				userIndex =0;	
				nw$(".nw_user_rps_icon").html('<span id="rock" style="padding:10px;margin-right:5px" class="nw_user_rps_icon"><i id="rock" class="far fa-hand-rock fa-rotate-90"></i></span>');
			}	
			if(customerSelected=='paper')
			{
				userIndex =1;	
				nw$(".nw_user_rps_icon").html('<span id="paper" style="padding:10px;margin-right:5px" class="nw_user_rps_icon"><i id="rock" class="far fa-hand-paper fa-rotate-90"></i></span>');
			}	
			if(customerSelected=='scissors')
			{
				userIndex =2;	
				nw$(".nw_user_rps_icon").html('<span id="scissors" style="display: inline-block;padding:10px;margin-right:5px"  class="fa-flip-vertical nw_user_rps_icon"><i id="rock" class="far fa-hand-scissors fa-rotate-180"></i></span>');
			}				
			let userValue = ["R", "P", "S"][userIndex];
      		if(cpuValue=='R')
				  nw$(".nw_cpu_rps_icon").html('<span id="rock" style="display: inline-block;padding:10px;"  class="fa-flip-horizontal nw_cpu_rps_icon"><i id="rock" class="far fa-hand-rock fa-rotate-90"></i></span>');
			if(cpuValue=='P')
				nw$(".nw_cpu_rps_icon").html('<span id="paper" style="display: inline-block;padding:10px;"  class="fa-flip-horizontal nw_result_rps_icon"><i id="paper" class="far fa-hand-paper fa-rotate-90"></i></span>')	;
			if(cpuValue=='S')
				nw$(".nw_cpu_rps_icon").html('<span id="scissors" style="display: inline-block;padding:10px;"  class="fa-flip-horizontal1 nw_result_rps_icon"><i id="scissors" class="far fa-hand-scissors "></i></span>');
			
			let outcomes = {
				RR: "Draw",
				RP: "Cpu",
				RS: "User",
				PP: "Draw",
				PR: "User",
				PS: "Cpu",
				SS: "Draw",
				SR: "Cpu",
				SP: "User",
			};
      		// Look up the outcome value based on user and CPU options
      		let outComeValue = outcomes[userValue + cpuValue];
      		// Display the result
			//alert("outComeValue.."+outComeValue);
      		let resultIdentified = userValue === cpuValue ? "Match Draw" : `${outComeValue} Won!!`;
			console.log('outComeValue..',outComeValue);
			if(outComeValue=='User')
			{
				var endGameendGame = nw$("#rockpaperscissors").parents(".nwpopholder").attr('id');		
				console.log(" endGameendGame value..",endGameendGame);
				if(endGameendGame==undefined)
					var endGameendGame = nw$("#mobilerockpaperscissors").parents(".nwpopholder").attr('id');		
				console.log(" endGameendGame value..",endGameendGame);
				rockPaperScissorsWon=true;	
				executeeventwithtimeout('noimage','noimage',"test",endGameendGame);
			}

    		}, 2500);
  			});
		});
	}

