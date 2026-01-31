FROM node:18-slim

# Install system dependencies (Python and FFmpeg are required for yt-dlp and audio processing)
RUN apt-get update && \
    apt-get install -y python3 ffmpeg wget && \
    apt-get clean && \
    rm -rf /var/lib/apt/lists/*

# Set working directory
WORKDIR /usr/src/app

# Copy package files
COPY package*.json ./

# Install node dependencies
RUN npm install

# Copy bot source code
COPY . .

# Download yt-dlp binary for Linux
RUN wget https://github.com/yt-dlp/yt-dlp/releases/latest/download/yt-dlp -O yt-dlp && \
    chmod a+rx yt-dlp

# Start the bot
CMD [ "node", "index.js" ]
