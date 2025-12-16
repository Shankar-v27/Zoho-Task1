// Proxy wrapper that exposes an async API to the worker-hosted DataManager
const worker = new Worker(new URL('./DataManager.worker.js', import.meta.url), { type: 'module' });
let reqId = 1;
const pending = new Map();

worker.onmessage = (ev) => {
  const { id, result, error } = ev.data || {};
  const p = pending.get(id);
  if (!p) return;
  pending.delete(id);
  if (error) p.reject(new Error(error));
  else p.resolve(result);
};

function callWorker(method, args) {
  return new Promise((resolve, reject) => {
    const id = reqId++;
    pending.set(id, { resolve, reject });
    worker.postMessage({ id, method, args });
  });
}

export default class DataManagerProxy {
  static instance = null;
  static getInstance() {
    if (!DataManagerProxy.instance) DataManagerProxy.instance = new DataManagerProxy();
    return DataManagerProxy.instance;
  }

  async search(args) { return callWorker('search', args); }
  async getAssets() { return callWorker('getAssets'); }
  async getDepartments() { return callWorker('getDepartments'); }
}
