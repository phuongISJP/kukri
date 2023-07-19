declare let $: any;
export const initialize = () => {
    setTimeout(() => {
        $(document).on("shown.bs.modal", function (e) {
            $("[autofocus]:first", e.target).focus();
        });
    }, 500)
}