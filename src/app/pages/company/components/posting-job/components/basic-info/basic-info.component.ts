import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { BasicInfoFormGroupService } from '../../form-group/basic-info-form-group.service';
import { DropdownModule } from 'primeng/dropdown';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { AuthService } from '@root/authentication/services/auth.service';
import { getFirestore, doc, getDoc, updateDoc, collection} from 'firebase/firestore';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { SpinnerService } from '@root/shared/services/spinner.service';


@Component({
  selector: 'app-basic-info',
  templateUrl: './basic-info.component.html',
  styleUrls: ['./basic-info.component.scss'],
  standalone: true,
  imports: [TextInputComponent, DropdownModule, ReactiveFormsModule, FormsModule, AsyncPipe, MatProgressSpinnerModule]
})
export class BasicInfoComponent implements OnInit {
  showErrorMessage: boolean = false;
  fg: FormGroup;
  editCountry: boolean = false;
  userId: string;
  userdetails: any;
  isEditModeAbout: boolean = false;
  isSpinning$: Observable<boolean>;

  schedule: { name: string }[] = [
    { name: 'Monday to Friday' },
    { name: 'per month Weekends only' },
    { name: 'No weekends' },
    { name: 'Holidays' },
  ];

  periodexp: { name: string }[] = [
    { name: 'Less than one week' },
    { name: 'One week' },
    { name: 'Two weeks' },
    { name: 'Three weeks' },
    { name: 'More than three weeks' },
  ];

  constructor(
    private basicinfoformgroupservice: BasicInfoFormGroupService,
    private router: Router,
    private cdr: ChangeDetectorRef,
    private authservice: AuthService,
    private spinnerService: SpinnerService
  ) { }

  async ngOnInit(): Promise<void> {
    const targetElement = document.getElementById('basic-info')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    this.authservice.authStatusChanged$.subscribe(isAuthenticated => {
      if (!isAuthenticated) {
        this.router.navigate([ApplicationRoutes.Login]);
      }
    });

    this.fg = this.basicinfoformgroupservice.getFormGroup();
    this.userId = this.authservice.getUserId();
    this.authservice.checkAuthOnInit();

    const docId = localStorage.getItem('docid');
    if (docId) {
      this.userdetails = await this.getUserDataFromFirestore(docId);
      this.patchForm();
    }
  }

  onClickCancelAbout() {
    this.isEditModeAbout = false;
    this.editCountry = !this.editCountry;
  }

  async getUserDataFromFirestore(docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, 'Users', docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        const userData = docSnap.data();
        console.log("User Data:", userData);
        return userData;
      } else {
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  async onClickSave() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        this.authservice.setAuthStatus(true);
        const userData = this.fg.value;
        await this.basicinfoformgroupservice.addFormDataToFirestore(userData)
        await this.createPostingJobWithCounter()
        this.router.navigate([ApplicationRoutes.DescribeJob]);
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.showErrorMessage = true;
        this.cdr.detectChanges();
      }
    } else {
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }

  async createPostingJobWithCounter(): Promise<void> {
    try {
      const db = getFirestore();
      const userId = localStorage.getItem('postingid'); // Get the user ID from localStorage
      const userDocRef = doc(db, 'postingjob', userId); // Reference to the user document in "postingjob" collection

      // Check if the user document exists
      const userDocSnap = await getDoc(userDocRef);
      if (userDocSnap.exists()) {
        // If the user document exists, get the current counter value
        const userData = userDocSnap.data();
        const counter = userData ? (userData.counter || 0) + 1 : 1;

        // Update the user document with the incremented counter value
        const updateData = {
          counter: counter,
        };
        await updateDoc(userDocRef, updateData);
        console.log('Counter updated successfully in postingjob collection.');

        // Now, update the user document in the "Users" collection
        const docId = localStorage.getItem('docid'); // Get the docId from localStorage
        if (docId) {
          const userCollectionRef = collection(db, 'Users');
          const userDocRef = doc(userCollectionRef, docId); // Reference to the user document in "Users" collection

          await updateDoc(userDocRef, { counter: counter });
          console.log('Counter updated successfully in Users collection.');
        } else {
          console.error('No docId found in localStorage.');
        }
      } else {
        // If the user document doesn't exist, log an error
        console.error('User document not found in "postingjob" collection.');
      }
    } catch (error) {
      console.error('Error creating posting job with counter:', error);
      throw error;
    }
  }


  toggleEdit() {
    this.isEditModeAbout = true;
    this.editCountry = !this.editCountry;
  }

  patchForm() {
    if (this.userdetails) {
      this.fg.patchValue({
        country: this.userdetails.question.aboutcompany.jobLocation || '',
        language: this.userdetails.question.language || '',
        companyname: this.userdetails.question.aboutcompany.companyName || '',
      });
    }
  }

  async updateFormDataInFirestore(docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, 'Users', docId);

      const countryValue = this.fg.controls['country'].value;
      const languageValue = this.fg.controls['language'].value;
      const companynameValue = this.fg.controls['companyname'].value;
      const existingData = (await getDoc(docRef)).data();

      if (existingData) {

        const updateObject = {
          question: {
            ...existingData.question,
            language: languageValue || existingData.question.language,
            aboutcompany: {
              ...existingData.question.aboutcompany,
              jobLocation: countryValue || existingData.question.aboutcompany.jobLocation,
              companyName: companynameValue || existingData.question.aboutcompany.companyName,
            }
          }
        };

        console.log("Update Object:", updateObject);

        await updateDoc(docRef, updateObject);
        console.log("Document updated successfully.");

        this.userdetails = await this.getUserDataFromFirestore(docId);
        this.patchForm();
      } else {
        console.error('Existing document not found.');
      }
    } catch (error) {
      console.error("Error updating document in Firestore:", error);
      throw error;
    }
  }

  async onClickSavenew() {
    try {
      this.authservice.setAuthStatus(true);
      const docId = localStorage.getItem('docid');
      await this.updateFormDataInFirestore(docId);
      this.isEditModeAbout = false;
      this.editCountry = !this.editCountry;
    } catch (error) {
      console.error('Error updating document in Firestore:', error);
      this.showErrorMessage = true;
      this.cdr.detectChanges();
    }
  }
}
