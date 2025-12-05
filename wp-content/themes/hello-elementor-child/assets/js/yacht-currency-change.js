jQuery(document).ready(function($) {
    $(document).on('change', '#currency_change', function() {
        var selectedCurrency = $(this).val();
        var cardBox = $(this).closest('.card_bx'); // Get the closest .card_bx element
        //var cardBox = $(this).closest('[data-yacht-id]');
        var yachtId = cardBox.data('yacht-id');
        

        $.ajax({
            url: ajax_params_currency_change.ajax_url,
            type: 'POST',
            data: {
                action: 'calculate_yacht_prices',
                currency: selectedCurrency,
                yacht_id: yachtId
            },
            success: function(response) {
                if (response.success) {
                    var pricePerHour = response.data.price_per_hour;
					var SalepricePerHour = response.data.sale_price_per_hour;
    //                 var pricePerDay = response.data.price_per_day;
				// 	var SalePricePerDay = response.data.sale_price_per_day;
					
					
                     if(pricePerHour){ 
						 if (parseFloat(SalepricePerHour) > 0) {
			cardBox.find('.price-per-hour').html('<img src="https://veluxrentals.com/wp-content/themes/hello-elementor-child/assets/images/sprice.svg" alt="Price" style="margin-right:10px;">' + selectedCurrency.toUpperCase() + '<span style="margin-left:10px;">' + SalepricePerHour + ' <del>' + pricePerHour + '</del> /</span><span style="font-weight: 300;font-size: 14px;">per hour</span>');	 
						 } else {
                    // Update the HTML with the new prices for the specific card
                    cardBox.find('.price-per-hour').html('<img src="https://veluxrentals.com/wp-content/themes/hello-elementor-child/assets/images/sprice.svg" alt="Price" style="margin-right:10px;">' + selectedCurrency.toUpperCase() + '<span style="margin-left:10px;">' + pricePerHour + ' /</span><span style="font-weight: 300;font-size: 14px;">per hour</span>');
						 }
                     }
                
    //                   if(pricePerDay){ 
				// 		  if (SalePricePerDay > 0) {
    //                         console.log("Updating SalePricePerDay: " + SalePricePerDay); // Log to ensure it's being set
    //                         cardBox.find('.price-per-day').html(selectedCurrency.toUpperCase() + '<img src="https://veluxrentals.com/wp-content/themes/hello-elementor/assets/images/sprice.svg" alt="Price"><span style="margin-left:10px;">' + SalePricePerDay + ' <del>' + pricePerDay + ' </del>/</span><span>per day</span>');
    //                     }  else { 
				// 			console.log("SalePricePerDay is empty or 0");
    //                 cardBox.find('.price-per-day').html(selectedCurrency.toUpperCase() + '<img src="https://veluxrentals.com/wp-content/themes/hello-elementor/assets/images/sprice.svg" alt="Price"><span style="margin-left:10px;">' + pricePerDay + ' /</span><span>per day</span>');}
    //                   }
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