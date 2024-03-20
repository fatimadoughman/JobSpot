import { Injectable } from '@angular/core';

// interface LengthParams {
//   actualLength?: number;
//   requiredLength?: number;
// }

interface NumberSizeParams {
  actual?: number;
  max?: number;
  min?: number;
}

@Injectable({
  providedIn: 'root',
})
export class ValidationErrorMappingService {
  errorMessages: any;
  constructor() {
    this.errorMessages = {
      required: () => 'required',
      // minlength: ({ actualLength, requiredLength }: LengthParams) =>
      //   this.translate.instant('validation.minlength', {
      //     actualLength,
      //     requiredLength,
      //   }),
      // maxlength: ({ requiredLength }: LengthParams) =>
      //   this.translate.instant('validation.maxlength', {
      //     requiredLength,
      //   }),
      // max: ({ actual, max }: NumberSizeParams) =>
      //   this.translate.instant('validation.max', { actual, max }),
      min: ({ min }: NumberSizeParams) =>
        // this.translate.instant('validation.min', { actual, min }),
        `Please Enter A Value greater than ${min}`,
      email: () => 'Please provide a valid email',
      // EmptyDateRange: () => this.translate.instant('validation.EmptyDateRange'),
      // InvalidDateRange: () => this.translate.instant('validation.InvalidDateRange'),
      // InvalidPhone: () => this.translate.instant('validation.InvalidPhone'),
      // onlyEnglishLetter: () =>
      //   this.translate.instant('validation.onlyEnglishLetter'),
      // InvalidPassportNumberOrTrackingNumber: () =>
      //   this.translate.instant(
      //     'validation.InvalidPassportNumberOrTrackingNumber'
      //   ),
      // InvalidPhoneNumberRegexValidator: () =>
      //   this.translate.instant('validation.InvalidPhoneNumberRegexValidator'),
      // InvalidDateOfBirth: () =>
      //   this.translate.instant('validation.InvalidDateOfBirth'),
      InvalidQuestionWeight: () => 'The Question Weight Should Be Greater Than The Answers Weights',
      InvalidDocumentCaptureUploadingMethods: () => 'At least one document uploading option must be enabled',
      InvalidDocumentCaptureAllowedFormats: () => 'At least one document format must be enabled',
      InvalidUrl: () => 'Please Enter a valid URL',
      InvalidColor: () => 'Please Enter a valid Color',
      InvalidStringWithSpaceValidator: () => 'Space and special characters are not allowed',
      InvalidRadioButtonValues: () => 'Radio buttons should be less than 7 items and more than one',
      InvalidConfirmPassword: () => 'The Password Confirmation dose not match',
      InvalidPassword: () => "The password must have a minimum length 8 characters, At least one capital letter and one lower case letter, At least one digit and one special character",
      InvalidStringWithNumbersAndLettersValidator: () => 'Special characters are not allowed',
      InvalidMinMaxLengthValues: () => 'Max length should be greater than min length',
      InvalidIntegerValue: () => 'Please Enter a valid Number',
      InvalidJson: () => 'Please Enter a valid JSON object',
      InvalidCustomPropertyValidator: () => 'Please Enter a valid value',
      InvalidContentValue: () => 'Please Upload A Valid File'
    };
  }
}
