// Smooth scroll to menu when "Order Now" is clicked
document.getElementById('orderBtn').addEventListener('click', () => {
  document.getElementById('menu').scrollIntoView({ behavior: 'smooth' });
});
