import { FormGroup, FormArray, FormControl } from '@angular/forms';
import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class FormArrayService {
  public getFormArrayItems(
    keyName: string,
    fg: FormGroup | FormControl
  ): FormArray {
    try {
      return fg?.get(keyName) as FormArray;
    } catch (e) {
      return new FormArray([]);
    }
  }

  public addItemToFormArray(
    keyName: string,
    fg: FormGroup | FormControl,
    fc: any
  ) {
    return this.getFormArrayItems(keyName, fg).push(fc);
  }

  public updateFormArrayItem(
    keyName: string,
    fg: FormGroup | FormControl,
    fc: any,
    index: number
  ) {
    const formArray = this.getFormArrayItems(keyName, fg);
    formArray.insert(index, fc);
    return this.getFormArrayItems(keyName, fg).removeAt(index + 1);
  }

  public removeItemFromFormArray(
    keyName: string,
    fg: FormGroup | FormControl,
    index: number
  ) {
    return this.getFormArrayItems(keyName, fg).removeAt(index);
  }

  public resetFormArray(keyName: string, fg: FormGroup | FormControl) {
    return this.getFormArrayItems(keyName, fg).clear();
  }
}
