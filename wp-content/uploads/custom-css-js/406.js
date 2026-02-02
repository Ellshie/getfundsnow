<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('.hp-listing__attribute--short-description').forEach(function (el) {
    const lines = el.innerText.trim().split('\n');
    if (lines.length > 1) {
      const bestForValue = lines[0].trim();
      const description = lines.slice(1).join('\n').trim();

      // Clear original content
      el.innerHTML = '';

      // Create "Best For" Box
      const box = document.createElement('div');
      box.style.backgroundColor = '#FFF9E6';
      box.style.borderLeft = '4px solid #D4AF37';
      box.style.padding = '8px 12px';
      box.style.borderRadius = '6px';
      box.style.marginBottom = '10px';

      const boldLabel = document.createElement('strong');
      boldLabel.style.color = '#D4AF37';
      boldLabel.textContent = 'Best For: ';

      box.appendChild(boldLabel);
      box.append(bestForValue);

      // Append box and description
      el.appendChild(box);
      el.append(description);
    }
  });
});

</script>
<!-- end Simple Custom CSS and JS -->
