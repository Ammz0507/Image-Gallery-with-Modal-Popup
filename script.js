const galleryData = {
    nature: [
        { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800", title: "Alpine Peaks", desc: "High altitude mountain ranges featuring permafrost and granite structures. These peaks reach over 4000m above sea level." },
        { url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800", title: "Ancient Forest", desc: "A dense temperate rainforest ecosystem with biodiversity focused on ferns and ancient oak trees." },
        { url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=800", title: "Lake Mirror", desc: "A pristine glacial lake that provides a perfect reflection of the surrounding coniferous landscape." }
    ],
    tech: [
        { url: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800", title: "Circuit Architecture", desc: "Macro view of a semiconductor wafer showcasing the intricate paths of gold-plated data channels." },
        { url: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?w=800", title: "Cyber Security", desc: "Visual representation of encrypted data packets moving through a secure local area network." },
        { url: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0?w=800", title: "Server Core", desc: "The heart of a data center where millions of requests are processed per second using liquid cooling." }
    ],
    city: [
        { url: "https://images.unsplash.com/photo-1449034446853-66c86144b0ad?w=800", title: "Golden Gate", desc: "An engineering marvel of the 20th century, this suspension bridge handles thousands of vehicles daily." },
        { url: "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800", title: "Urban Pulse", desc: "The vertical expansion of modern cities, showing skyscrapers designed with sustainable glass materials." },
        { url: "https://images.unsplash.com/photo-1514565131-fce0801e5785?w=800", title: "Neon Nights", desc: "The intersection of light and shadows in a commercial district during the blue hour of evening." }
    ]
};

function openModal(category) {
    const modal = document.getElementById('modalOverlay');
    const items = galleryData[category];
    const thumbBar = document.getElementById('thumbBar');
    
    thumbBar.innerHTML = '';
    
    items.forEach((item, index) => {
        const img = document.createElement('img');
        img.src = item.url;
        img.className = 'thumb-item';
        img.onclick = () => switchDisplay(item);
        thumbBar.appendChild(img);
    });

    switchDisplay(items[0]);
    modal.style.display = 'flex';
}

function switchDisplay(item) {
    const mainImg = document.getElementById('activeImg');
    const title = document.getElementById('activeTitle');
    const desc = document.getElementById('activeDesc');

    mainImg.style.opacity = '0';
    setTimeout(() => {
        mainImg.src = item.url;
        title.innerText = item.title;
        desc.innerText = item.desc;
        mainImg.style.opacity = '1';
    }, 200);
}

function closeModal() {
    document.getElementById('modalOverlay').style.display = 'none';
}

window.onclick = (e) => {
    if(e.target.id === 'modalOverlay') closeModal();
}