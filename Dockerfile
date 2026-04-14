# Base image with Node.js + Python
FROM mcr.microsoft.com/playwright:v1.44.0-jammy

# Install Python + pip
RUN apt-get update && apt-get install -y python3 python3-pip

# Set working directory
WORKDIR /app

# Copy everything
COPY . .

# Install Python dependencies
RUN pip3 install -r requirements.txt

# Install Node dependencies
RUN npm install

# Install Playwright browsers
RUN npx playwright install chromium

# Expose port
EXPOSE 8000

# Start FastAPI
CMD ["uvicorn", "server:app", "--host", "0.0.0.0", "--port", "8000"]