declare let $: any;
export const initialize = () => {
    $(document).ready(function () {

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
    });
}