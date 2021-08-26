declare let $: any;
export const initialize = () => {
    $(document).ready(function () {
        $('#filterModal.modal.full-page .modal-dialog, #filterModal.modal.full-page .modal-content').css('height', window.innerHeight + 'px');
    });
}