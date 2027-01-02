/* Sinal do Grupo — medição GoatCounter sem cookies, sem identificar pessoas.
   Códigos criados 02/01/2027: dpcorp, piracidade, rbctc, novelinhas (painel privado).
   Contagem por imagem (sem script de terceiro): respeita DNT, nunca localhost. */
(function(){try{
 if(window.__sinalGrupo)return;window.__sinalGrupo=1;
 if(navigator.doNotTrack==="1"||window.doNotTrack==="1")return;
 var host=location.hostname;if(!host||host==="localhost"||host==="127.0.0.1")return;
 var p=location.pathname.toLowerCase(),codigo="dpcorp";
 if(host.indexOf("piracidade")!==-1)codigo="piracidade";
 else if(p.indexOf("rbctc")!==-1)codigo="rbctc";
 else if(p.indexOf("novelinha")!==-1)codigo="novelinhas";
 var img=new Image();
 img.src="https://"+codigo+".goatcounter.com/count?p="+encodeURIComponent(location.pathname+location.search)+"&t="+encodeURIComponent(document.title||"")+"&r="+encodeURIComponent(document.referrer||"");
}catch(e){}})();
