// jQuery(document).ready(function($) {
//     function getPostIdFromBody() {
//         var bodyClasses = $('body').attr('class'); // Get the body class attribute
//         var match = bodyClasses.match(/postid-(\d+)/); // Match postid- followed by digits
//         return match ? match[1] : null; // Return the post ID if matched, otherwise null
//     }
//     // Event handler for currency change
//     $(document).on('change', '#currency_change_yacht_detail', function() {
//         var selectedCurrency = $(this).val();
//         var ypost_id = getPostIdFromBody();

//         if (!ypost_id) {
//             console.log('Post ID not found.');
//             return; // Exit if post ID is not found
//         }

//         // Log for debugging
//         console.log('Selected Currency:', selectedCurrency);
//         console.log('Post ID:', ypost_id);

//         $.ajax({
//             url: ajax_my_yacht_detail_currency_change.ajax_url,
//             type: 'POST',
//             data: {
//                 action: 'get_yacht_detail_acf_fields_currency',
//                 yacht_post_id: ypost_id,
//                 selectedCurrencyYachtHome: selectedCurrency
//             },
//             success: function(response) {
//                 if (response.success) {
//                     var pricePerHour = response.data.home_yacht_price_per_hour;
// 					var pricePerHourSale = response.data.home_yacht_price_per_hour_sale;
//                     var pricePerDay = response.data.home_yacht_price_per_day;
// 					var pricePerDaySale = response.data.home_yacht_price_per_day_sale;

//                     // Log for debugging
//                     console.log('Price per Hour:', pricePerHour);
//                     console.log('Price per Day:', pricePerDay);

//                     // Update the price elements
//                     if (pricePerHour) {
//                         $('.ydprice_yacht_1 li:nth-child(1) .elementor-icon-list-text').html('PRICE: ' + selectedCurrency.toUpperCase());
//                         $('.ydprice_yacht_1 li:nth-child(2) .elementor-icon-list-text').html(pricePerHour + ' / <span class="per">PER HOUR</span>');
//                     }

//                     if (pricePerDay) {
//                         $('.ydprice_yacht_2 li:nth-child(1) .elementor-icon-list-text').html('PRICE: ' + selectedCurrency.toUpperCase());
//                         $('.ydprice_yacht_2 li:nth-child(2) .elementor-icon-list-text').html(pricePerDay + ' / <span class="per">PER DAY</span>');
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
    function getPostIdFromBody() {
        var bodyClasses = $('body').attr('class');
        var match = bodyClasses ? bodyClasses.match(/postid-(\d+)/) : null;
        return match ? match[1] : null;
    }

    $(document).on('change', '#currency_change_yacht_detail', function() {
        var selectedCurrency = $(this).val();
        var ypost_id = getPostIdFromBody();

        if (!ypost_id) {
            console.log('Post ID not found.');
            return;
        }

        $.ajax({
            url: ajax_my_yacht_detail_currency_change.ajax_url,
            type: 'POST',
            data: {
                action: 'get_yacht_detail_acf_fields_currency',
                yacht_post_id: ypost_id,
                selectedCurrencyYachtHome: selectedCurrency
            },
            success: function(response) {
                if (response.success) {
                    const data = response.data;

                    // Update per hour prices
                    if (data.home_yacht_price_per_hour) {
                        $('.ydprice_yacht_1 li:nth-child(1) .elementor-icon-list-text')
                            .html('PRICE: ' + selectedCurrency.toUpperCase());
						if (data.home_yacht_price_per_hour_sale){
                        $('.ydprice_yacht_1 li:nth-child(2) .elementor-icon-list-text')
                            .html(data.home_yacht_price_per_hour_sale + ' <del>' + data.home_yacht_price_per_hour + '</del> / <span class="per">PER HOUR</span>');
						} else { $('.ydprice_yacht_1 li:nth-child(2) .elementor-icon-list-text')
							.html(data.home_yacht_price_per_hour + ' / <span class="per">PER HOUR</span>');
						}
                    }

                    // Update per day prices
//                     if (data.home_yacht_price_per_hour_sale) {
//                         $('.ydprice_yacht_2 li:nth-child(1) .elementor-icon-list-text')
//                             .html('PRICE: ' + selectedCurrency.toUpperCase());
//                         $('.ydprice_yacht_2 li:nth-child(2) .elementor-icon-list-text')
//                             .html(data.home_yacht_price_per_hour_sale + ' / <span class="per">PER DAY</span>');
//                     }

                } else {
                    console.log('Error:', response.data);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error:', error);
            }
        });
    });
});
