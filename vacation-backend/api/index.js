const express = require('express');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const { MongoClient, ObjectId } = require('mongodb');

const app = express();

app.use(cors());
app.use(express.json());

const MONGODB_URI = 'mongodb+srv://vacationapp:VacApp2025!@cluster0.te0lxqr.mongodb.net/vacation-management?retryWrites=true&w=majority&appName=Cluster0';
let db;
let client;

async function connectDB() {
  if (db) return db;
  
  try {
    client = new MongoClient(MONGODB_URI);
    await client.connect();
    db = client.db('vacation-management');
    console.log('✅ Conectado a MongoDB');
    return db;
  } catch (error) {
    console.error('❌ Error conectando a MongoDB:', error);
    throw error;
  }
}

connectDB();

function formatDocument(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return { ...rest, id: _id.toString(), _id: _id.toString() };
}

// AUTH
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: 'Email y contraseña requeridos' });
    }

    const db = await connectDB();
    const user = await db.collection('users').findOne({ email, isActive: true });

    if (!user) {
      return res.status(401).json({ error: 'Usuario no encontrado o inactivo' });
    }

    const isValidPassword = await bcrypt.compare(password, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Contraseña incorrecta' });
    }

    const userFormatted = formatDocument(user);
    const { password: _, ...userWithoutPassword } = userFormatted;
    res.json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Error en login:', error);
    res.status(500).json({ error: 'Error en el servidor' });
  }
});

app.post('/api/auth/change-password', async (req, res) => {
  try {
    const { userId, currentPassword, newPassword } = req.body;

    if (!userId || !currentPassword || !newPassword) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    const db = await connectDB();
    const user = await db.collection('users').findOne({ _id: new ObjectId(userId) });

    if (!user) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    const isValidPassword = await bcrypt.compare(currentPassword, user.password);
    
    if (!isValidPassword) {
      return res.status(401).json({ error: 'Contraseña actual incorrecta' });
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await db.collection('users').updateOne(
      { _id: new ObjectId(userId) },
      { 
        $set: { 
          password: hashedNewPassword,
          mustChangePassword: false
        }
      }
    );

    res.json({ success: true, message: 'Contraseña actualizada correctamente' });
  } catch (error) {
    console.error('Error al cambiar contraseña:', error);
    res.status(500).json({ error: 'Error al cambiar contraseña' });
  }
});

app.post('/api/auth/reset-password', async (req, res) => {
  try {
    const { targetUserId, adminId, newPassword } = req.body;

    if (!targetUserId || !adminId || !newPassword) {
      return res.status(400).json({ error: 'Faltan datos requeridos' });
    }

    const db = await connectDB();
    
    const admin = await db.collection('users').findOne({ _id: new ObjectId(adminId) });
    const targetUser = await db.collection('users').findOne({ _id: new ObjectId(targetUserId) });

    if (!admin || !targetUser) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    if (admin.role === 'manager') {
      if (admin.propertyId !== targetUser.propertyId || admin.departmentId !== targetUser.departmentId) {
        return res.status(403).json({ error: 'No tienes permiso' });
      }
      if (['manager', 'admin', 'superadmin'].includes(targetUser.role)) {
        return res.status(403).json({ error: 'No tienes permiso' });
      }
    } else if (admin.role === 'admin') {
      if (admin.propertyId !== targetUser.propertyId) {
        return res.status(403).json({ error: 'No tienes permiso' });
      }
      if (targetUser.role === 'superadmin') {
        return res.status(403).json({ error: 'No tienes permiso' });
      }
    }

    const hashedNewPassword = await bcrypt.hash(newPassword, 10);

    await db.collection('users').updateOne(
      { _id: new ObjectId(targetUserId) },
      { 
        $set: { 
          password: hashedNewPassword,
          mustChangePassword: true
        }
      }
    );

    res.json({ success: true, message: 'Contraseña restablecida correctamente' });
  } catch (error) {
    console.error('Error al restablecer contraseña:', error);
    res.status(500).json({ error: 'Error al restablecer contraseña' });
  }
});

// USERS
app.get('/api/users', async (req, res) => {
  try {
    const db = await connectDB();
    const users = await db.collection('users').find({}).toArray();
    const formattedUsers = users.map(user => {
      const formatted = formatDocument(user);
      const { password, ...userWithoutPassword } = formatted;
      return userWithoutPassword;
    });
    res.json(formattedUsers);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users', async (req, res) => {
  try {
    const { email, password = '123456', ...userData } = req.body;
    
    const db = await connectDB();
    const existingUser = await db.collection('users').findOne({ email });
    
    if (existingUser) {
      return res.status(400).json({ error: 'El email ya existe' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    
    const newUser = {
      ...userData,
      email,
      password: hashedPassword,
      vacationDaysUsed: 0,
      isActive: true,
      hireDate: new Date(),
      terminationDate: null,
      mustChangePassword: true,
      createdAt: new Date()
    };

    const result = await db.collection('users').insertOne(newUser);
    const formatted = formatDocument({ ...newUser, _id: result.insertedId });
    const { password: _, ...userWithoutPassword } = formatted;
    
    res.status(201).json(userWithoutPassword);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const updates = { ...req.body };
    
    if (updates.password) {
      updates.password = await bcrypt.hash(updates.password, 10);
    }

    const db = await connectDB();
    const result = await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { $set: updates }
    );

    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Usuario no encontrado' });
    }

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/:id/deactivate', async (req, res) => {
  try {
    const { id } = req.params;
    const { terminationDate } = req.body;
    
    const db = await connectDB();
    await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          isActive: false,
          terminationDate: new Date(terminationDate || Date.now())
        }
      }
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/users/:id/reactivate', async (req, res) => {
  try {
    const { id } = req.params;
    const { hireDate } = req.body;
    
    const db = await connectDB();
    await db.collection('users').updateOne(
      { _id: new ObjectId(id) },
      { 
        $set: { 
          isActive: true,
          hireDate: new Date(hireDate || Date.now()),
          terminationDate: null
        }
      }
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/users/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    await db.collection('users').deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POSITIONS
app.get('/api/positions', async (req, res) => {
  try {
    const db = await connectDB();
    const positions = await db.collection('positions').find({}).sort({ department: 1, level: 1 }).toArray();
    const formatted = positions.map(formatDocument);
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PROPERTIES (HOTELES)
app.get('/api/properties', async (req, res) => {
  try {
    const db = await connectDB();
    const properties = await db.collection('properties').find({}).toArray();
    const formatted = properties.map(formatDocument);
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/properties', async (req, res) => {
  try {
    const db = await connectDB();
    const result = await db.collection('properties').insertOne({
      ...req.body,
      createdAt: new Date()
    });
    const formatted = formatDocument({ ...req.body, _id: result.insertedId });
    res.status(201).json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/properties/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    const result = await db.collection('properties').updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Propiedad no encontrada' });
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/properties/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    await db.collection('properties').deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// DEPARTMENTS
app.get('/api/departments', async (req, res) => {
  try {
    const db = await connectDB();
    const departments = await db.collection('departments').find({}).toArray();
    const formatted = departments.map(formatDocument);
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/departments', async (req, res) => {
  try {
    const db = await connectDB();
    const result = await db.collection('departments').insertOne({
      ...req.body,
      createdAt: new Date()
    });
    const formatted = formatDocument({ ...req.body, _id: result.insertedId });
    res.status(201).json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/departments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    const result = await db.collection('departments').updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Departamento no encontrado' });
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/departments/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    await db.collection('departments').deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// VACATION REQUESTS
app.get('/api/vacation-requests', async (req, res) => {
  try {
    const db = await connectDB();
    const requests = await db.collection('vacationRequests').find({}).toArray();
    const formatted = requests.map(formatDocument);
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/vacation-requests', async (req, res) => {
  try {
    const db = await connectDB();
    const newRequest = {
      ...req.body,
      status: 'pending',
      createdAt: new Date()
    };
    const result = await db.collection('vacationRequests').insertOne(newRequest);
    const formatted = formatDocument({ ...newRequest, _id: result.insertedId });
    res.status(201).json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/vacation-requests/:id/approve', async (req, res) => {
  try {
    const { id } = req.params;
    const { approverId } = req.body;
    const db = await connectDB();
    const request = await db.collection('vacationRequests').findOne({ _id: new ObjectId(id) });
    
    if (!request) {
      return res.status(404).json({ error: 'Solicitud no encontrada' });
    }

    await db.collection('vacationRequests').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: 'approved', approvedBy: approverId, approvedAt: new Date() }}
    );

    await db.collection('users').updateOne(
      { _id: new ObjectId(request.userId) },
      { $inc: { vacationDaysUsed: request.totalDays }}
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/vacation-requests/:id/reject', async (req, res) => {
  try {
    const { id } = req.params;
    const { approverId, rejectionReason } = req.body;
    const db = await connectDB();
    
    await db.collection('vacationRequests').updateOne(
      { _id: new ObjectId(id) },
      { $set: { status: 'rejected', rejectedBy: approverId, rejectionReason, rejectedAt: new Date() }}
    );

    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/vacation-requests/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    await db.collection('vacationRequests').deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// SICK LEAVES
app.get('/api/sick-leaves', async (req, res) => {
  try {
    const db = await connectDB();
    const leaves = await db.collection('sickLeaves').find({}).toArray();
    const formatted = leaves.map(formatDocument);
    res.json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.post('/api/sick-leaves', async (req, res) => {
  try {
    const db = await connectDB();
    const newLeave = {
      ...req.body,
      status: 'active',
      createdAt: new Date()
    };
    const result = await db.collection('sickLeaves').insertOne(newLeave);

    if (req.body.totalDaysDeducted > 0) {
      await db.collection('users').updateOne(
        { _id: new ObjectId(req.body.userId) },
        { $inc: { vacationDaysUsed: req.body.totalDaysDeducted }}
      );
    }

    const formatted = formatDocument({ ...newLeave, _id: result.insertedId });
    res.status(201).json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.get('/', (req, res) => {
  res.json({ message: 'Vacation Management API - Funcionando!' });
});

app.get('/api', (req, res) => {
  res.json({ message: 'API funcionando correctamente' });
});

module.exports = app;

if (require.main === module) {
  const PORT = process.env.PORT || 3001;
  app.listen(PORT, () => {
    console.log(`🚀 Servidor corriendo en puerto ${PORT}`);
  });
}

// POSITIONS MANAGEMENT (solo superadmin)
app.post('/api/positions', async (req, res) => {
  try {
    const db = await connectDB();
    const result = await db.collection('positions').insertOne({
      ...req.body,
      createdAt: new Date()
    });
    const formatted = formatDocument({ ...req.body, _id: result.insertedId });
    res.status(201).json(formatted);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.put('/api/positions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    const result = await db.collection('positions').updateOne(
      { _id: new ObjectId(id) },
      { $set: req.body }
    );
    
    if (result.matchedCount === 0) {
      return res.status(404).json({ error: 'Posición no encontrada' });
    }
    
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

app.delete('/api/positions/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const db = await connectDB();
    await db.collection('positions').deleteOne({ _id: new ObjectId(id) });
    res.json({ success: true });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});
