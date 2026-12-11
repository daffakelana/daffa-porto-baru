import "server-only";
import { randomUUID } from "node:crypto";
import { realpathSync } from "node:fs";
import path from "node:path";
import { DatabaseSync, type SQLInputValue, type SQLOutputValue } from "node:sqlite";
import type { Table, Tables, TablesInsert, TablesUpdate } from "@/lib/types/database";

let connection: DatabaseSync | undefined;

function upgradeProjectFields(database: DatabaseSync) {
  const version = database.prepare("PRAGMA user_version");
  if (version.get()?.user_version !== 0) return;

  database.exec("BEGIN IMMEDIATE");
  try {
    if (version.get()?.user_version === 0) {
      database.exec(`
        ALTER TABLE projects ADD COLUMN stack TEXT;
        ALTER TABLE projects ADD COLUMN ai_tools TEXT;
        ALTER TABLE projects ADD COLUMN website_url TEXT;
        ALTER TABLE projects ADD COLUMN case_study_in_progress INTEGER NOT NULL DEFAULT 0;
        PRAGMA user_version = 1;
      `);
    }
    database.exec("COMMIT");
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}

function db() {
  if (!connection) {
    const file = realpathSync(path.join(process.cwd(), "data", "portfolio.sqlite"));
    const database = new DatabaseSync(file);
    try {
      database.exec("PRAGMA busy_timeout = 5000");
      upgradeProjectFields(database);
      connection = database;
    } catch (error) {
      database.close();
      throw error;
    }
  }
  return connection;
}

function decode<T>(row: Record<string, SQLOutputValue>): T {
  const result: Record<string, unknown> = { ...row };
  for (const key of ["featured", "is_default", "case_study_in_progress"]) {
    if (typeof result[key] === "number") result[key] = Boolean(result[key]);
  }
  return result as T;
}

export function all<T>(sql: string, ...params: SQLInputValue[]): T[] {
  return db().prepare(sql).all(...params).map(decode<T>);
}

export function one<T>(sql: string, ...params: SQLInputValue[]): T | null {
  const row = db().prepare(sql).get(...params);
  return row ? decode<T>(row) : null;
}

export function run(sql: string, ...params: SQLInputValue[]) {
  return db().prepare(sql).run(...params);
}

function columns(input: Record<string, unknown>) {
  return Object.entries(input).filter((entry): entry is [string, SQLInputValue | boolean] => entry[1] !== undefined)
    .map(([key, value]) => ({
      name: '"' + key.replaceAll('"', '""') + '"',
      value: typeof value === "boolean" ? Number(value) : value,
    }));
}

export function insert<T extends Table>(table: T, input: TablesInsert<T>): Tables<T> {
  const fields = columns({ ...input, id: input.id ?? randomUUID() });
  const names = fields.map(f => f.name).join(", ");
  const slots = fields.map(() => "?").join(", ");
  return one<Tables<T>>(
    `INSERT INTO ${table} (${names}) VALUES (${slots}) RETURNING *`,
    ...fields.map(f => f.value),
  )!;
}

export function update<T extends "collections" | "projects" | "media_assets">(
  table: T, id: string, input: TablesUpdate<T>,
) {
  const fields = columns({ ...input, updated_at: new Date().toISOString() });
  const assignments = fields.map(f => f.name + " = ?").join(", ");
  run(`UPDATE ${table} SET ${assignments} WHERE id = ?`, ...fields.map(f => f.value), id);
}

export function transaction<T>(work: () => T): T {
  const database = db();
  database.exec("BEGIN IMMEDIATE");
  try {
    const result = work();
    database.exec("COMMIT");
    return result;
  } catch (error) {
    database.exec("ROLLBACK");
    throw error;
  }
}
