jQuery(document).ready(function($) {
    // Event handler for currency change
    $(document).on('change', '#currency_change_car_home', function() {
        var selectedCurrencyCarHome = $(this).val();
        
        // Find the .e-loop-item that contains the select element
        var currentLoopItem = $(this).closest('.e-loop-item');
        var post_id = currentLoopItem.attr('class').match(/e-loop-item-(\d+)/)[1];

        // Alert for debugging (optional)
       // console.log('Post ID:', post_id);

        $.ajax({
            url: ajax_my_home_car_currency_change.ajax_url, // The AJAX URL provided by WordPress
            type: 'POST',
            data: {
                action: 'get_car_acf_fields_currency',
                car_post_id: post_id,
                selectedCurrencyCarHome: selectedCurrencyCarHome
            },
            success: function(response) {
                if (response.success) {
                    // Update the currency in the first <li> of .hprice
                    currentLoopItem.find('.hprice li:nth-child(1) .elementor-icon-list-text').html(selectedCurrencyCarHome);

                    // Update the price in the second <li> of .hprice
                    currentLoopItem.find('.hprice li:nth-child(2) .elementor-icon-list-text').html(response.data.home_car_price_per_day + ' /<span class="per"> PER DAY</span>');
                } else {
                    console.log('Error: ' + response.data);
                }
            },
            error: function(xhr, status, error) {
                console.log('AJAX Error: ' + error);
            }
        });
    });
});
