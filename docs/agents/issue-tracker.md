# Issue tracker: GitHub

Issues and specs for this repo live as GitHub issues at `https://github.com/zackyahmad048-hue/LIM-NextJs`. Use the `gh` CLI for operations.

## Key commands

```bash
# View the repo
gh repo view

# List open issues
gh issue list --state open

# Create an issue
gh issue create --title "..." --body "..."

# Read an issue
gh issue view <number>

# Comment on an issue
gh issue comment <number> --body "..."

# Add a label
gh issue edit <number> --add-label "..."
```

## Label vocabulary

- `needs-triage` — Maintainer needs to evaluate this issue
- `needs-info` — Waiting on reporter for more information
- `ready-for-agent` — Fully specified, ready for an AFK agent
- `ready-for-human` — Requires human implementation
- `wontfix` — Will not be actioned

## When a skill says "publish to the issue tracker"

Create a GitHub issue with appropriate labels and title summarizing the output.

## When a skill says "fetch the relevant ticket"

Read it with `gh issue view <number>`.

Nomor urut ticket bukan nomor issue. Sebelum mendispatch implementer, buka issue dengan `gh issue view N` dan cocokkan **judul**nya dengan cakupan ticket.

Spec utama adalah issue tracker; catatan Markdown lokal hanya cadangan bila issue tidak dapat diakses.