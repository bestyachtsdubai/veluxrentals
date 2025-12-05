jQuery(document).ready(function($) {
    // Event handler for currency change
    $(document).on('change', '#currency_change_yacht_home', function() {
        var selectedCurrencyYachtHome1 = $(this).val();
        var selectedCurrencyYachtHome2 = $(this).val();
        
        // Find the .e-loop-item that contains the select element
        var currentLoopItemy = $(this).closest('.e-loop-item');
        var ypost_id = currentLoopItemy.attr('class').match(/e-loop-item-(\d+)/)[1];

        // Alert for debugging (optional)
        console.log('Post ID:', ypost_id);

        $.ajax({
            url: ajax_my_home_yacht_currency_change.ajax_url, // The AJAX URL provided by WordPress
            type: 'POST',
            data: {
                action: 'get_yacht_acf_fields_currency',
                yacht_post_id: ypost_id,
                selectedCurrencyYachtHome: selectedCurrencyYachtHome1
            },
            success: function(response) {
                if (response.success) {
                    var pricePerHoury = response.data.home_yacht_price_per_hour;
                    var pricePerDayySale = response.data.home_yacht_price_per_hour_sale;
					//var pricePerDayy = response.data.home_yacht_price_per_day;
                    
                    //console.log('Price per Hour:', pricePerHoury);
                    //console.log('Price per Day:', pricePerDayy);
                    
                    if (pricePerHoury) {
                        currentLoopItemy.find('.hprice_yacht_1 li:nth-child(1) .elementor-icon-list-text').html(selectedCurrencyYachtHome1.toUpperCase());
						if (pricePerDayySale) {
                        currentLoopItemy.find('.hprice_yacht_1 li:nth-child(2) .elementor-icon-list-text').html(pricePerDayySale + ' <del>' + pricePerHoury + '</del> / <span class="per">PER HOUR</span>');
						} else {
						currentLoopItemy.find('.hprice_yacht_1 li:nth-child(2) .elementor-icon-list-text').html(pricePerHoury + ' / <span class="per">PER HOUR</span>');
						}
                    }
                    
//                     if (pricePerDayy) {
//                         currentLoopItemy.find('.hprice_yacht_2 li:nth-child(1) .elementor-icon-list-text').html(selectedCurrencyYachtHome2.toUpperCase());
//                         currentLoopItemy.find('.hprice_yacht_2 li:nth-child(2) .elementor-icon-list-text').html(pricePerDayy + ' / <span class="per">PER DAY</span>');
//                     }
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
