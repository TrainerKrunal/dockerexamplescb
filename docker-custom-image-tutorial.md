### Part C: Creating Custom Images with Dockerfile

In this section, you will learn how to create your own custom Docker images using a `Dockerfile`. This allows you to define the exact environment and software your application needs.

---

#### 24. Create a Dockerfile to Install Git

A `Dockerfile` is a text document that contains all the commands a user could call on the command line to assemble an image.

*   **Create a file named `Dockerfile`** with the following content. This `Dockerfile` will use the latest `ubuntu` image as a base and then install `git` and `curl`.

    ```dockerfile
    # Use the latest Ubuntu image as the base
    FROM ubuntu:latest

    # Set the author of the image (optional)
    MAINTAINER your-name

    # Update package lists and install git and curl in a single layer
    RUN apt-get update -y && apt-get install -y git curl
    ```

---

#### 25. Build the Image

Now, let's build an image from your `Dockerfile`.

*   **`docker build -t <image_name> .`**: This command builds a new Docker image.
    *   `-t <image_name>`: Tags the image with a name you choose (e.g., `ubuntu-with-git`).
    *   `.`: Specifies that the build context (the location of the `Dockerfile` and any other needed files) is the current directory.

    ```sh
    # Replace <image_name> with a name like 'ubuntu-with-git'
    docker build -t ubuntu-with-git .
    ```
    After the build completes, you can run `docker images` to see your new custom image.

---

#### 26. Create a Container and Verify the Installation

Let's run a container from your new image to confirm that `git` was installed correctly.

*   **Create and run the container:**
    ```sh
    # Replace <image_name> with the name you chose above (e.g., ubuntu-with-git)
    docker container run -itd --name git-test-container ubuntu-with-git
    ```

*   **Check the git version inside the container:**
    *   Use `docker exec` to run the `git --version` command inside your new container.

    ```sh
    # Replace <container_name> with the name you chose (e.g., git-test-container)
    docker exec -it git-test-container git --version
    ```
    This should print the installed version of Git, confirming your `Dockerfile` worked.

---

#### 27. Create a Simple Node.js Application

Now, let's create a simple web server using Node.js that we can containerize.

*   **Create a file named `index.js`** with the following code. This application listens on port 3000 and sends a welcome message.

    ```javascript
   const http = require("http");

const PORT = 3000;
const HOST = "0.0.0.0";

const server = http.createServer((request, response) => {
    response.statusCode = 200;
    response.setHeader("Content-Type", "text/plain");
    response.end("Welcome to the Docker World!");
});

server.listen(PORT, HOST, () => {
    console.log(`Server is running on port ${PORT}`);
});
    ```

---

#### 28. Create the Dockerfile for the Node.js App

Next, create a separate `Dockerfile` specifically for this Node.js application.

*   **Create a file named `Dockerfile_node`** with the following content:

    ```dockerfile
   # Use the official Node.js LTS Alpine image
FROM node:lts-alpine

# Set the working directory inside the image
WORKDIR /app

# Copy index.js from the computer into the image
COPY index.js .

# Document the port used by the application
EXPOSE 3000

# Start the Node.js application
CMD ["node", "index.js"]
    ```

---

#### 29. Build and Run the Node.js Image

Finally, build the image for your Node.js application and run it as a container.

*   **Build the image:**
    *   This command builds the image using the specific `Dockerfile_node` file and tags it as `my-node-app`.
    *   `-f Dockerfile_node` tells Docker which Dockerfile to use.

    ```sh
    docker build -t my-node-app -f newdockerfile_node .
    ```

*   **Run the container:**
    *   This command runs your new Node.js app container and maps your host port 8080 to the container's port 3000.

    ```sh
    docker run --name my-node-container -p 9090:3000 -d my-node-app
    ```

*   **Verify the application is running:**
    *   Use `curl` or your web browser to access the application.

    ```sh
    curl http://localhost:9090
    docker logs my-node-container #observe the log you should see Server is running on port 3000
    ```
    You should see the message "Welcome to the World !" in the response.
