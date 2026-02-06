
import { User, Employee, Equipment, Loan, EquipmentStatus, Category } from '../types';

const KEYS = {
  USERS: 'etp_users',
  EMPLOYEES: 'etp_employees',
  EQUIPMENT: 'etp_equipment',
  LOANS: 'etp_loans',
  CATEGORIES: 'etp_categories',
  AUTH: 'etp_auth'
};

const INITIAL_CATEGORIES: Category[] = [
  { id: 'CAT-001', name: 'Computación', code: 'CAT-001', description: 'Computadoras, laptops, tablets', customFields: [], requireApproval: false, maxLoanDays: 30, isCritical: true, maintenanceEveryMonths: 6, tagColor: 'blue', icon: 'Laptop', prefix: 'CMP', subCategories: ['Laptop', 'Desktop', 'Tablet', 'All-in-One', 'Notebook'] },
  { id: 'CAT-005', name: 'Satelital', code: 'CAT-005', description: 'Monitores satelitales, terminales, antenas', customFields: [], requireApproval: true, maxLoanDays: 10, isCritical: true, maintenanceEveryMonths: 6, tagColor: 'purple', icon: 'Satellite', prefix: 'SAT', subCategories: ['Terminal Satelital', 'Monitor Satelital', 'Antena Satelital', 'Teléfono Satelital', 'Módem Satelital'] },
  { id: 'CAT-006', name: 'Navegación', code: 'CAT-006', description: 'GPS, trackers, navegadores', customFields: [], requireApproval: false, maxLoanDays: 20, isCritical: false, maintenanceEveryMonths: 24, tagColor: 'orange', icon: 'Navigation', prefix: 'NAV', subCategories: ['GPS Portátil', 'GPS Vehicular', 'Tracker Satelital', 'Receptor GNSS'] },
];

const INITIAL_EQUIPMENT: Equipment[] = [
  {
    id: 'EQ-001', category: 'Computación', subCategory: 'Laptop', brand: 'Dell', model: 'Latitude 5420', serialNumber: '5XJ8K93', internalId: 'INV-2024-001', internalLabel: 'DNI-LAP-01', color: 'Gris Plata', featuresList: ['16GB RAM', '512GB SSD'],
    hasScreen: true, screenDetails: { brand: 'Dell', model: 'FHD 14', serial: 'SN-SCR-1', specs: '1920x1080' },
    hasKeyboard: true, keyboardDetails: { brand: 'Dell', model: 'Backlit', serial: 'N/A', language: 'Español' },
    hasBattery: true, batteryDetails: { brand: 'Dell', model: 'Lithium', serial: 'BAT-01', capacity: '63Wh' },
    hasPeripherals: true, peripherals: [{ id: '1', type: 'Cargador AC', brandModel: 'Dell 65W', specs: 'USB-C' }],
    purchaseDate: '2024-01-15', provider: 'Dell Panama', invoiceNumber: 'FAC-9901', initialValue: 1200, warrantyUntil: '2026-01-15', status: EquipmentStatus.AVAILABLE, condition: 'Excelente', location: 'Almacén', photos: []
  },
  {
    id: 'EQ-002', category: 'Computación', subCategory: 'Desktop', brand: 'HP', model: 'ProDesk 600 G6', serialNumber: 'MXL12345', internalId: 'INV-2024-002', color: 'Negro', featuresList: ['Intel i7', '1TB HDD'],
    hasScreen: false, hasKeyboard: false, hasBattery: false, hasPeripherals: true, 
    peripherals: [
      { id: '1', type: 'Cable Poder', brandModel: 'HP Universal', specs: '1.8m' },
      { id: '2', type: 'Mouse', brandModel: 'HP Optical', specs: 'USB' },
      { id: '3', type: 'Teclado', brandModel: 'HP Slim', specs: 'USB' }
    ],
    purchaseDate: '2023-11-20', provider: 'HP Store', invoiceNumber: 'FAC-8822', initialValue: 850, warrantyUntil: '2025-11-20', status: EquipmentStatus.AVAILABLE, condition: 'Bueno', location: 'Oficina 101', photos: []
  },
  {
    id: 'EQ-003', category: 'Navegación', subCategory: 'GPS Portátil', brand: 'Garmin', model: 'Montana 700i', serialNumber: 'GRM-88229', internalId: 'INV-2024-003', color: 'Negro/Verde', featuresList: ['InReach Technology', 'TopoActive Maps'],
    hasScreen: true, screenDetails: { brand: 'Garmin', model: '5 inch Touch', serial: 'G-SCR-99', specs: 'Dual Orientation' },
    hasKeyboard: false, hasBattery: true, batteryDetails: { brand: 'Garmin', model: 'Li-ion', serial: 'GBAT-01', capacity: '18h duration' },
    hasPeripherals: true, peripherals: [{ id: '1', type: 'Cable USB', brandModel: 'MicroUSB', specs: 'Carga/Datos' }],
    purchaseDate: '2024-02-10', provider: 'Outdoor World', invoiceNumber: 'FAC-0012', initialValue: 600, warrantyUntil: '2025-02-10', status: EquipmentStatus.AVAILABLE, condition: 'Excelente', location: 'Laboratorio', photos: []
  }
];

const INITIAL_EMPLOYEES: Employee[] = [
  { id: 'EMP-001', name: 'Javier', lastName: 'Solís', rank: 'Capitán', badgeNumber: '9088', unit: 'Inteligencia', department: 'DNI', position: 'Analista Senior', hireDate: '2015-06-01', institutionalEmail: 'j.solis@senan.gob.pa', phone: '6677-8899', loanLimit: 5, criticalAccess: true, accessLevel: 'Avanzado', createdAt: new Date().toISOString() },
  { id: 'EMP-002', name: 'Elena', lastName: 'Martínez', rank: 'Teniente', badgeNumber: '7765', unit: 'Comunicaciones', department: 'DNI', position: 'Operador BGAN', hireDate: '2018-02-15', institutionalEmail: 'e.martinez@senan.gob.pa', phone: '6554-3322', loanLimit: 3, criticalAccess: false, accessLevel: 'Intermedio', createdAt: new Date().toISOString() },
  { id: 'EMP-003', name: 'Carlos', lastName: 'Ruiz', rank: 'Sargento Primero', badgeNumber: '5541', unit: 'Operaciones', department: 'DNI', position: 'Táctico de Campo', hireDate: '2010-10-10', institutionalEmail: 'c.ruiz@senan.gob.pa', phone: '6611-0099', loanLimit: 3, criticalAccess: true, accessLevel: 'Avanzado', createdAt: new Date().toISOString() },
  { id: 'EMP-004', name: 'Ana', lastName: 'Vega', rank: 'Agente', badgeNumber: '3321', unit: 'Administración', department: 'DNI', position: 'Auxiliar Técnico', hireDate: '2022-01-05', institutionalEmail: 'a.vega@senan.gob.pa', phone: '6445-5566', loanLimit: 2, criticalAccess: false, accessLevel: 'Básico', createdAt: new Date().toISOString() }
];

export const storage = {
  init: () => {
    if (!localStorage.getItem(KEYS.USERS)) {
      const INITIAL_CONTROL_USERS = [
        { 
          id: crypto.randomUUID(), username: 'admin.pro.001', institutionalEmail: 'admin.pro@sistema.com', 
          role: 'Administrador', status: 'Activo', name: 'Admin', lastName: 'Maestro', password: 'Admin123',
          accessibleModules: ['Dashboard', 'Inventario', 'Préstamos', 'Devoluciones', 'Personal', 'Configuración'],
          unit: 'Centro de Control', rank: 'Oficial', badgeNumber: '000', sessionExpiration: '8h',
          requirePasswordChange: false, autoLock: true, permissions: ['all'], createdAt: new Date().toISOString()
        }
      ];
      localStorage.setItem(KEYS.USERS, JSON.stringify(INITIAL_CONTROL_USERS));
    }
    
    if (!localStorage.getItem(KEYS.CATEGORIES)) {
      localStorage.setItem(KEYS.CATEGORIES, JSON.stringify(INITIAL_CATEGORIES));
    }

    if (!localStorage.getItem(KEYS.EQUIPMENT)) {
      localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(INITIAL_EQUIPMENT));
    }

    if (!localStorage.getItem(KEYS.EMPLOYEES)) {
      localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(INITIAL_EMPLOYEES));
    }
  },

  getUsers: (): User[] => JSON.parse(localStorage.getItem(KEYS.USERS) || '[]'),
  saveUser: (user: User) => {
    const users = storage.getUsers();
    users.push(user);
    localStorage.setItem(KEYS.USERS, JSON.stringify(users));
  },
  updateUser: (user: User) => {
    const users = storage.getUsers();
    const idx = users.findIndex(u => u.id === user.id);
    if (idx !== -1) { users[idx] = user; localStorage.setItem(KEYS.USERS, JSON.stringify(users)); }
  },
  deleteUser: (id: string) => {
    const users = storage.getUsers();
    const filtered = users.filter(u => u.id !== id);
    localStorage.setItem(KEYS.USERS, JSON.stringify(filtered));
  },
  getCurrentUser: (): User | null => JSON.parse(localStorage.getItem(KEYS.AUTH) || 'null'),
  setCurrentUser: (user: User | null) => localStorage.setItem(KEYS.AUTH, JSON.stringify(user)),

  getEmployees: (): Employee[] => JSON.parse(localStorage.getItem(KEYS.EMPLOYEES) || '[]'),
  addEmployee: (employee: Employee) => {
    const data = storage.getEmployees();
    data.push(employee);
    localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(data));
  },
  updateEmployee: (emp: Employee) => {
    const data = storage.getEmployees();
    const idx = data.findIndex(e => e.id === emp.id);
    if(idx !== -1) { data[idx] = emp; localStorage.setItem(KEYS.EMPLOYEES, JSON.stringify(data)); }
  },

  getEquipment: (): Equipment[] => JSON.parse(localStorage.getItem(KEYS.EQUIPMENT) || '[]'),
  addEquipment: (item: Equipment) => {
    const data = storage.getEquipment();
    data.push(item);
    localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(data));
  },

  getCategories: (): Category[] => JSON.parse(localStorage.getItem(KEYS.CATEGORIES) || '[]'),

  getLoans: (): Loan[] => JSON.parse(localStorage.getItem(KEYS.LOANS) || '[]'),
  addLoan: (loan: Loan) => {
    const data = storage.getLoans();
    data.push(loan);
    localStorage.setItem(KEYS.LOANS, JSON.stringify(data));
    
    // Marcar equipos como prestados
    const equipment = storage.getEquipment();
    loan.items.forEach(item => {
      const eqIdx = equipment.findIndex(e => e.id === item.equipmentId);
      if (eqIdx !== -1) equipment[eqIdx].status = EquipmentStatus.LOANED;
    });
    localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(equipment));
  },

  finalizeReturn: (loanId: string, returnData: Partial<Loan>) => {
    const loans = storage.getLoans();
    const loanIdx = loans.findIndex(l => l.id === loanId);
    if (loanIdx !== -1) {
      const equipment = storage.getEquipment();
      const updatedLoan = { ...loans[loanIdx], ...returnData, status: 'returned' as const };
      
      // Actualizar estados de equipos
      updatedLoan.items.forEach(item => {
        const eqIdx = equipment.findIndex(e => e.id === item.equipmentId);
        if (eqIdx !== -1) {
          if (item.returnCondition === 'Dañado' || item.requiresMaintenance !== 'No') {
            equipment[eqIdx].status = EquipmentStatus.MAINTENANCE;
          } else {
            equipment[eqIdx].status = EquipmentStatus.AVAILABLE;
          }
        }
      });
      
      loans[loanIdx] = updatedLoan;
      localStorage.setItem(KEYS.LOANS, JSON.stringify(loans));
      localStorage.setItem(KEYS.EQUIPMENT, JSON.stringify(equipment));
    }
  },

  isUsernameAvailable: (username: string, excludeId?: string) => {
    const users = storage.getUsers();
    return !users.some(u => u.username.toLowerCase() === username.toLowerCase() && u.id !== excludeId);
  }
};
