# OpenAI Skills PR Draft

## Title

Add `prototype-studio`: multi-mode product prototyping skill

## Summary

This PR proposes a new skill, `prototype-studio`, for multi-mode product prototyping workflows.

The skill focuses on:

- low-fidelity wireframes
- annotated review prototypes
- high-fidelity frontend prototypes
- flow and IA artifacts
- shared requirements-document behavior for review-oriented prototype work

## Why This Skill Is Useful

Many prototype workflows sit between pure wireframing and full frontend build-out. This skill is intended to help Codex choose the right level of fidelity for the task, while keeping output:

- frontend-only by default
- modular and editable
- suitable for PM, design, and review scenarios
- reference-aware when working from screenshots or Figma

## Notable Behaviors

- page-mode system instead of rigid templates
- explicit frontend-only prototype boundary by default
- low-fidelity placeholder strategy for icons and images
- shared requirements-document system
- proactive addition of high-confidence interactions only
- preservation of source UI language unless the user explicitly requests translation

## Included Structure

- `SKILL.md`
- `references/`
- `assets/examples/`
- `agents/openai.yaml`

## Author

Yin Hao

## Notes

- This package has been tested as a local Codex skill structure.
- The bundled example is included as a reference asset rather than part of the skill instructions themselves.
