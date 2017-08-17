"use strict";
var http_1 = require('@angular/http');
var router_1 = require('@angular/router');
var rxjs_1 = require('rxjs');
require('rxjs/add/operator/map');
require('rxjs/Rx');
var services_1 = require('../../../../../src/app/shared/services');
var testing_1 = require('@angular/core/testing');
describe('Test ApiService: ', function () {
    var apiService;
    var baseOption = http_1.BaseRequestOptions;
    beforeEach(function () {
        testing_1.TestBed.configureTestingModule({
            providers: [
                http_1.Http,
                { provide: router_1.Router },
                services_1.StringService,
                services_1.JwtService,
                services_1.FileService,
                http_1.ConnectionBackend,
                { provide: http_1.RequestOptions, useValue: baseOption },
                services_1.MomentService,
                { provide: rxjs_1.Observable }
            ]
        });
    });
    beforeEach(testing_1.inject([http_1.Http, router_1.Router, services_1.StringService, services_1.JwtService, services_1.FileService], function (http, router, stringService, jwtService, fileService) {
        spyOn(services_1.JwtService.prototype, 'generateRequestOptions').and.returnValue(rxjs_1.Observable.of());
        apiService = new services_1.ApiService(http, router, stringService, jwtService, fileService);
    }));
    it('Method getData: Result should be defined ', function () {
        //mock get function of Http service
        spyOn(http_1.Http.prototype, 'get').and.returnValue(rxjs_1.Observable.of({}));
        var expectedResultMock = { result: 'Get data' };
        spyOn(services_1.ApiService.prototype, 'extractData').and.returnValue(expectedResultMock);
        apiService.getData('url').subscribe(function (result) {
            expect(result).toBeDefined();
            expect(result).toEqual(expectedResultMock);
        });
    });
    it('Method getData: When error occurred it should catch error', function () {
        var errorMessage = 'Error con me no roi';
        spyOn(http_1.Http.prototype, 'get').and.throwError(errorMessage);
        apiService.getData('url').subscribe(function (result) {
        }, function (error) {
            expect(error).toBeDefined();
            expect(error.message).toEqual(errorMessage);
        });
    });
    it('Method getBinaryFileData: Result should be defined ', function () {
        var fileName = 'test';
        var fileExtension = 'xls';
        var resultDownload = {
            fileName: fileName,
            fileEx: fileExtension
        };
        spyOn(services_1.FileService.prototype, 'downloadBinaryFile').and.returnValue(resultDownload);
        spyOn(http_1.Http.prototype, 'get').and.returnValue(rxjs_1.Observable.of({}));
        var mockResult = { result: 'Get data' };
        spyOn(services_1.ApiService.prototype, 'extractData').and.returnValue(mockResult);
        apiService.getBinaryFileData('url', fileName, fileExtension).subscribe(function (result) {
            expect(result).toBeDefined();
            expect(result).toEqual(resultDownload);
        });
    });
    it('Method getBinaryFileData: When error occurred it should catch error', function () {
        var errorMessage = 'Error conmenoroi';
        spyOn(http_1.Http.prototype, 'get').and.throwError(errorMessage);
        apiService.getBinaryFileData('url', 'filename', 'xls').subscribe(function (result) {
        }, function (error) {
            expect(error).toBeDefined();
            expect(error.message).toEqual(errorMessage);
        });
    });
    it('Method postDataAndExtractData: After Posting data, it should parse received response data to json', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        var expectedResult = responseMock.json();
        spyOn(http_1.Http.prototype, 'post').and.returnValue(rxjs_1.Observable.of(responseMock));
        apiService.postDataAndExtractData('url', 'data').subscribe(function (result) {
            expect(result).toEqual(expectedResult);
        });
    });
    it('Method postDataAndExtractData: Parse failed it will throw error message ', function () {
        var errorMessage = 'Have error';
        spyOn(http_1.Http.prototype, 'post').and.throwError(errorMessage);
        apiService.postDataAndExtractData('url', 'data').subscribe(function (result) {
        }, function (error) {
            expect(error).toBeDefined();
            expect(error.message).toEqual(errorMessage);
        });
    });
    it('Method postDataAndGetResponseStatus: Should return Response status code', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        responseMock['status'] = 200;
        spyOn(http_1.Http.prototype, 'post').and.returnValue(rxjs_1.Observable.of(responseMock));
        apiService.postDataAndGetResponseStatus('url', 'data').subscribe(function (result) {
            expect(result).toEqual(responseMock.status);
        });
    });
    it('Method putDataAndExtractData: After Putting data, it should parse received response data to json', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        var expectedResult = responseMock.json();
        spyOn(http_1.Http.prototype, 'put').and.returnValue(rxjs_1.Observable.of(responseMock));
        apiService.putDataAndExtractData('url', 'data').subscribe(function (result) {
            expect(result).toEqual(expectedResult);
        });
    });
    it('Method putDataAndExtractData: Parse failed it will throw error message ', function () {
        var errorMessage = 'Have error';
        spyOn(http_1.Http.prototype, 'put').and.throwError(errorMessage);
        apiService.putDataAndExtractData('url', 'data').subscribe(function (result) {
        }, function (error) {
            expect(error).toBeDefined();
            expect(error.message).toEqual(errorMessage);
        });
    });
    it('Method extractResult: should return Json type', function () {
        var responseMock = http_1.Response.prototype;
        var jsonData = 'json data';
        responseMock['json'] = function () { return jsonData; };
        var result = apiService.extractData(responseMock);
        expect(result).toEqual(jsonData);
    });
    it('Method extractResult: Should return true if Response status is 200 ', function () {
        var responseMock = http_1.Response.prototype;
        responseMock['status'] = 200;
        expect(apiService.extractResult(responseMock)).toBe(true);
    });
    it('Method extractData: Should return json data of Response type input', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        var json = responseMock.json();
        var resultExtractData = apiService.extractData(responseMock);
        expect(json).toEqual(resultExtractData);
    });
    it('Method extractDataWithStatus: Should return Response Json data and status with status OK', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        responseMock['status'] = 200;
        var expectResultMock = {
            data: responseMock.json(),
            isStatusOk: (responseMock.status === 200)
        };
        expect(apiService.extractDataWithStatus(responseMock)).toEqual(expectResultMock);
    });
    it('Method extractDataWithStatus: Should return Response Json data and status with status is not OK', function () {
        var responseMock = new http_1.Response(new http_1.ResponseOptions());
        responseMock['status'] = 20;
        var expectResultMock = {
            data: responseMock.json(),
            isStatusOk: (responseMock.status === 200)
        };
        expect(apiService.extractDataWithStatus(responseMock)).toEqual(expectResultMock);
    });
    it('Method generateRequestOptions: Should return RequestOptions contains Content-type with given input value', function () {
        var contentTypeName = 'Content-Type';
        var contentTypeData = 'dump';
        var result = apiService.generateRequestOptions(contentTypeData).headers.get(contentTypeName);
        expect(result).toEqual(contentTypeData);
    });
    it('Method generateRequestOptionsByHeaders: given Headers and should return RequestOptions with that header', function () {
        var headerList = new http_1.Headers();
        var result = apiService.generateRequestOptionsByHeaders(headerList);
        expect(result instanceof http_1.RequestOptions).toBe(true);
    });
    it('Method putFormDataAndExtractResult: Should return true if received response data status is 200 otherwise false', function () {
        var responseMock = {
            data: 'data',
            status: 200
        };
        spyOn(http_1.Http.prototype, 'put').and.returnValue(rxjs_1.Observable.of(responseMock));
        spyOn(services_1.JwtService.prototype, 'generateAuthorizationHeader').and.returnValue(rxjs_1.Observable.of({}));
        apiService.putFormDataAndExtractResult('url', new FormData).subscribe(function (result) {
            expect(result).toBe(responseMock.status === 200);
        });
    });
    it('Method deleteData: Should return true if received response data status is 200 otherwise false', function () {
        var responseMock = {
            data: 'data',
            status: 200
        };
        spyOn(http_1.Http.prototype, 'delete').and.returnValue(rxjs_1.Observable.of(responseMock));
        apiService.deleteData('url').subscribe(function (result) {
            expect(result).toBe(responseMock.status === 200);
        });
    });
});
