export function Storage() {
	const indexedDBRef: IDBFactory | undefined = window.indexedDB;

	if (indexedDBRef === undefined) {
		console.warn('Storage: IndexedDB not available.');
		return {
			init: (_callback: () => void) => { },
			get: (_callback: (data: unknown) => void) => { },
			set: (_data: unknown) => { },
			clear: () => { }
		};
	}

	const name = 'arch3D';
	const version = 1;
	let database: IDBDatabase | undefined;

	return {
		init(callback: () => void) {
			const request = indexedDBRef.open(name, version);

			request.onupgradeneeded = (event: IDBVersionChangeEvent) => {
				const db = (event.target as IDBOpenDBRequest).result;
				if (!db.objectStoreNames.contains('states')) {
					db.createObjectStore('states');
				}
			};

			request.onsuccess = (event: Event) => {
				database = (event.target as IDBOpenDBRequest).result;
				callback();
			};

			request.onerror = (event: Event) => {
				console.error('IndexedDB Error:', event);
			};
		},

		get<T = unknown>(callback: (data: T | undefined) => void) {
			if (!database) {
				console.warn('Storage.get: Database not initialized.');
				callback(undefined);
				return;
			}

			const transaction = database.transaction(['states'], 'readonly');
			const objectStore = transaction.objectStore('states');
			const request = objectStore.get(0);

			request.onsuccess = (event: Event) => {
				const result = (event.target as IDBRequest<T>).result;
				callback(result);
			};

			request.onerror = (event: Event) => {
				console.error('IndexedDB get error:', event);
				callback(undefined);
			};
		},

		set(data: unknown) {
			if (!database) {
				console.warn('Storage.set: Database not initialized.');
				return;
			}

			const start = performance.now();
			const transaction = database.transaction(['states'], 'readwrite');
			const objectStore = transaction.objectStore('states');
			const request = objectStore.put(data, 0);

			request.onsuccess = () => {
				const timestamp = new Date().toTimeString().split(' ')[0];
				console.log(
					`[${timestamp}] Saved state to IndexedDB. ${(performance.now() - start).toFixed(2)}ms`
				);
			};

			request.onerror = (event: Event) => {
				console.error('IndexedDB set error:', event);
			};
		},

		clear() {
			if (!database) return;

			const transaction = database.transaction(['states'], 'readwrite');
			const objectStore = transaction.objectStore('states');
			const request = objectStore.clear();

			request.onsuccess = () => {
				const timestamp = new Date().toTimeString().split(' ')[0];
				console.log(`[${timestamp}] Cleared IndexedDB.`);
			};

			request.onerror = (event: Event) => {
				console.error('IndexedDB clear error:', event);
			};
		}
	};
}
