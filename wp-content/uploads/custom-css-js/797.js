<!-- start Simple Custom CSS and JS -->
<script>
document.addEventListener("DOMContentLoaded", function(){
  document.querySelectorAll('.hp-section').forEach(section => {
    const title = section.querySelector('h2.hp-section__title');
    if (title && title.textContent.trim() === 'Related Listings') {
      section.style.display = 'none';
    }
  });
});
</script>
<!-- end Simple Custom CSS and JS -->
