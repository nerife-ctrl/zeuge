'use server';

import prisma from '@/lib/prisma';
import { revalidatePath } from 'next/cache';
import { checkRateLimit, getClientIp } from '@/lib/rateLimit';
import {
  hashPassword,
  verifyPassword,
  setSessionCookie,
  clearSessionCookie,
  getSession,
} from '@/lib/session';

export async function loginUser(formData: FormData) {
  const ip = await getClientIp();
  const rl = await checkRateLimit(`login_${ip}`, 5, 300);
  if (!rl.success) {
    return { error: 'Trop de tentatives de connexion. Veuillez patienter 5 minutes.' };
  }

  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!email || !password) {
    return { error: "L'email et le mot de passe sont requis." };
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
    return { error: 'Identifiants incorrects.' };
  }

  await setSessionCookie({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  revalidatePath('/', 'layout');
  return { success: true, message: '' };
}

export async function registerUser(formData: FormData) {
  const ip = await getClientIp();
  const rl = await checkRateLimit(`register_${ip}`, 5, 1800);
  if (!rl.success) {
    return { error: 'Trop de tentatives d’inscription. Veuillez patienter plus tard.' };
  }

  const username = String(formData.get('username') || '').trim();
  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!email || !password || !username) {
    return { error: 'Tous les champs sont requis.' };
  }

  if (password.length < 8) {
    return { error: 'Le mot de passe doit comporter au moins 8 caractères.' };
  }

  const existingUser = await prisma.user.findUnique({ where: { email } });

  // If a registered account (with passwordHash) already exists, reject
  if (existingUser && existingUser.passwordHash) {
    return { error: 'Un compte existe déjà avec cette adresse e-mail ou les données sont invalides.' };
  }

  const passwordHash = hashPassword(password);

  let user;
  if (existingUser && !existingUser.passwordHash && existingUser.role !== 'ADMIN') {
    // Guest user upgrading to a registered account — keeps their prior orders intact
    user = await prisma.user.update({
      where: { id: existingUser.id },
      data: {
        name: username,
        passwordHash,
      },
    });
  } else {
    user = await prisma.user.create({
      data: {
        email,
        name: username,
        passwordHash,
        role: 'CUSTOMER',
      },
    });
  }

  await setSessionCookie({
    userId: user.id,
    email: user.email,
    role: user.role,
  });

  revalidatePath('/', 'layout');
  return { success: true, message: '' };
}

export async function logoutUser() {
  await clearSessionCookie();
  revalidatePath('/', 'layout');
  return { success: true, message: '' };
}

export async function setupAdmin(formData: FormData) {
  const ip = await getClientIp();
  const rl = await checkRateLimit(`setup_admin_${ip}`, 3, 3600);
  if (!rl.success) {
    return { error: 'Trop de tentatives de configuration. Accès restreint.' };
  }

  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!email || !password) {
    return { error: 'Tous les champs sont requis.' };
  }

  if (password.length < 12) {
    return { error: 'Le mot de passe administrateur doit comporter au moins 12 caractères.' };
  }

  const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });
  if (adminCount > 0) {
    return { error: "Un administrateur existe déjà. L'initialisation est verrouillée." };
  }

  const passwordHash = hashPassword(password);

  const admin = await prisma.user.upsert({
    where: { email },
    update: { role: 'ADMIN', passwordHash, name: 'Admin' },
    create: {
      email,
      name: 'Admin',
      passwordHash,
      role: 'ADMIN',
    },
  });

  await setSessionCookie({
    userId: admin.id,
    email: admin.email,
    role: 'ADMIN',
  });

  revalidatePath('/', 'layout');
  return { success: true, message: '' };
}

export async function loginAdmin(formData: FormData) {
  const ip = await getClientIp();
  const rl = await checkRateLimit(`login_admin_${ip}`, 5, 900);
  if (!rl.success) {
    return { error: 'Trop de tentatives de connexion administrateur. Accès temporairement suspendu.' };
  }

  const email = String(formData.get('email') || '').trim().toLowerCase();
  const password = String(formData.get('password') || '');

  if (!email || !password) {
    return { error: "L'email et le mot de passe sont requis." };
  }

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !user.passwordHash || !verifyPassword(password, user.passwordHash)) {
    return { error: 'Identifiants incorrects.' };
  }

  if (user.role !== 'ADMIN') {
    return { error: 'Accès refusé. Vous n’êtes pas administrateur.' };
  }

  await setSessionCookie({
    userId: user.id,
    email: user.email,
    role: 'ADMIN',
  });

  revalidatePath('/admin', 'layout');
  return { success: true };
}

export async function getUserRole() {
  try {
    const session = await getSession();
    if (session) {
      const dbUser = await prisma.user.findUnique({ where: { id: session.userId } });
      if (dbUser) return dbUser.role;
    }
  } catch (e) {
    console.error('Error fetching user role', e);
  }
  return null;
}
