/**
 * Database Schema
 * Drizzle ORM table definitions for MySQL.
 */

import { mysqlTable, varchar, int, text, mysqlEnum, bigint } from 'drizzle-orm/mysql-core';

// ─────────────────────────────────────────────────────────────────────────────
// Consents Table
// Tracks user consent through the multi-step flow.
// ─────────────────────────────────────────────────────────────────────────────

export const consents = mysqlTable('consents', {
    id: varchar('id', { length: 255 }).primaryKey(),
    createdAt: int('created_at').notNull(),
    ip: varchar('ip', { length: 45 }).notNull(),
    userAgent: text('user_agent').notNull(),
    stage1Accepted: int('stage1_accepted').notNull(),
    stage2Accepted: int('stage2_accepted').notNull(),
    stage3Accepted: int('stage3_accepted').notNull(),
    disclosureVersion: varchar('disclosure_version', { length: 50 }).notNull(),
});

// ─────────────────────────────────────────────────────────────────────────────
// Payments Table
// Records all payment attempts and their status.
// ─────────────────────────────────────────────────────────────────────────────

export const payments = mysqlTable('payments', {
    id: varchar('id', { length: 255 }).primaryKey(),
    consentId: varchar('consent_id', { length: 255 }).notNull(),
    amount: bigint('amount', { mode: 'number' }).notNull(),    // Minor units (cents)
    currency: varchar('currency', { length: 3 }).notNull(),    // ISO 4217
    stripeSessionId: varchar('stripe_session_id', { length: 255 }).unique().notNull(),
    status: mysqlEnum('status', ['created', 'paid', 'failed']).notNull(),
    customerEmail: varchar('customer_email', { length: 255 }),
    createdAt: int('created_at').notNull(),
});

// ─────────────────────────────────────────────────────────────────────────────
// Shares Table
// Public share links for successful payments.
// ─────────────────────────────────────────────────────────────────────────────

export const shares = mysqlTable('shares', {
    slug: varchar('slug', { length: 255 }).primaryKey(),
    paymentId: varchar('payment_id', { length: 255 }).notNull(),
    amount: bigint('amount', { mode: 'number' }).notNull(),
    currency: varchar('currency', { length: 3 }).notNull(),
    createdAt: int('created_at').notNull(),
});

// ─────────────────────────────────────────────────────────────────────────────
// Rate Limits Table
// Tracks request counts for abuse prevention.
// ─────────────────────────────────────────────────────────────────────────────

export const rateLimits = mysqlTable('rate_limits', {
    key: varchar('key', { length: 255 }).primaryKey(),  // Format: "ip:action"
    count: int('count').notNull(),
    lastRequest: int('last_request').notNull(),         // Unix timestamp
});
