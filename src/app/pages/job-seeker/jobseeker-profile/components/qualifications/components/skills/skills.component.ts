import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule} from '@angular/forms';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { MatDivider } from '@angular/material/divider';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { SkillsFormGroupService } from '../../form-groups/skills-form-group.service';
import { AsyncPipe } from '@angular/common';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { Observable } from 'rxjs';
import { AuthService } from '@root/authentication/services/auth.service';
import { SpinnerService } from '@root/shared/services/spinner.service';
import { doc, getDoc, getFirestore } from 'firebase/firestore';

@Component({
    selector: 'app-skills',
    templateUrl: './skills.component.html',
    styleUrls: ['./skills.component.scss'],
    standalone: true,
    providers: [MessageService],
    imports: [ButtonModule, DialogModule, TextInputComponent,MatDivider,ReactiveFormsModule,
      ToastModule, AsyncPipe, MatProgressSpinnerModule]
})
export class SkillsComponent extends  BaseComponent implements OnInit {

  fg:FormGroup;
  userId : string;
  isSpinning$: Observable<boolean>;
  visible: boolean = false;
  skillsInfo: any;

  constructor(
    private skills:SkillsFormGroupService,
    private messageService: MessageService,
    private cdr: ChangeDetectorRef,
    private authservice:AuthService,
    private spinnerService: SpinnerService) { super();  }
      

  ngOnInit(): void {
    this.spinnerService.startSpinner();
    this.isSpinning$ = this.spinnerService.getSpinner();
    this.authservice.checkAuthOnInit();
    this.fg = this.skills.getFormGroup();
    this.userId = this.authservice.getUserId();
    const userId = localStorage.getItem('docid');
    if (userId) {
      this.getUserDataFromFirestore('Users', userId).then((data) => {
        this.skillsInfo = data;
        this.patchForm();
        this.spinnerService.stopSpinner();
      }).catch((error) => {
        console.error(error);
        this.spinnerService.stopSpinner();
      });
    }
  }

  async getUserDataFromFirestore(collection: string, docId: string) {
    try {
      const db = getFirestore();
      const docRef = doc(db, collection, docId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) {
        return docSnap.data();
      } else {
        console.error(`No document found with ID: ${docId}`);
        return null;
      }
    } catch (error) {
      console.error('Error retrieving user data from Firestore:', error);
      return null;
    }
  }

  patchForm() {
    if (this.skillsInfo) {
      const formValues = {
        skill1: this.skillsInfo.profile.qualifications.skills?.skill1 || this.fg.controls['skill1'].value || '',
        skill2: this.skillsInfo.profile.qualifications.skills?.skill2 || this.fg.controls['skill2'].value || '',
        skill3: this.skillsInfo.profile.qualifications.skills?.skill3 || this.fg.controls['skill3'].value || '',
        year: this.skillsInfo.profile.qualifications.skills?.year || this.fg.controls['year'].value || '',
      };
      this.fg.patchValue(formValues);
    }
  }

  async save() {
    if (this.fg.valid) {
      try {
        this.spinnerService.startSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
        const userData = this.fg.value;
        await this.skills.addFormDataToFirestore(userData);
        this.visible=false;
        const userId = localStorage.getItem('docid');
        if (userId) {
          this.getUserDataFromFirestore('Users', userId).then((data) => {
            this.skillsInfo = data;
            this.patchForm();
            this.spinnerService.stopSpinner();
          }).catch((error) => {
            console.error(error);
            this.spinnerService.stopSpinner();
          });
        }
        this.spinnerService.stopSpinner();
        this.isSpinning$ = this.spinnerService.getSpinner();
      } catch (error) {
        console.error('Error adding document to Firestore:', error);
        this.cdr.detectChanges();
      }
    } else {
      this.cdr.detectChanges();
    }
  }

  showDialog() {
    this.visible = true;
  }

  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }

  cancel(){
    this.visible=false;
  }

  saveandopenagain(){
    this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
     this.visible=true;
   }

}

