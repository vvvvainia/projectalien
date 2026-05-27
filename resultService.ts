import { 
  collection, 
  addDoc, 
  getDocs, 
  query, 
  orderBy, 
  serverTimestamp, 
  deleteDoc, 
  doc,
  writeBatch
} from 'firebase/firestore';
import { db } from './firebase';
import { PlayerScore } from '../types';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: any;
}

function handleFirestoreError(error: unknown, operationType: OperationType, path: string | null) {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      // For now, no specific auth info needed as we are using it simply
    },
    operationType,
    path
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

const RESULTS_COLLECTION = 'results';

export interface PearlResult {
  id?: string;
  playerName: string;
  age?: number;
  r1Scores: PlayerScore;
  r2Scores: PlayerScore;
  correctCount1: number;
  correctCount2: number;
  improvement: number;
  createdAt: any;
}

export const saveResult = async (
  playerName: string, 
  age: number,
  r1Scores: PlayerScore, 
  r2Scores: PlayerScore,
  correctCount1: number,
  correctCount2: number
) => {
  const total1 = Object.values(r1Scores).reduce((a, b) => a + b, 0);
  const total2 = Object.values(r2Scores).reduce((a, b) => a + b, 0);
  
  const improvement = total2 - total1;

  try {
    await addDoc(collection(db, RESULTS_COLLECTION), {
      playerName,
      age,
      r1Scores,
      r2Scores,
      correctCount1,
      correctCount2,
      improvement,
      createdAt: serverTimestamp()
    });
  } catch (error) {
    handleFirestoreError(error, OperationType.CREATE, RESULTS_COLLECTION);
  }
};

export const getResults = async () => {
  try {
    const q = query(collection(db, RESULTS_COLLECTION), orderBy('createdAt', 'desc'));
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as PearlResult));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, RESULTS_COLLECTION);
    return [];
  }
};

export const clearAllResults = async () => {
  try {
    const snapshot = await getDocs(collection(db, RESULTS_COLLECTION));
    const batch = writeBatch(db);
    snapshot.docs.forEach((d) => {
      batch.delete(d.ref);
    });
    await batch.commit();
  } catch (error) {
    handleFirestoreError(error, OperationType.DELETE, RESULTS_COLLECTION);
  }
};
