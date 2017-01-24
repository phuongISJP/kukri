// The file contents for the current environment will overwrite these during build.
// The build system defaults to the dev environment which uses `environment.ts`, but if you do
// `ng build --env=prod` then `environment.prod.ts` will be used instead.
// The list of which env maps to which file can be found in `angular-cli.json`.
export module env {
    export const isProduction: boolean = false;
    export const apiUrl: string = "http://gurkha-asean-at-vn-staging-elb-389947024.ap-southeast-1.elb.amazonaws.com";
};
