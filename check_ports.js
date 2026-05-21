const net = require('net');
const fs = require('fs');

const ports = [
  { name: 'Node.js Backend', port: 5000 },
  { name: 'Flask ML API', port: 5001 },
  { name: 'React Frontend', port: 3050 }
];

function checkPort(port) {
  return new Promise((resolve) => {
    const socket = new net.Socket();
    
    const connTimeout = setTimeout(() => {
      socket.destroy();
      resolve(false);
    }, 1000);
    
    socket.on('connect', () => {
      clearTimeout(connTimeout);
      socket.destroy();
      resolve(true);
    });
    
    socket.on('error', () => {
      clearTimeout(connTimeout);
      socket.destroy();
      resolve(false);
    });
    
    socket.connect(port, '127.0.0.1');
  });
}

async function run() {
  const lines = ["Checking services ports..."];
  for (const service of ports) {
    const active = await checkPort(service.port);
    lines.push(`- ${service.name} (Port ${service.port}): ${active ? 'ACTIVE (Open)' : 'INACTIVE (Closed)'}`);
  }
  
  fs.writeFileSync('check_ports.txt', lines.join('\n'), 'utf-8');
  console.log("Wrote results to check_ports.txt");
  process.exit(0);
}

run();
