// High-Fidelity Supabase to Firebase Adapter Interface
// Bridges existing supabase-js structures with live Firebase Auth & Firestore

import { auth, db } from './firebase';
import { doc, getDoc, setDoc, collection, getDocs } from 'firebase/firestore';
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, signOut, onAuthStateChanged } from 'firebase/auth';

export interface SupabaseResponse<T = any> {
  data: T | null;
  error: any | null;
}

// Authentication listeners list
const authListeners = new Set<(event: string, session: any) => void>();

export function triggerAuthChange(event: string, session: any) {
  authListeners.forEach(cb => {
    try {
      cb(event, session);
    } catch (e) {
      console.error("Firebase auth listener subscription error:", e);
    }
  });
}

class QueryChain<T = any> implements Promise<SupabaseResponse<T>> {
  private table: string;
  private operation: 'select' | 'insert' | 'update' | 'upsert' | 'delete' = 'select';
  private opData: any = null;
  private filters: { col: string; val: any }[] = [];
  private isSingle = false;

  constructor(table: string) {
    this.table = table;
  }

  select(columns?: string) {
    this.operation = 'select';
    return this;
  }

  eq(col: string, val: any) {
    this.filters.push({ col, val });
    return this;
  }

  insert(data: any | any[]) {
    this.operation = 'insert';
    this.opData = data;
    return this;
  }

  update(data: any) {
    this.operation = 'update';
    this.opData = data;
    return this;
  }

  upsert(data: any) {
    this.operation = 'upsert';
    this.opData = data;
    return this;
  }

  delete() {
    this.operation = 'delete';
    return this;
  }

  single() {
    this.isSingle = true;
    return this;
  }

  maybeSingle() {
    this.isSingle = true;
    return this;
  }

  private async execute(): Promise<SupabaseResponse<T>> {
    try {
      if (this.table === 'users') {
        // Query users collection in Firestore
        const emailFilter = this.filters.find(f => f.col === 'email')?.val;
        const activeEmail = emailFilter || auth.currentUser?.email || localStorage.getItem('activeUserSession');

        if (!activeEmail) {
          return { data: null, error: this.isSingle ? new Error('User not found') : null };
        }

        const userDocRef = doc(db, 'users', activeEmail);

        if (this.operation === 'select') {
          const userDocSnap = await getDoc(userDocRef);
          if (!userDocSnap.exists()) {
            // Check fallback for local storage data migration
            const legacyKey = `firebase_mock_users_${activeEmail}`;
            const legacyVal = localStorage.getItem(legacyKey);
            if (legacyVal) {
              const data = JSON.parse(legacyVal);
              await setDoc(userDocRef, data);
              return { data: (this.isSingle ? data : [data]) as any as T, error: null };
            }
            return { data: null, error: null };
          }
          const profileData = userDocSnap.data();
          return { data: (this.isSingle ? profileData : [profileData]) as any as T, error: null };
        }

        if (this.operation === 'update' || this.operation === 'upsert') {
          const existingSnap = await getDoc(userDocRef);
          const existingData = existingSnap.exists() ? existingSnap.data() : {};
          const updated = { ...existingData, ...this.opData };
          
          await setDoc(userDocRef, updated);
          
          // Legacy notifications for UnifiedPortfolio
          const legacyEvent = new CustomEvent('supabase_users_updated', { detail: updated });
          window.dispatchEvent(legacyEvent);

          return { data: updated as any as T, error: null };
        }

        if (this.operation === 'insert') {
          const insertData = Array.isArray(this.opData) ? this.opData[0] : this.opData;
          const userDocSnap = await getDoc(userDocRef);
          const existingData = userDocSnap.exists() ? userDocSnap.data() : {};
          const merged = { ...existingData, ...insertData };
          
          await setDoc(userDocRef, merged);
          return { data: merged as any as T, error: null };
        }
      }

      if (this.table === 'mentorship_tickets') {
        const ticketsCol = collection(db, 'mentorship_tickets');

        if (this.operation === 'select') {
          const snapshot = await getDocs(ticketsCol);
          let ticketsList: any[] = [];
          snapshot.forEach(docSnap => {
            ticketsList.push(docSnap.data());
          });
          
          // Apply filters
          this.filters.forEach(f => {
            ticketsList = ticketsList.filter(t => t[f.col] === f.val);
          });
          
          if (this.isSingle) {
            return { data: (ticketsList[0] || null) as any as T, error: null };
          }
          return { data: ticketsList as any as T, error: null };
        }

        if (this.operation === 'insert' || this.operation === 'upsert') {
          const insertItems = Array.isArray(this.opData) ? this.opData : [this.opData];
          
          for (const item of insertItems) {
            const itemId = item.id || `ticket-${Date.now()}`;
            const itemData = { ...item, id: itemId };
            const ticketDocRef = doc(db, 'mentorship_tickets', itemId);
            await setDoc(ticketDocRef, itemData);
          }

          return { data: this.opData as any as T, error: null };
        }

        if (this.operation === 'update') {
          const ticketIdFilter = this.filters.find(f => f.col === 'id')?.val;
          if (ticketIdFilter) {
            const ticketDocRef = doc(db, 'mentorship_tickets', ticketIdFilter);
            const ticketSnap = await getDoc(ticketDocRef);
            if (ticketSnap.exists()) {
              const merged = { ...ticketSnap.data(), ...this.opData };
              await setDoc(ticketDocRef, merged);
              return { data: merged as any as T, error: null };
            }
          }
        }
      }

      return { data: null, error: null };
    } catch (e: any) {
      console.error("Firebase Supabase-Adapter execution error:", e);
      return { data: null, error: e };
    }
  }

  // Implementation of standard Promise interface
  then<TResult1 = SupabaseResponse<T>, TResult2 = never>(
    onfulfilled?: ((value: SupabaseResponse<T>) => TResult1 | PromiseLike<TResult1>) | null,
    onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | null
  ): Promise<TResult1 | TResult2> {
    return this.execute().then(onfulfilled, onrejected);
  }

  catch<TResult = never>(
    onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | null
  ): Promise<SupabaseResponse<T> | TResult> {
    return this.execute().catch(onrejected);
  }

  finally(onfinally?: (() => void) | null): Promise<SupabaseResponse<T>> {
    return this.execute().finally(onfinally);
  }

  [Symbol.toStringTag] = 'Promise';
}

export const supabaseMockClient = {
  auth: {
    async signUp(credentials: { email: string; password?: string }) {
      try {
        const trimmed = credentials.email.trim().toLowerCase();
        if (!credentials.password) {
          throw new Error('SECURE GATEWAY RULE: Security cipher password required.');
        }
        
        const userCredential = await createUserWithEmailAndPassword(auth, trimmed, credentials.password);
        localStorage.setItem('activeUserSession', trimmed);
        
        const session = { user: { email: trimmed, id: userCredential.user.uid } };
        triggerAuthChange('SIGNED_IN', session);
        return { data: { user: session.user, session }, error: null };
      } catch (e: any) {
        return { data: { user: null, session: null }, error: e };
      }
    },

    async signInWithPassword(credentials: { email: string; password?: string }) {
      try {
        const trimmed = credentials.email.trim().toLowerCase();
        if (!credentials.password) {
          throw new Error('ACCESS SHIELDED: Secret security cipher password mismatch.');
        }
        
        const userCredential = await signInWithEmailAndPassword(auth, trimmed, credentials.password);
        localStorage.setItem('activeUserSession', trimmed);
        
        const session = { user: { email: trimmed, id: userCredential.user.uid } };
        triggerAuthChange('SIGNED_IN', session);
        return { data: { user: session.user, session }, error: null };
      } catch (e: any) {
        return { data: { user: null, session: null }, error: e };
      }
    },

    async signOut() {
      try {
        await signOut(auth);
      } catch (e) {}
      localStorage.removeItem('activeUserSession');
      triggerAuthChange('SIGNED_OUT', null);
      return { error: null };
    },

    async getUser() {
      const fbUser = auth.currentUser;
      if (fbUser && fbUser.email) {
        return { data: { user: { email: fbUser.email, id: fbUser.uid } }, error: null };
      }
      const activeEmail = localStorage.getItem('activeUserSession');
      if (activeEmail) {
        return { data: { user: { email: activeEmail, id: activeEmail } }, error: null };
      }
      return { data: { user: null }, error: null };
    },

    onAuthStateChange(callback: (event: string, session: any) => void) {
      const activeEmail = localStorage.getItem('activeUserSession');
      const currentSession = activeEmail ? { user: { email: activeEmail, id: activeEmail } } : null;
      
      callback('INITIAL_SESSION', currentSession);
      
      const fbUnsubscribe = onAuthStateChanged(auth, (user) => {
        if (user && user.email) {
          callback('SIGNED_IN', { user: { email: user.email, id: user.uid } });
        } else {
          callback('SIGNED_OUT', null);
        }
      });
      
      authListeners.add(callback);
      
      return {
        data: {
          subscription: {
            unsubscribe() {
              authListeners.delete(callback);
              fbUnsubscribe();
            }
          }
        }
      };
    }
  },

  from(table: string) {
    return new QueryChain(table);
  }
};

export function createClient(supabaseUrl: string, supabaseAnonKey: string) {
  // Returns our high-performance Firebase-based adapter client
  return supabaseMockClient;
}
