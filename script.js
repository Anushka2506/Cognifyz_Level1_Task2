// 1. Time-based Greeting
window.onload = function() {
    const hour = new Date().getHours();
    let greet;
    if (hour < 12) greet = "Good Morning ☀️";
    else if (hour < 18) greet = "Good Afternoon 🌤️";
    else greet = "Good Evening 🌙";
    
    alert(greet + "! Ready to check out Level 1 Task 2?");
};

// 2. Color Change Button
const colorBtn = document.getElementById('colorBtn');
colorBtn.addEventListener('click', () => {
    const randomColor = `hsl(${Math.random() * 360}, 70%, 60%)`; // Uses HSL for nicer colors
    colorBtn.style.backgroundColor = randomColor;
});

// 3. Calculator
const addBtn = document.getElementById('addBtn');
addBtn.addEventListener('click', () => {
    const n1 = parseFloat(document.getElementById('num1').value);
    const n2 = parseFloat(document.getElementById('num2').value);
    const result = document.getElementById('result');

    if (isNaN(n1) || isNaN(n2)) {
        alert("Oops! Please enter numbers in both boxes.");
    } else {
        result.innerText = n1 + n2;
        // Small visual flair: change result color to green when calculated
        document.querySelector('.result-box').style.color = '#27ae60';
    }
});