const http = require('http');

const PORT = 3002;

// Mock Confluence data
const mockPages = [
  {
    id: '12345',
    type: 'page',
    title: 'RMF Security Controls Documentation',
    space: { key: 'RMF', name: 'Risk Management Framework' },
    version: { number: 5 },
    body: {
      storage: {
        value: '<h1>RMF Security Controls</h1><p>Documentation for NIST 800-53 Rev 4 controls implementation.</p>',
        representation: 'storage'
      }
    },
    _links: {
      webui: '/spaces/RMF/pages/12345/RMF+Security+Controls+Documentation'
    }
  },
  {
    id: '12346',
    type: 'page',
    title: 'Access Control (AC) Family',
    space: { key: 'RMF', name: 'Risk Management Framework' },
    version: { number: 3 },
    body: {
      storage: {
        value: '<h2>AC-1: Access Control Policy and Procedures</h2><p>The organization develops, documents, and disseminates access control policies.</p>',
        representation: 'storage'
      }
    },
    _links: {
      webui: '/spaces/RMF/pages/12346/Access+Control+Family'
    }
  },
  {
    id: '12347',
    type: 'page',
    title: 'Audit and Accountability (AU) Family',
    space: { key: 'RMF', name: 'Risk Management Framework' },
    version: { number: 2 },
    body: {
      storage: {
        value: '<h2>AU-1: Audit and Accountability Policy</h2><p>The organization develops audit policies and procedures.</p>',
        representation: 'storage'
      }
    },
    _links: {
      webui: '/spaces/RMF/pages/12347/Audit+and+Accountability+Family'
    }
  }
];

const server = http.createServer((req, res) => {
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Access-Control-Allow-Origin', '*');
  
  console.log(`[Mock Confluence] ${req.method} ${req.url}`);

  // Handle different endpoints
  if (req.url.startsWith('/rest/api/content')) {
    if (req.url.includes('?')) {
      // Search query
      res.writeHead(200);
      res.end(JSON.stringify({
        results: mockPages,
        start: 0,
        limit: 25,
        size: mockPages.length
      }));
    } else {
      // Get all pages
      res.writeHead(200);
      res.end(JSON.stringify({
        results: mockPages,
        start: 0,
        limit: 25,
        size: mockPages.length
      }));
    }
  }
  else if (req.url.match(/\/rest\/api\/content\/\d+/)) {
    const pageId = req.url.split('/').pop().split('?')[0];
    const page = mockPages.find(p => p.id === pageId);
    
    if (page) {
      res.writeHead(200);
      res.end(JSON.stringify(page));
    } else {
      res.writeHead(404);
      res.end(JSON.stringify({ message: 'Page not found' }));
    }
  }
  else if (req.url === '/rest/api/space') {
    res.writeHead(200);
    res.end(JSON.stringify({
      results: [
        {
          key: 'RMF',
          name: 'Risk Management Framework',
          type: 'global',
          _links: { webui: '/spaces/RMF' }
        }
      ]
    }));
  }
  else if (req.url === '/') {
    res.writeHead(200);
    res.end(JSON.stringify({
      message: 'Mock Confluence Server',
      version: '1.0.0',
      endpoints: {
        content: '/rest/api/content',
        contentById: '/rest/api/content/{id}',
        spaces: '/rest/api/space'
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
  console.log(`📚 Mock Confluence server running on port ${PORT}`);
  console.log(`   Available pages: ${mockPages.map(p => p.title).join(', ')}`);
});
