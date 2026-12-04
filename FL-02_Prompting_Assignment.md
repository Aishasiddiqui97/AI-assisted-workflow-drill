# Prompting Fundamentals on Real Tasks v2 (FL-02)
**Student:** Alex Rivera
**Course:** General AI Fluency Track
**Real Task:** Professional LinkedIn Post — OpenClaw Discord Bot Announcement

---

# Prompt Iteration Log

## Task Description

I needed to write a professional LinkedIn post announcing the completion of my OpenClaw Discord Bot project. The bot is a moderation and utility bot built with discord.py that includes auto-moderation, music playback, and role-management features. The audience is other developers, Discord server admins, and potential collaborators — so the post needs to be technically credible but also engaging enough for non-technical readers. It should highlight what the bot does, why it matters, and include a call to action. I wanted it to sound authentic, not like generic corporate fluff.

---

## Version 1 — Naive Prompt

### Prompt

> Write a LinkedIn post announcing my Discord bot project.

### AI Output

> I'm excited to announce that I've completed my Discord bot project! It's been a long journey but I finally did it. The bot can do moderation, music, and more. Check it out on GitHub if you're interested. Thanks to everyone who helped me along the way. #DiscordBot #Programming #Coding

### Observation

The output is generic, vague, and sounds like a tweet rather than a professional LinkedIn post. It doesn't name the bot, the technologies used, or any specific features. There is no storytelling, no hook, and no real call to action beyond "check it out." The tone leans casual in a way that undermines credibility — it reads as if anyone could have written it about any project. The hashtags are broad and unlikely to reach a relevant audience. The post fails because the prompt gave the AI no identity, no audience awareness, and no content requirements.

---

## Version 2 — Role Assignment

### Prompt

> You are a senior developer who just shipped a side project. Write a LinkedIn post announcing the completion of your Discord bot called OpenClaw. Use a professional but approachable tone.

### AI Output

> After months of late nights and too much coffee, I'm proud to announce that OpenClaw is officially complete.
>
> OpenClaw is a Discord bot built from the ground up to handle moderation, music, and role management — all in one place. What started as a small experiment in Python automation turned into a full-featured project that I genuinely believe makes server management easier.
>
> I built this because every Discord server I've been on had the same problem: too many bots, too much complexity. OpenClaw solves that by being one install, one config, and one clean interface.
>
> The code is live on GitHub. I'd love feedback, contributions, or just a star if you find it useful.
>
> #DiscordBot #Python #OpenSource #Developer

### Observation

This is a noticeable improvement. The post now has a name, a clear description of the bot's purpose, and a professional yet relatable voice — the "late nights and too much coffee" opener gives it personality without being unprofessional. The phrase "one install, one config, and one clean interface" is a strong value proposition that was entirely absent in Version 1. However, the post still lacks specific technical details (which libraries, key challenges overcome) and the call to action is somewhat weak — "I'd love feedback, contributions, or just a star" is fine but doesn't guide the reader toward a specific next step. It also doesn't mention the target audience explicitly, making it less clear who should care.

---

## Version 3 — Context & Motivation

### Prompt

> You are a senior developer who just shipped a side project. Write a LinkedIn post announcing the completion of OpenClaw, my Discord bot. The bot is built with discord.py and uses SQLite for data persistence. I spent about 6 months building it in my free time. The main motivation was that every server I managed had 3-4 separate bots for moderation, music, and roles — I wanted one cohesive solution. My audience is other Python developers and Discord server admins. Keep the tone professional but approachable.

### AI Output

> Six months ago, I was managing a Discord server with four separate bots. One for moderation, one for music, one for roles, and one that just collected dust. It was a mess.
>
> So I built OpenClaw.
>
> OpenClaw is a unified Discord bot — built with discord.py and SQLite — that handles auto-moderation, music playback, and dynamic role management in a single, clean package. No more juggling configs across half a dozen bots.
>
> A few things I'm proud of:
> • The auto-mod system uses regex pattern matching to catch spam before it hits the channel.
> • The music module queues across voice channels without dropping frames.
> • The role system lets admins define conditional roles based on activity, which was the hardest feature to get right.
>
> The codebase taught me more about async Python and event-driven architecture than any tutorial ever could.
>
> If you run a Discord server or just want to poke around the code, it's all on GitHub: [insert link]. Issues and PRs are welcome.
>
> #DiscordBot #Python #SQLite #AsyncProgramming #OpenSource

### Observation

Adding context and motivation transformed the post. It now has a story — the "four bots problem" creates a relatable hook that immediately explains why this project matters. The technical details (discord.py, SQLite, regex pattern matching, async architecture) add credibility and target the Python developer audience directly. The bullet-point feature list makes the post scannable and concrete. Compared to Version 2, the call to action is slightly more directive ("if you run a Discord server or just want to poke around"), though it could still be stronger. The main weakness is that it doesn't frame the project's impact or future direction — it reads as a completion announcement rather than an invitation to be part of something ongoing. The audience split (developers vs. server admins) is handled reasonably well, though the technical depth may lose some server admins who don't care about async Python.

---

## Version 4 — Few-Shot Examples

### Prompt

> You are a senior developer who just shipped a side project. Write a LinkedIn post announcing the completion of OpenClaw, my Discord bot built with discord.py and SQLite. The motivation was consolidating multiple bots into one. Audience is Python developers and server admins. Professional but approachable tone.
>
> Here are two examples of the style I'm looking for:
>
> Example 1:
> "After 200+ hours of building and rebuilding, I'm finally shipping [Project]. It's a [description] that does [key feature] better than the alternatives. Built with [tech], tested on [scale]. The hardest part was [challenge], but the result speaks for itself. Check it out → [link]"
>
> Example 2:
> "I got tired of [problem]. So I built [solution]. Here's what it does, why it matters, and why you should care — even if you're not a developer. [3 bullet features]. Open source, contributions welcome. [link]"

### AI Output

> I got tired of managing four separate Discord bots just to keep one server running. So I built OpenClaw.
>
> OpenClaw is a unified moderation, music, and role-management bot — built with discord.py + SQLite — designed to replace your entire bot stack with a single install.
>
> Here's what it does and why you should care:
>
> • **Auto-moderation** — Regex-based spam filtering that catches rule-breakers before they clutter your channels. Configurable per server, per channel.
> • **Music playback** — Queue-based player with cross-voice-channel support. No dropped frames, no weird dependencies.
> • **Dynamic roles** — Let members earn roles based on activity metrics. Took me three rewrites to get this stable, but it's the feature I'm most proud of.
>
> The hardest part was getting the role system to scale without hammering the SQLite database on every message event. I ended up implementing a caching layer that cut query time by 90%.
>
> 200+ hours, 6 months of evenings and weekends, and one very patient group of beta testers later — it's live.
>
> Open source, contributions welcome: [GitHub link]
>
> If you run a Discord server or just appreciate clean Python, give it a look. Stars help, issues help more.
>
> #DiscordBot #Python #SQLite #AsyncPython #OpenSource

### Observation

The few-shot examples dramatically improved consistency and style. The post now follows a clear narrative arc — problem, solution, key features (with depth), personal insight, and call to action — that mirrors the structure of the provided examples. The technical deep-dive on the caching layer adds authenticity that was missing before; it signals real engineering experience rather than a superficial project. The phrasing "Stars help, issues help more" is more engaging than Version 3's generic "Issues and PRs are welcome" because it acknowledges different levels of contribution. The examples also taught the AI to use bold formatting for feature names, making the post more scannable. One weakness: the closing targets developers ("if you appreciate clean Python") but somewhat abandons the server admin audience from the earlier hook — a slight tone mismatch between the first paragraph and the last.

---

## Version 5 — Output Structure

### Prompt

> You are a senior developer announcing your completed Discord bot project, OpenClaw. Built with discord.py and SQLite. Motivations, audience, and tone same as before.
>
> Structure your post exactly as follows, using these section headers as paragraph breaks (do not include the headers — just use them to organize the content):
>
> 1. Hook — One sentence that grabs attention by naming a relatable problem.
> 2. Solution — One sentence naming the bot and what it does.
> 3. What it does — 3-4 bullet points with feature name, tech detail, and benefit.
> 4. Personal insight — One paragraph about a specific challenge and what you learned.
> 5. Human moment — One sentence about the time/effort put in (make it real).
> 6. Call to action — Specific ask, link, and two hashtags.

### AI Output

> Running a Discord server shouldn't require a PhD in bot management.
>
> Meet OpenClaw — a single, unified bot for moderation, music, and role management, built with discord.py and SQLite.
>
> • **Auto-moderation** — Regex-based spam detection that filters messages in real time. Benefit: your mod team spends less time cleaning up.
> • **Music playback** — Queue-based player with smooth cross-channel audio. Benefit: one bot handles your server's music, not three.
> • **Dynamic roles** — Activity-based role assignment with a custom caching layer that cut database queries by 90%. Benefit: roles scale to hundreds of members without lag.
> • **Logging dashboard** — Real-time event logging to a dedicated channel. Benefit: full visibility into who did what, when.
>
> The caching layer for dynamic roles took three full rewrites. The first version was over-engineered, the second was fragile, and the third — a simple TTL-based cache — taught me that the best solutions are often the most boring ones. That lesson alone was worth the build.
>
> Six months of weekend coding and one very patient group of beta testers later, it's finally live.
>
> Check it out on GitHub, open an issue, or just drop a star if you find it useful: [link]. Feedback from real server admins is what I need most right now.
>
> #DiscordBot #Python

### Observation

Enforcing a specific output structure produced the cleanest, most scannable version yet. The hook ("shouldn't require a PhD in bot management") is sharper and more memorable than previous versions. The benefit-oriented bullet points now explicitly answer "why should I care" for each feature, which is a significant improvement over Version 4's purely descriptive bullets. The personal insight paragraph is the strongest in any version — the detail about the three rewrites and the "boring solutions" lesson feels genuinely human and earns trust. The call to action is specific ("Feedback from real server admins is what I need most") rather than generic. The limiting to two hashtags is also more professional. The trade-off is that the structured approach slightly reduces narrative flow — it reads more like a well-organized announcement than a story. For LinkedIn, this trade is probably worth it since most users skim rather than read deeply.

---

## Version 6 — Step Decomposition

### Prompt

> I need to write a LinkedIn post announcing my completed Discord bot project, OpenClaw. I will give you the instructions in steps. Execute each step in order and show me the result only after all steps are complete.
>
> Step 1: Write a one-sentence hook about the pain of managing multiple Discord bots.
> Step 2: Write one sentence introducing OpenClaw as the solution. Mention discord.py and SQLite.
> Step 3: List exactly 3 features. For each, write: feature name, how it works (one technical detail), and who benefits.
> Step 4: Write one paragraph about a specific engineering challenge you overcame while building this. Be honest about a mistake you made.
> Step 5: Write one sentence about the time investment (be specific — hours and weeks).
> Step 6: Write a call to action with exactly one link placeholder, one specific ask, and two hashtags.
> Step 7: Combine all steps into a cohesive LinkedIn post. Do not include the step headers. Ensure it reads naturally as one post.

### AI Output

> Juggling three separate bots just to keep your Discord server running smoothly? I've been there.
>
> Meet OpenClaw — a unified moderation, music, and role-management bot built with discord.py and SQLite, designed to replace your entire bot stack in one install.
>
> **Auto-moderation** uses regex pattern matching to catch spam and rule violations in real time — your mod team gets their weekends back. **Music playback** provides a queue-based player that works across voice channels without dependency hell — your members get smooth audio without the "why isn't it working?" messages. **Dynamic roles** let members earn roles through activity, backed by a TTL caching layer that slashed database queries by 90% — your server scales without slowing down.
>
> I made a classic mistake on the dynamic roles feature: I tried to build a perfect, general-purpose system before understanding the actual use case. The first version cached everything and was a nightmare to debug. The second version cached nothing and killed performance. The third version — a simple time-to-live cache that only stored active sessions — worked perfectly. The lesson: start simple, then optimize based on real data, not assumptions.
>
> Six months of weekends, approximately 250 hours, and one very patient group of beta testers later — it ships.
>
> The code is on GitHub at [insert link]. I'm specifically looking for feedback from server admins on the moderation rule system — what works, what doesn't, what's missing. Drop an issue or just say hi. Stars always appreciated.
>
> #DiscordBot #Python

### Observation

Step decomposition produced the highest-quality output. Breaking the task into discrete steps forced the AI to think about each component independently before assembling them, which eliminated the "middle paragraph drift" that plagued earlier versions. The feature descriptions now integrate the technical detail and the benefit into a single sentence per feature (instead of separate lines), which reads more naturally in LinkedIn's format. The mistake narrative is the most authentic of any version — "I tried to build a perfect, general-purpose system before understanding the actual use case" is a specific, relatable engineering failure that signals real experience. The call to action is the strongest yet because it names exactly what kind of feedback is wanted (moderation rule system). The post reads as a cohesive whole despite being built from parts — the transitions between sections feel natural rather than stitched. If there's a weakness, it's that the hook is a question, which works on LinkedIn but can come across as clickbaity if overused.

---

# Cross-Model Comparison

I took the **final prompt from Version 6** and ran it on both ChatGPT (GPT-4) and Claude (Claude 3.5 Sonnet) to compare their outputs.

## ChatGPT

- **Tone:** Confident and slightly polished. Assumes the reader is technically competent. Uses phrases like "designed to replace your entire bot stack" which feels bold but earned.
- **Clarity:** Very clear structure thanks to the step decomposition. The inline feature descriptions (merged benefit + tech detail) are tight and easy to scan.
- **Creativity:** Moderate. Followed the structure faithfully but didn't add unexpected touches. The hook question is effective but standard.
- **Strengths:** Clean formatting, consistent voice, technically accurate descriptions, strong call to action with a specific ask.
- **Weaknesses:** Felt slightly formulaic — you can tell it was assembled from parts. Lacked a distinctive "voice" in the transitions between sections.

## Claude

- **Tone:** Warmer and more conversational. Used phrases like "I'll be honest — this one humbled me" that feel more personal. Less polished but more human.
- **Clarity:** Slightly less structured than ChatGPT. The step decomposition was followed but the sections blended together more, making it read as a story rather than an announcement.
- **Structure:** Weaker separation between sections. The features ran together without clear visual breaks, which hurts scannability on LinkedIn.
- **Strengths:** The mistake paragraph was more vulnerable and engaging. Felt less like a template and more like someone sharing their experience. Better emotional resonance.
- **Weaknesses:** Formatting was inconsistent — bold was used on some features but not others. The call to action was less directive ("would love to hear your thoughts" vs. a specific ask).

## Key Differences

ChatGPT produced the better **LinkedIn post** — cleaner formatting, clearer call to action, easier to scan. It understood that LinkedIn is a skimming platform and optimized for that. Claude produced the better **personal story** — more authentic voice, better emotional beats, but less structured. If I were posting today, I'd use ChatGPT's output but steal Claude's vulnerability in the mistake paragraph. The practical takeaway: ChatGPT is stronger for structured professional communication, Claude is stronger for narrative and authenticity. For a project announcement aimed at developers, ChatGPT's approach is probably more effective, but for a post aimed at building genuine connections, Claude would win.

---

# Final Reusable Prompt Template

```
# LinkedIn Project Announcement Template

## Role
You are a [Role — e.g., senior developer/designer/product manager] announcing a completed project.

## Context
The project is called [Project Name] and it [one-sentence description of what it does].
It was built using [Technology Used] over [Timeframe — e.g., 6 months of weekends].
The main motivation was [Problem the project solves].
The audience is [Target Audience — e.g., developers, designers, recruiters, end users].

## Tone
[Desired Tone — e.g., professional but approachable, enthusiastic, understated, technical]

## Structure — Build in steps, then combine

Step 1: Write a one-sentence hook about the problem this project solves.
Step 2: Write one sentence introducing [Project Name] as the solution. Mention the main technology used.
Step 3: List exactly [Number] features. For each feature, write:
  - Feature name
  - One technical detail about how it works
  - Who benefits and why
Step 4: Write one paragraph about a specific engineering/design challenge you overcame. Be honest about a mistake.
Step 5: Write one sentence about the time and effort invested — be specific.
Step 6: Write a call to action that includes:
  - [Link Placeholder]
  - One specific type of feedback you're looking for
  - [Number] hashtags

Step 7: Combine all steps into a cohesive post. Do not include step headers. Ensure it reads naturally.
```

---

# Reflection

This exercise taught me that prompt engineering is not about finding a single magic prompt — it is about systematically refining communication with the model across multiple iterations. Each version in this log revealed a different weakness in my initial approach, and each technique addressed a specific gap.

The most useful technique was **step decomposition** (Version 6). Breaking the task into discrete, ordered steps forced the AI to consider each component independently before assembling the whole. This eliminated the "wandering middle" problem where earlier versions drifted off-topic between the hook and the call to action. It also produced the most consistent formatting because each step had a clear, narrow instruction.

The most surprising lesson was that **more context is not always better** — Version 3 (Context & Motivation) added useful detail, but Version 5 (Output Structure) added more value by controlling *how* the AI organized its response rather than *what* it included. The few-shot examples in Version 4 taught me that showing the AI what you want is often more effective than telling it.

Iterative prompting works because each version reveals a blind spot in the current prompt. The first output was generic because I gave the AI nothing to work with. The second was better but lacked depth. The third had depth but poor structure. Each iteration tightened one variable while holding others constant, making the improvements measurable. Without iteration, I would have accepted a mediocre first result and assumed that was the best the AI could do.
