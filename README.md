# AI Technical Interview Platform

A voice-based AI interview platform designed to help developers practice technical interviews, system design discussions, and architecture problem-solving through realistic conversational interviews.

**See Live:** https://ai-interview-gamma-five.vercel.app/
## Features

- **AI Voice Interviews:** Conduct real-time technical interviews with an AI interviewer using Vapi.
- **Custom Interviews:** Configure interviews based on role, topic, and required skills.
- **System Design Practice:** Discuss scalability, database design, distributed systems, reliability, performance, and architectural trade-offs.
- **Interactive Whiteboard:** Sketch and explain system architectures during interviews.
- **Interview Management:** Create and manage interview sessions.
- **Interview Analysis:** Review interview conversations and evaluate responses using stored transcripts.

## Tech Stack

| Technology | Purpose |
|---|---|
| Next.js (App Router) | Frontend and backend API routes |
| React | User interface |
| Clerk | Authentication and user management |
| Supabase PostgreSQL | Persistent application data |
| Supabase Storage | Chat transcripts and conversation payloads |
| Vapi Web SDK | Real-time AI voice interviews |
| TypeScript | Type safety |

## Architecture

The application uses Next.js for both the frontend and backend API routes.

- **Frontend:** Handles interview configuration, session interfaces, and the interactive whiteboard.
- **Authentication:** Clerk manages user authentication.
- **Backend:** Next.js API routes handle application requests and data operations.
- **Database:** Supabase PostgreSQL stores interview records, chat metadata, and relationships.
- **Object Storage:** Supabase Storage stores larger chat conversation payloads.

### Architecture Diagram

```mermaid
flowchart TD
    A[Next.js Frontend<br/>Interview config · Session UI · Whiteboard]
    B[Next.js API Routes<br/>App requests · Data operations]
    C[(Supabase PostgreSQL<br/>Interview records · Chat metadata · Storage path)]
    D[Supabase Storage<br/>Conversation payloads JSON]
    E[Vapi Voice SDK<br/>Real-time AI voice interviews]

    A -->|Auth via Clerk| B
    A <-->|Voice stream / events| E
    E -->|Transcript & events| A

    B -->|Write/Read metadata + storage path| C
    C -->|Chat metadata + object path| B
    B -->|Store / Retrieve chat JSON| D
    D -->|Conversation payload| B
