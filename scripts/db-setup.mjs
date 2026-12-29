import {readFile} from 'node:fs/promises'
import {neon} from '@neondatabase/serverless'

if (!process.env.DATABASE_URL) {
	console.error('DATABASE_URL is not set. Add your Neon connection string to .env')
	process.exit(1)
}

const sql = neon(process.env.DATABASE_URL)
const schema = await readFile(new URL('../db/schema.sql', import.meta.url), 'utf8')

// Neon's HTTP driver runs one statement per request.
const statements = schema
	.replace(/^--.*$/gm, '')
	.split(';')
	.map((statement) => statement.trim())
	.filter(Boolean)

await sql.transaction(statements.map((statement) => sql.query(statement)))

console.log(`Database ready (${statements.length} statements applied)`)
