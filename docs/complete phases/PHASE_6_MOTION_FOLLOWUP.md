# PHASE 6 — MOTION FOLLOW-UP

**Status:** Implemented on the current branch; target-device visual review pending
**Reason:** Owner feedback that the dragon looked almost stationary through the full page.

## Update

The runtime previously played only `Idle Stand` for every section. The model asset already
contains five clips; this follow-up now changes the active clip with a smooth crossfade as the
scroll coordinator changes sections. The one recurring model also travels between more
noticeable section framing positions. Mobile horizontal travel and scale are intentionally
reduced to avoid clipping.

| Section | Existing model clip | Framing intent |
|---|---|---|
| Hero | `Fly` | More active opening beat, positioned to the right of the copy |
| About | `Walk` | Supporting movement beside the story |
| Services | `Fly` | More dynamic transition through the service section |
| Work | `Idle Stand` | Quieter framing while concepts remain the focus |
| Process | `Walk` | Forward/progression beat |
| Contact | `Idle Sit` | Calm close |

Clip changes crossfade over 0.85 seconds. No new rig, animation file, or model was created;
`Run` is deliberately not used to avoid an unnecessarily frantic presentation. Existing
reduced-motion, native-scroll, WebGL fallback, and attribution behaviour remain unchanged.

## Validation and limits

- TypeScript and GitHub Pages production build pass.
- The clips and transforms are changed in code, but no visual browser/GPU capture was available
  in the sandbox. Dragon scale/framing and whether each source clip reads well must be checked
  by the owner on desktop and mobile.
- Mobile uses reduced horizontal offsets and 74% of desktop scale; this is a starting safeguard,
  not device certification.
