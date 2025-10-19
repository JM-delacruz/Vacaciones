import bcrypt from 'bcryptjs';

// Para verificar contraseñas hasheadas con bcrypt (compatibilidad con frontend)
export const hashPassword = (password) => {
  return bcrypt.hashSync(password, 10);
};

export const verifyPassword = (plainPassword, hashedPassword) => {
  // Intentar verificar con bcrypt primero (para hashes existentes del frontend)
  try {
    return bcrypt.compareSync(plainPassword, hashedPassword);
  } catch (e) {
    return false;
  }
};

export const generateToken = (userId) => {
  return `token_${userId}_${Date.now()}`;
};

export const isTokenValid = (tokenData) => {
  if (!tokenData || !tokenData.token || !tokenData.createdAt) return false;
  
  const tokenAge = Date.now() - new Date(tokenData.createdAt).getTime();
  const maxAge = 24 * 60 * 60 * 1000; // 24 horas
  
  return tokenAge < maxAge;
};

// Validar fortaleza de contraseña
export const validatePasswordStrength = (password) => {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /\d/.test(password),
    hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/.test(password)
  };

  const score = Object.values(requirements).filter(Boolean).length;
  
  let strength = 'weak';
  if (score >= 4) strength = 'strong';
  else if (score >= 3) strength = 'medium';

  return {
    isValid: score >= 3, // Requiere al menos 3 de 5 requisitos
    strength,
    requirements,
    score
  };
};
