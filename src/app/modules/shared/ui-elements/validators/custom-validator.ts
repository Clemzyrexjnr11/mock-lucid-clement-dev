import {
  AbstractControl,
  FormControl,
  UntypedFormControl,
  UntypedFormGroup,
  ValidationErrors,
  ValidatorFn,
} from '@angular/forms';

export class customValidators {
  static ValidateAllFormFields(formGroup: UntypedFormGroup) {
    Object.keys(formGroup.controls).forEach((field) => {
      const control = formGroup.get(field);
      if (control instanceof UntypedFormControl) {
        control.markAllAsTouched();
      } else {
        if (control instanceof UntypedFormGroup) {
          this.ValidateAllFormFields(control);
        }
      }
    });
  }

  static passwordMatchValidator: ValidatorFn = (contorl: AbstractControl) => {
    let password = contorl.get('password');
    let cpassword = contorl.get('cpassword');

    if (password?.value !== cpassword?.value) {
      return { passwordMisMatch: true };
    }

    return null;
  };

  static patternValidator(regEx: RegExp): ValidatorFn {
    return (control: AbstractControl): ValidationErrors | null => {
      let valid = regEx.test(control.value);

      return valid ? null : { Invalid: true };
    };
  }
}
