declare let $: any;
export const initialize = () => {
    $(document).ready(function(){
        $('body').removeAttr('class');
    });
}