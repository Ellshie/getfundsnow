<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">
document.addEventListener('DOMContentLoaded', function () {
  console.log('✅ Script loaded and waiting...');

  setTimeout(() => {
    const filters = document.querySelectorAll('input[type="checkbox"], select');
    console.log('✅ Filters found:', filters);

    filters.forEach(filter => {
      if (!filter.dataset.bound) {
        filter.addEventListener('change', () => {
          console.log('✅ Filter changed:', filter.name || filter.id || filter.value);

          // Find the nearest parent form
          const form = filter.closest('form');
          if (form) {
            console.log('✅ Submitting form...');
            form.requestSubmit(); // safely triggers AJAX in HivePress
          } else {
            console.warn('❌ No parent form found.');
          }
        });
        filter.dataset.bound = 'true';
      }
    });
  }, 1000); // wait 1 second for filters to fully render
});
</script>
<!-- end Simple Custom CSS and JS -->
