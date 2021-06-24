export class CountryDetail {
    
    public constructor( code: string, name: string, enabledForUrlAccessibleValidation:boolean ) {
        this.code = code;
        this.name = name;
        this.enabledForUrlAccessibleValidation = enabledForUrlAccessibleValidation;
    }

    public code: string;
    public name: string;
    public enabledForUrlAccessibleValidation: boolean;
}