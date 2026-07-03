// images array 

const imageList = [
    "Images/0010.jpg",
    "Images/0011.jpg",
    "Images/0012.jpg",
    "Images/0013.jpg",
    "Images/0014.jpg",
    "Images/0015.jpg",
    "Images/0016.jpg",
    "Images/0017.jpg",
    "Images/0018.jpg",
    "Images/0019.jpg",
    "Images/0020.jpg",
    "Images/0021.jpg"
];

const gallery = document.getElementById("gallery");

imageList.forEach(image => {

    const column = document.createElement("div");
    column.className = "col-sm-6 col-md-4 col-lg-3";

    const img = document.createElement("img");
    img.src = image;
    img.className = "img-fluid rounded gallery-img";

    column.appendChild(img);
    gallery.appendChild(column);

});
// Get all gallery images
const images = document.querySelectorAll(".gallery-img");

// Lightbox elements
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.querySelector(".close");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");

let currentIndex = 0;

// Open Lightbox
images.forEach((image, index) => {
    image.addEventListener("click", () => {
        currentIndex = index;
        showImage();
        lightbox.classList.add("show");
    });
});

// Display Current Image
function showImage() {
    lightboxImg.src = images[currentIndex].src;
}

// Close Lightbox
closeBtn.addEventListener("click", () => {
    lightbox.classList.remove("show");
});

// Next Image
nextBtn.addEventListener("click", () => {
    currentIndex++;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    showImage();
});

// Previous Image
prevBtn.addEventListener("click", () => {
    currentIndex--;

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
});

// Close when clicking outside the image
lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) {
        lightbox.classList.remove("show");
    }
});



