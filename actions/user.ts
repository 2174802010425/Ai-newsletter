"use server";

import { wrapDatabaseOperation } from "@/lib/database/error-handler";
import { prisma } from "@/lib/prisma";

// ============================================
// USER ACTIONS
// ============================================

/**
 * Fetches a user by their Clerk user ID
 *
 * @param clerkUserId - The Clerk authentication ID
 * @returns User record or null if not found
 */
export async function getUserByClerkId(clerkUserId: string) {
  return wrapDatabaseOperation(async () => {
    return await prisma.user.findUnique({
      where: { clerkUserId },
    });
  }, "fetch user by Clerk ID");
}

export async function upsertUserFromClerk(clerkUserId: string) {
  return wrapDatabaseOperation(async () => {
    
    const existingUser = await prisma.user.findUnique({
      where: { clerkUserId },
    });

    if (existingUser) {
      // Update timestamp for existing user
      return await prisma.user.update({
        where: { clerkUserId },
        data: {
          updatedAt: new Date(),
        },
      });
    }

    // Create new user if doesn't exist
    return await prisma.user.create({
      data: {
        clerkUserId,
      },
    });
  }, "upsert user");
}