export module EmailTemplateError {
    export const subject: any = {
        required: false,
        maxLength: false
    };
    export const bodyInner: any = {
        required: false
    };
    export const body: any = {
        maxLength: false
    }
}