import { NextRequest, NextResponse } from 'next/server'
import { readFileSync } from 'fs'
import { join } from 'path'

export async function GET(
  request: NextRequest,
  { params: { path } }: { params: { path: string[] } }
) {
  try {
    const filePath = path.join("/")
    const fullPath = join(process.cwd(), 'data', filePath)
    
    // Read the file
    const fileContent = readFileSync(fullPath, 'utf-8')
    
    // Set appropriate headers for CSV files
    const headers = new Headers()
    headers.set('Content-Type', 'text/csv')
    headers.set('Cache-Control', 'no-cache, no-store, must-revalidate')
    
    return new NextResponse(fileContent, { headers })
  } catch (error) {
    console.error('Error serving data file:', error)
    return new NextResponse('File not found', { status: 404 })
  }
}

