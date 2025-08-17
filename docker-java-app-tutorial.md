### Part D: Containerizing a Java Console Application from IntelliJ IDEA

In this section, you will learn how to take a simple Java console application built in IntelliJ IDEA (without Maven or Gradle), package it as a JAR file, and run it inside a Docker container.

---

#### 1. Create the Executable JAR File from IntelliJ IDEA

For a simple Java project in IntelliJ, the first step is to create an executable JAR file, which IntelliJ calls an "artifact."

1.  **Open Project Structure:**
    *   In IntelliJ, go to `File` -> `Project Structure...` (or press `Ctrl+Alt+Shift+S`).

2.  **Configure the Artifact:**
    *   In the `Project Structure` window, select **Artifacts** from the left-hand menu.
    *   Click the **`+`** icon, point to **JAR**, and then select **"From modules with dependencies..."**.
    *   A dialog will open. For **Main Class**, click the `...` button and select the class that contains your `main` method (e.g., `HelloWorld`).
    *   Ensure the directory for `META-INF/MANIFEST.MF` is set correctly (usually under the `src` folder).
    *   Click **OK** to confirm, and then **OK** again to close the Project Structure window.

3.  **Build the Artifact:**
    *   From the main menu, go to `Build` -> `Build Artifacts...`.
    *   In the popup that appears, select your artifact and choose **Build**.

4.  **Locate Your JAR File:**
    *   IntelliJ will place the generated JAR file in your project's output directory. This is typically `out/artifacts/YourProjectName_jar/YourProjectName.jar`.

---

#### 2. Prepare for Docker

Now that you have your JAR file, you can proceed with containerizing it.

*   **Copy the JAR file** from the IntelliJ output directory (e.g., `out/artifacts/YourProjectName_jar/`) into a clean folder for your Docker build (e.g., `C:\Users\Krunal Trivedi\Desktop\gitexamples`).
*   **Rename the JAR file** to something simple, like `HelloWorld.jar`, for convenience.

---

#### 3. Create the Dockerfile

Create a `Dockerfile` in the same directory where you placed your `HelloWorld.jar`. This file will define how to build your container image.

*   **Create a file named `Dockerfile`** with the following content:

    ```dockerfile
    # Use an official OpenJDK runtime as a parent image (JRE is sufficient)
    # Using version 17 to match our compilation environment
    FROM openjdk:17-jre-slim

    # Set the working directory in the container
    WORKDIR /app

    # Copy the executable JAR file into the container at the working directory
    COPY HelloWorld.jar .

    # Define the command to run the application
    # This will execute: java -jar HelloWorld.jar
    ENTRYPOINT ["java", "-jar", "HelloWorld.jar"]
    ```

---

#### 4. Build the Docker Image

With the `Dockerfile` and `HelloWorld.jar` in the same directory, you can now build your Docker image.

*   **Build the image:**
    *   This command builds the image and tags it as `my-java-app`.

    ```sh
    docker build -t my-java-app .
    ```

---

#### 5. Run the Java Application in a Container

Finally, let's run our containerized Java application.

*   **Run the container without arguments:**
    *   This command creates and starts a container from your `my-java-app` image. The container will run, execute the main method, print its message, and then exit.
    *   The `--rm` flag automatically removes the container once it has finished.

    ```sh
    docker run --rm my-java-app
    ```

*   **Run the container and pass command-line arguments:**
    *   You can pass arguments to your Java application by adding them to the end of the `docker run` command. These will be passed to the `main` method.

    ```sh
    docker run --rm my-java-app arg1 "some other argument" 123
    ```
    You will see the output from your Java application, including the arguments you passed.
