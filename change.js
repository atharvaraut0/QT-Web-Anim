//console.log('Hello');

//Set Array////////////////////////////

let images = [];
let img = document.createElement("img");

//Define Array////////////////////////

images[0] = "./Assets/img/test/Tabloid - 10.png";
images[1] = "./Assets/img/test/Tabloid - 11.png";
images[2] = "./Assets/img/test/Tabloid - 12.png";

// Assign First Image /////////////////////////////

let currentImg = 0;
img.src = images[currentImg]; 


//Put Imgage in html /////////////////////////////

let imgContainer = document.getElementById("img-container");
imgContainer.appendChild(img);

//Cycle through Images ////////////////////////

setInterval(() => {
    currentImg = (currentImg + 1) % images.length; 
    img.src = images[currentImg];
  }, 200);


