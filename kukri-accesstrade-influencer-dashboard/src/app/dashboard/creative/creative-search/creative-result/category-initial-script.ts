declare let $: any;
export const initialize = () => {
    $(document).ready(function(){
        $('body').removeAttr('class');

        $('#cat-slider-1').slick({
            arrows: false,
            dots: false,
            infinite: false,
            speed: 500,
            slidesToShow: 2.2,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2500,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1.2
                    }
                }
            ]
        });
        $('#cat-slider-2').slick({
            arrows: false,
            dots: false,
            infinite: false,
            speed: 500,
            slidesToShow: 1.3,
            slidesToScroll: 1,
            autoplay: true,
            autoplaySpeed: 2500,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1.1
                    }
                }
            ]
        });

        // Dropdown
        $('.dropdown').on('show.bs.dropdown', function() {
            $('body').addClass('active');
        }).on('hide.bs.dropdown', function() {
            $('body').removeClass('active');
        });
    });
}