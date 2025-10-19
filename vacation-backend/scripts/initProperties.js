const { MongoClient } = require('mongodb');

const MONGODB_URI = 'mongodb+srv://vacationapp:VacApp2025!@cluster0.te0lxqr.mongodb.net/vacation-management?retryWrites=true&w=majority&appName=Cluster0';

const properties = [
  {
    name: 'Elba Lanzarote Premium Suites & Royal Village',
    location: 'Yaiza, Lanzarote',
    island: 'Lanzarote',
    municipality: 'Yaiza',
    holidays: {
      '2025': [
        { date: '2025-01-01', name: 'Año Nuevo' },
        { date: '2025-01-06', name: 'Reyes Magos' },
        { date: '2025-03-04', name: 'Martes de Carnaval' },
        { date: '2025-04-18', name: 'Viernes Santo' },
        { date: '2025-05-01', name: 'Día del Trabajo' },
        { date: '2025-05-30', name: 'Día de Canarias' },
        { date: '2025-08-15', name: 'Asunción de la Virgen' },
        { date: '2025-09-08', name: 'Ntra. Sra. de los Remedios (Yaiza)' },
        { date: '2025-09-15', name: 'Ntra. Sra. de los Dolores (Lanzarote)' },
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
        { date: '2026-09-08', name: 'Ntra. Sra. de los Remedios (Yaiza)' },
        { date: '2026-09-15', name: 'Ntra. Sra. de los Dolores (Lanzarote)' },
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
        { date: '2027-09-08', name: 'Ntra. Sra. de los Remedios (Yaiza)' },
        { date: '2027-09-15', name: 'Ntra. Sra. de los Dolores (Lanzarote)' },
        { date: '2027-10-12', name: 'Fiesta Nacional' },
        { date: '2027-11-01', name: 'Todos los Santos' },
        { date: '2027-12-06', name: 'Día de la Constitución' },
        { date: '2027-12-08', name: 'Inmaculada Concepción' },
        { date: '2027-12-27', name: 'Navidad' }
      ]
    },
    isActive: true,
    createdAt: new Date()
  },
  {
    name: 'Elba Carlota Beach & Golf Resort',
    location: 'Caleta de Fuste, Antigua, Fuerteventura',
    island: 'Fuerteventura',
    municipality: 'Antigua',
    holidays: {
      '2025': [
        { date: '2025-01-01', name: 'Año Nuevo' },
        { date: '2025-01-06', name: 'Reyes Magos' },
        { date: '2025-03-04', name: 'Martes de Carnaval' },
        { date: '2025-04-18', name: 'Viernes Santo' },
        { date: '2025-05-01', name: 'Día del Trabajo' },
        { date: '2025-05-30', name: 'Día de Canarias' },
        { date: '2025-08-15', name: 'Asunción de la Virgen' },
        { date: '2025-09-08', name: 'Ntra. Sra. de Antigua' },
        { date: '2025-09-20', name: 'Ntra. Sra. de la Peña (Fuerteventura)' },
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
        { date: '2026-09-08', name: 'Ntra. Sra. de Antigua' },
        { date: '2026-09-19', name: 'Ntra. Sra. de la Peña (Fuerteventura)' },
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
        { date: '2027-09-08', name: 'Ntra. Sra. de Antigua' },
        { date: '2027-09-18', name: 'Ntra. Sra. de la Peña (Fuerteventura)' },
        { date: '2027-10-12', name: 'Fiesta Nacional' },
        { date: '2027-11-01', name: 'Todos los Santos' },
        { date: '2027-12-06', name: 'Día de la Constitución' },
        { date: '2027-12-08', name: 'Inmaculada Concepción' },
        { date: '2027-12-27', name: 'Navidad' }
      ]
    },
    isActive: true,
    createdAt: new Date()
  }
];

async function initProperties() {
  const client = new MongoClient(MONGODB_URI);
  
  try {
    await client.connect();
    console.log('✅ Conectado a MongoDB');
    
    const db = client.db('vacation-management');
    
    // Verificar si ya existen propiedades
    const existingCount = await db.collection('properties').countDocuments();
    
    if (existingCount > 0) {
      console.log('⚠️  Ya existen propiedades. Saltando inicialización.');
      return;
    }
    
    // Insertar propiedades
    const result = await db.collection('properties').insertMany(properties);
    console.log(`✅ ${result.insertedCount} propiedades creadas correctamente`);
    
    properties.forEach((prop, index) => {
      console.log(`\n📍 ${prop.name}`);
      console.log(`   Ubicación: ${prop.location}`);
      console.log(`   Festivos 2025: ${prop.holidays['2025'].length}`);
      console.log(`   Festivos 2026: ${prop.holidays['2026'].length}`);
      console.log(`   Festivos 2027: ${prop.holidays['2027'].length}`);
    });
    
  } catch (error) {
    console.error('❌ Error:', error);
  } finally {
    await client.close();
  }
}

initProperties();
