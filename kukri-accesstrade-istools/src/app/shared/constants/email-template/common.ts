import { hostName } from "../common";

export const maxSubjectLength: number = 78;
export const maxBodyLength: number = 85120;
export const maxCampaignDescriptionByteSize: number = 4000;
export const childSpecificEditorClassName: string = 'ql-editor';
export const parentSpecificEditorClassNames: string = 'ql-container ql-snow';
export const editorCoreCSSFileUrl: string = hostName + '/assets/css/quill.core.css';
export const editorSnowThemeCSSFileUrl: string = hostName + '/assets/css/quill.snow.css';