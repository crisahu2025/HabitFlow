/**
 * HabitFlow - Sistema de Autenticación, Usuarios y Perfil
 * Code Ahumada
 */

class AuthManager {
  constructor() {
    this.USERS_KEY = 'habitflow_users_db';
    this.CURRENT_USER_KEY = 'habitflow_session_user';
    this.currentUser = null;
    this.init();
  }

  init() {
    this.loadSession();
  }

  // Genera un hash SHA-256 seguro para contraseñas
  async hashPassword(password) {
    const encoder = new TextEncoder();
    const data = encoder.encode(password.trim());
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  }

  getUsers() {
    try {
      const data = localStorage.getItem(this.USERS_KEY);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      console.error('Error al cargar usuarios:', e);
      return [];
    }
  }

  saveUsers(users) {
    localStorage.setItem(this.USERS_KEY, JSON.stringify(users));
  }

  loadSession() {
    try {
      const session = localStorage.getItem(this.CURRENT_USER_KEY);
      if (session) {
        const parsed = JSON.parse(session);
        if (parsed && typeof parsed === 'object') {
          const { passwordHash, ...safeUser } = parsed;
          this.currentUser = safeUser;
          if (passwordHash !== undefined) {
            localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));
          }
        } else {
          this.currentUser = null;
        }
      } else {
        this.currentUser = null;
      }
    } catch (e) {
      this.currentUser = null;
    }
  }

  saveSession(user) {
    if (!user || typeof user !== 'object') {
      this.clearSession();
      return;
    }
    const { passwordHash, ...safeUser } = user;
    this.currentUser = safeUser;
    localStorage.setItem(this.CURRENT_USER_KEY, JSON.stringify(safeUser));
  }

  clearSession() {
    this.currentUser = null;
    localStorage.removeItem(this.CURRENT_USER_KEY);
  }

  isLoggedIn() {
    return this.currentUser !== null;
  }

  getCurrentUser() {
    return this.currentUser;
  }

  async register({ name, username, email, password, weightKg }) {
    const users = this.getUsers();
    const cleanUsername = (username || email.split('@')[0]).trim().toLowerCase();
    const cleanEmail = email.trim().toLowerCase();

    // Validar duplicados
    const exists = users.find(u => u.username === cleanUsername || (cleanEmail && u.email === cleanEmail));
    if (exists) {
      throw new Error('Ya existe una cuenta con ese nombre de usuario o correo.');
    }

    const passwordHash = await this.hashPassword(password);
    const weight = Number(weightKg) || 70;
    const recommendedWaterMl = Math.round((weight / 7) * 250);

    const newUser = {
      id: 'usr_' + Date.now() + '_' + Math.random().toString(36).substr(2, 5),
      name: name.trim() || cleanUsername,
      username: cleanUsername,
      email: cleanEmail,
      passwordHash: passwordHash,
      weightKg: weight,
      recommendedWaterMl: recommendedWaterMl,
      avatar: null,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    users.push(newUser);
    this.saveUsers(users);
    this.saveSession(newUser);

    // Actualizar perfil y meta diaria inicial con la fórmula de hidratación
    if (window.storageManager) {
      const p = window.storageManager.getProfile();
      p.weightKg = weight;
      p.dailyGoal = recommendedWaterMl;
      window.storageManager.saveProfile(p);
      window.storageManager.setDailyGoal(recommendedWaterMl);
    }

    // Disparar guardado en Google Password Manager si está disponible
    this.storeGoogleCredentials(cleanEmail || cleanUsername, password, newUser.name);

    // Disparar gancho modular de bienvenida por correo en segundo plano
    this.sendWelcomeEmail(newUser).catch(err => console.warn('[HabitFlow Welcome Email]', err));

    return newUser;
  }

  /**
   * Gancho modular para envío de correo de bienvenida.
   * Diseñado para integrarse transparentemente con un endpoint de Google Apps Script cuando Cristian lo ordene.
   * No bloquea el flujo ni interrumpe la experiencia si la app está offline.
   */
  async sendWelcomeEmail(user) {
    if (!user || !user.email) return;

    try {
      const ENDPOINT = window.HABITFLOW_EMAIL_ENDPOINT || null;
      if (!ENDPOINT) {
        console.log(`[HabitFlow Email] Gancho de bienvenida preparado para: ${user.email} (pendiente endpoint Apps Script)`);
        return;
      }

      const payload = {
        action: 'send_welcome_email',
        email: user.email,
        name: user.name || user.username,
        dailyGoalMl: user.recommendedWaterMl || 2000,
        weightKg: user.weightKg || 70,
        timestamp: new Date().toISOString()
      };

      await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify(payload)
      });
      console.log(`✓ Notificación de bienvenida despachada a ${user.email}`);
    } catch (e) {
      console.warn('[HabitFlow Email] Advertencia en envío diferido:', e);
    }
  }

  async login(identifier, password) {
    const users = this.getUsers();
    const cleanId = identifier.trim().toLowerCase();
    const passwordHash = await this.hashPassword(password);

    const user = users.find(u => 
      (u.username === cleanId || u.email === cleanId) && u.passwordHash === passwordHash
    );

    if (!user) {
      throw new Error('Credenciales incorrectas. Verificá tu usuario y contraseña.');
    }

    this.saveSession(user);

    // Cargar meta y perfil del usuario
    if (window.storageManager) {
      const p = window.storageManager.getProfile();
      p.weightKg = user.weightKg || p.weightKg || 70;
      p.dailyGoal = user.recommendedWaterMl || p.dailyGoal || 2000;
      window.storageManager.saveProfile(p);
      window.storageManager.setDailyGoal(p.dailyGoal);
    }

    // Disparar guardado en Google Password Manager si está disponible
    this.storeGoogleCredentials(user.email || user.username, password, user.name);

    return user;
  }

  async storeGoogleCredentials(id, password, name) {
    if (window.PasswordCredential && navigator.credentials && navigator.credentials.store) {
      try {
        const cred = new PasswordCredential({
          id: id,
          password: password,
          name: name || id
        });
        await navigator.credentials.store(cred);
      } catch (e) {
        console.log('Credential store:', e);
      }
    }
  }

  async updateProfile({ name, weightKg, dailyGoalMl, avatar }) {
    if (!this.currentUser) throw new Error('No hay sesión activa.');

    const users = this.getUsers();
    const index = users.findIndex(u => u.id === this.currentUser.id);
    if (index === -1) throw new Error('Usuario no encontrado.');

    const existingUser = users[index];
    const updatedUser = { ...existingUser };

    if (name) updatedUser.name = name.trim();
    if (weightKg) {
      const weight = Number(weightKg);
      updatedUser.weightKg = weight;
      updatedUser.recommendedWaterMl = Math.round((weight / 7) * 250);
    }
    if (dailyGoalMl) {
      updatedUser.recommendedWaterMl = Number(dailyGoalMl);
    }
    if (avatar !== undefined) {
      updatedUser.avatar = avatar;
    }
    updatedUser.updatedAt = new Date().toISOString();

    users[index] = updatedUser;
    this.saveUsers(users);
    this.saveSession(updatedUser);

    if (window.storageManager && this.currentUser.recommendedWaterMl) {
      window.storageManager.setDailyGoal(this.currentUser.recommendedWaterMl);
    }

    return this.currentUser;
  }

  async updateAvatar(avatarDataUrl) {
    return this.updateProfile({ avatar: avatarDataUrl });
  }

  logout() {
    this.clearSession();
    localStorage.removeItem('habitflow_guest_mode');
    window.location.reload();
  }
}

window.authManager = new AuthManager();
