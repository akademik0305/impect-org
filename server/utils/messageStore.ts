import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createError } from 'h3'
import type { VolunteerMessage, VolunteerMessageInput } from '~/types/message'

function getFilePath() {
  return join(process.cwd(), 'server', 'data', 'messages.json')
}

async function ensureFile() {
  const filePath = getFilePath()
  const dataDir = join(process.cwd(), 'server', 'data')
  await mkdir(dataDir, { recursive: true })

  if (!existsSync(filePath)) {
    await writeFile(filePath, '[]', 'utf8')
  }
}

export async function readMessages(): Promise<VolunteerMessage[]> {
  await ensureFile()
  const raw = await readFile(getFilePath(), 'utf8')
  const items = JSON.parse(raw) as VolunteerMessage[]
  return [...items].sort((left, right) => right.created_at.localeCompare(left.created_at))
}

async function writeMessages(items: VolunteerMessage[]) {
  await ensureFile()
  await writeFile(getFilePath(), JSON.stringify(items, null, 2), 'utf8')
}

export async function createMessage(input: VolunteerMessageInput): Promise<VolunteerMessage> {
  const items = await readMessages()
  const nextId = items.reduce((max, item) => Math.max(max, item.id), 0) + 1
  const created: VolunteerMessage = {
    id: nextId,
    name: input.name.trim(),
    email: input.email.trim(),
    phone: input.phone.trim(),
    interest: input.interest.trim(),
    message: input.message.trim(),
    created_at: new Date().toISOString(),
  }

  items.unshift(created)
  await writeMessages(items)
  return created
}

export async function removeMessage(id: number): Promise<void> {
  const items = await readMessages()
  const nextItems = items.filter((item) => item.id !== id)
  if (nextItems.length === items.length) {
    throw createError({ statusCode: 404, statusMessage: 'Message not found' })
  }
  await writeMessages(nextItems)
}
