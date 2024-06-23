import { CommonModule, NgClass } from '@angular/common';
import { Component, EventEmitter, Input, OnInit, Output, SimpleChanges } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { getFirestore, collection, addDoc, where, getDocs, orderBy, query, onSnapshot, doc, updateDoc, limit, getDoc,    } from 'firebase/firestore';
import { EmptyComponent } from '../Empty/Empty.component';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { ref, uploadBytes, getDownloadURL, getStorage } from 'firebase/storage';
import { ImagePreviewComponent } from '@root/shared/components/image-preview/image-preview.component';
import { MatDialog } from '@angular/material/dialog';
import { PickerComponent } from '@ctrl/ngx-emoji-mart'
import { SpinnerService } from '@root/shared/services/spinner.service';
import { Observable } from 'rxjs';



@Component({
  selector: 'app-Chatting',
  templateUrl: './Chatting.component.html',
  styleUrls: ['./Chatting.component.css'],
  standalone: true,
  imports:[NgClass,FormsModule,EmptyComponent,PickerComponent,
    MatButtonModule, MatInputModule, MatMenuModule, MatIconModule,
    MatFormFieldModule, CommonModule, FormsModule, MatProgressSpinnerModule,
  ]
})
export class ChattingComponent implements OnInit {
  @Input() selectedUser: any;
  @Input() selectedMessage: any;
  @Output() closeChat = new EventEmitter<void>();
  messages: any[] = [];
  private unsubscribe: any;
  userid = localStorage.getItem('userId');
  messageInput: string;
  isMediaSpinning$: Observable<boolean>;

  constructor(  private dialog: MatDialog,
    private spinnerService: SpinnerService,
   ) {}

  async ngOnInit() {
    const targetElement = document.getElementById('chatting')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "start" });
      }
    if (this.selectedUser) {
      this.loadMessages();
      this.subscribeToMessages();

    }


  }


  ngOnChanges(changes: SimpleChanges) {
    const targetElement = document.getElementById('chatting')
      if (targetElement) {
        targetElement.scrollIntoView({ block: "end" });
      }
    if (changes.selectedUser && changes.selectedUser.currentValue) {
      this.loadMessages();
      if (this.unsubscribe) {
        this.unsubscribe();
      }
      this.subscribeToMessages();
    }
    if (changes.selectedMessage && changes.selectedMessage.currentValue) {
      this.loadMessages();
    }
  }

  ngOnDestroy() {
    if (this.unsubscribe) {
      this.unsubscribe();
    }
  }

  subscribeToMessages() {
    if (!this.selectedUser || !this.selectedUser.uid) {
      console.error('No selected user or uid available for subscription.');
      return;
    }

    try {
      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');
      const q = query(
        messagesRef,
        where('senderId', 'in', [this.userid, this.selectedUser.uid]),
        where('receiverId', 'in', [this.userid, this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      this.unsubscribe = onSnapshot(q, (snapshot) => {
        snapshot.docChanges().forEach((change) => {
          const messageData = { id: change.doc.id, ...change.doc.data() };
          const existingMessageIndex = this.messages.findIndex(msg => msg.id === messageData.id);

          if (change.type === 'added' && this.isValidMessage(messageData)) {
            if (existingMessageIndex === -1) {
              this.messages.push(messageData);
            }
          } else if (change.type === 'modified' && this.isValidMessage(messageData)) {
            if (existingMessageIndex !== -1) {
              this.messages[existingMessageIndex] = messageData;
            }
          } else if (change.type === 'removed') {
            if (existingMessageIndex !== -1) {
              this.messages.splice(existingMessageIndex, 1);
            }
          }
        });


        this.messages.sort((a, b) => a.createdAt - b.createdAt);

        console.log('Messages updated:', this.messages);
      });
    } catch (error) {
      console.error('Error subscribing to messages:', error);
    }
  }

  async loadMessages() {
    if (!this.selectedUser || !this.selectedUser.uid) {
      console.error('No selected user or uid available.');
      return;
    }

    try {
      const db = getFirestore();
      const messagesRef = collection(db, 'Messages');
      const q = query(
        messagesRef,
        where('senderId', 'in', [this.userid, this.selectedUser.uid]),
        where('receiverId', 'in', [this.userid, this.selectedUser.uid]),
        orderBy('createdAt', 'asc')
      );

      const querySnapshot = await getDocs(q);
      this.messages = querySnapshot.docs.map(doc => {
        const data = doc.data();
        return this.isValidMessage(data) ? { id: doc.id, ...data } : null;
      }).filter(message => message !== null);

      console.log('Messages loaded successfully:', this.messages);
    } catch (error) {
      console.error('Error loading messages:', error);
    }
  }




  async addMessageimage(messageText: any) {
    try {
      if (!messageText ) {
        console.error('Message text');
        return;
      }
      this.spinnerService.startMediaSpinner();
    this.isMediaSpinning$ = this.spinnerService.getMediaSpinner();
      const db = getFirestore();
      const userDocRef = doc(db, 'Users', localStorage.getItem('docid'));
      const userDoc = await getDoc(userDocRef);
      const userData = userDoc.data();

      if (!userData || !userData.profileUrl) {
        console.error('User data or profile URL is missing');
        return;
      }

      const messagesRef = collection(db, 'Messages');
      const newMessage: any = {
        senderId: this.userid,
        receiverId: this.selectedUser.uid,
        createdAt: new Date().toLocaleString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sendername: localStorage.getItem('Username'),
        recivername: this.selectedUser.name,
        profileUrlReceiver: this.selectedUser.profileUrl,
        profileUrlSender: userData.profileUrl,
        read: false,
        messageCount: 1,
        imageUrl: '',
        file:'',
        video:'',

      };

      if (this.uploadedImage) {
        const imageUrl = await this.uploadFile(this.uploadedImage);
        newMessage.imageUrl = imageUrl;

        this.onDeleteSelectedImage();
      }
      if(this.uploadedFile){
        const file = await this.uploadFile(this.uploadedFile);
          newMessage.file = file;
          newMessage.FileName=this.uploadedFile.name

      }
      if(this.uploadedVideo){
        const file = await this.uploadFile(this.uploadedVideo);
          newMessage.video = file;
          newMessage.videoname=this.uploadedVideo.name

      }

      await addDoc(messagesRef, newMessage);
      console.log('Message added successfully');

      await this.updateMessageCount();
      this.uploadedImage='',
      this.uploadedFile='',
      this.uploadedVideo=''
      this.messageInput = '';
    //   this.spinnerService.stopMediaSpinner();
    // this.isMediaSpinning$ = this.spinnerService.getMediaSpinner();
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }



  async addMessagetext(messageText: any) {
    try {
      if (!messageText ) {
        console.error('Message text');
        return;
      }

      const db = getFirestore();
      const userDocRef = doc(db, 'Users', localStorage.getItem('docid'));
      const userDoc = await getDoc(userDocRef);
      const userData = userDoc.data();

      if (!userData || !userData.profileUrl) {
        console.error('User data or profile URL is missing');
        return;
      }

      const messagesRef = collection(db, 'Messages');
      const newMessage: any = {
        senderId: this.userid,
        receiverId: this.selectedUser.uid,
        text: messageText || null,
        createdAt: new Date().toLocaleString('en-US', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: true
        }),
        sendername: localStorage.getItem('Username'),
        recivername: this.selectedUser.name,
        profileUrlReceiver: this.selectedUser.profileUrl,
        profileUrlSender: userData.profileUrl,
        read: false,
        messageCount: 1,
        imageUrl: '',
        file:'',
        video:''
      };

      if (this.uploadedImage) {
        const imageUrl = await this.uploadFile(this.uploadedImage);
        newMessage.imageUrl = imageUrl;
        this.onDeleteSelectedImage();
      }


      await addDoc(messagesRef, newMessage);
      console.log('Message added successfully');

      await this.updateMessageCount();
      this.uploadedImage='',
      this.messageInput = '';
      this.messageText=''
    } catch (error) {
      console.error('Error adding message:', error);
    }
  }


  showEmoji: boolean = false;
  messageText: string = '';

  onshowEmoji() {
    this.showEmoji = !this.showEmoji;
  }

  onClickedOutside(_e: Event) {
    this.showEmoji = false;
  }

  onSelectEmoji(data: any) {
    this.messageText = this.messageText + data.emoji.native;
  }

  async uploadFile(file: File): Promise<string> {
    const storage = getStorage();
    const storageRef = ref(storage, `images/${file.name}`);
    await uploadBytes(storageRef, file);
    const downloadURL = await getDownloadURL(storageRef);
    return downloadURL;
  }


  private async updateMessageCount() {
    try {
      const db = getFirestore();
      const senderMessagesRef = collection(db, 'Messages');
      const q = query(
        senderMessagesRef,
        where('senderId', '==', this.userid),
        where('receiverId', '==', this.selectedUser.uid),
        orderBy('createdAt', 'desc'),
        where('read','==',false),
        limit(1)
      );

      const querySnapshot = await getDocs(q);
      if (!querySnapshot.empty) {
        const latestMessageDoc = querySnapshot.docs[0];
        const latestMessageId = latestMessageDoc.id;

        const messageCount = latestMessageDoc.data().messageCount || 0;


        await updateDoc(doc(db, 'Messages', latestMessageId), {
          messageCount: messageCount + 1
        });

        console.log('Message count updated successfully');
      } else {
        console.error('No messages found for the sender and receiver');
      }
    } catch (error) {
      console.error('Error updating message count:', error);
    }
  }




  private isValidMessage(message: any): boolean {
    return message && (message.text || message.file || message.imageUrl || message.video) && message.senderId && message.receiverId && message.createdAt;
  }

  gotoempty() {
    this.closeChat.emit();
  }



  mediaRecorder: any;
  audioBlob: Blob | null = null;

  audioChunks: BlobPart[] = [];
  recordingTime: string = '00:00';
  isRecording = false;
  isStopRecording = false;
  uploadedImage: any;
  uploadedFile: any;
  uploadedVideo: any;

  imageMessageLink: string;
  isMicrophoneAllowed: boolean = false;
  userId: string;
  fileName: string;
  interval: any;



  get imageExtensions() {
    return ['.jpeg', '.png', '.svg', '.jpg'].join(', ');
  }

  get fileExtensions() {
    return ['.pdf', '.word', '.excl'].join(', ');
  }

  get videoExtensions() {
    return ['.mp4', '.mov', '.wmv', '.webm', '.avi', '.flv', '.mkv', '.mts'].join(', ');
  }


  async onImageUploaded(event: any) {
    this.uploadedImage = event.target.files[0];
    const reader = new FileReader();
      reader.onload = (e) => {
      this.imageMessageLink = e.target.result as string;
    };
    reader.readAsDataURL(this.uploadedImage);
    this.onDeleteSelectedFile();
  }

  onVideoUploaded(event: any) {
    this.uploadedVideo = event.target.files[0];
    const reader = new FileReader();
    reader.onload = (e) => {
      this.imageMessageLink = e.target.result as string;
    };
    reader.readAsDataURL(this.uploadedVideo);
    this.onDeleteSelectedFile();
  }

  onFileUploaded(event: any) {
    this.uploadedFile = event.target.files[0];
    this.fileName = this.uploadedFile.name;
    this.onDeleteSelectedImage();
  }

  onDeleteSelectedImage() {
    this.imageMessageLink = null;
    this.uploadedImage = null;
  }

  onDeleteSelectedFile() {
    this.uploadedFile = null;
  }


  storage = getStorage();

  displayImage(message:any) {
    this.dialog.open(ImagePreviewComponent, {
      data:   message ,
      width: '100%',
      height: '100dvh',
      hasBackdrop: true,
      disableClose: true
    });
  }

  displayFile(message: any) {
    // this.dialog.open(DocumentViewerComponent, {
    //   data: message,
    //   width: '100%',
    //   height: '100dvh',
    //   hasBackdrop: true,
    //   disableClose: true
    // });
    window.open(message, '_blank');
  }


  
}



