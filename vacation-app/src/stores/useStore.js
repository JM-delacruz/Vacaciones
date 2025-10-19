import { create } from 'zustand';

const API_URL = 'https://vacation-backend-jmalxlpgi-jm-delacruzs-projects.vercel.app/api';

export const useStore = create((set, get) => ({
  currentUser: JSON.parse(localStorage.getItem('currentUser')) || null,
  users: [],
  properties: [],
  departments: [],
  positions: [],
  vacationRequests: [],
  sickLeaves: [],

  login: async (email, password) => {
    try {
      const response = await fetch(`${API_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, password })
      });

      if (!response.ok) {
        let errorMsg = 'Error al iniciar sesión';
        try {
          const error = await response.json();
          errorMsg = error.error || error.message || errorMsg;
        } catch (e) {
          errorMsg = `Error ${response.status}: ${response.statusText}`;
        }
        throw new Error(errorMsg);
      }

      const data = await response.json();
      localStorage.setItem('currentUser', JSON.stringify(data.user));
      localStorage.setItem('sessionExpiry', Date.now() + 24 * 60 * 60 * 1000);
      set({ currentUser: data.user });
      return data.user;
    } catch (error) {
      if (error.message === 'Failed to fetch') {
        throw new Error('No se puede conectar al servidor.');
      }
      throw error;
    }
  },

  changePassword: async (userId, currentPassword, newPassword) => {
    try {
      const response = await fetch(`${API_URL}/auth/change-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId, currentPassword, newPassword })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error al cambiar contraseña');
      }

      const data = await response.json();
      const currentUser = get().currentUser;
      if (currentUser && (currentUser._id === userId || currentUser.id === userId)) {
        const updatedUser = { ...currentUser, mustChangePassword: false };
        localStorage.setItem('currentUser', JSON.stringify(updatedUser));
        set({ currentUser: updatedUser });
      }
      return data;
    } catch (error) {
      throw error;
    }
  },

  resetPassword: async (targetUserId, newPassword) => {
    try {
      const currentUser = get().currentUser;
      const response = await fetch(`${API_URL}/auth/reset-password`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ 
          targetUserId, 
          adminId: currentUser.id || currentUser._id, 
          newPassword 
        })
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error || 'Error al restablecer contraseña');
      }

      const data = await response.json();
      return data;
    } catch (error) {
      throw error;
    }
  },

  logout: () => {
    localStorage.removeItem('currentUser');
    localStorage.removeItem('sessionExpiry');
    set({ currentUser: null });
  },

  checkSession: () => {
    const expiry = localStorage.getItem('sessionExpiry');
    if (!expiry || Date.now() > parseInt(expiry)) {
      get().logout();
      return false;
    }
    return true;
  },

  refreshUsers: async () => {
    try {
      const response = await fetch(`${API_URL}/users`);
      if (!response.ok) throw new Error('Error al cargar usuarios');
      const data = await response.json();
      set({ users: data });
    } catch (error) {
      console.error('Error refreshUsers:', error);
    }
  },

  addUser: async (userData) => {
    const response = await fetch(`${API_URL}/users`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(userData)
    });
    if (!response.ok) throw new Error('Error al crear usuario');
    return response.json();
  },

  updateUser: async (userId, updates) => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Error al actualizar usuario');
    
    const currentUser = get().currentUser;
    if (currentUser && (currentUser.id === userId || currentUser._id === userId)) {
      const updatedUser = { ...currentUser, ...updates };
      localStorage.setItem('currentUser', JSON.stringify(updatedUser));
      set({ currentUser: updatedUser });
    }
    
    return response.json();
  },

  deactivateUser: async (userId, terminationDate) => {
    const response = await fetch(`${API_URL}/users/${userId}/deactivate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ terminationDate })
    });
    if (!response.ok) throw new Error('Error al dar de baja usuario');
    return response.json();
  },

  reactivateUser: async (userId, hireDate) => {
    const response = await fetch(`${API_URL}/users/${userId}/reactivate`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ hireDate })
    });
    if (!response.ok) throw new Error('Error al reactivar usuario');
    return response.json();
  },

  deleteUser: async (userId) => {
    const response = await fetch(`${API_URL}/users/${userId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar usuario');
    return response.json();
  },

  refreshPositions: async () => {
    try {
      const response = await fetch(`${API_URL}/positions`);
      if (!response.ok) throw new Error('Error al cargar posiciones');
      const data = await response.json();
      set({ positions: data });
    } catch (error) {
      console.error('Error refreshPositions:', error);
    }
  },

  addPosition: async (positionData) => {
    const response = await fetch(`${API_URL}/positions`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(positionData)
    });
    if (!response.ok) throw new Error('Error al crear posición');
    return response.json();
  },

  updatePosition: async (positionId, updates) => {
    const response = await fetch(`${API_URL}/positions/${positionId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Error al actualizar posición');
    return response.json();
  },

  deletePosition: async (positionId) => {
    const response = await fetch(`${API_URL}/positions/${positionId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar posición');
    return response.json();
  },

  refreshProperties: async () => {
    try {
      const response = await fetch(`${API_URL}/properties`);
      if (!response.ok) throw new Error('Error al cargar propiedades');
      const data = await response.json();
      set({ properties: data });
    } catch (error) {
      console.error('Error refreshProperties:', error);
    }
  },

  addProperty: async (propertyData) => {
    const response = await fetch(`${API_URL}/properties`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(propertyData)
    });
    if (!response.ok) throw new Error('Error al crear propiedad');
    return response.json();
  },

  updateProperty: async (propertyId, updates) => {
    const response = await fetch(`${API_URL}/properties/${propertyId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Error al actualizar propiedad');
    return response.json();
  },

  deleteProperty: async (propertyId) => {
    const response = await fetch(`${API_URL}/properties/${propertyId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar propiedad');
    return response.json();
  },

  refreshDepartments: async () => {
    try {
      const response = await fetch(`${API_URL}/departments`);
      if (!response.ok) throw new Error('Error al cargar departamentos');
      const data = await response.json();
      set({ departments: data });
    } catch (error) {
      console.error('Error refreshDepartments:', error);
    }
  },

  addDepartment: async (deptData) => {
    const response = await fetch(`${API_URL}/departments`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(deptData)
    });
    if (!response.ok) throw new Error('Error al crear departamento');
    return response.json();
  },

  updateDepartment: async (deptId, updates) => {
    const response = await fetch(`${API_URL}/departments/${deptId}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updates)
    });
    if (!response.ok) throw new Error('Error al actualizar departamento');
    return response.json();
  },

  deleteDepartment: async (deptId) => {
    const response = await fetch(`${API_URL}/departments/${deptId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar departamento');
    return response.json();
  },

  refreshVacationRequests: async () => {
    try {
      const response = await fetch(`${API_URL}/vacation-requests`);
      if (!response.ok) throw new Error('Error al cargar solicitudes');
      const data = await response.json();
      set({ vacationRequests: data });
    } catch (error) {
      console.error('Error refreshVacationRequests:', error);
    }
  },

  addVacationRequest: async (requestData) => {
    const response = await fetch(`${API_URL}/vacation-requests`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(requestData)
    });
    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error || 'Error al crear solicitud');
    }
    return response.json();
  },

  approveVacation: async (requestId, approverId) => {
    const response = await fetch(`${API_URL}/vacation-requests/${requestId}/approve`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approverId })
    });
    if (!response.ok) throw new Error('Error al aprobar solicitud');
    return response.json();
  },

  rejectVacation: async (requestId, approverId, reason) => {
    const response = await fetch(`${API_URL}/vacation-requests/${requestId}/reject`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ approverId, rejectionReason: reason })
    });
    if (!response.ok) throw new Error('Error al rechazar solicitud');
    return response.json();
  },

  deleteVacationRequest: async (requestId) => {
    const response = await fetch(`${API_URL}/vacation-requests/${requestId}`, {
      method: 'DELETE'
    });
    if (!response.ok) throw new Error('Error al eliminar solicitud');
    return response.json();
  },

  refreshSickLeaves: async () => {
    try {
      const response = await fetch(`${API_URL}/sick-leaves`);
      if (!response.ok) throw new Error('Error al cargar bajas');
      const data = await response.json();
      set({ sickLeaves: data });
    } catch (error) {
      console.error('Error refreshSickLeaves:', error);
    }
  },

  addSickLeave: async (leaveData) => {
    const response = await fetch(`${API_URL}/sick-leaves`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(leaveData)
    });
    if (!response.ok) throw new Error('Error al registrar baja');
    return response.json();
  }
}));
