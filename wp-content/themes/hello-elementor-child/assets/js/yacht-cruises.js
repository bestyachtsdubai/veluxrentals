jQuery(document).ready(function ($) {
    // Handle card click
    $(".card_ych").on("click", function () {
        // Get post ID
        var postId = $(this).data("post-id");

        // Fetch post data via AJAX
        $.ajax({
            url: myAjax.ajaxurl, // Use localized variable here
            type: 'POST',
            data: {
                action: 'get_yacht_cruise_details',
                post_id: postId
            },
            success: function (response) {
                // Parse the JSON response
                var data = JSON.parse(response);

                // Populate modal with data
                $("#modal-image").attr("src", data.image_url);
                $("#modal-title").text(data.title);
                $("#modal-duration").text(data.duration);
                $("#modal-description").text(data.description);
                $("#modal-places").html(data.places);
				$("#modal-places-white").html(data.placeswhite);

                // Show modal
                $("#custom-modal").show();
                $("body").addClass("modal-open");
            },
            error: function () {
                console.log("Error fetching data");
            }
        });
    });

    // Handle close modal
    $(".close-modal").on("click", function () {
        $("#custom-modal").hide();
        $("body").removeClass("modal-open");
    });
});