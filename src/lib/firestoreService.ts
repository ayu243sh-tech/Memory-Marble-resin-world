import { 
  collection, 
  doc, 
  setDoc, 
  getDocs, 
  query, 
  where, 
  updateDoc,
  onSnapshot 
} from 'firebase/firestore';
import { db, auth } from './firebase';
import { Order, OrderStatus, CustomCommission, Product, CommissionStatus } from '../types';
import { INITIAL_PRODUCTS as initialProducts } from '../data/mockData';

// Collection references
const ORDERS_COLLECTION = 'orders';
const COMMISSIONS_COLLECTION = 'commissions';
const PRODUCTS_COLLECTION = 'products';

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

/**
 * Save new order to Firestore
 */
export async function saveOrderToFirestore(order: Order, userId?: string): Promise<void> {
  try {
    const orderDocRef = doc(db, ORDERS_COLLECTION, order.id);
    const nowIso = new Date().toISOString();
    const sanitizedOrder = JSON.parse(
      JSON.stringify({
        ...order,
        userId: userId || 'guest',
        createdAt: order.createdAt || order.date || nowIso,
        updatedAt: nowIso,
      })
    );
    await setDoc(orderDocRef, sanitizedOrder);
  } catch (error) {
    console.error('Error saving order to Firestore:', error);
  }
}

/**
 * Subscribe to real-time order updates for an authenticated user
 */
export function subscribeToUserOrders(
  userId: string,
  onOrdersUpdate: (orders: Order[]) => void,
  onError?: (error: unknown) => void
): () => void {
  const q = query(
    collection(db, ORDERS_COLLECTION),
    where('userId', '==', userId)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const liveOrders = snapshot.docs.map((d) => d.data() as Order);
      onOrdersUpdate(liveOrders);
    },
    (error) => {
      if (onError) {
        onError(error);
      } else {
        try {
          handleFirestoreError(error, OperationType.LIST, ORDERS_COLLECTION);
        } catch (err) {
          console.warn('Order subscription fallback:', err);
        }
      }
    }
  );
}

/**
 * Update shop order status in Firestore
 */
export async function updateOrderStatusInFirestore(
  orderId: string,
  newStatus: OrderStatus
): Promise<void> {
  try {
    const orderDocRef = doc(db, ORDERS_COLLECTION, orderId);
    await updateDoc(orderDocRef, {
      status: newStatus,
      updatedAt: new Date().toISOString(),
    });
  } catch (error) {
    console.warn('Error updating order status in Firestore:', error);
  }
}

/**
 * Fetch orders for a user
 */
export async function fetchUserOrders(userId?: string): Promise<Order[]> {
  try {
    if (!userId) return [];
    const q = query(
      collection(db, ORDERS_COLLECTION),
      where('userId', '==', userId)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data() as Order);
  } catch (error) {
    console.warn('Error fetching orders from Firestore:', error);
    return [];
  }
}

/**
 * Save custom commission to Firestore
 */
export async function saveCommissionToFirestore(commission: CustomCommission, userId?: string): Promise<void> {
  try {
    const commDocRef = doc(db, COMMISSIONS_COLLECTION, commission.id);
    await setDoc(commDocRef, {
      ...commission,
      userId: userId || 'guest',
      createdAt: commission.createdAt || new Date().toISOString()
    });
  } catch (error) {
    console.error('Error saving commission to Firestore:', error);
  }
}

/**
 * Subscribe to real-time commission updates for an authenticated user
 */
export function subscribeToUserCommissions(
  userId: string,
  onCommissionsUpdate: (commissions: CustomCommission[]) => void
): () => void {
  const q = query(
    collection(db, COMMISSIONS_COLLECTION),
    where('userId', '==', userId)
  );
  return onSnapshot(
    q,
    (snapshot) => {
      const liveCommissions = snapshot.docs.map((d) => d.data() as CustomCommission);
      onCommissionsUpdate(liveCommissions);
    },
    (error) => {
      try {
        handleFirestoreError(error, OperationType.LIST, COMMISSIONS_COLLECTION);
      } catch (err) {
        console.warn('Commission subscription fallback:', err);
      }
    }
  );
}

/**
 * Fetch custom commissions for user
 */
export async function fetchUserCommissions(userId?: string): Promise<CustomCommission[]> {
  try {
    if (!userId) return [];
    const q = query(
      collection(db, COMMISSIONS_COLLECTION),
      where('userId', '==', userId)
    );
    const snap = await getDocs(q);
    return snap.docs.map(d => d.data() as CustomCommission);
  } catch (error) {
    console.warn('Error fetching commissions from Firestore:', error);
    return [];
  }
}

/**
 * Update commission status in Firestore
 */
export async function updateCommissionStatusInFirestore(
  commissionId: string, 
  newStatus: CommissionStatus
): Promise<void> {
  try {
    const commDocRef = doc(db, COMMISSIONS_COLLECTION, commissionId);
    await updateDoc(commDocRef, {
      status: newStatus,
      updatedAt: new Date().toISOString()
    });
  } catch (error) {
    console.error('Error updating commission status in Firestore:', error);
  }
}

/**
 * Initialize or sync new catalog products into Firestore
 */
export async function seedProductsIfEmpty(): Promise<Product[]> {
  try {
    const snap = await getDocs(collection(db, PRODUCTS_COLLECTION));
    if (!snap.empty) {
      const existing = snap.docs.map((d) => d.data() as Product);
      const initialById = new Map(initialProducts.map((p) => [p.id, p]));
      const syncedExisting = existing.map((p) => {
        const canonical = initialById.get(p.id);
        return canonical ? { ...p, title: canonical.title, images: canonical.images } : p;
      });
      const existingIds = new Set(existing.map((p) => p.id));
      const missingInitial = initialProducts.filter((p) => !existingIds.has(p.id));

      if (auth.currentUser) {
        for (const p of existing) {
          const canonical = initialById.get(p.id);
          if (
            canonical &&
            (p.title !== canonical.title ||
              JSON.stringify(p.images) !== JSON.stringify(canonical.images))
          ) {
            await updateDoc(doc(db, PRODUCTS_COLLECTION, p.id), {
              title: canonical.title,
              images: canonical.images,
            });
          }
        }
        for (const p of missingInitial) {
          await setDoc(doc(db, PRODUCTS_COLLECTION, p.id), p);
        }
      }

      return [...syncedExisting, ...missingInitial];
    }
    // Seed initial products when authenticated
    if (auth.currentUser) {
      for (const p of initialProducts) {
        await setDoc(doc(db, PRODUCTS_COLLECTION, p.id), p);
      }
    }
    return initialProducts;
  } catch (error) {
    console.warn('Products collection fallback to initial products:', error);
    return initialProducts;
  }
}

/**
 * Update product stock in Firestore
 */
export async function updateProductStockInFirestore(productId: string, stock: number): Promise<void> {
  try {
    const ref = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(ref, { stock });
  } catch (error) {
    console.warn('Error updating product stock in Firestore:', error);
  }
}

/**
 * Update product price in Firestore
 */
export async function updateProductPriceInFirestore(productId: string, price: number): Promise<void> {
  try {
    const ref = doc(db, PRODUCTS_COLLECTION, productId);
    await updateDoc(ref, { price });
  } catch (error) {
    console.warn('Error updating product price in Firestore:', error);
  }
}

/**
 * Add new product to Firestore
 */
export async function addProductToFirestore(product: Product): Promise<void> {
  try {
    const ref = doc(db, PRODUCTS_COLLECTION, product.id);
    await setDoc(ref, product);
  } catch (error) {
    console.error('Error adding product to Firestore:', error);
  }
}
