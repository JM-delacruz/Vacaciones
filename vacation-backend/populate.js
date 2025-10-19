const { MongoClient } = require('mongodb');
const bcrypt = require('bcryptjs');

const MONGODB_URI = 'mongodb+srv://jmdelacruz:Dejame.entrar00@cluster0.1vmuo.mongodb.net/vacation-management?retryWrites=true&w=majority';

async function populate() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    
    const db = client.db('vacation-management');
    
    // Limpiar colecciones
    await db.collection('users').deleteMany({});
    await db.collection('departments').deleteMany({});
    await db.collection('vacationRequests').deleteMany({});
    await db.collection('sickLeaves').deleteMany({});
    
    console.log('🗑️  Colecciones limpiadas');
    
    // Crear usuarios
    const users = [
      {
        name: 'Admin',
        email: 'admin@admin.com',
        password: await bcrypt.hash('123456', 10),
        role: 'superadmin',
        municipality: 'Yaiza',
        vacationDaysTotal: 48,
        vacationDaysUsed: 0,
        mustChangePassword: false,
        createdAt: new Date()
      },
      {
        name: 'Manager Test',
        email: 'manager@test.com',
        password: await bcrypt.hash('123456', 10),
        role: 'manager',
        municipality: 'Teguise',
        vacationDaysTotal: 48,
        vacationDaysUsed: 5,
        mustChangePassword: false,
        createdAt: new Date()
      },
      {
        name: 'Employee Test',
        email: 'employee@test.com',
        password: await bcrypt.hash('123456', 10),
        role: 'employee',
        municipality: 'Arrecife',
        vacationDaysTotal: 48,
        vacationDaysUsed: 10,
        mustChangePassword: false,
        createdAt: new Date()
      }
    ];
    
    const insertedUsers = await db.collection('users').insertMany(users);
    console.log('✅ Usuarios creados:', insertedUsers.insertedCount);
    
    // Crear departamentos
    const departments = [
      {
        name: 'Recepción',
        managerId: null,
        createdAt: new Date()
      },
      {
        name: 'Cocina',
        managerId: null,
        createdAt: new Date()
      },
      {
        name: 'Limpieza',
        managerId: null,
        createdAt: new Date()
      }
    ];
    
    const insertedDepts = await db.collection('departments').insertMany(departments);
    console.log('✅ Departamentos creados:', insertedDepts.insertedCount);
    
    console.log('\n🎉 Base de datos poblada exitosamente!');
    console.log('\n👤 Usuarios de prueba:');
    console.log('Admin: admin@admin.com / 123456');
    console.log('Manager: manager@test.com / 123456');
    console.log('Employee: employee@test.com / 123456');
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

populate();
