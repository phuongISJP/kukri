# AI Documentation Generation Guide - 2-Minute Quick Start

### Step 1: Setup (30 seconds)
- Open Claude or ChatGPT
- Upload `documents/FEATURE_DOCUMENTATION_TEMPLATE.md`
- Prepare code files for the feature you need to document

### Step 2: Use Master Prompt (1 minute)
Copy and paste this prompt into AI:

```markdown
Create technical documentation for [FEATURE_NAME] feature following the uploaded template.

**Feature Information:**
- Location: src/components/[path]/
- Purpose: [brief description]
- Main files: [list files]
- API endpoints: [list endpoints]

**Requirements:**
- Use REAL code from provided files
- Follow exact template structure
- Include actual examples
- Generate section by section

Start with Document Metadata and Feature Overview.
```

### Step 3: Quick Check (30 seconds)
- ✅ No [PLACEHOLDER] remaining
- ✅ Code examples are real code
- ✅ API endpoints are accurate
- ✅ Internal links work

---

## Common Prompts

### Section-specific prompts:

**Feature Overview:**
```
Create Feature Overview for [FEATURE_NAME]:
- Purpose: [description]
- Target users: [who uses it]
- Key features: [list features]
- Integrates with: [which systems]
```

**Technical Implementation:**
```
Create Technical Implementation for [FEATURE_NAME]:
- Components: [list components]
- API endpoints: [paste real endpoints]
- Code: [paste real code]
Include: architecture, config, data flow
```

**Troubleshooting:**
```
Create Troubleshooting guide for [FEATURE_NAME]:
- Common errors: [list errors]
- Error handling code: [paste code]
- Log examples: [paste real logs]
```

---

## Important Notes

### ❌ Avoid these mistakes:
- Leaving [PLACEHOLDER] or [TODO]
- Using fake code instead of real code
- Forgetting to remove instruction comments from template
- Inaccurate API endpoints

### ✅ Final checklist:
- [ ] No placeholders remaining
- [ ] Code examples are real code from project
- [ ] API endpoints tested and accurate
- [ ] Table of Contents matches sections
- [ ] Internal links work
- [ ] Markdown renders correctly

### 💡 Quick tips:
- **Claude**: Best for complex code analysis
- **ChatGPT**: Good for writing and formatting
- Always paste real code, no placeholders
- Generate one section at a time, not all at once

---

**Save file as:** `documents/[FEATURE_NAME]_TECHNICAL_DOCUMENTATION.md`
