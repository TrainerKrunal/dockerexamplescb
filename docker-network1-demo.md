### Part E: Docker Networking and Inter-Container Communication

In this section, you will learn how Docker containers communicate with each other. We will create a custom network to allow a "service" container and a "database" container to interact securely using their names.

---

#### 35. List Existing Networks

Docker comes with several default networks. Let's see what they are.

*   **`docker network ls`**: This command lists all the networks on your Docker host. You will typically see three default networks: `bridge`, `host`, and `none`.

    ```sh
    docker network ls
    ```
    *   **bridge**: The default network for new containers if none is specified. Containers on this network can communicate via IP address.
    *   **host**: Removes network isolation, allowing the container to use the host's network directly.
    *   **none**: Completely isolates a container from all networking.

---

#### 36. Inspect the Default Bridge Network

You can view detailed information about any network, including its IP address range and which containers are connected to it.

*   **`docker network inspect bridge`**: This command shows the configuration for the default `bridge` network in JSON format.

    ```sh
    docker network inspect bridge
    ```
    *Note: On the default bridge network, containers can only find each other by their IP addresses, not by their names. This is not ideal for applications.*

---

#### 37. Create a Custom Bridge Network

For reliable communication, it is best practice to create a custom bridge network. Containers on a custom network can resolve each other's names automatically.

*   **`docker network create my-app-net`**: This command creates a new bridge network named `my-app-net`.

    ```sh
    docker network create my-app-net
    ```

---

#### 38. Run a "Database" Container on the Custom Network

Now, let's launch a container that will act as our database and connect it to our new network.

*   **Run a PostgreSQL container:**
    *   `--network my-app-net`: Connects the container to our custom network.
    *   `--name database`: Gives the container a hostname of `database`.
    *   `-e POSTGRES_PASSWORD=mysecretpassword`: Sets an environment variable required by the postgres image.

    ```sh
    docker run -d --name database --network my-app-net -e POSTGRES_PASSWORD=mysecretpassword postgres:alpine
    ```

---

#### 39. Run a "Service" Container and Test Communication

Next, we'll run another container to act as our application/service and see if it can communicate with the `database` container by its name.

1.  **Run a temporary container on the same network:**
    *   We'll use a simple `busybox` image to get a shell inside the network.

    ```sh
    docker run -it --rm --network my-app-net busybox sh
    ```

2.  **Ping the database container by name:**
    *   You are now inside the `busybox` container. From this shell, you can ping the `database` container using its name.

    ```sh
    # This command is run inside the busybox container's shell
    ping database
    ```

    You should see a successful ping response:
    ```
    PING database (172.19.0.2): 56 data bytes
    64 bytes from 172.19.0.2: seq=0 ttl=64 time=0.128 ms
    64 bytes from 172.19.0.2: seq=1 ttl=64 time=0.162 ms
    ...
    ```
    This proves that containers on the same custom network can find and communicate with each other using their names, which is essential for building multi-service applications.

3.  **Exit the container:**
    *   Press `Ctrl+C` to stop the ping, and then type `exit` to leave the `busybox` container.

---

#### 40. Clean Up

Finally, let's remove the resources we created.

1.  **Stop and remove the database container:**
    ```sh
    docker stop database
    docker rm database
    ```

2.  **Remove the custom network:**
    ```sh
    docker network rm my-app-net
    ```