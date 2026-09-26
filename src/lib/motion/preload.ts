export const PRELOAD_STORAGE_KEY = "dhc:preloaded";

/**
 * Runs in <head> before first paint: flags JS for the pre-animation states and,
 * on the first visit of the session without reduced motion, the preloader.
 */
export const bootScript = `(function(){var d=document.documentElement;d.setAttribute("data-js","");try{if(!matchMedia("(prefers-reduced-motion: reduce)").matches&&!sessionStorage.getItem("${PRELOAD_STORAGE_KEY}")){d.setAttribute("data-preload","")}}catch(e){}})();`;
