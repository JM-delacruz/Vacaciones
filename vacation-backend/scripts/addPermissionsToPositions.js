const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://vacationapp:VacApp2025!@cluster0.te0lxqr.mongodb.net/vacation-management?retryWrites=true&w=majority&appName=Cluster0';

// Definir permisos por nivel jerárquico
const permissionsByLevel = {
  1: { // Jefes de departamento
    canApproveVacations: true,
    canManageTeam: true,
    canViewReports: true,
    canRegisterSickLeave: true,
    canManageSchedule: true,
    scope: 'department' // Solo su departamento
  },
  2: { // Segundo al mando
    canApproveVacations: true,
    canManageTeam: true,
    canViewReports: true,
    canRegisterSickLeave: true,
    canManageSchedule: true,
    scope: 'department'
  },
  3: { // Mandos intermedios
    canApproveVacations: false,
    canManageTeam: false,
    canViewReports: false,
    canRegisterSickLeave: false,
    canManageSchedule: false,
    scope: 'self'
  },
  4: { // Empleados
    canApproveVacations: false,
    canManageTeam: false,
    canViewReports: false,
    canRegisterSickLeave: false,
    canManageSchedule: false,
    scope: 'self'
  },
  5: { // Empleados nivel bajo
    canApproveVacations: false,
    canManageTeam: false,
    canViewReports: false,
    canRegisterSickLeave: false,
    canManageSchedule: false,
    scope: 'self'
  },
  6: { // Nivel más bajo
    canApproveVacations: false,
    canManageTeam: false,
    canViewReports: false,
    canRegisterSickLeave: false,
    canManageSchedule: false,
    scope: 'self'
  }
};

async function addPermissions() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    
    const db = client.db('vacation-management');
    
    const positions = await db.collection('positions').find({}).toArray();
    console.log(`\n📋 Actualizando ${positions.length} posiciones con permisos...`);
    
    let updatedCount = 0;
    
    for (const position of positions) {
      const permissions = permissionsByLevel[position.level] || permissionsByLevel[6];
      
      await db.collection('positions').updateOne(
        { _id: position._id },
        { 
          $set: { 
            permissions,
            updatedAt: new Date()
          }
        }
      );
      
      console.log(`   ✅ ${position.department} - ${position.name}: Nivel ${position.level}`);
      updatedCount++;
    }
    
    console.log(`\n✅ ${updatedCount} posiciones actualizadas con permisos`);
    
    // Mostrar resumen
    const groupedPositions = await db.collection('positions').aggregate([
      {
        $group: {
          _id: '$permissions.scope',
          count: { $sum: 1 },
          positions: { $push: { name: '$name', department: '$department' } }
        }
      }
    ]).toArray();
    
    console.log('\n📊 Resumen por alcance de permisos:');
    groupedPositions.forEach(group => {
      console.log(`\n🔒 Alcance: ${group._id.toUpperCase()}`);
      console.log(`   Total: ${group.count} posiciones`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

addPermissions();
