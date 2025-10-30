document.getElementById('myButton').addEventListener("mouseover", mouseoverFunction);
document.getElementById('myButton').addEventListener("mouseout", mouseoutFunction);

function mouseoverFunction() {
  const image = document.createElement('img');
  image.src = 'https://www.pngmart.com/files/23/Blue-Sky-PNG-Photo.png';
  document.body.appendChild(image);
}


