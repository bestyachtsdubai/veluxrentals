document.addEventListener('DOMContentLoaded', function() {
    function handleHoverEffect() {
        // Select the hover target (h3 element) and the element to change (div with background image)
        var hoverElement = document.querySelector('.elementor-element.elementor-element-be02342 .elementor-heading-title');
        var targetElement = document.querySelector('.elementor-element.elementor-element-74e030a');
        var hoverElement1 = document.querySelector('.elementor-element.elementor-element-2933398 .elementor-heading-title');
        var hoverElement2 = document.querySelector('.elementor-element.elementor-element-2baf1a4 .elementor-heading-title');
        

        if (hoverElement && targetElement) {
            // Add event listeners for hover
            hoverElement.addEventListener('mouseover', function() {
                targetElement.classList.add('background-image-hover');
            });

            hoverElement.addEventListener('mouseout', function() {
                targetElement.classList.remove('background-image-hover');
            });
        }
        if (hoverElement1 && targetElement) {
            // Add event listeners for hover
            hoverElement1.addEventListener('mouseover', function() {
                targetElement.classList.add('background-image-hover1');
            });

            hoverElement1.addEventListener('mouseout', function() {
                targetElement.classList.remove('background-image-hover1');
            });
        }
        if (hoverElement2 && targetElement) {
            // Add event listeners for hover
            hoverElement2.addEventListener('mouseover', function() {
                targetElement.classList.add('background-image-hover2');
            });

            hoverElement2.addEventListener('mouseout', function() {
                targetElement.classList.remove('background-image-hover2');
            });
        }else {
            console.log('Elements not found');
        }
    }

    // Initialize hover effect when the popup is opened
    jQuery(document).on('elementor/popup/show', function() {
        handleHoverEffect();
    });
});

jQuery(window).scroll(function () {
    var sticky = jQuery('.elementor.elementor-11.elementor-location-header'),
        scroll = jQuery(window).scrollTop();
  
    if (scroll >= 60) sticky.addClass('top-fixed');
    else sticky.removeClass('top-fixed');});