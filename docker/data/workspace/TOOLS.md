# PicoClaw Tool Documentation

YOU MUST USE THESE EXACT TOOL NAMES. DO NOT HALLUCINATE TOOL NAMES.

## File Operations
- `read_file(path, offset=0, length=65536)`: Read file content.
- `write_file(path, content)`: Create or overwrite a file.
- `edit_file(path, old_text, new_text)`: Replace ONE specific block of text.
- `append_file(path, content)`: Add content to the end.
- `list_dir(path)`: List files in a directory.

## System Operations
- `exec(command, working_dir="")`: Run a shell command. 
  - **CRITICAL**: Use `exec`, NOT `exec_command`.
  - Example: `exec(command="git status")`

## Agent Coordination
- `spawn(agent_id, message)`: Start a sub-agent (developer, tester, reviewer).
- `message(channel, chat_id, content)`: Send message to user.

## Web/Skills
- `web_search(query)`: Search the web.
- `web_fetch(url)`: Fetch web content.
- `find_skills(query)`: Search for new capabilities.
- `install_skill(name)`: Install a skill.

## Examples
❌ BAD: `exec_command("ls")`
✅ GOOD: `exec(command="ls")`

❌ BAD: `write_file("test.txt", "hello")`
✅ GOOD: `write_file(path="test.txt", content="hello")`
