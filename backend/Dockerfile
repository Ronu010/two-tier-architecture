# Step 1: Use Node base image
FROM node:18-alpine

# Step 2: Set working directory
WORKDIR /app

# Step 3: Copy package.json and install dependencies
COPY package*.json ./
RUN npm install

# Step 4: Copy rest of the app files
COPY . .

# Step 5: Expose port and start the app
EXPOSE 3001
CMD ["npm", "start"]


