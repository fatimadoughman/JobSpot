import { AbstractControl, FormControl, FormGroup, ValidationErrors, ValidatorFn } from "@angular/forms";
import { passwordRegex } from "../helpers/utils";

export const validateMinMaxValues = (min: number, max: number): boolean => {
  if (max && min && max < min) {
    return false;
  } else {
    return true;
  }
};

export const validateTime = (start: string, end: string): boolean => {
  if (
    Date.parse('01/01/2011 ' + start + ':00') >=
    Date.parse('01/01/2011 ' + end + ':00')
  ) {
    return false;
  } else {
    return true;
  }
};

export function passwordLengthValidator(minLength: number): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    if (control.value && control.value.length < minLength) {
      return { 'InvalidPassword': true };
    }
    return null;
  };
}

export const validateDate = (
  firstDate: string,
  secondDate: string
): boolean => {
  if (
    firstDate &&
    secondDate &&
    Date.parse(firstDate) <= Date.parse(secondDate)
  ) {
    return false;
  } else {
    return true;
  }
};

export function noSpaceStringValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = control.value;
    const noSpaceStringValidator = new RegExp('^[a-zA-Z0-9_@\\-\\.\\+]+$');
    if (!noSpaceStringValidator.test(value)) {
      return { 'InvalidStringWithSpaceValidator': { value } };
    }

    return null;
  };
}

export function onlyNumbersAndLettersValidator(): ValidatorFn {
  return (control: AbstractControl): { [key: string]: any } | null => {
    const value = control.value;
    const noSpaceStringValidator = new RegExp(/^[a-zA-Z0-9 ]+$/);
    if (!noSpaceStringValidator.test(value)) {
      return { 'InvalidStringWithNumbersAndLettersValidator': true };
    }

    return null;
  };
}

export function urlValidator(control: FormControl) {
  const url = control.value;
  const regex = RegExp(/^(https||http):\/\/[\w\-]+(\.[\w\-]+)+[/#?]?.*$/);
  if (url && !regex.test(url)) {
    return { InvalidUrl: true };
  }
  return null;
}

export const confirmPasswordValidation = (): ValidatorFn => (formGroup: FormGroup) => {
  const newPassword = formGroup?.get('newPassword');
  const newPasswordValue = newPassword?.value;
  const confirmPassword = formGroup?.get('confirmPassword');
  const confirmPasswordValue = confirmPassword?.value;
  return confirmPasswordValue && newPasswordValue && confirmPasswordValue !== newPasswordValue
    ? { InvalidConfirmPassword: formGroup.invalid }
    : null;
};

export const validatePassword = (value: string): boolean => {
  const isPasswordValid = passwordRegex.test(value);
  return isPasswordValid;
};

export const integerValidator = (control: FormControl) => {
  const value = control.value;

  // Check if the value is an integer
  if (value && value % 1 !== 0) {
    return { 'InvalidIntegerValue': true };
  }

  return null;
}

export function minLessThanMaxValidator(minControlName: string, maxControlName: string): ValidatorFn {
  return (formGroup: AbstractControl): { [key: string]: boolean } | null => {
    const minControl = formGroup.get(minControlName);
    const maxControl = formGroup.get(maxControlName);

    if (minControl && maxControl && minControl.value != null && maxControl.value != null) {
      if (minControl.value >= maxControl.value) {
        maxControl.setErrors({ minLessThanMax: true });
        return { minLessThanMax: true };
      } else {
        maxControl.setErrors(null);
        return null;
      }
    }
    return null;
  };
}

export function jsonValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    try {
      JSON.parse(control.value);
      return null; // Valid JSON
    } catch (error) {
      return { InvalidJson: true }; // Invalid JSON
    }
  };
}