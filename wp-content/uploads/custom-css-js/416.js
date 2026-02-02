<!-- start Simple Custom CSS and JS -->
<script type="text/javascript">
document.addEventListener('DOMContentLoaded', function () {
  console.log('✅ Button injection script loaded');

  const referralLink = document.querySelector('.hp-listing__attribute--custom-url a');

  if (referralLink) {
    const url = referralLink.href;

    // Remove original raw link
    const rawLinkContainer = referralLink.closest('.hp-listing__attribute--custom-url');
    if (rawLinkContainer) rawLinkContainer.remove();

    // Create button
    const button = document.createElement('a');
    button.href = url;
    button.textContent = 'Get Started';
    button.className = 'hp-button-view-details';
    button.target = '_blank';

    // Create wrapper for centering
    const wrapper = document.createElement('div');
    wrapper.className = 'hp-button-wrapper';
    wrapper.appendChild(button);

    // Inject after description
    const descriptionSection = document.querySelector('.hp-listing__description');
    if (descriptionSection) {
      descriptionSection.appendChild(wrapper);
      console.log('✅ Button injected below description');
    } else {
      console.warn('❌ Description section not found');
    }
  } else {
    console.warn('❌ Referral link not found');
  }
});
</script>
<!-- end Simple Custom CSS and JS -->
