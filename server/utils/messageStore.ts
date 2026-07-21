import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { existsSync } from 'node:fs'
import { join } from 'node:path'
import { createError } from 'h3'
import type { VolunteerMessage, VolunteerMessageInput } from '~/types/message'
import { getRuntimeDataDir } from '~/server/utils/dataDir'

function getFilePath() {
  return join(getRuntimeDataDir(), 'messages.json')
}

export async function readMessages(): Promise<VolunteerMessage[]> {
  const filePath = getFilePath()
  if (!existsSync(filePath)) {
    return []
  }

  const raw = await readFile(filePath, 'utf8')
  const items = JSON.parse(raw) as VolunteerMessage[]
  return [...items].sort((left, right) => right.created_at.localeCompare(left.created_at))
}

async function writeMessages(items: VolunteerMessage[]) {
  const dataDir = getRuntimeDataDir()
  await mkdir(dataDir, { recursive: true })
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
