import React, { useState, useEffect } from 'react'
import { connect } from 'react-redux'

const Webtrekk = ({ cookieState, path }) => {

    const [loaded, setLoaded] = useState(false);

    useEffect(() => {
        if (!loaded && cookieState === true) {
            window._tiConfig = window._tiConfig || {
		        tiDomain: 'responder.wt-safetag.com',// Domain for tracking
		        tiId: '476651662471322',// Tracking ID
		        option: { }
	        };

	        /** start TagIntegration loader  */
	        (function(c,d,a,f){c.wts=c.wts||[];var g=function(b){var a="";b.customDomain&&b.customPath?a=b.customDomain+"/"+b.customPath:b.tiDomain&&b.tiId&&(a=b.tiDomain+"/resp/api/get/"+b.tiId+"?url="+encodeURIComponent(c.location.href)+"&v=5");if(b.option)for(var d in b.option)a+="&"+d+"="+encodeURIComponent(b.option[d]);return a};if(-1===d.cookie.indexOf("wt_r=1")){var e=d.getElementsByTagName(a)[0];a=d.createElement(a);a.async=!0;a.onload=function(){if("undefined"!==typeof c.wt_r&&!isNaN(c.wt_r)){var b=new Date,a=b.getTime()+1E3*parseInt(c.wt_r);b.setTime(a);d.cookie="wt_r=1;path=/;expires="+b.toUTCString()}};a.onerror=function(){"undefined"!==typeof c.wt_mcp_hide&&"function"===typeof c.wt_mcp_hide.show&&(c.wt_mcp_hide.show(),c.wt_mcp_hide.show=function(){})};a.src="//"+g(f);e.parentNode.insertBefore(a,e)}})(window,document,"script",_tiConfig);

            setLoaded(true)
        }
    }, [cookieState])

    useEffect(() => {
        if (loaded && cookieState !== true) {
            // If cookies are rejected and we've already loaded the script, we
            // have to reload the page to loose it.
            window.location.reload();
        }
    }, [cookieState, loaded])

    // Add in page tracking.
    useEffect(() => {
        if (loaded) {
            wts.push(['send', 'click',
                      {
                          linkId:'SPA sidevisning',
                          customClickParameter:{ 10: `SPA URL : ${window.location.origin + path}` }
                      }
                     ])
        }
    }, [path])

    return null
}

export default connect((store) => {return {
    cookieState: store.reducerPopout.cookieAccepted
}})(Webtrekk)
