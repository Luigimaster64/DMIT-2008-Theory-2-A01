export default function handler(req, res) {
  res.status(200).json({
    title: "About me",
    intro: "Hi, I'm Sean, a Computer Software Development student from Canada.",
    toolsIntro: "My primary tools of choice includes:",
    tools: ["JavaScript", "React", "Nodejs"],
    passion:
      "Aside from coding, my main interest is gaming. I've been using a computer for as long as I can remember, though I've also branched out to consoles over the years.",
    approach:
      "I tend to focus on doing things the way I've been taught to, but I'm not averse to learning something new if it would help my work improve."
  });
}