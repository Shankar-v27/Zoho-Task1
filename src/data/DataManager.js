class DataManager {
  static #instance = null;
  #assets = [];
  #departments = [];
  #searchIndex = new Map();

  constructor() {
    if (DataManager.#instance) {
      throw new Error("Use getInstance()");
    }
    this.#init();
    this.#buildIndex();
  }

  static getInstance() {
    if (!DataManager.#instance) {
      DataManager.#instance = new DataManager();
    }
    return DataManager.#instance;
  }

  #init() {
    const depts = ["IT", "HR", "Finance", "Operations", "Marketing"];

    // Map each department to the asset groups it typically owns
    const deptGroups = {
      IT: ["Laptop", "Desktop", "Monitor", "Server"],
      HR: ["Laptop", "Desktop", "Printer"],
      Finance: ["Desktop", "Printer", "Monitor"],
      Operations: ["Server", "Printer", "Monitor"],
      Marketing: ["Laptop", "Monitor", "Desktop"]
    };

    this.#departments = depts.map((d, i) => ({ id: i, name: d }));

    this.#assets = Array.from({ length: 5000 }, (_, i) => {
      const dept = depts[i % depts.length];
      const groupsForDept = deptGroups[dept] || ["Laptop", "Desktop", "Monitor"];
      const group = groupsForDept[i % groupsForDept.length];

      // Generate a varied purchase date deterministic from index so demo data spreads over several years
      const base = new Date(2020, 0, 1); // Jan 1, 2020
      const daysOffset = (i * 13) % 1500; // spread across ~4 years
      const purchaseDate = new Date(base.getTime() + daysOffset * 24 * 60 * 60 * 1000)
        .toISOString()
        .slice(0, 10);

      // Generate a realistic-ish name based on asset group (randomized)
      const groupModels = {
        Laptop: ["X1 Carbon", "Latitude", "MacBook Pro", "EliteBook", "ThinkBook"],
        Desktop: ["OptiPlex", "iMac", "Precision", "ThinkCentre", "ProDesk"],
        Monitor: ["UltraSharp", "ProDisplay", "ViewSonic", "ThinkVision", "Odyssey"],
        Server: ["PowerEdge R", "ProLiant DL", "ThinkSystem SR", "SunFire", "Cisco UCS"],
        Printer: ["LaserJet", "OfficeJet", "EcoTank", "WorkForce", "ImageClass"]
      };

      const models = groupModels[group] || ["ModelA", "ModelB", "ModelC"];
      const randItem = arr => arr[Math.floor(Math.random() * arr.length)];
      const model = randItem(models);
      const suffix = String(Math.floor(Math.random() * 900) + 100); // random 3-digit suffix
      const name = `${group} ${model} ${suffix}`;

      return {
        id: i + 1,
        name,
        department: dept,
        assetGroup: group,
        serialNumber: `${group}-${dept}-${String(i + 1).padStart(4, "0")}`,
        purchaseDate,
        status: ["Active", "Inactive", "Maintenance"][i % 3]
      };
    });
  }

  #buildIndex() {
    this.#searchIndex.clear();
    this.#assets.forEach(a => {
      const key = `${a.department}-${a.assetGroup}`;
      if (!this.#searchIndex.has(key)) {
        this.#searchIndex.set(key, []);
      }
      this.#searchIndex.get(key).push(a);
    });
  }

  search({ department, assetGroup, searchText, startDate, endDate }) {
    let data = this.#assets;

    // Support lookup by both filters (fast via index), or by a single filter
    if (department && assetGroup) {
      data = this.#searchIndex.get(`${department}-${assetGroup}`) || [];
    } else if (department) {
      data = this.#assets.filter(a => a.department === department);
    } else if (assetGroup) {
      data = this.#assets.filter(a => a.assetGroup === assetGroup);
    }

    // Date range filter (optional) - expects YYYY-MM-DD strings
    if (startDate || endDate) {
      const s = startDate ? new Date(startDate) : null;
      const e = endDate ? new Date(endDate) : null;
      data = data.filter(a => {
        const d = new Date(a.purchaseDate);
        if (s && d < s) return false;
        if (e && d > e) return false;
        return true;
      });
    }

    if (searchText?.length > 2) {
      const t = searchText.toLowerCase();
      data = data.filter(
        a =>
          a.serialNumber.toLowerCase().includes(t) ||
          a.name.toLowerCase().includes(t)
      );
    }
    return data;
  }

  getAssets() {
    return [...this.#assets];
  }

  getDepartments() {
    return [...this.#departments];
  }
}

export default DataManager;
