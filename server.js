const express = require("express")
const app = express()

const API_KEY = "AIzaSyAiDYXbmIFqONeATVKDJ-C5I5ZIIsFuJ2s"

app.get("/search", async (req, res) => {
    const q = req.query.q
    if (!q) return res.send("Missing q")

    const yt = await fetch(
        `https://www.googleapis.com/youtube/v3/search?part=snippet&q=${encodeURIComponent(q)}&type=video&maxResults=10&key=${API_KEY}`
    )

    const data = await yt.json()
    res.json(data)
})

app.listen(process.env.PORT || 3000, () => {
    console.log("Server running")
})
