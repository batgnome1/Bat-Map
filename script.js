"use strict";


let zoom = 14;
let defaultcords = [38.4417264,-122.7101015];
let map = L.map('map')
let currentCircles = [];

map.setView(defaultcords, zoom);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; <a href="http://www.openstreetmap.org/copyright">OpenStreetMap</a>'
}).addTo(map);

let batIcon = L.icon({
    iconUrl: 'bat.png',
    iconSize:     [95, 95],
    iconAnchor:   [60, 65],
    popupAnchor:  [-3, -76]
});

let vampyIcon = L.icon({
    iconUrl: 'halloween.png',
    iconSize:     [65, 65],
    iconAnchor:   [60, 65],
    popupAnchor:  [-3, -76]
});

map.locate({setView: true, maxZoom: 19});

function onLocationFound(e) {

    L.marker(e.latlng, {icon: vampyIcon}).addTo(map)
        .bindPopup("<b>I see you</b><br><a href=https://www.flaticon.com/free-icons/vampire target=blank > Vampire icons created by Iconfromus - Flaticon</a>").openPopup();
}

map.on('locationfound', onLocationFound);

function removeCircles() {
    currentCircles.forEach(circle => map.removeLayer(circle));
    currentCircles = [];
}

fetch('map.json')
    .then( myresponse => myresponse.json() )

    .then 
        (
            function(myData)
                {
                    let markers = [];
                    for (let c = 0; c < myData.length; c++)
                        {
                            let coords = 
                                {
                                    lat: myData[c].lat,
                                    lng: myData[c].lng
                                };
                        let marker = L.marker([coords.lat, coords.lng], {icon: batIcon}).addTo(map).bindPopup(`<b>${myData[c].title}</b><br>${myData[c].address}<br>${myData[c].description}`);
                        markers.push(marker);
                        
                        }
                }    
        )
        .catch(
            (myerror) => console.error(myerror)
          );

document.querySelectorAll(".btn-primary").forEach(button => {
    button.addEventListener("click", function()
        {
            buttonClicked(this.id);   
        });
});

function buttonClicked(buttonId) 
    {
        fetch('map.json')
        .then( myresponse => myresponse.json() )
        .then(myData => 
                {
                    removeCircles();

                    if (buttonId === 'localhistory')
                        {
                            map.flyTo([myData[0].lat, myData[0].lng], 19);
                            let circle = L.circle([myData[0].lat, myData[0].lng], {radius: 20}).addTo(map);
                            currentCircles.push(circle);              
                        }
                    else if (buttonId === 'ttd')
                            {
                                map.flyTo([myData[7].lat, myData[7].lng], 19);
                                let circle = L.circle([myData[7].lat, myData[7].lng], {radius: 20}).addTo(map);
                                currentCircles.push(circle);
                            }

                    else if (buttonId === 'read')
                            {
                                map.flyTo([myData[5].lat, myData[5].lng], 19);
                                let circle = L.circle([myData[4].lat, myData[4].lng], {radius: 10}).addTo(map);
                                let circle2 = L.circle([myData[5].lat, myData[5].lng], {radius: 10}).addTo(map);
                                let circle3 = L.circle([myData[6].lat, myData[6].lng], {radius: 10}).addTo(map);
                                currentCircles.push(circle, circle2, circle3);
                            }
                    else if (buttonId === 'coffee')
                            {
                                map.flyTo([myData[1].lat, myData[1].lng], 19);
                                let circle = L.circle([myData[1].lat, myData[1].lng], {radius: 10}).addTo(map);
                                let circle2 = L.circle([myData[2].lat, myData[2].lng], {radius: 10}).addTo(map);
                                let circle3 = L.circle([myData[3].lat, myData[3].lng], {radius: 10}).addTo(map);
                                currentCircles.push(circle, circle2, circle3);
                            }
                    
                    else if (buttonId === 'food')
                            {
                                map.flyTo([myData[9].lat, myData[9].lng], 19);
                                let circle = L.circle([myData[8].lat, myData[8].lng], {radius: 10}).addTo(map);
                                let circle2 = L.circle([myData[9].lat, myData[9].lng], {radius: 10}).addTo(map); 
                                currentCircles.push(circle, circle2);            
                            }
                })
        .catch(
            (myerror) => console.error(myerror)
            ); 
        
    };
