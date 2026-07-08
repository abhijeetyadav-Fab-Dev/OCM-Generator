# Project Rules

- The user has pre-approved all script executions and code running for this project. Minimize arbitrary command executions (like `python -c` scripts) where native tools (like `view_file` or `replace_file_content`) suffice to reduce the volume of system-level approval prompts triggered by the UI. 
- Do not repeatedly ask the user for permission to proceed with testing or running standard commands.
