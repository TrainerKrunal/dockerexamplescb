Step 1: Create the First Container
First, let's create a container that will act as our "server." We'll use the lightweight busybox image and give the container a name so it's easy to reference.

Run this command in your terminal:

docker run -d --name container-a busybox sleep 3600


-d: Runs the container in the background (detached).
--name container-a: Names the container container-a.
busybox: The image to use.
sleep 3600: A simple command to keep the container running for an hour.

Step 2: Find the IP Address of the First Container
Containers on the default bridge network can only find each other by their IP addresses. Let's find the IP address of container-a.

Run this command:

docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' container-a

This command will output the IP address of the container (e.g., 172.17.0.2). Copy this IP address.

Step 3: Create the Second Container and Ping the First
Now, let's create a second container and, from inside it, try to "ping" the first container using the IP address you just copied.

Run this command:

docker run --rm -it --name container-b busybox sh

--rm: This flag will automatically remove the container when you exit, keeping things clean.
-it: This runs the container in interactive mode and gives you a shell prompt (/ #).
You are now inside container-b. From this new shell prompt, use the ping command with the IP address of container-a.

# Inside container-b's shell
# Replace 172.17.0.2 with the actual IP address you copied
ping 172.17.0.2

You should see a successful ping response, like this:

PING 172.17.0.2 (172.17.0.2): 56 data bytes
64 bytes from 172.17.0.2: seq=0 ttl=64 time=0.082 ms
64 bytes from 172.17.0.2: seq=1 ttl=64 time=0.095 ms
...

This confirms that container-b is successfully communicating with container-a over the default bridge network.

Press Ctrl+C to stop the ping, and then type exit to leave container-b.

Step 4: Clean Up
The second container (container-b) was removed automatically. Now you can stop and remove the first container.

docker stop container-a
docker rm container-a

Why This Works and a Quick Note
This works because Docker connects both containers to the same virtual network (bridge) and assigns each one a unique IP address.

Important Note: On the default bridge network, you cannot ping by container name (e.g., ping container-a would fail). For name-based communication, you need to create a custom bridge network, which is the recommended practice for applications.