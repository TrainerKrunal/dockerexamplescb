### Part A: Basic Commands – Images and Containers

In this tutorial, we will walk through the essential commands for interacting with Docker images and containers.

---

#### 1. Get Docker Details

First, let's check your Docker installation and get some information about it.

*   **`docker info`**: This command gives you a detailed overview of your Docker setup, including the number of containers and images, storage driver, kernel version, and more. It's useful for a high-level view of the Docker daemon's state.

    ```sh
    docker info
    ```

*   **`docker version`**: This command shows you the specific version numbers for the Docker Client and the Docker Server (Daemon). This is helpful for checking compatibility and reporting issues.
    ```sh
    docker version
    ```

---

#### 2. List Local Images

Images are the blueprints for your containers. Let's see what images you already have on your machine.

*   **`docker images`**: This command lists all the Docker images currently stored on your local system. If you have a fresh installation, this list might be empty.

    ```sh
    docker images
    ```

---

#### 3. Search for an Image

Docker Hub is a vast public registry of container images. You can search for images directly from your terminal.

*   **`docker search ubuntu`**: This command searches Docker Hub for images named `ubuntu`. It will return a list of available images, along with their descriptions, star ratings, and official status.

    ```sh
    docker search ubuntu
    ```

---

#### 4. Pull an Image from Docker Hub

Now, let's download the official `ubuntu` image to your local machine.

*   **`docker pull ubuntu:latest`**: This command fetches the `ubuntu` image with the `latest` tag from Docker Hub. A "tag" is typically used to denote a version. If you don't specify a tag, Docker defaults to `latest`.

    ```sh
    docker pull ubuntu:latest
    ```

---

#### 5. View the Pulled Image

Let's check your local image list again to see the image you just downloaded.

*   **`docker images`**: Run this command again. You should now see `ubuntu` in the list. Take note of its `IMAGE ID`.

    ```sh
    docker images
    ```

---

#### 6. Create and Run a Container

With the `ubuntu` image downloaded, you can now create and run a container from it.

*   **`docker run -itd --name myubuntu <imageid>`**: This command creates and starts a new container.
    *   `-i` (interactive): Keeps STDIN open, allowing you to interact with the container.
    *   `-t` (tty): Allocates a pseudo-TTY, which is what gives you the shell prompt.
    *   `-d` (detached): Runs the container in the background and prints the container ID.
    *   `--name myubuntu`: Assigns a memorable name (`myubuntu`) to your container.
    *   `<imageid>`: Replace this with the actual `IMAGE ID` of your `ubuntu` image from the previous step.

    ```sh
    # First, get the image ID
    docker images
    
    # Now, run the container (replace <imageid> with the ID from the command above)
    docker run -itd --name myubuntu <imageid> 
    ```

---

#### 7. View All Containers

Let's see the container you just created.

*   **`docker ps -a`**: This command lists all containers on your system.
    *   `docker ps` by itself only shows *running* containers.
    *   The `-a` flag shows *all* containers, including those that are stopped.

    ```sh
    docker ps -a
    ```
    You should see your `myubuntu` container with a status of "Up".

---

#### 8. Stop the Container

You can stop a running container at any time.

*   **`docker stop myubuntu`**: This command stops the running container named `myubuntu`. You can use either the container's name or its ID.

    ```sh
    docker stop myubuntu
    ```
    If you run `docker ps` now, the container will not be listed. If you run `docker ps -a`, you will see its status is "Exited".

---

#### 9. Start the Container Again

A stopped container can be restarted, and it will resume from the state it was in when it was stopped.

*   **`docker start myubuntu`**: This command restarts the container named `myubuntu`.

    ```sh
    docker start myubuntu
    ```
    Run `docker ps` again, and you'll see it's running.

---

#### 10. Enter the Container's Shell

Now, let's get a command prompt *inside* the running container.

*   **`docker exec -it myubuntu sh`**: This command executes a command (`sh`) inside your already running container.
    *   `exec`: The command to run a command in a running container.
    *   `-it`: The same interactive and tty flags we used before.
    *   `myubuntu`: The name of the container to connect to.
    *   `sh`: The command to run inside the container. `sh` gives us a basic shell prompt.

    ```sh
    docker exec -it myubuntu sh
    ```
    Your terminal prompt will change to `#`, indicating you are now the root user inside the `myubuntu` container.

---

#### 11. Modify the Container

Now that you are inside the container, you can run commands just like on a regular Linux machine. Let's install Python.

*   **Inside the container's shell (`#` prompt):**
    1.  `apt update -y`: Refreshes the package list.
    2.  `apt install -y python3`: Installs the `python3` package.
    3.  `exit`: Exits the container's shell and returns you to your host machine's terminal.

    ```sh
    # Run these commands after getting the '#' prompt from the previous step
    apt update -y
    apt install -y python3
    exit
    ```

---

#### 12. Commit Changes to a New Image

The changes you made (installing Python) exist only in that specific container. To save these changes as a new, reusable image, you `commit` them.

*   **`docker commit myubuntu my-ubuntu-with-python`**: This command creates a new image named `my-ubuntu-with-python` from the current state of the `myubuntu` container.

    ```sh
    docker commit myubuntu my-ubuntu-with-python
    ```
    Run `docker images` now, and you will see your new custom image in the list.

---

#### 13. Test the New Custom Image

Let's launch a new container from your new image and verify that Python is installed.

*   **Run a new container:**
    ```sh
    docker run -itd --name my-python-container my-ubuntu-with-python
    ```
*   **Check for Python:**
    ```sh
    docker exec -it my-python-container python3 --version
    ```
    This should print the Python version, proving that your changes were successfully saved in the new image.

---

#### 14. Try Deleting an Image

Finally, let's see what happens when you try to delete an image that is being used by a container.

*   **`docker rmi ubuntu`**: This command attempts to remove (delete) the original `ubuntu` image.

    ```sh
    docker rmi ubuntu
    ```
    This command will fail with an error message. Docker prevents you from deleting an image that is being used by an existing container (`myubuntu` in this case) to prevent breaking that container. To delete the image, you would first have to remove all containers that depend on it (`docker rm myubuntu`).
