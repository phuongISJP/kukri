export class CityLocation {

    city: string;
    country: string;
    latitude: number;
    longitude: number;

    constructor( city: string, country: string, latitude: number, longitude: number ) {
        this.city = city;
        this.country = country;
        this.latitude = latitude;
        this.longitude = longitude;
    }
}