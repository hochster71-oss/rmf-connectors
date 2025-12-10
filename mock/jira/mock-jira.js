const http = require('http');

const PORT = 3001;

// Mock Jira data
const mockIssues = [
  {
    id: '10001',
    key: 'RMF-101',
    fields: {
      summary: 'Implement AC-1 Access Control Policy',
      description: 'Document and implement access control policies and procedures',
      status: { name: 'Done' },
      assignee: { displayName: 'John Doe' },
      created: '2024-01-15T10:00:00.000Z'
    }
  },
  {
    id: '10002',
    key: 'RMF-102',
    fields: {
      summary: 'Implement AC-2 Account Management',
      description: 'Define account management procedures',
      status: { name: 'In Progress' },
      assignee: { displayName: 'Jane Smith' },
      created: '2024-01-20T14:30:00.000Z'
    }
  },
  {
    id: '10003',
    key: 'RMF-103',
    fields: {
      summary: 'Implement AU-1 Audit Policy',
      description: 'Establish audit and accountability policies',
      status: { name: 'To Do' },
      assignee: { displayName: 'Bob Johnson' },
      created: '2024-02-01T09:15:00.000Z'
    }
  }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  console.log(`[Mock Jira] ${req.method} ${req.url}`);

  // Handle different endpoints
  if (req.url === '/rest/api/2/search' || req.url.startsWith('/rest/api/2/search?')) {
    res.writeHead(200);
    res.end(JSON.stringify({
      expand: 'schema,names',
      startAt: 0,
      maxResults: 50,
      total: mockIssues.length,
      issues: mockIssues
    }));
  } 
  else if (req.url.match(/\/rest\/api\/2\/issue\/[A-Z]+-\d+/)) {
    const issueKey = req.url.split('/').pop();
    const issue = mockIssues.find(i => i.key === issueKey);
    
    if (issue) {
      res.writeHead(200);
      res.end(JSON.stringify(issue));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ errorMessages: ['Issue not found'] }));
    }
  }
  else if (req.url === '/rest/api/2/myself') {
    res.writeHead(200);
    res.end(JSON.stringify({
      displayName: 'Mock User',
      emailAddress: 'mock@example.com',
      active: true
    }));
  }
  else if (req.url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Mock Jira Server',
      version: '1.0.0',
      endpoints: {
        search: '/rest/api/2/search',
        issue: '/rest/api/2/issue/{issueKey}',
        myself: '/rest/api/2/myself'
      }
    }));
  }
  else {
    res.writeHead(404);
    res.end(JSON.stringify({ 
      error: 'Not Found',
      message: `Endpoint ${req.url} not implemented in mock server`
    }));
  }
});

server.listen(PORT, () => {
  console.log(`🎭 Mock Jira server running on port ${PORT}`);
  console.log(`   Available issues: ${mockIssues.map(i => i.key).join(', ')}`);
});
