declare let $: any;
export const initialize = () => {
    $(document).ready(function(){
        $('body').removeAttr('class');
    });
            
    $('.modal').on('shown.bs.modal', function() {
        setInterval(() => {
            $(this).find('[autofocus]').focus();
        }, 500);
    });
}