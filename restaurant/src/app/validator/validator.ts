import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function checkMatchValidator(field1: string, field2: string): ValidatorFn {
    return (formGroup: AbstractControl): ValidationErrors | null => {
        const control1 = formGroup.get(field1);
        const control2 = formGroup.get(field2);

        if (!control1 || !control2) {
            return null; 
        }

        if (control2.errors && !control2.errors['notMatch']) {
            return null; 
        }

        if (control1.value !== control2.value) {
            control2.setErrors({ notMatch: true }); 
            return { notMatch: true }; 
        } else {
            control2.setErrors(null); 
            return null;
        }
    };
}