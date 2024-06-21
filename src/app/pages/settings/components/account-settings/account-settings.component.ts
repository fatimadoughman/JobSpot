import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormControl, FormGroup, FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatDivider } from '@angular/material/divider';
import { ButtonModule } from 'primeng/button';
import { DialogModule } from 'primeng/dialog';
import { RadioButtonModule } from 'primeng/radiobutton';
import { AccountTypeFormGroupService } from '../../form-groups/account-type-form-group.service';
import { BaseComponent } from '@root/shared/components/base-component/base-component';
import { TextInputComponent } from '@root/shared/components/text-input/text-input.component';
import { MessageService } from 'primeng/api';
import { ToastModule } from 'primeng/toast';
import { Router } from '@angular/router';
import { ApplicationRoutes } from '@root/shared/models/enums/application-routes.enum';
import { getFirestore, doc, getDoc, updateDoc, deleteDoc, getDocs, collection, query, where } from 'firebase/firestore';
import { CommonModule } from '@angular/common';
import { getAuth } from 'firebase/auth';


@Component({
  selector: 'app-account-settings',
  templateUrl: './account-settings.component.html',
  styleUrls: ['./account-settings.component.scss'],
  standalone:true,
  providers: [MessageService],
  imports:[MatDivider,DialogModule,ButtonModule,RadioButtonModule,ReactiveFormsModule,TextInputComponent,
    ToastModule,CommonModule,FormsModule, ]
})
export class AccountSettingsComponent extends BaseComponent implements OnInit  {
  fg: FormGroup;
  clickcancel:boolean=false;
  clicksave:boolean=false;
  visible1: boolean = false;
  visible2: boolean = false;
  visible3: boolean = false;
  visible4: boolean = false;
  accountinfo: import("@angular/fire/firestore").DocumentData;
  accountinfo2:any

  constructor( private accountformgroupservice:AccountTypeFormGroupService,private messageService: MessageService,private fb: FormBuilder ,
    private router:Router,) {
    super();}

  async ngOnInit(): Promise<void> {
    const targetElement = document.getElementById('account-settings')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    this.fg = this.fb.group({
      accounttype: [''],
      newemail: [''],
      currentemail: [''],
      currentpass: [''],
      newpass: [''],

    });

    this.fg = this.accountformgroupservice.getFormGroup();

    const docId=localStorage.getItem('docid')
    this.accountinfo = await this.accountformgroupservice.getUserDataFromFirestore('Users', docId);
    this.accountinfo2 = await this.accountformgroupservice.getapplyjob('applyjob');


    this.populateForm();
  };

  getMaskedPassword(password: string | undefined | null): string {
    if (password) {
      return '*'.repeat(password.length);
    }
    return '';
  }

  async updateFormData() {
    try {

      const docId = localStorage.getItem('docid');
      await this.updateFormDataInFirestore( docId);

    } catch (error) {
      console.error('Error updating form data:', error);

    }
  }
  async updateFormDataInFirestore(docId: string) {
    try {
      const db = getFirestore();

      const docRef = doc(db, 'Users', docId);
      const currentData = (await getDoc(docRef)).data() || {};

      const updatedFields = {
        type: this.fg.controls['accounttype'].value || currentData.type,
        email: this.fg.controls['newemail'].value || currentData.email,
        password: this.fg.controls['newpass'].value || currentData.password,
        phone: this.fg.controls['phonenb'].value || currentData.phone,

      };
      const updatedData = {
        ...currentData,
        ...updatedFields
      };

      await updateDoc(docRef, updatedData);

      this.accountinfo = await this.accountformgroupservice.getUserDataFromFirestore('Users', docId);
    } catch (error) {
      console.error('Error updating form data:', error);
    }
  }


  populateForm() {
    const formValues = {
      accounttype: this.accountinfo?.type || this.fg.controls['accounttype'].value,
      // currentemail: this.accountinfo?.currentemail,
      // currentpass: this.accountinfo?.password || this.fg.controls['currentpass'].value,
    };
    this.fg.patchValue(formValues);
  }


  getFormControl(key: string): FormControl {
    return this.fg.controls[key] as FormControl;
  }


  showDialog1() {
    this.visible1 = true;
  }
  showDialog2(){
    this.visible2=true;
  }

  showDialog3(){
    this.visible3=true;
  }
  showDialog4(){
    this.visible4=true;
  }
  cancel(){
     this.visible1=false;
     this.visible2=false;
     this.visible3=false;
     this.visible4=false
     this.messageService.add({ key: 'bc', severity: 'warn', summary: 'Warn', detail: 'No changes detected.' });    }



  async savebutton1(){
  this.visible1 = false;
   this.visible4=false;
   const userType = localStorage.getItem('userType');
   if (userType === 'Job Seeker' && this.fg.controls['accounttype'].value === 'Company') {
     localStorage.setItem('userType', 'Company');
     localStorage.setItem('userRole', 'Company');
     localStorage.removeItem('authToken')
     const user = getAuth().currentUser;
     const token = user.getIdToken();
     localStorage.setItem('authToken', await token);
     this.router.navigate([`${ApplicationRoutes.AboutCompany}`]);
   }else if (userType === 'Company' && this.fg.controls['accounttype'].value === 'Job Seeker') {
    localStorage.setItem('userType', 'Job Seeker');
    localStorage.setItem('userRole', 'Job Seeker');
    localStorage.removeItem('authToken')
    const user = getAuth().currentUser;
    const token = user.getIdToken();
    localStorage.setItem('authToken', await token);
    this.router.navigate([`${ApplicationRoutes.LocationJobSeeker}`]);
   }
   this.updateFormDataInFirestore(localStorage.getItem('docid'));
        this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
}

     async savebutton() {

      this.visible2 = false;
      this.visible3 = false;

      const currentPassword = this.fg.controls['currentpass'].value;
      if (currentPassword === this.accountinfo?.password) {
        await this.updateFormDataInFirestore(localStorage.getItem('docid'));
        this.messageService.add({ key: 'bc', severity: 'success', summary: 'Success', detail: 'Changes Saved successfully!' });
      } else {

        this.messageService.add({ key: 'bc', severity: 'error', summary: 'Error', detail: 'Current password does not match. Please try again.' });
      }
    }


 async signout(){
      localStorage.clear();
  this.router.navigate([`${ApplicationRoutes.SignUp}`]);
 }

 async close(){

      const docId = localStorage.getItem('docid');
      if (docId) {
        const db = getFirestore();
        const userDoc = await getDoc(doc(db, 'Users', docId));
        const type= userDoc.data()?.type
        if(type=="Company"){

        const NotificationCompCollection = collection(db, 'NotificationsComp');
        const l = query(NotificationCompCollection, where('uid', '==', localStorage.getItem('userId')));
        const querySnapshotcomp = await getDocs(l);
        querySnapshotcomp.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });



        const MessagesCollection = collection(db, 'Messages');
        const m = query(MessagesCollection, where('senderId', '==', localStorage.getItem('userId')));
        const querySnapshotmes = await getDocs(m);
        querySnapshotmes.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });

        const companyName = userDoc.data()?.question.aboutcompany?.companyName;
        const postingJobCollection = collection(db, 'postingjob');
        const q = query(postingJobCollection, where('companyname', '==', companyName));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });
        await deleteDoc(doc(db, 'postingjob', localStorage.getItem('postingid')));
        await deleteDoc(doc(db, 'Users', docId));
        const user = getAuth().currentUser;

        if (user) {
          await user.delete();}
        }

        else if(type=="Job Seeker"){

          const MessagesCollection = collection(db, 'Messages');
          const m = query(MessagesCollection, where('senderId', '==', localStorage.getItem('userId')));
          const querySnapshotmes = await getDocs(m);
          querySnapshotmes.forEach(async (doc) => {
            await deleteDoc(doc.ref);
          });

          const NotificationJobCollection = collection(db, 'NotificationsJob');
          const t = query(NotificationJobCollection, where('uid', '==', localStorage.getItem('userId')));
          const querySnapshotNot = await getDocs(t);
          querySnapshotNot.forEach(async (doc) => {
            await deleteDoc(doc.ref);
          });

          const postingJobCollection = collection(db, 'applyjob');
        const q = query(postingJobCollection, where('userId', '==', localStorage.getItem('userId')));
        const querySnapshot = await getDocs(q);
        querySnapshot.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });

        const f = query(postingJobCollection, where('uid', '==', localStorage.getItem('userId')));
        const querySnapshott = await getDocs(f);
        querySnapshott.forEach(async (doc) => {
          await deleteDoc(doc.ref);
        });



        await deleteDoc(doc(db, 'applyjob', localStorage.getItem('applyid')));
        await deleteDoc(doc(db, 'Users', docId));
        const user = getAuth().currentUser;

        if (user) {
          await user.delete();}
        }



      }
      localStorage.clear();
   this.messageService.add({ key: 'bc', severity: 'error', summary: 'Attention!', detail: 'Your account has been closed.' });
   setTimeout(() => {
    this.router.navigate([`${ApplicationRoutes.SignUp}`]);
  }, 3000);
}

}
