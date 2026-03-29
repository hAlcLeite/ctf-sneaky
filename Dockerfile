FROM node:18-alpine

# Create non-root user
RUN addgroup -g 1001 -S ctf && \
    adduser -u 1001 -S ctf -G ctf

WORKDIR /app

# Copy package files first for better caching
COPY package*.json ./
RUN npm install --production

# Copy application files
COPY . .

# Create flag file
RUN echo "CTF{default_flag_change_me}" > flag.txt

# Change ownership to non-root user
RUN chown -R ctf:ctf /app

USER ctf

EXPOSE 5001

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:5001', (res) => { process.exit(res.statusCode === 200 ? 0 : 1) })"

# Start the application
CMD ["node", "server.js"]
