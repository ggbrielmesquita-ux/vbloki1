document.addEventListener('DOMContentLoaded', () => {
    // 1. Scroll Reveal
    const revealElements = document.querySelectorAll('.scroll-reveal');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) entry.target.classList.add('visible');
        });
    }, { threshold: 0.1 });
    revealElements.forEach(el => observer.observe(el));

    // 2. Animação dos Números (Counter)
    const counters = document.querySelectorAll('.counter');
    let hasCounted = false;

    setTimeout(() => {
        if(hasCounted) return;
        hasCounted = true;

        counters.forEach(counter => {
            const target = +counter.getAttribute('data-target');
            const duration = 2000; 
            const increment = target / (duration / 16); 

            let current = 0;
            const updateCounter = () => {
                current += increment;
                if(current < target) {
                    counter.innerText = Math.ceil(current);
                    requestAnimationFrame(updateCounter);
                } else {
                    counter.innerText = target;
                }
            };
            updateCounter();
        });
    }, 1000);

    // 3. FAQ Logic
    const faqQuestions = document.querySelectorAll('.faq-question');
    faqQuestions.forEach(question => {
        question.addEventListener('click', () => {
            question.classList.toggle('active');
            question.nextElementSibling.classList.toggle('active');
        });
    });

    // 4. Carrossel
    const track = document.querySelector('.carousel-track');
    if(track) track.innerHTML += track.innerHTML;

    // 5. Map Logic (Leaflet)
    if(document.getElementById('map')) {
        const map = L.map('map', {
            center: [-23.55052, -46.633309],
            zoom: 15,
            zoomControl: false,
            scrollWheelZoom: false
        });

        L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png', {
            attribution: '&copy; OpenStreetMap',
            maxZoom: 20
        }).addTo(map);

        const carIcon = L.divIcon({
            className: 'custom-car-marker',
            html: '<div style="background-color: #ff6600; width: 30px; height: 30px; border-radius: 50%; display: flex; align-items: center; justify-content: center; box-shadow: 0 0 15px rgba(255,102,0,0.6); border: 2px solid white;"><i class="fa-solid fa-car" style="color: white; font-size: 14px;"></i></div>',
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        const routeCoords = [
            [-23.55052, -46.633309], [-23.55120, -46.634100], [-23.55200, -46.635200],
            [-23.55300, -46.636000], [-23.55400, -46.637000], [-23.55500, -46.636000],
            [-23.55550, -46.635000], [-23.55450, -46.634000]
        ];

        let carMarker = L.marker(routeCoords[0], {icon: carIcon}).addTo(map);
        L.polyline(routeCoords, { color: '#0044cc', weight: 4, opacity: 0.8 }).addTo(map);

        let i = 0; let direction = 1;
        setInterval(() => {
            carMarker.setLatLng(routeCoords[i]);
            map.panTo(routeCoords[i], {animate: true, duration: 1.5});
            i += direction;
            if (i === routeCoords.length - 1 || i === 0) direction *= -1;
        }, 1500);
    }
});