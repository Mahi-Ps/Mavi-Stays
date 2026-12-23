mapboxgl.accessToken = mapboxToken;

const map = new mapboxgl.Map({
    container: 'map',
    style: 'mapbox://styles/mapbox/streets-v12',
    center: coordinates,
    zoom: 9
});

const marker = new mapboxgl.Marker({ color: 'red' })
    .setLngLat(coordinates)
    .setPopup(
        new mapboxgl.Popup({ offset: 25 })
        .setHTML(`
    <div>
        <h5>${listingLocation}</h5>
        <p>Hey! Welcome to Mavi Stays.</p>
        <p>Explore this beautiful location!</p>
    </div>
`)
    )
    .addTo(map);