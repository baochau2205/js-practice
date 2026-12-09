// ===== Exercise 1: delay(ms) =====
// Returns a Promise that resolves after `ms` milliseconds
function delay(ms) {
    return new Promise(resolve => {
        setTimeout(resolve, ms);
    });
}

// Print 1, 2, 3 with a 1-second pause between each
async function run() {
    console.log(1);
    await delay(1000);

    console.log(2);
    await delay(1000);

    console.log(3);
    await delay(1000);

    console.log("Done!");
}

// ===== Exercise 2: Fetch with error handling =====
async function getUsers() {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users");

        // Check HTTP status (fetch does not throw on 404/500)
        if (!res.ok) {
            throw new Error(res.status);
        }

        // Parse the JSON response
        const users = await res.json();

        // Print each user's name with a number
        users.forEach((user, index) => {
            console.log(`${index + 1}. ${user.name}`);
        });

    } catch (error) {
        console.log("Error:", error.message);
    }
}

// ===== Exercise 3: Parallel requests with Promise.all =====
async function getUserAndPost() {
    console.time("parallel");

    try {
        // Call both APIs at the same time
        const [userRes, postRes] = await Promise.all([
            fetch("https://jsonplaceholder.typicode.com/users/1"),
            fetch("https://jsonplaceholder.typicode.com/posts/1")
        ]);

        // Check for HTTP errors
        if (!userRes.ok || !postRes.ok) {
            throw new Error(
                `HTTP Error: ${!userRes.ok ? userRes.status : postRes.status}`
            );
        }

        // Parse both responses to JSON in parallel
        const [user, post] = await Promise.all([
            userRes.json(),
            postRes.json()
        ]);

        // Print the result
        console.log(`${user.name} - ${post.title}`);

    } catch (error) {
        console.log("Error:", error.message);
    } finally {
        // Always log elapsed time, even if an error occurred
        console.timeEnd("parallel");
    }
}

// Run the exercises one after another
async function main() {
    await run();
    await getUsers();
    await getUserAndPost();
}

main();