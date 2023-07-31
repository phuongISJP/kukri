declare let $: any;
export const initialize = (ecommerceRows, financeRows, otherRows) => {
    $(document).ready(function () {
        $('body').removeAttr('class');
        $('[data-toggle="tooltip"]').tooltip();
        $('.widgets').text($(window).width());
        $(window).resize(function () {
            $('.widgets').text($(this).width());
        });

        $('#ecommerce').slick({
            arrows: false,
            dots: false,
            infinite: false,
            rows: ecommerceRows,
            slidesToShow: 4.3,
            slidesToScroll: 1,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 3.2,
                        slidesToScroll: 1,
                    }
                }
            ]
        });
        $('#finance').slick({
            dots: false,
            arrows: false,
            infinite: false,
            rows: financeRows,
            slidesToShow: 4.2,
            slidesToScroll: 2,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 3.2,
                        slidesToScroll: 1,
                    }
                }
            ]
        });
        $('#financeOthers').slick({
            dots: false,
            arrows: false,
            infinite: false,
            rows: otherRows,
            slidesToShow: 4.2,
            slidesToScroll: 2,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 3.2,
                        slidesToScroll: 1,
                    }
                }
            ]
        });
        $('#others').slick({
            arrows: false,
            dots: false,
            infinite: false,
            speed: 500,
            slidesToShow: 2.2,
            slidesToScroll: 2,
            responsive: [
                {
                    breakpoint: 580,
                    settings: {
                        slidesToShow: 1.2,
                        slidesToScroll: 1,
                    }
                }
            ]
        });
        
        $('.modal').on('shown.bs.modal', function() {
            $(this).find('[autofocus]').focus();
        });
    });
}