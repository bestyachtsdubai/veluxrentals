jQuery(document).ready(function($) {
    function filterCars() {
       var brand = $('[data-dropdown="custom-select"] [data-selected="selected"]').data('value');
        var price = $('#list1 input[type="checkbox"]:checked').attr('id');
        var categories = $('#listcategory input[type="checkbox"]:checked').map(function() {
            return $(this).attr('id');
        }).get().join(',');

        brand = brand ? brand : null;
        price = price ? price : null;
        categories = categories.length > 0 ? categories : null;

        $.ajax({
            type: 'POST',
            url: ajax_params_car.ajax_url,
            data: {
                action: 'filter_cars',
                brand: brand,
                price: price,
                category: categories
            },
            success: function(response) {
                console.log('Response:', response); // Debug
                $('.list_CarRental').html(response);
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error); // Debug
            }
        });
    }

   // Handle click on the custom dropdown
    $('[data-dropdown="custom-select"]').each(function() {
        var $dropdown = $(this);
        var $selected = $dropdown.find('[data-selected="selected"]');
        var $items = $dropdown.find('[data-items="items"]');

        // Toggle dropdown visibility on click
        $selected.on('click', function(event) {
            event.stopPropagation(); // Prevent event from propagating to document
            $items.toggleClass('dropdown-show');
        });

        // Handle item selection
        $items.on('click', '.dropdown-item', function(event) {
            event.stopPropagation(); // Prevent event from propagating to document
            var $item = $(this);
            var selectedValue = $item.data('value');
            var selectedText = $item.text().trim();

            $selected.html(selectedText).data('value', selectedValue);
            $items.addClass('dropdown-hide'); // Hide dropdown after selection

            filterCars(); // Call filterCars when a new item is selected
        });
    });

    // Close dropdown if clicking outside
    $(document).on('click', function(event) {
        if (!$(event.target).closest('[data-dropdown="custom-select"]').length) {
            $('.dropdown-items').addClass('dropdown-hide');
        }
    });
	
    // Handle change for price sorting
    $('#list1 input[type="checkbox"]').change(function() {
        $('#list1 input[type="checkbox"]').not(this).prop('checked', false);
        filterCars();
    });

    // Handle change for car categories
    $('#listcategory input[type="checkbox"]').change(function() {
        filterCars();
    });
});

// Care brand slider code
 jQuery(document).ready(function($) {
    $('.car-brand-image').on('click', function() {
        var brand_id = $(this).data('brand-id'); // Get the brand ID

        $.ajax({
            url: ajax_params_car.ajax_url, // Defined in wp_localize_script
            type: 'POST',
            data: {
                action: 'get_car_list', // Action name in WordPress
                brand_id: brand_id, // Send the brand ID
            },
            beforeSend: function() {
                $('.list_CarRental').html('<p style="color:#fff;">Loading...</p>'); // Display loading message
            },
            success: function(response) {
                 $('.list_CarRental').html(response);
            },
            error: function() {
                $('.list_CarRental').html('<p style="color:#fff;">Something went wrong. Please try again.</p>');
            }
        });
    });
});