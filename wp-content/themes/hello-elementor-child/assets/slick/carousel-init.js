jQuery(document).ready(function($) {
    $('.carousel-wrapper').slick({
        infinite: true,
        slidesToShow: 9,
        slidesToScroll: 1,
        dots: false,
        arrows: false,
        autoplay:true,
        responsive: [
            {
                breakpoint: 1024,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1
                }
            },
            {
                breakpoint: 600,
                settings: {
                    slidesToShow: 4,
                    slidesToScroll: 1
                }
            }
        ]
    });
});
