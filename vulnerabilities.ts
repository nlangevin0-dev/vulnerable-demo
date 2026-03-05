// ❌ CODE VULNERABILITIES - All Severity Levels

import { Request, Response } from 'express';

// SQL Injection - Raw Query with Template Literal
export async function getUserData(userId: string) {
  const query = `SELECT * FROM users WHERE id = ${userId}`;
  return await db.execute(query);
}

// SQL Injection - String Concatenation
export function searchUsers(name: string) {
  const sql = "SELECT * FROM users WHERE name = '" + name + "'";
  return db.query(sql);
}

// Dangerous eval()
export function executeCode(userInput: string) {
  return eval(userInput);
}

// Function() constructor
export function createDynamicFunction(code: string) {
  return new Function('x', code);
}

// Command Injection - exec with user input
export function runCommand(req: Request, res: Response) {
  const { filename } = req.body;
  const exec = require('child_process').exec;
  exec(`cat ${filename}`, (error: any, stdout: any) => {
    res.send(stdout);
  });
}

// Command Injection - system
export function deleteFile(filepath: string) {
  const { system } = require('child_process');
  system(`rm -rf ${filepath}`);
}

// XSS - dangerouslySetInnerHTML
export function UserComment({ comment }: { comment: string }) {
  return <div dangerouslySetInnerHTML={{ __html: comment }} />;
}

// XSS - Direct innerHTML
export function renderHTML(content: string) {
  document.getElementById('output')!.innerHTML = content;
}

// Weak Random for Security
export function generateToken() {
  return Math.random().toString(36).substring(7);
}

export function generateSessionId() {
  return Math.random() * 1000000;
}

// Hardcoded Password
export const dbConfig = {
  host: 'localhost',
  user: 'admin',
  password: 'SuperSecret123!',
  database: 'production'
};

// Insecure HTTP Connection
export const API_ENDPOINT = "http://api.example.com/users";
export const WEBHOOK_URL = "http://webhook.example.com/notify";

// Open Redirect
export function handleRedirect(req: Request, res: Response) {
  const redirectUrl = req.query.url;
  res.redirect(redirectUrl as string);
}

export function navigateUser(req: Request) {
  window.location.href = req.query.destination as string;
}

// Missing HTTPS Check
export function middleware(request: any, response: any, next: any) {
  if (!request.secure) {
    // Should force HTTPS, but doesn't
    next();
  }
}
