// RETRIEVE HTML ELEMENTS

const images = document.querySelectorAll(".gallery");

const all = document.getElementById("all");
const desert = document.getElementById("desert");
const coast = document.getElementById("coast");
const mountains = document.getElementById("mountains");

const imageCount = document.getElementById("imageCount");

const lightbox = document.getElementById("lightbox");
const largeImage = document.getElementById("largeImage");
const imageTitle = document.getElementById("imageTitle");
const imageCategory = document.getElementById("imageCategory");
const position = document.getElementById("position");

const close = document.getElementById("close");
const previous = document.getElementById("previous");
const next = document.getElementById("next");

const galleryContainer = document.querySelector(".div3");


// VARIABLES

let visibleImages = Array.from(images);
let currentIndex = 0;


// FILTER IMAGES

function filterImages(category, selectedButton){

    visibleImages = [];

    images.forEach(function(image){

        if(category === "all" || image.dataset.category === category){

            image.hidden = false;
            visibleImages.push(image);

        }
        else{

            image.hidden = true;

        }

    });

    if(category === "all"){
        galleryContainer.classList.remove("filtered");
    }
    else{
        galleryContainer.classList.add("filtered");
    }

    all.classList.remove("active");
    desert.classList.remove("active");
    coast.classList.remove("active");
    mountains.classList.remove("active");

    selectedButton.classList.add("active");

    imageCount.textContent = visibleImages.length + " images";

}


// FILTER BUTTONS

all.addEventListener("click", function(){

    filterImages("all", all);

});

desert.addEventListener("click", function(){

    filterImages("desert", desert);

});

coast.addEventListener("click", function(){

    filterImages("coast", coast);

});

mountains.addEventListener("click", function(){

    filterImages("mountains", mountains);

});


// DISPLAY SELECTED IMAGE

function displayImage(){

    const selectedImage = visibleImages[currentIndex];

    const image = selectedImage.querySelector("img");
    const title = selectedImage.querySelector("h3");
    const category = selectedImage.querySelector(".caption p");

    largeImage.src = image.src;
    largeImage.alt = image.alt;

    imageTitle.textContent = title.textContent;
    imageCategory.textContent = category.textContent;

    position.textContent =
        (currentIndex + 1) + " / " + visibleImages.length;

}


// OPEN IMAGE VIEWER

images.forEach(function(image){

    image.addEventListener("click", function(){

        currentIndex = visibleImages.indexOf(image);

        displayImage();

        lightbox.showModal();

    });

});


// NEXT IMAGE

function nextImage(){

    currentIndex++;

    if(currentIndex >= visibleImages.length){

        currentIndex = 0;

    }

    displayImage();

}


// PREVIOUS IMAGE

function previousImage(){

    currentIndex--;

    if(currentIndex < 0){

        currentIndex = visibleImages.length - 1;

    }

    displayImage();

}


// NAVIGATION BUTTONS

next.addEventListener("click", nextImage);

previous.addEventListener("click", previousImage);


// CLOSE IMAGE VIEWER

close.addEventListener("click", function(){

    lightbox.close();

});


// KEYBOARD SUPPORT

document.addEventListener("keydown", function(event){

    if(lightbox.open){

        if(event.key === "ArrowRight"){

            nextImage();

        }
        else if(event.key === "ArrowLeft"){

            previousImage();

        }
        else if(event.key === "Escape"){

            event.preventDefault();
            lightbox.close();

        }

    }

});