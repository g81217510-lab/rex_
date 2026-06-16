const DB_NAME = 'rex-media-db'
const DB_VERSION = 1
const STORE_NAME = 'blobs'

function openDb(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const request = indexedDB.open(DB_NAME, DB_VERSION)

    request.onupgradeneeded = () => {
      const db = request.result
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME)
      }
    }

    request.onsuccess = () => resolve(request.result)
    request.onerror = () => reject(request.error)
  })
}

function withStore<T>(
  mode: IDBTransactionMode,
  handler: (store: IDBObjectStore) => IDBRequest<T>,
): Promise<T> {
  return openDb().then(
    (db) =>
      new Promise((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, mode)
        const store = tx.objectStore(STORE_NAME)
        const request = handler(store)

        request.onsuccess = () => resolve(request.result)
        request.onerror = () => reject(request.error)

        tx.oncomplete = () => db.close()
        tx.onerror = () => {
          reject(tx.error)
          db.close()
        }
      }),
  )
}

export function saveMediaBlob(id: string, blob: Blob) {
  return withStore('readwrite', (store) => store.put(blob, id)).then(() => undefined)
}

export function loadMediaBlob(id: string) {
  return withStore<Blob | undefined>('readonly', (store) => store.get(id))
}

export function deleteMediaBlob(id: string) {
  return withStore('readwrite', (store) => store.delete(id)).then(() => undefined)
}
