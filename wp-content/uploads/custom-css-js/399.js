<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('.hp-listing').forEach(card => {
    const actions = card.querySelector('.hp-listing__actions');
    const link = card.querySelector('.hp-listing__title a');
    if (actions && link && !actions.querySelector('.hp-button-view-details')) {
      const btn = document.createElement('a');
      btn.href = link.href;
      btn.innerText = 'View Details';
      btn.className = 'hp-button-view-details';
      actions.appendChild(btn);
    }
  });
});
</script>
<!-- end Simple Custom CSS and JS -->
