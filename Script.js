const images = [
    "Woikarbit.jpg",
    "Mahkotamu.jpg"
];

function acakGambar() {
    const randomIndex = Math.floor(Math.random() * images.length);
    const gambar = document.getElementById("gambar");
    gambar.src = images[randomIndex];
}

