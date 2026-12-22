// Server-only authorization helpers (internal, not client-callable server actions)

import { getSession } from '@/lib/session';
import prisma from '@/lib/prisma';

/**
 * Retourne l'utilisateur Prisma courant si une session valide existe, sinon null.
 */
export async function getSessionUser() {
  const session = await getSession();
  if (!session) return null;

  const user = await prisma.user.findUnique({
    where: { id: session.userId },
  });

  return user;
}

/**
 * Vérifie que l'utilisateur courant est authentifié et a le rôle ADMIN.
 * Lance une erreur si non autorisé — à utiliser dans toutes les server actions admin.
 */
export async function requireAdmin() {
  const user = await getSessionUser();

  if (!user) {
    throw new Error('Unauthorized: You must be logged in.');
  }

  if (user.role !== 'ADMIN') {
    throw new Error('Forbidden: Admin access required.');
  }

  return user;
}

/**
 * Vérifie que l'utilisateur courant est authentifié (n'importe quel rôle).
 */
export async function requireAuth() {
  const user = await getSessionUser();

  if (!user) {
    throw new Error('Unauthorized: You must be logged in.');
  }

  return user;
}
