/* Google map URLs use canonical stop names; localized labels stay in the interface. */
(() => {
    const location = name => `${name}, Sri Lanka`;
    function buildUrls(trip, language='en', apiKey='', focus='destination') {
        const origin=location(trip.stops[0].name);
        const destination=location(trip.stops.at(-1).name);
        const stop=focus==='origin'?origin:destination;
        const directions=new URL('https://www.google.com/maps/dir/');
        directions.search=new URLSearchParams({api:'1',origin,destination,travelmode:'driving',hl:language}).toString();
        const search=new URL('https://www.google.com/maps/search/');
        search.search=new URLSearchParams({api:'1',query:stop,hl:language}).toString();
        let embed;
        if(apiKey){
            const route=focus==='route';
            embed=new URL(`https://www.google.com/maps/embed/v1/${route?'directions':'place'}`);
            const params={key:apiKey,language,region:'LK'};
            if(route){params.origin=origin;params.destination=destination;params.mode='driving';}
            else params.q=stop;
            embed.search=new URLSearchParams(params).toString();
        }else{
            embed=new URL('https://maps.google.com/maps');
            embed.search=new URLSearchParams({q:stop,z:'13',hl:language,output:'embed'}).toString();
        }
        return {embed:embed.href,directions:directions.href,place:search.href};
    }
    const api={buildUrls};
    window.VazhiMap=api;
    if(typeof document==='undefined')return;
    const frame=document.getElementById('google-route-map');
    if(!frame)return;
    let activeTrip=null;
    let focus=window.VAZHI.mapsEmbedKey?'route':'destination';
    let previousUrl='';
    const t=(key,values)=>window.VazhiI18n.t(key,values);
    function update(trip){
        activeTrip=trip;
        const urls=buildUrls(trip,window.VazhiI18n.language,window.VAZHI.mapsEmbedKey||'',focus);
        const title=focus==='route'?'Road route':focus==='origin'?'Start stop':'Destination map';
        document.getElementById('map-view-label').textContent=t(title);
        document.getElementById('map-service').textContent=t('Previewing {operator}',{operator:trip.operator});
        document.getElementById('map-stop-count').textContent=t('{count} stops',{count:trip.stops.length});
        document.getElementById('map-directions').href=urls.directions;
        document.getElementById('map-external').href=focus==='route'?urls.directions:urls.place;
        document.getElementById('map-stops').dataset.detail=trip.id;
        document.querySelectorAll('[data-map-focus]').forEach(button=>{
            const selected=button.dataset.mapFocus===focus;
            button.setAttribute('aria-pressed',String(selected));
            button.classList.toggle('is-active',selected);
            button.hidden=button.dataset.mapFocus==='route'&&!window.VAZHI.mapsEmbedKey;
        });
        frame.title=t('Google Maps: {place}',{place:window.VazhiI18n.place(focus==='origin'?trip.stops[0].name:trip.stops.at(-1).name)});
        if(urls.embed!==previousUrl){
            previousUrl=urls.embed;
            document.getElementById('map-loading').hidden=false;
            frame.src=urls.embed;
        }
    }
    frame.addEventListener('load',()=>{document.getElementById('map-loading').hidden=true;});
    document.querySelectorAll('[data-map-focus]').forEach(button=>button.addEventListener('click',()=>{
        focus=button.dataset.mapFocus;
        if(activeTrip)update(activeTrip);
    }));
    api.update=update;
})();
