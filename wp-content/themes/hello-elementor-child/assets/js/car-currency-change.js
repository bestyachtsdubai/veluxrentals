// jQuery(document).ready(function($) {
//     $(document).on('change', '#currency_change_car', function() {
//         var selectedCurrencyCar = $(this).val();
//         var cartdBox = $(this).closest('.card_bx'); // Get the closest .card_bx element
//         var carId = cartdBox.data('car-id');

//         $.ajax({
//             url: ajax_params_car_currency_change.ajax_url,
//             type: 'POST',
//             data: {
//                 action: 'calculate_car_prices',
//                 carcurrency: selectedCurrencyCar,
//                 car_id: carId
//             },
//             success: function(response) {
//                 if (response.success) {
//                     // var pricePerHour = response.data.price_per_hour;
//                     var carPricePerDay = response.data.car_price_per_day;

//                       if(carPricePerDay){ 
//                     cartdBox.find('.price-per-day').html(selectedCurrencyCar.toUpperCase() + '<span> ' + carPricePerDay + ' /</span><span>per day</span>');
//                       }
//                 } else {
//                     console.log('Error:', response.data);
//                 }
//             },
//             error: function(xhr, status, error) {
//                 console.log('AJAX Error:', error);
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

    // Event handler for currency change
    $(document).on('change', '#currency_change_car', debounce(function() {
        var selectedCurrencyCar = $(this).val();
        var carId = $(this).closest('.card_bx').data('car-id'); // Get the car ID from the closest parent
        var cacheKey = `car_price_${carId}_${selectedCurrencyCar}`;

        // Check if we have cached data
        const cachedResponse = getCachedData(cacheKey);
        if (cachedResponse) {
            // Use cached data if available
            updateDOMWithResponse(cachedResponse, selectedCurrencyCar, carId);
            return; // Exit to prevent AJAX call
        }

        // Perform AJAX request
        $.ajax({
            url: ajax_params_car_currency_change.ajax_url,
            type: 'POST',
            data: {
                action: 'calculate_car_prices',
                carcurrency: selectedCurrencyCar,
                car_id: carId
            },
            success: function(response) {
                if (response.success) {
                    setCachedData(cacheKey, response.data); // Cache the response
                    updateDOMWithResponse(response.data, selectedCurrencyCar, carId);
                } else {
                    console.log('Error:', response.data);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error);
            }
        });
    }, 300)); // Adjust debounce time as needed

    // Function to update the DOM with the AJAX response
    function updateDOMWithResponse(data, selectedCurrency, carId) {
        var carPricePerDay = data.car_price_per_day;
        
        // Update only the relevant car box
        var cardBox = $(`.card_bx[data-car-id="${carId}"]`);
        if (carPricePerDay) {
            cardBox.find('.price-per-day').html(selectedCurrency.toUpperCase() + '<span> ' + carPricePerDay + ' /</span><span>per day</span>');
        }
    }
});
