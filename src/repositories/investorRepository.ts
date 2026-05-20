import type { CreateInvestorInput } from "../validation/investorSchema.js";
import type { Investor } from "../types/investor.js";
import { pool } from "../db/pool.js";

interface InvestorRow {
  id: string;
  full_name: string;
  email: string;
  date_of_birth: string | Date;
  country: string;
  created_at: Date;
}

function formatDateOfBirth(value: string | Date): string {
  if (typeof value === "string") {
    return value.slice(0, 10);
  }
  const year = value.getUTCFullYear();
  const month = String(value.getUTCMonth() + 1).padStart(2, "0");
  const day = String(value.getUTCDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function mapRow(row: InvestorRow): Investor {
  return {
    id: row.id,
    fullName: row.full_name,
    email: row.email,
    dateOfBirth: formatDateOfBirth(row.date_of_birth),
    country: row.country,
    createdAt: row.created_at.toISOString(),
  };
}

export async function createInvestor(
  input: CreateInvestorInput
): Promise<Investor> {
  const result = await pool.query<InvestorRow>(
    `INSERT INTO investors (full_name, email, date_of_birth, country)
     VALUES ($1, $2, $3, $4)
     RETURNING id, full_name, email, date_of_birth, country, created_at`,
    [input.fullName, input.email, input.dateOfBirth, input.country]
  );

  const row = result.rows[0];
  if (!row) {
    throw new Error("Failed to create investor record");
  }

  return mapRow(row);
}

export async function getInvestorById(id: string): Promise<Investor | null> {
  const result = await pool.query<InvestorRow>(
    `SELECT id, full_name, email, date_of_birth, country, created_at
     FROM investors
     WHERE id = $1`,
    [id]
  );

  const row = result.rows[0];
  return row ? mapRow(row) : null;
}
