# STAGE 1: Build the Angular application
# Use a specific Node version for consistency
FROM node:20-alpine AS build

# Set the working directory
WORKDIR /app

# Copy package.json and package-lock.json to leverage Docker layer caching
COPY package*.json ./

# Install dependencies
RUN npm install

# Copy the rest of the application source code
COPY . .

# Build the application for production
# The output will be in /app/dist/university-website
RUN npm run build -- --configuration production


# STAGE 2: Serve the application from a lightweight Nginx server
FROM nginx:stable-alpine

# Copy the build output from the 'build' stage to the Nginx html directory
# Make sure 'university-website' matches the project name in your angular.json
COPY --from=build /app/dist/university-website /usr/share/nginx/html

# Copy the custom Nginx configuration file
# This file is crucial for handling Angular's client-side routing
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port 80 to the outside world
EXPOSE 80

# Command to run Nginx in the foreground
CMD ["nginx", "-g", "daemon off;"]
