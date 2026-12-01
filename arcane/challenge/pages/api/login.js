// pages/api/login.js
export default function handler(req, res) {
  if (req.method === 'POST') {
    const { username, password } = req.body

    if (username === 'admin' && password === 'ssfpwejorpjiqa') {
      res.setHeader('Set-Cookie', 'authToken=secret-token; Path=/; HttpOnly')
      return res.status(200).json({ success: true })
    } else {
      return res.status(401).json({ error: 'Invalid credentials' })
    }
  }

  res.status(405).end() // Method Not Allowed
}
