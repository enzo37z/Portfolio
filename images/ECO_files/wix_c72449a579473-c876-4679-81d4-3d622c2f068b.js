/*<script src="http://ajax.googleapis.com/ajax/libs/jquery/1.11.1/jquery.min.js"></script>
<script type="text/JavaScript" src="https://www.neowauk.com/EventProvider/EventProvider_src.js"></script>

<script type="text/javascript">

$(window).load(function() {

     fetcheventforcheckout("c64","nwshopify.myshopify.com","","","","",'');

    });
</script>*/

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
 
    loadScript("https://www.neowauk.com/EventProvider/EventProvider_src.js", function () {

var browserurl= window.location.href;     
         //jQuery loaded
         console.log('loaded');
         //document.write('<link rel="stylesheet" type="text/css" href="https://www.neowauk.com/WebSiteEventManager/pages/css/neowauk.css">')
         var divTagcss = document.createElement("div");
         divTagcss.id ="neowaukcss";
         divTagcss.innerHTML = '<link rel="stylesheet" type="text/css" href="https://www.neowauk.com/WebSiteEventManager/pages/css/neowauk.css">';
         document.body.appendChild(divTagcss);
 	var divTagInlinecss = document.createElement("div");
 	divTagInlinecss.id ="neowaukInLinecss";
         divTagInlinecss.innerHTML = '<style type = "text/css">.chrome input[type="radio"],.safari input[type="radio"]{display:compact;float:none;display:-webkit-inline-box;width: 10px;height: 10px;}.chrome input[type="radio"]:after,.safari input[type="radio"]:after{content:"";display:block;width: 8px;height: 8px;margin-top:-1px;} </style>';
         document.body.appendChild(divTagcss);

document.body.appendChild(divTagInlinecss);


         var divTag = document.createElement("div");
         divTag.id ="luckybox";
       divTag.style.zIndex = "99999";
    divTag.style.lineHeight = "1.2";
         document.body.appendChild(divTag);
 if(browserurl.indexOf("checkout") == -1 )
         fetcheventforcheckout("c7244","9a579473-c876-4679-81d4-3d622c2f068b","","","","",''); 
 if(browserurl.indexOf("checkout") != -1 )
         fetcheventforcheckout("c7244","9a579473-c876-4679-81d4-3d622c2f068b","","","","",''); 
    });
 
 
})();

//alert("in script");



