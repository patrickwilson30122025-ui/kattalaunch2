const destinations = [
    {
        title: "Sedona Spirit",
        location: "Arizona",
        img: "https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=800&q=80",
        description: "Luxury wellness amidst the red rock monoliths. Experience deep desert silence.",
        price: "From $1,200"
    },
    {
        title: "Pacific Gold",
        location: "California",
        img: "https://images.unsplash.com/photo-1506038634487-60a69ae4b7b1?auto=format&fit=crop&w=800&q=80",
        description: "A breathtaking drive from Big Sur to the redwood forests of the north.",
        price: "From $2,400"
    },
    {
        title: "Glacier Peak",
        location: "Montana",
        img: "https://www.glacierhighline.com/wp-content/uploads/2024/08/heavens-peak-glacier.webp",
        description: "Untouched wilderness. Stand on the edge of ancient glaciers and pure silence.",
        price: "From $1,850"
    }
];

// Initialize UI
document.addEventListener('DOMContentLoaded', () => {
    renderDestinations();
    setupModal();
    setupBookingForm();
});

function renderDestinations() {
    const grid = document.getElementById('destGrid');
    const select = document.getElementById('destinationSelect');

    destinations.forEach(item => {
        // Create Cards
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
            <div class="img-container"><img src="${item.img}"></div>
            <div class="card-content">
                <span style="color:#c5a059; font-size:0.7rem; letter-spacing:2px;">${item.location}</span>
                <h3>${item.title}</h3>
                <p style="color:#888; font-size:0.9rem; margin:10px 0;">${item.description}</p>
                <p><strong>${item.price}</strong></p>
            </div>
        `;
        grid.appendChild(card);

        // Populate Select Dropdown in Modal
        const option = document.createElement('option');
        option.value = item.title;
        option.textContent = item.title;
        select.appendChild(option);
    });
}

function setupModal() {
    const modal = document.getElementById('bookingModal');
    const btn = document.getElementById('openBooking');
    const span = document.querySelector('.close-modal');

    btn.onclick = () => modal.style.display = 'block';
    span.onclick = () => modal.style.display = 'none';
    window.onclick = (event) => {
        if (event.target == modal) modal.style.display = 'none';
    };
}

function setupBookingForm() {
    const form = document.getElementById('bookingForm');
    form.onsubmit = (e) => {
        e.preventDefault();
        // Visual feedback for "working" button
        const btn = form.querySelector('button');
        btn.textContent = "Processing...";
        btn.disabled = true;

        setTimeout(() => {
            alert("Booking Request Sent! Our concierge will contact you shortly.");
            document.getElementById('bookingModal').style.display = 'none';
            form.reset();
            btn.textContent = "Confirm Reservation Request";
            btn.disabled = false;
        }, 1500);
    };
}