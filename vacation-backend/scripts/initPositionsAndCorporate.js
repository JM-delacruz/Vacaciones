const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://vacationapp:VacApp2025!@cluster0.te0lxqr.mongodb.net/vacation-management?retryWrites=true&w=majority&appName=Cluster0';

// Posiciones jerárquicas por departamento
const positions = {
  'Dirección': [
    { name: 'Director/a General', level: 1 },
    { name: 'Subdirector/a', level: 2 },
    { name: 'Asistente de Dirección', level: 3 }
  ],
  'Cocina': [
    { name: 'Jefe/a de Cocina', level: 1 },
    { name: '2º Jefe/a de Cocina', level: 2 },
    { name: 'Jefe/a de Partida', level: 3 },
    { name: 'Cocinero/a', level: 4 },
    { name: 'Ayudante de Cocina', level: 5 },
    { name: 'Freganchín', level: 6 }
  ],
  'Sala': [
    { name: 'Jefe/a de Sala', level: 1 },
    { name: '2º Jefe/a de Sala', level: 2 },
    { name: 'Jefe/a de Sector', level: 3 },
    { name: 'Camarero/a', level: 4 },
    { name: 'Ayudante de Camarero/a', level: 5 }
  ],
  'Pisos': [
    { name: 'Gobernanta', level: 1 },
    { name: 'Subgobernanta', level: 2 },
    { name: 'Camarera de Pisos', level: 3 },
    { name: 'Valet', level: 4 }
  ],
  'Recepción': [
    { name: 'Jefe/a de Recepción', level: 1 },
    { name: '2º Jefe/a de Recepción', level: 2 },
    { name: 'Recepcionista', level: 3 },
    { name: 'Auditor/a Nocturno/a', level: 4 },
    { name: 'Botones', level: 5 }
  ],
  'Mantenimiento': [
    { name: 'Jefe/a de Mantenimiento', level: 1 },
    { name: '2º Jefe/a de Mantenimiento', level: 2 },
    { name: 'Técnico/a de Mantenimiento', level: 3 },
    { name: 'Ayudante de Mantenimiento', level: 4 }
  ],
  'Animación': [
    { name: 'Jefe/a de Animación', level: 1 },
    { name: 'Animador/a', level: 2 }
  ],
  'Spa/Wellness': [
    { name: 'Jefe/a de Spa', level: 1 },
    { name: 'Terapeuta', level: 2 },
    { name: 'Recepcionista Spa', level: 3 }
  ],
  'Administración': [
    { name: 'Director/a Financiero/a', level: 1 },
    { name: 'Controller', level: 2 },
    { name: 'Administrativo/a', level: 3 }
  ],
  'RRHH': [
    { name: 'Director/a de RRHH', level: 1 },
    { name: 'Técnico/a de RRHH', level: 2 }
  ],
  'IT': [
    { name: 'Jefe/a de IT', level: 1 },
    { name: 'Técnico/a IT', level: 2 }
  ]
};

const corporateProperty = {
  name: 'Corporativo',
  location: 'Oficinas Centrales',
  island: 'Multi-isla',
  municipality: 'Corporativo',
  holidays: {
    '2025': [
      { date: '2025-01-01', name: 'Año Nuevo' },
      { date: '2025-01-06', name: 'Reyes Magos' },
      { date: '2025-03-04', name: 'Martes de Carnaval' },
      { date: '2025-04-18', name: 'Viernes Santo' },
      { date: '2025-05-01', name: 'Día del Trabajo' },
      { date: '2025-05-30', name: 'Día de Canarias' },
      { date: '2025-08-15', name: 'Asunción de la Virgen' },
      { date: '2025-10-12', name: 'Fiesta Nacional' },
      { date: '2025-11-01', name: 'Todos los Santos' },
      { date: '2025-12-06', name: 'Día de la Constitución' },
      { date: '2025-12-08', name: 'Inmaculada Concepción' },
      { date: '2025-12-25', name: 'Navidad' }
    ],
    '2026': [
      { date: '2026-01-01', name: 'Año Nuevo' },
      { date: '2026-01-06', name: 'Reyes Magos' },
      { date: '2026-02-17', name: 'Martes de Carnaval' },
      { date: '2026-04-03', name: 'Viernes Santo' },
      { date: '2026-05-01', name: 'Día del Trabajo' },
      { date: '2026-05-30', name: 'Día de Canarias' },
      { date: '2026-08-15', name: 'Asunción de la Virgen' },
      { date: '2026-10-12', name: 'Fiesta Nacional' },
      { date: '2026-11-01', name: 'Todos los Santos' },
      { date: '2026-12-06', name: 'Día de la Constitución' },
      { date: '2026-12-08', name: 'Inmaculada Concepción' },
      { date: '2026-12-25', name: 'Navidad' }
    ],
    '2027': [
      { date: '2027-01-01', name: 'Año Nuevo' },
      { date: '2027-01-06', name: 'Reyes Magos' },
      { date: '2027-02-09', name: 'Martes de Carnaval' },
      { date: '2027-03-26', name: 'Viernes Santo' },
      { date: '2027-05-03', name: 'Día del Trabajo' },
      { date: '2027-05-31', name: 'Día de Canarias' },
      { date: '2027-08-16', name: 'Asunción de la Virgen' },
      { date: '2027-10-12', name: 'Fiesta Nacional' },
      { date: '2027-11-01', name: 'Todos los Santos' },
      { date: '2027-12-06', name: 'Día de la Constitución' },
      { date: '2027-12-08', name: 'Inmaculada Concepción' },
      { date: '2027-12-27', name: 'Navidad' }
    ]
  },
  isActive: true,
  createdAt: new Date()
};

async function init() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    
    const db = client.db('vacation-management');
    
    // 1. Crear propiedad Corporativo
    const existingCorporate = await db.collection('properties').findOne({ name: 'Corporativo' });
    
    if (!existingCorporate) {
      const result = await db.collection('properties').insertOne(corporateProperty);
      console.log('\n✅ Propiedad "Corporativo" creada');
      console.log(`   ID: ${result.insertedId}`);
    } else {
      console.log('\n⚠️  Propiedad "Corporativo" ya existe');
    }
    
    // 2. Crear colección de posiciones si no existe
    const collections = await db.listCollections({ name: 'positions' }).toArray();
    
    if (collections.length === 0) {
      await db.createCollection('positions');
      console.log('\n✅ Colección "positions" creada');
    }
    
    // 3. Insertar posiciones
    let insertedCount = 0;
    
    for (const [department, departmentPositions] of Object.entries(positions)) {
      for (const position of departmentPositions) {
        const existing = await db.collection('positions').findOne({
          department,
          name: position.name
        });
        
        if (!existing) {
          await db.collection('positions').insertOne({
            department,
            name: position.name,
            level: position.level,
            createdAt: new Date()
          });
          insertedCount++;
        }
      }
    }
    
    console.log(`\n✅ ${insertedCount} posiciones creadas`);
    
    // 4. Mostrar resumen
    const allPositions = await db.collection('positions').find({}).sort({ department: 1, level: 1 }).toArray();
    
    console.log('\n📊 Resumen de posiciones por departamento:');
    let currentDept = '';
    allPositions.forEach(p => {
      if (p.department !== currentDept) {
        currentDept = p.department;
        console.log(`\n🏢 ${currentDept}:`);
      }
      console.log(`   ${p.level}. ${p.name}`);
    });
    
    // 5. Mostrar propiedades
    const properties = await db.collection('properties').find({}).toArray();
    console.log('\n📍 Propiedades disponibles:');
    properties.forEach(p => {
      console.log(`   - ${p.name} (${p.location})`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

init();
