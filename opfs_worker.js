let accessHandle = null;

self.onmessage = async (e) => {
    const { type, payload } = e.data;

    try {
        if (type === 'INIT') {
            const { fileName } = payload;
            const opfsRoot = await navigator.storage.getDirectory();
            const fileHandle = await opfsRoot.getFileHandle(fileName, { create: true });
            
            // Create a synchronous access handle. This requires a Dedicated Web Worker.
            accessHandle = await fileHandle.createSyncAccessHandle();
            self.postMessage({ type: 'INIT_DONE' });
        } 
        else if (type === 'WRITE') {
            if (!accessHandle) return;
            const { buffer } = payload;
            // Synchronously write to disk
            accessHandle.write(new Uint8Array(buffer));
        } 
        else if (type === 'CLOSE') {
            if (accessHandle) {
                accessHandle.flush();
                accessHandle.close();
                accessHandle = null;
            }
            self.postMessage({ type: 'CLOSE_DONE' });
        }
    } catch (err) {
        self.postMessage({ type: 'ERROR', error: err.message || err.toString() });
    }
};
