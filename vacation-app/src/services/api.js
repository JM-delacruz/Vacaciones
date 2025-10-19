import { supabase } from '../config/supabase';
import { hashPassword, verifyPassword } from '../utils/auth';

export const api = {
  // ==================== USUARIOS ====================
  
  async getUsers() {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data;
  },

  async getUserByEmail(email) {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('email', email)
      .single();
    
    if (error && error.code !== 'PGRST116') throw error; // PGRST116 = no rows
    return data;
  },

  async createUser(userData) {
    const hashedPassword = hashPassword(userData.password || '123456');
    
    const { data, error } = await supabase
      .from('users')
      .insert([{
        name: userData.name,
        email: userData.email,
        password: hashedPassword,
        role: userData.role,
        municipality: userData.municipality,
        vacation_days_total: userData.vacationDaysTotal || 48,
        vacation_days_used: userData.vacationDaysUsed || 0,
        department_id: userData.departmentId || null,
        must_change_password: true
      }])
      .select()
      .single();
    
    if (error) throw error;
    return this.transformUser(data);
  },

  async updateUser(userId, updates) {
    const dbUpdates = {};
    
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.email !== undefined) dbUpdates.email = updates.email;
    if (updates.role !== undefined) dbUpdates.role = updates.role;
    if (updates.municipality !== undefined) dbUpdates.municipality = updates.municipality;
    if (updates.vacationDaysTotal !== undefined) dbUpdates.vacation_days_total = updates.vacationDaysTotal;
    if (updates.vacationDaysUsed !== undefined) dbUpdates.vacation_days_used = updates.vacationDaysUsed;
    if (updates.departmentId !== undefined) dbUpdates.department_id = updates.departmentId;
    if (updates.mustChangePassword !== undefined) dbUpdates.must_change_password = updates.mustChangePassword;
    
    if (updates.password) {
      dbUpdates.password = hashPassword(updates.password);
    }
    
    const { data, error } = await supabase
      .from('users')
      .update(dbUpdates)
      .eq('id', userId)
      .select()
      .single();
    
    if (error) throw error;
    return this.transformUser(data);
  },

  async deleteUser(userId) {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', userId);
    
    if (error) throw error;
  },

  async login(email, password) {
    const user = await this.getUserByEmail(email);
    if (!user) return null;
    
    const isValid = verifyPassword(password, user.password);
    if (!isValid) return null;
    
    return this.transformUser(user);
  },

  // Transformar formato de BD a formato de la app
  transformUser(dbUser) {
    if (!dbUser) return null;
    return {
      id: dbUser.id,
      name: dbUser.name,
      email: dbUser.email,
      password: dbUser.password,
      role: dbUser.role,
      municipality: dbUser.municipality,
      vacationDaysTotal: dbUser.vacation_days_total,
      vacationDaysUsed: dbUser.vacation_days_used,
      departmentId: dbUser.department_id,
      mustChangePassword: dbUser.must_change_password,
      createdAt: dbUser.created_at
    };
  },

  // ==================== DEPARTAMENTOS ====================

  async getDepartments() {
    const { data, error } = await supabase
      .from('departments')
      .select('*')
      .order('name');
    
    if (error) throw error;
    return data.map(d => this.transformDepartment(d));
  },

  async createDepartment(deptData) {
    const { data, error } = await supabase
      .from('departments')
      .insert([{
        name: deptData.name,
        manager_id: deptData.managerId || null
      }])
      .select()
      .single();
    
    if (error) throw error;
    return this.transformDepartment(data);
  },

  async updateDepartment(deptId, updates) {
    const dbUpdates = {};
    if (updates.name !== undefined) dbUpdates.name = updates.name;
    if (updates.managerId !== undefined) dbUpdates.manager_id = updates.managerId;
    
    const { data, error } = await supabase
      .from('departments')
      .update(dbUpdates)
      .eq('id', deptId)
      .select()
      .single();
    
    if (error) throw error;
    return this.transformDepartment(data);
  },

  async deleteDepartment(deptId) {
    // Primero actualizar usuarios que pertenezcan a este departamento
    await supabase
      .from('users')
      .update({ department_id: null })
      .eq('department_id', deptId);
    
    const { error } = await supabase
      .from('departments')
      .delete()
      .eq('id', deptId);
    
    if (error) throw error;
  },

  transformDepartment(dbDept) {
    if (!dbDept) return null;
    return {
      id: dbDept.id,
      name: dbDept.name,
      managerId: dbDept.manager_id,
      createdAt: dbDept.created_at
    };
  },

  // ==================== SOLICITUDES DE VACACIONES ====================

  async getVacationRequests() {
    const { data, error } = await supabase
      .from('vacation_requests')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data.map(r => this.transformVacationRequest(r));
  },

  async createVacationRequest(requestData) {
    const { data, error } = await supabase
      .from('vacation_requests')
      .insert([{
        user_id: requestData.userId,
        start_date: requestData.startDate,
        end_date: requestData.endDate,
        total_days: requestData.totalDays,
        reason: requestData.reason || null,
        status: 'pending',
        holidays_during_vacation: requestData.holidaysDuringVacation || []
      }])
      .select()
      .single();
    
    if (error) throw error;
    return this.transformVacationRequest(data);
  },

  async updateVacationRequest(requestId, updates) {
    const dbUpdates = {};
    
    if (updates.status !== undefined) dbUpdates.status = updates.status;
    if (updates.approvedBy !== undefined) dbUpdates.approved_by = updates.approvedBy;
    if (updates.approvedAt !== undefined) dbUpdates.approved_at = updates.approvedAt;
    if (updates.rejectedBy !== undefined) dbUpdates.rejected_by = updates.rejectedBy;
    if (updates.rejectedAt !== undefined) dbUpdates.rejected_at = updates.rejectedAt;
    if (updates.rejectionReason !== undefined) dbUpdates.rejection_reason = updates.rejectionReason;
    
    const { data, error } = await supabase
      .from('vacation_requests')
      .update(dbUpdates)
      .eq('id', requestId)
      .select()
      .single();
    
    if (error) throw error;
    return this.transformVacationRequest(data);
  },

  async deleteVacationRequest(requestId) {
    const { error } = await supabase
      .from('vacation_requests')
      .delete()
      .eq('id', requestId);
    
    if (error) throw error;
  },

  transformVacationRequest(dbRequest) {
    if (!dbRequest) return null;
    return {
      id: dbRequest.id,
      userId: dbRequest.user_id,
      startDate: dbRequest.start_date,
      endDate: dbRequest.end_date,
      totalDays: dbRequest.total_days,
      reason: dbRequest.reason,
      status: dbRequest.status,
      approvedBy: dbRequest.approved_by,
      approvedAt: dbRequest.approved_at,
      rejectedBy: dbRequest.rejected_by,
      rejectedAt: dbRequest.rejected_at,
      rejectionReason: dbRequest.rejection_reason,
      holidaysDuringVacation: dbRequest.holidays_during_vacation || [],
      createdAt: dbRequest.created_at
    };
  },

  // ==================== BAJAS MÉDICAS ====================

  async getSickLeaves() {
    const { data, error } = await supabase
      .from('sick_leaves')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (error) throw error;
    return data.map(l => this.transformSickLeave(l));
  },

  async createSickLeave(leaveData) {
    const { data, error } = await supabase
      .from('sick_leaves')
      .insert([{
        user_id: leaveData.userId,
        type: leaveData.type,
        start_date: leaveData.startDate,
        end_date: leaveData.endDate,
        total_days_deducted: leaveData.totalDaysDeducted,
        holidays_during_leave: leaveData.holidaysDuringLeave || [],
        status: 'active',
        document_url: leaveData.documentUrl || null
      }])
      .select()
      .single();
    
    if (error) throw error;
    return this.transformSickLeave(data);
  },

  async updateSickLeave(leaveId, updates) {
    const dbUpdates = {};
    
    if (updates.status !== undefined) dbUpdates.status = updates.status;
    if (updates.closedAt !== undefined) dbUpdates.closed_at = updates.closedAt;
    if (updates.startDate !== undefined) dbUpdates.start_date = updates.startDate;
    if (updates.endDate !== undefined) dbUpdates.end_date = updates.endDate;
    if (updates.totalDaysDeducted !== undefined) dbUpdates.total_days_deducted = updates.totalDaysDeducted;
    if (updates.holidaysDuringLeave !== undefined) dbUpdates.holidays_during_leave = updates.holidaysDuringLeave;
    
    const { data, error } = await supabase
      .from('sick_leaves')
      .update(dbUpdates)
      .eq('id', leaveId)
      .select()
      .single();
    
    if (error) throw error;
    return this.transformSickLeave(data);
  },

  transformSickLeave(dbLeave) {
    if (!dbLeave) return null;
    return {
      id: dbLeave.id,
      userId: dbLeave.user_id,
      type: dbLeave.type,
      startDate: dbLeave.start_date,
      endDate: dbLeave.end_date,
      totalDaysDeducted: dbLeave.total_days_deducted,
      holidaysDuringLeave: dbLeave.holidays_during_leave || [],
      status: dbLeave.status,
      closedAt: dbLeave.closed_at,
      documentUrl: dbLeave.document_url,
      createdAt: dbLeave.created_at
    };
  },

  // ==================== NOTIFICACIONES ====================

  async getNotifications(userId = null) {
    let query = supabase
      .from('notifications')
      .select('*')
      .order('created_at', { ascending: false });
    
    if (userId) {
      query = query.eq('user_id', userId);
    }
    
    const { data, error } = await query;
    
    if (error) throw error;
    return data.map(n => this.transformNotification(n));
  },

  async createNotification(notifData) {
    const { data, error } = await supabase
      .from('notifications')
      .insert([{
        user_id: notifData.userId,
        message: notifData.message,
        read: false
      }])
      .select()
      .single();
    
    if (error) throw error;
    return this.transformNotification(data);
  },

  async markNotificationAsRead(notificationId) {
    const { data, error } = await supabase
      .from('notifications')
      .update({ read: true })
      .eq('id', notificationId)
      .select()
      .single();
    
    if (error) throw error;
    return this.transformNotification(data);
  },

  transformNotification(dbNotif) {
    if (!dbNotif) return null;
    return {
      id: dbNotif.id,
      userId: dbNotif.user_id,
      message: dbNotif.message,
      read: dbNotif.read,
      createdAt: dbNotif.created_at
    };
  }
};
