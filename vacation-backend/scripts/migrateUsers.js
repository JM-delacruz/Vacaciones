const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://vacationapp:VacApp2025!@cluster0.te0lxqr.mongodb.net/vacation-management?retryWrites=true&w=majority&appName=Cluster0';

async function migrateUsers() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    
    const db = client.db('vacation-management');
    
    // Obtener propiedades
    const properties = await db.collection('properties').find({}).toArray();
    console.log(`\n📍 Propiedades disponibles: ${properties.length}`);
    properties.forEach(p => {
      console.log(`   - ${p.name} (${p._id})`);
    });
    
    const defaultProperty = properties[0];
    
    if (!defaultProperty) {
      console.log('❌ No hay propiedades. Ejecuta primero initProperties.js');
      return;
    }
    
    console.log(`\n🔄 Usando propiedad por defecto: ${defaultProperty.name}`);
    
    // Obtener todos los usuarios
    const users = await db.collection('users').find({}).toArray();
    console.log(`\n👥 Usuarios encontrados: ${users.length}`);
    
    let migratedCount = 0;
    
    for (const user of users) {
      const updates = {};
      const unsets = {};
      
      // Si no tiene propertyId, asignar el default
      if (!user.propertyId) {
        updates.propertyId = defaultProperty._id.toString();
        console.log(`   📌 ${user.email}: Asignando propiedad ${defaultProperty.name}`);
      }
      
      // Si no tiene isActive, marcarlo como activo
      if (user.isActive === undefined) {
        updates.isActive = true;
        console.log(`   ✅ ${user.email}: Marcando como activo`);
      }
      
      // Si no tiene hireDate, usar fecha de creación o fecha actual
      if (!user.hireDate) {
        updates.hireDate = user.createdAt || new Date();
        console.log(`   📅 ${user.email}: Asignando fecha de alta`);
      }
      
      // Si tiene municipality, eliminarlo
      if (user.municipality) {
        unsets.municipality = "";
        console.log(`   🗑️  ${user.email}: Eliminando campo municipality`);
      }
      
      // Aplicar actualizaciones si hay alguna
      if (Object.keys(updates).length > 0 || Object.keys(unsets).length > 0) {
        const operation = {};
        if (Object.keys(updates).length > 0) {
          operation.$set = updates;
        }
        if (Object.keys(unsets).length > 0) {
          operation.$unset = unsets;
        }
        
        await db.collection('users').updateOne(
          { _id: user._id },
          operation
        );
        migratedCount++;
      }
    }
    
    console.log(`\n✅ Migración completada: ${migratedCount} usuarios actualizados`);
    
    // Mostrar resumen
    const updatedUsers = await db.collection('users').find({}).toArray();
    console.log('\n📊 Resumen de usuarios:');
    updatedUsers.forEach(u => {
      const prop = properties.find(p => p._id.toString() === u.propertyId);
      console.log(`   - ${u.email} | ${prop ? prop.name : 'Sin propiedad'} | ${u.isActive ? 'ACTIVO' : 'INACTIVO'}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

migrateUsers();
