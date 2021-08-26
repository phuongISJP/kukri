declare let $: any;
export const initialize = () => {
    $(document).ready(function () {
        $('body').removeAttr('class');

        // Dropdown call to disable scroll window
        var body = $('body');
        $('.dropdown').on('show.bs.dropdown', function () {
            body.addClass('active');
        }).on('hide.bs.dropdown', function () {
            body.removeClass('active');
        });

        // Slick Slider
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


        //iOnRangeSlider
        var ionRangeSlider = $(".js-range-slider"),
            minVal = $('.min-value'),
            maxVal = $('.max-value');

        ionRangeSlider.ionRangeSlider({
            skin: "round",
            type: "double",
            grid: false,
            force_edges: true,
            prettify_enabled: true,
            prettify_separator: ",",
            hide_min_max: true,
            hide_from_to: true,
            max_postfix: "+",
            onStart: function (data) {
                minVal.val(data.from);
                maxVal.val(data.to);
            },
            onChange: function (data) {
                minVal.val(data.from);
                maxVal.val(data.to);
                ionRangeSlider.attr('data-from', data.from);
                ionRangeSlider.attr('data-to', data.to);
            }
        });

        var onslide = ionRangeSlider.data("ionRangeSlider"); //Save instance to variable
        minVal.bind('change keyup paste', function () { //Input min val typed
            onslide.update({ from: this.value });
        });
        maxVal.bind('change keyup paste', function () { //Input max val typed
            onslide.update({ to: this.value });
        });
                
        $('.modal').on('shown.bs.modal', function() {
            setInterval(() => {
                $(this).find('[autofocus]').focus();
            }, 500);
        });
    });
}