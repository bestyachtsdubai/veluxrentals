// jQuery(document).ready(function($) {
//     function filterYacht() {
//         var priceFilter = $('#sortbyprice input[type="checkbox"]:checked').attr('id');
//         var categoryFilter = $('.filter-category.active').map(function() {
//             return $(this).data('category');
//         }).get().join(',');

//         priceFilter = priceFilter ? priceFilter : null;
//         categoryFilter = categoryFilter.length > 0 ? categoryFilter : null;

//         // Check values being passed to the AJAX request
//         console.log('Price Filter:', priceFilter);
//         console.log('Category Filter:', categoryFilter);

//         $.ajax({
//             type: 'POST',
//             url: ajax_params_yacht.ajax_url,
//             data: {
//                 action: 'filter_yacht',
//                 pricee: priceFilter,
//                 categoryy: categoryFilter
//             },
//             success: function(response) {
//                 $('.list_Yacht').html(response);
//             },
//             error: function(xhr, status, error) {
//                 console.log('AJAX Error:', error);
//             }
//         });
//     }

//     // Handle price filter changes
//     $('#sortbyprice input[type="checkbox"]').change(function() {
//         $('#sortbyprice input[type="checkbox"]').not(this).prop('checked', false);
//         filterYacht();
//     });

//     // Handle category filter changes
//     $('.filter-category').click(function(event) {
//         event.preventDefault();
//         $('.filter-category').removeClass('active');
//         $(this).addClass('active');
//         filterYacht();
//     });
// });

/*
jQuery(document).ready(function($) {
    function filterYacht(page = 1) {
        var priceFilter = $('#sortbyprice input[type="checkbox"]:checked').attr('id');
        var categoryFilter = $('.filter-category.active').map(function() {
            return $(this).data('category');
        }).get().join(',');

        priceFilter = priceFilter ? priceFilter : null;
        categoryFilter = categoryFilter.length > 0 ? categoryFilter : null;

        $.ajax({
            type: 'POST',
            url: ajax_params_yacht.ajax_url,
            data: {
                action: 'filter_yacht',
                pricee: priceFilter,
                categoryy: categoryFilter,
                //page: page // Send the page number
            },
            success: function(response) {
                // Update the content
                $('.list_Yacht').html(response); // Assuming response contains content
                initImageSliders();
                // Update pagination links
                //$('.custom-pagination').html(response); // Assuming response contains pagination HTML
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error);
            }
        });
    }

	
    // Handle price filter changes
    $('#sortbyprice input[type="checkbox"]').change(function() {
        $('#sortbyprice input[type="checkbox"]').not(this).prop('checked', false);
        filterYacht();
    });

    // Handle category filter changes
    $('.filter-category').click(function(event) {
        event.preventDefault();
        $('.filter-category').removeClass('active');
        $(this).addClass('active');
        filterYacht();
    });

 const urlParams = new URLSearchParams(window.location.search);
    const autoCategory = urlParams.get('category');
    if (autoCategory) {
        $('.filter-category').each(function() {
            if ($(this).data('category') === autoCategory) {
                $(this).addClass('active');
                filterYacht();
            }
        });
    }
});
*/


jQuery(document).ready(function($) {
    let isInitialCategoryLoad = false;

    function filterYacht(page = 1) {
        var priceFilter = $('#sortbyprice input[type="checkbox"]:checked').attr('id');
        var categoryFilter = $('.filter-category.active').map(function() {
            return $(this).data('category');
        }).get().join(',');

        priceFilter = priceFilter ? priceFilter : null;
        categoryFilter = categoryFilter.length > 0 ? categoryFilter : null;

        $.ajax({
            type: 'POST',
            url: ajax_params_yacht.ajax_url,
            data: {
                action: 'filter_yacht',
                pricee: priceFilter,
                categoryy: categoryFilter,
                // page: page
            },
            success: function(response) {
                $('.list_Yacht').html(response);
                if (typeof initImageSliders === 'function') {
                    initImageSliders();
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error);
            }
        });
    }

    // ✅ Handle price filter changes
    $('#sortbyprice input[type="checkbox"]').change(function() {
        $('#sortbyprice input[type="checkbox"]').not(this).prop('checked', false);
        filterYacht();
    });

    // ✅ Handle category filter clicks (do NOT update URL)
    $('.filter-category').click(function(event) {
        event.preventDefault();

        $('.filter-category').removeClass('active');
        $(this).addClass('active');

        filterYacht();
    });

    // ✅ On first page load, auto-apply ?category=... if present
    const urlParams = new URLSearchParams(window.location.search);
    const autoCategory = urlParams.get('category');

    if (autoCategory) {
        isInitialCategoryLoad = true;

        $('.filter-category').each(function() {
            if ($(this).data('category') === autoCategory) {
                $(this).addClass('active');
                filterYacht();
            }
        });

        // ✅ Remove ?category=... from URL (optional but clean)
        const cleanUrl = window.location.protocol + "//" + window.location.host + window.location.pathname;
        window.history.replaceState({}, document.title, cleanUrl);
    }
});

