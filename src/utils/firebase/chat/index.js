import { collection, doc, getDoc, getDocs, onSnapshot, query, setDoc, where, serverTimestamp, updateDoc } from 'firebase/firestore';
import { db } from '../../../configs/firebase';
import moment from 'moment';

export async function findChatRoom(chatId) {
  try {
    const docRef = doc(collection(db, 'chat'), chatId);
    const docSnap = await getDoc(docRef);
    return docSnap.exists();
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function createChatRoom({ id }) {
  try {
    const data = {
      availableUser: [],
      block: [],
      dateTime: serverTimestamp(),
      id,
      lastMessage: '',
      rId: '',
      uId: '',
      uidList: id.split('_'),
    };
    const docRef = doc(collection(db, 'chat'), id);
    await setDoc(docRef, data);
    return true;
  } catch (error) {
    console.error(error);
    return false;
  }
}

export async function findChatList(userId) {
  try {
    const chatCollectionRef = collection(db, 'chat');
    const q = query(chatCollectionRef, where('idList', 'array-contains', userId));
    const querySnapshot = await getDocs(q);
    const documents = [];
    querySnapshot.forEach((doc) => {
      documents.push(doc.data());
    });
    return documents;
  } catch (error) {
    console.error(error);
  }
}

export function listenForNewMessages(chatId, callback) {
  if (!chatId) {
    return () => {};
  }
  const messagesRef = collection(db, `chat/${chatId}/message`);

  const unsubscribe = onSnapshot(messagesRef, (querySnapshot) => {
    querySnapshot.docChanges().forEach((change) => {
      if (change.type === 'added') {
        const newMessage = change.doc.data();
        newMessage.id = change.doc.id;
        callback(newMessage);
      }
    });
  });
  return unsubscribe;
}

export function listenForNewChats(url, callback) {
  if (!url) {
    return () => {};
  }
  const chatsRef = collection(db, `chat`);

  const unsubscribe = onSnapshot(chatsRef, (querySnapshot) => {
    querySnapshot.docChanges().forEach(async (change) => {
      if (change.type === 'added' || change.type === 'modified') {
        const newChat = change.doc.data();
        if (newChat.uidList.includes(url)) {
          const otherUrl = newChat.uidList.find((item) => item !== url);
          const userRef = doc(collection(db, 'auth'), otherUrl);
          const docSnap = await getDoc(userRef);
          newChat.id = change.doc.id;
          newChat.profile = docSnap.data();
          callback(newChat);
        }
      }
    });
  });
  return unsubscribe;
}

export async function insertMessage(chatId, { url, userUrl, message, fileName = '', image = '' }) {
  try {
    const mills = Date.now();
    const data = {
      date: moment().format('DD-M-YYYY'),
      dateTime: serverTimestamp(),
      deleteType: 0,
      fileName,
      id: mills.toString(),
      image,
      msg: message,
      rId: url,
      uId: userUrl,
      seen: [userUrl],
      status: 0,
      type: 0,
    };
    const chatData = {
      dateTime: serverTimestamp(),
      lastMessage: message,
      rId: url,
      uId: userUrl,
    };

    const messagesRef = doc(collection(db, `chat/${chatId}/message`), mills.toString());
    await setDoc(messagesRef, data);
    const chatRef = doc(collection(db, 'chat'), chatId);
    await updateDoc(chatRef, chatData);
    return true;
  } catch (error) {
    console.error('Error inserting message:', error);
    return false;
  }
}
