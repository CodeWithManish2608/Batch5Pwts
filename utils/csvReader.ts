import fs from 'fs'
import{parse}from 'csv-parse/sync'

export interface formData{
    firstName: string;
    lastName: string
    email: string
    password: string
    feedback: string
}

export function readCSV(filepath: string)
{
    const filecontent = fs.readFileSync(filepath, 'utf-8')

    const records: formData[] = parse(filecontent, {
        columns: true,
        trim: true,
        skip_empty_lines: true
    })

    return records
}