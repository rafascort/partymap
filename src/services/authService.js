// src/services/authService.js

const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms));

export async function signIn(email, password) {
  await delay(500); 
  
  // --- LÓGICA DO USUÁRIO PADRÃO ---
  if (email === "123" && password === "123") {
    return {
      id: "admin-123",
      name: "Usuário Padrão",
      email: "123",
      token: "fake-token-123"
    };
  }
  // --------------------------------

  const users = JSON.parse(localStorage.getItem('users') || '[]');
  const user = users.find(u => u.email === email && u.password === password);

  if (user) {
    return user;
  }
  throw new Error('Usuário ou senha incorretos.');
}

export async function signUp(name, email, password) {
  await delay(500);
  
  const users = JSON.parse(localStorage.getItem('users') || '[]');
  
  if (users.find(u => u.email === email)) {
    throw new Error('Usuário já cadastrado.');
  }

  const newUser = { id: Date.now(), name, email, password };
  users.push(newUser);
  
  localStorage.setItem('users', JSON.stringify(users));
  return newUser;
}