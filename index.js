function rate(num) {
  const stars = document.querySelectorAll(".img img");
  const output = document.getElementById("output");

  stars.forEach((star, index) => {
    if (index < num) {
      
      star.src = "https://cdn-icons-png.flaticon.com/512/1828/1828884.png"; 
    } 
    else {
      
      star.src = "https://cdn-icons-png.flaticon.com/512/1828/1828970.png"; 
    }
  });

  output.innerText = `Rating is: ${num}/5`;
}
 