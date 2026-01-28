// Correct format for Next.js 13+ App Router API route
export async function GET(request: Request) {
  return new Response(JSON.stringify({ message: 'Hello World' }), {
    status: 200,
    headers: { 'Content-Type': 'application/json' }
  })
}

// Or for POST requests
export async function POST(request: Request) {
  // Your logic here
}