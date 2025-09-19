# **App Name**: Backup Buddy

## Core Features:

- Database Selection: Allows users to select the type of database they want to backup.
- Connection Parameter Input: UI to allow the user to set the parameters that allow to connect to a DB: host, port, user name, password and database name.
- Automated Error Suggestion: When connection fails, provide tips for fixing the problem, using a generative AI tool with specific knowledge of DB connection issues.
- Local Backup: Store backup files locally on the file system.
- Backup scheduling: Ability to schedule the creation of new DB backups.
- Restore backup: Restore operations to recover the database from a backup file.
- Log Activity: Log all backup and restore activity.

## Style Guidelines:

- Primary color: HSL(210, 60%, 50%) - RGB(45, 133, 255), a vibrant blue to evoke trust and reliability, key for a backup utility.
- Background color: HSL(210, 20%, 95%) - RGB(242, 247, 255), a light desaturated blue providing a clean and non-distracting backdrop.
- Accent color: HSL(180, 60%, 50%) - RGB(45, 255, 213), a contrasting yet harmonious cyan to highlight important actions and feedback.
- Body and headline font: 'Inter', a sans-serif font, providing a clean and modern look that ensures readability.
- Use consistent, outline-style icons to represent database types, backup actions, and storage locations. Icons should be simple and easily recognizable.
- Implement a clean and intuitive layout. Group related settings and actions together. Use whitespace effectively to avoid clutter.
- Use subtle animations to provide feedback during backup and restore processes, such as progress bars or loading indicators. Animations should be smooth and non-intrusive.