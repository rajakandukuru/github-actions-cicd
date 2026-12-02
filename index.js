const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.status(200).json({ 
    status: 'healthy', 
    service: 'github-actions-cicd',
    version: process.env.npm_package_version || '1.0.0'
  });
});

if (require.main === module) {
  const port = process.env.PORT || 3000;
  app.listen(port, () => console.log(`Service running on port ${port}`));
}

module.exports = app;
