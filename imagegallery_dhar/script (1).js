let images = [
"https://picsum.photos/id/1015/600/400",
"https://picsum.photos/id/1018/600/400",
"https://picsum.photos/id/1025/600/400",
"https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=600",
"https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=600",
"https://images.unsplash.com/photo-1514565131-fce0801e5785?w=600"
];

let currentIndex = 0;

function openLightbox(index){

currentIndex=index;

document.getElementById("lightbox").style.display="flex";

document.getElementById("lightbox-img").src=images[currentIndex];

}

function closeLightbox(){

document.getElementById("lightbox").style.display="none";

}

function changeImage(step){

currentIndex=currentIndex+step;

if(currentIndex<0){

currentIndex=images.length-1;

}

if(currentIndex>=images.length){

currentIndex=0;

}

document.getElementById("lightbox-img").src=images[currentIndex];

}

function filterImages(category){

let image=document.querySelectorAll(".image");

image.forEach(function(item){

if(category==="all"){

item.style.display="block";

}

else if(item.classList.contains(category)){

item.style.display="block";

}

else{

item.style.display="none";

}

});

}