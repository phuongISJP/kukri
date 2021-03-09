export class JenkinsJobRequest {
    public jobName: string;
    public parameters: string;

    constructor( jobName: string, parameters: string ) {
        this.jobName = jobName;
        this.parameters = parameters;
    }
}