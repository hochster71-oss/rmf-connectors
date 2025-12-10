# RMF Connectors

Integration connectors for RMF system with external tools.

## Mock Servers

Development mock servers for testing integrations without actual external systems.

### Mock Jira Server

Located in `mock/jira/mock-jira.js`
- Port: 3001
- Provides mock Jira API responses
- Includes sample RMF-related issues

### Mock Confluence Server

Located in `mock/confluence/mock-confluence.js`
- Port: 3002
- Provides mock Confluence API responses
- Includes sample RMF documentation pages

## Usage

These mock servers are automatically started by Docker Compose in the development environment.

To run manually:

```bash
# Jira mock
cd mock/jira
node mock-jira.js

# Confluence mock
cd mock/confluence
node mock-confluence.js
```

## Future Connectors

- ServiceNow integration
- AWS Security Hub
- GitHub security scanning
