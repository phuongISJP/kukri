import { TestBed, inject } from '@angular/core/testing';
import { Observable, of, throwError } from 'rxjs'
import { env } from "../../../../environments/environment";
import {
  CampaignService,
  CountryService,
  RegisterConversionWithClickIdConditions,
  conversionPopupActionsButtonClass,
  conversionPopupActionsButtonName,
  conversionPopupTitleOptions,
  conversionUpdateMessages,
  defaultPopupActionsButtonName,
  LocalizationService,
  ConversionService,
  MonthlyClosureService,
  MomentService,
  PermissionService,
  StaffAccountService
} from '../../../../app';
import { Response, ResponseOptions } from "@angular/http";
import { RegisterWithClickIdComponent } from 'src/app/istools/conversion/register-with-click-id/register-with-click-id.component';

class MockCampaignService {
};

class MockConversionService {
  registerConversionsWithClickId( conditions: RegisterConversionWithClickIdConditions ): Observable<boolean> {
    return null;
  }
};

class MockCountryService {
};

class MockLocalizationService {
  localizeWithParameters( localizationString: string, parameters = {}): Observable<string> {
    return of( "" );
  }
};

class MockMomentService {
  getDateToday() {
  }
};

class MockMonthlyClosureService {
};

class MockPermissionService {
};

class MockStaffAccountService {
  getEmail(): Observable<string> {
    return null;
  }
};


