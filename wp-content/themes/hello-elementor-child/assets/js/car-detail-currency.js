// jQuery(document).ready(function($) {
//     function getPostIdFromBody() {
//         var bodyClasses = $('body').attr('class'); // Get the body class attribute
//         var match = bodyClasses.match(/postid-(\d+)/); // Match postid- followed by digits
//         return match ? match[1] : null; // Return the post ID if matched, otherwise null
//     }
//     // Event handler for currency change
//     $(document).on('change', '#currency_change_car_detail', function() {
//         var selectedCurrency = $(this).val();
//         var ypost_id = getPostIdFromBody();

//         if (!ypost_id) {
//             return; // Exit if post ID is not found
//         }
//         $.ajax({
//             url: ajax_car_detail_currency_change.ajax_url,
//             type: 'POST',
//             data: {
//                 action: 'get_car_detail_fields_currency',
//                 car_post_id: ypost_id,
//                 selectedCurrencyCarHome: selectedCurrency
//             },
//             success: function(response) {
//                 if (response.success) {
//                   // var pricePerHour = response.data.home_yacht_price_per_hour;
//                     var pricePerDay = response.data.home_car_price_per_day;

//                     if (pricePerDay) {
//                         $('.car_detail_page li:nth-child(1) .elementor-icon-list-text').html('PRICE: ' + selectedCurrency.toUpperCase());
//                         $('.car_detail_page li:nth-child(2) .elementor-icon-list-text').html(pricePerDay + ' / <span class="per">PER DAY</span>');
//                     }
//                 } else {
//                     console.log('Error: ' + response.data);
//                 }
//             },
//             error: function(xhr, status, error) {
//                 console.log('AJAX Error: ' + error);
//             }
//         });
//     });
// });

jQuery(document).ready(function($) {
    // Caching mechanism
    const cache = {};

    function getCachedData(key) {
        return cache[key] || null;
    }

    function setCachedData(key, value) {
        cache[key] = value;
    }

    // Debounce function
    function debounce(func, delay) {
        let timeout;
        return function(...args) {
            const context = this;
            clearTimeout(timeout);
            timeout = setTimeout(() => func.apply(context, args), delay);
        };
    }

    // Function to get post ID from body classes
    function getPostIdFromBody() {
        var bodyClasses = $('body').attr('class'); // Get the body class attribute
        var match = bodyClasses.match(/postid-(\d+)/); // Match postid- followed by digits
        return match ? match[1] : null; // Return the post ID if matched, otherwise null
    }

    // Function to update the DOM with the AJAX response
    function updateDOMWithResponse(data, selectedCurrency) {
        var pricePerDay = data.home_car_price_per_day;

        if (pricePerDay) {
            $('.car_detail_page li:nth-child(1) .elementor-icon-list-text').html('PRICE: ' + selectedCurrency.toUpperCase());
            $('.car_detail_page li:nth-child(2) .elementor-icon-list-text').html(pricePerDay + ' / <span class="per">PER DAY</span>');
        }
    }

    // Debounced AJAX call
    const handleCurrencyChange = debounce(function() {
        var selectedCurrency = $(this).val();
        var ypost_id = getPostIdFromBody();

        if (!ypost_id) {
            return; // Exit if post ID is not found
        }

        const cacheKey = `${ypost_id}_${selectedCurrency}`; // Create a unique cache key

        // Check if we have cached data
        const cachedResponse = getCachedData(cacheKey);
        if (cachedResponse) {
            // Use cached data if available
            updateDOMWithResponse(cachedResponse, selectedCurrency);
            return; // Exit to prevent AJAX call
        }

        // Perform AJAX request
        $.ajax({
            url: ajax_car_detail_currency_change.ajax_url,
            type: 'POST',
            data: {
                action: 'get_car_detail_fields_currency',
                car_post_id: ypost_id,
                selectedCurrencyCarHome: selectedCurrency
            },
            success: function(response) {
                if (response.success) {
                    setCachedData(cacheKey, response.data); // Cache the response
                    updateDOMWithResponse(response.data, selectedCurrency);
                } else {
                    console.log('Error: ' + response.data);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error: ' + error);
            }
        });
    }, 300); // Adjust debounce time as needed

    // Event handler for currency change
    $(document).on('change', '#currency_change_car_detail', handleCurrencyChange);
});
