#!/bin/sh
echo "Testing connectivity to common Docker Desktop internal endpoints..."

for host in "host.docker.internal" "model-runner.docker.internal" "gateway.docker.internal" "192.168.65.2"; do
    echo "\n--- Testing $host ---"
    ping -c 1 $host || echo "Ping failed for $host"
    
    for port in 12434 11434 8000 18790; do
        echo "Checking $host:$port..."
        nc -zv $host $port 2>&1 | grep -E "open|connected" || echo "Port $port closed on $host"
    done
done
