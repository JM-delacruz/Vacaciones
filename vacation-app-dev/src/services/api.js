import { db } from './db';

export async function updateUser(id, updates) {
  const dbUpdates = {};

  if (updates.name !== undefined) dbUpdates.name = updates.name;
  if (updates.email !== undefined) dbUpdates.email = updates.email;
  if (updates.role !== undefined) dbUpdates.role = updates.role;
  if (updates.municipality !== undefined) dbUpdates.municipality = updates.municipality;
  if (updates.vacationDaysTotal !== undefined) dbUpdates.vacation_days_total = updates.vacationDaysTotal;

  // 🔧 Redondeamos antes de guardar para evitar 7.14000001
  if (updates.vacationDaysUsed !== undefined)
    dbUpdates.vacation_days_used = Math.round(updates.vacationDaysUsed);

  await db.users.update(id, dbUpdates);
  return await db.users.get(id);
}
